import {CSSProperties} from "react";
import "./icons.css";

interface SymbolIconProps {
    name: string;
    className?: string;
    style?: CSSProperties;
}

export function SymbolIcon({name, className = "", style}: SymbolIconProps) {
    return (
        <span className={`material-symbols-rounded ${className}`} style={style}>
            {name}
        </span>
    );
}
