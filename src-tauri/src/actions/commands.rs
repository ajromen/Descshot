use crate::actions::copy::copy_image;
use crate::actions::custom_command::custom_command_image;
use crate::actions::ocr::{ocr_image, OcrResult};
use crate::actions::save::save_image;
use crate::actions::save_as::save_as_image;
use crate::actions::web_search::web_search_image;
use crate::actions::{get_button_by_id, send_message};
use crate::config::fields::action::Action;
use crate::config::fields::search_engine::SearchEngine;
use crate::screenshot::{close_overlay, hide_overlay};
use crate::window::overlay::show_overlay;

#[tauri::command]
pub async fn save(
    id: String,
    app: tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    let result = tauri::async_runtime::spawn_blocking(move || {
        save_image(image_path, x, y, width, height, false).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string());

    if !result.is_ok() {
        send_message(&app, id.as_str(), Action::Save, false);
        return Err(result.unwrap_err().to_string());
    }
    send_message(&app, id.as_str(), Action::Save, true);

    Ok(())
}

#[tauri::command]
pub async fn copy(
    id: String,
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
        send_message(&app, id.as_str(), Action::Copy, false);
        return Err(result.unwrap_err().to_string());
    }
    send_message(&app, id.as_str(), Action::Copy, true);

    Ok(())
}

#[tauri::command]
pub async fn ocr(
    id: String,
    app: tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<Vec<OcrResult>, String> {
    let app_clone = app.clone();
    let result = tauri::async_runtime::spawn_blocking(move || {
        ocr_image(app_clone, image_path, x, y, width, height).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?;

    if !result.is_ok() {
        send_message(&app, id.as_str(), Action::Ocr, false);
        return Err(result.unwrap_err().to_string());
    }
    send_message(&app, id.as_str(), Action::Ocr, true);

    Ok(result?)
}

#[tauri::command]
pub async fn custom_command(
    id: String,
    app: tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    let id_copy = id.clone();
    let result = tauri::async_runtime::spawn_blocking(move || {
        custom_command_image(id_copy, image_path, x, y, width, height).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?;

    if !result.is_ok() {
        send_message(
            &app,
            id.as_str(),
            Action::CustomCommand {
                command: "".to_string(),
            },
            false,
        );
        return Err(result.unwrap_err().to_string());
    }
    send_message(
        &app,
        id.as_str(),
        Action::CustomCommand {
            command: "".to_string(),
        },
        true,
    );

    Ok(())
}

#[tauri::command]
pub async fn web_search(
    id: String,
    app: tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    let id_copy = id.clone();
    let app_clone = app.clone();
    let result = tauri::async_runtime::spawn_blocking(move || {
        web_search_image(app_clone, id_copy, image_path, x, y, width, height)
            .map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?;

    if !result.is_ok() {
        send_message(
            &app,
            id.as_str(),
            Action::WebSearch {
                search_engine: SearchEngine::GoogleLens,
            },
            false,
        );
        return Err(result.unwrap_err().to_string());
    }
    send_message(
        &app,
        id.as_str(),
        Action::WebSearch {
            search_engine: SearchEngine::GoogleLens,
        },
        true,
    );

    Ok(())
}
#[tauri::command]
pub async fn save_as(
    id: String,
    app: tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<Option<String>, String> {
    let button = get_button_by_id(id.clone()).unwrap();

    hide_overlay(app.clone());
    let result = save_as_image(&app, image_path, x, y, width, height).map_err(|e| e.to_string())?;

    match &result {
        Some(_) => {
            send_message(&app, id.as_str(), Action::SaveAs, true);
        }

        None => {
            send_message(&app, id.as_str(), Action::SaveAs, false);
        }
    }

    if button.close_on_action_completed {
        close_overlay(app.clone());
    } else {
        show_overlay(app.clone());
    }

    Ok(result)
}
