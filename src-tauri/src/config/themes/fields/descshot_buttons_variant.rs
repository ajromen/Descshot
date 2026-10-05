use serde::{Deserialize, Serialize};
use ts_rs::TS;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, TS)]
#[serde(rename_all = "lowercase")]
#[ts(export)]
pub enum DescshotButtonsVariant {
    Default,
    Accent,
    Destructive,
    Outline,
    Secondary,
    Ghost,
    Link,
}
