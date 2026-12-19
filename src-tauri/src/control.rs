//! The single place where session + overlay lifecycle changes happen.
//! Commands, global shortcuts and the tick thread all go through here.

use crate::overlay;
use crate::session::{Phase, SessionSnapshot, StartRequest};
use crate::state::{lock, AppState};
use std::time::Instant;
use tauri::{AppHandle, Emitter, Manager};

pub const EVENT_STATE: &str = "session:state";

pub fn snapshot(app: &AppHandle) -> SessionSnapshot {
    lock(&app.state::<AppState>().session).snapshot(Instant::now())
}

pub fn emit_state(app: &AppHandle) -> SessionSnapshot {
    let snap = snapshot(app);
    let _ = app.emit(EVENT_STATE, &snap);
    snap
}

pub fn start(app: &AppHandle, request: StartRequest) -> Result<SessionSnapshot, String> {
    let state = app.state::<AppState>();
    lock(&state.session).start(request, Instant::now()).map_err(|e| e.to_string())?;

    match overlay::create_all(app) {
        Ok(list) => *lock(&state.overlays) = list,
        Err(e) => {
            let _ = lock(&state.session).stop(Instant::now());
            return Err(format!("Could not create overlay windows: {e}"));
        }
    }
    Ok(emit_state(app))
}

pub fn pause(app: &AppHandle) -> Result<SessionSnapshot, String> {
    lock(&app.state::<AppState>().session).pause(Instant::now()).map_err(|e| e.to_string())?;
    Ok(emit_state(app))
}

pub fn resume(app: &AppHandle) -> Result<SessionSnapshot, String> {
    lock(&app.state::<AppState>().session).resume(Instant::now()).map_err(|e| e.to_string())?;
    Ok(emit_state(app))
}

pub fn toggle_pause(app: &AppHandle) -> Result<SessionSnapshot, String> {
    let phase = lock(&app.state::<AppState>().session).phase();
    match phase {
        Phase::Running => pause(app),
        Phase::Paused => resume(app),
        _ => Err("No active session".into()),
    }
}

pub fn stop(app: &AppHandle) -> Result<SessionSnapshot, String> {
    lock(&app.state::<AppState>().session).stop(Instant::now()).map_err(|e| e.to_string())?;
    overlay::destroy_all(app);
    Ok(emit_state(app))
}

/// Called by the tick thread when the timer ran out.
pub fn finish(app: &AppHandle) {
    overlay::destroy_all(app);
    emit_state(app);
}
