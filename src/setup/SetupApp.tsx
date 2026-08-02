import "../App.css";
import { invoke } from "@tauri-apps/api/core";
import { useEffect, useState } from "react";
import { Config } from "../../src-tauri/bindings/Config.ts";
import { Setup } from "./Setup.tsx";
import { useColorMode } from "@/setup/providers/ColorModeProvider.tsx";

function SetupApp() {
    const [config, setConfig] = useState<Config | null>(null);
    const { colorMode, setColorMode } = useColorMode();


    useEffect(() => {
        invoke<Config>("get_config").then(async (cfg) => {
            setConfig(cfg);
            setColorMode(cfg.color_mode.type)

            await invoke("show_setup");
        });
    }, []);


    async function setFinalConfig(finalConfig: Config) {
        finalConfig.onboarding_complete = true;
        finalConfig.color_mode = { type: colorMode };

        await invoke("set_config", {
            newConfig: finalConfig,
        });

        await invoke("show_overlay");
        await invoke("close_setup");
    }

    if (!config) {
        return null;
    }

    return (
        <Setup
            initialConfig={config}
            onComplete={setFinalConfig}
        />
    );
}

export default SetupApp;