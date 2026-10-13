mod actions;
mod cli;
mod config;
mod core;
mod events;
mod screenshot;
mod window;

use actions::commands::{copy, custom_command, ocr, save, save_as, web_search};
use config::commands::{get_config, set_config};
use config::themes::{
    get_current_theme_config, get_theme_config, get_user_css_path,
    read_theme_css, save_theme_config,
};
use screenshot::get_screenshot_temp_dir;
use window::overlay::{hide_overlay, show_overlay};
use window::setup::{close_setup, show_setup};

pub fn run() {
    config::init().expect("failed to initialize config");

    let mut builder = tauri::Builder::default().plugin(tauri_plugin_opener::init());

    if config::config().read().unwrap().single_instance_mode {
        builder = core::handle_single_instance_mode(builder);
    }

    core::run_app(builder)
        .invoke_handler(tauri::generate_handler![
            get_config,
            set_config,
            get_screenshot_temp_dir,
            show_overlay,
            hide_overlay,
            show_setup,
            close_setup,
            copy,
            save,
            save_as,
            ocr,
            custom_command,
            web_search,
            get_theme_config,
            get_current_theme_config,
            save_theme_config,
            read_theme_css,
            get_user_css_path,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

pub fn descshot_dev() -> bool {
    cfg!(feature = "force_dev") || tauri::is_dev()
}

pub fn descshot_float() -> bool {
    cfg!(feature = "force_float")
}
pub fn descshot_force_settings() -> bool {
    cfg!(feature = "force_settings")
}
pub fn descshot_force_setup() -> bool {
    cfg!(feature = "force_setup")
}
