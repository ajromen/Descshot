import {
    LeafIcon, RocketIcon, ScaleIcon,
} from "lucide-react";
import {
    ToggleGroup,
    ToggleGroupItem,
} from "@/components/ui/motion-toggle-group";

const models = [
    {
        value: "tiny" as const,
        label: "Tiny",
        icon: LeafIcon,
    },
    {
        value: "small" as const,
        label: "Small",
        icon: ScaleIcon,
    },
    {
        value: "medium" as const,
        label: "Medium",
        icon: RocketIcon,
    },
];

interface ModelToggleGroupProps {
    onChange: (mode: "tiny" | "small" | "medium") => void;
    value: "tiny" | "small" | "medium";
}

const ModelToggleGroup = ({onChange, value}: ModelToggleGroupProps) => {

    return (
        <ToggleGroup
            type="single"
            value={[value]}
            onValueChange={(newValue) => {
                const selected = newValue[0];

                if (selected === "tiny" || selected === "small" || selected === "medium") {
                    onChange(selected);
                }
            }}
            className="w-fit overflow-hidden rounded-full bg-primary/10 p-0.5"
            spacing={0}
        >
            {models.map(({value, label, icon: Icon}) => (
                <ToggleGroupItem
                    key={value}
                    value={value}
                    aria-label={label}
                    className="
                        group/model
                        h-7
                        min-w-8
                        overflow-hidden
                        rounded-full
                        px-1.5
                        transition-[width,padding]
                        duration-100
                        ease-out
                        hover:px-2
                        data-[state=on]:bg-background
                    "
                >
                    <div className="flex px-1 ">
                        <Icon className="size-4 shrink-0 text-primary"/>
                        <span
                            className="
                            max-w-0
                            ml-0
                            group-hover/model:ml-1.5
                            overflow-hidden
                            whitespace-nowrap
                            text-xs
                            font-medium
                            opacity-0
                            transition-[max-width,opacity]
                            duration-800
                            ease-out
                            group-hover/model:max-w-16
                            group-hover/model:opacity-100
                        ">
                        {label}
                    </span>
                    </div>

                </ToggleGroupItem>
            ))}
        </ToggleGroup>
    );
};

export default ModelToggleGroup;
