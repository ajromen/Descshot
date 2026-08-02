pub mod action;
pub mod button_config;
pub mod color_mode;
mod defaults;
pub mod platform;
pub mod theme;
pub mod commands;

use crate::config::button_config::ButtonConfig;
use crate::config::color_mode::ColorMode;
use crate::config::platform::Platform;
use crate::config::theme::Theme;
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
    pub platform: Platform,
    pub buttons: Vec<ButtonConfig>,
    pub theme: Theme,
    pub color_mode: ColorMode,
    pub border_radius: i8,
    pub show_animations: bool,
    pub onboarding_complete: bool,
}

impl Config {
    /// Returns a tuple (Config, is_new_config)
    /// If config already exists (Config, false)
    fn load_or_init() -> Result<Config, std::io::Error> {
        let path = Self::get_default_save_path().join(defaults::CONFIG_FILE_NAME);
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
        let dir = Self::get_default_save_path();
        std::fs::create_dir_all(&dir)?;
        let file = File::create(dir.join(defaults::CONFIG_FILE_NAME))?;
        let writer = BufWriter::new(file);
        serde_json::to_writer_pretty(writer, &self).map_err(|err| err.into())
    }

    fn get_default_save_path() -> PathBuf {
        match Platform::detect() {
            // C:\ProgramData\descshot
            Platform::Windows => PathBuf::from(
                env::var("ProgramData").unwrap_or_else(|_| String::from(r"C:\ProgramData")),
            )
            .join(defaults::APP_NAME),

            // ~/Library/Application Support/descshot
            Platform::Macos => {
                let home = env::var("HOME").expect("HOME environment variable not set");
                PathBuf::from(home)
                    .join("Library")
                    .join("Application Support")
                    .join(defaults::APP_NAME)
            }

            // ~/.local/share/descshot (or $XDG_DATA_HOME/descshot)
            Platform::Linux => {
                if let Ok(xdg) = env::var("XDG_DATA_HOME") {
                    PathBuf::from(xdg).join(defaults::APP_NAME)
                } else {
                    let home = env::var("HOME").expect("HOME environment variable not set");
                    PathBuf::from(home)
                        .join(".local")
                        .join("share")
                        .join(defaults::APP_NAME)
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

pub fn config() -> &'static RwLock<Config> {
    CONFIG.get().expect("Config not initialized")
}