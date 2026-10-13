import {useEffect, useState} from "react";
import {invoke} from "@tauri-apps/api/core";
import {ThemeConfig} from "../../src-tauri/bindings/ThemeConfig.ts";
import {Theme} from "../../src-tauri/bindings/Theme.ts";
import ThemeCombobox from "@/settings/components/ThemeCombobox.tsx";

export function ThemeSettings() {
    const [theme, setTheme] = useState<ThemeConfig>();

    useEffect(() => {
        invoke<ThemeConfig>("get_current_theme_config").then((cfg) => {
            setTheme(cfg);
        })
    }, [])


    function onThemeChange(theme: Theme) {
        invoke<ThemeConfig>("get_theme_config", {theme}).then((cfg) => {
            setTheme(cfg)
        });
    }

    // @ts-ignore
    async function updateTheme(updater: (prev: ThemeConfig) => ThemeConfig) {
        if (!theme) return;

        const next = updater(theme);

        setTheme(next);

        try {
            await invoke("save_theme_config", {next});
        } catch (error) {
            console.error("Failed to save theme config:", error);
        }

    }

    return (<div>
            <div className="flex h-full flex-col gap-6 p-5">
                <section className="flex flex-col gap-4">
                    <div>
                        <h1 className="text-2xl font-semibold">
                            Theme settings
                        </h1>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        Selected theme

                        <ThemeCombobox
                            value={theme?.type!}
                            onChange={(theme) =>
                                onThemeChange(theme)
                            }
                        />
                    </div>

                    <div className="h-px w-full bg-border"/>

                    {theme?.type}
                </section>
            </div>
        </div>
    )

}