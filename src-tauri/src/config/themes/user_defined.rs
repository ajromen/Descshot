use crate::config::themes::base::BaseThemeConfig;
use crate::config::themes::colors_generator::css;
use crate::config::themes::fields::descshot_buttons_variant::DescshotButtonsVariant;
use crate::config::themes::fields::handle_type::HandleType;
use crate::config::themes::fields::size_indicator_settings::SizeIndicatorSettings;
use crate::config::Config;
use material_colors::color::Argb;
use serde::{Deserialize, Serialize};
use ts_rs::TS;

const USER_CSS_FILE: &str = "my_theme.css";

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct UserDefinedThemeConfig {
    #[serde(flatten)]
    pub base: BaseThemeConfig,
    pub buttons_variant: DescshotButtonsVariant,
}

impl Default for UserDefinedThemeConfig {
    fn default() -> Self {
        Self {
            base: BaseThemeConfig {
                border_radius: 16,
                handle_width: 8,
                handle_type: HandleType::Rounded,
                all_axes_resize: true,
                menu_vertical: false,
                show_guides: false,
                pill_length: 40,
                pill_thickness: 8,
                show_animations: true,
                blur_background: true,
                show_button_titles: false,
                size_indicator: SizeIndicatorSettings::default(),
            },
            buttons_variant: DescshotButtonsVariant::Default,
        }

    }
}

impl UserDefinedThemeConfig {
    /// Combines users css and colors
    pub fn css(&self, accent: Argb, secondary: Option<Argb>) -> String {
        let generated = css(accent, secondary);
        let user_css =
            std::fs::read_to_string(Config::get_default_config_path().join(USER_CSS_FILE))
                .unwrap_or_default();

        format!("{generated}\n{user_css}")
    }
}
