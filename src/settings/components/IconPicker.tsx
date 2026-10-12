import {useMemo, useState} from "react";
import {ChevronsUpDownIcon} from "lucide-react";
import {Button} from "@/components/ui/button";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import {Input} from "@/components/ui/input";
import {SymbolIcon} from "@/screenshot/themes/shared/components/icon/SymbolIcon.tsx";
import {useMaterialIconNames} from "@/screenshot/themes/shared/components/icon/IconCatalog.ts";

const MAX_RESULTS = 60;
const ICON_STYLE = {fontSize: 20};
const TRIGGER_ICON_STYLE = {fontSize: 16};

function iconLabel(name: string) {
    return name.replace(/_/g, " ");
}

interface IconPickerProps {
    value: string;
    onChange: (name: string) => void;
}

export function IconPicker({value, onChange}: IconPickerProps) {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const {names, failed} = useMaterialIconNames(open);

    const filteredIcons = useMemo(() => {
        if (!names) return [];

        const query = search.toLowerCase().trim().replace(/\s+/g, " ");
        const matches = query ? names.filter((name) => iconLabel(name).includes(query)) : names;

        return matches.slice(0, MAX_RESULTS);
    }, [names, search]);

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
            <PopoverTrigger
                render={
                    <Button
                        type="button"
                        variant="outline"
                        role="combobox"
                        aria-expanded={open}
                        className="w-40 justify-between"
                    />
                }
            >
                <span className="flex items-center gap-2 truncate">
                    {value && (
                        <SymbolIcon name={value} set="material" className="shrink-0" style={TRIGGER_ICON_STYLE}/>
                    )}

                    {value ? iconLabel(value) : "Choose icon"}
                </span>

                <ChevronsUpDownIcon className="size-4 shrink-0 opacity-50"/>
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
                    {failed ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">
                            Could not load icons. Check your connection.
                        </div>
                    ) : !names ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">
                            Loading icons...
                        </div>
                    ) : filteredIcons.length === 0 ? (
                        <div className="p-4 text-center text-sm text-muted-foreground">
                            No icons found.
                        </div>
                    ) : (
                        <div className="grid grid-cols-6 gap-1">
                            {filteredIcons.map((name) => (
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
                                    <SymbolIcon name={name} set="material" style={ICON_STYLE}/>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </PopoverContent>
        </Popover>
    );
}
