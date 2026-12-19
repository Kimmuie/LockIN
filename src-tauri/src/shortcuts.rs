//! Global keyboard shortcuts (work while another app has focus).
//!   Ctrl+Alt+P  pause / resume
//!   Ctrl+Alt+X  stop session

use crate::control;
use tauri::{AppHandle, Wry};
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Modifiers, ShortcutState};

pub fn plugin() -> tauri::plugin::TauriPlugin<Wry> {
    tauri_plugin_global_shortcut::Builder::new()
        .with_handler(|app, shortcut, event| {
            if event.state() != ShortcutState::Pressed {
                return;
            }
            let mods = Modifiers::CONTROL | Modifiers::ALT;
            let result = if shortcut.matches(mods, Code::KeyP) {
                control::toggle_pause(app)
            } else if shortcut.matches(mods, Code::KeyX) {
                control::stop(app)
            } else {
                return;
            };
            if let Err(e) = result {
                eprintln!("shortcut ignored: {e}");
            }
        })
        .build()
}

/// Registered separately so a shortcut already taken by another app does not crash startup.
pub fn register(app: &AppHandle) {
    for combo in ["ctrl+alt+p", "ctrl+alt+x"] {
        if let Err(e) = app.global_shortcut().register(combo) {
            eprintln!("could not register {combo}: {e}");
        }
    }
}
