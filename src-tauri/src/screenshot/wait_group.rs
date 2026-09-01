use std::sync::{Mutex, OnceLock};
use std::thread::JoinHandle;

static PENDING_SAVES: OnceLock<Mutex<Vec<JoinHandle<()>>>> = OnceLock::new();

fn pending() -> &'static Mutex<Vec<JoinHandle<()>>> {
    PENDING_SAVES.get_or_init(|| Mutex::new(Vec::new()))
}

pub fn handle_save(handle: JoinHandle<()>) {
    pending().lock().unwrap().push(handle);
}

pub fn wait_for_pending_saves() {
    for h in std::mem::take(&mut *pending().lock().unwrap()) {
        let _ = h.join();
    }
}