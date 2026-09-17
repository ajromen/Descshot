use crate::config::config;
use crate::config::themes::theme_config_path;
use crate::{config, descshot_dev};

pub fn handle_wallpaper_changed(
    _app: tauri::AppHandle,
    wallpaper: String,
    _single_instance_mode: bool,
) -> Result<(), String> {
    let path = theme_config_path(&<String as From<_>>::from(config().read().unwrap().theme))?;

    // TODO change this when theme is updated
    let mut theme = if path.exists() {
        config::themes::load_material_theme()?
    } else {
        if descshot_dev() {
            println!("theme not found generating new");
        }
        config::themes::MaterialThemeConfig::new_default_theme()
    };

    theme.base.wallpaper_path = wallpaper;
    theme.base.wallpaper_changed = true;

    config::themes::save_material_theme(theme)?;

    Ok(())
}

pub fn handle_accent_changed(
    _app: tauri::AppHandle,
    accent: String,
    _single_instance_mode: bool,
) -> Result<(), String> {
    let path = theme_config_path(&<String as From<_>>::from(config().read().unwrap().theme))?;

    // TODO change this when theme is updated
    let mut theme = if path.exists() {
        config::themes::load_material_theme()?
    } else {
        if descshot_dev() {
            println!("theme not found generating new");
        }
        config::themes::MaterialThemeConfig::new_default_theme()
    };

    theme.base.wallpaper_path = "".to_string();
    theme.base.accent_color = accent;
    theme.base.wallpaper_changed = true;

    config::themes::save_material_theme(theme)?;

    Ok(())
}
