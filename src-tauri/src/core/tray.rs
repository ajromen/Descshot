use crate::config::config;
use crate::core::reload::{handle_reload_app, handle_sys_tray_reload};
use crate::window::overlay::{show_overlay, start_overlay};
use crate::window::settings::start_settings;
use tauri::{
    menu::{Menu, MenuItem, PredefinedMenuItem},
    tray::TrayIconBuilder,
    AppHandle, Wry,
};
use tauri::image::Image;
use tauri_plugin_opener::OpenerExt;

#[derive(Clone, Copy, PartialEq, Eq)]
pub enum Command {
    Screenshot,
    Settings,
    Reload,
    OpenSavePath,
    Exit,
}
impl Command {
    pub const MENU: &'static [&'static [Command]] = &[
        &[
            Command::Screenshot,
            Command::Settings,
            Command::Reload,
            Command::OpenSavePath,
        ],
        &[Command::Exit],
    ];

    fn all() -> impl Iterator<Item = Command> {
        Self::MENU.iter().flat_map(|group| group.iter().copied())
    }

    pub fn id(self) -> &'static str {
        match self {
            Command::Screenshot => "screenshot",
            Command::Settings => "settings",
            Command::Reload => "reload",
            Command::Exit => "exit",
            Command::OpenSavePath => "open_save_path",
        }
    }
    pub fn from_id(id: &str) -> Option<Self> {
        Self::all().find(|command| command.id() == id)
    }

    pub fn label(self) -> &'static str {
        match self {
            Command::Screenshot => "Take a screenshot",
            Command::Settings => "Open settings",
            Command::Reload => "Reload",
            Command::Exit => "Exit",
            Command::OpenSavePath => "Open save path",
        }
    }
    pub fn run(self, app: &AppHandle) {
        let single_instance_mode = config().read().unwrap().single_instance_mode;
        match self {
            Command::Screenshot => start_overlay(app),
            Command::Settings => start_settings(app.clone()),
            Command::Reload => handle_sys_tray_reload(app.clone(), single_instance_mode),
            Command::OpenSavePath => open_save_path(app),
            Command::Exit => app.exit(0),
        }
    }
}

const TRAY_ID: &str = "main";
const TOOLTIP: &str = "Descshot";

const TRAY_ICON: &[u8] = include_bytes!("../../icons/tray.png");

pub fn init(app: &AppHandle) -> tauri::Result<()> {
    let builder = TrayIconBuilder::with_id(TRAY_ID)
        .icon(Image::from_bytes(TRAY_ICON)?)
        .tooltip(TOOLTIP)
        .menu(&build_menu(app)?)
        .show_menu_on_left_click(true)
        .on_menu_event(|app, event| {
            if let Some(command) = Command::from_id(event.id().as_ref()) {
                command.run(app);
            }
        });

    builder.build(app)?;
    Ok(())
}

fn build_menu(app: &AppHandle) -> tauri::Result<Menu<Wry>> {
    let menu = Menu::new(app)?;

    for (index, group) in Command::MENU.iter().enumerate() {
        if index > 0 {
            menu.append(&PredefinedMenuItem::separator(app)?)?;
        }
        for command in group.iter() {
            menu.append(&MenuItem::with_id(
                app,
                command.id(),
                command.label(),
                true,
                None::<&str>,
            )?)?;
        }
    }

    Ok(menu)
}
fn open_save_path(app: &AppHandle) {
    let path = config().read().unwrap().screenshot_save_path.clone();

    if let Err(err) = std::fs::create_dir_all(&path) {
        eprintln!("Failed to create screenshot folder {path}: {err}");
        return;
    }

    if let Err(err) = app.opener().open_path(&path, None::<&str>) {
        eprintln!("Failed to open screenshot folder {path}: {err}");
    }
}
