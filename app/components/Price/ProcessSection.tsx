import React, { useState } from "react";
import { motion } from "framer-motion";

// interface Tab {
//   id: number;
//   span: string;
//   label: string;
//   content: string;
//   imageUrl: string;
// }

// interface ProcessSectionProps {
//   tabsData: Tab[];
// }

const tabsData = [
  {
    id: 1,
    label: "Describe your software",
    content: "It doesn ' t matter if you re a professional or not.",
    imageUrl: "/images/Group 190.png",
    span: "Discover & define",
  },
  {
    id: 2,
    label: "Select the best template",
    content: "Features included.",
    imageUrl: "/images/Group 199.png",
    span: "Create visuals",
  },
  {
    id: 3,
    label: "Customize all features",
    content: "Something else?",
    imageUrl: "/images/Group 200.png",
    span: "Develop & construct",
  },
  {
    id: 4,
    label: "Select the service",
    content: "As you wish.",
    imageUrl: "/images/Group 201.png",
    span: "Test & train ",
  },
  {
    id: 5,
    label: "Decide the timeline.",
    content: "Will a week be enough?",
    imageUrl: "/images/Group 203.png",
  },
  {
    id: 6,
    label: "Select the plan.",
    content: "We love planning.",
    imageUrl: "/images/Group 205.png",
  },
  {
    id: 7,
    label: "View your plan.",
    content: "How much?",
    imageUrl: "/images/Group 206.png",
  },
];

const ProcessSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState(tabsData[0].id);

  const showPrevTab = () => {
    setActiveTab((prevTab) =>
      prevTab === 1 ? tabsData.length - 1 : prevTab - 1
    );
  };

  const showNextTab = () => {
    setActiveTab((prevTab) =>
      prevTab === tabsData.length - 1 ? 1 : prevTab + 1
    );
  };

  return (
    <div className="flex_tabs ">
      <div className="md:1/8 lg:w-1/6 tab_price nomobile">
        {tabsData.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-black dark:text-white inter w-full text-left p-4 relative inline-block border-b-2 border-transparent focus:border-gray-500 transition duration-300 ${
              activeTab === tab.id ? "text-gray-500" : ""
            }`}
          >
            <span
              className="font-normal"
              style={{ display: "block", fontSize: ".8rem" }}
            >
              {tab.span}
            </span>{" "}
            {tab.label}
          </button>
        ))}
      </div>

      <div
        className="md:1/8 lg:w-1/6 tab_price yesmobile"
        style={{ position: "relative" }}
      >
        <div className="mobilebut ">
          {activeTab !== 1 && (
            <button
              className="text-black dark:text-white"
              style={{ fontSize: "1.6rem" }}
              onClick={showPrevTab}
            >
              &larr;
            </button>
          )}

          {tabsData.map(
            (tab) =>
              tab.id === activeTab && (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-black dark:text-white inter w-full text-left p-4 relative inline-block border-b-2 border-transparent focus:border-gray-500 transition duration-300 ${
                    activeTab === tab.id ? "text-gray-500" : ""
                  }`}
                >
                  <span
                    className="font-normal"
                    style={{ display: "block", fontSize: ".8rem" }}
                  >
                    {tab.span}
                  </span>{" "}
                  {tab.label}
                </button>
              )
          )}

          <button
            className="text-black dark:text-white"
            style={{ fontSize: "1.6rem" }}
            onClick={showNextTab}
          >
            &rarr;
          </button>
        </div>
      </div>

      <div className="lg:w-5/6 p-4 info_price">
        {tabsData.map((tab) => (
          <motion.div
            key={tab.id}
            initial={{ opacity: 0 }}
            animate={activeTab === tab.id ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{ display: activeTab === tab.id ? "block" : "none" }} // Скрываем элементы без анимации
          >
            <h2 className="text-xl font-semibold text-black dark:text-white">
              <span
                className="font-normal"
                style={{ display: "block", fontSize: ".8rem" }}
              >
                {tab.span}
              </span>{" "}
              {tab.label}
            </h2>
            <p className="text-black dark:text-white">{tab.content}</p>
            <img src={tab.imageUrl} alt={tab.label} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProcessSection;
