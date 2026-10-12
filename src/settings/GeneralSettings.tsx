import {useEffect, useState} from "react";
import {ChevronDownIcon, ChevronUpIcon, PlusIcon, Trash2Icon} from "lucide-react";
import {
    Accordion,
    AccordionButton,
    AccordionItem,
    AccordionPanel,
} from "@/components/animate-ui/components/headless/accordion.tsx";
import {Switch} from "@/components/ui/motion-switch.tsx";
import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import ToggleGroupTheme from "@/settings/components/ToggleGroupTheme.tsx";
import ModelToggleGroup from "@/settings/components/ModelToggleGroup.tsx";
import {BackgroundSettings} from "@/settings/components/BackgroundSettings.tsx";
import {ButtonSettings} from "@/settings/components/ButtonSettings.tsx";
import type {ButtonConfig} from "../../src-tauri/bindings/ButtonConfig.ts";
import {invoke} from "@tauri-apps/api/core";
import {Config} from "../../src-tauri/bindings/Config.ts";
import ThemeCombobox from "@/settings/components/ThemeCombobox.tsx";
import {ScreenshotSavePathSettings} from "@/settings/components/ScreenshotSavePath.tsx";


export function GeneralSettings() {
    const [config, setConfig] = useState<Config>();

    useEffect(() => {
        invoke<Config>("get_config").then(setConfig);
    }, [])

    function setButtons(updater: (prev: ButtonConfig[]) => ButtonConfig[]) {
        updateConfig((prev) => prev ? {...prev, buttons: updater(prev.buttons)} : prev);
    }


    async function updateConfig(updater: (prev: Config) => Config) {
        if (!config) return;

        const next = updater(config);

        setConfig(next);

        try {
            await invoke("set_config", {newConfig: next});
        } catch (error) {
            console.error("Failed to save config:", error);
        }
    }

    const updateButton = (id: string, updated: ButtonConfig) => {
        setButtons((prev) =>
            prev.map((b) => (b.id === id ? updated : b))
        );
    };

    const moveButton = (index: number, direction: -1 | 1) => {
        setButtons((prev) => {
            const target = index + direction;
            if (target < 0 || target >= prev.length) return prev;

            const next = [...prev];
            [next[index], next[target]] = [next[target], next[index]];

            return next;
        });
    };

    const deleteButton = (id: string) => {
        setButtons((prev) => prev.filter((b) => b.id !== id));
    };

    const addNewButton = () => {
        const newButton: ButtonConfig = {
            id: `button-${Date.now()}`,
            title: "New Button",
            icon: "Plus",
            action: {type: "copy"},
            close_on_action_completed: false,
            success_message: "",
            fail_message: "",
        };

        setButtons((prev) => [...prev, newButton]);
    };

    return (
        <div className="flex h-full flex-col gap-6 p-5">
            <section className="flex flex-col gap-4">
                <div>
                    <h1 className="text-2xl font-semibold">
                        General settings
                    </h1>
                </div>

                <div className="h-px w-full bg-border"/>


                <div className="flex items-center justify-between gap-4">
                    <ComplexLabel
                        label="Enable single instance mode"
                        tooltip="Faster performance, but uses more RAM."
                        description="Prevent multiple instances of Descshot from running. "
                    />

                    <Switch
                        id="single-instance"
                        size="md"
                        aria-label="Enable single instance mode"
                        checked={config?.single_instance_mode ?? false}
                        onCheckedChange={(checked) =>
                            updateConfig((prev) => ({...prev, single_instance_mode: checked,}))
                        }
                    />

                </div>


                <div className="flex items-center justify-between gap-4">
                    <ComplexLabel
                        label="Color mode"
                        description="Preffered app color mode."
                    />

                    <ToggleGroupTheme
                        value={config?.color_mode.type}
                        onChange={(mode) =>
                            updateConfig((prev) => ({...prev, color_mode: {type: mode},}))
                        }
                    />
                </div>

                <div className="flex items-center justify-between gap-4">
                    <ComplexLabel
                        label="OCR model"
                        description="Text recognition quallity."
                        tooltip={"Tiny model supports English and Chinese only."}
                    />

                    <ModelToggleGroup
                        value={config?.ocr_model ?? "small"}
                        onChange={(mode) =>
                            updateConfig((prev) => ({
                                ...prev,
                                ocr_model: mode,
                            }))
                        }
                    />
                </div>

                <div className="flex items-center justify-between gap-4">
                    <ComplexLabel
                        label="Theme"
                        description="Selected theme"
                    />

                    <ThemeCombobox
                        value={config?.theme ?? "material"}
                        onChange={(theme) =>
                            updateConfig((prev) => ({...prev, theme}))
                        }
                    />
                </div>


                <ScreenshotSavePathSettings
                    value={config?.screenshot_save_path ?? ""}
                    onChange={(path) =>
                        updateConfig((prev) => ({
                            ...prev,
                            screenshot_save_path: path,
                        }))
                    }
                />
                <div>
                    <h2 className="text-xl font-semibold">
                        App colors
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Choose an image or use an accent color.
                    </p>
                </div>

                <div className="h-px w-full bg-border"/>

                <BackgroundSettings/>




            </section>

            <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">
                        Buttons
                    </h2>

                    <button
                        type="button"
                        aria-label="Add button"
                        title="Add button"
                        className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                        onClick={addNewButton}
                    >
                        <PlusIcon/>
                    </button>
                </div>

                <div className="h-px w-full bg-border"/>

                {config?.buttons.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No buttons configured.</p>
                ) : (
                    <Accordion>
                        <div className="flex flex-col gap-1">
                            {config?.buttons.map((button, index) => (
                                <AccordionItem key={button.id}>
                                    <div
                                        className="border px-2 border-transparent rounded-md bg-background dark:border-input dark:bg-input/30 shadow-sm">
                                        <div className="flex items-center">
                                            <AccordionButton className="text-md flex-1" showArrow={false}>
                                                {button.title}
                                            </AccordionButton>

                                            <div className="flex items-center gap-0.5 pr-1">
                                                <button
                                                    type="button"
                                                    onClick={() => moveButton(index, -1)}
                                                    disabled={index === 0}
                                                    aria-label="Move up"
                                                    title="Move up"
                                                    className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
                                                >
                                                    <ChevronUpIcon className="size-4"/>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => moveButton(index, 1)}
                                                    disabled={index === config.buttons.length - 1}
                                                    aria-label="Move down"
                                                    title="Move down"
                                                    className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
                                                >
                                                    <ChevronDownIcon className="size-4"/>
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => deleteButton(button.id)}
                                                    aria-label="Delete button"
                                                    title="Delete button"
                                                    className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                                                >
                                                    <Trash2Icon className="size-4"/>
                                                </button>
                                            </div>
                                        </div>

                                        <AccordionPanel>
                                            <ButtonSettings
                                                config={button}
                                                onChange={(updated) => updateButton(button.id, updated)}
                                            />
                                        </AccordionPanel>
                                    </div>
                                </AccordionItem>
                            ))}
                        </div>
                    </Accordion>
                )}

            </section>
        </div>
    )
}