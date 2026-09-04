import {resolveTheme, UIKit} from "@/screenshot/themes/UIKit.ts";
import {useEffect, useState} from "react";
import {ScreenshotApp} from "@/screenshot/ScreenshotApp.tsx";
import {invoke} from "@tauri-apps/api/core";
import {Config} from "../src-tauri/bindings/Config.ts";
import {initializeSettings, getScreenshotTmp} from "@/screenshot/settings.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {NotificationListener} from "@/NotificationListener.ts";
import {ThemeConfig} from "@/../src-tauri/bindings/ThemeConfig.ts";
import {buildTheme} from "@/screenshot/themes/ThemeProvider.tsx";
import {loadThemeCss} from "@/screenshot/themes/loadThemeCss.ts";

export let UI: UIKit;
UI = resolveTheme("material");


export default function App() {
    const [loaded, setLoaded] = useState(false);
    const boundsStore = useResizableBounds()

    useEffect(() => {
        invoke<Config>("get_config").then((cfg) => {
            initializeSettings({
                platform: cfg.platform,
                buttons: cfg.buttons,
                theme: cfg.theme,
                color_mode: cfg.color_mode,
                screenshot_tmp_location: getScreenshotTmp(cfg.platform) + "circle_search_capture.png",
                screenshot_blurred_tmp_location: getScreenshotTmp(cfg.platform) + "circle_search_capture_blurred.bmp",
            });

            invoke<ThemeConfig>("get_theme_config").then(async (themeCfg) => {
                UI = buildTheme(themeCfg);
                await loadThemeCss(themeCfg);
                setLoaded(true);
            });

        });

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                restartVariablesAndHide();
                return;
            }
        };

        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, []);

    // if you want to show overlay only when ready
    // useEffect(() => {
    //     if (loaded) {
    //         invoke("show_overlay");
    //     }
    // }, [loaded]);

    if (!loaded) {
        return null;//<div className="h-screen w-screen cursor-wait"/>;
    }

    function restartVariablesAndHide() {
        invoke("hide_overlay");
        boundsStore.setMenuVisibility(false);
        boundsStore.setHidden(true);
        boundsStore.setSize(0, 0);
        boundsStore.setOcrResults([]);
        boundsStore.setPosition(0, 0);
    }


    return (<div>
        <NotificationListener/>
        <ScreenshotApp onComplete={restartVariablesAndHide}/>
    </div>)
}
