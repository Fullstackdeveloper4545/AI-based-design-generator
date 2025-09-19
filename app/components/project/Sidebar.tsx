"use client";

import "./save.css";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useUserStore } from "../../store/userStore";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";
import { BASE_URL } from "@/app/constants/baseUrl";
import { debounce } from "lodash";

interface SidebarProps {
  projectName?: string;
  projectId?: string;
  projectDescription?: string;
}

export default function Sidebar({
  projectDescription,
  projectName,
  projectId,
}: SidebarProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };
  const user = useUserStore((state) => state.user);

  const [editedProjectName, setEditedProjectName] = useState(projectName || "");
  const [editedProjectDescription, setEditedProjectDescription] = useState(
    projectDescription || ""
  );

  useEffect(() => {
    const saveProject = debounce(async () => {
      try {
        const response = await fetch(`${BASE_URL}/projects/name/${projectId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: editedProjectName,
            description: editedProjectDescription,
          }),
        });

        if (!response.ok) {
          console.error("Failed to update project name");
        }
      } catch (error) {
        console.error("Error updating project name:", error);
      }
    }, 500); 

    saveProject();
  }, [editedProjectName, editedProjectDescription, projectId]);

  return (
    <aside
      className={`relative bg-zinc-900 h-screen text-gray-200 flex flex-col items-center transition-all duration-300 ease-in-out`}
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

      <div className="sidebar-workspace overflow-y-auto w-full scrollbar-custom m-2 p-4">
        <section
          className={`mb-6 w-full ${isSidebarOpen ? "block" : "hidden"}`}
        >
          <span
            className={`font-medium text-[#9B9B9B] mt-1 mb-1 ${
              isSidebarOpen ? "block" : "hidden"
            }`}
          >
            ID: {user?.name}
          </span>
          <div className="mt-2 space-y-2 list-none mb-2">
            <h2 className="text-start text-white text-[22px] py-1 mb-0 mt-4 font-semibold">
              Project Information
            </h2>
            <span className="text-[#9B9B9B] block font-sm text-[12px] pb-4">
              Manage your project details and settings
            </span>
            <span className="text-[#fff] block font-md text-[14px]">
              Project Name{" "}
            </span>
            <input
              type="text"
              value={editedProjectName}
              onChange={(e) => setEditedProjectName(e.target.value)}
              className="bg-[#18181b] block rounded-[8px] text-[#9B9B9B] text-sm font-medium py-3 px-4 border-[1px] border-[#858484] shadow-md hover:bg-[#000000] mb-4 w-full mt-4"
              placeholder="Project Name"
            />
            <span className="text-[#fff] block font-md text-[14px] pt-2 ">
              Project Description{" "}
            </span>
            <textarea
              value={editedProjectDescription}
              onChange={(e) => setEditedProjectDescription(e.target.value)}
              className="bg-[#18181b] block rounded-[8px] text-[#9B9B9B] text-sm font-medium py-3 px-4 border-[1px] h-[100px] border-[#858484] shadow-md hover:bg-[#000000] mb-2 w-full"
              placeholder="Project Description"
            />
          </div>

          <div className="flex space-x-2 mt-4">
            <Link className="flex-1" href="/projects">
              <button className="bg-[#fff] save-btn rounded-md text-[#1D4ED8] text-sm font-medium py-2 px-4 shadow-md mb-2 w-full">
                All Projects
              </button>
            </Link>
            <Link className="flex-1" href="/workspace">
              <button className="gradient-button text-sm rounded-md font-medium py-2 px-4 shadow-md hover:bg-[#000000] mb-2 w-full">
                <span className="font-bold text-[18px] mr-1 leading-4">+ </span> {" "} New Project
              </button>
            </Link>
          </div>
        </section>
      </div>
    </aside>
  );
}
