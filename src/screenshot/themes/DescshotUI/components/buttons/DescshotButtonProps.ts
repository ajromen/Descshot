export interface DescshotButtonProps {
    onAction: () => void,
    variant?: "link" | "accent" | "outline" | "default" | "destructive" | "secondary" | "ghost" | null | undefined,
    isLast?: boolean,
    icon: string,
    title: string,
    position: number,
    showTitle: boolean
}