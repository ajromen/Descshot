import {OverlayBackground} from "@/screenshot/components/OverlayBackground.tsx";
import {ResizableSelection} from "@/screenshot/components/ResizableSelection.tsx";
import {useTheme} from "@/screenshot/themes/ThemeProvider.tsx";
import {subscribeToast} from "@/screenshot/notificationStore.ts";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {SelectionCreator} from "@/screenshot/components/SelectionCreator.tsx";
import {settings} from "@/screenshot/settings.ts";
import {executeAction} from "@/screenshot/actions";
import {Action} from "../../src-tauri/bindings/Action.ts";
import {OcrResultsOverlay} from "@/screenshot/components/OcrResultsOverlay/OcrResultsOverlay.tsx";
import {ButtonConfig} from "../../src-tauri/bindings/ButtonConfig.ts";
import {useEffect, useState} from "react";
import {useActionsStore} from "@/screenshot/stores/ActionsStore.ts";
import {useShallow} from "zustand/react/shallow";
import {useNudgeSelection} from "@/screenshot/useNudgeSelection.ts";

interface ScreenshotAppProps {
    onComplete: () => void;
}

export function ScreenshotApp({onComplete}: ScreenshotAppProps) {
    const [showSecondScreen, setShowSecondScreen] = useState(false);
    const UI = useTheme();
    useNudgeSelection()
    const {x, y, width, height, showMenu} = useResizableBounds();

    const {waitingForAction, setWaitingForAction} = useActionsStore(
        useShallow(state => ({
            waitingForAction: state.waitingForAction,
            setWaitingForAction: state.setWaitingForAction,
        }))
    );

    useEffect(() => subscribeToast((toast) => {
        if (toast) setWaitingForAction(false);
    }), [setWaitingForAction]);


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


    return (
        <div className="absolute inset-0 overflow-hidden">
            {/* Screenshot screen */}
            <section
                className="absolute left-0 h-screen w-screen"
                style={{
                    top: showSecondScreen ? "-100%" : "0",
                    transition: "top 450ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
            >
                <SelectionCreator>
                    <OverlayBackground
                        borderRadius={UI.borderRadius}
                        showBlurred={UI.showBlurred}
                    />

                    <UI.Guides showGuides={UI.showGuides} />
                    <OcrResultsOverlay color={UI.highlightColor} />

                    <ResizableSelection
                        Handle={UI.Handle}
                        borderRadius={UI.borderRadius}
                        handleSettings={UI.handleSettings}
                    >
                        <UI.InnerContainer
                            borderRadius={UI.borderRadius}
                            handleType={UI.handleSettings.handleType}
                        />
                    </ResizableSelection>

                    {showMenu && (
                        <UI.ButtonsContainer menuVertical={UI.menuVertical}>
                            {settings?.buttons.slice().reverse().map((bc, i, arr) => (
                                <UI.Button
                                    key={bc.id}
                                    buttonConfig={bc}
                                    position={arr.length - i - 1}
                                    isLast={i === 0}
                                    onAction={runAction}
                                    menuVertical={UI.menuVertical}
                                    showButtonTitles={UI.showButtonTitles}
                                />
                            ))}
                        </UI.ButtonsContainer>
                    )}
                </SelectionCreator>

                {UI.showSizeIndicator && (
                    <UI.SizeIndicator position={UI.sizeIndicatorPosition} />
                )}
                <UI.Magnifier />
                <UI.Toast />
                <UI.WaitIndicator waiting={waitingForAction} />

                <button
                    className="absolute bottom-6 right-6 z-[100] rounded-full bg-primary px-4 py-2 text-primary-foreground"
                    onClick={() => setShowSecondScreen(true)}
                >
                    Go to next screen
                </button>
            </section>

            {/* Second screen */}
            <section
                className="absolute left-0 h-screen w-screen bg-background p-8 text-foreground"
                style={{
                    top: showSecondScreen ? "0" : "100%",
                    transition: "top 450ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
            >
                <button
                    className="rounded-full bg-primary px-4 py-2 text-primary-foreground"
                    onClick={() => setShowSecondScreen(false)}
                >
                    Back to screenshot
                </button>

                <iframe
                src="https://www.google.com"
                title="Google"
                className="h-full w-full border-0"
                />
            </section>
        </div>
    );

}
