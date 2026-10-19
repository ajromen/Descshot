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
import {useEffect, useRef, useState} from "react";
import {invoke} from "@tauri-apps/api/core";
import {useActionsStore} from "@/screenshot/stores/ActionsStore.ts";
import {useShallow} from "zustand/react/shallow";
import {useNudgeSelection} from "@/screenshot/useNudgeSelection.ts";
import {searchEngineTitles, searchEngineUrls} from "@/screenshot/searchEngineUrls.ts";
import {getImageScale, toImageRect} from "@/screenshot/utils/imageScale.ts";

interface ScreenshotAppProps {
    onComplete: () => void;
}

export function ScreenshotApp({onComplete}: ScreenshotAppProps) {
    const lensSlotRef = useRef<HTMLDivElement>(null);
    const pendingUrlRef = useRef<string | null>(null);

    const UI = useTheme();
    useNudgeSelection();

    const {
        x,
        y,
        width,
        height,
        setWebSearchTitle,
        showMenu,
    } = useResizableBounds();
    const [showSecondScreen, setShowSecondScreen] = useState(false)
    const [webButtonConfig, setWebButtonConfig] = useState<ButtonConfig | undefined>()

    const {waitingForAction, setWaitingForAction} = useActionsStore(
        useShallow(state => ({
            waitingForAction: state.waitingForAction,
            setWaitingForAction: state.setWaitingForAction,
        }))
    );

    useEffect(
        () => subscribeToast((toast) => {
            if (toast) {
                setWaitingForAction(false);
            }
        }),
        [setWaitingForAction]
    );

    async function runAction(action: Action, button: ButtonConfig) {
        const scale = await getImageScale();
        setWaitingForAction(true);

        if (action.type === "web_search") {
            setWebSearchTitle(searchEngineTitles[action.search_engine])
            pendingUrlRef.current = searchEngineUrls[action.search_engine];
            setShowSecondScreen(true);
            setWebButtonConfig(button);
            return;
        }

        const actionPromise = executeAction(action, {
            id: button.id,
            imagePath: settings?.screenshot_tmp_location ?? "",
            scale,
            ...toImageRect({x, y, width, height}, scale),
        });

        if (button.close_on_action_completed) {
            await actionPromise;
            onComplete();
        } else {
            void actionPromise;
        }
    }

    async function openWebsite(url: string, button: ButtonConfig) {
        const scale = await getImageScale();
        const rect = lensSlotRef.current?.getBoundingClientRect();

        if (!rect || rect.width <= 0 || rect.height <= 0) {
            console.error("Cannot open web overlay: invalid web search area.");
            return;
        }

        await invoke("web_overlay_create", {
            url,
            x: Math.round(rect.x),
            y: Math.round(rect.y),
            width: Math.round(rect.width),
            height: Math.round(rect.height),
        });

        const imagePath = settings?.screenshot_tmp_location!;

        if (button.close_on_action_completed) {
            await invoke("web_overlay_to_normal_window")
        }

        await invoke("web_search", {
            id: button.id,
            imagePath: imagePath,
            scale,
            ...toImageRect({x, y, width, height}, scale),
        });


    }

    function backToScreenshot() {
        pendingUrlRef.current = null;

        void invoke("web_overlay_hide").catch(console.error);
        setShowSecondScreen(false);
        setWaitingForAction(false);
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

                    <UI.Guides showGuides={UI.showGuides}/>

                    <OcrResultsOverlay color={UI.highlightColor}/>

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
                    <UI.SizeIndicator position={UI.sizeIndicatorPosition}/>
                )}

                <UI.Magnifier/>
                <UI.Toast/>
                <UI.WaitIndicator waiting={waitingForAction}/>
            </section>

            {/* Web search screen */}
            <section
                className="absolute left-0 flex h-screen w-screen flex-col bg-background text-foreground"
                style={{
                    top: showSecondScreen ? "0" : "100%",
                    transition: "top 450ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                onTransitionEnd={(e) => {
                    if (
                        !showSecondScreen ||
                        e.target !== e.currentTarget ||
                        e.propertyName !== "top"
                    ) {
                        return;
                    }

                    const url = pendingUrlRef.current;

                    if (!url) {
                        return;
                    }

                    pendingUrlRef.current = null;
                    void openWebsite(url, webButtonConfig!).catch(console.error);
                }}
            >
                <UI.WebSearchTopBar onExit={backToScreenshot}/>

                <div ref={lensSlotRef} className="min-h-0 flex-1"/>
            </section>
        </div>
    );
}
