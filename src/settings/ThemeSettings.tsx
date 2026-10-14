import {useEffect, useState} from "react";
import {invoke} from "@tauri-apps/api/core";
import {ThemeConfig} from "../../src-tauri/bindings/ThemeConfig.ts";
import {Theme} from "../../src-tauri/bindings/Theme.ts";
import ThemeCombobox from "@/settings/components/ThemeCombobox.tsx";
import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import {CircleIcon, SquareIcon} from "lucide-react";
import {Slider} from "@/components/ui/slider.tsx";

export function ThemeSettings() {
    const [theme, setTheme] = useState<ThemeConfig>();

    useEffect(() => {
        invoke<ThemeConfig>("get_current_theme_config").then((cfg) => {
            setTheme(cfg);
        })
    }, [])

    if (!theme) {
        return <div className="p-5">Loading theme settings...</div>;
    }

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
            await invoke("save_theme_config", {themeConfig: next});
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

                    <div className="flex items-center justify-between gap-4">
                        <ComplexLabel
                            label={"Border radius: " + theme?.borderRadius}
                            description="Selecetion and handle radius."
                        />

                        <div className='flex w-full items-center gap-4'>
                            <SquareIcon className='text-muted-foreground size-5 shrink-0'/>
                            <Slider
                                value={theme?.borderRadius}
                                onValueChange={(val) =>
                                    updateTheme((prev) => {
                                        if (typeof val !== "number") return prev;
                                        return {...prev, borderRadius: val,}
                                    })}
                                max={100}
                                step={1}
                                className='flex-1 cursor-pointer'
                                aria-label='Adjust corner radius'
                                // showValue={true}
                            />
                            <CircleIcon className='text-muted-foreground size-5 shrink-0'/>
                        </div>
                    </div>

                    {theme?.type}

                </section>
            </div>
        </div>
    )

}