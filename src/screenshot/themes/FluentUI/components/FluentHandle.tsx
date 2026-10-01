import {useHandleVisible} from "@/screenshot/themes/shared/useHandleVisible.ts";
import type {UIHandleProps} from "@/screenshot/themes/UIKit.ts";

export function FluentHandle({corner, show, handleSettings}: UIHandleProps) {
    const visible = useHandleVisible(corner, show, handleSettings);

    if (!visible) return null;

    const diameter = handleSettings.w * 2;

    return (
        <div className="flex h-full w-full items-center justify-center">
            <div className="fluent-handle" style={{width: diameter, height: diameter}}/>
        </div>
    );
}
