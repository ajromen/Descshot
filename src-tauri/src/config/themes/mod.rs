mod base;
mod colors_generator;
mod descshot;
pub mod fields;
mod fluent;
mod material;
mod source;
mod storage;
mod user_defined;

use crate::config::config;
use crate::config::fields::theme::Theme;
use crate::config::themes::colors_generator::css;
use crate::config::themes::descshot::DescshotThemeConfig;
use crate::config::themes::source::Sources;
use crate::config::themes::user_defined::UserDefinedThemeConfig;
use fluent::FluentThemeConfig;
use material::MaterialThemeConfig;
use serde::{Deserialize, Serialize};
use std::sync::{OnceLock, RwLock};
use tauri::AppHandle;
use ts_rs::TS;

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(tag = "type", rename_all = "snake_case")]
#[ts(export)]
pub enum ThemeConfig {
    Material(MaterialThemeConfig),
    Fluent(FluentThemeConfig),
    Descshot(DescshotThemeConfig),
    UserDefined(UserDefinedThemeConfig),
}

impl ThemeConfig {
    pub fn default_for(theme: Theme) -> Self {
        match theme {
            Theme::Fluent => Self::Fluent(FluentThemeConfig::default()),
            Theme::Descshot => Self::Descshot(DescshotThemeConfig::default()),
            Theme::UserDefined => Self::UserDefined(UserDefinedThemeConfig::default()),
            _ => Self::Material(MaterialThemeConfig::default()),
        }
    }

    pub fn theme(&self) -> Theme {
        match self {
            Self::Material(_) => Theme::Material,
            Self::Fluent(_) => Theme::Fluent,
            Self::Descshot(_) => Theme::Descshot,
            Self::UserDefined(_) => Theme::UserDefined,
        }
    }

    pub fn css(&self, source: Sources) -> String {
        match self {
            Self::Material(config) => config.css(source.accent),
            Self::Fluent(config) => config.css(source.accent),
            Self::Descshot(config) => css(source.accent, source.secondary),
            Self::UserDefined(_) => css(source.accent, source.secondary),
        }
    }

    pub fn ensure_assets(&self) -> Result<(), String> {
        match self {
            Self::UserDefined(_) => user_defined::ensure_user_css(),
            _ => Ok(()),
        }
    }

    pub fn runtime_css(&self) -> String {
        match self {
            Self::UserDefined(_) => user_defined::read_user_css(),
            _ => String::new(),
        }
    }
}

static THEME_CONFIG: OnceLock<RwLock<ThemeConfig>> = OnceLock::new();

fn load_or_create(theme: Theme) -> Result<ThemeConfig, String> {
    let default = ThemeConfig::default_for(theme);

    let theme_config = match storage::load(default.theme())? {
        Some(theme_config) => theme_config,
        None => {
            storage::save(&default)?;
            default
        }
    };

    theme_config.ensure_assets()?;
    Ok(theme_config)
}

fn regenerate_css(app: &AppHandle, theme_config: &ThemeConfig) -> Result<(), String> {
    let source = source::resolve_sources()?;
    let accent_color = source.accent.to_string();
    storage::write_css(app, theme_config.theme(), &theme_config.css(source))?;

    let mut cfg = config().write().unwrap();
    cfg.accent_color = accent_color;
    cfg.wallpaper_changed = false;
    cfg.save().map_err(|e| e.to_string())
}

fn resolve(app: &AppHandle) -> Result<ThemeConfig, String> {
    let (theme, wallpaper_changed) = {
        let cfg = config().read().unwrap();
        (cfg.theme, cfg.wallpaper_changed)
    };

    let theme_config = load_or_create(theme)?;
    if wallpaper_changed || !storage::css_path(app, theme_config.theme())?.exists() {
        regenerate_css(app, &theme_config)?;
    }

    Ok(theme_config)
}

fn theme_state(app: &AppHandle) -> Result<&'static RwLock<ThemeConfig>, String> {
    if let Some(state) = THEME_CONFIG.get() {
        return Ok(state);
    }

    let theme_config = resolve(app)?;
    Ok(THEME_CONFIG.get_or_init(|| RwLock::new(theme_config)))
}

pub fn init_theme_config(app: AppHandle) -> Result<(), String> {
    theme_state(&app).map(|_| ())
}

pub fn reload_theme_config(app: AppHandle) -> Result<(), String> {
    let theme_config = resolve(&app)?;
    *theme_state(&app)?
        .write()
        .map_err(|_| "Failed to lock theme config".to_string())? = theme_config;
    Ok(())
}

#[tauri::command]
pub fn get_current_theme_config(app: AppHandle) -> Result<ThemeConfig, String> {
    let theme_config = theme_state(&app)?
        .read()
        .map_err(|_| "Failed to lock theme config".to_string())?
        .clone();
    Ok(theme_config)
}

#[tauri::command]
pub fn get_theme_config(theme: Theme) -> Result<ThemeConfig, String> {
    load_or_create(theme)
}

#[tauri::command]
pub fn read_theme_css(app: AppHandle) -> Result<String, String> {
    let theme_config = get_current_theme_config(app.clone())?;
    let generated = storage::read_css(&app, theme_config.theme())?;
    Ok(format!("{generated}\n{}", theme_config.runtime_css()))
}

#[tauri::command]
pub fn get_user_css_path() -> String {
    user_defined::user_css_path().to_string_lossy().into_owned()
}


#[tauri::command]
pub fn restore_theme_defaults(theme: Theme) -> Result<ThemeConfig, String> {
    let config = ThemeConfig::default_for(theme);
    save_theme_config(config.clone())?;
    Ok(config)
}

#[tauri::command]
pub fn save_theme_config(theme_config: ThemeConfig) -> Result<(), String> {
    storage::save(&theme_config)
}
