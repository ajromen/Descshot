use crate::config::{self, Config};
use material_colors::color::Argb;
use std::str::FromStr;

fn apply(change: impl FnOnce(&mut Config)) -> Result<Config, String> {
    config::update(change).map_err(|e| e.to_string())?;
    Ok(config::config().read().unwrap().clone())
}

#[tauri::command]
pub fn set_wallpaper(path: String) -> Result<Config, String> {
    apply(move |cfg| {
        cfg.wallpaper_path = path;
        cfg.wallpaper_changed = true;
    })
}

#[tauri::command]
pub fn set_accent(accent: String) -> Result<Config, String> {
    Argb::from_str(&accent).map_err(|_| "Invalid accent color".to_string())?;

    apply(move |cfg| {
        cfg.wallpaper_path = String::new();
        cfg.accent_color = accent;
        cfg.wallpaper_changed = true;
    })
}
