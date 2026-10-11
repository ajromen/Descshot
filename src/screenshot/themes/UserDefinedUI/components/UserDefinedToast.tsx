import {useToastState} from "@/screenshot/themes/shared/useToastState.ts";
import {classNames} from "@/screenshot/themes/UserDefinedUI/classNames.ts";

const TOAST_DURATION_MS = 2000;

export function UserDefinedToast() {
    const toast = useToastState(TOAST_DURATION_MS);

    if (!toast) return null;

    return (
        <div className={classNames.toastAnchor}>
            <div className={classNames.toast} data-tone={toast.success ? "success" : "error"}>
                {toast.message}
            </div>
        </div>
    );
}
