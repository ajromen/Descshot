mod config;
mod overlay;

use tauri::Manager;

use tauri::WebviewWindowBuilder;
fn show_overlay(app: tauri::AppHandle) {
    println!("show_overlay called");

    // If overlay already exists, don't create another one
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
    crate::overlay::linux::init_layer_shell(&window);

    window.show().unwrap();
    window.set_focus().unwrap();
}

fn create_main(app: &tauri::AppHandle) {
    let window = WebviewWindowBuilder::new(
        app,
        "main",
        tauri::WebviewUrl::App("index.html".into()),
    )
        .title("descshot")
        .inner_size(1100.0, 600.0).visible(false)
        .build()
        .expect("failed to create main window");

    window.show().unwrap();
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            config::commands::get_config,
            config::commands::set_config,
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

            let onboarding_complete =
                config::config()
                    .read()
                    .unwrap()
                    .onboarding_complete;


            if onboarding_complete {
                show_overlay(app.handle().clone());
            } else {
                create_main(app.handle());
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
