use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone, Copy, PartialEq)]
#[ts(export)]
#[serde(rename_all = "lowercase")]
pub enum Platform {
    Windows,
    Macos,
    Linux,
}

impl Platform {
    pub fn detect() -> Self {
        match std::env::consts::OS {
            "windows" => Platform::Windows,
            "macos" => Platform::Macos,
            "linux" => Platform::Linux,
            other => panic!("unsupported platform: {other}"),
        }
    }
}
