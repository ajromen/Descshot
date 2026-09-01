#[cfg(target_os = "linux")]
use tauri::WebviewWindow;

#[cfg(target_os = "linux")]
use gtk::prelude::*;

#[cfg(target_os = "linux")]
use glib::Propagation;

#[cfg(target_os = "linux")]
use gtk_layer_shell::{Edge, KeyboardMode, Layer, LayerShell};


#[cfg(target_os = "linux")]
pub fn init_layer_shell(window: &WebviewWindow) {
    let gtk_window = window.gtk_window().expect("Expected GTK window");

    if gtk_layer_shell::is_supported() {
        gtk_window.init_layer_shell();
        gtk_window.set_layer(Layer::Overlay);
        gtk_window.set_anchor(Edge::Top, true);
        gtk_window.set_anchor(Edge::Bottom, true);
        gtk_window.set_anchor(Edge::Left, true);
        gtk_window.set_anchor(Edge::Right, true);

        gtk_window.set_exclusive_zone(-1);

        gtk_window.set_keyboard_mode(KeyboardMode::Exclusive);
    }
    gtk_window.set_can_focus(true);

    gtk_window.connect_key_press_event(|window, event| {
        let key = event.keyval();
        let state = event.state();
        let ctrl_pressed = state.contains(gtk::gdk::ModifierType::CONTROL_MASK);

        if !ctrl_pressed
            && (key == gtk::gdk::keys::constants::Escape
                || key == gtk::gdk::keys::constants::q
                || key == gtk::gdk::keys::constants::c)
        {
            window.hide();
        }

        Propagation::Proceed
    });
}

#[cfg(target_os = "linux")]
pub(crate) fn capture_screen() -> Result<String, String> {
    let tmp_path = "/tmp/circle_search_capture.png".to_string();

    if std::env::var("WAYLAND_DISPLAY").is_ok() {
        capture_wayland(&tmp_path)?;
    } else if std::env::var("DISPLAY").is_ok() {
        capture_x11(&tmp_path)?;
    } else {
        return Err("No display server detected".to_string());
    }

    Ok(tmp_path)
}

fn capture_x11(out_path: &str) -> Result<(), String> {
    use x11rb::connection::Connection;
    use x11rb::protocol::xproto::*;
    use x11rb::rust_connection::RustConnection;

    let (conn, screen_num) = RustConnection::connect(None).map_err(|e| e.to_string())?;
    let screen = &conn.setup().roots[screen_num];

    let width = screen.width_in_pixels;
    let height = screen.height_in_pixels;
    let root = screen.root;

    let reply = conn
        .get_image(ImageFormat::Z_PIXMAP, root, 0, 0, width, height, u32::MAX)
        .map_err(|e| e.to_string())?
        .reply()
        .map_err(|e| e.to_string())?;

    let mut rgba = vec![0u8; width as usize * height as usize * 4];

    for (src, dst) in reply.data.chunks_exact(4).zip(rgba.chunks_exact_mut(4)) {
        dst[0] = src[2];
        dst[1] = src[1];
        dst[2] = src[0];
        dst[3] = 255;
    }

    image::save_buffer(
        out_path,
        &rgba,
        width as u32,
        height as u32,
        image::ColorType::Rgba8,
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}

fn capture_wayland(out_path: &str) -> Result<(), String> {
    // wlroots
    if let Ok(status) = std::process::Command::new("grim").arg(out_path).status() {
        if status.success() {
            return Ok(());
        }
    }

    // xdg desktop portal
    capture_portal(out_path)
}

fn capture_portal(out_path: &str) -> Result<(), String> {
    use ashpd::desktop::screenshot::Screenshot;

    pollster::block_on(async {
        let response = Screenshot::request()
            .interactive(false)
            .modal(true)
            .send()
            .await
            .map_err(|e| e.to_string())?
            .response()
            .map_err(|e| e.to_string())?;

        let uri = response.uri().to_string();
        let src_path = uri
            .strip_prefix("file://")
            .ok_or_else(|| format!("Unexpected URI from portal: {uri}"))?;

        std::fs::copy(src_path, out_path).map_err(|e| e.to_string())?;
        std::fs::remove_file(src_path).map_err(|e| e.to_string())?;
        
        Ok(())
    })
}
