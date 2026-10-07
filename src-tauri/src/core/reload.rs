use crate::config;
use crate::config::config;
use crate::screenshot::close_overlay;
use crate::window::overlay::{show_overlay, start_overlay};
use tauri::Emitter;

pub fn handle_reload_app(_app: tauri::AppHandle, single_instance_mode: bool) {
    if !single_instance_mode {
        return;
    }

    let exe = std::env::current_exe().expect("failed to get executable path");

    std::process::Command::new(exe)
        .spawn()
        .expect("failed to restart Descshot");

    std::process::exit(0);
}

pub fn handle_sys_tray_reload(app: tauri::AppHandle, _single_instance_mode: bool) {
    config::reload().expect("failed to reload config");
    config::update(|cfg| cfg.wallpaper_changed = true).expect("Failed to save config");

    /// TODO FIX RELOADING THE CONFIG
    start_overlay(&app);
}
