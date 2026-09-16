import {
    Tabs,
    TabsContent,
    TabsContents,
    TabsList,
    TabsTrigger,
} from "@/components/animate-ui/components/animate/tabs.tsx";
import ColorBends from "../../components/ColorBends.tsx";
import {useColorMode} from "@/setup/providers/ColorModeProvider.tsx";
import {GeneralSettings} from "@/settings/components/GeneralSettings.tsx";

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

            <div className="flex justify-center items-center">
                <div className="relative z-10 w-full max-w-3xl   h-full px-4 py-4 overflow-y-scroll">
                    <Tabs className="flex flex-col gap-3 h-full">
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

                        <TabsContents
                            className="rounded-md border over h-full border-transparent bg-background shadow-sm dark:border-input dark:bg-input/30">
                            <TabsContent value="config" className="h-full overflow-auto">
                                <GeneralSettings/>
                            </TabsContent>

                            <TabsContent value="theme">
                                <div className="flex items-center justify-center p-5">
                                <span className="text-2xl font-semibold">
                                    Under construction
                                </span>
                                </div>
                            </TabsContent>
                        </TabsContents>
                    </Tabs>
                </div>
            </div>
        </div>
    );
}
