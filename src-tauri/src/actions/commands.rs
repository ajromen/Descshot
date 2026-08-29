use crate::actions::copy::copy_image;
use crate::actions::ocr::{ocr_image, OcrResult};
use crate::actions::save::save_image;
use crate::config::config;
use crate::events::{send_notification, Notification};


fn get_message_text(id: &str, success: bool) -> String {
    let config = config().read().unwrap();
    let button = config
        .buttons
        .iter()
        .find(|button| button.id == id)
        .expect("Button not found");

    if success {
        button.success_message.clone()
    } else {
        button.fail_message.clone()
    }
}

fn send_message(app: &tauri::AppHandle, id: &str, success: bool) {
    let message = get_message_text(id, success);
    if message.is_empty() {
        return;
    }

    let notification = match id {
        "save" => Notification::SaveDone { message, success },
        "copy" => Notification::CopyDone { message, success },
        "ocr" => Notification::OcrDone { message, success },
        _ => return,
    };
    send_notification(app, notification);
}

#[tauri::command]
pub async fn save(
    app: tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    let result = tauri::async_runtime::spawn_blocking(move || {
        save_image(image_path, x, y, width, height).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string());

    if !result.is_ok() {
        send_message(&app, "save", false);
        return Err(result.unwrap_err().to_string());
    }
    send_message(&app, "save", true);

    Ok(())
}

#[tauri::command]
pub async fn copy(
    app: tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    let result = tauri::async_runtime::spawn_blocking(move || {
        copy_image(image_path, x, y, width, height).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?;

    if !result.is_ok() {
        send_message(&app, "copy", false);
        return Err(result.unwrap_err().to_string());
    }
    send_message(&app, "copy", true);

    Ok(())
}

#[tauri::command]
pub async fn ocr(
    app: tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<Vec<OcrResult>, String> {
    let result = tauri::async_runtime::spawn_blocking(move || {
        ocr_image(image_path, x, y, width, height).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?;

    if !result.is_ok() {
        send_message(&app, "ocr", false);
        return Err(result.unwrap_err().to_string());
    }
    send_message(&app, "ocr", true);

    Ok(result?)
}
