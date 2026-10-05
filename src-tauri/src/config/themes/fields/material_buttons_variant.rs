use serde::{Deserialize, Serialize};
use ts_rs::TS;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, TS)]
#[serde(rename_all = "lowercase")]
#[ts(export)]
pub enum MaterialButtonsVariant {
    Filled,
    Outlined,
    Elevated,
    Text,
    Tonal,
}
