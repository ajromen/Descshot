import {CSSProperties, useLayoutEffect, useRef, useState,} from "react";
import {cn} from "cn";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {useViewport} from "@/screenshot/stores/ViewportStore.ts";
import {SizeIndicatorPosition} from "../../../../../src-tauri/bindings/SizeIndicatorPosition.ts";

const OFFSET = 12;
const FALLBACK_SIZE = {
    width: 80,
    height: 24,
};

export interface SizeIndicatorProps {
    className?: string;
    style?: CSSProperties;
    showLocation?: boolean;
    position: SizeIndicatorPosition;
}

export function SizeIndicator({className, style, showLocation, position,}: SizeIndicatorProps) {
    const {x, y, width, height, showMenu, hidden} = useResizableBounds();
    const {width: viewportWidth, height: viewportHeight} = useViewport();

    const indicatorRef = useRef<HTMLDivElement>(null);

    const [indicatorSize, setIndicatorSize] = useState(FALLBACK_SIZE);

    useLayoutEffect(() => {
        if (!indicatorRef.current) {
            return;
        }

        const rect = indicatorRef.current.getBoundingClientRect();

        setIndicatorSize({
            width: rect.width,
            height: rect.height,
        });
    }, [showLocation, x, y, width, height]);

    if (showMenu || hidden) {
        return null;
    }

    const actualWidth = indicatorSize.width || FALLBACK_SIZE.width;
    const actualHeight = indicatorSize.height || FALLBACK_SIZE.height;

    let placementStyle: CSSProperties = {};


    switch (position) {
        case "top": {
            const fitsTop = y - OFFSET - actualHeight >= 0;

            if (fitsTop) {
                placementStyle = {
                    left: x + width / 2,
                    top: y - OFFSET,
                    transform: "translate(-50%, -100%)",
                };
            } else {
                placementStyle = {
                    left: x + width / 2,
                    top: y + height + OFFSET,
                    transform: "translateX(-50%)",
                };
            }
            break;
        }

        case "bottom": {
            const fitsBottom = y + height + OFFSET + actualHeight <= viewportHeight;

            if (fitsBottom) {
                placementStyle = {
                    left: x + width / 2,
                    top: y + height + OFFSET,
                    transform: "translateX(-50%)",
                };
            } else {
                placementStyle = {
                    left: x + width / 2,
                    top: y - OFFSET,
                    transform: "translate(-50%, -100%)",
                };
            }
            break;
        }

        case "left": {
            const fitsLeft = x - OFFSET - actualHeight >= 0;
            const fitsRight = x + width + OFFSET + actualWidth <= viewportWidth;


            if (fitsLeft) {
                placementStyle = {
                    left: x - OFFSET,
                    top: y + height / 2,
                    transform: "translate(-90%, -50%) rotate(-90deg)",
                };
            } else if (fitsRight) {
                placementStyle = {
                    left: x + width + OFFSET,
                    top: y + height / 2,
                    transform: "translateY(-50%) rotate(-90deg)",
                };
            } else {
                placementStyle = {
                    left: x + width - actualWidth,
                    top: y + height / 2,
                    transform: "translate(-40%,-50%) rotate(-90deg)",
                };
            }
            break;
        }

        case "right": {
            const fitsLeft = x - OFFSET - actualHeight >= 0;
            const fitsRight = x + width + OFFSET + actualWidth <= viewportWidth;

            if (fitsRight) {
                placementStyle = {
                    left: x + width + OFFSET,
                    top: y + height / 2,
                    transform: "translate(-10%, -50%) rotate(-90deg)",
                };
            } else if (fitsLeft) {
                placementStyle = {
                    left: x - OFFSET,
                    top: y + height / 2,
                    transform: "translate(-90%, -50%) rotate(-90deg)",
                };
            } else {
                placementStyle = {
                    left: x - OFFSET,
                    top: y + height / 2,
                    transform: "translate(-10%, -50%) rotate(-90deg)",
                };
            }
            break;

        }

        case "center": {

            placementStyle = {
                left: x + width / 2,
                top: y + height / 2,
                transform: "translateX(-50%) translateY(-50%)",
            };

            if (width < 100 || height < 100) {
                const fitsBottom = y + height + OFFSET + actualHeight <= viewportHeight;

                if (fitsBottom) {
                    placementStyle = {
                        left: x + width / 2,
                        top: y + height + OFFSET,
                        transform: "translateX(-50%)",
                    };
                } else {
                    placementStyle = {
                        left: x + width / 2,
                        top: y - OFFSET,
                        transform: "translate(-50%, -100%)",
                    };
                }
            }
            break;
        }

    }

    return (
        <div
            ref={indicatorRef}
            className={cn("absolute flex items-center justify-center", className,)}
            style={{...placementStyle, ...style,}}
        >
            <div className="flex items-center gap-0.5">
                <span>{width}×{height}</span>

                {showLocation && (<>
                    <span>·</span>
                    <span>{x}×{y}</span>
                </>)}

            </div>
        </div>
    );
}