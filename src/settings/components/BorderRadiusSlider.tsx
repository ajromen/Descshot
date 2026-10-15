import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import {CircleIcon, SquareIcon} from "lucide-react";
import {Slider} from "@/components/ui/slider.tsx";

interface BorderRadiusSliderProps {
    value: number;
    onChange: (value: number) => void;
}

export function BorderRadiusSlider({value, onChange}: BorderRadiusSliderProps) {
    return (
        <div className="flex flex-col items-start justify-between gap-4">
            <div className="w-full ">
                <div className="flex items-center justify-between w-full">
                    <ComplexLabel
                        label={"Border radius"}
                    />
                    {value}
                </div>
                <p className="text-sm  text-muted-foreground">Selection and handle radius.</p>
            </div>
            <div className='flex w-full items-center gap-4'>
                <SquareIcon className='text-muted-foreground size-5 shrink-0'/>
                <Slider
                    value={value}
                    onValueChange={(val) => {
                        if (typeof val !== "number") return;
                        onChange(val);
                    }}
                    max={100}
                    step={1}
                    className='flex-1 cursor-pointer'
                    aria-label='Adjust corner radius'
                    // showValue={true}
                />
                <CircleIcon className='text-muted-foreground size-5 shrink-0'/>
            </div>
        </div>
    )

}