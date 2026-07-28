import {Config} from "../../src-tauri/bindings/Config";
import {useState} from "react";

interface SetupProps {
    initialConfig: Config;
    onComplete: (finalConfig: Config) => Promise<void>;
}

export function Setup({initialConfig, onComplete}: SetupProps) {
    const [step, setStep] = useState<number>(0);

    return (<div className="bg-gray-950 text-gray-50 flex flex-col h-screen p-5 items-center">
        <div className="flex flex-col gap-2 justify-center items-center h-full">
            <h1>Welcome to Descshot</h1>
            <p>Current step: {step}</p>
        </div>
        <div className="flex gap-4 w-full justify-between">
            <button onClick={() => setStep(step - 1)} className="px-10 py-2 rounded-md bg-gray-900">Back</button>
            <div className="flex gap-4">
                <button onClick={() => setStep(step + 1)} className="px-10 py-2 rounded-md bg-gray-900">Next</button>
                <button onClick={async () => {
                    await onComplete(initialConfig);
                }} className="px-10 py-2 rounded-md bg-gray-900">Finish
                </button>
            </div>
        </div>
    </div>)
}