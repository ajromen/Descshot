import {UIKit} from "@/themes/themes.ts";

const MaterialUI: UIKit = {
    Button: ({ onClick, children, disabled }) => (
        <button className="btn-default" onClick={onClick} disabled={disabled}>
            {children}
        </button>
    ),
    Input: ({ value, onChange, placeholder }) => (
        <input
            className="input-default"
            value={value}
            placeholder={placeholder}
            onChange={(e) => onChange(e.target.value)}
        />
    ),
};

export default MaterialUI;