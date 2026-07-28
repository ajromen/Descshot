use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, ts_rs::TS, Clone, Copy, PartialEq)]
#[ts(export)]
#[serde(rename_all = "lowercase")]
pub enum Theme {
    LiquidGlass,
    Fluent,
    Adwaita,
    Performance,
    Material,
    UserDefined,
}
