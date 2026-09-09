import { useEffect, useState } from "react";
import Form, { IChangeEvent } from "@rjsf/core";
import { invoke } from "@tauri-apps/api/core";
import { customizeValidator } from "@rjsf/validator-ajv8";
import { configSchema, configUiSchema, type Config, type EditableConfig } from "./configSchema";
export const configValidator = customizeValidator<EditableConfig>();

function toFormData(config: Config): EditableConfig {
    const { buttons, onboarding_complete, ...rest } = config;
    return rest;
}

export default function ConfigTab() {
    const [config, setConfig] = useState<Config | null>(null);
    const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

    useEffect(() => {
        invoke<Config>("get_config").then(setConfig).catch(console.error);
    }, []);

    if (!config) return <div className="settings-loading">Loading…</div>;

    const handleSubmit = async ({ formData }: IChangeEvent<EditableConfig>) => {
        if (!formData) return;
        const next: Config = { ...config, ...formData };
        setConfig(next);
        setStatus("saving");
        try {
            await invoke("update_config", { config: next });
            setStatus("saved");
        } catch (err) {
            console.error(err);
            setStatus("error");
        }
    };

    return (
        <div className="config-tab">
            <Form<EditableConfig>
                schema={configSchema}
                uiSchema={configUiSchema}
                formData={toFormData(config)}
                validator={configValidator}
                onSubmit={handleSubmit}
            >
                <button type="submit">Save</button>
            </Form>
            {status === "saving" && <p>Saving…</p>}
            {status === "saved" && <p>Saved.</p>}
            {status === "error" && <p>Failed to save — check the console.</p>}
        </div>
    );
}