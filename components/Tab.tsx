import {ReactNode, useState} from "react";

interface Tab {
    id: string | number;
    label: string;
    content: ReactNode;
}

interface TabsProps {
    tabs: Tab[];
    defaultTabId?: string | number;
}

export const CardTabs = ({ tabs, defaultTabId }: TabsProps) => {
    const [activeTabId, setActiveTabId] = useState(defaultTabId ?? tabs[0].id);

    const activeTab = tabs.find(tab => tab.id === activeTabId);

    return (
        <div className="flex flex-col">
            <div className="flex gap-2 border-b mb-4">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTabId(tab.id)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg
              ${activeTabId === tab.id
                            ? "bg-primary text-white"
                            : "text-gray-500 hover:text-gray-800"
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div>
                {activeTab?.content}
            </div>
        </div>
    );
};