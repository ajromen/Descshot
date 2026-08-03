import {Material} from "./variables.ts";
import {UIKit} from "@/screenshot/themes/UIKit.ts";
import {Corner, HandleIcon} from "@/screenshot/themes/shared/handle.tsx";


const MaterialUI: UIKit = {
    borderRadius: Material.r,
    handleSettings: {
        handleType: {
            type: "handle"
        },
        handleWidth: Material.w,
        handleSize: Material.handleSize,
        resizeHandleStyles: Material.resizeHandleStyles
    },

    // components
    Handle: ({corner,show}: { corner: Corner, show: boolean }) => {
        return <HandleIcon corner={corner} r={Material.r} w={Material.w} size={Material.handleSize} show={show}/>
    },
    Button: ({onClick, children, disabled}) => (
        <button className="btn-default" onClick={onClick} disabled={disabled}>
            {children}
        </button>
    ),
    ButtonsContainer: ({children}) => (
        <>{children}</>
    )
};

export default MaterialUI;