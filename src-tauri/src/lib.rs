mod config;
mod overlay;
mod image;

use tauri::Manager;

use tauri::WebviewWindowBuilder;

#[tauri::command]
fn show_overlay(app: tauri::AppHandle) {
    create_overlay(app.clone());
}

fn create_overlay(app: tauri::AppHandle) {
    println!("show_overlay called");

    if let Some(window) = app.get_webview_window("overlay") {
        println!("overlay already exists, showing existing one");

        window.show().unwrap();
        window.set_focus().unwrap();
        return;
    }

    println!("creating new overlay");

    let window = WebviewWindowBuilder::new(
        &app,
        "overlay",
        tauri::WebviewUrl::App("overlay.html".into()),
    )
        .transparent(true)
        .decorations(false)
        .visible(false)
        .build()
        .expect("failed to create overlay");


    #[cfg(target_os = "linux")]
    {
        crate::overlay::linux::init_layer_shell(&window);
    }


    #[cfg(target_os = "windows")]
    {
        window.set_always_on_top(true).unwrap();
        window.set_focus().unwrap();

        if let Ok(Some(monitor)) = window.current_monitor() {

            window
                .set_position(
                    tauri::Position::Physical(
                        monitor.position()
                    )
                )
                .unwrap();

            window
                .set_size(
                    tauri::Size::Physical(
                        monitor.size()
                    )
                )
                .unwrap();
        }
    }


    window.show().unwrap();
    window.set_focus().unwrap();
}

fn create_setup(app: &tauri::AppHandle) {
    let window =
        WebviewWindowBuilder::new(app, "setup", tauri::WebviewUrl::App("index.html".into()))
            .title("descshot")
            .inner_size(1100.0, 600.0)
            .visible(false)
            .build()
            .expect("failed to create main window");
}

#[tauri::command]
fn show_setup(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("setup") {
        window.show().unwrap();
        window.set_focus().unwrap();
    }
}

#[tauri::command]
fn close_setup(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("setup") {
        window.close().unwrap();
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            config::commands::get_config,
            config::commands::set_config,
            show_overlay,
            show_setup,
            close_setup
        ])
        .setup(|app| {
            config::init().expect("failed to initialize config");

            #[cfg(target_os = "macos")]
            {
                use tauri::TitleBarStyle;
                if let Some(window) = app.get_webview_window("overlay") {
                    window.set_title_bar_style(TitleBarStyle::Transparent).ok();
                }
            }

            let onboarding_complete = config::config().read().unwrap().onboarding_complete;

            if onboarding_complete {
                create_overlay(app.handle().clone());
            } else {
                create_setup(app.handle());
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
