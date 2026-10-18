import {useEffect, useRef, useState} from "react";
import Color from "color";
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
import {invoke} from "@tauri-apps/api/core";
import placeholderBg from "@/assets/dev/placeholder-bg.jpg";
import placeholderBgLight from "@/assets/dev/placeholder-bg-light.jpg";
import {useColorMode} from "@/setup/providers/ColorModeProvider.tsx";
import type {Config} from "../../../src-tauri/bindings/Config.ts";
import {loadImageBlobUrl, useAssetUrl} from "@/settings/useAssetUrl.tsx";

type ImageInfo = {
    path: string;
    name: string;
    width: number;
    height: number;
    type: string;
};

type Tab = "image" | "color";

const COLOR_COMMIT_DELAY_MS = 250;

interface BackgroundSettingsProps {
    wallpaperPath: string;
    accentColor: string;
    onChange: (config: Config) => void;
}

function imageInfoFromPath(path: string): ImageInfo {
    const filename = path.split(/[\\/]/).pop() ?? "Unknown";

    return {
        path,
        name: filename.replace(/\.[^/.]+$/, ""),
        width: 0,
        height: 0,
        type: filename.split(".").pop()?.toUpperCase() ?? "UNKNOWN",
    };
}

async function loadImageInfo(path: string): Promise<ImageInfo | null> {
    const objectUrl = await loadImageBlobUrl(path).catch(() => null);

    if (!objectUrl) {
        return null;
    }

    return new Promise<ImageInfo | null>((resolve) => {
        const img = new Image();

        img.onload = () => resolve({
            ...imageInfoFromPath(path),
            width: img.naturalWidth,
            height: img.naturalHeight,
        });
        img.onerror = () => resolve(null);
        img.src = objectUrl;
    }).finally(() => URL.revokeObjectURL(objectUrl));
}

export function BackgroundSettings({wallpaperPath, accentColor, onChange}: BackgroundSettingsProps) {
    const [tab, setTab] = useState<Tab>(wallpaperPath ? "image" : "color");
    const [color, setColor] = useState(() => Color(accentColor).hex());
    const [image, setImage] = useState<ImageInfo | null>(() => wallpaperPath ? imageInfoFromPath(wallpaperPath) : null);
    const pickerTouched = useRef(false);
    const commitTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

    const theme = useColorMode();
    const imageUrl = useAssetUrl(image?.path);

    const placeholderBackground =
        theme.resolvedColorMode === "light"
            ? placeholderBgLight
            : placeholderBg;

    useEffect(() => {
        if (wallpaperPath) {
            void loadImageInfo(wallpaperPath).then((info) => info && setImage(info));
        }
    }, []);

    function commit(nextTab: Tab, nextImage: ImageInfo | null, nextColor: string) {
        clearTimeout(commitTimer.current);

        const wallpaper = nextTab === "image" && nextImage ? nextImage.path : "";
        const unchanged = wallpaper === wallpaperPath
            && (wallpaper !== "" || nextColor.toLowerCase() === accentColor.toLowerCase());

        if (unchanged) {
            return;
        }

        const request = wallpaper
            ? invoke<Config>("set_wallpaper", {path: wallpaper})
            : invoke<Config>("set_accent", {accent: nextColor});

        request.then(onChange).catch(console.error);
    }

    function commitColorLater(nextColor: string) {
        clearTimeout(commitTimer.current);
        commitTimer.current = setTimeout(() => commit("color", image, nextColor), COLOR_COMMIT_DELAY_MS);
    }

    function changeTab(value: string) {
        const next = value as Tab;

        setTab(next);
        commit(next, image, color);
    }

    function changeColor(value: Parameters<typeof Color.rgb>[0]) {
        if (!pickerTouched.current) {
            return;
        }

        const next = Color.rgb(value).alpha(1).hex();

        if (next === color) {
            return;
        }

        setColor(next);
        commitColorLater(next);
    }

    function clearImage() {
        setImage(null);
        commit("image", null, color);
    }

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

        const info = await loadImageInfo(selected);

        if (!info) {
            return;
        }

        setImage(info);
        commit("image", info, color);
    };

    return (
        <section className="flex flex-col gap-4">
            <Tabs value={tab} onValueChange={changeTab} className="flex h-full flex-col gap-3">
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

                                <img src={imageUrl ?? placeholderBackground} alt=""
                                     className="absolute inset-0 h-full w-full object-cover opacity-40"/>
                                <div
                                    className="absolute inset-0 flex items-center justify-center bg-black/0 text-muted-foreground transition-colors duration-200 hover:text-foreground">
                                    <ImageIcon className="size-6"/></div>
                                {imageUrl && <img src={imageUrl} alt=""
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
                                            {image.width > 0 && `${image.width} × ${image.height} · `}{image.type}
                                        </p>
                                    )}

                                    {!image && (
                                        <p className="text-xs text-muted-foreground">
                                            Click the placeholder to choose an image
                                        </p>
                                    )}
                                </div>
                                {image && (<button onClick={clearImage} className="text-muted-foreground hover:text-foreground cursor-pointer">
                                    <XIcon/>
                                </button>)}

                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="color" className="h-full overflow-auto">
                        <div className="w-full rounded-lg border p-3"
                             onPointerDownCapture={() => (pickerTouched.current = true)}
                             onKeyDownCapture={() => (pickerTouched.current = true)}>
                            <ColorPicker defaultValue={color} onChange={changeColor} className="h-auto">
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