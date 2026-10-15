import {useId} from "react";
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox.tsx";
import {
    ArrowDownIcon,
    ArrowLeftIcon,
    ArrowRightIcon,
    ArrowUpIcon,
    CircleDotIcon,
} from "lucide-react";
import {SizeIndicatorPosition} from "../../../src-tauri/bindings/SizeIndicatorPosition.ts";

const positions = [
    {value: "top", label: "Top", icon: <ArrowUpIcon/>},
    {value: "bottom", label: "Bottom", icon: <ArrowDownIcon/>},
    {value: "left", label: "Left", icon: <ArrowLeftIcon/>},
    {value: "right", label: "Right", icon: <ArrowRightIcon/>},
    {value: "center", label: "Center", icon: <CircleDotIcon/>},
] satisfies {
    value: SizeIndicatorPosition;
    label: string;
    icon: React.ReactNode;
}[];

interface PositionComboboxProps {
    value: SizeIndicatorPosition;
    onChange: (position: SizeIndicatorPosition) => void;
}

export function PositionCombobox({
                                     value,
                                     onChange,
                                 }: PositionComboboxProps) {
    const id = useId();
    const selectedPosition = positions.find(
        (item) => item.value === value,
    );

    return (
        <div className="space-y-2 text-md">
            <Combobox
                id={id}
                items={positions}
                value={value}
                onValueChange={(newValue) => {
                    if (
                        positions.some(
                            (position) => position.value === newValue,
                        )
                    ) {
                        onChange(newValue as SizeIndicatorPosition);
                    }
                }}
            >
                <ComboboxInput
                    placeholder="Select a position"
                    showTrigger
                    value={selectedPosition?.label ?? ""}
                />

                <ComboboxContent>
                    <ComboboxEmpty>Position not found.</ComboboxEmpty>

                    <ComboboxList>
                        {(item) => (
                            <ComboboxItem
                                key={item.value}
                                value={item.value}
                                className="flex items-center gap-2 *:[svg]:size-4 *:[svg]:text-muted-foreground"
                            >
                                {item.icon}
                                {item.label}
                            </ComboboxItem>
                        )}
                    </ComboboxList>
                </ComboboxContent>
            </Combobox>
        </div>
    );
}
