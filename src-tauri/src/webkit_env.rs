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

    const OPT_OUT_KEY: &str = "DESCSHOT_WEBKIT_WORKAROUNDS";
    const OPT_OUT_VALUE: &str = "off";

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

    fn opted_out() -> bool {
        std::env::var(OPT_OUT_KEY).is_ok_and(|value| value == OPT_OUT_VALUE)
    }

    pub fn apply() {
        if opted_out() {
            return;
        }

        let version = runtime_version();

        for workaround in WORKAROUNDS.iter().filter(|w| w.applies_to(version)) {
            std::env::set_var(workaround.key, workaround.value);

            if crate::descshot_dev() {
                eprintln!(
                    "webkit {}.{}.{}: {}={}",
                    version.0, version.1, version.2, workaround.key, workaround.value
                );
            }
        }
    }
}