import { getCurrentWindow } from "@tauri-apps/api/window";
import {useEffect} from "react";

export default function Overlay() {
    useEffect(() => {
        const win = getCurrentWindow();

        const handler = async (e: KeyboardEvent) => {
            if (
                e.key === "Escape" ||
                e.key.toLowerCase() === "q"
            ) {
                await win.close();
            }
        };

        window.addEventListener("keydown", handler);

        return () => {
            window.removeEventListener("keydown", handler);
        };
    }, []);

    return (
        <div className="
            w-screen h-screen
            flex items-center justify-center
            bg-black/20
            backdrop-blur-3xl
            text-foreground
        ">
            Descshot Overlay
        </div>
    );
}