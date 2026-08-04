import {Button} from "actify";
import {MaterialIcon} from "@/screenshot/themes/MaterialUI/MaterialIcon.tsx";
import {ButtonProps} from "@/screenshot/themes/UIKit.ts";


export function MaterialButton({onClick, isLast, disabled, icon, title, position}: ButtonProps) {
    let rounding = ""
    if (position == 0) {
        rounding = " rounded-l-[20px]!"
    }
    if (isLast) {
        rounding += " rounded-r-[20px]!"
    }
    return <Button onClick={onClick} variant="filled" color="secondary" className={"rounded-[8px]! " + rounding}>
        <MaterialIcon name={icon}/>
        {title}
    </Button>

}