// MaterialToast.tsx
import React, {useEffect, useRef} from "react";
import {SnackbarProvider} from "actify";
import type {ToastState} from "react-stately";
import {subscribeToast} from "@/screenshot/notificationStore.ts";

export function MaterialToast() {
    const stateRef = useRef<ToastState<React.ReactNode> | null>(null);

    useEffect(() => {
        return subscribeToast((toast) => {
            if (!toast) return;
            stateRef.current?.add(
                <span
                    // style={{
                    //     color: toast.success
                    //         ? "var(--md-sys-color-on-secondary-container)"
                    //         : "var(--md-sys-color-on-error-container)",
                    // }}
                >
                    {toast.message}
                </span>,
                {timeout: 4000},
            );
        });
    }, []);

    return (
        <div className="">
            <SnackbarProvider maxVisibleToasts={3}>
                {(state) => {
                    stateRef.current = state;
                    return null;
                }}
            </SnackbarProvider>
        </div>
    );
}