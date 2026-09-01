#[cfg(target_os = "linux")]
pub mod linux;
pub mod macos;
pub mod windows;

use std::fs::File;
use std::io::BufWriter;
use std::time::Instant;
use image::codecs::png::{CompressionType, FilterType, PngEncoder};
use image::{ImageEncoder, ImageFormat};
use libblur::{ConvolutionMode, EdgeMode, EdgeMode2D, GaussianBlurParams, ThreadingPolicy};

pub fn capture_screen() -> Result<(), String> {

    let original_path=std::env::temp_dir().join("circle_search_capture.png");
    let blurred_path= std::env::temp_dir().join("circle_search_capture_blurred.bmp");

    let mut t = Instant::now();
    let mut lap = |label: &str| {
        println!("{label}: {:?}", t.elapsed());
        t = Instant::now();
    };

    #[cfg(target_os = "linux")]
    {
        linux::capture_screen()?;
    }

    lap("capture and save");
    #[cfg(target_os = "windows")]
    {
        windows::capture_screen()?;
    }

    #[cfg(target_os = "macos")]
    {
        macos::capture_screen()?;
    }

    let img = image::open(original_path)
        .map_err(|e| format!("Failed to open captured screenshot: {e}"))?;
    lap("open");


    let blurred = libblur::gaussian_blur_image(
        img,
        GaussianBlurParams::new_from_kernel(31.),
        EdgeMode2D::new(EdgeMode::Clamp),
        ConvolutionMode::FixedPoint,
        ThreadingPolicy::Adaptive,
    )
        .ok_or_else(|| "Failed to blur screenshot".to_string())?;
    lap("blur");

    blurred
        .save_with_format(&blurred_path, ImageFormat::Bmp)
        .map_err(|e| format!("Failed to save blurred screenshot: {e}"))?;
    lap("save");

    Ok(())
}
