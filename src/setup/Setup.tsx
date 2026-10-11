import {Config} from "@/../src-tauri/bindings/Config";
import ColorBends from "@/../components/ColorBends";

import {useColorMode} from "@/setup/providers/ColorModeProvider.tsx";
import {WelcomePanel} from "@/setup/panels/WelcomePanel.tsx";
import {useState} from "react";
import AnimatedStepper from "@/components/smoothui/animated-stepper";
import {Button} from "@/components/animate-ui/components/buttons/button";
import {AnimatePresence, motion} from "motion/react";
import {ChooseModePanel} from "@/setup/panels/ChooseModePanel.tsx";
import {ChooseThemePanel} from "@/setup/panels/ChooseThemePanel.tsx";
import {Theme} from "../../src-tauri/bindings/Theme.ts";
import {FinishPanel} from "@/setup/panels/FinishPanel.tsx";

interface SetupProps {
    initialConfig: Config;
    onComplete: (finalConfig: Config) => Promise<void>;
}

// @ts-ignore
export function Setup({initialConfig, onComplete}: SetupProps) {
    let theme = useColorMode()
    let finalConfig = initialConfig;

    const steps = [
        {
            label: "Welcome",
            description: "Begin the setup",
            content: <WelcomePanel onComplete={incrementStep}/>,
        },
        {
            label: "Color mode",
            description: "Pick a color",
            content: <ChooseModePanel/>,
        },
        {
            label: "Look & feel",
            description: "Pick your style",
            content: <ChooseThemePanel value={finalConfig.theme} onChange={onThemeChange}/>,
        },
        {
            label: "Finish",
            description: "Complete the setup",
            content: <FinishPanel onComplete={incrementStep}/>,
        },
    ];

    const [currentStep, setCurrentStep] = useState(0);

    function incrementStep() {
        if (currentStep >= steps.length - 1) {
            onComplete(finalConfig)
            return
        }
        setCurrentStep(currentStep + 1)
    }

    function decrementStep() {
        setCurrentStep((prev) =>
            prev > 0 ? prev - 1 : prev
        );
    }

    function onThemeChange(theme: Theme) {
        finalConfig.theme = theme;
    }

    return (
        <div className="relative w-screen h-screen overflow-hidden bg-background">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <ColorBends
                    rotation={90}
                    speed={0.15}
                    colors={theme.resolvedColorMode === "light" ? ["#9d95cf", "#827582"] : ["#0f0730", "#090209"]}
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
            <div className="relative z-10 h-full mx-auto max-w-5xl p-4 flex flex-col">
                <div className="flex-1 min-h-0 overflow-hidden">
                    <AnimatedStepper
                        className="h-full min-h-0 items-center"
                        currentStep={currentStep}
                        onStepChange={setCurrentStep}
                        steps={steps}
                    />
                </div>

                <AnimatePresence>
                    {currentStep > 0 && (
                        <motion.div
                            className="flex shrink-0 justify-between px-24 pt-3"
                            initial={{opacity: 0, y: 24}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: 24}}
                            transition={{type: "spring", duration: 0.25, bounce: 0.15}}
                        >
                            <Button variant="outline" className="px-8 py-3" onClick={decrementStep}
                                    disabled={currentStep === 0}>
                                Back
                            </Button>
                            <Button className="px-8 py-3" onClick={incrementStep}
                                    disabled={currentStep === steps.length - 1}>
                                Next
                            </Button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>)
}