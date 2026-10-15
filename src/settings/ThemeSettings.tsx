import {useEffect, useState} from "react";
import {invoke} from "@tauri-apps/api/core";
import {ThemeConfig} from "../../src-tauri/bindings/ThemeConfig.ts";
import {Theme} from "../../src-tauri/bindings/Theme.ts";
import ThemeCombobox from "@/settings/components/ThemeCombobox.tsx";
import {BorderRadiusSlider} from "@/settings/components/BorderRadiusSlider.tsx";
import {ComplexCheckbox} from "@/settings/components/ComplexCheckbox.tsx";
import {ComplexAction} from "@/settings/components/ComplexAction.tsx";
import {ComplexSlider} from "@/settings/components/ComplexSlider.tsx";
import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import {PositionCombobox} from "@/settings/components/PositionCombobox.tsx";
import {HandleTypeCombobox} from "@/settings/components/HandleTypeCombobox.tsx";
import {ThemeSpecificSettings} from "@/settings/ThemeSpecificSettings.tsx";
import {
    Accordion,
    AccordionButton,
    AccordionItem,
    AccordionPanel
} from "@/components/animate-ui/components/headless/accordion.tsx";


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

    return (
        <div>
            <div className="flex h-full flex-col gap-6 p-5">
                <section className="flex flex-col gap-4">
                    <h1 className="text-2xl font-semibold">
                        Theme settings
                    </h1>

                    <div className="flex flex-col gap-4">
                        <div className="h-px w-full bg-border"/>

                        <div className="flex items-center justify-between gap-4">
                            Selected theme

                            <ThemeCombobox
                                value={theme.type}
                                onChange={(theme) => onThemeChange(theme)}
                            />
                        </div>


                    </div>

                    <Accordion>
                        <div className="flex flex-col gap-1">
                            <AccordionItem>
                                <AccordionButton className="text-md flex-1">
                                    <div className="flex flex-col items-start">
                                        <h2 className="text-xl font-semibold">
                                            General settings
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            Basic theme settings
                                        </p>
                                    </div>
                                </AccordionButton>

                                <AccordionPanel>
                                    <div className="flex flex-col gap-4">
                                        <div className="h-px w-full bg-border"/>

                                        <BorderRadiusSlider
                                            value={theme.borderRadius}
                                            onChange={(val) =>
                                                updateTheme((prev) => ({
                                                    ...prev,
                                                    borderRadius: val,
                                                }))
                                            }
                                        />

                                        <ComplexCheckbox
                                            id="mv"
                                            label="Menu vertical"
                                            description="Display menu vertically"
                                            checked={theme.menuVertical ?? false}
                                            onCheckedChange={(checked) =>
                                                updateTheme((prev) => ({
                                                    ...prev,
                                                    menuVertical: checked,
                                                }))
                                            }
                                        />

                                        <ComplexCheckbox
                                            id="show-guides"
                                            label="Show guides"
                                            description="Show screenshot guides."
                                            checked={theme.showGuides ?? false}
                                            onCheckedChange={(checked) =>
                                                updateTheme((prev) => ({
                                                    ...prev,
                                                    showGuides: checked,
                                                }))
                                            }
                                        />

                                        <ComplexCheckbox
                                            id="blur-background"
                                            label="Blur background"
                                            description="Blur screenshot background."
                                            checked={theme.blurBackground ?? false}
                                            onCheckedChange={(checked) =>
                                                updateTheme((prev) => ({
                                                    ...prev,
                                                    blurBackground: checked,
                                                }))
                                            }
                                        />

                                        <ComplexCheckbox
                                            id="show-animations"
                                            label="Show animations"
                                            description="Enable overlay animations."
                                            checked={theme.showAnimations ?? false}
                                            onCheckedChange={(checked) =>
                                                updateTheme((prev) => ({
                                                    ...prev,
                                                    showAnimations: checked,
                                                }))
                                            }
                                        />

                                        <ComplexCheckbox
                                            id="show-button-titles"
                                            label="Show button titles"
                                            description="Action button titles."
                                            checked={theme.showButtonTitles ?? false}
                                            onCheckedChange={(checked) =>
                                                updateTheme((prev) => ({
                                                    ...prev,
                                                    showButtonTitles: checked,
                                                }))
                                            }
                                        />
                                    </div>
                                </AccordionPanel>
                            </AccordionItem>

                            <AccordionItem>
                                <AccordionButton className="text-md flex-1">
                                    <div className="flex flex-col items-start">
                                        <h2 className="text-xl font-semibold">
                                            Handle settings
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            Screenshot resizable handle settings.
                                        </p>
                                    </div>
                                </AccordionButton>

                                <AccordionPanel>
                                    <div className="flex flex-col gap-4">
                                        <div className="h-px w-full bg-border"/>

                                        <ComplexSlider
                                            label="Handle width"
                                            description="Screenshot handle width."
                                            value={theme.handleWidth}
                                            onValueChange={(val) =>
                                                updateTheme((prev) => ({
                                                    ...prev,
                                                    handleWidth: val,
                                                }))
                                            }
                                            min={0}
                                            max={30}
                                            step={1}
                                        />

                                        <div className="flex items-center justify-between gap-4">
                                            <ComplexLabel
                                                label="Handle type"
                                                description="Shape of the screenshot resize handles."
                                            />

                                            <HandleTypeCombobox
                                                value={theme.handleType}
                                                onChange={(handleType) =>
                                                    updateTheme((prev) => ({
                                                        ...prev,
                                                        handleType,
                                                    }))
                                                }
                                            />
                                        </div>

                                        <ComplexCheckbox
                                            id="all-axes-resize"
                                            label="All axes resize"
                                            description="Show resize handles on edges."
                                            checked={theme.allAxesResize ?? false}
                                            onCheckedChange={(checked) =>
                                                updateTheme((prev) => ({
                                                    ...prev,
                                                    allAxesResize: checked,
                                                }))
                                            }
                                        />

                                        {theme.allAxesResize && (
                                            <>
                                                <ComplexSlider
                                                    label="Pill length"
                                                    description="Screenshot edge handles length."
                                                    value={theme.pillLength}
                                                    onValueChange={(val) =>
                                                        updateTheme((prev) => ({
                                                            ...prev,
                                                            pillLength: val,
                                                        }))
                                                    }
                                                    min={0}
                                                    max={150}
                                                    step={1}
                                                />

                                                <ComplexSlider
                                                    label="Pill thickness"
                                                    description="Screenshot edge handles thickness."
                                                    value={theme.pillThickness}
                                                    onValueChange={(val) =>
                                                        updateTheme((prev) => ({
                                                            ...prev,
                                                            pillThickness: val,
                                                        }))
                                                    }
                                                    min={0}
                                                    max={30}
                                                    step={1}
                                                />
                                            </>
                                        )}
                                    </div>
                                </AccordionPanel>
                            </AccordionItem>

                            <AccordionItem>
                                <AccordionButton className="text-md flex-1">
                                    <div className="flex flex-col items-start">
                                        <h2 className="text-xl font-semibold">
                                            Size indicator settings
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            Size and position indicator settings.
                                        </p>
                                    </div>
                                </AccordionButton>

                                <AccordionPanel>
                                    <div className="flex flex-col gap-4">
                                        <div className="h-px w-full bg-border"/>

                                        <ComplexCheckbox
                                            id="size-indicator"
                                            label="Show size indicator"
                                            description="Enables size and position indicator."
                                            checked={theme.sizeIndicator.show ?? false}
                                            onCheckedChange={(checked) =>
                                                updateTheme((prev) => ({
                                                    ...prev,
                                                    sizeIndicator: {
                                                        ...prev.sizeIndicator,
                                                        show: checked,
                                                    },
                                                }))
                                            }
                                        />

                                        {theme.sizeIndicator.show && (
                                            <>
                                                <ComplexCheckbox
                                                    id="size-indicator-location"
                                                    label="Show location"
                                                    description="Show screenshot resizable location on screen."
                                                    checked={theme.sizeIndicator.show_location ?? false}
                                                    onCheckedChange={(checked) =>
                                                        updateTheme((prev) => ({
                                                            ...prev,
                                                            sizeIndicator: {
                                                                ...prev.sizeIndicator,
                                                                show_location: checked,
                                                            },
                                                        }))
                                                    }
                                                />

                                                <div className="flex items-center justify-between gap-4">
                                                    <ComplexLabel
                                                        label="Position"
                                                        description="Where the size indicator appears."
                                                    />

                                                    <PositionCombobox
                                                        value={theme.sizeIndicator.position}
                                                        onChange={(position) =>
                                                            updateTheme((prev) => ({
                                                                ...prev,
                                                                sizeIndicator: {
                                                                    ...prev.sizeIndicator,
                                                                    position,
                                                                },
                                                            }))
                                                        }
                                                    />
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </AccordionPanel>
                            </AccordionItem>

                            <AccordionItem>
                                <AccordionButton className="text-md flex-1">
                                    <div className="flex flex-col items-start">
                                        <h2 className="text-xl font-semibold">
                                            Theme-specific settings
                                        </h2>
                                        <p className="text-sm text-muted-foreground">
                                            Settings specific to the selected theme.
                                        </p>
                                    </div>
                                </AccordionButton>

                                <AccordionPanel>
                                    <div className="flex flex-col gap-4">
                                        <div className="h-px w-full bg-border"/>

                                        <ThemeSpecificSettings
                                            theme={theme}
                                            onChange={(next) => updateTheme(() => next)}
                                        />
                                    </div>
                                </AccordionPanel>
                            </AccordionItem>
                        </div>
                    </Accordion>
                    <div className="h-px w-full bg-border"/>

                    <ComplexAction
                        label="Restore theme defaults"
                        description="Only resets this theme's variables."
                        buttonLabel="Restore defaults"
                        dialogTitle="Restore defaults?"
                        dialogDescription="This will permanently replace your current theme configuration with the default settings."
                        confirmLabel="Restore defaults"
                        onConfirm={async () => {
                            const cfg = await invoke<ThemeConfig>(
                                "restore_theme_defaults",
                                {theme: theme.type},
                            );
                            setTheme(cfg);
                        }}
                    />
                </section>
            </div>
        </div>
    )
}
