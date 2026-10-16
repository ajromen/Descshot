use crate::actions::get_button_by_id;
use crate::actions::save::save_image;
use crate::config::fields::action::Action;
use crate::config::fields::search_engine::SearchEngine;
use crate::web_overlay::upload_screenshot;
use std::io::{Error, ErrorKind};

pub fn web_search_image(
    app: tauri::AppHandle,
    command_name: String,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), Error> {
    let saved_path = save_image(image_path, x, y, width, height, true)?;

    let button = get_button_by_id(command_name.clone())?;

    match button.action {
        Action::WebSearch { search_engine } => {
            match search_engine {
                _ => {
                    upload_screenshot(&app, &saved_path)
                        .map_err(|e| Error::other(e))?;
                }
            }
        }
        _ => {
            return Err(Error::new(
                ErrorKind::InvalidInput,
                format!("Button '{}' is not a web search command", command_name),
            ));
        }
    }

    Ok(())
}