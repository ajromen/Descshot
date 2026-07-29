#[cfg(target_os = "linux")]
use tauri::WebviewWindow;

#[cfg(target_os = "linux")]
use gtk_layer_shell::{Edge, KeyboardMode, Layer, LayerShell};

#[cfg(target_os = "linux")]
pub fn init_layer_shell(window: &WebviewWindow) {
    let gtk_window = window
        .gtk_window()
        .expect("Expected GTK window");

    gtk_window.init_layer_shell();

    gtk_window.set_layer(Layer::Overlay);

    gtk_window.set_anchor(Edge::Top, true);
    gtk_window.set_anchor(Edge::Bottom, true);
    gtk_window.set_anchor(Edge::Left, true);
    gtk_window.set_anchor(Edge::Right, true);

    gtk_window.set_exclusive_zone(-1);

    gtk_window.set_keyboard_mode(KeyboardMode::OnDemand);
}