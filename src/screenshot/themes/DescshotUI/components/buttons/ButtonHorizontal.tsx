import {useKeyPressedStore} from "@/screenshot/stores/KeyPressedStore.ts";
import {DescshotButtonProps} from "@/screenshot/themes/DescshotUI/components/buttons/DescshotButtonProps.ts";
import {Button} from "@/components/animate-ui/components/buttons/button.tsx";
import {MaterialIcon} from "@/screenshot/themes/shared/icon/MaterialIcon.tsx";


export function ButtonHorizontal({onAction, variant, icon, title, position}: DescshotButtonProps) {
    const altPressed = useKeyPressedStore(state => state.altPressed);

    const handlePress = () => {

        setTimeout(() => {
        }, 300);// anim duration

        onAction();
    };


    return (<Button
        onClick={handlePress}
        variant={variant}
        className={"relative"}
    >
        <MaterialIcon name={icon} />
        {title}

        {altPressed && (
            <div className="absolute top-1 right-1 w-4 h-4 text-center text-accent-foreground text-xs"
                 style={{backgroundColor: "var(--accent)",}}>
                {position + 1}
            </div>
        )}
    </Button>)
}