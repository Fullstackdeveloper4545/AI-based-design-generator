"use client";

import { useState } from "react";
import {
  FaStar,
  FaBell,
  FaMusic,
  FaFileAlt,
  FaChartLine,
  FaShoppingCart,
  FaCogs,
  FaWallet,
  FaGamepad,
  FaHeart,
  FaUsers,
  FaCamera,
  FaClock,
  FaPlus,
  FaChevronDown,
  FaChevronUp,
  FaFacebook,
  FaInstagram,
  FaAirbnb,
  FaTwitch,
  FaLyft,
  FaFacebookMessenger,
  FaBitcoin,
  FaRobot,
} from "react-icons/fa";
import { MdDirectionsBike } from "react-icons/md";
import Image from "next/image";

interface SidebarProps {
  featureTypes: string[];
  onSelectType: (type: string) => void;
  closeFeaturesModal: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  featureTypes,
  onSelectType,
  closeFeaturesModal,
}) => {
  const [showSocials, setShowSocials] = useState(false);
  const socials = [
    "Messenger",
    "Airbnb",
    "Instagram",
    "Facebook",
    "Tinder",
    "twitch",
    "Lyft",
    "Online Bike",
    "ChatGPT",
    "Crypto Wallet App",
    "AI Image Generator App",
  ];

  const categories = [
    { name: "Tinder", icon: <FaTinder /> },
    { name: "Facebook", icon: <FaFacebook /> },
    { name: "Instagram", icon: <FaInstagram /> },
    { name: "twitch", icon: <FaTwitch /> },
    { name: "Airbnb", icon: <FaAirbnb /> },
    { name: "Suggested", icon: <FaStar /> },
    { name: "Admin Console", icon: <FaCogs /> },
    { name: "Alerts & Notifications", icon: <FaBell /> },
    { name: "Audio & Music", icon: <FaMusic /> },
    { name: "Content", icon: <FaFileAlt /> },
    { name: "Customer Insight", icon: <FaChartLine /> },
    { name: "Ecommerce", icon: <FaShoppingCart /> },
    { name: "Essentials", icon: <FaWallet /> },
    { name: "Games", icon: <FaGamepad /> },
    { name: "Healthcare Compliance", icon: <FaHeart /> },
    { name: "Integrations", icon: <FaUsers /> },
    { name: "Inventory Management", icon: <FaCamera /> },
    { name: "Order Management", icon: <FaClock /> },
    { name: "Lyft", icon: <FaLyft /> },
    { name: "Messenger", icon: <FaFacebookMessenger /> },
    { name: "Online Bike", icon: <MdDirectionsBike /> },
    { name: "AI", icon: <FaRobot /> },

    {
      name: "ChatGPT",
      icon: (
        <Image
          src="/icon_chatgpt.svg"
          alt="ai icon"
          width={20}
          height={20}
          priority
        />
      ),
    },
    { name: "Crypto Wallet App", icon: <FaBitcoin /> },
    {
      name: "AI Image Generator App",
      icon: (
        <Image
          src="/ai_icon.svg"
          alt="ai icon"
          width={20}
          height={20}
          priority
        />
      ),
    },
  ];

return (
  <div className="bg-[#2C2C2C] h-[100%] p-1 pt-1 w-64 text-white flex flex-col justify-between relative">
    <div className="flex-grow overflow-y-auto relative">
      <div className="sticky top-0 bg-[#2C2C2C] z-10 p-1">
        <button
          onClick={closeFeaturesModal}
          className="border-2 border-gray-500 text-gray-300 px-3 py-2 rounded-md hover:bg-gray-700 transition"
        >
          {"< Back"}
        </button>
      </div>
      <div className="space-y-2 mt-2">
        {featureTypes
          .filter((type) => !socials.includes(type))
          .map((type, index) => (
            <p
              key={index}
              className="flex items-center space-x-3 p-3 hover:bg-[#257CA8] hover:font-bold rounded-md cursor-pointer transition-all duration-200"
              onClick={() => onSelectType(type)}
            >
              <span className="text-xl">
                {categories.find((cat) => cat.name === type)?.icon || (
                  <FaStar />
                )}
              </span>
              <span className="text-sm font-medium flex-grow">{type}</span>
            </p>
          ))}
        <div className="border-b border-white my-2"></div> {/* Border line */}
        <div>
          <button
            className="w-full flex items-center space-x-3 p-2 hover:bg-[#257CA8] rounded-md cursor-pointer transition-all duration-200"
            onClick={() => setShowSocials(!showSocials)}
          >
            <span className="w-full flex items-center">
              <FaPlus className="mr-2" /> Apps
            </span>
            {showSocials ? <FaChevronUp /> : <FaChevronDown />}
          </button>
          {showSocials && (
            <div className="space-y-2 mt-2">
              {socials.map((social, index) => (
                <p
                  key={index}
                  className="flex items-center space-x-3 p-2 hover:bg-[#257CA8] hover:font-bold rounded-md cursor-pointer transition-all duration-200"
                  onClick={() => onSelectType(social)}
                >
                  <span className="text-xl">
                    {categories.find((cat) => cat.name === social)?.icon || (
                      <FaStar />
                    )}
                  </span>
                  <span className="text-sm font-medium flex-grow">
                    {social}
                  </span>
                </p>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);
};

function FaTinder() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      x="0px"
      y="0px"
      width="20"
      height="20"
      viewBox="0 0 50 50"
    >
      <path
        fill="white"
        d="M25,48C13.225,48,5,39.888,5,28.271c0-6.065,3.922-12.709,9.325-15.797c0.151-0.086,0.322-0.132,0.496-0.132 c0.803,0,1.407,0.547,1.407,1.271c0,1.18,0.456,3.923,1.541,5.738c4.455-1.65,9.074-5.839,7.464-16.308 c-0.008-0.051-0.012-0.102-0.012-0.152c0-0.484,0.217-0.907,0.579-1.132c0.34-0.208,0.764-0.221,1.14-0.034 C31.173,3.808,45,11.892,45,28.407C45,39.394,36.215,48,25,48z M26.052,3.519c0.003,0.001,0.005,0.002,0.008,0.004 C26.057,3.521,26.055,3.52,26.052,3.519z"
      ></path>
    </svg>
  );
}

export default Sidebar;
