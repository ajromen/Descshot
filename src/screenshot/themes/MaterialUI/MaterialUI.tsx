import {UIKit} from "@/screenshot/themes/themes.ts";

const MaterialUI: UIKit = {
    Handle: ({}) => {
        <></>
    },
    Button: ({onClick, children, disabled}) => (
        <button className="btn-default" onClick={onClick} disabled={disabled}>
            {children}
        </button>
    )

};

export default MaterialUI;