mod theme_change;
mod reload;

use crate::window::overlay;
use crate::window::settings::start_settings;
use crate::{cli, config, screenshot, window};
use tauri::{Builder, Wry};

use std::thread;
use std::time::Instant;
use tauri::Manager;

use crate::actions::commands::{copy, custom_command, ocr, save, save_as, web_search};

use config::commands::{get_config, set_config};

use config::themes::{get_theme_config, load_material_theme, save_material_theme};

use config::themes::css::read_theme_css;

use window::overlay::{hide_overlay, set_cursor_crosshair, show_overlay};

use crate::cli::cli_commands::CliCommands;
use crate::core::theme_change::handle_wallpaper_changed;
use crate::window::overlay::start_overlay;
use crate::window::setup::create_setup;
use screenshot::get_screenshot_temp_dir;
use window::settings::{close_settings, show_settings};
use window::setup::{close_setup, show_setup};
use crate::core::reload::handle_reload_app;

pub fn run() {
    config::init().expect("failed to initialize config");

    let mut builder = tauri::Builder::default().plugin(tauri_plugin_opener::init());

    if config::config().read().unwrap().single_instance_mode {
        builder = handle_single_instance_mode(builder);
    }

    run_app(builder);
}

pub fn handle_single_instance_mode(mut builder: Builder<Wry>) -> Builder<Wry> {
    builder.plugin(tauri_plugin_single_instance::init(|app, argv, _cwd| {
        handle_cli_commands(app.clone(), true);

        let _ = app.run_on_main_thread(move || {
            screenshot::capture_screen(app.clone()).expect("Error capturing the screenshot");
            show_overlay(app.clone());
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

fn run_app(builder: Builder<Wry>) {
    builder
        .invoke_handler(tauri::generate_handler![
            get_config,
            set_config,
            get_screenshot_temp_dir,
            show_overlay,
            hide_overlay,
            show_setup,
            close_setup,
            show_settings,
            close_settings,
            copy,
            save,
            save_as,
            ocr,
            custom_command,
            web_search,
            get_theme_config,
            load_material_theme,
            save_material_theme,
            read_theme_css,
        ])
        .setup(move |app| {
            handle_cli_commands(app.clone(), false);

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
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
