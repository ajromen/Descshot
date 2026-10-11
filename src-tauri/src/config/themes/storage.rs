use crate::config::fields::theme::Theme;
use crate::config::themes::ThemeConfig;
use crate::config::Config;
use std::fs;
use std::path::PathBuf;
use tauri::{AppHandle, Manager};

fn config_path(theme: Theme) -> PathBuf {
    Config::get_default_config_path().join(format!("{}.json", theme.id()))
}

pub fn css_path(app: &AppHandle, theme: Theme) -> Result<PathBuf, String> {
    let dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
    Ok(dir.join(format!("{}.css", theme.id())))
}

pub(super) fn write_file(path: PathBuf, contents: &str) -> Result<(), String> {
    if let Some(parent) = path.parent() {
        fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }
    fs::write(path, contents).map_err(|e| e.to_string())
}

pub fn load(theme: Theme) -> Result<Option<ThemeConfig>, String> {
    let path = config_path(theme);
    if !path.exists() {
        return Ok(None);
    }

    let raw = fs::read_to_string(path).map_err(|e| e.to_string())?;
    let mut value: serde_json::Value = serde_json::from_str(&raw).map_err(|e| e.to_string())?;
    if let Some(object) = value.as_object_mut() {
        object.insert("type".into(), theme.id().into());
    }

    serde_json::from_value(value)
        .map(Some)
        .map_err(|e| e.to_string())
}

pub fn save(theme_config: &ThemeConfig) -> Result<(), String> {
    let json = serde_json::to_string_pretty(theme_config).map_err(|e| e.to_string())?;
    write_file(config_path(theme_config.theme()), &json)
}

pub fn write_css(app: &AppHandle, theme: Theme, css: &str) -> Result<(), String> {
    write_file(css_path(app, theme)?, css)
}

pub fn read_css(app: &AppHandle, theme: Theme) -> Result<String, String> {
    Ok(fs::read_to_string(css_path(app, theme)?).unwrap_or_default())
}
