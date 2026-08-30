use std::io::Error;
use std::path::PathBuf;

use crate::config::config;

pub fn save_image(
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
    tmp_folder: bool,
) -> Result<String, std::io::Error> {
    let img = image::open(&image_path).map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    let cropped = img.crop_imm(x, y, width, height);

    let save_dir = match tmp_folder {
        true => {
            let cfg = config()
                .read()
                .map_err(|e| Error::new(std::io::ErrorKind::Other, e.to_string()))?;

            cfg.screenshot_save_path.clone().parse().unwrap()
        }

        false => std::env::temp_dir(),
    };

    std::fs::create_dir_all(&save_dir)?;

    let file_name = format!(
        "descshot_{}.png",
        chrono::Local::now().format("%Y-%m-%d_%H-%M-%S")
    );

    let save_path = save_dir.join(file_name);

    cropped
        .save(&save_path)
        .map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    Ok(save_path.to_string_lossy().to_string())
}
