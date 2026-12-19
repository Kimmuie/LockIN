//! One transparent, always-on-top, click-through window per monitor.
//!
//! Coordinate convention (important for Phase 4):
//!   * `OverlayInfo` is in PHYSICAL pixels (what the OS reports).
//!   * Everything that crosses to the web layer (cursor ticks, hit regions) is in the overlay's own
//!     LOGICAL (CSS) pixels, i.e. `(global_physical - monitor_origin) / scale_factor`.

use crate::state::{lock, AppState};
use serde::{Deserialize, Serialize};
use tauri::{AppHandle, Manager, PhysicalPosition, PhysicalSize, WebviewUrl, WebviewWindowBuilder};

pub const LABEL_PREFIX: &str = "overlay-";

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OverlayInfo {
    pub label: String,
    pub index: usize,
    pub x: i32,
    pub y: i32,
    pub width: u32,
    pub height: u32,
    pub scale_factor: f64,
    pub primary: bool,
}

/// Rectangle in overlay-local logical pixels.
#[derive(Debug, Clone, Deserialize)]
pub struct Rect {
    pub x: f64,
    pub y: f64,
    pub width: f64,
    pub height: f64,
}

impl Rect {
    pub fn contains(&self, px: f64, py: f64) -> bool {
        px >= self.x && px < self.x + self.width && py >= self.y && py < self.y + self.height
    }
}

pub struct OverlayState {
    pub info: OverlayInfo,
    /// Areas that must receive clicks (e.g. Pop Circle targets). Everywhere else is click-through.
    pub regions: Vec<Rect>,
    /// true = currently NOT click-through.
    pub interactive: bool,
}

impl OverlayState {
    /// Global physical cursor -> (local logical x, local logical y, is the cursor on this monitor).
    pub fn local(&self, gx: f64, gy: f64) -> (f64, f64, bool) {
        let i = &self.info;
        let (lx, ly) = ((gx - i.x as f64) / i.scale_factor, (gy - i.y as f64) / i.scale_factor);
        let inside = gx >= i.x as f64
            && gy >= i.y as f64
            && gx < (i.x as f64 + i.width as f64)
            && gy < (i.y as f64 + i.height as f64);
        (lx, ly, inside)
    }
}

pub fn create_all(app: &AppHandle) -> tauri::Result<Vec<OverlayState>> {
    let monitors = app.available_monitors()?;
    let primary_pos = app.primary_monitor()?.map(|m| *m.position());
    let mut created: Vec<OverlayState> = Vec::new();

    for (index, m) in monitors.iter().enumerate() {
        let label = format!("{LABEL_PREFIX}{index}");
        let (pos, size) = (*m.position(), *m.size());

        let built = WebviewWindowBuilder::new(app, &label, WebviewUrl::App("overlay.html".into()))
            .title("LockIN Overlay")
            .decorations(false)
            .transparent(true)
            .shadow(false)
            .always_on_top(true)
            .skip_taskbar(true)
            .resizable(false)
            .focusable(false)
            .focused(false)
            .visible(false)
            .build()
            .and_then(|w| {
                // Position -> size -> position again: works around per-monitor DPI adjustments on Windows.
                w.set_position(PhysicalPosition::new(pos.x, pos.y))?;
                w.set_size(PhysicalSize::new(size.width, size.height))?;
                w.set_position(PhysicalPosition::new(pos.x, pos.y))?;
                w.set_ignore_cursor_events(true)?;
                w.show()?;
                Ok(())
            });

        if let Err(e) = built {
            for o in &created {
                if let Some(w) = app.get_webview_window(&o.info.label) {
                    let _ = w.destroy();
                }
            }
            return Err(e);
        }

        created.push(OverlayState {
            info: OverlayInfo {
                label,
                index,
                x: pos.x,
                y: pos.y,
                width: size.width,
                height: size.height,
                scale_factor: m.scale_factor(),
                primary: primary_pos.map_or(index == 0, |p| p == pos),
            },
            regions: Vec::new(),
            interactive: false,
        });
    }
    Ok(created)
}

pub fn destroy_all(app: &AppHandle) {
    let overlays = std::mem::take(&mut *lock(&app.state::<AppState>().overlays));
    for o in overlays {
        if let Some(w) = app.get_webview_window(&o.info.label) {
            let _ = w.destroy();
        }
    }
}
