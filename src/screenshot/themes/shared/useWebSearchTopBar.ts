import {invoke} from "@tauri-apps/api/core";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";

export interface WebSearchAction {
    id: string;
    label: string;
    icon: string;
    run: () => void;
}

export interface WebSearchTopBarModel {
    title: string;
    openLink: WebSearchAction;
    start: WebSearchAction[];
    end: WebSearchAction[];
}

function overlayCommand(command: string) {
    return () => void invoke(command).catch(console.error);
}

const OPEN_LINK: WebSearchAction = {
    id: "open-link",
    label: "Open in browser",
    icon: "open_in_new",
    run: overlayCommand("web_overlay_open_in_browser"),
};

const NEW_WINDOW: WebSearchAction = {
    id: "new-window",
    label: "Open in new window",
    icon: "open_in_browser",
    run: overlayCommand("web_overlay_to_normal_window"),
};

const START_ACTIONS: WebSearchAction[] = [
    {id: "back", label: "Back", icon: "chevron_left", run: overlayCommand("web_overlay_go_back")},
    {id: "forward", label: "Forward", icon: "chevron_right", run: overlayCommand("web_overlay_go_forward")},
];

export function useWebSearchTopBar(onExit: () => void): WebSearchTopBarModel {
    const title = useResizableBounds((state) => state.webSearchTitle);

    return {
        title,
        openLink: OPEN_LINK,
        start: START_ACTIONS,
        end: [
            {id: "exit", label: "Back to screenshot", icon: "keyboard_arrow_up", run: onExit},
            NEW_WINDOW,
        ],
    };
}
