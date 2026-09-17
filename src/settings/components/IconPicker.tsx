import {useMemo, useState} from "react";
import {icons, ChevronsUpDownIcon} from "lucide-react";
import {Button} from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {Input} from "@/components/ui/input";

const ALL_ICON_NAMES = Object.keys(icons) as (keyof typeof icons)[];

function iconLabel(name: string) {
    return name.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
}

interface IconPickerProps {
    value: string;
    onChange: (name: string) => void;
}

export function IconPicker({value, onChange}: IconPickerProps) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");

    const SelectedIcon = icons[value as keyof typeof icons];

    const filteredIcons = useMemo(() => {
        const query = search.toLowerCase().trim();

        if (!query) {
            return ALL_ICON_NAMES.slice(0, 100);
        }

        return ALL_ICON_NAMES
            .filter((name) => iconLabel(name).toLowerCase().includes(query))
            .slice(0, 100);
    }, [search]);

    return (
        <Popover
            open={open}
            onOpenChange={(value) => {
                setOpen(value);

                if (!value) {
                    setSearch("");
                }
            }}
        >
            <PopoverTrigger>
                <Button
                    type="button"
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-40 justify-between"
                >
                    <span className="flex items-center gap-2 truncate">
                        {SelectedIcon && (
                            <SelectedIcon className="size-4 shrink-0"/>
                        )}

                        {value ? iconLabel(value) : "Choose icon"}
                    </span>

                    <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50"/>
                </Button>
            </PopoverTrigger>

            <PopoverContent className="w-80 p-0" align="start">
                <div className="p-2">
                    <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search icons..."
                    />
                </div>

                <div className="max-h-72 overflow-y-auto p-1">
                    {filteredIcons.length === 0 ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">
                            No icons found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-6 gap-1">
                            {filteredIcons.map((name) => {
                                const Icon = icons[name];

                                return (
                                    <button
                                        key={name}
                                        type="button"
                                        title={iconLabel(name)}
                                        className="flex aspect-square items-center justify-center rounded-md p-2 hover:bg-accent"
                                        onClick={() => {
                                            onChange(name);
                                            setOpen(false);
                                        }}
                                    >
                                        <Icon className="size-4"/>
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </PopoverContent>
        </Popover>
    );
}
