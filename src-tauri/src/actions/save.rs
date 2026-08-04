use std::io::Error;
use std::path::PathBuf;

use crate::config::config;

pub fn save_image(image_path: String, x: i64, y: i64, width: i64, height: i64) -> Result<(), std::io::Error> {
    let img = image::open(&image_path).map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    let cropped = img.crop_imm(x as u32, y as u32, width as u32, height as u32);

    let save_dir: PathBuf = {
        let cfg = config()
            .read()
            .map_err(|e| Error::new(std::io::ErrorKind::Other, e.to_string()))?;

        cfg.screenshot_save_path.clone().parse().unwrap()
    };

    std::fs::create_dir_all(&save_dir)?;

    let file_name = format!(
        "Screenshot_{}.png",
        chrono::Local::now().format("%Y-%m-%d_%H-%M-%S")
    );

    let save_path = save_dir.join(file_name);

    cropped
        .save(&save_path)
        .map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    Ok(())
}
