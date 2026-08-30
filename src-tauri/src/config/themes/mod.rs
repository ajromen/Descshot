use crate::config::themes::handle_type::HandleType;
use serde::{Deserialize, Serialize};
use ts_rs::TS;

pub mod handle_type;
#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct BaseThemeConfig {
    pub accent_color: String,
    pub wallpaper_path: String,
    pub wallpaper_changed: bool,
    pub border_radius: i32,
    pub handle_width: i32,
    pub handle_type: HandleType,
    pub all_axes_resize: bool,
    pub menu_vertical: bool,
    pub show_guides: bool,
    pub pill_length: i32,
    pub pill_thickness: i32,
    pub show_animations: bool,
}

use std::path::PathBuf;

fn theme_config_path(theme_folder: &str) -> Result<PathBuf, String> {
    let dir = dirs::config_dir()
        .ok_or("no config dir")?
        .join("descshot")
        .join(theme_folder);
    Ok(dir.join("themeConfig.json"))
}

#[tauri::command]
pub fn load_material_theme() -> Result<MaterialThemeConfig, String> {
    let path = theme_config_path("material")?;
    let raw = std::fs::read_to_string(path).map_err(|e| e.to_string())?;
    serde_json::from_str(&raw).map_err(|e| e.to_string())
}

#[derive(Debug, Clone, Serialize, Deserialize, TS)]
#[serde(rename_all = "camelCase")]
#[ts(export)]
pub struct MaterialThemeConfig {
    #[serde(flatten)]
    pub base: BaseThemeConfig,
}

impl MaterialThemeConfig {
    pub fn new_default_theme() -> Self {
        MaterialThemeConfig {
            base: BaseThemeConfig {
                accent_color: "#f2f2f2".to_string(),
                wallpaper_path: "".to_string(),
                wallpaper_changed: false,
                border_radius: 20,
                handle_width: 8,
                handle_type: HandleType::Handle,
                all_axes_resize: false,
                menu_vertical: false,
                show_guides: false,
                pill_length: 40,
                pill_thickness: 8,
                show_animations: true,
            },
        }
    }
}
