use crate::config::{init, Config};
mod config;
mod overlay;

use tauri::{PhysicalPosition, PhysicalSize};

use tauri::WebviewWindowBuilder;

#[tauri::command]
fn show_overlay(app: tauri::AppHandle) {
    let window = WebviewWindowBuilder::new(
        &app,
        "overlay",
        tauri::WebviewUrl::App("overlay.html".into()),
    )
    .transparent(true)
    .decorations(false)
    .visible(false)
    .build()
    .unwrap();

    #[cfg(target_os = "linux")]
    crate::overlay::linux::init_layer_shell(&window);

    window.show().unwrap();
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            config::commands::get_config,
            config::commands::set_config,
            show_overlay
        ])
        .setup(|app| {
            config::init().expect("failed to initialize config");

            #[cfg(target_os = "macos")]
            {
                use tauri::TitleBarStyle;
                if let Some(window) = app.get_webview_window("overlay") {
                    window.set_title_bar_style(TitleBarStyle::Transparent).ok();
                }
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
