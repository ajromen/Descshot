import {useEffect, useState} from "react";
import {invoke} from "@tauri-apps/api/core";
import {ThemeConfig} from "../../src-tauri/bindings/ThemeConfig.ts";
import {Theme} from "../../src-tauri/bindings/Theme.ts";
import ThemeCombobox from "@/settings/components/ThemeCombobox.tsx";
import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import {Slider} from "@/components/ui/slider.tsx";
import {BorderRadiusSlider} from "@/settings/components/BorderRadiusSlider.tsx";
import {
    AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
    AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger
} from "@/components/ui/alert-dialog.tsx";
import {Button} from "@/components/animate-ui/components/buttons/button.tsx";
import {Switch} from "@/components/ui/motion-switch.tsx";

export function ThemeSettings() {
    const [theme, setTheme] = useState<ThemeConfig>();
    const [open, setOpen] = useState(false);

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

                    <div className="flex items-center justify-between gap-4">
                        <ComplexLabel
                            label="Restore theme defaults"
                            description="Only restarts this themes variables."
                        />

                        <AlertDialog open={open} onOpenChange={setOpen}>
                            <AlertDialogTrigger render={<Button variant="outline"/>}>
                                Restore defaults
                            </AlertDialogTrigger>

                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>
                                        Restore defaults?
                                    </AlertDialogTitle>

                                    <AlertDialogDescription>
                                        This will permanently replace your current theme configuration
                                        with the default settings.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>

                                <AlertDialogFooter>
                                    <AlertDialogCancel>
                                        Cancel
                                    </AlertDialogCancel>

                                    <AlertDialogAction
                                        onClick={async () => {
                                            await invoke<ThemeConfig>("restore_theme_defaults", {
                                                theme: theme.type,
                                            }).then(setTheme);
                                            setOpen(false);
                                        }}
                                    >
                                        Restore defaults
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>


                    <div>
                        <h2 className="text-xl font-semibold">
                            General settings
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Basic theme settings
                        </p>
                    </div>
                    <div className="h-px w-full bg-border"/>

                    <BorderRadiusSlider value={theme?.borderRadius} onChange={(val) =>
                        updateTheme((prev) => {
                            return {...prev, borderRadius: val,}
                        })}
                    />

                    <div className="flex items-center justify-between gap-4">
                        <ComplexLabel
                            label="Menu vertical"
                            description="Display menu vertically"
                        />

                        <Switch
                            id="single-instance"
                            size="md"
                            aria-label="Menu vertical"
                            checked={theme?.menuVertical ?? false}
                            onCheckedChange={(checked) =>
                                updateTheme((prev) => ({...prev, menuVertical: checked,}))
                            }
                        />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        <ComplexLabel
                            label="Show guides"
                            description="Show screenshot guides."
                        />

                        <Switch
                            id="single-instance"
                            size="md"
                            aria-label="Show guides"
                            checked={theme?.showGuides ?? false}
                            onCheckedChange={(checked) =>
                                updateTheme((prev) => ({...prev, showGuides: checked,}))
                            }
                        />
                    </div>
                    <div className="flex items-center justify-between gap-4">
                        <ComplexLabel
                            label="Blur background"
                            description="Blur screenshot background."
                        />

                        <Switch
                            id="single-instance"
                            size="md"
                            aria-label="Blur background"
                            checked={theme?.blurBackground ?? false}
                            onCheckedChange={(checked) =>
                                updateTheme((prev) => ({...prev, blurBackground: checked,}))
                            }
                        />
                    </div>
                    <div className="flex items-center justify-between gap-4">
                        <ComplexLabel
                            label="Show button titles"
                            description="Action button titles."
                        />

                        <Switch
                            id="single-instance"
                            size="md"
                            aria-label="Show titles"
                            checked={theme?.showButtonTitles ?? false}
                            onCheckedChange={(checked) =>
                                updateTheme((prev) => ({...prev, showButtonTitles: checked,}))
                            }
                        />
                    </div>


                    <div>
                        <h2 className="text-xl font-semibold">
                            Handle settings
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Screenshot resizable handle settings.
                        </p>
                    </div>

                    <div className="h-px w-full bg-border"/>


                    <div className="flex flex-col items-start justify-between gap-4">
                        <div className="w-full ">
                            <div className="flex items-center justify-between w-full">
                                <ComplexLabel
                                    label={"Handle width"}
                                />
                                {theme?.handleWidth}
                            </div>
                            <p className="text-sm  text-muted-foreground">Screenshot handle width.</p>
                        </div>
                        <Slider
                            value={theme?.handleWidth}
                            onValueChange={(val) =>
                                updateTheme((prev) => {
                                    if (typeof val !== "number") return prev;
                                    return {...prev, handleWidth: val,}
                                })}
                            max={30}
                            step={1}
                            className='flex-1 cursor-pointer'
                            aria-label='Adjust corner radius'
                            // showValue={true}
                        />
                    </div>

                    <div className="flex items-center justify-between gap-4">
                        <ComplexLabel
                            label="All axes resize"
                            description="Show resize handles on edges."
                        />

                        <Switch
                            id="single-instance"
                            size="md"
                            aria-label="Enable all axes resize"
                            checked={theme?.allAxesResize ?? false}
                            onCheckedChange={(checked) =>
                                updateTheme((prev) => ({...prev, allAxesResize: checked,}))
                            }
                        />
                    </div>

                    {/*PILL SETTINGS*/}
                    {theme?.allAxesResize &&
                        <div className="flex flex-col items-start justify-between gap-4">
                            <div className="w-full ">
                                <div className="flex items-center justify-between w-full">
                                    <ComplexLabel
                                        label={"Pill length"}
                                    />
                                    {theme?.pillLength}
                                </div>
                                <p className="text-sm  text-muted-foreground">Screenshot edge handles length.</p>
                            </div>
                            <Slider
                                value={theme?.pillLength}
                                onValueChange={(val) =>
                                    updateTheme((prev) => {
                                        if (typeof val !== "number") return prev;
                                        return {...prev, pillLength: val,}
                                    })}
                                max={30}
                                step={1}
                                className='flex-1 cursor-pointer'
                                aria-label='Adjust corner radius'
                                // showValue={true}
                            />
                        </div>
                    }

                    <div>
                        <h2 className="text-xl font-semibold">
                            Size indicator settings
                        </h2>
                        <p className="text-sm text-muted-foreground">
                            Size and position indicator settings.
                        </p>
                    </div>

                    <div className="h-px w-full bg-border"/>

                    <div className="flex items-center justify-between gap-4">
                        <ComplexLabel
                            label="Show size indicator"
                            description="Enables size and position indicator."
                        />

                        <Switch
                            id="size-indicator"
                            size="md"
                            aria-label="Show size indicator"
                            checked={theme?.sizeIndicator.show ?? false}
                            onCheckedChange={(checked) =>
                                updateTheme((prev) => ({
                                    ...prev,
                                    sizeIndicator: {...prev.sizeIndicator, show: checked,},
                                }))
                            }
                        />
                    </div>

                    {theme?.sizeIndicator.show && <>
                        <div className="flex items-center justify-between gap-4">
                            <ComplexLabel
                                label="Show location"
                                description="Show screenshot resizable location on screen."
                            />

                            <Switch
                                id="size-indicator"
                                size="md"
                                aria-label="Show position"
                                checked={theme?.sizeIndicator.show_location ?? false}
                                onCheckedChange={(checked) =>
                                    updateTheme((prev) => ({
                                        ...prev,
                                        sizeIndicator: {...prev.sizeIndicator, show_location: checked,},
                                    }))
                                }
                            />
                        </div>

                    </>}


                </section>
            </div>
        </div>
    )

}