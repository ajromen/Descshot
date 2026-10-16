import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Switch} from "@/components/ui/motion-switch";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {ComplexLabel} from "@/settings/components/ComplexLabel.tsx";
import {IconPicker} from "@/settings/components/IconPicker.tsx";
import {IconCombobox} from "@/settings/components/IconCombobox.tsx";

import type {ButtonConfig} from "@/../src-tauri/bindings/ButtonConfig";
import type {Action} from "@/../src-tauri/bindings/Action";
import type {SearchEngine} from "../../../src-tauri/bindings/SearchEngine.ts";

import {
    ScanText,
    Globe,
    Image,
     ScanSearch, SearchCode, Images, Camera, Palette,
} from "lucide-react";

type ActionType = Action["type"];

const ACTION_TYPE_OPTIONS: { value: ActionType; label: string }[] = [
    {value: "copy", label: "Copy to clipboard"},
    {value: "ocr", label: "OCR"},
    {value: "save", label: "Save"},
    {value: "save_as", label: "Save as..."},
    {value: "web_search", label: "Web search"},
    {value: "custom_command", label: "Custom command"},
];

const SEARCH_ENGINE_OPTIONS = [
    {value: "google_lens", label: "Google Lens", icon: <ScanSearch />},
    {value: "bing_images", label: "Bing Images", icon: <Image />},
    {value: "yandex_images", label: "Yandex Images", icon: <Globe />},
    {value: "lenso_a_i", label: "Lenso AI", icon: <ScanText />},
    {value: "baidu_image_search", label: "Baidu Image Search", icon: <SearchCode />},
    {value: "getty_images", label: "Getty Images", icon: <Images />},
    {value: "i_stock", label: "iStock", icon: <Camera />},
    {value: "adobe_stock", label: "Adobe Stock", icon: <Palette />},
] satisfies {
    value: SearchEngine;
    label: string;
    icon: React.ReactNode;
}[];

function defaultActionFor(type: ActionType): Action {
    switch (type) {
        case "web_search":
            return {
                type: "web_search",
                search_engine: SEARCH_ENGINE_OPTIONS[0].value,
            };
        case "custom_command":
            return {type: "custom_command", command: ""};
        default:
            return {type};
    }
}

interface ButtonSettingsProps {
    config: ButtonConfig;
    onChange: (config: ButtonConfig) => void;
}

export function ButtonSettings({config, onChange}: ButtonSettingsProps) {
    const patch = (fields: Partial<ButtonConfig>) =>
        onChange({...config, ...fields});

    return (
        <div className="flex flex-col gap-4 p-3">
            <div className="flex flex-col gap-1.5">
                <Label htmlFor={`${config.id}-title`}>Title</Label>
                <Input
                    id={`${config.id}-title`}
                    value={config.title}
                    onChange={(e) => patch({title: e.target.value})}
                />
            </div>

            <div className="flex items-center justify-between gap-4">
                <ComplexLabel
                    label="Icon"
                    description="Icon shown on the button."
                />
                <IconPicker
                    value={config.icon}
                    onChange={(icon) => patch({icon})}
                />
            </div>

            <div className="flex items-center justify-between gap-4">
                <ComplexLabel
                    label="Action"
                    description="What happens when this button is pressed."
                />
                <Select
                    value={config.action.type}
                    onValueChange={(value) =>
                        patch({action: defaultActionFor(value as ActionType)})
                    }
                >
                    <SelectTrigger className="w-44">
                        <SelectValue/>
                    </SelectTrigger>
                    <SelectContent>
                        {ACTION_TYPE_OPTIONS.map(({value, label}) => (
                            <SelectItem key={value} value={value}>
                                {label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <ActionFields
                action={config.action}
                onChange={(action) => patch({action})}
            />

            <div className="flex items-center justify-between gap-4">
                <ComplexLabel
                    label="Close on completion"
                    description="Close the overlay once the action finishes."
                />
                <Switch
                    id={`${config.id}-close`}
                    size="md"
                    checked={config.close_on_action_completed}
                    onCheckedChange={(checked: boolean) =>
                        patch({close_on_action_completed: checked})
                    }
                    aria-label="Close on completion"
                />
            </div>

            <div className="flex flex-col gap-1.5">
                <Label htmlFor={`${config.id}-success`}>
                    Success message
                </Label>
                <Input
                    id={`${config.id}-success`}
                    value={config.success_message}
                    onChange={(e) =>
                        patch({success_message: e.target.value})
                    }
                />
            </div>

            <div className="flex flex-col gap-1.5">
                <Label htmlFor={`${config.id}-fail`}>Fail message</Label>
                <Input
                    id={`${config.id}-fail`}
                    value={config.fail_message}
                    onChange={(e) =>
                        patch({fail_message: e.target.value})
                    }
                />
            </div>
        </div>
    );
}

function ActionFields({
                          action,
                          onChange,
                      }: {
    action: Action;
    onChange: (action: Action) => void;
}) {
    switch (action.type) {
        case "web_search":
            return (
                <div className="flex items-center justify-between gap-4">
                    <ComplexLabel
                        label="Search engine"
                        description="Engine used for the web search."
                    />
                    <div className="w-48">
                        <IconCombobox<SearchEngine>
                            value={action.search_engine}
                            options={SEARCH_ENGINE_OPTIONS}
                            onChange={(search_engine) =>
                                onChange({
                                    type: "web_search",
                                    search_engine,
                                })
                            }
                            placeholder="Search engines..."
                            emptyText="No search engine found."
                        />
                    </div>
                </div>
            );

        case "custom_command":
            return (
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="custom-command">Command</Label>
                    <Input
                        id="custom-command"
                        placeholder="e.g. notify-send 'Screenshot saved'"
                        value={action.command}
                        onChange={(e) =>
                            onChange({
                                type: "custom_command",
                                command: e.target.value,
                            })
                        }
                    />
                </div>
            );

        case "copy":
        case "ocr":
        case "save":
        case "save_as":
            return null;

        default:
            return null;
    }
}