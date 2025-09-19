"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface FloatingActionButtonProps {
  text: string; 
  link: string; 
}

const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({ text, link }) => {

  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();

  const handleClick = () => {
    router.push(link);
  };

  return (
    <div
      className={`shimmer fixed bottom-8 right-8 transition-all duration-300 ease-in-out ${
        isHovered ? "w-auto px-6" : "w-16"
      } h-12 bg-[#2f4a73] rounded-full flex items-center justify-center shadow-lg`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      style={{ cursor: "pointer", zIndex: "40" }}
    >
      {isHovered ? (
        <span className="text-white text-lg font-medium whitespace-nowrap">
          {text}
        </span>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="white"
          className="w-6 h-6"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      )}
    </div>
  );
};

export default FloatingActionButton;
