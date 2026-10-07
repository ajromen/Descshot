use crate::config::themes::fields::handle_type::HandleType;
use serde::{Deserialize, Serialize};
use ts_rs::TS;
use crate::config::themes::fields::size_indicator_settings::{SizeIndicatorSettings};

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct BaseThemeConfig {
    pub border_radius: i32,
    pub handle_width: i32,
    pub pill_length: i32,
    pub pill_thickness: i32,
    pub handle_type: HandleType,
    pub all_axes_resize: bool,
    pub menu_vertical: bool,
    pub show_guides: bool,
    pub show_animations: bool,
    pub blur_background: bool,
    pub show_button_titles: bool,
    pub size_indicator: SizeIndicatorSettings,

}
