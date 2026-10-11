use crate::config::themes::base::BaseThemeConfig;
use crate::config::themes::fields::descshot_buttons_variant::DescshotButtonsVariant;
use crate::config::themes::fields::handle_type::HandleType;
use crate::config::themes::fields::size_indicator_settings::SizeIndicatorSettings;
use crate::config::themes::storage;
use crate::config::Config;
use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;
use ts_rs::TS;

const USER_CSS_FILE: &str = "user_defined_instructions.css";
const DEFAULT_USER_CSS: &str = include_str!("user_defined_instructions.css");

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct UserDefinedThemeConfig {
    #[serde(flatten)]
    pub base: BaseThemeConfig,
    pub buttons_variant: DescshotButtonsVariant,
    #[serde(default)]
    pub show_default_message: bool,
}

impl Default for UserDefinedThemeConfig {
    fn default() -> Self {
        Self {
            base: BaseThemeConfig {
                border_radius: 16,
                handle_width: 8,
                handle_type: HandleType::Sharp,
                all_axes_resize: false,
                menu_vertical: false,
                show_guides: false,
                pill_length: 40,
                pill_thickness: 8,
                show_animations: true,
                blur_background: false,
                show_button_titles: true,
                size_indicator: SizeIndicatorSettings::default(),
            },
            buttons_variant: DescshotButtonsVariant::Default,
            show_default_message: true,
        }
    }
}

pub fn user_css_path() -> PathBuf {
    Config::get_default_config_path().join(USER_CSS_FILE)
}

pub fn ensure_user_css() -> Result<(), String> {
    let path = user_css_path();
    if path.exists() {
        return Ok(());
    }
    storage::write_file(path, DEFAULT_USER_CSS)
}

pub fn read_user_css() -> String {
    fs::read_to_string(user_css_path()).unwrap_or_default()
}
