use crate::config::fields::action::Action;
use crate::config::fields::button_config::ButtonConfig;
use crate::config::fields::color_mode::ColorMode;
use crate::config::fields::ocr_model::OcrModel;
use crate::config::fields::platform::Platform;
use crate::config::fields::theme::Theme;
use crate::config::Config;
use std::env;
use std::path::PathBuf;

pub(crate) const APP_NAME: &str = "descshot";
pub(crate) const CONFIG_FILE_NAME: &str = "config.json";

pub(crate) fn default_theme_for(platform: Platform) -> Theme {
    match platform {
        Platform::Windows => Theme::Fluent,
        Platform::Macos => Theme::LiquidGlass,
        Platform::Linux => Theme::Material,
    }
}

fn default_screenshot_save_path(platform: Platform) -> PathBuf {
    match platform {
        Platform::Windows => {
            let home = env::var("USERPROFILE").expect("USERPROFILE environment variable not set");

            PathBuf::from(home).join("Pictures").join("Screenshots")
        }

        Platform::Macos => {
            let home = env::var("HOME").expect("HOME environment variable not set");

            PathBuf::from(home).join("Pictures").join("Screenshots")
        }

        Platform::Linux => {
            let home = env::var("HOME").expect("HOME environment variable not set");

            // Follow XDG user directories if available
            if let Ok(pictures) = env::var("XDG_PICTURES_DIR") {
                PathBuf::from(pictures).join("Screenshots")
            } else {
                PathBuf::from(home).join("Pictures").join("Screenshots")
            }
        }
    }
}

pub(crate) fn default_buttons() -> Vec<ButtonConfig> {
    vec![
        ButtonConfig {
            id: "copy".into(),
            title: "Copy".into(),
            icon: "content_copy".into(),
            action: Action::Copy,
            close_on_action_completed: true,
            success_message: "Image successfully copied to clipboard!".into(),
            fail_message: "Failed to copy image".into(),
        },
        ButtonConfig {
            id: "save".into(),
            title: "Save".into(),
            icon: "save".into(),
            action: Action::Save,
            close_on_action_completed: false,
            success_message: "Image successfully saved at {}!".into(),
            fail_message: "Failed to save image".into(),
        },
        ButtonConfig {
            id: "save_as".into(),
            title: "Save As".into(),
            icon: "save_as".into(),
            action: Action::SaveAs,
            close_on_action_completed: true,
            success_message: "Image successfully saved at {}!".into(),
            fail_message: "Failed to save image".into(),
        },
        // ButtonConfig {
        //     id: "search".into(),
        //     title: "Search".into(),
        //     icon: "image_search".into(),
        //     action: Action::WebSearch {
        //         search_engine: SearchEngine::GoogleLens,
        //     },
        //     close_on_action_completed: true,
        //     success_message: "Image opened successfully in external browser".into(),
        //     fail_message: "Failed to search image.".into(),
        // },
        ButtonConfig {
            id: "ocr".into(),
            title: "Text".into(),
            icon: "article".into(),
            action: Action::Ocr,
            close_on_action_completed: false,
            success_message: "Image OCR completed successfully!".into(),
            fail_message: "OCR failed".into(),
        },
        ButtonConfig {
            id: "custom".into(),
            title: "Open".into(),
            icon: "brush".into(),
            action: Action::CustomCommand {
                command: {
                    #[cfg(target_os = "linux")]
                    {
                        "xdg-open".to_string()
                    }

                    #[cfg(target_os = "windows")]
                    {
                        "explorer".to_string()
                    }

                    #[cfg(target_os = "macos")]
                    {
                        "open".to_string()
                    }
                },
            },
            close_on_action_completed: true,
            success_message: "Image action completed".into(),
            fail_message: "Failed to complete action.".into(),
        },
    ]
}

pub(crate) fn default_config() -> Config {
    let platform = Platform::detect();
    Config {
        accent_color: "#f2f2f2".to_string(),
        wallpaper_path: "".to_string(),
        wallpaper_changed: false,
        theme: default_theme_for(platform),
        platform,
        buttons: default_buttons(),
        color_mode: ColorMode::get_system_color_mode(),
        onboarding_complete: false,
        screenshot_save_path: default_screenshot_save_path(platform)
            .into_string()
            .unwrap(),
        single_instance_mode: false,
        ocr_model: OcrModel::Small,
        send_notifications: true,
    }
}
