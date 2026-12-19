use crate::control;
use crate::overlay::{OverlayInfo, Rect};
use crate::session::{SessionSnapshot, StartRequest};
use crate::state::{lock, AppState};
use tauri::{AppHandle, Manager};

// Commands that create or destroy windows are `async` on purpose: sync commands run on the main
// thread and creating a window from there can deadlock on Windows.

#[tauri::command]
pub async fn start_session(app: AppHandle, req: StartRequest) -> Result<SessionSnapshot, String> {
    control::start(&app, req)
}

#[tauri::command]
pub async fn pause_session(app: AppHandle) -> Result<SessionSnapshot, String> {
    control::pause(&app)
}

#[tauri::command]
pub async fn resume_session(app: AppHandle) -> Result<SessionSnapshot, String> {
    control::resume(&app)
}

#[tauri::command]
pub async fn stop_session(app: AppHandle) -> Result<SessionSnapshot, String> {
    control::stop(&app)
}

#[tauri::command]
pub fn get_session(app: AppHandle) -> SessionSnapshot {
    control::snapshot(&app)
}

#[tauri::command]
pub fn get_overlay_info(app: AppHandle, label: String) -> Option<OverlayInfo> {
    let state = app.state::<AppState>();
    let overlays = lock(&state.overlays);
    overlays.iter().find(|o| o.info.label == label).map(|o| o.info.clone())
}

/// Overlay pages call this with the rectangles (local CSS px) that must stay clickable.
#[tauri::command]
pub fn set_hit_regions(app: AppHandle, label: String, regions: Vec<Rect>) {
    let state = app.state::<AppState>();
    let mut overlays = lock(&state.overlays);
    if let Some(o) = overlays.iter_mut().find(|o| o.info.label == label) {
        o.regions = regions;
    }
}
