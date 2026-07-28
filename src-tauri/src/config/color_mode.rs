use dark_light::Mode;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone, Copy, PartialEq)]
#[ts(export)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum ColorMode {
    Dark,
    Light,
    System,
}

impl ColorMode {
    pub fn get_system_color_mode() -> ColorMode {
        match dark_light::detect() {
            Ok(Mode::Dark) => ColorMode::Dark,
            Ok(Mode::Light) => ColorMode::Light,
            Ok(Mode::Unspecified) => ColorMode::Light,
            _ => ColorMode::Light,
        }
    }
}
