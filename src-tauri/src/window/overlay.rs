use tauri::{Manager, WebviewWindowBuilder};

#[tauri::command]
pub fn show_overlay(app: tauri::AppHandle) {
    create_overlay(app.clone());
}

#[tauri::command]
pub fn hide_overlay(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("setup") {
        window.hide().unwrap();
    }
}

pub fn create_overlay(app: tauri::AppHandle) {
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
                .set_position(tauri::Position::Physical(*monitor.position()))
                .unwrap();

            window
                .set_size(tauri::Size::Physical(*monitor.size()))
                .unwrap();
        }
    }

    window.show().unwrap();
    window.set_focus().unwrap();
}


