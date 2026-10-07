use crate::config::themes::base::BaseThemeConfig;
use crate::config::themes::fields::fluent_buttons_variant::FluentButtonsVariant;
use crate::config::themes::fields::handle_type::HandleType;
use material_colors::color::Argb;
use serde::{Deserialize, Serialize};
use ts_rs::TS;
use crate::config::themes::fields::size_indicator_settings::SizeIndicatorSettings;

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct FluentThemeConfig {
    #[serde(flatten)]
    pub base: BaseThemeConfig,
    pub buttons_variant: FluentButtonsVariant,
}

impl Default for FluentThemeConfig {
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
                blur_background: false,
                show_button_titles: true,
                size_indicator: SizeIndicatorSettings::default(),
            },
            buttons_variant: FluentButtonsVariant::Standard,
        }
    }
}

impl FluentThemeConfig {
    pub fn css(&self, source: Argb) -> String {
        let luminance = 0.299 * f32::from(source.red)
            + 0.587 * f32::from(source.green)
            + 0.114 * f32::from(source.blue);
        let on_accent = if luminance > 160.0 { "0 0 0" } else { "255 255 255" };

        format!(
            ":root {{\n    --fluent-accent: rgb({} {} {});\n    --fluent-on-accent: rgb({on_accent});\n}}\n",
            source.red, source.green, source.blue
        )
    }
}
