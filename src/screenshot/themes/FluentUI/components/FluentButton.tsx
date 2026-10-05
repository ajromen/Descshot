import type {FluentButtonsVariant} from "@/../src-tauri/bindings/FluentButtonsVariant.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {SymbolIcon} from "@/screenshot/themes/shared/icon/SymbolIcon.tsx";
import type {ButtonProps} from "@/screenshot/themes/UIKit.ts";

export function FluentButton({onAction, buttonConfig, position, menuVertical, variant}: ButtonProps & {
    variant: FluentButtonsVariant
}) {
    const altPressed = useKeyPressedStore(state => state.altPressed);

    return (
        <button
            type="button"
            className="fluent-button"
            data-variant={menuVertical ? "menu" : variant}
            onClick={() => onAction(buttonConfig.action, buttonConfig)}
        >
            <SymbolIcon name={buttonConfig.icon}/>
            <span>{buttonConfig.title}</span>
            {altPressed && <span className="fluent-shortcut">{position + 1}</span>}
        </button>
    );
}
