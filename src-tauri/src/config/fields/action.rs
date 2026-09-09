use serde::{Deserialize, Serialize};
use crate::config::fields::search_engine::SearchEngine;

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone)]
#[ts(export)]
#[serde(tag = "type", rename_all = "snake_case")]
pub enum Action {
    Copy,
    Ocr,
    Save,
    SaveAs,
    WebSearch{ search_engine: SearchEngine},
    CustomCommand { command: String },
}
