import {useEffect, useState} from "react";
import {ScreenshotApp} from "@/screenshot/ScreenshotApp.tsx";
import {invoke} from "@tauri-apps/api/core";
import {Config} from "../src-tauri/bindings/Config.ts";
import {initializeSettings} from "@/screenshot/settings.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {NotificationListener} from "@/NotificationListener.ts";
import {useThemeOptional} from "@/screenshot/themes/ThemeProvider.tsx";
import {startIconFontLoad} from "@/screenshot/iconFont.ts";
import {ColorModeProvider} from "@/setup/providers/ColorModeProvider.tsx";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {useActionsStore} from "@/screenshot/stores/ActionsStore.ts";
import {listen} from "@tauri-apps/api/event";
import {syncViewport} from "@/screenshot/stores/ViewportStore.ts";
import {initScreenshotImageStore} from "@/screenshot/stores/ScreenshotImageStore.ts";

export default function App() {
    const [loaded, setLoaded] = useState(false);
    const boundsStore = useResizableBounds();
    const [appHidden, setAppHidden] = useState(false);
    const theme = useThemeOptional();

    startIconFontLoad();

    useEffect(() => {
        Promise.all([
            invoke<Config>("get_config"),
            invoke<string>("get_screenshot_temp_dir"),
        ]).then(([cfg, tempDir]) => {
            const separator = tempDir.endsWith("/") ? "" : "/";

            initializeSettings({
                platform: cfg.platform,
                buttons: cfg.buttons,
                theme: cfg.theme,
                color_mode: cfg.color_mode,
                screenshot_tmp_location:
                    tempDir + separator + "circle_search_capture.png",
                screenshot_blurred_tmp_location:
                    tempDir + separator + "circle_search_capture_blurred.bmp",
            });

            setLoaded(true);
        }).catch(console.error);

        const unlisten = listen("overlay-shown", () => {
            syncViewport();
            setAppHidden(false);
        });

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                restartVariablesAndHide();
                return;
            }
            if (e.key === "Alt") {
                useKeyPressedStore.getState().setAltPressed(true);
            }
            if (e.key === "Control") {
                useKeyPressedStore.getState().setCtrlPressed(true);
            }
        };

        const onKeyUp = (e: KeyboardEvent) => {
            if (e.key === "Alt") {
                useKeyPressedStore.getState().setAltPressed(false);
            }
            if (e.key === "Control") {
                useKeyPressedStore.getState().setCtrlPressed(false);
            }
        };

        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
            window.removeEventListener("keyup", onKeyUp);
            unlisten.then(f => f());
        };
    }, []);

    // runs once, when both settings and theme are ready
    useEffect(() => {
        if (!loaded || !theme) return;
        void initScreenshotImageStore(theme.showBlurred);
    }, [loaded, theme]);

    if (appHidden || !loaded || !theme) {
        return null;
    }

    function restartVariablesAndHide() {
        boundsStore.setMenuVisibility(false);
        boundsStore.setHidden(true);
        boundsStore.setSize(0, 0);
        boundsStore.setActiveHandle(null);
        boundsStore.setPosition(0, 0);
        useActionsStore.getState().setOcrResults([]);
        setAppHidden(true);
        invoke("hide_overlay");
    }

    return (<div>
        <NotificationListener/>
        <ColorModeProvider>
            <ScreenshotApp onComplete={restartVariablesAndHide}/>
        </ColorModeProvider>
    </div>)
}