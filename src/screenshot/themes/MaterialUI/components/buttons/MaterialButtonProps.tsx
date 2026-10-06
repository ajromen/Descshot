export interface MaterialButtonProps {
    onAction: () => void,
    variant?: "text" | "filled" | "elevated" | "tonal" | "outlined",
    isLast?: boolean,
    icon: string,
    title: string,
    position: number,
    showTitle: boolean
}