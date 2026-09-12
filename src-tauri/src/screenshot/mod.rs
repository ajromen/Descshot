#[cfg(target_os = "linux")]
pub mod linux;
pub mod macos;
mod wait_group;
pub mod windows;

use crate::config::config;
use crate::descshot_dev;
use crate::screenshot::wait_group::wait_for_pending_saves;
use image::{DynamicImage, ImageFormat};
use libblur::{ConvolutionMode, EdgeMode, EdgeMode2D, GaussianBlurParams, ThreadingPolicy};
use std::time::Instant;
use tauri::{Emitter, Manager};

#[tauri::command]
pub fn get_screenshot_temp_dir() -> String {
    let mut path = std::env::temp_dir();
    path.push("");
    path.to_string_lossy().to_string()
}

pub fn capture_screen(app: tauri::AppHandle) -> Result<(), String> {
    let original_path = std::env::temp_dir().join("circle_search_capture.png");
    let blurred_path = std::env::temp_dir().join("circle_search_capture_blurred.bmp");

    let mut t = Instant::now();
    let mut lap = |label: &str| {
        if descshot_dev() {
            println!("{label}: {:?}", t.elapsed());
            t = Instant::now();
        }
    };

    let img;

    #[cfg(target_os = "linux")]
    {
        img = linux::capture_screen(original_path.to_str().unwrap())?;
    }

    #[cfg(target_os = "windows")]
    {
        img = windows::capture_screen(original_path.to_str().unwrap())?;
    }

    #[cfg(target_os = "macos")]
    {
        img = macos::capture_screen(original_path.to_str().unwrap())?;
    }

    lap("   capture and save");

    let blurred = libblur::gaussian_blur_image(
        img,
        GaussianBlurParams::new_from_kernel(31.),
        EdgeMode2D::new(EdgeMode::Clamp),
        ConvolutionMode::FixedPoint,
        ThreadingPolicy::Adaptive,
    )
    .ok_or_else(|| "Failed to blur screenshot".to_string())?;
    lap("   blur");

    blurred
        .save_with_format(&blurred_path, ImageFormat::Bmp)
        .map_err(|e| format!("Failed to save blurred screenshot: {e}"))?;
    lap("   save");

    wait_for_pending_saves();
    app.emit("screenshot-updated", ())
        .expect("Error sending screenshot-updated message");
    Ok(())
}

pub fn hide_or_close_overlay(app: tauri::AppHandle) {
    if config().read().unwrap().single_instance_mode {
        hide_overlay(app)
    } else {
        close_overlay(app)
    }
}

pub fn hide_overlay(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("overlay") {
        window.hide().unwrap();
    }
}

pub fn close_overlay(app: tauri::AppHandle) {
    if let Some(window) = app.get_webview_window("overlay") {
        window.close().unwrap();
        app.exit(0);
    }
}

pub(crate) fn copy_image_to_clipboard(image: &DynamicImage) -> Result<(), String> {
    #[cfg(target_os = "linux")]
    return linux::copy_image_to_clipboard(image);

    #[cfg(target_os = "windows")]
    return windows::copy_image_to_clipboard(image);

    #[cfg(target_os = "macos")]
    return macos::copy_image_to_clipboard(image);
}
