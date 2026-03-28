import { TabBarProps } from "@/types/basic_components/tab_bar";
import Dropdown from "./dropdown";
import { ColorVariant, VARIANT_COLORS } from "@/types/theme/color_variants";

export default function TabBar(props: TabBarProps) {
  let selectedTab = props.selectedTab;
  if (selectedTab >= props.tabs.length || selectedTab < 0) selectedTab = 0;
  const currentTab = props.tabs[selectedTab];

  const color = VARIANT_COLORS[props.colorVariant ?? ColorVariant.DEFAULT];

  return (
    <div>
      <div className="grid grid-cols-1 sm:hidden">
        {/* Use an "onChange" listener to redirect the user to the selected tab URL. */}
        <Dropdown
          values={props.tabs.map((tab) => tab.name)}
          openToRight={true}
          title={currentTab.name}
          onSelect={props.onSelect}
        />
      </div>
      <div className="hidden sm:block">
        <div className="border-b border-gray-200 dark:border-white/10">
          <nav aria-label="Tabs" className="-mb-px flex space-x-8">
            {props.tabs.map((tab, i) => (
              <span
                key={tab.name}
                data-cy={`tab-${tab.name.toLowerCase().replace(/\s+/g, "-")}`}
                aria-current={i == selectedTab ? "page" : undefined}
                onClick={() => props.onSelect(i)}
                className={`${
                  i == selectedTab
                    ? color.text + " " + color.border
                    : "cursor-pointer border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 dark:text-gray-400 dark:hover:border-white/20 dark:hover:text-gray-300"
                }
                   group inline-flex items-center border-b-2 px-1 py-4 text-sm font-medium`}
              >
                {tab.icon && (
                  <tab.icon
                    aria-hidden="true"
                    className={`${
                      i == selectedTab
                        ? color.text
                        : "text-gray-400 group-hover:text-gray-500 dark:text-gray-500 dark:group-hover:text-gray-400"
                    }
                      mr-2 -ml-0.5 size-5`}
                  />
                )}
                <span>{tab.name}</span>
              </span>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
