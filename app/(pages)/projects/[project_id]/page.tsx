"use client";

import { motion } from "framer-motion";
import React, { useState } from "react";
import { useParams } from "next/navigation";
import { useUserStore } from "../../../store/userStore";
import { FaPlus } from "react-icons/fa";
import Sidebar from "../../../components/project/Sidebar";
import Toolbar from "../../../components/project/Toolbar";
import FloatingActionButton from "../../../components/workspace/FloatingActionButton";

import { IProject } from "@/app/types/project";
import { BASE_URL } from "@/app/constants/baseUrl";
import { useQuery } from "@tanstack/react-query";

import ReactFlowComponent from "@/app/components/project/ReactFlowComponent";

const fetchOneProject = async (projectId: string): Promise<IProject> => {
	const response = await fetch(`${BASE_URL}/projects/${projectId}`);
	if (!response.ok) {
		throw new Error("Network response was not ok");
	}
	console.log(response);
	return response.json();
};

function OneProjects() {
	const [isFeaturesModalOpen, setFeaturesIsModalOpen] = useState(false);
	const openFeaturesModal = () => setFeaturesIsModalOpen(true);
	const closeFeaturesModal = () => setFeaturesIsModalOpen(false);

	const { user } = useUserStore();

	const params = useParams();
	const { project_id } = params;
	const projectId = Array.isArray(project_id) ? project_id[0] : project_id;

	const {
    data: projectData,
    error,
    isLoading,
    isSuccess,
  } = useQuery({
    queryKey: [`project_${project_id}`],
    queryFn: () => fetchOneProject(projectId),
  });

	if (isLoading) return <div>Loading...</div>;
	if (error) return <div>Error: {(error as Error).message}</div>;

	return (
    <>
      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          className="flex h-screen relative"
        >
          {/* sidebar */}
          <Sidebar
            projectName={projectData.name}
            projectDescription={projectData.description}
            projectId={projectData._id}
          />

          {user && (
            <ReactFlowComponent
              projectData={projectData}
              isFeaturesModalOpen={isFeaturesModalOpen}
              closeFeaturesModal={closeFeaturesModal}
              user={user}
            />
          )}

          {/* toolbar */}
          <div className="fixed right-3 bottom-14 h-4/5 w-12 bg-[#1B1B1B] flex flex-col items-center py-2 space-y-5">
            <button
              className="flex flex-col items-center rounded-md space-y-1/2 cursor-pointer p-1 group hover:bg-blue-500"
              onClick={openFeaturesModal}
            >
              <div className="text-white text-lg group-hover:scale-115 transition-transform w-[20px] h-[20px] ">
                <FaPlus />
              </div>
              <span className="text-[11px] text-white group-hover:text-white transition-colors">
                Screen
              </span>
            </button>
            {/* <Toolbar /> */}
          </div>
          <FloatingActionButton
            text="Bring it to Life"
            link={`/phases/${projectId}`}
          />
        </motion.div>
      )}
    </>
  );
}

export default OneProjects;
