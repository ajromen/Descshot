import type {DescshotButtonsVariant} from "@/../src-tauri/bindings/DescshotButtonsVariant.ts";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";
import type {ButtonProps} from "@/screenshot/themes/UIKit.ts";
import {classNames} from "@/screenshot/themes/UserDefinedUI/classNames.ts";

export function UserDefinedButton({onAction, buttonConfig, position, menuVertical, showButtonTitles, variant}: ButtonProps & {
    variant: DescshotButtonsVariant;
}) {
    const altPressed = useKeyPressedStore(state => state.altPressed);

    return (
        <button
            type="button"
            className={classNames.button}
            data-id={buttonConfig.id}
            data-variant={variant}
            data-vertical={menuVertical}
            onClick={() => onAction(buttonConfig.action, buttonConfig)}
        >
            <span className={classNames.buttonIcon}>
                <MaterialIcon name={buttonConfig.icon}/>
            </span>

            {showButtonTitles && <span className={classNames.buttonTitle}>{buttonConfig.title}</span>}

            {altPressed && <span className={classNames.buttonShortcut}>{position + 1}</span>}
        </button>
    );
}
