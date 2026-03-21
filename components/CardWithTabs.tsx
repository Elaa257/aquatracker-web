import { useState } from "react";
import { Card } from "./Card";
import TabBar from "@/components/basic/tab_bar";
import { CardWithTabsProps } from "@/types/components/card_props";

export const CardWithTabs = ({
  tabs,
  defaultTab = 0,
  colorVariant,
  className = "",
}: CardWithTabsProps) => {
  const [selectedTab, setSelectedTab] = useState(defaultTab);

  return (
    <Card className={`p-0 overflow-hidden w-full lg:max-w-4xl ${className}`}>
      <TabBar
        tabs={tabs.map(({ name, icon }) => ({ name, icon }))}
        selectedTab={selectedTab}
        onSelect={setSelectedTab}
        colorVariant={colorVariant}
      />

      {/* Content */}
      <div>{tabs[selectedTab]?.content}</div>
    </Card>
  );
};
