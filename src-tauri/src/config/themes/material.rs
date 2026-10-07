use crate::config::themes::base::BaseThemeConfig;
use crate::config::themes::fields::handle_type::HandleType;
use crate::config::themes::fields::material_buttons_variant::MaterialButtonsVariant;
use crate::config::themes::fields::material_variant::MaterialVariant;
use material_colors::{color::Argb, scheme::Scheme, theme::ThemeBuilder};
use serde::{Deserialize, Serialize};
use ts_rs::TS;
use crate::config::themes::fields::size_indicator_settings::SizeIndicatorSettings;

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct MaterialThemeConfig {
    #[serde(flatten)]
    pub base: BaseThemeConfig,
    pub variant: MaterialVariant,
    pub buttons_variant: MaterialButtonsVariant,
}

impl Default for MaterialThemeConfig {
    fn default() -> Self {
        Self {
            base: BaseThemeConfig {
                border_radius: 20,
                handle_width: 8,
                handle_type: HandleType::Rounded,
                all_axes_resize: false,
                menu_vertical: false,
                show_guides: false,
                pill_length: 40,
                pill_thickness: 8,
                show_animations: true,
                blur_background: true,
                show_button_titles: true,
                size_indicator: SizeIndicatorSettings::default(),
            },
            variant: MaterialVariant::TonalSpot,
            buttons_variant: MaterialButtonsVariant::Elevated,
        }
    }
}

impl MaterialThemeConfig {
    pub fn css(&self, source: Argb) -> String {
        let theme = ThemeBuilder::with_source(source)
            .variant(self.variant.into())
            .build();
        let primary95 = theme.palettes.primary.tone(95);

        format!(
            "{}\n{}\n:root {{ --md-ref-palette-primary-95: rgb({} {} {}) }}",
            scheme_to_css_block("dark", theme.schemes.dark),
            scheme_to_css_block("light", theme.schemes.light),
            primary95.red,
            primary95.green,
            primary95.blue
        )
    }
}

fn scheme_to_css_block(class_name: &str, scheme: Scheme) -> String {
    let mut block = format!(".{class_name} {{\n");
    for (name, color) in scheme {
        block.push_str(&format!(
            "    --md-sys-color-{}: rgb({} {} {});\n",
            name.replace('_', "-"),
            color.red,
            color.green,
            color.blue
        ));
    }
    block.push_str("}\n");
    block
}
