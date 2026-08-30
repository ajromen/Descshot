use crate::config::button_config::ButtonConfig;
use crate::config::config;
use std::io::Error;

pub mod commands;
pub mod copy;
mod custom_command;
mod ocr;
pub mod save;
mod web_search;

pub(crate) fn get_button_by_id(id: String) -> Result<ButtonConfig, Error> {
    let cfg = config()
        .read()
        .map_err(|e| std::io::Error::new(std::io::ErrorKind::Other, e.to_string()))?;
    cfg.buttons
        .iter()
        .find(|button| button.id == id)
        .cloned()
        .ok_or_else(|| {
            std::io::Error::new(
                std::io::ErrorKind::NotFound,
                format!("Button '{}' not found", id),
            )
        })
}
