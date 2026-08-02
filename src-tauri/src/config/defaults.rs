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

pub(crate) fn default_buttons() -> Vec<ButtonConfig> {
    vec![
        ButtonConfig {
            id: "save".into(),
            title: "Save".into(),
            icon: "save".into(),
            action: Action::Save,
        },
        ButtonConfig {
            id: "copy".into(),
            title: "Copy".into(),
            icon: "copy".into(),
            action: Action::Copy,
        },
        ButtonConfig {
            id: "ocr".into(),
            title: "OCR".into(),
            icon: "text-recognition".into(),
            action: Action::Ocr,
        },
        ButtonConfig {
            id: "search".into(),
            title: "Search".into(),
            icon: "search".into(),
            action: Action::WebSearch,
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
    }
}
