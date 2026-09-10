use crate::window::overlay;
use tauri::Manager;
use std::thread;
use std::time::Instant;

mod actions;
mod config;
mod events;
mod screenshot;
mod window;

use actions::commands::{copy, custom_command, ocr, save, save_as, web_search};

use config::commands::{get_config, set_config};

use config::themes::{get_theme_config, load_material_theme, save_material_theme};

use config::themes::css::read_theme_css;

use window::overlay::{hide_overlay, set_cursor_crosshair, show_overlay};

use window::settings::{close_settings, show_settings};
use window::setup::{close_setup, show_setup};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    config::init().expect("failed to initialize config");

    let single_instance_enabled = config::config().read().unwrap().single_instance_mode;

    let wallpaper = handle_wallpaper_argument();

    if wallpaper.unwrap() && !single_instance_enabled {
        return;
    }

    let mut builder = tauri::Builder::default().plugin(tauri_plugin_opener::init());

    let settings_mode = std::env::args().any(|arg| arg == "--settings");

    if single_instance_enabled {
        builder = builder.plugin(tauri_plugin_single_instance::init(|app, argv, _cwd| {
            let mut args = argv.iter();

            while let Some(arg) = args.next() {
                if arg == "--reload" {
                    let exe = std::env::current_exe().expect("failed to get executable path");

                    std::process::Command::new(exe)
                        .spawn()
                        .expect("failed to restart Descshot");

                    std::process::exit(0);
                }

                if arg == "--set-wallpaper" {
                    let Some(_wallpaper_path) = args.next() else {
                        eprintln!("--set-wallpaper requires a path");
                        return;
                    };

                    let _handle = app.clone();

                    let _ = app.run_on_main_thread(move || {
                        if let Err(e) = config::themes::reload_theme_config() {
                            eprintln!("Failed to reload theme config: {e}");
                        }
                    });

                    return;
                }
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
            get_screenshot_temp_dir,
            show_overlay,
            hide_overlay,
            set_cursor_crosshair,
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
            #[cfg(target_os = "macos")]
            {
                use tauri::TitleBarStyle;

                if let Some(window) = app.get_webview_window("overlay") {
                    window.set_title_bar_style(TitleBarStyle::Transparent).ok();
                }
            }
            if settings_mode {
                window::settings::create_settings(&app.handle().clone());
                window::settings::show_settings(app.handle().clone());
                return Ok(());
            }

            let onboarding_complete = config::config().read().unwrap().onboarding_complete;

            if onboarding_complete {
                start_overlay(app);
            } else {
                window::setup::create_setup(app.handle());
            }

            Ok(())
        })
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

#[tauri::command]
fn get_screenshot_temp_dir() -> String {
    let mut path = std::env::temp_dir();
    path.push("");
    path.to_string_lossy().to_string()
}
fn handle_wallpaper_argument() -> Result<bool, String> {
    let mut args = std::env::args();

    while let Some(arg) = args.next() {
        if arg == "--set-wallpaper" {
            let wallpaper_path = args
                .next()
                .ok_or_else(|| "--set-wallpaper requires a path".to_string())?;

            let path = config::themes::theme_config_path("material")?;

            let mut theme = if path.exists() {
                config::themes::load_material_theme()?
            } else {
                config::themes::MaterialThemeConfig::new_default_theme()
            };

            theme.base.wallpaper_path = wallpaper_path;
            theme.base.wallpaper_changed = true;

            config::themes::save_material_theme(theme)?;

            return Ok(true);
        }
    }

    Ok(false)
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
