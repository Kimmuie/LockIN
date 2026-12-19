//! Session state machine. Pure logic (no Tauri types) so it is fully unit-testable.
//! Time is injected (`now`) instead of read inside, which keeps tests deterministic.

use serde::{Deserialize, Serialize};
use std::fmt;
use std::time::{Duration, Instant};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Default)]
#[serde(rename_all = "camelCase")]
pub enum Phase {
    #[default]
    Idle,
    Running,
    Paused,
    Completed,
    Stopped,
}

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct StartRequest {
    pub name: String,
    pub indicator_id: String,
    pub duration_secs: u64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SessionSnapshot {
    pub phase: Phase,
    pub name: String,
    pub indicator_id: String,
    pub duration_secs: u64,
    pub elapsed_secs: u64,
    pub remaining_secs: u64,
}

#[derive(Debug, PartialEq, Eq)]
pub struct SessionError(pub &'static str);

impl fmt::Display for SessionError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.0)
    }
}
impl std::error::Error for SessionError {}

const MAX_DURATION_SECS: u64 = 24 * 60 * 60;

#[derive(Default)]
pub struct Session {
    phase: Phase,
    request: Option<StartRequest>,
    accumulated: Duration,
    running_since: Option<Instant>,
}

impl Session {
    pub fn phase(&self) -> Phase {
        self.phase
    }

    pub fn is_active(&self) -> bool {
        matches!(self.phase, Phase::Running | Phase::Paused)
    }

    pub fn start(&mut self, request: StartRequest, now: Instant) -> Result<(), SessionError> {
        if self.is_active() {
            return Err(SessionError("A session is already active"));
        }
        if request.duration_secs == 0 || request.duration_secs > MAX_DURATION_SECS {
            return Err(SessionError("Duration must be between 1 second and 24 hours"));
        }
        self.request = Some(request);
        self.accumulated = Duration::ZERO;
        self.running_since = Some(now);
        self.phase = Phase::Running;
        Ok(())
    }

    pub fn pause(&mut self, now: Instant) -> Result<(), SessionError> {
        if self.phase != Phase::Running {
            return Err(SessionError("Only a running session can be paused"));
        }
        self.fold(now);
        self.phase = Phase::Paused;
        Ok(())
    }

    pub fn resume(&mut self, now: Instant) -> Result<(), SessionError> {
        if self.phase != Phase::Paused {
            return Err(SessionError("Only a paused session can be resumed"));
        }
        self.running_since = Some(now);
        self.phase = Phase::Running;
        Ok(())
    }

    pub fn stop(&mut self, now: Instant) -> Result<(), SessionError> {
        if !self.is_active() {
            return Err(SessionError("No active session"));
        }
        self.fold(now);
        self.phase = Phase::Stopped;
        Ok(())
    }

    /// Call regularly. Returns `true` exactly once, at the moment the session completes.
    pub fn tick(&mut self, now: Instant) -> bool {
        if self.phase != Phase::Running {
            return false;
        }
        let total = self.total();
        if self.elapsed(now) >= total {
            self.accumulated = total;
            self.running_since = None;
            self.phase = Phase::Completed;
            return true;
        }
        false
    }

    pub fn elapsed(&self, now: Instant) -> Duration {
        let live = self
            .running_since
            .map(|since| now.saturating_duration_since(since))
            .unwrap_or_default();
        (self.accumulated + live).min(self.total())
    }

    pub fn snapshot(&self, now: Instant) -> SessionSnapshot {
        let total = self.total();
        let elapsed = self.elapsed(now);
        let (name, indicator_id) = self
            .request
            .as_ref()
            .map(|r| (r.name.clone(), r.indicator_id.clone()))
            .unwrap_or_default();
        SessionSnapshot {
            phase: self.phase,
            name,
            indicator_id,
            duration_secs: total.as_secs(),
            elapsed_secs: elapsed.as_secs(),
            remaining_secs: total.saturating_sub(elapsed).as_secs(),
        }
    }

    fn total(&self) -> Duration {
        Duration::from_secs(self.request.as_ref().map_or(0, |r| r.duration_secs))
    }

    fn fold(&mut self, now: Instant) {
        self.accumulated = self.elapsed(now);
        self.running_since = None;
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn req(secs: u64) -> StartRequest {
        StartRequest { name: "t".into(), indicator_id: "pop-circle".into(), duration_secs: secs }
    }
    fn secs(n: u64) -> Duration {
        Duration::from_secs(n)
    }

    #[test]
    fn runs_and_completes_once() {
        let t0 = Instant::now();
        let mut s = Session::default();
        s.start(req(60), t0).unwrap();
        assert!(!s.tick(t0 + secs(59)));
        assert!(s.tick(t0 + secs(60)));
        assert_eq!(s.phase(), Phase::Completed);
        assert!(!s.tick(t0 + secs(90)), "completion must fire only once");
        assert_eq!(s.snapshot(t0 + secs(90)).remaining_secs, 0);
    }

    #[test]
    fn paused_time_does_not_count() {
        let t0 = Instant::now();
        let mut s = Session::default();
        s.start(req(100), t0).unwrap();
        s.pause(t0 + secs(30)).unwrap();
        assert_eq!(s.elapsed(t0 + secs(500)), secs(30));
        s.resume(t0 + secs(500)).unwrap();
        assert_eq!(s.elapsed(t0 + secs(510)), secs(40));
        assert!(!s.tick(t0 + secs(560)));
        assert!(s.tick(t0 + secs(570)));
    }

    #[test]
    fn rejects_invalid_transitions() {
        let t0 = Instant::now();
        let mut s = Session::default();
        assert!(s.pause(t0).is_err());
        assert!(s.resume(t0).is_err());
        assert!(s.stop(t0).is_err());
        assert!(s.start(req(0), t0).is_err());
        s.start(req(10), t0).unwrap();
        assert!(s.start(req(10), t0).is_err(), "no double start");
        assert!(s.resume(t0).is_err());
        s.stop(t0 + secs(3)).unwrap();
        assert_eq!(s.phase(), Phase::Stopped);
        assert!(s.start(req(10), t0 + secs(4)).is_ok(), "can restart after stop");
    }
}
