import {SymbolIcon} from "@/screenshot/themes/shared/SymbolIcon.tsx";

interface IconProps {
    name: string;
}

export function MaterialIcon({name}: IconProps) {
    return <SymbolIcon name={name} className="max-w-6.5 max-h-6.5"/>;
}
