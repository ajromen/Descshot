pub fn handle_reload_app(_app: tauri::AppHandle, single_instance_mode: bool) {
    if !single_instance_mode {
        return;
    }

    let exe = std::env::current_exe().expect("failed to get executable path");

    std::process::Command::new(exe)
        .spawn()
        .expect("failed to restart Descshot");

    std::process::exit(0);
}
