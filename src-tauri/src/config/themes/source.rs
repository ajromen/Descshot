use crate::config::config;
use material_colors::color::Argb;
use material_colors::image::{FilterType, ImageReader};
use std::str::FromStr;

pub fn resolve_source() -> Result<Argb, String> {
    let (wallpaper_path, accent_color) = {
        let cfg = config().read().unwrap();
        (cfg.wallpaper_path.clone(), cfg.accent_color.clone())
    };

    if wallpaper_path.is_empty() {
        return Argb::from_str(&accent_color).map_err(|_| "Invalid accent color".to_string());
    }

    let bytes = std::fs::read(&wallpaper_path).map_err(|e| e.to_string())?;
    let mut image = ImageReader::read(bytes).map_err(|e| e.to_string())?;
    image.resize(128, 128, FilterType::Lanczos3);

    Ok(ImageReader::extract_color(&image))
}
