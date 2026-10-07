use crate::config::themes::base::BaseThemeConfig;
use crate::config::themes::fields::descshot_buttons_variant::DescshotButtonsVariant;
use crate::config::themes::fields::handle_type::HandleType;
use crate::config::themes::fields::size_indicator_settings::SizeIndicatorSettings;
use material_colors::color::Argb;
use serde::{Deserialize, Serialize};
use ts_rs::TS;

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct DescshotThemeConfig {
    #[serde(flatten)]
    pub base: BaseThemeConfig,
    pub buttons_variant: DescshotButtonsVariant,
}

impl Default for DescshotThemeConfig {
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

impl DescshotThemeConfig {
    pub fn css(&self, source: Argb) -> String {
        format!(
            ":root {{\n    --descshot-accent: rgb({} {} {});\n    }}\n",
            source.red, source.green, source.blue
        )
    }
}
