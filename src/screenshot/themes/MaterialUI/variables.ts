const r = 20;
const w = 8;
const w2 = w / 2;
const handleSize = r + w + 4;

const baseHandleStyle = {
    width: `${handleSize}px`,
    height: `${handleSize}px`,
};

const resizeHandleStyles = {
    topLeft: {...baseHandleStyle, transform: `translate(${w2}px, ${w2}px)`},
    topRight: {...baseHandleStyle, transform: `translate(-${w2}px, ${w2}px)`},
    bottomLeft: {...baseHandleStyle, transform: `translate(${w2}px, -${w2}px)`},
    bottomRight: {...baseHandleStyle, transform: `translate(-${w2}px, -${w2}px)`},
};