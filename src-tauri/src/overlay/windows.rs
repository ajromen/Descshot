#[cfg(target_os = "windows")]
pub fn capture_screen() -> Result<String, String> {
    let tmp_path = r"C:\Windows\Temp\circle_search_capture.png".to_string();
    capture_dxgi(&tmp_path)?;
    Ok(tmp_path)
}

#[cfg(target_os = "windows")]
fn capture_dxgi(out_path: &str) -> Result<(), String> {
    use windows::{
        core::*,
        Win32::Graphics::{
            Direct3D::D3D_DRIVER_TYPE_HARDWARE,
            Direct3D11::*,
            Dxgi::{*, Common::*},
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
            None,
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

        // 2. Get the primary output (monitor)
        let dxgi_device: IDXGIDevice = device.cast().map_err(|e| e.to_string())?;
        let adapter: IDXGIAdapter = dxgi_device.GetParent().map_err(|e| e.to_string())?;
        let output: IDXGIOutput = adapter.EnumOutputs(0).map_err(|e| e.to_string())?; // 0 = primary monitor
        let output1: IDXGIOutput1 = output.cast().map_err(|e| e.to_string())?;

        // 3. Create duplication
        let duplication = output1
            .DuplicateOutput(&device)
            .map_err(|e| e.to_string())?;

        // 4. Get output dimensions
        let mut desc = DXGI_OUTPUT_DESC::default();
        output.GetDesc(&mut desc).map_err(|e| e.to_string())?;
        let width = (desc.DesktopCoordinates.right - desc.DesktopCoordinates.left) as u32;
        let height = (desc.DesktopCoordinates.bottom - desc.DesktopCoordinates.top) as u32;

        // 5. Acquire next frame (timeout 500ms)
        let mut frame_info = DXGI_OUTDUPL_FRAME_INFO::default();
        let mut resource: Option<IDXGIResource> = None;

        // retry a few times — first frame is sometimes empty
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

        // 6. Create a CPU-readable staging texture
        let staging_desc = D3D11_TEXTURE2D_DESC {
            Width: width,
            Height: height,
            MipLevels: 1,
            ArraySize: 1,
            Format: DXGI_FORMAT_B8G8R8A8_UNORM, // DXGI always gives you BGRA
            SampleDesc: DXGI_SAMPLE_DESC { Count: 1, Quality: 0 },
            Usage: D3D11_USAGE_STAGING,
            BindFlags: D3D11_BIND_FLAG(0),
            CPUAccessFlags: D3D11_CPU_ACCESS_READ,
            MiscFlags: D3D11_RESOURCE_MISC_FLAG(0),
        };

        let mut staging: Option<ID3D11Texture2D> = None;
        device
            .CreateTexture2D(&staging_desc, None, Some(&mut staging))
            .map_err(|e| e.to_string())?;
        let staging = staging.unwrap();

        // 7. Copy GPU texture → staging
        context.CopyResource(&staging, &texture);
        duplication.ReleaseFrame().map_err(|e| e.to_string())?;

        // 8. Map staging to CPU memory
        let mut mapped = D3D11_MAPPED_SUBRESOURCE::default();
        context
            .Map(&staging, 0, D3D11_MAP_READ, 0, Some(&mut mapped))
            .map_err(|e| e.to_string())?;

        // 9. Copy pixels out — note row pitch may have padding
        let row_pitch = mapped.RowPitch as usize;
        let ptr = mapped.pData as *const u8;
        let mut rgba = Vec::with_capacity((width * height * 4) as usize);

        for row in 0..height as usize {
            let row_start = ptr.add(row * row_pitch);
            for col in 0..width as usize {
                let pixel = row_start.add(col * 4);
                rgba.push(*pixel.add(2)); // R (from B)
                rgba.push(*pixel.add(1)); // G
                rgba.push(*pixel.add(0)); // B (from R)
                rgba.push(*pixel.add(3)); // A
            }
        }

        context.Unmap(&staging, 0);

        // 10. Save as PNG
        image::save_buffer(out_path, &rgba, width, height, image::ColorType::Rgba8)
            .map_err(|e| e.to_string())?;

        Ok(())
    }
}