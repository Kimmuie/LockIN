use crate::overlay::OverlayState;
use crate::session::Session;
use std::sync::{Mutex, MutexGuard};

/// Everything shared between commands, shortcuts and the tick thread.
/// Lock one mutex at a time and never call window APIs while holding a guard.
#[derive(Default)]
pub struct AppState {
    pub session: Mutex<Session>,
    pub overlays: Mutex<Vec<OverlayState>>,
}

/// Lock, recovering from poisoning (a panic elsewhere must not brick the app).
pub fn lock<T>(m: &Mutex<T>) -> MutexGuard<'_, T> {
    m.lock().unwrap_or_else(|e| e.into_inner())
}
