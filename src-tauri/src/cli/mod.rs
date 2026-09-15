use crate::cli::cli_commands::CliCommands;
use crate::cli::cli_commands::CliCommands::{ChangeWallpaper, ReloadApp, RunSettings};
use std::env::Args;

pub mod cli_commands;

pub fn parse_args(mut args: Args) -> Vec<CliCommands> {
    let mut commands = Vec::<CliCommands>::new();

    args.next();

    while let Some(arg) = args.next() {
        match arg.as_str() {
            "--set-wallpaper" => {
                let wallpaper_path = args
                    .next()
                    .ok_or_else(|| "--set-wallpaper requires a path".to_string());
                commands.push(ChangeWallpaper {
                    path: wallpaper_path.unwrap(),
                });
            }
            "--reload" => commands.push(ReloadApp),
            "--settings" => commands.push(RunSettings),
            _ => eprintln!("Unrecognized flag: {}", arg),
        }
    }

    commands
}
