import {Config} from "../../src-tauri/bindings/Config";
import ColorBends from "../../components/ColorBends";
import SplitText from "../../components/SplitText.tsx";
import {Button} from "@/components/animate-ui/components/buttons/button.tsx";

interface SetupProps {
    initialConfig: Config;
    onComplete: (finalConfig: Config) => Promise<void>;
}

export function Setup({initialConfig, onComplete}: SetupProps) {

    return (
        <div className="relative w-screen h-screen overflow-hidden bg-background">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <ColorBends
                    rotation={90}
                    speed={0.15}
                    colors={["#0f0730", "#090209"]}
                    autoRotate={0}
                    scale={1}
                    frequency={1.2}
                    warpStrength={0.9}
                    mouseInfluence={0}
                    parallax={0}
                    noise={0.15}
                    iterations={1}
                    intensity={1.5}
                    bandWidth={2}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 flex h-full items-center justify-center px-20 text-foreground">
                <div className="flex max-w-3xl flex-col gap-3">
                    <SplitText
                        text="Welcome to Descshot!"
                        className="text-7xl font-semibold text-left"
                        delay={50}
                        duration={1.25}
                        ease="power3.out"
                        splitType="chars"
                        from={{opacity: 0, y: 40}}
                        to={{opacity: 1, y: 0}}
                        threshold={0.1}
                        rootMargin="-100px"
                        textAlign="left"
                        onLetterAnimationComplete={() => {
                        }}
                    />

                    <p className="text-2xl text-gray-400">
                        Cross platform Screenshot, OCR, WebSearch utility
                    </p>

                    <div className="pt-3">
                            <Button
                                // variant="accent"
                                className='px-8 py-3'
                                onClick={()=>{onComplete(initialConfig)}}>
                                Begin setup
                            </Button>
                    </div>
                </div>
            </div>
        </div>)
}