import React, {useEffect, useRef, useState} from "react";
import {SnackbarProvider} from "actify";
import type {ToastState} from "react-stately";
import {subscribeToast} from "@/screenshot/notificationStore.ts";

export function MaterialToast() {
    const stateRef = useRef<ToastState<React.ReactNode> | null>(null);
    const [tone, setTone] = useState<"success" | "error" | "default">("default");

    useEffect(() => {
        return subscribeToast((toast) => {
            if (!toast) {
                setTone("default");
                return;
            }

            setTone(toast.success ? "success" : "error");
            stateRef.current?.add(toast.message, {timeout: 2000});
        });
    }, []);

    return (
        <div className="material-toast-region" data-tone={tone}>
            <style>{`
                .material-toast-region[data-tone="error"] .toast-module_toast__prg9n {
                    background-color: var(--md-sys-color-error);
                    color: var(--md-sys-color-on-error);
                }

                .material-toast-region[data-tone="error"] .toast-module_toast-title__1ALr8,
                .material-toast-region[data-tone="error"] .toast-module_close-button__jXcAV {
                    color: var(--md-sys-color-on-error);
                }
            `}</style>
            <SnackbarProvider maxVisibleToasts={3}>
                {(state) => {
                    stateRef.current = state;
                    return null;
                }}
            </SnackbarProvider>
        </div>
    );
}