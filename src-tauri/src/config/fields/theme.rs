use crate::config::themes::fields::material_variant::MaterialVariant;
use material_colors::dynamic_color::Variant;
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone, Copy, PartialEq)]
#[ts(export)]
#[serde(rename_all = "snake_case")]
pub enum Theme {
    Material,
    LiquidGlass,
    Fluent,
    Adwaita,
    Performance,
    UserDefined,
}

impl From<Theme> for String {
    fn from(theme: Theme) -> Self {
        match theme {
            Theme::Material => "material".into(),
            Theme::LiquidGlass => "liquid_glass".into(),
            Theme::Fluent => "fluent".into(),
            Theme::Adwaita => "adwaita".into(),
            Theme::Performance => "performance".into(),
            Theme::UserDefined => "user_defined".into(),
        }
    }
}
