import {classNames} from "@/screenshot/themes/UserDefinedUI/classNames.ts";

export function UserDefinedWaitIndicator({waiting}: { waiting: boolean }) {
    if (!waiting) return null;

    return (
        <div className={classNames.waitIndicatorAnchor}>
            <div className={classNames.waitIndicator}>
                <div className={classNames.waitIndicatorSpinner}/>
            </div>
        </div>
    );
}
