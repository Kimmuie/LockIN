// Phase 1/2: shell only. Later phases add modules here:
//   overlay/   (transparent windows, click-through, multi-monitor)
//   engine/    (session state machine, indicator trait + implementations)
//   db/        (SQLite via rusqlite, migrations, rewards)
//   commands/  (#[tauri::command] functions exposed to the frontend)

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .run(tauri::generate_context!())
        .expect("error while running LockIN");
}
