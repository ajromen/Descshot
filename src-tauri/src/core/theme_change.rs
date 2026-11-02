use crate::config::{self, Config};
use material_colors::color::Argb;
use std::str::FromStr;
use tauri::AppHandle;

pub enum ThemeSource {
    Wallpaper(String),
    Accent(String),
}

impl ThemeSource {
    fn validate(&self) -> Result<(), String> {
        match self {
            Self::Accent(accent) => Argb::from_str(accent)
                .map(|_| ())
                .map_err(|_| "Invalid accent color".to_string()),
            Self::Wallpaper(_) => Ok(()),
        }
    }

    fn apply_to(self, cfg: &mut Config) {
        match self {
            Self::Wallpaper(path) => cfg.wallpaper_path = path,
            Self::Accent(accent) => {
                cfg.wallpaper_path = String::new();
                cfg.accent_color = accent;
            }
        }
        cfg.wallpaper_changed = true;
    }
}

pub fn change_theme_source(app: &AppHandle, source: ThemeSource) -> Result<Config, String> {
    source.validate()?;
    config::update(move |cfg| source.apply_to(cfg)).map_err(|e| e.to_string())?;
    update_themes(app)?;
    Ok(config::config().read().unwrap().clone())
}

pub fn update_themes(app: &AppHandle) -> Result<(), String> {
    config::themes::init_theme_config(app.clone()).map_err(|e| format!("{e:?}"))
}

#[tauri::command]
pub fn set_wallpaper(app: AppHandle, path: String) -> Result<Config, String> {
    change_theme_source(&app, ThemeSource::Wallpaper(path))
}

#[tauri::command]
pub fn set_accent(app: AppHandle, accent: String) -> Result<Config, String> {
    change_theme_source(&app, ThemeSource::Accent(accent))
}