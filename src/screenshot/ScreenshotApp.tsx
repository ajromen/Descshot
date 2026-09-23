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
import {useEffect} from "react";
import {useIconFontReady} from "@/screenshot/iconFont.ts";
import {useActionsStore} from "@/screenshot/stores/ActionsStore.ts";
import {useShallow} from "zustand/react/shallow";
import {useNudgeSelection} from "@/screenshot/useNudgeSelection.ts";

interface ScreenshotAppProps {
    onComplete: () => void;
}

export function ScreenshotApp({onComplete}: ScreenshotAppProps) {
    useNudgeSelection()
    const {x, y, width, height, showMenu} = useResizableBounds();
    const {waitingForAction, setWaitingForAction} = useActionsStore(
        useShallow(state => ({
            waitingForAction: state.waitingForAction,
            setWaitingForAction: state.setWaitingForAction,
        }))
    );
    const fontReady = useIconFontReady();


    async function runAction(action: Action, button: ButtonConfig) {
        setWaitingForAction(true);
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

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (!e.altKey || !/^[1-9]$/.test(e.key)) {
                return;
            }

            const index = Number(e.key) - 1;
            const button = settings?.buttons[index];

            if (!button) {
                return;
            }

            e.preventDefault();
            void runAction(button.action, button);
        };

        window.addEventListener("keydown", onKeyDown);

        return () => {
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [x, y, width, height]);


    return (<>
        <SelectionCreator>
            <OverlayBackground borderRadius={UI.borderRadius}/>

            <UI.Guides showGuides={UI.showGuides}/>

            <OcrResultsOverlay color={UI.highlightColor}/>

            <ResizableSelection Handle={UI.Handle} borderRadius={UI.borderRadius}
                                handleSettings={UI.handleSettings}>
                <UI.InnerContainer
                    borderRadius={UI.borderRadius}
                    handleType={UI.handleSettings.handleType}
                />
            </ResizableSelection>
            {showMenu && fontReady && (
                <UI.ButtonsContainer menuVertical={UI.menuVertical} buttonsVariant={UI.buttonsVariant}>
                    {settings?.buttons.slice().reverse().map((bc, i, arr) => (
                        <UI.Button key={bc.id} buttonConfig={bc} position={arr.length - i - 1} isLast={i === 0}
                                   onAction={runAction} buttonsVariant={UI.buttonsVariant}
                                   menuVertical={UI.menuVertical}/>
                    ))}
                </UI.ButtonsContainer>
            )}

        </SelectionCreator>
        <UI.Magnifier imageSrc={settings!.screenshot_tmp_location}/>
        <UI.Toast/>
        <UI.WaitIndicator waiting={waitingForAction}/>
    </>)

}
