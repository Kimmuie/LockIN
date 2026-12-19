mod commands;
mod control;
mod overlay;
mod session;
mod shortcuts;
mod state;
mod tick;

use tauri::{Manager, WindowEvent};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(shortcuts::plugin())
        .manage(state::AppState::default())
        .invoke_handler(tauri::generate_handler![
            commands::start_session,
            commands::pause_session,
            commands::resume_session,
            commands::stop_session,
            commands::get_session,
            commands::get_overlay_info,
            commands::set_hit_regions,
        ])
        .setup(|app| {
            shortcuts::register(app.handle());
            tick::spawn(app.handle().clone());
            Ok(())
        })
        .on_window_event(|window, event| {
            // Overlays must never keep the app alive: when the main window goes, everything goes.
            if window.label() == "main" {
                if let WindowEvent::Destroyed = event {
                    overlay::destroy_all(window.app_handle());
                    window.app_handle().exit(0);
                }
            }
        })
        .run(tauri::generate_context!())
        .expect("error while running LockIN");
}
