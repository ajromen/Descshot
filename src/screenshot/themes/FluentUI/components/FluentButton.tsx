import type {FluentButtonsVariant} from "@/../src-tauri/bindings/FluentButtonsVariant.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import type {ButtonProps} from "@/screenshot/themes/UIKit.ts";
import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";

export function FluentButton({onAction, buttonConfig, position, menuVertical, variant, showButtonTitles}: ButtonProps & {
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
            <MaterialIcon name={buttonConfig.icon}/>

            {showButtonTitles && buttonConfig.title}

            {altPressed && <span className="fluent-shortcut">{position + 1}</span>}
        </button>
    );
}
