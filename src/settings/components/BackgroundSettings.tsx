import {useState} from "react";
import {ImageIcon, PaletteIcon} from "lucide-react";
import {
    ToggleGroup,
    ToggleGroupItem,
} from "@/components/ui/motion-toggle-group";
import {
    Tabs,
    TabsContent,
    TabsContents,
    TabsList,
    TabsTrigger,
} from "@/components/animate-ui/components/animate/tabs.tsx";
import {
    ColorPicker,
    ColorPickerSelection,
    ColorPickerHue,
    ColorPickerFormat,
} from "@/components/ui/color-picker";

type BackgroundMode = "image" | "color";

export function BackgroundSettings() {
    const [color, setColor] = useState("#521ABA");

    return (
        <section className="flex flex-col gap-4">

            <Tabs className="flex flex-col gap-3 h-full">

                <TabsList>
                    <TabsTrigger value="image" className="text-md">
                        <ImageIcon/>
                        Background
                    </TabsTrigger>
                    <TabsTrigger value="color" className="text-md">
                        <PaletteIcon/>
                        Accent Color
                    </TabsTrigger>
                </TabsList>
                <TabsContents
                    className="rounded-md border over h-full border-transparent bg-background shadow-sm dark:border-input dark:bg-input/30">

                    <TabsContent value="image" className="">

                        <div className="flex flex-col gap-3">
                            <div className="relative h-40 w-full overflow-hidden rounded-lg border bg-muted">
                                <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{
                                        backgroundImage: "img",
                                    }}
                                />
                            </div>

                            <div className="flex justify-end">
                                file picker
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="color" className="h-full overflow-auto">

                        <div className="w-full rounded-lg border  p-3 ">
                            <ColorPicker
                                value={color}

                                className="h-auto"
                            >
                                <ColorPickerSelection className="h-40 "/>
                                <ColorPickerHue/>
                                <div className="flex items-center gap-2">
                                    <ColorPickerFormat/>
                                </div>
                            </ColorPicker>
                        </div>
                    </TabsContent>
                </TabsContents>
            </Tabs>
        </section>
    );
}