import {invoke} from "@tauri-apps/api/core";
import {useEffect, useState} from "react";

export function UserDefinedDefaultMessage() {
    const [cssPath, setCssPath] = useState<string | null>(null);

    useEffect(() => {
        invoke<string>("get_user_css_path").then(setCssPath).catch(console.error);
    }, []);

    if (!cssPath) return null;

    return (
        <div className="z-100 bg-stone-700 flex flex-col gap-1 position fixed top-5 left-1/2 align-center p-2 border-white border ">

            <h1 className="font-bold">Change how this looks by editing</h1>
            <span className="italic text-blue-400">{cssPath}</span>
            <span>Set <strong className="text-blue-400">showDefaultMessage</strong> to <strong className="text-red-400">false</strong> in the theme config to hide this message.</span>
        </div>
    );
}

