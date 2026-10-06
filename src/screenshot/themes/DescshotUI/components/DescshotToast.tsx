import {useEffect} from "react";
import {toast, Toaster} from "sonner";
import {subscribeToast} from "@/screenshot/notificationStore.ts";

export function DescshotToast() {
    useEffect(() => {
        return subscribeToast((notification) => {
            if (!notification) {
                return;
            }
            if (notification.success) {
                toast.success(notification.message, {duration: 2000, closeButton: true,});
            } else {
                toast.error(notification.message, {duration: 2000, closeButton: true,});
            }
        });
    }, []);
    return (
        <div className="fixed inset-0 z-100 pointer-events-none">
            <Toaster
                position="bottom-center"
                visibleToasts={3}
                closeButton
                toastOptions={{
                    className: "pointer-events-auto",
                }}
            />
        </div>
    );
}