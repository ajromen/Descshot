mod theme_change;

use crate::cli::cli_commands::CliCommands;
use crate::core::theme_change::{handle_accent_changed, handle_wallpaper_changed};
use crate::window::overlay::start_overlay;
use crate::window::settings::start_settings;
use crate::window::setup::create_setup;
use crate::{cli, config, descshot_force_settings, descshot_force_setup, tray};
use tauri::{AppHandle, Builder, Wry};

fn handle_cli_commands(app: &AppHandle, args: Vec<String>) -> bool {
    let mut handled = false;
    let mut opens_window = false;

    for command in cli::parse_args(args.into_iter()) {
        handled = true;

        match command {
            CliCommands::ChangeWallpaper { path } => {
                handle_wallpaper_changed(path).expect("Failed to change config");
            }
            CliCommands::ChangeAccent { accent } => {
                handle_accent_changed(accent).expect("Failed to change config");
            }
            CliCommands::RunSettings => {
                opens_window = true;
                start_settings(app.clone());
            }
        }
    }

    if handled && !opens_window {
        app.exit(0);
    }

    handled
}

pub fn run_app(builder: Builder<Wry>) -> Builder<Wry> {
    builder
        .setup(move |app| {
            let handled = handle_cli_commands(app.handle(), std::env::args().collect());

            tray::ensure_running();

            if handled {
                return Ok(());
            }

            if descshot_force_settings() {
                start_settings(app.handle().clone());
                return Ok(());
            }

            let onboarding_complete = config::config().read().unwrap().onboarding_complete;

            if onboarding_complete && !descshot_force_setup() {
                start_overlay(app.handle());
            } else {
                create_setup(app.handle());
            }

            Ok(())
        })
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
}
