use crate::config::config;
use notify_rust::Notification;
use tauri::AppHandle;

pub enum NoticeLevel {
    Success,
    Failure,
}

pub struct Notice {
    pub level: NoticeLevel,
    pub message: String,
}

impl Notice {
    pub fn success(message: impl Into<String>) -> Self {
        Self {
            level: NoticeLevel::Success,
            message: message.into(),
        }
    }

    pub fn failure(message: impl Into<String>) -> Self {
        Self {
            level: NoticeLevel::Failure,
            message: message.into(),
        }
    }
}

pub fn notify(app: &AppHandle, notice: Notice) {
    if !config().read().unwrap().send_notifications {
        return;
    }
    let title = match notice.level {
        NoticeLevel::Success => "Descshot",
        NoticeLevel::Failure => "Descshot failed",
    };
    #[cfg(windows)]
    let identifier = app.config().identifier.clone();
    #[cfg(not(windows))]
    let _ = app;

    std::thread::spawn(move || {
        let mut notification = Notification::new();
        notification.summary(title).body(&notice.message);
        #[cfg(windows)]
        notification.app_id(&identifier);
        if let Err(error) = notification.show() {
            eprintln!("notification failed: {error}");
        }
    });
}
