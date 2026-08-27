use std::io::Error;
use arboard::{Clipboard, ImageData};

pub fn copy_image(image_path: String, x: u32, y: u32, width: u32, height: u32) -> Result<(), std::io::Error> {
    let img = image::open(&image_path).map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    let cropped = img.crop_imm(x,y,width,height);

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