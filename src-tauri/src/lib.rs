use crate::config::{init, Config};
mod config;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            config::commands::get_config,
            config::commands::set_config
        ])
        .setup(|_| {
            config::init().expect("failed to initialize config");
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
