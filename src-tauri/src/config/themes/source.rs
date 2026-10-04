use crate::config::config;
use material_colors::color::Argb;
use material_colors::image::{FilterType, ImageReader};
use std::str::FromStr;

pub struct Sources {
    pub accent: Argb,
    pub secondary: Option<Argb>,
}

pub fn resolve_sources() -> Result<Sources, String> {
    let (wallpaper_path, accent_color) = {
        let cfg = config().read().unwrap();
        (cfg.wallpaper_path.clone(), cfg.accent_color.clone())
    };

    if wallpaper_path.is_empty() {
        let accent = Argb::from_str(&accent_color).map_err(|_| "Invalid accent color".to_string())?;
        return Ok(Sources {
            accent,
            secondary: None,
        });
    }

    let bytes = std::fs::read(&wallpaper_path).map_err(|e| e.to_string())?;

    // Accent: same as before.
    let mut wallpaper = ImageReader::read(bytes.clone()).map_err(|e| e.to_string())?;
    wallpaper.resize(128, 128, FilterType::Lanczos3);
    let accent = ImageReader::extract_color(&wallpaper);

    // Secondary: decode the pixels ourselves (needs `image = "0.25"` in Cargo.toml).
    let secondary = image::load_from_memory(&bytes).ok().and_then(|img| {
        let small = img
            .resize_exact(128, 128, image::imageops::FilterType::Lanczos3)
            .to_rgba8();
        extract_secondary(
            small
                .pixels()
                .filter(|p| p[3] >= 128)
                .map(|p| [p[0], p[1], p[2]]),
            accent,
        )
    });

    Ok(Sources { accent, secondary })
}


pub fn extract_secondary(pixels: impl Iterator<Item = [u8; 3]>, accent: Argb) -> Option<Argb> {
    const BINS: usize = 24;
    const BIN_DEG: f32 = 360.0 / BINS as f32;
    const MIN_HUE_DISTANCE: f32 = 45.0;
    const MIN_SHARE: f32 = 0.02;

    let accent_hue = crate::config::themes::colors_generator::rgb_to_oklch(accent).h;

    let mut weight = [0.0f32; BINS];
    let mut sum = [[0.0f32; 3]; BINS];
    let mut total = 0.0f32;

    for [r, g, b] in pixels {
        let c = crate::config::themes::colors_generator::rgb_to_oklch(Argb {
            alpha: 255,
            red: r,
            green: g,
            blue: b,
        });
        if c.c < 0.05 || c.l < 0.20 || c.l > 0.92 {
            continue;
        }
        let bin = ((c.h / BIN_DEG) as usize).min(BINS - 1);
        weight[bin] += c.c;
        sum[bin][0] += r as f32 * c.c;
        sum[bin][1] += g as f32 * c.c;
        sum[bin][2] += b as f32 * c.c;
        total += c.c;
    }

    if total <= 0.0 {
        return None;
    }

    let hue_dist = |a: f32, b: f32| {
        let d = (a - b).abs() % 360.0;
        d.min(360.0 - d)
    };
    let allowed = |i: usize| hue_dist((i as f32 + 0.5) * BIN_DEG, accent_hue) >= MIN_HUE_DISTANCE;
    let cluster = |i: usize| [(i + BINS - 1) % BINS, i, (i + 1) % BINS];

    let mut best: Option<(usize, f32)> = None;
    for i in 0..BINS {
        if !allowed(i) {
            continue;
        }
        let w: f32 = cluster(i)
            .iter()
            .filter(|&&j| allowed(j))
            .map(|&j| weight[j])
            .sum();
        if best.map_or(true, |(_, bw)| w > bw) {
            best = Some((i, w));
        }
    }

    let (i, w) = best?;
    if w / total < MIN_SHARE {
        return None;
    }

    let mut acc = [0.0f32; 3];
    let mut wsum = 0.0f32;
    for j in cluster(i).into_iter().filter(|&j| allowed(j)) {
        acc[0] += sum[j][0];
        acc[1] += sum[j][1];
        acc[2] += sum[j][2];
        wsum += weight[j];
    }
    if wsum <= 0.0 {
        return None;
    }

    Some(Argb {
        alpha: 255,
        red: (acc[0] / wsum).round() as u8,
        green: (acc[1] / wsum).round() as u8,
        blue: (acc[2] / wsum).round() as u8,
    })
}
