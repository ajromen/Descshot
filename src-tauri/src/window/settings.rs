use crate::{screenshot, window};
use tauri::{Manager, WebviewWindowBuilder};

pub fn create_settings(app: &tauri::AppHandle) {
    let _window = WebviewWindowBuilder::new(
        app,
        "settings",
        tauri::WebviewUrl::App("settings.html".into()),
    )
    .title("descshot")
    .inner_size(500.0, 700.0)
    .visible(false)
    .build()
    .expect("failed to create settings window");
}

#[tauri::command]
pub fn show_settings(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("settings") {
        window.show().unwrap();
        window.set_focus().unwrap();
    }
}

#[tauri::command]
pub fn close_settings(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("settings") {
        window.close().unwrap();
    }
}

pub fn start_settings(app: tauri::AppHandle) {
    create_settings(&app);
    show_settings(app);
}
