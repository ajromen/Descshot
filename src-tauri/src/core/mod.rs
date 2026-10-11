mod reload;
mod theme_change;
mod tray;

use crate::cli::cli_commands::CliCommands;
use crate::core::reload::handle_reload_app;
use crate::core::theme_change::{handle_accent_changed, handle_wallpaper_changed};
use crate::window::overlay::{show_overlay, start_overlay};
use crate::window::settings::start_settings;
use crate::window::setup::create_setup;
use crate::{cli, config, descshot_force_settings, descshot_force_setup, screenshot};
use tauri::{Builder, Wry};
use which::NonFatalErrorHandler;

fn handle_cli_commands(
    app: tauri::AppHandle,
    args: Vec<String>,
    single_instance_mode: bool,
) -> bool {
    let commands = cli::parse_args(args.into_iter());
    let mut handled = false;

    for command in commands {
        match command {
            CliCommands::ChangeWallpaper { path } => {
                handled = true;
                handle_wallpaper_changed(app.clone(), path, single_instance_mode)
                    .expect("Failed to change config");
            }
            CliCommands::ChangeAccent { accent } => {
                handled = true;
                handle_accent_changed(app.clone(), accent, single_instance_mode)
                    .expect("Failed to change config");
            }
            CliCommands::ReloadApp => {
                handle_reload_app(app.clone(), single_instance_mode);
            }
            CliCommands::RunSettings => {
                handled = true;
                start_settings(app.clone());
            }
            CliCommands::ReloadSilent => {
                handled = true;
                handle_reload_app(app.clone(), single_instance_mode);
            }
        }
    }

    handled
}

pub fn handle_single_instance_mode(builder: Builder<Wry>) -> Builder<Wry> {
    builder.plugin(tauri_plugin_single_instance::init(|app, argv, _cwd| {
        let handled = handle_cli_commands(app.clone(), argv, true);

        if handled {
            return;
        }

        let app_handle = app.clone();
        let _ = app.run_on_main_thread(move || {
            screenshot::capture_screen(app_handle.clone()).expect("Error capturing the screenshot");
            show_overlay(app_handle.clone());
        });
    }))
}

pub fn run_app(builder: Builder<Wry>) -> Builder<Wry> {
    builder
        .setup(move |app| {
            tray::init(app.handle()).unwrap();
            let handled =
                handle_cli_commands(app.handle().clone(), std::env::args().collect(), false);

            if handled {
                return Ok(());
            }

            if descshot_force_settings() {
                start_settings(app.handle().clone());
                return Ok(());
            }

            let onboarding_complete = config::config().read().unwrap().onboarding_complete;

            if onboarding_complete && !descshot_force_setup() {
                start_overlay(&app.handle().clone());
            } else {
                create_setup(app.handle());
            }

            Ok(())
        })
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
}
