use material_colors::{scheme::Scheme, theme::Theme};
use std::fs;
use tauri::{AppHandle, Manager};

fn scheme_to_css_block(class_name: &str, scheme: Scheme) -> String {
    let mut block = format!(".{class_name} {{\n");
    for (name, color) in scheme {
        block.push_str(&format!(
            "    --md-sys-color-{}: rgb({} {} {});\n",
            name.replace('_', "-"),
            color.red,
            color.green,
            color.blue
        ));
    }
    block.push_str("}\n");
    block
}

pub fn generate_material_css(theme: Theme) -> String {
    let primary95 = theme.palettes.primary.tone(95);
    format!(
        "{}\n{}\n:root {{ --md-ref-palette-primary-95: rgb({} {} {}) }}",
        scheme_to_css_block("dark", theme.schemes.dark),
        scheme_to_css_block("light", theme.schemes.light),
        primary95.red,
        primary95.green,
        primary95.blue
    )
}

pub fn write_material_css(app: &AppHandle, css: &str) -> Result<(), String> {
    let dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    fs::write(dir.join("material.css"), css).map_err(|e| e.to_string())
}

#[tauri::command]
pub fn read_theme_css(app: tauri::AppHandle, file_name: String) -> String {
    let path = app.path().app_data_dir().unwrap().join(file_name);
    std::fs::read_to_string(path).unwrap_or_default() // "" if that kit has no CSS yet
}