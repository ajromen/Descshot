import {Button} from "actify";
import {MaterialIcon} from "@/screenshot/themes/shared/components/icon/MaterialIcon.tsx";
import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {MaterialButtonProps} from "@/screenshot/themes/MaterialUI/components/buttons/MaterialButtonProps.tsx";
import {useState} from "react";


export function ButtonHorizontal({onAction, variant, isLast, icon, title, position, showTitle}: MaterialButtonProps) {
    const altPressed = useKeyPressedStore(state => state.altPressed);

    const [pressed, setPressed] = useState(false);
    const handlePress = () => {
        setPressed(true);

        setTimeout(() => {
            setPressed(false);
        }, 300);

        onAction();
    };

    let rounding = ""
    if (position == 0) {
        rounding += " rounded-r-[20px]!"
    }
    if (isLast) {
        rounding = " rounded-l-[20px]!"
    }
    return (<Button
        onPress={handlePress}
        variant={variant}
        className={
            "relative font-light transition-[border-radius] " +
            (pressed ? "rounded-[12px]!" : "rounded-[8px]! " + rounding)}
    >
        <MaterialIcon name={icon}/>
        {showTitle ? title : ""}

        {altPressed && (
            <div className="absolute top-1 right-1 w-4 h-4 text-center text-white text-xs"
                 style={{backgroundColor: "var(--md-sys-color-shadow)",}}>
                {position + 1}
            </div>
        )}
    </Button>)
}