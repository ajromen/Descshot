mod theme_change;
mod reload;

use crate::window::overlay;
use crate::window::settings::start_settings;
use crate::{cli, config, screenshot, window};
use tauri::{Builder, Wry};

use std::thread;
use std::time::Instant;
use tauri::Manager;

use crate::cli::cli_commands::CliCommands;
use crate::core::reload::handle_reload_app;
use crate::core::theme_change::handle_wallpaper_changed;
use crate::window::overlay::{show_overlay, start_overlay};
use crate::window::setup::create_setup;

pub fn handle_single_instance_mode(builder: Builder<Wry>) -> Builder<Wry> {
    builder.plugin(tauri_plugin_single_instance::init(|app, _argv, _cwd| {
        handle_cli_commands(app.clone(), true);

        let app_handle = app.clone();
        let _ = app.run_on_main_thread(move || {
            screenshot::capture_screen(app_handle.clone()).expect("Error capturing the screenshot");
            show_overlay(app_handle.clone());
        });
    }))
}

fn handle_cli_commands(app: tauri::AppHandle, single_instance_mode: bool) {
    let commands = cli::parse_args(std::env::args());

    for command in commands {
        match command {
            CliCommands::ChangeWallpaper { path } => {
                handle_wallpaper_changed(app.clone(), path, single_instance_mode)
                    .expect("Failed to change config");
            }
            CliCommands::ReloadApp => {
                handle_reload_app(app.clone(), single_instance_mode);
            }
            CliCommands::RunSettings => {}
        }
    }
}

pub fn run_app(builder: Builder<Wry>) -> Builder<Wry> {
    builder
        .setup(move |app| {
            handle_cli_commands(app.handle().clone(), false);

            let onboarding_complete = config::config().read().unwrap().onboarding_complete;

            if onboarding_complete {
                start_overlay(app);
            } else {
                create_setup(app.handle());
            }

            Ok(())
        })
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
}
