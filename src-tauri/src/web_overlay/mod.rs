pub mod linux;
pub mod commands;

use std::sync::Mutex;
use tauri::{AppHandle, Manager, WebviewUrl, WebviewWindow, WebviewWindowBuilder, WindowEvent};
use tauri_plugin_opener::OpenerExt;

#[cfg(target_os = "linux")]
use crate::web_overlay::linux::{init_layer, set_layer_bounds, use_layer_shell};

const OVERLAY_LABEL: &str = "web_overlay";
const NORMAL_LABEL: &str = "web_window";

#[derive(Clone, Copy)]
pub struct Bounds {
    pub(crate) x: i32,
    pub(crate) y: i32,
    pub(crate) width: u32,
    height: u32,
}

static BOUNDS: Mutex<Option<Bounds>> = Mutex::new(None);

pub(crate) fn find(app: &AppHandle) -> Option<WebviewWindow> {
    app.get_webview_window(OVERLAY_LABEL)
        .or_else(|| app.get_webview_window(NORMAL_LABEL))
}

fn overlay_origin(app: &AppHandle) -> (f64, f64) {
    app.get_webview_window("overlay")
        .and_then(|w| {
            let pos = w.outer_position().ok()?;
            let scale = w.scale_factor().ok()?;
            Some((pos.x as f64 / scale, pos.y as f64 / scale))
        })
        .unwrap_or((0.0, 0.0))
}

pub fn create(
    app: &AppHandle,
    url: &str,
    x: i32,
    y: i32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    let bounds = Bounds {
        x,
        y,
        width,
        height,
    };
    *BOUNDS.lock().unwrap() = Some(bounds);

    if let Some(window) = find(app) {
        apply_bounds(app, &window, bounds);
        return window.show().map_err(|e| e.to_string());
    }

    let url: tauri::Url = url.parse().map_err(|e| format!("Invalid URL: {e}"))?;
    let (ox, oy) = overlay_origin(app);

    let window = WebviewWindowBuilder::new(app, OVERLAY_LABEL, WebviewUrl::External(url))
        .title("Descshot web")
        .decorations(false)
        .skip_taskbar(true)
        .always_on_top(true)
        .visible(false) // layer-shell must be initialised before the first show
        .inner_size(width as f64, height as f64)
        .position(ox + x as f64, oy + y as f64)
        .build()
        .map_err(|e| e.to_string())?;

    // GTK work has to happen on the main thread.
    app.run_on_main_thread(move || {
        #[cfg(target_os = "linux")]
        {
            if use_layer_shell() {
                init_layer(&window, bounds);
            }
        }
        let _ = window.show();
    })
        .map_err(|e| e.to_string())
}

pub fn show(app: &AppHandle) -> Result<(), String> {
    if let Some(window) = find(app) {
        window.show().map_err(|e| e.to_string())?;
        let _ = window.set_focus();
    }
    Ok(())
}

pub fn hide(app: &AppHandle) -> Result<(), String> {
    if let Some(window) = find(app) {
        window.hide().map_err(|e| e.to_string())?;
    }
    Ok(())
}

pub fn close(app: &AppHandle) -> Result<(), String> {
    if let Some(window) = find(app) {
        window.close().map_err(|e| e.to_string())?;
    }
    Ok(())
}


pub fn to_normal_window(app: &AppHandle) -> Result<(), String> {
    let old = app
        .get_webview_window(OVERLAY_LABEL)
        .ok_or("Web overlay is not open")?;

    let url = old.url().map_err(|e| e.to_string())?;
    let b = (*BOUNDS.lock().unwrap()).ok_or("No bounds stored")?;
    let (ox, oy) = overlay_origin(app);

    let new = WebviewWindowBuilder::new(app, NORMAL_LABEL, WebviewUrl::External(url))
        .title("Descshot")
        .inner_size(b.width as f64, b.height as f64)
        .position(ox + b.x as f64, oy + b.y as f64)
        .build()
        .map_err(|e| e.to_string())?;

    let handle = app.clone();
    new.on_window_event(move |event| {
        if let WindowEvent::Destroyed = event {
            handle.exit(0);
        }
    });

    crate::screenshot::hide_overlay(app.clone());

    let _ = old.destroy();
    Ok(())
}

pub fn open_in_browser(app: &AppHandle) -> Result<(), String> {
    let old = app
        .get_webview_window(OVERLAY_LABEL)
        .ok_or("Web overlay is not open")?;

    let window = find(app).ok_or("Web overlay is not open")?;
    let url = window.url().map_err(|e| e.to_string())?;

    app.opener()
        .open_url(url.as_str(), None::<&str>)
        .map_err(|e| e.to_string())?;

    crate::screenshot::close_overlay(app.clone());
    let _ = old.destroy();

    Ok(())
}


pub fn upload_screenshot(app: &AppHandle, image_path: &str) -> Result<(), String> {
    use base64::{engine::general_purpose::STANDARD, Engine as _};

    let window = find(app).ok_or("Web overlay is not open")?;

    let path = std::path::Path::new(image_path);
    let bytes = std::fs::read(path)
        .map_err(|e| format!("Failed to read screenshot: {e}"))?;

    let filename = path
        .file_name()
        .and_then(|name| name.to_str())
        .unwrap_or("screenshot.png");

    let mime = match path
        .extension()
        .and_then(|ext| ext.to_str())
        .unwrap_or("")
        .to_ascii_lowercase()
        .as_str()
    {
        "jpg" | "jpeg" => "image/jpeg",
        "webp" => "image/webp",
        "bmp" => "image/bmp",
        _ => "image/png",
    };

    let base64_data = STANDARD.encode(&bytes);

    let filename_js = serde_json::to_string(filename)
        .map_err(|e| e.to_string())?;
    let mime_js = serde_json::to_string(mime)
        .map_err(|e| e.to_string())?;
    let data_js = serde_json::to_string(&base64_data)
        .map_err(|e| e.to_string())?;

    let script = format!(
        r#"
        (async () => {{
            const filename = {filename_js};
            const mime = {mime_js};
            const encoded = {data_js};

            const binary = atob(encoded);
            const bytes = new Uint8Array(binary.length);

            for (let i = 0; i < binary.length; i++) {{
                bytes[i] = binary.charCodeAt(i);
            }}

            const file = new File([bytes], filename, {{ type: mime }});
            const transfer = new DataTransfer();
            transfer.items.add(file);

            const deadline = Date.now() + 15000;

            while (Date.now() < deadline) {{
                const input = document.querySelector('input[type="file"]');

                if (input) {{
                    input.files = transfer.files;
                    input.dispatchEvent(new Event("input", {{ bubbles: true }}));
                    input.dispatchEvent(new Event("change", {{ bubbles: true }}));
                    return;
                }}

                await new Promise(resolve => setTimeout(resolve, 250));
            }}

            console.error("Screenshot upload failed: no file input found.");
        }})();
        "#
    );

    window.eval(&script).map_err(|e| {
        format!("Failed to execute screenshot upload script: {e}")
    })?;

    Ok(())
}

fn apply_bounds(app: &AppHandle, window: &WebviewWindow, b: Bounds) {
    let (ox, oy) = overlay_origin(app);
    let window = window.clone();

    let _ = app.run_on_main_thread(move || {
        #[cfg(target_os = "linux")]
        {
            use gtk_layer_shell::LayerShell;

            if let Ok(gtk_window) = window.gtk_window() {
                if gtk_window.is_layer_window() {
                    set_layer_bounds(&gtk_window, b);
                    return;
                }
            }
        }

        let _ = window.set_size(tauri::LogicalSize::new(b.width as f64, b.height as f64));
        let _ = window.set_position(tauri::LogicalPosition::new(
            ox + b.x as f64,
            oy + b.y as f64,
        ));
    });
}