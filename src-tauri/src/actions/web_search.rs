use crate::actions::get_button_by_id;
use crate::actions::save::save_image;
use std::io::Error;
use crate::config::fields::action::Action;
use crate::config::fields::search_engine::SearchEngine;

pub fn web_search_image(
    command_name: String,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), std::io::Error> {
    let _saved_path = save_image(image_path, x, y, width, height, true)?;

    let button = get_button_by_id(command_name.clone())?;

    match button.action {
        Action::WebSearch { search_engine } => {
            match search_engine {
                SearchEngine::GoogleLens => {
                    // ...
                }

                SearchEngine::LensoAI => {
                    // ...
                }

                SearchEngine::BingImages => {
                    // ...
                }

                SearchEngine::YandexImages => {
                    // ...
                }

                SearchEngine::BaiduImageSearch => {
                    // ...
                }

                SearchEngine::GettyImages => {
                    // ...
                }

                SearchEngine::IStock => {
                    // ...
                }

                SearchEngine::AdobeStock => {
                    // ...
                }
            }
        }
        _ => {
            return Err(Error::new(
                std::io::ErrorKind::InvalidInput,
                format!("Button '{}' is not a web search command", command_name),
            ));
        }
    }

    Ok(())
}


