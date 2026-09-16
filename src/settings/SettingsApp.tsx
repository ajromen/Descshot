import {
    Tabs,
    TabsContent,
    TabsContents,
    TabsList,
    TabsTrigger,
} from "@/components/animate-ui/components/animate/tabs.tsx";
import ColorBends from "../../components/ColorBends.tsx";
import {useColorMode} from "@/setup/providers/ColorModeProvider.tsx";
import {
    Accordion,
    AccordionButton,
    AccordionItem,
    AccordionPanel,
} from "@/components/animate-ui/components/headless/accordion.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Tooltip, TooltipContent, TooltipTrigger} from '@/components/ui/tooltip'
import {Switch} from "@/components/ui/motion-switch.tsx";
import {Info, InfoIcon} from "lucide-react";

export default function SettingsApp() {
    const theme = useColorMode();

    return (
        <div className="relative w-full h-full overflow-hidden bg-background">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <ColorBends
                    rotation={90}
                    speed={0.15}
                    colors={
                        theme.resolvedColorMode === "light"
                            ? ["#9d95cf", "#827582"]
                            : ["#0f0730", "#090209"]
                    }
                    autoRotate={0}
                    scale={1}
                    frequency={1.2}
                    warpStrength={0.9}
                    mouseInfluence={0}
                    parallax={0}
                    noise={0.15}
                    iterations={1}
                    intensity={1}
                    bandWidth={2}
                />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full h-full px-4 py-4">
                <Tabs className="flex flex-col gap-3">
                    {/* Tabs */}
                    <div
                        className="w-fit rounded-md border border-transparent bg-background shadow-sm dark:border-input dark:bg-input/30">
                        <TabsList>
                            <TabsTrigger value="config" className="text-md">
                                General
                            </TabsTrigger>
                            <TabsTrigger value="theme" className="text-md">
                                Theme
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    {/* Tab content */}
                    <TabsContents
                        className="rounded-md border border-transparent bg-background shadow-sm dark:border-input dark:bg-input/30">
                        <TabsContent value="config">
                            <div className="flex h-[93vh] flex-col gap-6 p-5">
                                {/* General */}
                                <section className="flex flex-col gap-4">
                                    <div>
                                        <h1 className="text-2xl font-semibold">
                                            General settings
                                        </h1>
                                    </div>

                                    <div className="h-px w-full bg-border"/>

                                    <div className="flex items-center justify-between gap-4">
                                        <div className="flex flex-col gap-1">

                                            <div className="flex items-center gap-2">

                                                <Label htmlFor="single-instance"> Enable single instance mode </Label>

                                                <Tooltip>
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
                                                            <p> Faster performance, but uses more RAM.</p>
                                                        </div>
                                                    </TooltipContent>
                                                </Tooltip>

                                            </div>
                                            <p className="text-sm text-muted-foreground"> Prevent multiple instances
                                                of DescShot from running. </p>
                                        </div>

                                        <Switch
                                            id="single-instance"
                                            size="md"
                                            aria-label="Enable single instance mode"
                                        />
                                    </div>
                                </section>

                                {/* Buttons */}
                                <section className="flex flex-col gap-4">
                                    <div>
                                        <h2 className="text-xl font-semibold">
                                            Buttons
                                        </h2>
                                    </div>

                                    <div className="h-px w-full bg-border"/>

                                    <Accordion>
                                        <div className="flex flex-col gap-1">
                                            <AccordionItem>
                                                <div
                                                    className="border px-1.5 border-transparent rounded-md bg-background dark:border-input dark:bg-input/30 shadow-sm">
                                                    <AccordionButton>Save</AccordionButton>
                                                    <AccordionPanel>
                                                        <div>Save button settings</div>
                                                    </AccordionPanel>
                                                </div>
                                            </AccordionItem>

                                            <AccordionItem>
                                                <div
                                                    className="border px-1.5 border-transparent rounded-md bg-background dark:border-input dark:bg-input/30 shadow-sm">

                                                    <AccordionButton>Copy</AccordionButton>
                                                    <AccordionPanel>
                                                        <div>Copy button settings</div>
                                                    </AccordionPanel>
                                                </div>
                                            </AccordionItem>
                                        </div>
                                    </Accordion>
                                </section>
                            </div>
                        </TabsContent>

                        <TabsContent value="theme">
                            <div className="flex h-[93vh] items-center justify-center p-5">
                                <span className="text-2xl font-semibold">
                                    Under construction
                                </span>
                            </div>
                        </TabsContent>
                    </TabsContents>
                </Tabs>
            </div>
        </div>
    );
}
