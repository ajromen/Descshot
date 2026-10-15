import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import {Slider} from "@/components/ui/slider.tsx";

interface ComplexSliderProps {
    label: string;
    description?: string;
    value: number;
    onValueChange: (value: number) => void;
    min?: number;
    max: number;
    step?: number;
    ariaLabel?: string;
}

export function ComplexSlider({
                                  label,
                                  description,
                                  value,
                                  onValueChange,
                                  min = 0,
                                  max,
                                  step = 1,
                                  ariaLabel = label,
                              }: ComplexSliderProps) {
    return (
        <div className="flex flex-col items-start justify-between gap-4">
            <div className="w-full">
                <div className="flex w-full items-center justify-between">
                    <ComplexLabel label={label}/>
                    <span>{value}</span>
                </div>

                {description && (
                    <p className="text-sm text-muted-foreground">
                        {description}
                    </p>
                )}
            </div>

            <Slider
                value={value}
                onValueChange={(val) => {
                    if (typeof val === "number") {
                        onValueChange(val);
                    }
                }}
                min={min}
                max={max}
                step={step}
                className="flex-1 cursor-pointer"
                aria-label={ariaLabel}
            />
        </div>
    );
}
