import {useEffect, useState} from "react";
import {subscribeToast, ToastState} from "@/screenshot/notificationStore.ts";

const TOAST_DURATION_MS = 2000;

export function FluentToast() {
    const [toast, setToast] = useState<ToastState>(null);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout> | undefined;

        const unsubscribe = subscribeToast((state) => {
            clearTimeout(timer);
            setToast(state);
            if (state) {
                timer = setTimeout(() => setToast(null), TOAST_DURATION_MS);
            }
        });

        return () => {
            clearTimeout(timer);
            unsubscribe();
        };
    }, []);

    if (!toast) return null;

    return (
        <div className="fluent-toast-anchor">
            <div className="fluent-toast" data-tone={toast.success ? "success" : "error"}>
                {toast.message}
            </div>
        </div>
    );
}
