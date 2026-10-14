use crate::config;

pub fn handle_wallpaper_changed(wallpaper: String) -> Result<(), String> {
    config::update(move |cfg| {
        cfg.wallpaper_path = wallpaper;
        cfg.wallpaper_changed = true;
    })
    .map_err(|e| e.to_string())
}

pub fn handle_accent_changed(accent: String) -> Result<(), String> {
    config::update(move |cfg| {
        cfg.wallpaper_path = String::new();
        cfg.accent_color = accent;
        cfg.wallpaper_changed = true;
    })
    .map_err(|e| e.to_string())
}
