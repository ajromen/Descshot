mod command;
mod lock;
mod process;
mod folder;

use command::Command;
use tao::event_loop::{ControlFlow, EventLoopBuilder};
use tray_icon::menu::{Menu, MenuEvent, MenuItem, PredefinedMenuItem};
use tray_icon::{Icon, TrayIconBuilder};

const FLAG: &str = "--tray";
const TOOLTIP: &str = "Descshot";
const ICON: &[u8] = include_bytes!("../../icons/tray.png");

pub fn is_requested() -> bool {
    std::env::args().nth(1).as_deref() == Some(FLAG)
}

pub fn ensure_running() {
    match lock::acquire() {
        Ok(Some(guard)) => {
            drop(guard);
            if let Err(err) = process::spawn_detached(&[FLAG]) {
                eprintln!("Failed to start the tray process: {err}");
            }
        }
        Ok(None) => {}
        Err(err) => eprintln!("Failed to check the tray process: {err}"),
    }
}

pub fn run() {
    let _guard = match lock::acquire() {
        Ok(Some(guard)) => guard,
        Ok(None) => return,
        Err(err) => {
            eprintln!("Failed to lock the tray process: {err}");
            return;
        }
    };

    let event_loop = build_event_loop();

    MenuEvent::set_event_handler(Some({
        let proxy = event_loop.create_proxy();
        move |event: MenuEvent| {
            let _ = proxy.send_event(event);
        }
    }));

    let mut tray = None;

    event_loop.run(move |event, _, control_flow| {
        *control_flow = ControlFlow::Wait;

        match event {
            tao::event::Event::NewEvents(tao::event::StartCause::Init) => {
                tray = Some(build_tray().expect("failed to create the tray icon"));
            }
            tao::event::Event::UserEvent(menu_event) => {
                match Command::from_id(menu_event.id.as_ref()) {
                    Some(Command::Exit) => {
                        drop(tray.take());
                        *control_flow = ControlFlow::Exit;
                    }
                    Some(command) => command.run(),
                    None => {}
                }
            }
            _ => {}
        }
    });
}

#[allow(unused_mut)]
fn build_event_loop() -> tao::event_loop::EventLoop<MenuEvent> {
    let mut builder = EventLoopBuilder::<MenuEvent>::with_user_event();

    #[cfg(target_os = "macos")]
    {
        use tao::platform::macos::{ActivationPolicy, EventLoopBuilderExtMacOS};
        builder.with_activation_policy(ActivationPolicy::Accessory);
    }

    builder.build()
}

fn build_tray() -> Result<tray_icon::TrayIcon, Box<dyn std::error::Error>> {
    Ok(TrayIconBuilder::new()
        .with_icon(load_icon()?)
        .with_tooltip(TOOLTIP)
        .with_menu(Box::new(build_menu()?))
        .with_menu_on_left_click(true)
        .build()?)
}

fn build_menu() -> Result<Menu, Box<dyn std::error::Error>> {
    let menu = Menu::new();

    for (index, group) in Command::MENU.iter().enumerate() {
        if index > 0 {
            menu.append(&PredefinedMenuItem::separator())?;
        }
        for command in group.iter() {
            menu.append(&MenuItem::with_id(
                command.id(),
                command.label(),
                true,
                None,
            ))?;
        }
    }

    Ok(menu)
}

fn load_icon() -> Result<Icon, Box<dyn std::error::Error>> {
    let image = image::load_from_memory(ICON)?.into_rgba8();
    let (width, height) = image.dimensions();

    Ok(Icon::from_rgba(image.into_raw(), width, height)?)
}
