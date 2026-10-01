use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone, Copy, PartialEq)]
#[ts(export)]
#[serde(rename_all = "snake_case")]
pub enum Theme {
    Material,
    Descshot,
    LiquidGlass,
    Fluent,
    Adwaita,
    Performance,
    UserDefined,
}

impl Theme {
    pub fn id(self) -> &'static str {
        match self {
            Theme::Material => "material",
            Theme::Descshot => "descshot",
            Theme::LiquidGlass => "liquid_glass",
            Theme::Fluent => "fluent",
            Theme::Adwaita => "adwaita",
            Theme::Performance => "performance",
            Theme::UserDefined => "user_defined",
        }
    }
}

impl From<Theme> for String {
    fn from(theme: Theme) -> Self {
        theme.id().into()
    }
}
