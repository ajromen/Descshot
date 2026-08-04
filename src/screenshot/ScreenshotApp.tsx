import {OverlayBackground} from "@/screenshot/components/OverlayBackground.tsx";
import {ResizableSelection} from "@/screenshot/components/ResizableSelection.tsx";
import {UI} from "@/App.tsx";
import {useResizableBounds} from "@/screenshot/stores/ResizableBoundsStore.ts";
import {SelectionCreator} from "@/screenshot/components/SelectionCreator.tsx";
import {settings} from "@/screenshot/settings.ts";

interface ScreenshotAppProps {
    onComplete: () => void;
}

// @ts-ignore
export function ScreenshotApp({onComplete}: ScreenshotAppProps) {
    const {showMenu} = useResizableBounds();


    return <SelectionCreator>
        <OverlayBackground borderRadius={UI.borderRadius}/>

        <ResizableSelection Handle={UI.Handle} borderRadius={UI.borderRadius} handleSettings={UI.handleSettings}>
            <div className="w-full h-full rounded-[20px] border-2 border-white/30"/>
        </ResizableSelection>


        {showMenu && (
            <UI.ButtonsContainer>
                {settings?.buttons.map((bc, i, arr) => (
                    <UI.Button key={bc.title} position={i} icon={bc.icon} isLast={i === arr.length - 1} title={bc.title}/>
                ))}
            </UI.ButtonsContainer>
        )}
    </SelectionCreator>
}