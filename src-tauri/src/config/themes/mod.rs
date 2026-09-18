use crate::config::themes::css::{generate_material_css, write_material_css};
use crate::config::themes::fields::handle_type::HandleType;
use material_colors::{
    image::{FilterType, ImageReader},
    theme::ThemeBuilder,
};
use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use std::str::FromStr;
use ts_rs::TS;

pub mod css;
pub mod fields;

use crate::config::themes::fields::buttons_variant::ButtonsVariant;
use crate::config::themes::fields::material_variant::MaterialVariant;
use std::sync::{OnceLock, RwLock};

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(tag = "type", rename_all = "camelCase")]
#[ts(export)]
pub enum ThemeConfig {
    Material(MaterialThemeConfig),
    // LiquidGlass(LiquidGlassThemeConfig),
    // Fluent(FluentThemeConfig),
}
pub static THEME_CONFIG: OnceLock<RwLock<ThemeConfig>> = OnceLock::new();

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct BaseThemeConfig {
    pub border_radius: i32,
    pub handle_width: i32,
    pub handle_type: HandleType,
    pub all_axes_resize: bool,
    pub menu_vertical: bool,
    pub show_guides: bool,
    pub pill_length: i32,
    pub pill_thickness: i32,
    pub show_animations: bool,
}

pub fn theme_config_path(theme_name: &str) -> Result<PathBuf, String> {
    Ok(crate::config::Config::get_default_config_path().join(format!("{theme_name}.json")))
}
#[tauri::command]
pub fn load_material_theme() -> Result<MaterialThemeConfig, String> {
    let path = theme_config_path("material")?;

    let raw = std::fs::read_to_string(path).map_err(|e| e.to_string())?;

    serde_json::from_str(&raw).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn save_material_theme(config: MaterialThemeConfig) -> Result<(), String> {
    let path = theme_config_path("material")?;

    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent).map_err(|e| e.to_string())?;
    }

    let json = serde_json::to_string_pretty(&config).map_err(|e| e.to_string())?;

    std::fs::write(path, json).map_err(|e| e.to_string())
}
#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct MaterialThemeConfig {
    #[serde(flatten)]
    pub base: BaseThemeConfig,
    variant: MaterialVariant,
    pub buttons_variant: ButtonsVariant,
}

impl MaterialThemeConfig {
    pub fn new_default_theme() -> Self {
        MaterialThemeConfig {
            base: BaseThemeConfig {
                border_radius: 20,
                handle_width: 8,
                handle_type: HandleType::Handle,
                all_axes_resize: false,
                menu_vertical: false,
                show_guides: false,
                pill_length: 40,
                pill_thickness: 8,
                show_animations: true,
            },
            variant: MaterialVariant::TonalSpot,
            buttons_variant: ButtonsVariant::Elevated,
        }
    }
}

fn regenerate_accent_from_wallpaper(
    app: &tauri::AppHandle,
    material: &MaterialThemeConfig,
) -> Result<(), String> {
    let wallpaper_path = crate::config::config().read().unwrap().wallpaper_path.clone();
    let bytes = std::fs::read(&wallpaper_path).map_err(|e| e.to_string())?;
    let mut data = ImageReader::read(bytes).map_err(|e| e.to_string())?;
    data.resize(128, 128, FilterType::Lanczos3);
    let source = ImageReader::extract_color(&data);

    regenerate_accent(app, material, source)
}

fn regenerate_accent(
    app: &tauri::AppHandle,
    material: &MaterialThemeConfig,
    source: material_colors::color::Argb,
) -> Result<(), String> {
    let theme = ThemeBuilder::with_source(source)
        .variant(material.variant.into())
        .build();

    {
        let mut cfg = crate::config::config().write().unwrap();
        cfg.accent_color = theme.schemes.light.primary.to_string();
        cfg.wallpaper_changed = false;
        cfg.save().map_err(|e| e.to_string())?;
    }

    let css = generate_material_css(theme);
    write_material_css(app, &css)?;

    Ok(())
}
pub fn init_theme_config(app: tauri::AppHandle) -> Result<(), String> {
    let path = theme_config_path("material")?;

    let material = if path.exists() {
        load_material_theme()?
    } else {
        let material = MaterialThemeConfig::new_default_theme();
        save_material_theme(material.clone())?;
        material
    };

    let (wallpaper_changed, wallpaper_path, accent_color) = {
        let cfg = crate::config::config().read().unwrap();
        (
            cfg.wallpaper_changed,
            cfg.wallpaper_path.clone(),
            cfg.accent_color.clone(),
        )
    };

    if wallpaper_changed {
        if wallpaper_path.is_empty() {
            if accent_color.is_empty() {
                return Err("No color or background".to_string());
            }
            let source = material_colors::color::Argb::from_str(accent_color.as_str())
                .map_err(|_| "Invalid accent color".to_string())?;

            regenerate_accent(&app, &material, source)?;
        } else {
            regenerate_accent_from_wallpaper(&app, &material)?;
        }
        save_material_theme(material.clone())?;
    }

    THEME_CONFIG
        .set(RwLock::new(ThemeConfig::Material(material)))
        .map_err(|_| "theme config already initialized".to_string())
}
pub fn reload_theme_config() -> Result<(), String> {
    let path = theme_config_path("material")?;

    let config = if path.exists() {
        load_material_theme()?
    } else {
        MaterialThemeConfig::new_default_theme()
    };

    let theme_config = THEME_CONFIG
        .get()
        .ok_or_else(|| "Theme config not initialized".to_string())?;

    *theme_config
        .write()
        .map_err(|_| "Failed to lock theme config".to_string())? = ThemeConfig::Material(config);

    Ok(())
}

#[tauri::command]
pub fn get_theme_config() -> ThemeConfig {
    THEME_CONFIG.get().unwrap().read().unwrap().clone()
}
