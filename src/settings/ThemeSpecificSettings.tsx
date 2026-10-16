import {ComplexCheckbox} from "@/settings/components/ComplexCheckbox.tsx";
import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import {IconCombobox} from "@/settings/components/IconCombobox.tsx";
import {
    descshotButtonsVariantOptions,
    fluentButtonsVariantOptions,
    materialButtonsVariantOptions,
    materialVariantOptions
} from "@/settings/themeVariantOptions.tsx";
import {ThemeConfig} from "../../src-tauri/bindings/ThemeConfig.ts";
import {ReactNode} from "react";
import {invoke} from "@tauri-apps/api/core";

type ThemeOf<T extends ThemeConfig["type"]> = Extract<ThemeConfig, { type: T }>;

function Row({label, description, children}: {
    label: string;
    description: string;
    children: ReactNode;
}) {
    return (
        <div className="flex items-center justify-between gap-4">
            <ComplexLabel label={label} description={description}/>
            {children}
        </div>
    );
}

interface FieldsProps<T extends ThemeConfig["type"]> {
    theme: ThemeOf<T>;
    onChange: (next: ThemeOf<T>) => void;
    setWallpaperChanged?: (changed: boolean) => void;
}

function MaterialFields({theme, onChange, setWallpaperChanged}: FieldsProps<"material">) {
    return <>
        <Row label="Variant" description="Overall Material style.">
            <IconCombobox
                value={theme.variant}
                options={materialVariantOptions}
                onChange={(variant) => {
                    onChange({...theme, variant})
                    setWallpaperChanged!(true);
                }}
                placeholder="Select a variant"
            />
        </Row>
        <Row label="Buttons variant" description="Style of the action buttons.">
            <IconCombobox
                value={theme.buttonsVariant}
                options={materialButtonsVariantOptions}
                onChange={(buttonsVariant) => onChange({...theme, buttonsVariant})}
                placeholder="Select a buttons variant"
            />
        </Row>
    </>;
}

function FluentFields({theme, onChange}: FieldsProps<"fluent">) {
    return (
        <Row label="Buttons variant" description="Style of the action buttons.">
            <IconCombobox
                value={theme.buttonsVariant}
                options={fluentButtonsVariantOptions}
                onChange={(buttonsVariant) => {
                    onChange({...theme, buttonsVariant})
                }}
                placeholder="Select a buttons variant"
            />
        </Row>
    );
}

function DescshotFields({theme, onChange}: FieldsProps<"descshot">) {
    return (
        <Row label="Buttons variant" description="Style of the action buttons.">
            <IconCombobox
                value={theme.buttonsVariant}
                options={descshotButtonsVariantOptions}
                onChange={(buttonsVariant) => onChange({...theme, buttonsVariant})}
                placeholder="Select a buttons variant"
            />
        </Row>
    );
}

function UserDefinedFields({theme, onChange}: FieldsProps<"user_defined">) {
    return <>
        <ComplexCheckbox
            id="show-default-message" label="Show default message"
            description="Show the default message for user defined themes."
            checked={theme.showDefaultMessage ?? false}
            onCheckedChange={(checked) => onChange({...theme, showDefaultMessage: checked})}
        />
        <Row label="Buttons variant" description="Style of the action buttons.">
            <IconCombobox
                value={theme.buttonsVariant}
                options={descshotButtonsVariantOptions}
                onChange={(buttonsVariant) => onChange({...theme, buttonsVariant})}
                placeholder="Select a buttons variant"
            />
        </Row>
    </>;
}

interface ThemeSpecificSettingsProps {
    theme: ThemeConfig;
    onChange: (next: ThemeConfig) => void;
}

export function ThemeSpecificSettings({theme, onChange}: ThemeSpecificSettingsProps) {
    function setWallpaperChanged(changed: boolean) {
        invoke("set_wallpaper_changed", {changed});
    }

    return <>
        {theme.type === "material" &&
            <MaterialFields theme={theme} onChange={onChange} setWallpaperChanged={setWallpaperChanged}/>}
        {theme.type === "fluent" && <FluentFields theme={theme} onChange={onChange}/>}
        {theme.type === "descshot" && <DescshotFields theme={theme} onChange={onChange}/>}
        {theme.type === "user_defined" && <UserDefinedFields theme={theme} onChange={onChange}/>}
    </>;
}