import {
    Accordion,
    AccordionButton,
    AccordionItem,
    AccordionPanel,
} from "@/components/animate-ui/components/headless/accordion.tsx";
import {Switch} from "@/components/ui/motion-switch.tsx";
import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import ToggleGroupTheme from "@/components/shadcn-studio/toggle-group/toggle-group-16.tsx";
import ModelToggleGroup from "@/settings/components/ModelToggleGroup.tsx";
import Combobox04 from "@/components/shadcn-studio/combobox/combobox-04.tsx";
import {ColorPicker, ColorPickerSelection} from "@/components/ui/color-picker.tsx";
import {BackgroundSettings} from "@/settings/components/BackgroundSettings.tsx";


export function GeneralSettings() {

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
                    />
                </div>


                <div className="flex items-center justify-between gap-4">
                    <ComplexLabel
                        label="Color mode"
                        description="Preffered app color mode."
                    />

                    <ToggleGroupTheme/>
                </div>

                <div className="flex items-center justify-between gap-4">
                    <ComplexLabel
                        label="OCR model"
                        description="Text recognition quallity."
                        tooltip={"Tiny model supports English and Chinese only."}
                    />

                    <ModelToggleGroup/>
                </div>

                <div className="flex items-center justify-between gap-4">
                    <ComplexLabel
                        label="Theme"
                        description="Selected theme"
                    />

                    <Combobox04/>
                </div>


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
                <div>
                    <h2 className="text-xl font-semibold">
                        Buttons
                    </h2>
                </div>

                <div className="h-px w-full bg-border"/>

                <Accordion>
                    <div className="flex flex-col gap-1">
                        <AccordionItem>
                            <div
                                className="border px-1.5 border-transparent rounded-md bg-background dark:border-input dark:bg-input/30 shadow-sm">
                                <AccordionButton>Save</AccordionButton>
                                <AccordionPanel>
                                    <div>Save button settings</div>
                                </AccordionPanel>
                            </div>
                        </AccordionItem>

                        <AccordionItem>
                            <div
                                className="border px-1.5 border-transparent rounded-md bg-background dark:border-input dark:bg-input/30 shadow-sm">

                                <AccordionButton>Copy</AccordionButton>
                                <AccordionPanel>
                                    <div>Copy button settings</div>
                                </AccordionPanel>
                            </div>
                        </AccordionItem>
                    </div>
                </Accordion>

            </section>
        </div>
    )
}