use serde::{Deserialize, Serialize};
use crate::config::fields::action::Action;

#[derive(Serialize, Deserialize, Debug, ts_rs::TS, Clone)]
#[ts(export)]
#[serde(rename_all = "lowercase")]
pub struct ButtonConfig {
    pub id: String,
    pub title: String,
    pub icon: String,
    pub action: Action,
    pub close_on_action_completed: bool,
    pub success_message: String,
    pub fail_message: String,
}
