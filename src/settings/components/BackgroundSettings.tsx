import {useState} from "react";
import {ImageIcon, PaletteIcon} from "lucide-react";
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
import placeholderBg from "@/assets/placeholder-bg.jpg"
import placeholderBgLight from "@/assets/placeholder-bg-light.jpg"
import {useColorMode} from "@/setup/providers/ColorModeProvider.tsx";


export function BackgroundSettings() {
    const [color] = useState("#521ABA");
    const [image, setImage] = useState<string | null>(null);
    const theme = useColorMode();
    let plceholderBackground = theme.resolvedColorMode == 'light' ?
        placeholderBgLight : placeholderBg;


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

                        <div className="flex flex-col gap-3 p-3">
                            <div className="relative h-40 w-full overflow-hidden rounded-lg border bg-muted">
                                <img
                                    src={plceholderBackground}
                                    alt=""
                                    className="absolute inset-0 h-full w-full object-cover opacity-40 "
                                />

                                <div
                                    className="
                                        absolute inset-0
                                        flex items-center justify-center
                                        text-transparent
                                        hover:text-foreground
                                        bg-black/0 hover:bg-black/20
                                        cursor-pointer
                                        transition-colors duration-200"
                                >
                                    <ImageIcon className="size-6"/>
                                </div>

                                {image == null && (<div
                                    className="
                                        absolute inset-0
                                        flex items-center justify-center
                                        text-muted-foreground
                                        hover:text-foreground
                                        cursor-pointer
                                        transition-colors duration-200"
                                >
                                    <ImageIcon className="size-6"/>
                                </div>)}
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-semibold text-sm">{image ? image : "No image selected!"}</h4>
                                {image && (<p className="text-muted-foreground text-xs">1920 × 1080 · 1.2 MB · JPEG</p>
                                )}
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