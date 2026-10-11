import {useEffect, useState} from "react";
import {subscribeToast, ToastState} from "@/screenshot/notificationStore.ts";

export function useToastState(durationMs: number): ToastState {
    const [toast, setToast] = useState<ToastState>(null);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout> | undefined;

        const unsubscribe = subscribeToast((state) => {
            clearTimeout(timer);
            setToast(state);
            if (state) {
                timer = setTimeout(() => setToast(null), durationMs);
            }
        });

        return () => {
            clearTimeout(timer);
            unsubscribe();
        };
    }, [durationMs]);

    return toast;
}
