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
            fullscreen_window(&window);
            window.set_always_on_top(true).unwrap();
        }
        let _ = app.emit("overlay-shown", ());
        return;
    }

    create_overlay(app.clone());
    show_overlay(app);
}

#[cfg(target_os = "windows")]
fn fullscreen_window(window: &tauri::WebviewWindow) {
    if let Ok(Some(monitor)) = window.current_monitor() {
        let size = monitor.size().clone();

        window
            .set_position(tauri::Position::Physical(tauri::PhysicalPosition {
                x: 0,
                y: 0,
            }))
            .unwrap();

        window.set_size(tauri::Size::Physical(size)).unwrap();
    }
}

#[tauri::command]
pub fn hide_overlay(app: tauri::AppHandle) {
    screenshot::hide_or_close_overlay(app);
}

/// Creates but doesn't show the overlay window
pub fn create_overlay(app: tauri::AppHandle) {
    if let Some(_window) = app.get_webview_window("overlay") {
        return;
    }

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
        crate::screenshot::linux::init_layer_shell(app, &window);
        tune_webkit_settings(&window)
    }

    #[cfg(target_os = "windows")]
    {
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

#[tauri::command]
pub fn set_cursor_crosshair(app: tauri::AppHandle, enabled: bool) {
    if let Some(window) = app.get_webview_window("overlay") {
        let icon = if enabled {
            tauri::CursorIcon::Crosshair
        } else {
            tauri::CursorIcon::Default
        };
        window.set_cursor_icon(icon).ok();
    }
}

/// Starts overlay creation process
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
    create_overlay(app.handle().clone());
    lap("overlay created");

    handle.join().unwrap();
    lap("wait for screenshot");

    window::overlay::show_overlay(app.handle().clone());
    lap("overlay shown");
}
