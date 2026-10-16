use crate::web_overlay::{close, create, find, hide, open_in_browser, show, to_normal_window, upload_screenshot};
use tauri::AppHandle;

#[tauri::command]
pub async fn web_overlay_create(
    app: AppHandle,
    url: String,
    x: i32,
    y: i32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    create(&app, &url, x, y, width, height)
}
#[tauri::command]
pub async fn web_overlay_show(app: AppHandle) -> Result<(), String> {
    show(&app)
}

#[tauri::command]
pub async fn web_overlay_hide(app: AppHandle) -> Result<(), String> {
    hide(&app)
}

#[tauri::command]
pub async fn web_overlay_close(app: AppHandle) -> Result<(), String> {
    close(&app)
}

#[tauri::command]
pub async fn web_overlay_to_normal_window(app: AppHandle) -> Result<(), String> {
    to_normal_window(&app)
}

#[tauri::command]
pub async fn web_overlay_upload_screenshot(
    app: AppHandle,
    image_path: String,
) -> Result<(), String> {
    upload_screenshot(&app, &image_path)
}

#[tauri::command]
pub async fn web_overlay_go_back(app: AppHandle) -> Result<(), String> {
    let window = find(&app).ok_or("Web overlay is not open")?;

    window
        .eval("window.history.back();")
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn web_overlay_go_forward(app: AppHandle) -> Result<(), String> {
    let window = find(&app).ok_or("Web overlay is not open")?;

    window
        .eval("window.history.forward();")
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn web_overlay_open_in_browser(app: AppHandle) -> Result<(), String> {
    open_in_browser(&app)
}
