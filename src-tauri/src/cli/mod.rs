use crate::cli::cli_commands::CliCommands;
use crate::cli::cli_commands::CliCommands::{
    ChangeAccent, ChangeWallpaper, ReloadApp, ReloadSilent, RunSettings,
};
use std::env::Args;
use std::vec::IntoIter;

pub mod cli_commands;

const HELP_MESSAGE: &str = "\
Descshot

Usage:
    descshot [OPTIONS]

Options:
    --set-wallpaper <PATH>    Set the wallpaper
    --set-accent <COLOR>      Set the accent color
    --reload                  Reload the application
    --reload-silent           Reload without showing the overlay
    --settings                Open settings
    -h, --help                Show this help message
";

pub fn parse_args(mut args: IntoIter<String>) -> Vec<CliCommands> {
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
            "--set-accent" => {
                let accent = args
                    .next()
                    .ok_or_else(|| "--set-accent requires a path".to_string());
                commands.push(ChangeAccent {
                    accent: accent.unwrap(),
                });
            }
            "--reload" => commands.push(ReloadApp),
            "--reload-silent" => commands.push(ReloadSilent),
            "--settings" => commands.push(RunSettings),
            "--help" | "-h" => {
                println!("{}", HELP_MESSAGE);

                std::process::exit(0);
            }
            _ => eprintln!("Unrecognized flag: {}", arg),
        }
    }

    commands
}
