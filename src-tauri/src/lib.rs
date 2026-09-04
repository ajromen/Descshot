use crate::window::overlay;
use std::thread;
use std::time::Instant;
use tauri::{Emitter, Listener, Manager};

mod actions;
mod config;
mod events;
mod screenshot;
mod window;

use actions::commands::{copy, custom_command, ocr, save, web_search};

use config::commands::{get_config, set_config};

use config::themes::{get_theme_config, load_material_theme, save_material_theme};

use config::themes::css::read_theme_css;

use window::overlay::{hide_overlay, set_cursor_crosshair, show_overlay};

use window::setup::{close_setup, show_setup};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    config::init().expect("failed to initialize config");

    let single_instance_enabled = config::config().read().unwrap().single_instance_mode;

    let mut builder = tauri::Builder::default().plugin(tauri_plugin_opener::init());

    if single_instance_enabled {
        builder = builder.plugin(tauri_plugin_single_instance::init(|app, argv, _cwd| {
            if argv.iter().any(|arg| arg == "--reload") {
                let exe = std::env::current_exe().expect("failed to get executable path");

                std::process::Command::new(exe)
                    .spawn()
                    .expect("failed to restart Descshot");

                std::process::exit(0);
            }

            let handle = app.clone();

            let _ = app.run_on_main_thread(move || {
                screenshot::capture_screen(handle.clone()).expect("Error capturing the screenshot");
                overlay::show_overlay(handle);
            });
        }));
    }

    builder
        .invoke_handler(tauri::generate_handler![
            get_config,
            set_config,
            show_overlay,
            hide_overlay,
            set_cursor_crosshair,
            show_setup,
            close_setup,
            copy,
            save,
            ocr,
            custom_command,
            web_search,
            get_theme_config,
            load_material_theme,
            save_material_theme,
            read_theme_css,
        ])
        .setup(|app| {
            #[cfg(target_os = "macos")]
            {
                use tauri::TitleBarStyle;

                if let Some(window) = app.get_webview_window("overlay") {
                    window.set_title_bar_style(TitleBarStyle::Transparent).ok();
                }
            }

            let onboarding_complete = config::config().read().unwrap().onboarding_complete;

            if onboarding_complete {
                start_overlay(app);
            } else {
                window::setup::create_setup(app.handle());
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

pub fn start_overlay(app: &mut tauri::App) {
    let mut t = Instant::now();
    let mut lap = |label: &str| {
        if descshot_dev() {
            println!("{label}: {:?}", t.elapsed());
            t = Instant::now();
        }
    };

    config::themes::init_theme_config(app.handle().clone())
        .expect("failed to initialize theme config");
    lap("start");
    let handle = app.handle().clone();
    let handle = thread::spawn(move || {
        screenshot::capture_screen(handle).unwrap();
    });
    window::overlay::create_overlay(app.handle().clone());
    lap("overlay created");

    handle.join().unwrap();
    lap("wait for screenshot");

    window::overlay::show_overlay(app.handle().clone());
    lap("overlay shown");
}

pub fn descshot_dev() -> bool {
    cfg!(feature = "force_dev") || tauri::is_dev()
}

pub fn descshot_float() -> bool {
    cfg!(feature = "force_float")
}
