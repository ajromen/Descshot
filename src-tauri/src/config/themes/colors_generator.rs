use material_colors::color::Argb;
use std::f32::consts::PI;

const SECONDARY_HUE_SHIFT: f32 = 40.0;


#[derive(Clone, Copy, Debug)]
pub (crate) struct Oklch {
    pub(crate) l: f32,
    pub(crate) c: f32,
    pub(crate) h: f32,
}

impl Oklch {
    fn new(l: f32, c: f32, h: f32) -> Self {
        Self {
            l,
            c,
            h: h.rem_euclid(360.0),
        }
    }

    fn css(self) -> String {
        format!("oklch({:.3} {:.3} {:.1})", self.l, self.c, self.h)
    }

    fn css_alpha(self, alpha: f32) -> String {
        format!(
            "oklch({:.3} {:.3} {:.1} / {}%)",
            self.l,
            self.c,
            self.h,
            (alpha * 100.0).round()
        )
    }
}

fn srgb_to_linear(c: u8) -> f32 {
    let c = c as f32 / 255.0;
    if c <= 0.04045 {
        c / 12.92
    } else {
        ((c + 0.055) / 1.055).powf(2.4)
    }
}

pub(crate) fn rgb_to_oklch(rgb: Argb) -> Oklch {
    let r = srgb_to_linear(rgb.red);
    let g = srgb_to_linear(rgb.green);
    let b = srgb_to_linear(rgb.blue);

    let l = 0.412_221_47 * r + 0.536_332_55 * g + 0.051_445_995 * b;
    let m = 0.211_903_5 * r + 0.680_699_5 * g + 0.107_396_96 * b;
    let s = 0.088_302_46 * r + 0.281_718_85 * g + 0.629_978_7 * b;

    let l_ = l.cbrt();
    let m_ = m.cbrt();
    let s_ = s.cbrt();

    let ok_l = 0.210_454_26 * l_ + 0.793_617_8 * m_ - 0.004_072_047 * s_;
    let ok_a = 1.977_998_5 * l_ - 2.428_592_2 * m_ + 0.450_593_7 * s_;
    let ok_b = 0.025_904_037 * l_ + 0.782_771_77 * m_ - 0.808_675_77 * s_;

    let c = ok_a.hypot(ok_b);
    let h = ok_b.atan2(ok_a) * 180.0 / PI;
    Oklch::new(ok_l, c, h)
}

fn block(selector: &str, dark: bool, accent: Oklch, secondary: Oklch) -> String {
    let hue = accent.h;
    let sec_hue = secondary.h;
    let grey = accent.c < 0.02;

    // Base surface chroma, driven by the accent's chroma. Much stronger than before so
    // the background actually looks colored instead of near-black.
    let base_c = if grey { 0.0 } else { (accent.c * 0.4).clamp(0.03, 0.08) };
    // Secondary chroma: noticeably more colorful than the neutrals.
    let sec_c = if secondary.c < 0.02 {
        0.0
    } else {
        (secondary.c * 0.5).clamp(0.04, 0.10)
    };

    // Light mode gets a gentler tint than dark mode (chroma looks stronger on light).
    let tone = if dark { 1.0 } else { 0.30 };
    let sec_tone = if dark { 1.0 } else { 0.50 };

    // Surface/neutral color tinted with the primary hue.
    let s = |l: f32, m: f32| Oklch::new(l, base_c * m * tone, hue);
    // Secondary-family color tinted with the shifted hue.
    let sec = |l: f32, m: f32| Oklch::new(l, sec_c * m * sec_tone, sec_hue);

    // Primary = accent, lightness clamped so it works on the surface.
    let pl = if dark {
        accent.l.clamp(0.68, 0.84)
    } else {
        accent.l.clamp(0.40, 0.60)
    };
    let primary = Oklch::new(pl, accent.c.min(0.26), hue);
    let primary_fg = if pl > 0.65 {
        s(0.16, 0.8)
    } else {
        Oklch::new(0.985, 0.0, hue)
    };

    let white = Oklch::new(0.985, 0.0, 0.0);
    let black = Oklch::new(0.0, 0.0, 0.0);

    // Destructive is a fixed red (not tied to the accent).
    let destructive = if dark {
        Oklch::new(0.587, 0.208, 29.4)
    } else {
        Oklch::new(0.577, 0.245, 27.3)
    };

    // Charts: accent hue rotated around the wheel.
    let chart_l = if dark { 0.70 } else { 0.62 };
    let chart_c = (accent.c * 0.8).clamp(0.10, 0.17);

    let handle_primary = if dark {
        Oklch::new(0.94, (accent.c * 0.12).min(0.035), hue)
    } else {
        Oklch::new(0.18, (accent.c * 0.10).min(0.025), hue)
    };

    let handle_secondary = if dark {
        Oklch::new(0.94, (secondary.c * 0.12).min(0.035), sec_hue)
    } else {
        Oklch::new(0.18, (secondary.c * 0.10).min(0.025), sec_hue)
    };

    let mut v: Vec<(&str, String)> = Vec::new();

    if dark {
        let bg = s(0.19, 0.85);
        let card = s(0.225, 1.0);
        let muted = s(0.265, 0.9);
        let secondary = sec(0.52, 1.1);
        let accent_bg = s(0.32, 1.2);
        let fg = s(0.97, 0.25);
        let border = Oklch::new(0.85, base_c * 0.6, hue);

        v.push(("background", bg.css()));
        v.push(("foreground", fg.css()));
        v.push(("card", card.css()));
        v.push(("card-foreground", fg.css()));
        v.push(("popover", card.css()));
        v.push(("popover-foreground", fg.css()));
        v.push(("primary", primary.css()));
        v.push(("primary-foreground", primary_fg.css()));
        v.push(("secondary", secondary.css()));
        v.push(("secondary-foreground", sec(0.93, 0.3).css()));
        v.push(("muted", muted.css()));
        v.push(("muted-foreground", s(0.74, 0.6).css()));
        v.push(("accent", accent_bg.css()));
        v.push(("accent-foreground", fg.css()));
        v.push(("destructive", destructive.css()));
        v.push(("destructive-foreground", white.css()));
        v.push(("border", border.css_alpha(0.16)));
        v.push(("input", border.css_alpha(0.20)));
        v.push(("ring", primary.css()));
        v.push(("sidebar", s(0.165, 0.9).css()));
        v.push(("sidebar-foreground", fg.css()));
        v.push(("sidebar-primary", primary.css()));
        v.push(("sidebar-primary-foreground", primary_fg.css()));
        v.push(("sidebar-accent", accent_bg.css()));
        v.push(("sidebar-accent-foreground", fg.css()));
        v.push(("sidebar-border", border.css_alpha(0.16)));
        v.push(("sidebar-ring", primary.css()));
    } else {
        let bg = s(0.985, 1.0);
        let card = s(0.995, 0.6);
        let muted = s(0.955, 1.2);
        let secondary = sec(0.93, 1.0);
        let accent_bg = s(0.945, 1.6);
        let fg = s(0.18, 0.6);
        let border = s(0.89, 1.0);

        v.push(("background", bg.css()));
        v.push(("foreground", fg.css()));
        v.push(("card", card.css()));
        v.push(("card-foreground", fg.css()));
        v.push(("popover", card.css()));
        v.push(("popover-foreground", fg.css()));
        v.push(("primary", primary.css()));
        v.push(("primary-foreground", primary_fg.css()));
        v.push(("secondary", secondary.css()));
        v.push(("secondary-foreground", sec(0.32, 1.4).css()));
        v.push(("muted", muted.css()));
        v.push(("muted-foreground", s(0.50, 1.0).css()));
        v.push(("accent", accent_bg.css()));
        v.push(("accent-foreground", s(0.22, 0.8).css()));
        v.push(("destructive", destructive.css()));
        v.push(("destructive-foreground", white.css()));
        v.push(("border", border.css()));
        v.push(("input", border.css()));
        v.push(("ring", primary.css()));
        v.push(("sidebar", s(0.97, 1.0).css()));
        v.push(("sidebar-foreground", fg.css()));
        v.push(("sidebar-primary", primary.css()));
        v.push(("sidebar-primary-foreground", primary_fg.css()));
        v.push(("sidebar-accent", accent_bg.css()));
        v.push(("sidebar-accent-foreground", s(0.22, 0.8).css()));
        v.push(("sidebar-border", border.css()));
        v.push(("sidebar-ring", primary.css()));
    }

    v.push(("handle-primary", handle_primary.css()));
    v.push(("handle-secondary", handle_secondary.css()));

    const CHART_NAMES: [&str; 5] = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"];
    for (i, name) in CHART_NAMES.iter().enumerate() {
        let c = Oklch::new(chart_l, chart_c, hue + 72.0 * i as f32);
        v.push((name, c.css()));
    }

    v.push(("semi-transparent", black.css_alpha(0.16)));

    let mut out = format!("{selector} {{\n");
    for (name, value) in v {
        out.push_str(&format!("    --{name}: {value};\n"));
    }
    out.push_str("}\n");
    out
}


pub fn css(accent: Argb, secondary: Option<Argb>) -> String {
    let accent = rgb_to_oklch(accent);
    let secondary = match secondary {
        Some(s) => rgb_to_oklch(s),
        None => Oklch::new(accent.l, accent.c, accent.h + SECONDARY_HUE_SHIFT),
    };
    format!(
        "{}\n{}",
        block(":root", false, accent, secondary),
        block(".dark", true, accent, secondary)
    )
}
