import {useEffect, useState} from "react";
import {M3LoadingIndicator} from "@alerix/m3-loading-indicator/react";

interface MaterialWaitIndicatorProps {
    waiting: boolean;
    color?: string;
}


export function MaterialWaitIndicator({waiting, color}: MaterialWaitIndicatorProps) {
    const [mounted, setMounted] = useState(waiting);
    const [phase, setPhase] = useState<"enter" | "exit">("enter");
    const primaryColor = getComputedStyle(document.documentElement)
        .getPropertyValue(color ? color : "--md-sys-color-primary")
        .trim();

    useEffect(() => {
        if (waiting) {
            setMounted(true);
            setPhase("enter");
            return;
        }

        if (!mounted) return;

        setPhase("exit");

        const timeout = setTimeout(() => {
            setMounted(false);
        }, 50);

        return () => clearTimeout(timeout);
    }, [waiting, mounted]);

    if (!mounted) return null;

    return (
        <div className="material-wait-indicator-anchor">
            <div className={`material-wait-indicator material-wait-indicator--${phase}`}>
                <M3LoadingIndicator size={48} color={primaryColor}/>
            </div>
        </div>
    );
}
