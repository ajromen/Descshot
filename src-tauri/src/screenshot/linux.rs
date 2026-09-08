#[cfg(target_os = "linux")]
use tauri::WebviewWindow;

#[cfg(target_os = "linux")]
use gtk::prelude::*;


use crate::{descshot_dev, descshot_float};
use crate::screenshot::wait_group::handle_save;
#[cfg(target_os = "linux")]
use gtk_layer_shell::{Edge, KeyboardMode, Layer, LayerShell};
use image::{DynamicImage, ImageFormat};
use libwayshot::WayshotConnection;
use std::process::{Command, Stdio};
use std::sync::{Mutex, OnceLock};

#[cfg(target_os = "linux")]
pub fn init_layer_shell(_app: tauri::AppHandle, window: &WebviewWindow) {
    let gtk_window = window.gtk_window().expect("Expected GTK window");

    if descshot_float() {
        return;
    }

    if gtk_layer_shell::is_supported() {
        gtk_window.init_layer_shell();
        gtk_window.set_layer(Layer::Overlay);
        gtk_window.set_namespace("descshot");
        gtk_window.set_anchor(Edge::Top, true);
        gtk_window.set_anchor(Edge::Bottom, true);
        gtk_window.set_anchor(Edge::Left, true);
        gtk_window.set_anchor(Edge::Right, true);

        gtk_window.set_exclusive_zone(-1);

        gtk_window.set_keyboard_mode(KeyboardMode::Exclusive);
    }
    gtk_window.set_can_focus(true);
}

#[cfg(target_os = "linux")]
pub fn tune_webkit_settings(window: &tauri::WebviewWindow) {
    use webkit2gtk::{CacheModel, SettingsExt, WebContextExt, WebViewExt};

    let _ = window.with_webview(|webview| {
        let wv = webview.inner();
        if let Some(ctx) = WebViewExt::context(&wv) {
            ctx.set_cache_model(CacheModel::DocumentViewer);
        }
        if let Some(settings) = WebViewExt::settings(&wv) {
            settings.set_enable_page_cache(false);
            settings.set_enable_developer_extras(false);
        }
    });
}

#[cfg(target_os = "linux")]
pub(crate) fn capture_screen(out_path: &str) -> Result<DynamicImage, String> {
    if std::env::var("WAYLAND_DISPLAY").is_ok() {
        return capture_wayland(&out_path);
    }

    if std::env::var("DISPLAY").is_ok() {
        capture_x11(&out_path)
    } else {
        Err("No display server detected".to_string())
    }
}

fn capture_x11(out_path: &str) -> Result<DynamicImage, String> {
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

    let image = DynamicImage::ImageRgba8(
        image::RgbaImage::from_raw(width as u32, height as u32, rgba)
            .ok_or_else(|| "Failed to create image".to_string())?,
    );

    let image_to_save = image.clone();
    let out_path = out_path.to_string();

    let handle = std::thread::spawn(move || {
        let tmp_path = format!("{out_path}.tmp");
        if let Err(e) = image_to_save.save_with_format(&tmp_path, image::ImageFormat::Png) {
            eprintln!("Failed to save X11 screenshot: {e}");
            return;
        }
        if let Err(e) = std::fs::rename(&tmp_path, &out_path) {
            eprintln!("Failed to finalize screenshot: {e}");
        }
    });
    handle_save(handle);

    Ok(image)
}

static WAYSHOT_CONNECTION: OnceLock<Mutex<WayshotConnection>> = OnceLock::new();

fn get_wayshot_connection() -> &'static Mutex<WayshotConnection> {
    WAYSHOT_CONNECTION.get_or_init(|| Mutex::new(WayshotConnection::new().unwrap()))
}


fn capture_wayland(out_path: &str) -> Result<DynamicImage, String> {
    match get_wayshot_connection().lock() {
        Ok(connection) => match connection.screenshot_all(false) {
            Ok(image_buffer) => {
                let save_path = out_path.to_string();
                let image_to_save = image_buffer.clone(); // uses more ram but faster

                let handle = std::thread::spawn(move || {
                    let tmp_path = format!("{save_path}.tmp");
                    if let Err(e) = image_to_save.save_with_format(&tmp_path, ImageFormat::Png) {
                        eprintln!("Failed to save X11 screenshot: {e}");
                        return;
                    }
                    if let Err(e) = std::fs::rename(&tmp_path, &save_path) {
                        eprintln!("Failed to finalize screenshot: {e}");
                    }
                });
                handle_save(handle);

                Ok(image_buffer)
            }
            Err(e) => {
                if descshot_dev() {
                    eprintln!("wayshot screenshot_all failed: {e}, falling back to portal");
                }
                capture_portal(out_path)
            }
        },
        Err(e) => {
            if descshot_dev() {
                eprintln!("wayshot connection mutex poisoned: {e}, falling back to portal");
            }
            capture_portal(out_path)
        }
    }
}

fn capture_portal(out_path: &str) -> Result<DynamicImage, String> {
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
            .ok_or_else(|| format!("Unexpected URI from portal: {uri}"))?
            .to_string();

        let image =
            image::open(&src_path).map_err(|e| format!("Failed to open portal screenshot: {e}"))?;

        let src_path = src_path;
        let out_path = out_path.to_string();

        let handle = std::thread::spawn(move || {
            if let Err(e) = std::fs::copy(&src_path, &out_path) {
                eprintln!("Failed to copy portal screenshot: {e}");
            }

            if let Err(e) = std::fs::remove_file(&src_path) {
                eprintln!("Failed to remove portal screenshot: {e}");
            }
        });
        handle_save(handle);

        Ok(image)
    })
}


pub(crate) fn copy_image_to_clipboard(image: &DynamicImage) -> Result<(), String> {
    let mut png = Vec::new();

    image
        .write_to(&mut std::io::Cursor::new(&mut png), image::ImageFormat::Png)
        .map_err(|e| format!("Failed to encode image: {e}"))?;

    let mut child = Command::new("wl-copy")
        .args(["--type", "image/png"])
        .stdin(Stdio::piped())
        .spawn()
        .map_err(|e| format!("Failed to start wl-copy: {e}"))?;

    {
        use std::io::Write;

        let stdin = child.stdin.as_mut().ok_or("Failed to open wl-copy stdin")?;

        stdin
            .write_all(&png)
            .map_err(|e| format!("Failed to write image to wl-copy: {e}"))?;
    }

    Ok(())
}
