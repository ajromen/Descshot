import {Button} from "actify";
import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";
import type {WebSearchTopBarProps} from "@/screenshot/themes/UIKit.ts";
import type {WebSearchAction} from "@/screenshot/themes/shared/useWebSearchTopBar.ts";
import {useWebSearchTopBar} from "@/screenshot/themes/shared/useWebSearchTopBar.ts";

function IconButton({action}: { action: WebSearchAction }) {
    return (
        <Button variant="text" onPress={action.run} aria-label={action.label}>
            <MaterialIcon name={action.icon}/>
        </Button>
    );
}

export function MaterialWebSearchTopBar({onExit}: WebSearchTopBarProps) {
    const {title, openLink, start, end} = useWebSearchTopBar(onExit);

    return (
        <div className="p-1.5" style={{backgroundColor: "var(--md-sys-color-surface-container-lowest)"}}>
            <div className="w-full rounded-3xl p-1"
                 style={{backgroundColor: "var(--md-sys-color-surface-container-low)"}}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                        {start.map((action) => <IconButton key={action.id} action={action}/>)}
                    </div>

                    <Button variant="text" onPress={openLink.run} aria-label={openLink.label}>
                        <MaterialIcon name={openLink.icon}/>
                        {title}
                    </Button>

                    <div className="flex items-center gap-0.5">
                        {end.map((action) => <IconButton key={action.id} action={action}/>)}
                    </div>
                </div>
            </div>
        </div>
    );
}
