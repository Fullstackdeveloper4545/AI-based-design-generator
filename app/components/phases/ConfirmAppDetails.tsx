"use client"; 

import React, { useState } from "react";
import DatePicker from "react-datepicker"; 
import "react-datepicker/dist/react-datepicker.css"; 

interface AppDetails {
  PhoneValue: string;
  DesktopValue: string;
}

interface ConfirmAppDetailsProps {
  setAppDetails: React.Dispatch<React.SetStateAction<AppDetails>>;
}

const ConfirmAppDetails: React.FC<ConfirmAppDetailsProps> = ({setAppDetails}) => {
  const [isToggled, setIsToggled] = useState(false); 
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [showCalendar, setShowCalendar] = useState(false); 
  const [smartphoneType, setSmartphoneType] = useState("");
  const [DesktopType, setDesktopType] = useState(""); 


  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);


  const toggleButton = () => {
    setIsToggled((prev) => !prev); 
  };

  const handleArrowClick = () => {
    setShowCalendar(!showCalendar); 
  };


  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date); 
    setShowCalendar(false); 
  };

  const handleSmartphoneTypeChange = (type: string) => {
    setSmartphoneType(type);
    setAppDetails((prevDetails) => ({
      ...prevDetails,
      PhoneValue: type,
    }));
  };

  const handleDesktopTypeChange = (type: string) => {
    setDesktopType(type);
    setAppDetails((prevDetails) => ({
      ...prevDetails,
      DesktopValue: type,
    }));
  };

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return date.toLocaleDateString("en-US", options); 
  };

  const isToday = selectedDate?.toDateString() === today.toDateString();
  const isTomorrow = selectedDate?.toDateString() === tomorrow.toDateString();

  const displayDate = selectedDate
    ? `${formatDate(selectedDate)}${
        isToday ? " (Today)" : isTomorrow ? " (Tomorrow)" : ""
      }`
    : `${formatDate(today)} (Today)`;

  return (
    <div className="mb-10">
      <h1 className="text-black font-hoves text-[32px] font-normal leading-[47.12px] text-left">
        Confirm App Details
      </h1>
      <div className="flex items-center justify-between mt-4">
        <p className="text-[20px]" style={{ color: "#9BA7B1" }}>
          Changing deliverable details will affect the price and timeline.
        </p>

        {/* <div className="flex items-center gap-2" style={{ color: "#9BA7B1" }}>
          <span className="text-[20px]">Advanced</span>

          <button
            onClick={toggleButton}
            className={`w-10 h-6 p-1  rounded-full flex items-center justify-${
              isToggled ? "end" : "start"
            }
                ${
                  isToggled ? "bg-[#2f4a73]" : "bg-gray-300"
                } transition-all duration-300`}
            style={{ color: "#9BA7B1" }}
          >
            <div
              className={`w-4 h-4 rounded-full bg-white transition-all duration-300 `}
            ></div>
          </button>
        </div> */}
      </div>

      {/* <div className="mt-4 flex flex-col items-end relative">
        <p className="text-[20px] font-semibold" style={{ color: "#2C2C2C" }}>
          Expected kick-off date
        </p>

        <div className="flex items-center gap-2">
          <span className="text-[18px]" style={{ color: "#9BA7B1" }}>
            {displayDate}
          </span>

          <button
            onClick={handleArrowClick}
            className="text-sm font-bold"
            style={{ color: "#9BA7B1" }}
          >
            {showCalendar ? "↑" : "↓"}
          </button>
        </div>

        {showCalendar && (
          <DatePicker
            selected={selectedDate}
            onChange={handleDateChange}
            inline
          />
        )}
      </div> */}

      {/* <div className="mt-4 w-full">
        <h4 className="font-inter text-[26px] text-black">Devices</h4>

        <div>
          <p className="mt-8 text-lg font-semibold text-[24px] text-black">
            Smartphone
          </p>

          <div className="flex gap-4 mb-4 justify-center">
            <button
              onClick={() => handleSmartphoneTypeChange("android")}
              className={`w-full h-[44px] rounded-[10px] font-medium text-sm border flex items-center justify-center gap-2 transition ${
                smartphoneType === "android"
                  ? "bg-[#2f4a73] text-white border-[#2f4a73]"
                  : "bg-white text-gray-800 border-gray-300"
              }`}
            >
              <span
                className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                  smartphoneType === "android"
                    ? "bg-[#2f4a73] border-white"
                    : "border-black"
                }`}
              >
                {smartphoneType === "android" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              Android
            </button>

            <button
              onClick={() => handleSmartphoneTypeChange("ios")}
              className={`w-full h-[44px] rounded-[10px] font-medium text-sm border flex items-center justify-center gap-2 transition ${
                smartphoneType === "ios"
                  ? "bg-[#2f4a73] text-white border-[##2f4a73]"
                  : "bg-white text-gray-800 border-gray-300"
              }`}
            >
              <span
                className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                  smartphoneType === "ios"
                    ? "bg-[#2f4a73] border-white"
                    : "border-black"
                }`}
              >
                {smartphoneType === "ios" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              iOS
            </button>
          </div>
        </div>

        <div>
          <p className="mt-4 text-lg font-semibold text-[24px] text-black">
            Desktop
          </p>
          <div className="flex gap-4 mb-4 justify-center">
            <button
              onClick={() => handleDesktopTypeChange("Web")}
              className={`w-full h-[44px] rounded-[10px] font-medium text-sm border flex items-center justify-center gap-2 transition ${
                DesktopType === "Web"
                  ? "bg-[#2f4a73] text-white border-[#2f4a73]"
                  : "bg-white text-gray-800 border-gray-300"
              }`}
            >
              <span
                className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                  DesktopType === "Web"
                    ? "bg-[#2f4a73] border-white"
                    : "border-black"
                }`}
              >
                {DesktopType === "Web" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              Web
            </button>

            <button
              onClick={() => handleDesktopTypeChange("macOS")}
              className={`w-full h-[44px] rounded-[10px] font-medium text-sm border flex items-center justify-center gap-2 transition ${
                DesktopType === "macOS"
                  ? "bg-[#2f4a73] text-white border-[#2f4a73]"
                  : "bg-white text-gray-800 border-gray-300"
              }`}
            >
              <span
                className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                  DesktopType === "macOS"
                    ? "bg-[#2f4a73] border-white"
                    : "border-black"
                }`}
              >
                {DesktopType === "macOS" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              macOS
            </button>
          </div>

          <div className="w-full flex gap-4 mb-4 justify-center">
            <button
              onClick={() => handleDesktopTypeChange("windows")}
              className={`w-full h-[44px] rounded-[10px] font-medium text-sm border flex items-center justify-center gap-2 transition ${
                DesktopType === "windows"
                  ? "bg-[#2f4a73] text-white border-[#2f4a73]"
                  : "bg-white text-gray-800 border-gray-300"
              }`}
            >
              <span
                className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                  DesktopType === "windows"
                    ? "bg-[#2f4a73] border-white"
                    : "border-black"
                }`}
              >
                {DesktopType === "windows" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              windows
            </button>

            <button
              onClick={() => handleDesktopTypeChange("watchOS")}
              className={`w-full h-[44px] rounded-[10px] font-medium text-sm border flex items-center justify-center gap-2 transition ${
                DesktopType === "watchOS"
                  ? "bg-[#2f4a73] text-white border-[#2f4a73]"
                  : "bg-white text-gray-800 border-gray-300"
              }`}
            >
              <span
                className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                  DesktopType === "watchOS"
                    ? "bg-[#2f4a73] border-white"
                    : "border-black"
                }`}
              >
                {DesktopType === "watchOS" && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              watchOS
            </button>
          </div>
          <div className=" flex gap-4 mb-4 justify-center">
            <button
              onClick={() => handleDesktopTypeChange("mobile site ")}
              className={`w-full h-[44px] rounded-[10px] font-medium text-sm border flex items-center justify-center gap-2 transition ${
                DesktopType === "mobile site "
                  ? "bg-[#2f4a73] text-white border-[#2f4a73]"
                  : "bg-white text-gray-800 border-gray-300"
              }`}
            >
              <span
                className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                  DesktopType === "mobile site "
                    ? "bg-[#2f4a73] border-white"
                    : "border-black"
                }`}
              >
                {DesktopType === "mobile site " && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>
              mobile site
            </button>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default ConfirmAppDetails;