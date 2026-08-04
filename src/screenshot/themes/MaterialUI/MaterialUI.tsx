import {Material} from "./variables.ts";
import {UIKit} from "@/screenshot/themes/UIKit.ts";
import {Corner, HandleIcon} from "@/screenshot/themes/shared/handle.tsx";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";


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
    Handle: ({corner, show}: { corner: Corner, show: boolean }) => {
        return <HandleIcon corner={corner} r={Material.r} w={Material.w} size={Material.handleSize} show={show}/>
    },
    Button: ({onClick, children, disabled}) => (
        <button className="btn-default" onClick={onClick} disabled={disabled}>
            {children}
        </button>
    ),
    ButtonsContainer: ({children}) => {
        const {x, y, width, height} = useResizableBounds();

        return <div
            className="absolute rounded-full bg-white/50  border border-white/30 shadow-xl text-black font-light"
            style={{
                left: x + width / 2,
                top: y + height + 20,
                transform: "translateX(-50%)",
            }}>
            <div className=" flex items-center gap-3 px-4 py-2">
            {children}
            </div>
        </div>
    }
};

export default MaterialUI;