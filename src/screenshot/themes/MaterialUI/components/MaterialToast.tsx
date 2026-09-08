import React, {useEffect, useRef, useState} from "react";
import {SnackbarProvider} from "actify";
import type {ToastState} from "react-stately";
import {subscribeToast} from "@/screenshot/notificationStore.ts";
import {useActionsStore} from "@/screenshot/stores/ActionsStore.ts";

export function MaterialToast() {
    const stateRef = useRef<ToastState<React.ReactNode> | null>(null);
    const [tone, setTone] = useState<"success" | "error" | "default">("default");
    const setWaitingForAction = useActionsStore(state => state.setWaitingForAction);
    useEffect(() => {
        return subscribeToast((toast) => {
            if (!toast) {
                setTone("default");
                return;
            }
            setWaitingForAction(false)
            setTone(toast.success ? "success" : "error");
            stateRef.current?.add(toast.message, {timeout: 2000});
        });
    }, []);
    return (
        <div className="material-toast-region" data-tone={tone}>
            <SnackbarProvider maxVisibleToasts={3}>
                {(state) => {
                    stateRef.current = state;
                    return null;
                }}
            </SnackbarProvider>
        </div>
    );
}