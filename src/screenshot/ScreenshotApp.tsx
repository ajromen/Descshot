import {OverlayBackground} from "@/screenshot/components/OverlayBackground.tsx";
import {ResizableSelection} from "@/screenshot/components/ResizableSelection.tsx";
import {UI} from "@/App.tsx";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {SelectionCreator} from "@/screenshot/components/SelectionCreator.tsx";
import {settings} from "@/screenshot/settings.ts";
import {executeAction} from "@/screenshot/actions";
import {Action} from "../../src-tauri/bindings/Action.ts";
import {OcrResultsOverlay} from "@/screenshot/components/OcrResultsOverlay/OcrResultsOverlay.tsx";
import {ButtonConfig} from "../../src-tauri/bindings/ButtonConfig.ts";

interface ScreenshotAppProps {
    onComplete: () => void;
}

// @ts-ignore
export function ScreenshotApp({onComplete}: ScreenshotAppProps) {
    const {x, y, width, height, showMenu} = useResizableBounds();

    async function runAction(action: Action, button: ButtonConfig) {

        const actionPromise = executeAction(action, {
            id: button.id,
            imagePath: settings?.screenshot_tmp_location ?? "",
            x,
            y,
            width,
            height,
        });
        if (button.close_on_action_completed) {
            await actionPromise;
            onComplete();
        } else {
            void actionPromise;
        }
    }


    return (<>
        <SelectionCreator>
            <OverlayBackground borderRadius={UI.borderRadius}/>

            <OcrResultsOverlay/>

            <UI.Guides showGuides={UI.showGuides}/>

            <ResizableSelection Handle={UI.Handle} borderRadius={UI.borderRadius}
                                handleSettings={UI.handleSettings}>
                <UI.InnerContainer
                    borderRadius={UI.borderRadius}
                    handleType={UI.handleSettings.handleType}
                />
            </ResizableSelection>
            {showMenu && (
                <UI.ButtonsContainer menuVertical={UI.menuVertical}>
                    {settings?.buttons.slice().reverse().map((bc, i, arr) => (
                        <UI.Button key={bc.id} buttonConfig={bc} position={i} isLast={i === arr.length - 1}
                                   onAction={runAction} buttonsVariant={UI.buttonsVariant}
                                   menuVertical={UI.menuVertical}/>
                    ))}
                </UI.ButtonsContainer>
            )}

        </SelectionCreator>
        <UI.Toast/>
    </>)

}
