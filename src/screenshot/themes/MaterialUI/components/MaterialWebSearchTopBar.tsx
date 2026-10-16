import {invoke} from "@tauri-apps/api/core";
import {Button} from "actify";
import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";
import {WebSearchTopBarProps} from "@/screenshot/themes/UIKit.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

export function MaterialWebSearchTopBar({onExit}: WebSearchTopBarProps) {
    const {webSearchTitle} = useResizableBounds();

    function goBack() {
        void invoke("web_overlay_go_back").catch(console.error);
    }

    function goForward() {
        void invoke("web_overlay_go_forward").catch(console.error);
    }

    async function openInNewWindow() {
        await invoke("web_overlay_to_normal_window").catch(console.error);
    }

    async function openInBrowser() {
        await invoke("web_overlay_open_in_browser");
    }

    return (
        <div className="p-1.5" style={{backgroundColor: "var(--md-sys-color-surface-container-lowest)",}}>
            <div className="w-full rounded-3xl p-1"
                 style={{backgroundColor: "var(--md-sys-color-surface-container-low)",}}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                        <Button variant="text" onPress={goBack} aria-label="Back">
                            <MaterialIcon name="chevron-left"/>
                        </Button>

                        <Button variant="text" onPress={goForward} aria-label="Forward">
                            <MaterialIcon name="chevron-right"/>
                        </Button>
                    </div>

                    <Button variant="text" onPress={openInBrowser} aria-label="Link">
                        <MaterialIcon name="open_in_new"/>
                        {webSearchTitle}
                    </Button>


                    <div className="flex items-center gap-0.5">
                        <Button variant="text" onPress={onExit} aria-label="Back to screenshot">
                            <MaterialIcon name="keyboard_arrow_up"/>
                        </Button>
                        <Button variant="text" onPress={openInNewWindow} aria-label="Open in new window">
                            <MaterialIcon name="open_in_browser"/>
                        </Button>

                    </div>
                </div>
            </div>
        </div>
    );
}
