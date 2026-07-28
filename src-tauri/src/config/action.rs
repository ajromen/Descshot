use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone)]
#[ts(export)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum Action {
    Copy,
    Ocr,
    Save,
    WebSearch,
    CustomCommand { command: String, args: Vec<String> },
}
