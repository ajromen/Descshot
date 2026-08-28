import {ReactNode} from "react";

export function MaterialOcrBoxContainer({children}: { children?: ReactNode }) {

    return <div className="w-full h-full rounded-xs bg-blue-500/10">

        {children}
    </div>
}