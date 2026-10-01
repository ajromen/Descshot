use crate::config::themes::base::BaseThemeConfig;
use crate::config::themes::fields::fluent_buttons_variant::FluentButtonsVariant;
use crate::config::themes::fields::handle_type::HandleType;
use material_colors::color::Argb;
use serde::{Deserialize, Serialize};
use ts_rs::TS;

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct DescshotThemeConfig {
    #[serde(flatten)]
    pub base: BaseThemeConfig,
    pub buttons_variant: FluentButtonsVariant,
}

impl Default for DescshotThemeConfig {
    fn default() -> Self {
        Self {
            base: BaseThemeConfig {
                border_radius: 8,
                handle_width: 6,
                handle_type: HandleType::Circle,
                all_axes_resize: true,
                menu_vertical: false,
                show_guides: false,
                pill_length: 40,
                pill_thickness: 6,
                show_animations: true,
            },
            buttons_variant: FluentButtonsVariant::Standard,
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
