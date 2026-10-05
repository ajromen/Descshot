import {useState} from "react";
import {ImageIcon, PaletteIcon, XIcon} from "lucide-react";
import {open} from "@tauri-apps/plugin-dialog";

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
import {convertFileSrc} from "@tauri-apps/api/core";
import placeholderBg from "@/assets/dev/placeholder-bg.jpg";
import placeholderBgLight from "@/assets/dev/placeholder-bg-light.jpg";
import {useColorMode} from "@/setup/providers/ColorModeProvider.tsx";

type ImageInfo = {
    path: string;
    name: string;
    width: number;
    height: number;
    type: string;
};

export function BackgroundSettings() {
    const [color] = useState("#521ABA");
    const [image, setImage] = useState<ImageInfo | null>(null);

    const theme = useColorMode();

    const placeholderBackground =
        theme.resolvedColorMode === "light"
            ? placeholderBgLight
            : placeholderBg;

    const selectImage = async () => {
        const selected = await open({
            multiple: false,
            directory: false,
            filters: [
                {
                    name: "Images",
                    extensions: ["png", "jpg", "jpeg", "webp", "bmp"],
                },
            ],
        });

        if (!selected || typeof selected !== "string") {
            return;
        }

        const src = convertFileSrc(selected);

        const img = new Image();

        img.onload = () => {
            const filename = selected.split(/[\\/]/).pop() ?? "Unknown";
            const name = filename.replace(/\.[^/.]+$/, "");

            const extension =
                filename.split(".").pop()?.toUpperCase() ?? "UNKNOWN";

            setImage({
                path: selected,
                name,
                width: img.naturalWidth,
                height: img.naturalHeight,
                type: extension,
            });
        };

        img.src = src;
    };

    return (
        <section className="flex flex-col gap-4">
            <Tabs className="flex h-full flex-col gap-3">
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
                    className="h-full rounded-md border border-transparent bg-background shadow-sm dark:border-input dark:bg-input/30">

                    <TabsContent value="image">
                        <div className="flex flex-col gap-3 p-3">
                            <button
                                type="button"
                                onClick={selectImage}
                                className="relative cursor-pointer h-40 w-full overflow-hidden rounded-lg border bg-muted"
                            >

                                <img src={image ? convertFileSrc(image.path) : placeholderBackground} alt=""
                                     className="absolute inset-0 h-full w-full object-cover opacity-40"/>
                                <div
                                    className="absolute inset-0 flex items-center justify-center bg-black/0 text-muted-foreground transition-colors duration-200 hover:text-foreground">
                                    <ImageIcon className="size-6"/></div>
                                {image && <img src={image ? convertFileSrc(image.path) : placeholderBackground} alt=""
                                               className="absolute inset-0 h-full w-full object-cover "/>} {image &&
                                <div
                                    className="absolute inset-0 flex items-center justify-center bg-black/0 text-transparent transition-colors duration-200 hover:bg-background/20 hover:backdrop-blur-xs hover:text-foreground">
                                    <ImageIcon className="size-6"/></div>}


                            </button>

                            <div className="flex justify-between items-center px-0.5">
                                <div className="space-y-1 flex flex-col gap-1">
                                    <h4 className="text-sm font-semibold">
                                        {image?.name ?? "No image selected!"}
                                    </h4>

                                    {image && (
                                        <p className="text-xs text-muted-foreground">
                                            {image.width} × {image.height} · {image.type}
                                        </p>
                                    )}

                                    {!image && (
                                        <p className="text-xs text-muted-foreground">
                                            Click the placeholder to choose an image
                                        </p>
                                    )}
                                </div>
                                {image && (<button onClick={()=>setImage(null)} className="text-muted-foreground hover:text-foreground cursor-pointer">
                                    <XIcon/>
                                </button>)}

                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="color" className="h-full overflow-auto">
                        <div className="w-full rounded-lg border p-3">
                            <ColorPicker value={color} className="h-auto">
                                <ColorPickerSelection className="h-40"/>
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