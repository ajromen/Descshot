use tauri::{Manager, WebviewWindowBuilder};


/// Shows overlay window / create and shows it if it doesn't exist
#[tauri::command]
pub fn show_overlay(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("overlay") {
        // println!("overlay already exists, showing existing one");

        window.show().unwrap();
        window.set_focus().unwrap();

        #[cfg(target_os = "windows")]
        {
            fullscreen_window(&window);
            window.set_always_on_top(true).unwrap();
        }

        return;
    }
    //fallback impossible to come to this
    // println!("overlay doesnt exists, creating new one");

    create_overlay(app.clone());
    show_overlay(app);
}


/// Windows specific aditional settings
#[cfg(target_os = "windows")]
#[cfg(target_os = "windows")]
fn fullscreen_window(window: &tauri::WebviewWindow) {
    if let Ok(Some(monitor)) = window.current_monitor() {

        let size = monitor.size();

        window
            .set_position(
                tauri::Position::Physical(
                    tauri::PhysicalPosition {
                        x: 0,
                        y: 0,
                    }
                )
            )
            .unwrap();

        window
            .set_size(
                tauri::Size::Physical(size)
            )
            .unwrap();
    }
}

#[tauri::command]
pub fn hide_overlay(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("overlay") {
        // window.hide().unwrap();
        window.close().unwrap();//swap when deamon created
    }
}

/// Creates but doesn't show the overlay window
pub fn create_overlay(app: tauri::AppHandle) {
    // println!("create_overlay called");

    if let Some(_window) = app.get_webview_window("overlay") {
        // println!("overlay already exists");
        return;
    }

    // println!("creating new overlay");

    let window = WebviewWindowBuilder::new(
        &app,
        "overlay",
        tauri::WebviewUrl::App("overlay.html".into()),
    )
    .transparent(true)
    .decorations(false)
    .visible(false)
    .build().expect("failed to create overlay");

    #[cfg(target_os = "linux")]
    {
        crate::overlay::linux::init_layer_shell(&window);
        return;
    }

    #[cfg(target_os = "windows")]
    {
        window.set_always_on_top(true).unwrap();
        window.set_focus().unwrap();

        fullscreen_window(window);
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