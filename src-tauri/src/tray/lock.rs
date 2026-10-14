use crate::config::Config;
use std::fs::{File, OpenOptions, TryLockError};
use std::io;

const LOCK_FILE: &str = "tray.lock";

pub fn acquire() -> io::Result<Option<File>> {
    let dir = Config::get_default_config_path();
    std::fs::create_dir_all(&dir)?;

    let file = OpenOptions::new()
        .create(true)
        .write(true)
        .truncate(false)
        .open(dir.join(LOCK_FILE))?;

    match file.try_lock() {
        Ok(()) => Ok(Some(file)),
        Err(TryLockError::WouldBlock) => Ok(None),
        Err(TryLockError::Error(err)) => Err(err),
    }
}
