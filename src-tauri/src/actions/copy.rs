use std::io::Error;

pub fn copy_image(
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), std::io::Error> {
    let img = image::open(&image_path).map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    let cropped = img.crop_imm(x, y, width, height);

    crate::screenshot::copy_image_to_clipboard(&cropped).map_err(Error::other)
}
