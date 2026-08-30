export namespace Material {
    export const r = 20;
    export const w = 8;
    const w2 = w / 2;
    const r2 = r / 2;
    export const handleSize = r + w + 4;
    export const handleType: "circle" | "handle" | "pacman" |"none" = "none"
    export const allAxesResize = false

    export const menuVertical = true

    export const showGuides = true

    export const pillLength = r * 2;
    export const pillThickness = w;

    const baseHandleStyle = {
        width: `${handleSize}px`,
        height: `${handleSize}px`,
    };

    const pillHandleStyle = {
        top: {
            position: "absolute" as const,
            width: `${pillLength}px`,
            height: `${pillThickness}px`,
            left: "50%",
            top: `${-pillThickness + 2}px`,
            transform: "translateX(-50%)",
        },
        bottom: {
            position: "absolute" as const,
            width: `${pillLength}px`,
            height: `${pillThickness}px`,
            left: "50%",
            bottom: `${-pillThickness + 2}px`,
            transform: "translateX(-50%)",
        },
        left: {
            position: "absolute" as const,
            width: `${pillThickness}px`,
            height: `${pillLength}px`,
            top: "50%",
            left: `${-pillThickness + 2}px`,
            transform: "translateY(-50%)",
        },
        right: {
            position: "absolute" as const,
            width: `${pillThickness}px`,
            height: `${pillLength}px`,
            top: "50%",
            right: `${-pillThickness + 2}px`,
            transform: "translateY(-50%)",
        },
    }

    export const resizeHandleStyles = {
        topLeft: {...baseHandleStyle, transform: `translate(${w2}px, ${w2}px)`},
        topRight: {...baseHandleStyle, transform: `translate(-${w2}px, ${w2}px)`},
        bottomLeft: {...baseHandleStyle, transform: `translate(${w2}px, -${w2}px)`},
        bottomRight: {...baseHandleStyle, transform: `translate(-${w2}px, -${w2}px)`},

        ...pillHandleStyle
    };

    export const circleResizeHandleStyles = {
        topLeft: {...baseHandleStyle, transform: `translate(${r2 - 5}px, ${r2 - 5}px)`},
        topRight: {...baseHandleStyle, transform: `translate(${0}px, ${r2 - 5}px)`},
        bottomLeft: {...baseHandleStyle, transform: `translate(${r2 - 5}px, ${0}px)`},
        bottomRight: {...baseHandleStyle, transform: `translate(${0}px, ${0}px)`},

        ...pillHandleStyle
    };



}

