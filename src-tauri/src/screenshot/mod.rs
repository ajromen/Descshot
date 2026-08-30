#[cfg(target_os = "linux")]
pub mod linux;
pub mod macos;
pub mod windows;

pub fn capture_screen() -> Result<(), String> {

    let original_path=std::env::temp_dir().join("circle_search_capture.png");
    let blurred_path= std::env::temp_dir().join("circle_search_capture_blurred.png");

    #[cfg(target_os = "linux")]
    {
        linux::capture_screen()?;
    }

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

    let blurred = img.blur(4.0);

    blurred
        .save(blurred_path)
        .map_err(|e| format!("Failed to save blurred screenshot: {e}"))?;

    Ok(())
}
