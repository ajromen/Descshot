import {UIHandleProps} from "@/screenshot/themes/UIKit.ts";
import {useHandleVisible} from "@/screenshot/themes/shared/useHandleVisible.ts";
import {handleKinds} from "@/screenshot/themes/shared/components/handles/kinds.tsx";

const DEFAULT_HANDLE_COLOR = "var(--handle-primary)";

type SharedHandleProps = UIHandleProps & {
    color?: string;
};

export function SharedHandle({color = DEFAULT_HANDLE_COLOR, ...props}: SharedHandleProps) {
    const visible = useHandleVisible(props.corner, props.show, props.handleSettings);

    if (!visible) return null;

    return handleKinds[props.handleSettings.handleType].render({...props, color});
}