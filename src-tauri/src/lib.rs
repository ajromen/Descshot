mod actions;
mod cli;
mod config;
mod core;
mod events;
mod screenshot;
mod tray;
mod webkit_env;
mod window;
mod web_overlay;
pub mod assets;

use crate::core::theme_change::{set_accent, set_wallpaper};
use crate::web_overlay::commands::{web_overlay_close, web_overlay_create, web_overlay_go_back, web_overlay_go_forward, web_overlay_hide, web_overlay_open_in_browser, web_overlay_show, web_overlay_to_normal_window, web_overlay_upload_screenshot};
use actions::commands::{copy, custom_command, ocr, save, save_as, web_search};
use config::commands::{get_config, set_config, set_wallpaper_changed};
use config::themes::{
    get_current_theme_config, get_theme_config, get_user_css_path, read_theme_css,
    restore_theme_defaults, save_theme_config,
};
use screenshot::get_screenshot_temp_dir;
use tauri::AppHandle;
use window::overlay::{close_overlay, show_overlay};
use window::setup::{close_setup, show_setup};
use crate::assets::allow_image_asset;

pub fn run() {
    webkit_env::apply();

    if tray::is_requested() {
        tray::run();
        return;
    }

    config::init().expect("failed to initialize config");

    core::run_app(tauri::Builder::default())
        .invoke_handler(tauri::generate_handler![
            get_config,
            set_config,
            set_wallpaper_changed,
            set_wallpaper,
            set_accent,
            get_screenshot_temp_dir,
            show_overlay,
            close_overlay,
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
            restore_theme_defaults,
            save_theme_config,
            read_theme_css,
            get_user_css_path,
            web_overlay_create,
            web_overlay_show,
            web_overlay_hide,
            web_overlay_close,
            web_overlay_to_normal_window,
            web_overlay_upload_screenshot,
            web_overlay_go_back,
            web_overlay_go_forward,
            web_overlay_open_in_browser,
            allow_image_asset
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
