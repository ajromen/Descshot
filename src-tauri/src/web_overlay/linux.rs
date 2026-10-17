use tauri::WebviewWindow;
use crate::web_overlay::Bounds;

#[cfg(target_os = "linux")]
use gtk::prelude::*;

#[cfg(target_os = "linux")]
use gtk_layer_shell::{Edge, KeyboardMode, Layer, LayerShell};

#[cfg(target_os = "linux")]
pub(crate) fn use_layer_shell() -> bool {
    !crate::descshot_float() && gtk_layer_shell::is_supported()
}

#[cfg(target_os = "linux")]
pub(crate) fn init_layer(window: &WebviewWindow, b: Bounds) {

    let gtk_window = window.gtk_window().expect("Expected GTK window");

    gtk_window.init_layer_shell();
    gtk_window.set_layer(Layer::Overlay);
    gtk_window.set_namespace("descshot-web");

    gtk_window.set_anchor(Edge::Top, true);
    gtk_window.set_anchor(Edge::Left, true);
    gtk_window.set_anchor(Edge::Bottom, false);
    gtk_window.set_anchor(Edge::Right, false);

    gtk_window.set_exclusive_zone(-1);

    gtk_window.set_keyboard_mode(KeyboardMode::Exclusive);
    gtk_window.set_can_focus(true);

    set_layer_bounds(&gtk_window, b);
}

#[cfg(target_os = "linux")]
pub(crate) fn set_layer_bounds(gtk_window: &gtk::ApplicationWindow, b: Bounds) {
    use gtk::prelude::*;
    use gtk_layer_shell::{Edge, LayerShell};

    gtk_window.set_layer_shell_margin(Edge::Left, b.x);
    gtk_window.set_layer_shell_margin(Edge::Top, b.y);
    gtk_window.set_size_request(b.width as i32, b.height as i32);
    gtk_window.resize(b.width as i32, b.height as i32);
}
