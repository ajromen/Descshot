import {SymbolIcon} from "@/screenshot/themes/shared/components/icon/SymbolIcon.tsx";

interface IconProps {
    name: string;
}

export function LucideIcon({name}: IconProps) {
    return <SymbolIcon name={name} set="lucide" className="max-w-6.5 max-h-6.5"/>;
}