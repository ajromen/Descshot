use gtk::prelude::SocketConnectableExt;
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
    app.emit(NOTIFICATION, notification).ok();
}
