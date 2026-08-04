use std::io::Error;
use arboard::{Clipboard, ImageData};

pub fn copy_image(image_path: String, x: i64, y: i64, width: i64, height: i64) -> Result<(), std::io::Error> {
    let img = image::open(&image_path).map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    let cropped = img.crop_imm(
        x as u32,
        y as u32,
        width as u32,
        height as u32,
    );

    let rgba = cropped.to_rgba8();

    let rgba = cropped.to_rgba8();

    let image_data = ImageData {
        width: rgba.width() as usize,
        height: rgba.height() as usize,
        bytes: rgba.into_raw().into(),
    };

    let mut clipboard = Clipboard::new()
        .map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    clipboard
        .set_image(image_data)
        .map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    Ok(())

}