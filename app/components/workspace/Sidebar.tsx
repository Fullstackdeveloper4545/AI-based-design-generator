import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useUserStore } from "../../store/userStore";
import "../project/save.css";

import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";

interface SidebarProps {
  projectName?: string;
}

export default function Sidebar({ projectName }: SidebarProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Closed by default
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };
  const user = useUserStore((state) => state.user);

  return (
    <aside
      className={`relative bg-zinc-900 h-screen text-gray-200 flex flex-col items-center transition-all duration-300 ease-in-out ${
        isSidebarOpen ? "w-25" : "w-6"
      }`}
      style={{
        width: isSidebarOpen ? "300px" : "50px",
      }}
    >
      {isSidebarOpen ? (
        <div className="flex w-full justify-start items-center p-2 bg-[#202022]">
          <Link href="/">
            <div className="flex flex-col items-center justify-center mr-4 ml-2">
              <Image src="/logo AIX.png" alt="Logo" width={64} height={32} />
            </div>
          </Link>
          <div className="ml-4">
            <span
              className={`flex justify-center items-center text-sm text-[#1D4ED8] font-light leading-5 text-center bg-[#20344F] w-[80px] h-[40px] rounded-[24px] mb-2 ${
                isSidebarOpen ? "block" : "hidden"
              }`}
            >
              Beta
            </span>
            <h1
              className={`text-sm text-[#9B9B9B] font-light leading-5 ${
                isSidebarOpen ? "block" : "hidden"
              }`}
            >
              Welcome to Artifex
            </h1>
          </div>
        </div>
      ) : (
        <Link href="/">
          <Image
            src="/logo AIX.png"
            alt="Logo"
            width={64}
            height={32}
            className="mt-2 p-2"
          />
        </Link>
      )}

      {/* <div
        className={`bg-zinc-900 py-2 flex justify-center ${
          isSidebarOpen ? "block" : "hidden"
        }`}
      >
        Project Details
      </div> */}

      <button
        onClick={toggleSidebar}
        className="absolute top-0 left-0 transform bg-zinc-900 text-white p-1 rounded-full hover:bg-[#3C3C3C] flex justify-center items-center transition-all duration-300 ease-in-out"
        style={{
          left: isSidebarOpen ? "285px" : "32px",
          top: "75px",
          zIndex: "40",
        }}
      >
        {isSidebarOpen ? (
          <IoIosArrowDropleftCircle color="white" size="25px" />
        ) : (
          <IoIosArrowDroprightCircle color="white" size="25px" />
        )}
      </button>

      <div className="sidebar-workspace overflow-y-auto w-full scrollbar-custom mt-8 p-2">
        <section
          className={`mb-6 w-full ${isSidebarOpen ? "block" : "hidden"}`}
        >
          {user ? (
            <Link className="flex-1" href="/projects">
              <button className="gradient-button text-sm rounded-md font-medium py-2 px-4 shadow-md hover:bg-[#000000] mb-2 w-full">
                Projects
              </button>
            </Link>
          ) : (
            <Link className="flex-1" href="/signup">
              <button className="gradient-button text-sm rounded-md font-medium py-2 px-4 shadow-md hover:bg-[#000000] mb-2 w-full">
                All Projects
              </button>
            </Link>
          )}
        </section>
      </div>
    </aside>
  );
}
