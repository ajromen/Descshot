import { FolderOpenIcon, XIcon } from "lucide-react";
import { open } from "@tauri-apps/plugin-dialog";

interface ScreenshotSavePathSettingsProps {
    value: string;
    onChange: (path: string) => void;
}

export function ScreenshotSavePathSettings({
                                               value,
                                               onChange,
                                           }: ScreenshotSavePathSettingsProps) {
    const selectDirectory = async () => {
        try {
            const selected = await open({
                directory: true,
                multiple: false,
                title: "Choose screenshot save directory",
                defaultPath: value || undefined,
            });

            if (typeof selected === "string") {
                onChange(selected);
            }
        } catch (error) {
            console.error("Failed to select screenshot directory:", error);
        }
    };

    return (
        <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-1">
                <h3 className="text-sm font-medium">
                    Screenshot save location
                </h3>

                <p
                    className="truncate text-sm text-muted-foreground"
                    title={value}
                >
                    {value || "No directory selected"}
                </p>
            </div>

            <div className="flex shrink-0 items-center gap-1">
                <button
                    type="button"
                    onClick={selectDirectory}
                    aria-label="Choose screenshot save directory"
                    title="Choose directory"
                    className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                    <FolderOpenIcon className="size-4" />
                </button>

                {value && (
                    <button
                        type="button"
                        onClick={() => onChange("")}
                        aria-label="Clear screenshot save directory"
                        title="Clear directory"
                        className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                        <XIcon className="size-4" />
                    </button>
                )}
            </div>
        </div>
    );
}