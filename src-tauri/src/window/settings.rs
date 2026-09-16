use tauri::{Manager, WebviewWindowBuilder};

fn create_settings(app: &tauri::AppHandle) {
    let _window = WebviewWindowBuilder::new(
        app,
        "settings",
        tauri::WebviewUrl::App("settings.html".into()),
    )
    .title("descshot")
    .inner_size(500.0, 800.0)
    .min_inner_size(450.0, 600.0)
    .visible(false)
    .build()
    .expect("failed to create settings window");
}

fn show_settings(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("settings") {
        window.show().unwrap();
        window.set_focus().unwrap();
    }
}

pub fn close_settings(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("settings") {
        window.close().unwrap();
    }
}

pub fn start_settings(app: tauri::AppHandle) {
    create_settings(&app);
    show_settings(app);
}
