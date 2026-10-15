import {useId} from "react";
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox.tsx";
import {BanIcon} from "lucide-react";
import {HandleType} from "../../../src-tauri/bindings/HandleType.ts";

function ShapeIcon({children}: { children: React.ReactNode }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={24}
            height={24}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {children}
        </svg>
    );
}

const handleTypes = [
    {
        value: "circle",
        label: "Circle",
        icon: <ShapeIcon><circle cx="12" cy="12" r="9"/></ShapeIcon>,
    },
    {
        value: "rounded",
        label: "Rounded",
        icon: <ShapeIcon><rect x="2" y="8" width="20" height="8" rx="4"/></ShapeIcon>,
    },
    {
        value: "pacman",
        label: "Pacman",
        icon: <ShapeIcon><path d="M12 12 L19.4 6.8 A9 9 0 1 0 19.4 17.2 Z"/></ShapeIcon>,
    },
    {
        value: "trapezoid",
        label: "Trapezoid",
        icon: <ShapeIcon><path d="M7 5h10l4 14H3z"/></ShapeIcon>,
    },
    {
        value: "sharp",
        label: "Sharp",
        icon: <ShapeIcon><path d="M12 2 L22 12 L12 22 L2 12 Z"/></ShapeIcon>,
    },
    {
        value: "square",
        label: "Square",
        icon: <ShapeIcon><rect x="3" y="3" width="18" height="18"/></ShapeIcon>,
    },
    {
        value: "rounded_square",
        label: "Rounded square",
        icon: <ShapeIcon><rect x="3" y="3" width="18" height="18" rx="5"/></ShapeIcon>,
    },
    {
        value: "none",
        label: "None",
        icon: <BanIcon/>,
    },
] satisfies {
    value: HandleType;
    label: string;
    icon: React.ReactNode;
}[];

interface HandleTypeComboboxProps {
    value: HandleType;
    onChange: (handleType: HandleType) => void;
}

export function HandleTypeCombobox({
                                       value,
                                       onChange,
                                   }: HandleTypeComboboxProps) {
    const id = useId();
    const selectedHandleType = handleTypes.find(
        (item) => item.value === value,
    );

    return (
        <div className="space-y-2 text-md">
            <Combobox
                id={id}
                items={handleTypes}
                value={value}
                onValueChange={(newValue) => {
                    if (
                        handleTypes.some(
                            (handleType) => handleType.value === newValue,
                        )
                    ) {
                        onChange(newValue as HandleType);
                    }
                }}
            >
                <ComboboxInput
                    placeholder="Select a handle type"
                    showTrigger
                    value={selectedHandleType?.label ?? ""}
                />

                <ComboboxContent>
                    <ComboboxEmpty>Handle type not found.</ComboboxEmpty>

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