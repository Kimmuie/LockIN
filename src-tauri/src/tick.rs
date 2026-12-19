//! Background loop: global cursor tracking, session timer, and click-through switching.
//! Runs ~60 Hz while overlays exist and sleeps lazily otherwise.

use crate::control;
use crate::session::Phase;
use crate::state::{lock, AppState};
use serde::Serialize;
use std::thread;
use std::time::{Duration, Instant};
use tauri::{AppHandle, Emitter, Manager};

pub const EVENT_CURSOR: &str = "cursor:tick";
const FRAME: Duration = Duration::from_millis(16);
const IDLE_SLEEP: Duration = Duration::from_millis(120);
const KEEPALIVE: Duration = Duration::from_millis(100);

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct CursorTick {
    /// Overlay-local logical pixels.
    x: f64,
    y: f64,
    /// Is the cursor on this overlay's monitor?
    inside: bool,
    /// Milliseconds since the cursor last moved (used by Stamina Bar in Phase 4).
    idle_ms: u64,
}

pub fn spawn(app: AppHandle) {
    thread::spawn(move || run(app));
}

fn run(app: AppHandle) {
    let mut last_pos: Option<(f64, f64)> = None;
    let mut last_move = Instant::now();
    let mut last_emit = Instant::now() - KEEPALIVE;
    let mut last_secs = u64::MAX;

    loop {
        let now = Instant::now();
        let state = app.state::<AppState>();

        let (completed, phase, elapsed) = {
            let mut s = lock(&state.session);
            let completed = s.tick(now);
            (completed, s.phase(), s.elapsed(now).as_secs())
        };
        if completed {
            control::finish(&app);
        }
        if phase == Phase::Running && elapsed != last_secs {
            last_secs = elapsed;
            control::emit_state(&app);
        }

        if lock(&state.overlays).is_empty() {
            last_pos = None;
            thread::sleep(IDLE_SLEEP);
            continue;
        }

        let Ok(pos) = app.cursor_position() else {
            thread::sleep(FRAME);
            continue;
        };
        let moved = last_pos.map_or(true, |(x, y)| (pos.x - x).abs() > 0.5 || (pos.y - y).abs() > 0.5);
        if moved {
            last_pos = Some((pos.x, pos.y));
            last_move = now;
        }
        let idle_ms = now.duration_since(last_move).as_millis() as u64;
        let should_emit = moved || now.duration_since(last_emit) >= KEEPALIVE;

        // Decide under the lock, act after releasing it.
        let mut toggles: Vec<(String, bool)> = Vec::new();
        let mut ticks: Vec<(String, CursorTick)> = Vec::new();
        {
            let mut overlays = lock(&state.overlays);
            for o in overlays.iter_mut() {
                let (x, y, inside) = o.local(pos.x, pos.y);
                let over_region = inside && o.regions.iter().any(|r| r.contains(x, y));
                if over_region != o.interactive {
                    o.interactive = over_region;
                    toggles.push((o.info.label.clone(), over_region));
                }
                if should_emit {
                    ticks.push((o.info.label.clone(), CursorTick { x, y, inside, idle_ms }));
                }
            }
        }
        for (label, interactive) in toggles {
            if let Some(w) = app.get_webview_window(&label) {
                let _ = w.set_ignore_cursor_events(!interactive);
            }
        }
        if should_emit {
            last_emit = now;
            for (label, payload) in ticks {
                let _ = app.emit_to(label.as_str(), EVENT_CURSOR, payload);
            }
        }

        thread::sleep(FRAME);
    }
}
