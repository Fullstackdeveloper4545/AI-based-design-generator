import Image from "next/image";
import React from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "../../store/userStore"; 

interface HeaderProps {
  toggleTemplatesModal: () => void;
  toggleAppModal: () => void;
  isTemplatesModalOpen: boolean;
  isAppModalOpen: boolean;
}

export default function Header({
  toggleTemplatesModal,
  toggleAppModal,
  isTemplatesModalOpen,
  isAppModalOpen,
}: HeaderProps) {
  const router = useRouter();
  const user = useUserStore((state) => state.user); 

  const buttonBgTemplates: string = isTemplatesModalOpen
    ? "bg-[#6E6E6E]"
    : "bg-[#3C3C3C]";
  const buttonBgApp: string = isAppModalOpen ? "bg-[#3C3C3C]" : "bg-[#3C3C3C]";

  const toProfile = () => {
    router.push("/profile");
  };

  const toBuildCards = () => {
    router.push("/projects");
  };

  return (
    <header className="bg-[#1A1A1A] flex items- justify-between">
      <div className="flex-grow">
        <div className="bg-zinc-900	rounded-br-2xl px-4 py-1 flex items-center text-gray-300 text-sm w-fit max-w-[1100px]">
          {/* Templates Button */}
          <div className={`py-1 px-2 ${buttonBgTemplates}`}>
            <span>Templates</span>
            <button onClick={toggleTemplatesModal}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-400 ml-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {/* App Button */}
          <div className={`py-1 px-2 ml-4 ${buttonBgApp}`}>
            <span>Platform</span>
            <button onClick={toggleAppModal}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-400 ml-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {/* Pricing Button (Commented Out) */}
          {/* <div className={`py-1 px-2 ml-4 ${buttonBgPricing}`}>
            <span>Pricing</span>
            <button onClick={togglePricingModal}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 text-gray-400 ml-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div> */}
        </div>
      </div>

      <div className="flex items-center space-x-5">
        <button
          onClick={toBuildCards}
          className="text-gray-300 hover:text-blue-400"
        >
          <Image src="/Group 2.png" alt="Grid Icon" width={22} height={22} />
        </button>
        {/* <button className="text-gray-300 hover:text-blue-400">
          <Image src="/Vector.png" alt="Help Icon" width={22} height={22} />
        </button> */}
        <button
          onClick={toProfile}
          className="w-10 h-10 m-1 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold z-10"
        >
          {user?.name[0]}
        </button>
      </div>
    </header>
  );
}
