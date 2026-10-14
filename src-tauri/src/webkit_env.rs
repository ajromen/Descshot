#[cfg(target_os = "linux")]
pub fn apply() {
    linux::apply();
}

#[cfg(not(target_os = "linux"))]
pub fn apply() {}

#[cfg(target_os = "linux")]
mod linux {
    use webkit2gtk::ffi::{
        webkit_get_major_version, webkit_get_micro_version, webkit_get_minor_version,
    };

    type Version = (u32, u32, u32);

    struct Workaround {
        key: &'static str,
        value: &'static str,
        affected_since: Version,
        fixed_in: Option<Version>,
    }

    const WORKAROUNDS: &[Workaround] = &[Workaround {
        key: "WEBKIT_USE_SKIA_FOR_COMPOSITION",
        value: "0",
        affected_since: (2, 54, 0),
        fixed_in: None,
    }];

    impl Workaround {
        fn applies_to(&self, version: Version) -> bool {
            version >= self.affected_since && self.fixed_in.map_or(true, |fixed| version < fixed)
        }
    }

    fn runtime_version() -> Version {
        unsafe {
            (
                webkit_get_major_version(),
                webkit_get_minor_version(),
                webkit_get_micro_version(),
            )
        }
    }

    pub fn apply() {
        let version = runtime_version();
        for workaround in WORKAROUNDS.iter().filter(|w| w.applies_to(version)) {
            if std::env::var_os(workaround.key).is_none() {
                std::env::set_var(workaround.key, workaround.value);
            }
        }
    }
}