#[cfg(target_os = "macos")]
extern "C" {
    fn capture_screen_macos(out_path: *const std::ffi::c_char) -> std::ffi::c_int;
}

#[cfg(target_os = "macos")]
pub(crate) fn capture_screen() -> Result<String, String> {
    use std::ffi::CString;

    let tmp_path = "/tmp/circle_search_capture.png".to_string();
    let c_path = CString::new(tmp_path.clone()).map_err(|e| e.to_string())?;

    let result = unsafe { capture_screen_macos(c_path.as_ptr()) };

    if result == 0 {
        Ok(tmp_path)
    } else {
        Err("macOS screen capture failed".to_string())
    }
}