import { Label } from "@/components/ui/label";
import {Tooltip, TooltipContent, TooltipTrigger} from "@/components/ui/tooltip.tsx";
import {Info, InfoIcon} from "lucide-react";

interface ComplexLabelProps {
    description?: string;
    label: string;
    tooltip?: string;
}

export function ComplexLabel({label, description, tooltip}: ComplexLabelProps) {
    return (<>

        <div className="flex flex-col gap-1">

            <div className="flex items-center gap-2">

                <Label htmlFor="single-instance"> {label} </Label>

                {tooltip && (<Tooltip>
                    <TooltipTrigger
                        render={<button
                            type="button"
                            className="text-muted-foreground hover:text-foreground"
                            aria-label="Single instance mode information"
                        >
                            <Info className="size-4"/>
                        </button>}
                    />
                    <TooltipContent className='text-pretty'>
                        <div className='flex items-center gap-1.5'>
                            <InfoIcon className='size-5'/>
                            <p> {tooltip}</p>
                        </div>
                    </TooltipContent>
                </Tooltip>)}



            </div>
            {description && (<p className="text-sm text-muted-foreground"> {description}</p>)}

        </div>
    </>);
}