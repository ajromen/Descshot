import "./App.css";
import {invoke} from "@tauri-apps/api/core";
import {useEffect, useState} from "react";
import {Config} from "../src-tauri/bindings/Config.ts";
import {Setup} from "./setup/Setup.tsx";

function App() {
    const [config, setConfig] = useState<Config | null>();
    const [firstRun, setFirstRun] = useState<boolean>();

    useEffect(() => {
        invoke<Config>("get_config").then((config) => {
            setConfig(config);
            setFirstRun(!config.onboarding_complete);
        });
    }, []);

    async function setFinalConfig(finalConfig: Config) {
        try {
            // finalConfig.onboarding_complete = true
            await invoke("set_config", {newConfig: finalConfig});
            setConfig(finalConfig)
            setFirstRun(false);
        } catch (err) {
            console.error("Failed to save config:", err);
            // show a toast
        }

    }

    if (config == null || firstRun == null) {
        return <div className="bg-background"></div>;
    }


    if (firstRun) {
        return (
            <><Setup initialConfig={config!} onComplete={setFinalConfig}/>
            </>
        )
    }

    return (<>
    <main className="bg-background w-screen h-screen flex items-center justify-center text-foreground">
        Welcome to Descshot
    </main>
    </>);
}

export default App;
