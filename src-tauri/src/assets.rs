use std::path::{Path, PathBuf};
use tauri::{AppHandle, Manager};

const IMAGE_EXTENSIONS: [&str; 6] = ["png", "jpg", "jpeg", "webp", "gif", "bmp"];

pub fn allow_image(app: &AppHandle, path: &Path) -> Result<(), String> {
    let is_image = path
        .extension()
        .and_then(|ext| ext.to_str())
        .is_some_and(|ext| IMAGE_EXTENSIONS.contains(&ext.to_lowercase().as_str()));

    if !path.is_file() || !is_image {
        return Err(format!("not an image file: {}", path.display()));
    }

    app.asset_protocol_scope()
        .allow_file(path)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn allow_image_asset(app: AppHandle, path: PathBuf) -> Result<(), String> {
    allow_image(&app, &path)
}