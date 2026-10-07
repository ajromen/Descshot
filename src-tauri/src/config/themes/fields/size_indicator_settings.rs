use crate::config::themes::descshot::DescshotThemeConfig;
use serde::{Deserialize, Serialize};
use ts_rs::TS;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, TS)]
#[serde(rename_all = "snake_case")]
#[ts(export)]
pub struct SizeIndicatorSettings {
    show: bool,

    #[serde(default)]
    position: SizeIndicatorPosition,

    #[serde(default)]
    show_location: bool,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, TS, Default)]
#[serde(rename_all = "snake_case")]
#[ts(export)]
pub enum SizeIndicatorPosition {
    #[default]
    Bottom,
    Top,
    Left,
    Right,
    Center,
}

impl Default for SizeIndicatorSettings {
    fn default() -> Self {
        Self {
            show: true,
            position: SizeIndicatorPosition::Bottom,
            show_location: false,
        }
    }
}
