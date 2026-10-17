#[cfg(target_os = "linux")]
use crate::screenshot::linux::tune_webkit_settings;
use crate::{config, descshot_dev, screenshot, window};
use std::thread;
use std::time::Instant;
use tauri::{Emitter, Manager, WebviewWindowBuilder};

/// Shows overlay window / create and shows it if it doesn't exist
#[tauri::command]
pub fn show_overlay(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("overlay") {
        window.show().unwrap();
        window.set_focus().unwrap();

        #[cfg(target_os = "linux")]
        if !gtk_layer_shell::is_supported() {
            window.set_fullscreen(true).unwrap();
        }

        #[cfg(target_os = "windows")]
        {
            use crate::screenshot::windows::fullscreen_window;

            fullscreen_window(&window);
            window.set_always_on_top(true).unwrap();
        }
        let _ = app.emit("overlay-shown", ());
        return;
    }

    create_overlay(app.clone());
    show_overlay(app);
}


#[tauri::command]
pub fn close_overlay(app: tauri::AppHandle) {
    screenshot::close_overlay(app);
}

/// Creates but doesn't show the overlay window
pub fn create_overlay(app: tauri::AppHandle) {
    if let Some(_window) = app.get_webview_window("overlay") {
        return;
    }

    let builder = WebviewWindowBuilder::new(
        &app,
        "overlay",
        tauri::WebviewUrl::App("overlay.html".into()),
    )
    .transparent(true)
    .decorations(false)
    .visible(false)
    .resizable(false);

    #[cfg(target_os = "windows")]
    let builder = builder.shadow(false);

    let window = builder.build().expect("failed to create overlay");

    #[cfg(target_os = "linux")]
    {
        crate::screenshot::linux::init_layer_shell(app, &window);
        tune_webkit_settings(&window)
    }

    #[cfg(target_os = "windows")]
    {
        use crate::screenshot::windows::fullscreen_window;

        window.set_always_on_top(true).unwrap();
        window.set_focus().unwrap();

        fullscreen_window(&window);
        return;
    }

    #[cfg(target_os = "macos")]
    {
        window.set_always_on_top(true).unwrap();
        window.set_fullscreen(true).unwrap();
        window.set_focus().unwrap();

        use tauri::TitleBarStyle;

        window.set_title_bar_style(TitleBarStyle::Transparent).ok();
        return;
    }
}


/// Starts overlay creation process
pub fn start_overlay(app: & tauri::AppHandle) {
    let mut t = Instant::now();
    let mut lap = |label: &str| {
        if descshot_dev() {
            println!("{label}: {:?}", t.elapsed());
            t = Instant::now();
        }
    };

    config::themes::init_theme_config(app.clone())
        .expect("failed to initialize theme config");
    lap("start");
    let handle = app.clone();
    let handle = thread::spawn(move || {
        screenshot::capture_screen(handle).unwrap();
    });
    create_overlay(app.clone());
    lap("overlay created");

    handle.join().unwrap();
    lap("wait for screenshot");

    window::overlay::show_overlay(app.clone());
    lap("overlay shown");
}
