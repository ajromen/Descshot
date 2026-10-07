import {CSSProperties} from "react";
import "./icons.css";
import {IconSet} from "@/screenshot/themes/shared/components/icon/IconProvider.ts";
import {useIcon} from "@/screenshot/themes/shared/components/icon/IconStore.tsx";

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