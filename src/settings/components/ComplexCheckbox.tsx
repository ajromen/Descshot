import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import {Switch} from "@/components/ui/motion-switch.tsx";

interface ComplexCheckboxProps {
    id: string;
    label: string;
    description?: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
}

export function ComplexCheckbox({
                                    id,
                                    label,
                                    description,
                                    checked,
                                    onCheckedChange,
                                }: ComplexCheckboxProps) {
    return (
        <div className="flex items-center justify-between gap-4">
            <ComplexLabel
                label={label}
                description={description}
            />

            <Switch
                id={id}
                size="md"
                aria-label={label}
                checked={checked}
                onCheckedChange={onCheckedChange}
            />
        </div>
    );
}
