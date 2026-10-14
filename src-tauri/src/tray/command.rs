use super::{folder, process};

#[derive(Clone, Copy, PartialEq, Eq)]
pub enum Command {
    Settings,
    Screenshot,
    OpenSavePath,
    Exit,
}

impl Command {
    pub const MENU: &'static [&'static [Command]] = &[
        &[Command::Settings, Command::Screenshot, Command::OpenSavePath],
        &[Command::Exit],
    ];

    fn all() -> impl Iterator<Item = Command> {
        Self::MENU.iter().flat_map(|group| group.iter().copied())
    }

    pub fn id(self) -> &'static str {
        match self {
            Command::Settings => "settings",
            Command::Screenshot => "screenshot",
            Command::OpenSavePath => "open_save_path",
            Command::Exit => "exit",
        }
    }

    pub fn from_id(id: &str) -> Option<Self> {
        Self::all().find(|command| command.id() == id)
    }

    pub fn label(self) -> &'static str {
        match self {
            Command::Settings => "Open settings",
            Command::Screenshot => "Take a screenshot",
            Command::OpenSavePath => "Open save folder",
            Command::Exit => "Exit",
        }
    }

    fn args(self) -> &'static [&'static str] {
        match self {
            Command::Settings => &["--settings"],
            Command::Screenshot | Command::OpenSavePath | Command::Exit => &[],
        }
    }

    pub fn run(self) {
        match self {
            Command::OpenSavePath => folder::open_save_path(),
            _ => self.spawn(),
        }
    }

    fn spawn(self) {
        if let Err(err) = process::spawn_and_reap(self.args()) {
            eprintln!("Failed to start Descshot: {err}");
        }
    }
}