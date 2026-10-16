use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone)]
#[ts(export)]
#[serde(rename_all = "snake_case")]
pub enum SearchEngine {
    GoogleLens,
    LensoAI,
    BingImages,
    YandexImages,
    BaiduImageSearch,
    GettyImages,
    IStock,
    AdobeStock,
}
