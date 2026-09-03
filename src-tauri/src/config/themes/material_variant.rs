use serde::{Deserialize, Serialize};
use ts_rs::TS;

use material_colors::dynamic_color::Variant;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, TS)]
#[serde(rename_all = "snake_case")]
#[ts(export)]
pub enum MaterialVariant {
    Monochrome,
    Neutral,
    TonalSpot,
    Vibrant,
    Expressive,
    Fidelity,
    Content,
    Rainbow,
    FruitSalad,
}

impl From<MaterialVariant> for Variant {
    fn from(variant: MaterialVariant) -> Self {
        match variant {
            MaterialVariant::Monochrome => Self::Monochrome,
            MaterialVariant::Neutral => Self::Neutral,
            MaterialVariant::TonalSpot => Self::TonalSpot,
            MaterialVariant::Vibrant => Self::Vibrant,
            MaterialVariant::Expressive => Self::Expressive,
            MaterialVariant::Fidelity => Self::Fidelity,
            MaterialVariant::Content => Self::Content,
            MaterialVariant::Rainbow => Self::Rainbow,
            MaterialVariant::FruitSalad => Self::FruitSalad,
        }
    }
}
