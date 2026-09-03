use crate::window::overlay;
use std::thread;
use std::time::Instant;
use tauri::{Emitter, Manager};

mod actions;
mod config;
mod events;
mod screenshot;
mod window;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_single_instance::init(|app, argv, _cwd| {
            if argv.iter().any(|arg| arg == "--reload") {
                println!("Reload signal received from terminal");
                if let Some(window) = app.get_webview_window("overlay") {
                    let _ = window.emit("reload-app-state", ());
                }
            }

            overlay::show_overlay(app.clone());
        }))
        .invoke_handler(tauri::generate_handler![
            config::commands::get_config,
            config::commands::set_config,
            window::overlay::show_overlay,
            window::overlay::hide_overlay,
            window::overlay::set_cursor_crosshair,
            window::setup::show_setup,
            window::setup::close_setup,
            actions::commands::copy,
            actions::commands::save,
            actions::commands::ocr,
            actions::commands::custom_command,
            actions::commands::web_search,
            config::themes::get_theme_config,
            config::themes::load_material_theme,
            config::themes::save_material_theme,
            config::themes::css::read_theme_css
        ])
        .setup(|app| {
            let mut t = Instant::now();
            let mut lap = |label: &str| {
                if descshot_dev() {
                    println!("{label}: {:?}", t.elapsed());
                    t = Instant::now();
                }
            };

            config::init().expect("failed to initialize config");
            config::themes::init_theme_config(app.handle().clone())
                .expect("failed to initialize theme config");

            #[cfg(target_os = "macos")]
            {
                use tauri::TitleBarStyle;
                if let Some(window) = app.get_webview_window("overlay") {
                    window.set_title_bar_style(TitleBarStyle::Transparent).ok();
                }
            }

            let onboarding_complete = config::config().read().unwrap().onboarding_complete;

            if onboarding_complete {
                lap("start");
                let handle = thread::spawn(|| {
                    screenshot::capture_screen().unwrap();
                });
                window::overlay::create_overlay(app.handle().clone());
                lap("overlay created");

                handle.join().unwrap();
                lap("wait for screenshot");

                window::overlay::show_overlay(app.handle().clone());
                lap("overlay shown");
            } else {
                window::setup::create_setup(app.handle());
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

pub fn descshot_dev() -> bool {
    cfg!(feature = "force_dev") || tauri::is_dev()
}

pub fn descshot_float() -> bool {
    cfg!(feature = "force_float")
}
