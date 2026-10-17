
#[cfg(target_os = "windows")]
use image::DynamicImage;

#[cfg(target_os = "windows")]
use windows::core::Interface;

#[cfg(target_os = "windows")]
pub(crate) fn capture_screen(out_path: &str) -> Result<DynamicImage, String> {
    capture_dxgi(out_path)
}

#[cfg(target_os = "windows")]
fn capture_dxgi(out_path: &str) -> Result<DynamicImage, String> {
    use windows::{
        Win32::Foundation::HMODULE,
        Win32::Graphics::{
            Direct3D::D3D_DRIVER_TYPE_HARDWARE,
            Direct3D11::*,
            Dxgi::{Common::*, *},
        },
    };

    unsafe {
        // 1. Create D3D11 device
        let mut device: Option<ID3D11Device> = None;
        let mut context: Option<ID3D11DeviceContext> = None;
        let mut feature_level = windows::Win32::Graphics::Direct3D::D3D_FEATURE_LEVEL_11_0;

        D3D11CreateDevice(
            None,
            D3D_DRIVER_TYPE_HARDWARE,
            HMODULE::default(),
            D3D11_CREATE_DEVICE_FLAG(0),
            None,
            D3D11_SDK_VERSION,
            Some(&mut device),
            Some(&mut feature_level),
            Some(&mut context),
        )
        .map_err(|e| e.to_string())?;

        let device = device.unwrap();
        let context = context.unwrap();

        // 2. Get primary output
        let dxgi_device: IDXGIDevice = device.cast().map_err(|e| e.to_string())?;

        let adapter: IDXGIAdapter = dxgi_device.GetParent().map_err(|e| e.to_string())?;

        let output: IDXGIOutput = adapter.EnumOutputs(0).map_err(|e| e.to_string())?;

        let output1: IDXGIOutput1 = output.cast().map_err(|e| e.to_string())?;

        // 3. Create duplication
        let duplication = output1
            .DuplicateOutput(&device)
            .map_err(|e| e.to_string())?;

        // 4. Get dimensions
        let desc = output.GetDesc().map_err(|e| e.to_string())?;

        let width = (desc.DesktopCoordinates.right - desc.DesktopCoordinates.left) as u32;

        let height = (desc.DesktopCoordinates.bottom - desc.DesktopCoordinates.top) as u32;

        // 5. Acquire frame
        let mut frame_info = DXGI_OUTDUPL_FRAME_INFO::default();
        let mut resource: Option<IDXGIResource> = None;

        for _ in 0..5 {
            duplication
                .AcquireNextFrame(500, &mut frame_info, &mut resource)
                .map_err(|e| e.to_string())?;

            if frame_info.LastPresentTime != 0 {
                break;
            }

            duplication.ReleaseFrame().map_err(|e| e.to_string())?;
        }

        let texture: ID3D11Texture2D = resource
            .ok_or("No frame resource")?
            .cast()
            .map_err(|e| e.to_string())?;

        // 6. CPU-readable staging texture
        let staging_desc = D3D11_TEXTURE2D_DESC {
            Width: width,
            Height: height,
            MipLevels: 1,
            ArraySize: 1,
            Format: DXGI_FORMAT_B8G8R8A8_UNORM,
            SampleDesc: DXGI_SAMPLE_DESC {
                Count: 1,
                Quality: 0,
            },
            Usage: D3D11_USAGE_STAGING,
            BindFlags: 0,
            CPUAccessFlags: D3D11_CPU_ACCESS_READ.0 as u32,
            MiscFlags: 0,
        };

        let mut staging: Option<ID3D11Texture2D> = None;

        device
            .CreateTexture2D(&staging_desc, None, Some(&mut staging))
            .map_err(|e| e.to_string())?;

        let staging = staging.unwrap();

        // 7. GPU → CPU staging
        context.CopyResource(&staging, &texture);

        duplication.ReleaseFrame().map_err(|e| e.to_string())?;

        // 8. Map
        let mut mapped = D3D11_MAPPED_SUBRESOURCE::default();

        context
            .Map(&staging, 0, D3D11_MAP_READ, 0, Some(&mut mapped))
            .map_err(|e| e.to_string())?;

        // 9. Copy BGRA → RGBA
        let row_pitch = mapped.RowPitch as usize;
        let ptr = mapped.pData as *const u8;

        let mut rgba = Vec::with_capacity((width * height * 4) as usize);

        for row in 0..height as usize {
            let row_start = ptr.add(row * row_pitch);

            for col in 0..width as usize {
                let pixel = row_start.add(col * 4);

                rgba.push(*pixel.add(2)); // R
                rgba.push(*pixel.add(1)); // G
                rgba.push(*pixel.add(0)); // B
                rgba.push(*pixel.add(3)); // A
            }
        }

        context.Unmap(&staging, 0);

        let image = DynamicImage::ImageRgba8(
            image::RgbaImage::from_raw(width, height, rgba).ok_or("Failed to create image")?,
        );

        // 10. Save asynchronously
        let image_to_save = image.clone();
        let out_path = out_path.to_string();

        std::thread::spawn(move || {
            if let Err(e) = image_to_save.save_with_format(out_path, image::ImageFormat::Png) {
                eprintln!("Failed to save screenshot: {e}");
            }
        });

        Ok(image)
    }
}


#[cfg(target_os = "windows")]
pub(crate) fn copy_image_to_clipboard(image: &DynamicImage) -> Result<(), String> {
    use clipboard_win::{formats, set_clipboard};
    use std::io::Cursor;

    let mut bmp = Cursor::new(Vec::new());

    image
        .write_to(&mut bmp, image::ImageFormat::Bmp)
        .map_err(|e| format!("Failed to encode image as BMP: {e}"))?;

    set_clipboard(formats::Bitmap, bmp.get_ref())
        .map_err(|e| format!("Failed to set image on clipboard: {e}"))
}

#[cfg(target_os = "windows")]
pub fn fullscreen_window(window: &tauri::WebviewWindow) {
    let Ok(Some(monitor)) = window.current_monitor() else { return };

    let _ = window.set_position(tauri::Position::Physical(*monitor.position()));
    let _ = window.set_size(tauri::Size::Physical(*monitor.size()));
}
