use crate::config::config;
use crate::config::fields::action::Action;
use crate::config::fields::button_config::ButtonConfig;
use crate::events::{send_notification, Notification};
use std::io::Error;

pub mod commands;
pub mod copy;
mod custom_command;
mod ocr;
pub mod save;
pub mod save_as;
mod web_search;

pub(crate) fn get_button_by_id(id: String) -> Result<ButtonConfig, Error> {
    let cfg = config()
        .read()
        .map_err(|e| std::io::Error::new(std::io::ErrorKind::Other, e.to_string()))?;

    for button in cfg.buttons.clone() {
        if button.id == id {
            return Ok(button);
        }
    }

    Err(std::io::Error::new(
        std::io::ErrorKind::NotFound,
        format!("Button '{}' not found", id),
    ))
}

pub(crate) fn get_message_text(id: &str, success: bool) -> String {
    let button = get_button_by_id(id.to_string()).unwrap();

    if success {
        button.success_message.clone()
    } else {
        button.fail_message.clone()
    }
}

pub(crate) fn send_message(app: &tauri::AppHandle, id: &str, action: Action, success: bool) {
    let message = get_message_text(id, success);
    if message.is_empty() {
        return;
    }

    let save_message =
        message.replace("{}", config().read().unwrap().screenshot_save_path.as_str());

    let notification = match action {
        Action::Copy => Notification::CopyDone { message, success },
        Action::Ocr => Notification::OcrDone { message, success },
        Action::Save => Notification::SaveDone {
            message: save_message,
            success,
        },
        Action::SaveAs => Notification::SaveDone {
            message: save_message,
            success,
        },
        Action::WebSearch { .. } => Notification::WebSearchDone { message, success },
        Action::CustomCommand { .. } => Notification::CustomCommandDone { message, success },
    };
    send_notification(app, notification);
}
