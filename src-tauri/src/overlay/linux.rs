#[cfg(target_os = "linux")]
use tauri::WebviewWindow;

#[cfg(target_os = "linux")]
use gtk::prelude::*;

#[cfg(target_os = "linux")]
use glib::Propagation;

#[cfg(target_os = "linux")]
use gtk_layer_shell::{Edge, KeyboardMode, Layer, LayerShell};


#[cfg(target_os = "linux")]
pub fn init_layer_shell(window: &WebviewWindow) {
    let gtk_window = window
        .gtk_window()
        .expect("Expected GTK window");


    // MUST happen before the window is shown
    gtk_window.init_layer_shell();


    gtk_window.set_layer(Layer::Overlay);


    gtk_window.set_anchor(Edge::Top, true);
    gtk_window.set_anchor(Edge::Bottom, true);
    gtk_window.set_anchor(Edge::Left, true);
    gtk_window.set_anchor(Edge::Right, true);


    gtk_window.set_exclusive_zone(-1);


    // This allows keyboard events
    gtk_window.set_keyboard_mode(

        KeyboardMode::Exclusive
    );
    gtk_window.set_can_focus(true);


    gtk_window.connect_key_press_event(
        |window, event| {

            let key = event.keyval();

            if key == gtk::gdk::keys::constants::Escape
                || key == gtk::gdk::keys::constants::q
                || key == gtk::gdk::keys::constants::c
            {
                window.close();
            }

            Propagation::Proceed
        }
    );
}