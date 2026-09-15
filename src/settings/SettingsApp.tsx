import {
    Tabs,
    TabsContent,
    TabsContents,
    TabsList,
    TabsTrigger
} from "@/components/animate-ui/components/animate/tabs.tsx";
import ColorBends from "../../components/ColorBends.tsx";
import {useColorMode} from "@/setup/providers/ColorModeProvider.tsx";
import {
    Accordion,
    AccordionButton,
    AccordionItem,
    AccordionPanel
} from "@/components/animate-ui/components/headless/accordion.tsx";
import SplitText from "../../components/SplitText.tsx";

export default function SettingsApp() {
    let theme = useColorMode()

    return (

        <div className="bg-background w-full h-full px-4">
            <div className="absolute inset-0 z-0">
                {/*<ColorBends*/}
                {/*    rotation={90}*/}
                {/*    speed={0.15}*/}
                {/*    colors={theme.resolvedColorMode === "light" ? ["#9d95cf", "#827582"] : ["#0f0730", "#090209"]}*/}
                {/*    autoRotate={0}*/}
                {/*    scale={1}*/}
                {/*    frequency={1.2}*/}
                {/*    warpStrength={0.9}*/}
                {/*    mouseInfluence={0}*/}
                {/*    parallax={0}*/}
                {/*    noise={0.15}*/}
                {/*    iterations={1}*/}
                {/*    intensity={1.5}*/}
                {/*    bandWidth={2}*/}
                {/*/>*/}
            </div>
            <Tabs>
                <div
                    className="border border-transparent rounded-md bg-background dark:border-input dark:bg-input/30 shadow-sm w-fit ">
                    <TabsList>
                        <TabsTrigger value="config" className="text-md">General</TabsTrigger>
                        <TabsTrigger value="theme" className="text-md">Theme</TabsTrigger>
                    </TabsList>
                </div>
                <TabsContents
                    className="border border-transparent rounded-md bg-background dark:border-input dark:bg-input/30 shadow-sm">
                    <TabsContent value="config">
                        <div className="p-4 h-[93vh] flex flex-col gap-2">

                            <div className="text-2xl font-semibold"> General settings</div>
                            <hr/>
                            <div/>

                            <h1 className="text-xl font-semibold text-left">Buttons</h1>
                            <hr/>
                            <Accordion>
                                <div className="flex flex-col gap-1">
                                    <AccordionItem>
                                        <div
                                            className="border px-2 border-transparent rounded-md bg-background dark:border-input dark:bg-input/30 shadow-sm">
                                            <AccordionButton>Save</AccordionButton>
                                            <AccordionPanel>
                                                <div>Save button settings</div>
                                            </AccordionPanel>
                                        </div>
                                    </AccordionItem>

                                    <AccordionItem>
                                        <div
                                            className="border px-2 border-transparent rounded-md bg-background dark:border-input dark:bg-input/30 shadow-sm">

                                            <AccordionButton>Copy</AccordionButton>
                                            <AccordionPanel>
                                                <div>Copy button settings</div>
                                            </AccordionPanel>
                                        </div>
                                    </AccordionItem>
                                </div>
                            </Accordion>

                            <br/>
                            <h1 className="text-xl font-semibold text-left">Buttons</h1>
                            <hr/>
                            <Accordion>
                                <AccordionItem>
                                    <AccordionButton>Save</AccordionButton>
                                    <AccordionPanel>
                                        <div>Save button settings</div>
                                    </AccordionPanel>
                                </AccordionItem>

                                <AccordionItem>

                                    <AccordionButton>Copy</AccordionButton>
                                    <AccordionPanel>
                                        <div>Copy button settings</div>
                                    </AccordionPanel>
                                </AccordionItem>
                            </Accordion>
                        </div>


                    </TabsContent>
                    <TabsContent value="theme">
                        <div className="p-4 h-[93vh] text-2xl font-semibold">
                            Under construction
                        </div>
                    </TabsContent>
                </TabsContents>
            </Tabs>
        </div>
    );
}