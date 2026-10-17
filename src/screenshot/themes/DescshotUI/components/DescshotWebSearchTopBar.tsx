import {Button} from "@/components/animate-ui/components/buttons/button.tsx";
import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";
import type {WebSearchTopBarProps} from "@/screenshot/themes/UIKit.ts";
import type {WebSearchAction} from "@/screenshot/themes/shared/useWebSearchTopBar.ts";
import {useWebSearchTopBar} from "@/screenshot/themes/shared/useWebSearchTopBar.ts";

function IconButton({action}: { action: WebSearchAction }) {
    return (
        <Button variant="ghost" size="icon" onClick={action.run} aria-label={action.label}>
            <MaterialIcon name={action.icon}/>
        </Button>
    );
}

export function DescshotWebSearchTopBar({onExit}: WebSearchTopBarProps) {
    const {title, openLink, start, end} = useWebSearchTopBar(onExit);

    return (
        <div className="flex items-center justify-between gap-2 border-b border-border bg-background p-1.5 text-foreground">
            <div className="flex shrink-0 items-center gap-0.5">
                {start.map((action) => <IconButton key={action.id} action={action}/>)}
            </div>

            <div className="min-w-0 text-center">
                <Button variant="ghost" className="max-w-full" onClick={openLink.run} aria-label={openLink.label}>
                    <MaterialIcon name={openLink.icon}/>
                    <span className="min-w-0 truncate">{title}</span>
                </Button>
            </div>

            <div className="flex shrink-0 items-center gap-0.5">
                {end.map((action) => <IconButton key={action.id} action={action}/>)}
            </div>
        </div>
    );
}
