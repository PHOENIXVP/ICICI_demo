import React, { useState } from "react";

const Tabs = ({
  defaultActiveKey,
  tabs,
  conClassName = "flex-col",
  tabsConClass = "flex overflow-x-auto border-b border-gray-200",
  tabClassName = "py-2 px-4 font-medium text-sm border-b-2 cursor-pointer",
  activeTabClassName = "border-blue-500 text-blue-600",
  inactiveTabClassName = "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300",
  disabledTabClassName = "text-gray-400 cursor-not-allowed",
  contentClassName = "p-4",
}) => {
  const [activeTab, setActiveTab] = useState(defaultActiveKey);

  return (
    <div className={`flex ${conClassName}`}>
      <div className={tabsConClass}>
        {tabs.map((tab) => (
          <button
            key={tab.eventKey}
            onClick={() => !tab.disabled && setActiveTab(tab.eventKey)}
            className={`${tabClassName} ${
              tab.disabled
                ? disabledTabClassName
                : activeTab === tab.eventKey
                ? activeTabClassName
                : inactiveTabClassName
            }`}
            disabled={tab.disabled}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div className={`${contentClassName} ease duration-150`}>
        {tabs.find((tab) => tab.eventKey === activeTab)?.content}
      </div>
    </div>
  );
};

export default Tabs;
