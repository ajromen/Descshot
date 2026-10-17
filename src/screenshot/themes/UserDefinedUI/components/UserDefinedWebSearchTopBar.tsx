import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";
import type {WebSearchTopBarProps} from "@/screenshot/themes/UIKit.ts";
import type {WebSearchAction} from "@/screenshot/themes/shared/useWebSearchTopBar.ts";
import {useWebSearchTopBar} from "@/screenshot/themes/shared/useWebSearchTopBar.ts";
import {classNames} from "@/screenshot/themes/UserDefinedUI/classNames.ts";

function TopBarButton({action, title}: { action: WebSearchAction; title?: string }) {
    return (
        <button
            type="button"
            className={classNames.topBarButton}
            data-action={action.id}
            aria-label={action.label}
            onClick={action.run}
        >
            <span className={classNames.topBarButtonIcon}>
                <MaterialIcon name={action.icon}/>
            </span>

            {title && <span className={classNames.topBarTitle}>{title}</span>}
        </button>
    );
}

export function UserDefinedWebSearchTopBar({onExit}: WebSearchTopBarProps) {
    const {title, openLink, start, end} = useWebSearchTopBar(onExit);

    return (
        <div className={classNames.topBar}>
            <div className={classNames.topBarGroup}>
                {start.map((action) => <TopBarButton key={action.id} action={action}/>)}
            </div>

            <TopBarButton action={openLink} title={title}/>

            <div className={classNames.topBarGroup}>
                {end.map((action) => <TopBarButton key={action.id} action={action}/>)}
            </div>
        </div>
    );
}
