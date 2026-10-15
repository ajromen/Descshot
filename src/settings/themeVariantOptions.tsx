import {
    Ban,
    Circle, CircleDot, Contrast, Droplets, Eclipse, Flower2,
    GhostIcon,
    LayersIcon, LinkIcon, Mountain, Palette,
    Rainbow, Salad, Smile,
    SquareIcon,
    TypeIcon,
} from "lucide-react";
import {IconComboboxOption} from "@/settings/components/IconCombobox.tsx";
import {MaterialVariant} from "../../src-tauri/bindings/MaterialVariant.ts";
import {MaterialButtonsVariant} from "../../src-tauri/bindings/MaterialButtonsVariant.ts";
import {FluentButtonsVariant} from "../../src-tauri/bindings/FluentButtonsVariant.ts";
import {DescshotButtonsVariant} from "../../src-tauri/bindings/DescshotButtonsVariant.ts";
import {ReactNode} from "react";


type Meta = { label: string; icon: ReactNode };

function optionsFromRecord<T extends string>(
    record: Record<T, Meta>,
): IconComboboxOption<T>[] {
    return (Object.keys(record) as T[]).map((value) => ({value, ...record[value]}));
}

export const materialVariantOptions = optionsFromRecord<MaterialVariant>({
    monochrome: {label: "Monochrome", icon: <Eclipse/>,},
    neutral: {label: "Neutral", icon: <Contrast/>,},
    tonal_spot: {label: "Tonal Spot", icon: <CircleDot className="fill-current"/>,},
    vibrant: {label: "Vibrant", icon: <Droplets className="fill-current"/>,},
    expressive: {label: "Expressive", icon: <Flower2/>,},
    fidelity: {label: "Fidelity", icon: <Palette/>,},
    content: {label: "Content", icon: <Smile/>,},
    rainbow: {label: "Rainbow", icon: <Rainbow/>,},
    fruit_salad: {label: "Fruit Salad", icon: <Salad/>,},
});

export const materialButtonsVariantOptions = optionsFromRecord<MaterialButtonsVariant>({
    filled: {label: "Filled", icon: <SquareIcon className="fill-current"/>},
    tonal: {label: "Tonal", icon: <LayersIcon/>},
    outlined: {label: "Outlined", icon: <SquareIcon/>},
    text: {label: "Text", icon: <TypeIcon/>},
    elevated: {label: "Elevated", icon: <Mountain/>},
});

export const fluentButtonsVariantOptions = optionsFromRecord<FluentButtonsVariant>({
    standard: {label: "Standard", icon: <SquareIcon className="fill-current"/>},
    accent: {label: "Accent", icon: <Palette/>},
    outline: {label: "Outline", icon: <SquareIcon/>},
    text: {label: "Text", icon: <TypeIcon/>},
});


export const descshotButtonsVariantOptions = optionsFromRecord<DescshotButtonsVariant>({
    default: {label: "Default", icon: <Circle className="fill-current"/>,},
    accent: {label: "Accent", icon: <Palette/>,},
    destructive: {label: "Destructive", icon: <Ban/>,},
    outline: {label: "Outline", icon: <SquareIcon/>,},
    secondary: {label: "Secondary", icon: <CircleDot/>,},
    ghost: {label: "Ghost", icon: <GhostIcon/>,},
    link: {label: "Link", icon: <LinkIcon/>,},
});