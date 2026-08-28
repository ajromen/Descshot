use crate::actions::copy::copy_image;
use crate::actions::ocr::{ocr_image, OcrResult};
use crate::actions::save::save_image;

#[tauri::command]
pub async fn save(
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || {
        save_image(image_path, x, y, width, height).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn copy(
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), String> {
    tauri::async_runtime::spawn_blocking(move || {
        copy_image(image_path, x, y, width, height).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
pub async fn ocr(
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<Vec<OcrResult>, String> {
    tauri::async_runtime::spawn_blocking(move || {
        ocr_image(image_path, x, y, width, height).map_err(|e| e.to_string())
    })
    .await
    .map_err(|e| e.to_string())?
}
