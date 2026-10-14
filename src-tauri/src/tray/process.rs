use std::io;
use std::process::{Child, Command, Stdio};
use std::thread;

fn command(args: &[&str]) -> io::Result<Command> {
    let mut command = Command::new(std::env::current_exe()?);
    command
        .args(args)
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null());

    Ok(command)
}

pub fn spawn_and_reap(args: &[&str]) -> io::Result<()> {
    let mut child: Child = command(args)?.spawn()?;
    thread::spawn(move || {
        let _ = child.wait();
    });

    Ok(())
}

pub fn spawn_detached(args: &[&str]) -> io::Result<()> {
    let mut command = command(args)?;

    #[cfg(unix)]
    {
        use std::os::unix::process::CommandExt;
        command.process_group(0);
    }

    #[cfg(windows)]
    {
        use std::os::windows::process::CommandExt;
        const DETACHED_PROCESS: u32 = 0x0000_0008;
        const CREATE_NEW_PROCESS_GROUP: u32 = 0x0000_0200;
        command.creation_flags(DETACHED_PROCESS | CREATE_NEW_PROCESS_GROUP);
    }

    command.spawn()?;

    Ok(())
}
