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
                <span> {toast.message} </span>,
                {timeout: 2000},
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