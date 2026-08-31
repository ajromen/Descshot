use crate::actions::get_button_by_id;
use crate::actions::save::save_image;
use crate::config::action::Action;
use crate::config::config;
use std::io::Error;
use std::process::Command;

pub fn custom_command_image(
    command_name: String,
    image_path: String,
    x: u32,
    y: u32,
    width: u32,
    height: u32,
) -> Result<(), std::io::Error> {
    let save_path =
        save_image(image_path, x, y, width, height, true).expect("Failed to save image");

    let button = get_button_by_id(command_name.clone())?;

    match &button.action {
        Action::CustomCommand { command } => {
            if which::which(command).is_err() {
                return Err(Error::new(
                    std::io::ErrorKind::NotFound,
                    format!("Command '{}' not found", command),
                ));
            }

            Command::new("setsid")
                .arg(command)
                .arg(&save_path)
                .stdin(std::process::Stdio::null())
                .stdout(std::process::Stdio::null())
                .stderr(std::process::Stdio::null())
                .spawn()
                .map_err(|e| {
                    Error::new(
                        std::io::ErrorKind::Other,
                        format!("Failed to execute '{}': {}", command, e),
                    )
                })?;
        }

        _ => {
            return Err(Error::new(
                std::io::ErrorKind::InvalidInput,
                format!("Button '{}' is not a custom command", command_name),
            ));
        }
    }

    Ok(())
}
