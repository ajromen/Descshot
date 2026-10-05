import {CSSProperties} from "react";
import "../icons.css";
import {useIcon} from "@/screenshot/themes/shared/IconStore.tsx";
import {IconSet} from "@/screenshot/themes/shared/IconProvider.ts";

interface SymbolIconProps {
    name: string;
    set: IconSet;
    className?: string;
    style?: CSSProperties;
}

export function SymbolIcon({name, set, className = "", style}: SymbolIconProps) {
    const svg = useIcon(set, name);
    return (
        <span
            className={`symbol-icon ${className}`}
            style={style}
            dangerouslySetInnerHTML={svg ? {__html: svg} : undefined}
        />
    );
}