import {useId} from 'react'
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList
} from '@/components/ui/combobox.tsx'
import {
    GlassWaterIcon, LayersIcon, ShapesIcon, SlidersHorizontalIcon
} from "lucide-react"
import {Theme} from "../../../src-tauri/bindings/Theme.ts";

const themes = [
    {value: "descshot", label: "Descshot", icon: <GlassWaterIcon/>},
    {value: "material", label: "Material", icon: <ShapesIcon/>},
    {value: "fluent", label: "Fluent", icon: <LayersIcon/>},
    {value: "user_defined", label: "Custom", icon: <SlidersHorizontalIcon/>},
] satisfies {
    value: Theme;
    label: string;
    icon: React.ReactNode;
}[];

interface ThemeComboboxProps {
    value: Theme;
    onChange: (theme: Theme) => void;
}

const ThemeCombobox = ({value, onChange}: ThemeComboboxProps) => {
    const id = useId()

    const selectedTheme = themes.find((item) => item.value === value);

    return (
        <div className='space-y-2 text-md'>
            <Combobox
                id={id}
                items={themes}
                value={value}
                onValueChange={(newValue) => {
                    if (themes.some((theme) => theme.value === newValue)) {
                        onChange(newValue as Theme);
                    }
                }}>
                <ComboboxInput
                    placeholder="Select a theme"
                    showTrigger
                    value={selectedTheme?.label ?? ""}
                /> <ComboboxContent>
                <ComboboxEmpty>Theme not found.</ComboboxEmpty>
                <ComboboxList>
                    {item => (
                        <ComboboxItem
                            key={item.value}
                            value={item.value}
                            className='*:[svg]:text-muted-foreground flex items-center gap-2 *:[svg]:size-4'
                        >
                            {item.icon}
                            {item.label}
                        </ComboboxItem>
                    )}
                </ComboboxList>
            </ComboboxContent>
            </Combobox>
        </div>
    )
}

export default ThemeCombobox
