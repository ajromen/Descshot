use crate::screenshot;
use tauri::{Manager, WebviewWindowBuilder};

pub fn create_setup(app: &tauri::AppHandle) {
    let _window =
        WebviewWindowBuilder::new(app, "setup", tauri::WebviewUrl::App("index.html".into()))
            .title("descshot")
            .inner_size(1100.0, 600.0)
            .visible(false)
            .build()
            .expect("failed to create main window");
}

#[tauri::command]
pub fn show_setup(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("setup") {
        window.show().unwrap();
        window.set_focus().unwrap();
    }
}

#[tauri::command]
pub fn close_setup(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("setup") {
        window.close().unwrap();
    }
    screenshot::capture_screen(app).expect("Screenshot failed");
}
