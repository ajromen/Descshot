import {useColorMode} from "@/setup/providers/ColorModeProvider.tsx";
import {cn} from "@/lib/utils";
import {motion} from "motion/react";
import {Check, Monitor, Moon, Sun} from "lucide-react";

type Mode = "light" | "dark" | "system";

const OPTIONS: {
    value: Mode;
    label: string;
    icon: typeof Sun;
    swatch: [string, string];
}[] = [
    {value: "light", label: "Light", icon: Sun, swatch: ["#f4f4f5", "#18181b"]},
    {value: "dark", label: "Dark", icon: Moon, swatch: ["#18181b", "#f4f4f5"]},
    {value: "system", label: "System", icon: Monitor, swatch: ["#f4f4f5", "#18181b"]},
];

export function ChooseModePanel() {
    const {colorMode, setColorMode} = useColorMode();

    return (
        <div className="flex h-full items-center px-20">
            <div className="flex w-full max-w-3xl flex-col gap-8">
                <div className="flex flex-col gap-2">
                    <h2 className="text-5xl font-semibold text-left">Choose your look</h2>
                    <p className="text-2xl text-secondary-foreground">
                        Pick a theme, or follow your system's setting
                    </p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    {OPTIONS.map((option) => {
                        const isSelected = colorMode === option.value;
                        const Icon = option.icon;

                        return (
                            <motion.button
                                key={option.value}
                                type="button"
                                onClick={() => setColorMode(option.value)}
                                whileTap={{scale: 0.96}}
                                className={cn(
                                    "group relative flex flex-col items-center gap-4 overflow-hidden rounded-2xl border-2 p-6 text-left transition-colors",
                                    isSelected
                                        ? "border-primary bg-primary/5"
                                        : "border-border bg-card hover:border-muted-foreground/40"
                                )}
                            >
                                {isSelected && (
                                    <motion.div
                                        layoutId="theme-mode-selected"
                                        className="absolute inset-0 rounded-2xl ring-2 ring-primary"
                                        transition={{type: "spring", duration: 0.5, bounce: 0.2}}
                                    />
                                )}

                                <div
                                    className={cn(
                                        "absolute top-3 right-3 z-10 flex h-6 w-6 items-center justify-center rounded-full transition-all",
                                        isSelected
                                            ? "scale-100 bg-primary opacity-100"
                                            : "scale-50 bg-primary opacity-0"
                                    )}
                                >
                                    <Check className="h-4 w-4 text-primary-foreground" strokeWidth={3}/>
                                </div>

                                <div
                                    className="relative flex h-20 w-full items-center justify-center overflow-hidden rounded-lg border border-border/50"
                                    style={{backgroundColor: option.swatch[0]}}
                                >
                                    {option.value === "system" ? (
                                        <div className="absolute inset-0 flex">
                                            <div className="w-1/2" style={{backgroundColor: "#f4f4f5"}}/>
                                            <div className="w-1/2" style={{backgroundColor: "#18181b"}}/>
                                        </div>
                                    ) : null}
                                    <div
                                        className={cn(
                                            "relative z-10 flex h-9 w-9 items-center justify-center rounded-full shadow-sm",
                                            isSelected ? "bg-primary" : "bg-background"
                                        )}
                                    >
                                        <Icon
                                            className={cn(
                                                "h-5 w-5",
                                                isSelected ? "text-primary-foreground" : "text-foreground"
                                            )}
                                            strokeWidth={2}
                                        />
                                    </div>
                                </div>

                                <span
                                    className={cn(
                                        "font-medium text-sm transition-colors",
                                        isSelected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                                    )}
                                >
                                    {option.label}
                                </span>
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}