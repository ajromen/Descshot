use std::env::Args;

pub enum CliCommands {
    ChangeWallpaper { path: String },
    ReloadApp,
    RunSettings,
}


