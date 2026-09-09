use std::io::Error;

use tauri_plugin_dialog::DialogExt;

pub fn save_as_image(
    app: &tauri::AppHandle,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<Option<String>, std::io::Error> {
    let file_name = format!(
        "descshot_{}.png",
        chrono::Local::now().format("%Y-%m-%d_%H-%M-%S")
    );

    let file_path = app
        .dialog()
        .file()
        .set_title("Save Screenshot")
        .set_file_name(&file_name)
        .add_filter("PNG Image", &["png"])
        .blocking_save_file();

    let Some(file_path) = file_path else {
        println!("[SaveAs] cancelled");
        return Ok(None);
    };

    let path = file_path
        .into_path()
        .map_err(|e| Error::new(std::io::ErrorKind::Other, format!("Invalid save path: {e}")))?;

    let path = if path.extension().is_none() {
        path.with_extension("png")
    } else {
        path
    };

    let img = image::open(&image_path).map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    let cropped = img.crop_imm(x, y, width, height);

    cropped
        .save(&path)
        .map_err(|e| Error::new(std::io::ErrorKind::Other, e))?;

    Ok(Some(path.to_string_lossy().to_string()))
}
