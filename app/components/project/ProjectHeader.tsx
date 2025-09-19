import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IProject } from "@/app/types/project";
import { templatesData } from "../Templates/templatesData";

interface ProjectHeaderProps {
  projectData: IProject;
  userName: string ;
}

const ProjectHeader = ({ projectData, userName }: ProjectHeaderProps ) => {

  return (
    <header className="bg-[#1A1A1A] flex items- justify-between">
      <div className="flex-grow">
        <div className="bg-zinc-900	shadow-md rounded-br-2xl px-4 py-1 flex items-center text-gray-300 text-sm w-fit max-w-[1100px]">
          <div className="py-1 px-2">
            <span>{projectData.baseTemplate.title} Template</span>
          </div>
          <div className="py-1 px-2 ml-4">
            <span>{projectData.platforms[0] || "Mobile"}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-5">
        <Link href="/projects" className="text-gray-300 hover:text-blue-400">
          <Image src="/Group 2.png" alt="Grid Icon" width={22} height={22} />
        </Link>
        {/* <button className="text-gray-300 hover:text-blue-400">
          <Image src="/Vector.png" alt="Help Icon" width={22} height={22} />
        </button> */}
        {/* <button className="text-gray-300 hover:text-blue-400">
          <Image src="/Group 1.png" alt="Rocket Icon" width={22} height={22} />
        </button> */}
        <Link
          href="/profile"
          className="w-10 h-10 m-1 bg-pink-500 text-white rounded-full flex items-center justify-center font-bold z-10"
        >
          {userName[0]}
        </Link>
      </div>
    </header>
  );
};

export default ProjectHeader;
