use image::{DynamicImage, ImageFormat};

#[cfg(target_os = "macos")]
extern "C" {
    fn capture_screen_macos(
        out_pixels: *mut *mut u8,
        out_width: *mut u32,
        out_height: *mut u32,
    ) -> std::ffi::c_int;

    fn free_capture_buffer(ptr: *mut u8);
}

#[cfg(target_os = "macos")]
pub(crate) fn capture_screen(out_path: &str) -> Result<DynamicImage, String> {
    let mut pixels: *mut u8 = std::ptr::null_mut();
    let mut width: u32 = 0;
    let mut height: u32 = 0;

    let result = unsafe { capture_screen_macos(&mut pixels, &mut width, &mut height) };

    if result != 0 {
        return Err("macOS screen capture failed".to_string());
    }

    if pixels.is_null() || width == 0 || height == 0 {
        return Err("macOS returned an invalid image".to_string());
    }

    let len = (width as usize)
        .checked_mul(height as usize)
        .and_then(|v| v.checked_mul(4))
        .ok_or_else(|| "Image dimensions overflow".to_string())?;

    let rgba = unsafe { std::slice::from_raw_parts(pixels, len).to_vec() };

    unsafe {
        free_capture_buffer(pixels);
    }

    let image = DynamicImage::ImageRgba8(
        image::RgbaImage::from_raw(width, height, rgba)
            .ok_or_else(|| "Failed to create image".to_string())?,
    );

    image
    .save_with_format(out_path, image::ImageFormat::Png)
    .map_err(|e| format!("Failed to save screenshot: {e}"))?;

Ok(image)
}

#[cfg(target_os = "macos")]
pub(crate) fn copy_image_to_clipboard(image: &DynamicImage) -> Result<(), String> {
    use std::ffi::c_void;
    use std::io::Cursor;
    use objc2_app_kit::{NSPasteboard, NSPasteboardTypeTIFF};
    use objc2_foundation::NSData;

    let mut tiff = Cursor::new(Vec::new());

    image
        .write_to(&mut tiff, ImageFormat::Tiff)
        .map_err(|e| format!("Failed to encode image as TIFF: {e}"))?;

    let tiff = tiff.into_inner();

    unsafe {
        let pb = NSPasteboard::generalPasteboard();

        pb.clearContents();

        let data = NSData::dataWithBytes_length(
            tiff.as_ptr() as *const c_void,
            tiff.len(),
        );

        pb.setData_forType(Some(&data), NSPasteboardTypeTIFF);
    }

    Ok(())
}
