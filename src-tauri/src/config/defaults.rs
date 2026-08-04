use std::env;
use std::path::PathBuf;
use crate::config::action::Action;
use crate::config::button_config::ButtonConfig;
use crate::config::color_mode::ColorMode;
use crate::config::platform::Platform;
use crate::config::theme::Theme;
use crate::config::Config;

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
            let home = env::var("USERPROFILE")
                .expect("USERPROFILE environment variable not set");

            PathBuf::from(home)
                .join("Pictures")
                .join("Screenshots")
        }

        Platform::Macos => {
            let home = env::var("HOME")
                .expect("HOME environment variable not set");

            PathBuf::from(home)
                .join("Pictures")
                .join("Screenshots")
        }

        Platform::Linux => {
            let home = env::var("HOME")
                .expect("HOME environment variable not set");

            // Follow XDG user directories if available
            if let Ok(pictures) = env::var("XDG_PICTURES_DIR") {
                PathBuf::from(pictures)
                    .join("Screenshots")
            } else {
                PathBuf::from(home)
                    .join("Pictures")
                    .join("Screenshots")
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
        },
        ButtonConfig {
            id: "save".into(),
            title: "Save".into(),
            icon: "download".into(),
            action: Action::Save,
        },
        ButtonConfig {
            id: "search".into(),
            title: "Search".into(),
            icon: "image_search".into(),
            action: Action::WebSearch,
        },
        ButtonConfig {
            id: "ocr".into(),
            title: "Text".into(),
            icon: "article".into(),
            action: Action::Ocr,
        },
    ]
}

pub(crate) fn default_config() -> Config {
    let platform = Platform::detect();
    Config {
        theme: default_theme_for(platform),
        platform,
        buttons: default_buttons(),
        color_mode: ColorMode::get_system_color_mode(),
        border_radius: 20,
        show_animations: true,
        onboarding_complete: false,
        screenshot_save_path: "".to_string(),
    }
}
