use crate::config::{config, init};

fn save_dir() -> String {
    config().read().unwrap().screenshot_save_path.clone()
}

pub fn open_save_path() {
    init();

    let dir = save_dir();

    if let Err(err) = std::fs::create_dir_all(&dir) {
        eprintln!("Failed to prepare the save folder: {err}");
        return;
    }

    if let Err(err) = opener::open(&dir) {
        eprintln!("Failed to open the save folder: {err}");
    }
}