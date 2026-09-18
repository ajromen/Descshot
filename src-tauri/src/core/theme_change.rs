use crate::config::config;

pub fn handle_wallpaper_changed(
    _app: tauri::AppHandle,
    wallpaper: String,
    _single_instance_mode: bool,
) -> Result<(), String> {
    let mut cfg = config().write().unwrap();
    cfg.wallpaper_path = wallpaper;
    cfg.wallpaper_changed = true;
    cfg.save().map_err(|e| e.to_string())
}

pub fn handle_accent_changed(
    _app: tauri::AppHandle,
    accent: String,
    _single_instance_mode: bool,
) -> Result<(), String> {
    let mut cfg = config().write().unwrap();
    cfg.wallpaper_path = String::new();
    cfg.accent_color = accent;
    cfg.wallpaper_changed = true;
    cfg.save().map_err(|e| e.to_string())
}
