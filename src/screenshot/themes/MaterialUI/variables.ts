export namespace Material {
    export const r = 20;
    export const w = 8;
    export const w2 = w / 2;
    export const handleSize = r + w + 4;

    const baseHandleStyle = {
        width: `${handleSize}px`,
        height: `${handleSize}px`,
    };

    export const resizeHandleStyles = {
        topLeft: {...baseHandleStyle, transform: `translate(${w2}px, ${w2}px)`},
        topRight: {...baseHandleStyle, transform: `translate(-${w2}px, ${w2}px)`},
        bottomLeft: {...baseHandleStyle, transform: `translate(${w2}px, -${w2}px)`},
        bottomRight: {...baseHandleStyle, transform: `translate(-${w2}px, -${w2}px)`},
    };
}

