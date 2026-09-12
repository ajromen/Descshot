use crate::window::overlay;
use std::thread;
use std::time::Instant;
use tauri::Manager;

mod actions;
mod cli;
mod config;
mod events;
mod screenshot;
mod window;
mod core;

use actions::commands::{copy, custom_command, ocr, save, save_as, web_search};

use config::commands::{get_config, set_config};

use config::themes::{get_theme_config, load_material_theme, save_material_theme};

use config::themes::css::read_theme_css;

use window::overlay::{hide_overlay, set_cursor_crosshair, show_overlay};

use crate::window::overlay::start_overlay;
use crate::window::setup::create_setup;
use screenshot::get_screenshot_temp_dir;
use window::settings::{close_settings, show_settings};
use window::setup::{close_setup, show_setup};

pub fn run() {

    core::run()


}

pub fn descshot_dev() -> bool {
    cfg!(feature = "force_dev") || tauri::is_dev()
}

pub fn descshot_float() -> bool {
    cfg!(feature = "force_float")
}
