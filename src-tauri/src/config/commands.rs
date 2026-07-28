use crate::config;
use crate::config::Config;

#[tauri::command]
pub fn get_config() -> Config {
    config::config().read().unwrap().clone()
}

#[tauri::command]
pub fn set_config(new_config: Config) -> Result<(), String> {
    new_config.save().map_err(|e| e.to_string())?;
    let mut guard = config::config().write().unwrap();
    *guard = new_config;
    Ok(())
}
