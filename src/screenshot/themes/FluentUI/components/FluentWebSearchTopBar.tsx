import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";
import type {WebSearchTopBarProps} from "@/screenshot/themes/UIKit.ts";
import type {WebSearchAction} from "@/screenshot/themes/shared/useWebSearchTopBar.ts";
import {useWebSearchTopBar} from "@/screenshot/themes/shared/useWebSearchTopBar.ts";

function TopBarButton({action, title}: { action: WebSearchAction; title?: string }) {
    return (
        <button type="button" className="fluent-button" aria-label={action.label} onClick={action.run}>
            <MaterialIcon name={action.icon}/>
            {title && <span className="fluent-topbar-title">{title}</span>}
        </button>
    );
}

export function FluentWebSearchTopBar({onExit}: WebSearchTopBarProps) {
    const {title, openLink, start, end} = useWebSearchTopBar(onExit);

    return (
        <div className="fluent-topbar">
            <div className="fluent-topbar-group">
                {start.map((action) => <TopBarButton key={action.id} action={action}/>)}
            </div>

            <TopBarButton action={openLink} title={title}/>

            <div className="fluent-topbar-group">
                {end.map((action) => <TopBarButton key={action.id} action={action}/>)}
            </div>
        </div>
    );
}
