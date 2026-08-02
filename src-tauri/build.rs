
fn main() {
    #[cfg(target_os = "macos")]
    {
        cc::Build::new()
            .file("capture_macos.m")
            .flag("-fobjc-arc")
            .compile("capture_macos");

        println!("cargo:rustc-link-lib=framework=ScreenCaptureKit");
        println!("cargo:rustc-link-lib=framework=CoreGraphics");
        println!("cargo:rustc-link-lib=framework=CoreMedia");
        println!("cargo:rustc-link-lib=framework=CoreVideo");
        println!("cargo:rustc-link-lib=framework=AppKit");
    }
    tauri_build::build()
}