import {useId} from "react";
import {
    Combobox,
    ComboboxContent,
    ComboboxEmpty,
    ComboboxInput,
    ComboboxItem,
    ComboboxList,
} from "@/components/ui/combobox.tsx";

export interface IconComboboxOption<T extends string> {
    value: T;
    label: string;
    icon: React.ReactNode;
}

interface IconComboboxProps<T extends string> {
    value: T;
    options: IconComboboxOption<T>[];
    onChange: (value: T) => void;
    placeholder?: string;
    emptyText?: string;
}

export function IconCombobox<T extends string>({
                                                   value,
                                                   options,
                                                   onChange,
                                                   placeholder = "Select an option",
                                                   emptyText = "Nothing found.",
                                               }: IconComboboxProps<T>) {
    const id = useId();
    const selected = options.find((item) => item.value === value);

    return (
        <div className="space-y-2 text-md">
            <Combobox
                id={id}
                items={options}
                value={value}
                onValueChange={(newValue) => {
                    if (options.some((option) => option.value === newValue)) {
                        onChange(newValue as T);
                    }
                }}
            >
                <ComboboxInput
                    placeholder={placeholder}
                    showTrigger
                    value={selected?.label ?? ""}
                />

                <ComboboxContent>
                    <ComboboxEmpty>{emptyText}</ComboboxEmpty>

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