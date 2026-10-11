import {useState} from "react";
import type {Theme} from "../../../src-tauri/bindings/Theme";

type ThemeInfo = {
    label: string;
    photo: string;
    description: string;
};

const themes: Partial<Record<Theme, ThemeInfo>> = {
    material: {
        label: "Material",
        photo: "/theme_previews/material.png",
        description: "Based on Google's Material Design.",
    },
    descshot: {
        label: "Descshot",
        photo: "/theme_previews/descshot.png",
        description: "Theme based on Descshot's design.",
    },
    fluent: {
        label: "Fluent",
        photo: "/theme_previews/fluent.png",
        description: "Minimal layout with simple styling.",
    },
    user_defined: {
        label: "User defined",
        photo: "/theme_previews/user_defined.png",
        description: "Custom theme, write CSS to edit elements.",
    },
};

type ChooseThemePanelProps = {
    value?: Theme;
    onChange?: (theme: Theme) => void;
};

export function ChooseThemePanel({value, onChange,}: ChooseThemePanelProps) {
    const [selected, setSelected] = useState<Theme>(value ?? "descshot");

    function selectTheme(theme: Theme) {
        setSelected(theme);
        onChange?.(theme);
    }

    return (
        <div className="max-h-[calc(100vh-9rem)] w-full overflow-y-auto px-20 py-10 fade-bottom">
            <div className="mx-auto flex min-h-full w-full max-w-5xl flex-col justify-center gap-8">
                <div className="flex flex-col gap-2">
                    <h2 className="text-left text-5xl font-semibold">
                        Choose your look
                    </h2>
                    <p className="text-2xl text-secondary-foreground">
                        Pick a theme
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2">
                    {(
                        Object.entries(themes) as [
                            Theme,
                            ThemeInfo
                        ][]
                    ).map(([theme, info]) => {
                        const isSelected = selected === theme;

                        return (
                            <button
                                key={theme}
                                type="button"
                                onClick={() => selectTheme(theme)}
                                aria-pressed={isSelected}
                                className={`group bg-background/50 overflow-hidden rounded-xl border-2 text-left transition-all
                                    ${isSelected ? "border-primary ring-2 ring-primary/20" : "border-border hover:border-primary/50"}`}
                            >
                                <div className="aspect-16/11 overflow-hidden bg-muted">
                                    <img
                                        src={info.photo}
                                        alt={`${info.label} theme preview`}
                                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>

                                <div className="flex items-start justify-between gap-3 p-4">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-lg font-semibold">
                                            {info.label}
                                        </span>
                                        <span className="text-sm text-secondary-foreground">
                                            {info.description}
                                        </span>
                                    </div>

                                    <span
                                        className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border
                                         ${isSelected ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/40"}`}
                                    >
                                        {isSelected && (<span
                                            className="text-xs">✓</span>)}
                                    </span>
                                </div>
                            </button>
                        );
                    })}
                </div>
                <h2 className="text-center text-xl font-semibold bg-background/50 rounded-md py-10 border boder-primary">
                    For more themes Theme Store coming soon!
                </h2>
            </div>
        </div>
    );
}