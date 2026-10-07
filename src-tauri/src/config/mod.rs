pub mod commands;
mod defaults;
pub mod fields;
pub mod themes;

use crate::config::fields::button_config::ButtonConfig;
use crate::config::fields::color_mode::ColorMode;
use crate::config::fields::ocr_model::OcrModel;
use crate::config::fields::platform::Platform;
use crate::config::fields::theme::Theme;
use serde::{Deserialize, Serialize};
use std::env;
use std::fs::File;
use std::io::{BufReader, BufWriter};
use std::path::PathBuf;
use std::sync::{OnceLock, RwLock};

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone)]
#[ts(export)]
#[serde(rename_all = "lowercase")]
pub struct Config {
    pub accent_color: String,
    pub wallpaper_path: String,
    pub wallpaper_changed: bool,
    pub platform: Platform,
    pub onboarding_complete: bool,
    pub single_instance_mode: bool,
    pub send_notifications: bool,
    pub screenshot_save_path: String,
    pub ocr_model: OcrModel,
    pub color_mode: ColorMode,
    pub theme: Theme,
    pub buttons: Vec<ButtonConfig>,
}

impl Config {
    /// Returns a tuple (Config, is_new_config)
    /// If config already exists (Config, false)
    fn load_or_init() -> Result<Config, std::io::Error> {
        let path = Self::get_default_config_path().join(defaults::CONFIG_FILE_NAME);
        let first_run = !path.exists();

        if first_run {
            let config = defaults::default_config();
            config.save()?;
            return Ok(config);
        }

        let file = File::open(path)?;
        let reader = BufReader::new(file);
        let config = serde_json::from_reader(reader)
            .map_err(|err| std::io::Error::new(std::io::ErrorKind::InvalidData, err))?;
        Ok(config)
    }

    pub fn save(&self) -> Result<(), std::io::Error> {
        let dir = Self::get_default_config_path();
        std::fs::create_dir_all(&dir)?;
        let file = File::create(dir.join(defaults::CONFIG_FILE_NAME))?;
        let writer = BufWriter::new(file);
        serde_json::to_writer_pretty(writer, &self).map_err(|err| err.into())
    }

    pub fn get_default_config_path() -> PathBuf {
        match Platform::detect() {
            // %APPDATA%\descshot
            Platform::Windows => PathBuf::from(
                env::var("APPDATA")
                    .unwrap_or_else(|_| String::from(r"C:\Users\Default\AppData\Roaming")),
            )
            .join(defaults::APP_NAME),

            // ~/Library/Preferences/descshot
            Platform::Macos => {
                let home = env::var("HOME").expect("HOME environment variable not set");
                PathBuf::from(home)
                    .join("Library")
                    .join("Preferences")
                    .join(defaults::APP_NAME)
            }

            // ~/.config/descshot (or $XDG_CONFIG_HOME/descshot)
            Platform::Linux => {
                if let Ok(config_home) = env::var("XDG_CONFIG_HOME") {
                    PathBuf::from(config_home).join(defaults::APP_NAME)
                } else {
                    let home = env::var("HOME").expect("HOME environment variable not set");
                    PathBuf::from(home).join(".config").join(defaults::APP_NAME)
                }
            }
        }
    }
}

static CONFIG: OnceLock<RwLock<Config>> = OnceLock::new();
pub fn init() -> Result<bool, std::io::Error> {
    let config = Config::load_or_init()?;
    let onboarding_complete = config.onboarding_complete.clone();

    CONFIG
        .set(RwLock::new(config))
        .expect("Config already initialized");

    Ok(onboarding_complete)
}

pub fn reload() -> Result<(), std::io::Error> {
    let new_config = Config::load_or_init()?;
    *config().write().unwrap() = new_config;
    Ok(())
}

pub fn config() -> &'static RwLock<Config> {
    CONFIG.get().expect("Config not initialized")
}

pub fn update<F: FnOnce(&mut Config)>(apply: F) -> Result<(), std::io::Error> {
    let mut guard = config().write().unwrap();
    apply(&mut guard);
    guard.save()
}