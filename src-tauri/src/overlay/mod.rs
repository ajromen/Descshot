#[cfg(target_os = "linux")]
pub mod linux;
pub mod macos;
pub mod windows;

pub fn capture_screen() -> Result<String, String> {
    #[cfg(target_os = "linux")]
    {
        return linux::capture_screen();
    }

    #[cfg(target_os = "windows")]
    {
        return windows::capture_screen();
    }

    #[cfg(target_os = "macos")]
    {
        return macos::capture_screen();
    }

    unreachable!();
}
