import SplitText from "@/../components/SplitText.tsx";
import {Button} from "@/components/animate-ui/components/buttons/button.tsx";

interface WelcomePanelProps {
    onComplete: () => void;
}

export function FinishPanel({ onComplete }: WelcomePanelProps) {
    return (
        <div className="flex h-full items-center justify-center px-20">
            <div className="flex flex-col gap-3">
                <SplitText
                    text="The final step!"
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
                    onLetterAnimationComplete={() => {}}
                />
                <p className="text-2xl text-secondary-foreground">
                    All settings and themes can be changed in the config directory.
                </p>
                <div className="pt-3">
                    <Button className="px-8 py-3" onClick={onComplete}>
                        Take a screenshot!
                    </Button>
                </div>
            </div>
        </div>
    )
}