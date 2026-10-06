pub mod notification;

use crate::events::notification::{notify, Notice, NoticeLevel};
use serde::Serialize;
use tauri::Emitter;
use ts_rs::TS;

pub const NOTIFICATION: &str = "notification://";

#[derive(Clone, Serialize, TS)]
#[ts(export, export_to = "../bindings/Notification.ts")]
#[serde(tag = "kind", rename_all = "kebab-case")]
pub enum Notification {
    OcrDone { message: String, success: bool },
    SaveDone { message: String, success: bool },
    CopyDone { message: String, success: bool },
    CustomCommandDone { message: String, success: bool },
    WebSearchDone { message: String, success: bool },
}

pub fn send_notification(app: &tauri::AppHandle, notification: Notification) {
    if let Notification::SaveDone { message, success }
    | Notification::CopyDone { message, success } = &notification
    {
        let level = if *success {
            NoticeLevel::Success
        } else {
            NoticeLevel::Failure
        };
        notify(
            app,
            Notice {
                level,
                message: message.clone(),
            },
        );
    }
    app.emit(NOTIFICATION, notification).ok();
}
