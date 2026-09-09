import { useState } from "react";
import ConfigTab from "./ConfigTab";
import ThemesTab from "./ThemesTab";
import "./settings.css";

const TABS = [
    { id: "config", label: "Config" },
    { id: "themes", label: "Themes" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export default function SettingsApp() {
    const [activeTab, setActiveTab] = useState<TabId>("config");

    return (
        <div className="settings-app">
            <div className="settings-tabs" role="tablist">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        role="tab"
                        aria-selected={activeTab === tab.id}
                        className={`settings-tab ${activeTab === tab.id ? "active" : ""}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
            <div className="settings-content">
                {activeTab === "config" && <ConfigTab />}
                {activeTab === "themes" && <ThemesTab />}
            </div>
        </div>
    );
}