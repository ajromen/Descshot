interface IconProps {
    name: string;
}

export function MaterialIcon({ name }: IconProps) {
    return (
        <span className="material-symbols-rounded max-w-6.5 max-h-6.5"
        style={{
            color: "var(--md-sys-color-on-elevated)"
        }}>
            {name}
        </span>
    );
}