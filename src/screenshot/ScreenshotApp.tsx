import {OverlayBackground} from "@/screenshot/components/OverlayBackground.tsx";
import {ResizableSelection} from "@/screenshot/components/ResizableSelection.tsx";
import {UI} from "@/App.tsx";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {SelectionCreator} from "@/screenshot/components/SelectionCreator.tsx";
import {settings} from "@/screenshot/settings.ts";
import {executeAction} from "@/screenshot/actions";
import {Action} from "../../src-tauri/bindings/Action.ts";
import {OcrResultsOverlay} from "@/screenshot/components/OcrResultsOverlay/OcrResultsOverlay.tsx";

interface ScreenshotAppProps {
    onComplete: () => void;
}

// @ts-ignore
export function ScreenshotApp({onComplete}: ScreenshotAppProps) {
    const {x, y, width, height, showMenu} = useResizableBounds();

    async function runAction(action: Action, id: string) {

        void executeAction(action, {
            id,
            imagePath: settings?.screenshot_tmp_location ?? "",
            x,
            y,
            width,
            height,
        });
        // onComplete() //  restarts overlay window
    }


    return (<>
        <SelectionCreator>
            <OverlayBackground borderRadius={UI.borderRadius}/>

            <OcrResultsOverlay/>

            <ResizableSelection Handle={UI.Handle} borderRadius={UI.borderRadius} handleSettings={UI.handleSettings}>
                <UI.InnerContainer
                    borderRadius={UI.borderRadius}
                    showGuides={UI.showGuides}
                    handleType={UI.handleSettings.handleType}
                />
            </ResizableSelection>
            {showMenu && (
                <UI.ButtonsContainer menuVertical={UI.menuVertical}>
                    {settings?.buttons.slice().reverse().map((bc, i, arr) => (
                        <UI.Button key={bc.title} id={bc.id} position={i} icon={bc.icon} isLast={i === arr.length - 1}
                                   title={bc.title} onAction={runAction} action={bc.action}
                                   menuVertical={UI.menuVertical}/>
                    ))}
                </UI.ButtonsContainer>
            )}

        </SelectionCreator>
        <UI.Toast/>
    </>)

}