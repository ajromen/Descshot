use crate::actions::copy::copy_image;
use crate::actions::save::save_image;

#[tauri::command]
pub fn copy(image_path: String, x: i64, y: i64, width: i64, height: i64) -> Result<(), String> {
    copy_image(image_path, x, y, width, height).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn save(image_path: String, x: i64, y: i64, width: i64, height: i64) -> Result<(), String> {
    save_image(image_path, x, y, width, height).map_err(|e| e.to_string())
}
