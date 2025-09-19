"use client";
import Image from "next/image";
import { useState } from "react";
import Sidebar from "../../components/profile/Sidebar";
import { BASE_URL } from "@/app/constants/baseUrl";
import { useMutation, useQuery } from "@tanstack/react-query";
import { IProject } from "@/app/types/project";
import { useUserStore } from "../../store/userStore";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import useConfirm from "@/app/hooks/useConfirm";
import { formatDate } from "./utils";

const fetchUserProjects = async (userId: string): Promise<IProject[]> => {
  const response = await fetch(`${BASE_URL}/projects/user/${userId}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  console.log(response);
  return response.json();
};

async function deleteProject(projectId: string) {
  const response = await fetch(`${BASE_URL}/projects/${projectId}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error("Could not delete project");
  }
  console.log(response);
  return response.json();
}

interface Filter {
  active: boolean;
  text: string;
}

interface FilterButtonProps {
  text: string;
  active: boolean;
  id: number;
  setFilters: React.Dispatch<React.SetStateAction<Filter[]>>;
}

interface ProjectProgressProps {
  stage?: number;
}

interface ProjectCardProps {
  project: IProject;
  handleDeleteProject: (projectId: string) => void;
}

export default function BuildCards() {
  const [openConfirmDeleteModal, ConfirmDeleteModal] = useConfirm();
  const [filters, setFilters] = useState<Filter[]>([
    { active: true, text: "All" },
    { active: false, text: "Drafts" },
    { active: false, text: "Ready" },
    { active: false, text: "Paid" },
    { active: false, text: "Completed" },
  ]);

  const { user } = useUserStore();

  const {
    data: projects,
    error,
    isLoading,
    isSuccess,
  } = useQuery({
    queryKey: ["projects"],
    queryFn: () =>
      user
        ? fetchUserProjects(user.id)
        : Promise.reject(new Error("User is null")),
  });

  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: deleteProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });

  function handleDeleteProject(projectId: string) {
    openConfirmDeleteModal(() => {
      mutation.mutate(projectId);
    }, "Are you sure you want to delete this project?");
  }

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {(error as Error).message}</div>;

  return (
    <div className="bg-slate-50 h-screen">
      <div className="bg-slate-50 flex">
        <Sidebar />

        <div className="ml-[88px] w-[calc(100%-250px)] h-full flex flex-col overflow-auto">
          <Header filters={filters} setFilters={setFilters} />
          {isSuccess && (
            <main className="h-full pt-6 px-6 text-black flex flex-wrap gap-12">
              {projects.map((project: IProject) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  handleDeleteProject={handleDeleteProject}
                />
              ))}
            </main>
          )}
        </div>
      </div>
      <ConfirmDeleteModal />
    </div>
  );
}

function ProjectCard({ project, handleDeleteProject }: ProjectCardProps) {
  return (
    <div className=" relative h-52 min-w-[23rem] bg-[#F6F4FB] border-2 border-blue-900 rounded-b-[1.65rem] flex flex-col justify-between">
      <div className="pt-2 px-3 h-full flex flex-col justify-between">
        <div>
          <h2 className="text-3xl">{project?.name}</h2>
          <p className="text-xs">Last edit {formatDate(project?.lastEdit)}</p>
        </div>
        <ProjectProgress stage={project?.stage} />
        <div className="flex justify-between text-xs">
          {/* <p>Features: {project?.addedFeatures?.length}</p>
          <p>Duration: {project?.timelineConstraints}</p>
          <p>Cost: ${project?.budgetConstraints}</p> */}
        </div>
      </div>
      <div className="bg-[#586DE1] rounded-b-3xl flex justify-center items-center text-white h-9">
        <Link href={`/projects/${project._id}`}>Continue</Link>
      </div>
      <button
        onClick={() => handleDeleteProject(project._id!)}
        className=" absolute top-0 right-0 m-2"
      >
        Delete
      </button>
    </div>
  );
}

function Header({
  filters,
  setFilters,
}: {
  filters: Filter[];
  setFilters: React.Dispatch<React.SetStateAction<Filter[]>>;
}) {
  return (
    <header className="w-full h-[9.5rem] flex flex-col justify-between pt-6 px-6 border-b-2 border-blue-900">
      <h1 className="text-4xl text-black">Track Your Projects</h1>
      <div className="flex justify-between w-full">
        <div className="flex items-end text-black">
          {filters.map((filter, index) => (
            <FilterButton
              key={index}
              text={filter.text}
              active={filter.active}
              id={index}
              setFilters={setFilters}
            />
          ))}
        </div>
        <button
          className="bg-[#586DE1] rounded-md text-white px-4"
          style={{ position: "relative", right: "3%" }}
        >
          <Link href="/workspace">New Project</Link>
        </button>
      </div>
    </header>
  );
}

function FilterButton({ text, active, id, setFilters }: FilterButtonProps) {
  const handleSetFilterActive = (id: number) => {
    setFilters((prev) =>
      prev.map((filter, index) => ({
        ...filter,
        active: index === id,
      }))
    );
  };

  return (
    <button
      onClick={() => handleSetFilterActive(id)}
      className={`flex flex-col justify-center items-center rounded-t-lg bg-blue-900 w-[3.7rem] transition-all ${
        active
          ? "h-[1.875rem] text-white text-[0.750rem]"
          : "h-[1.125rem] text-gray-400 text-[0.625rem]"
      }`}
    >
      {text}
    </button>
  );
}

function ProjectProgress({ stage = 2 }: ProjectProgressProps) {
  const stages = [
    "w-[12.5%]", // 10% width for Stage 0
    "w-[36.5%]", // 25% width for Stage 1
    "w-[59.5%]", // 50% width for Stage 2
    "w-[82.5%]", // 70% width for Stage 3
    "w-[105.5%]", // 90% width for Stage 4
  ];
  const progressWidth = [
    "w-[6%]", // 10% width for Stage 0
    "w-[28.2%]", // 25% width for Stage 1
    "w-[50.3%]", // 50% width for Stage 2
    "w-[72.2%]", // 70% width for Stage 3
    "w-[94%]", // 90% width for Stage 4
  ];

  return (
    <div>
      <div className="flex flex-col gap-3 px-2">
        <div className="w-full flex justify-between z-10">
          {/* <Image src="icons/list.svg" width={25} height={25} alt="list icon" /> */}
          <ListIcon />
          <Image
            src="icons/design.svg"
            width={25}
            height={25}
            alt="design icon"
          />
          <Image
            src="icons/components.svg"
            width={25}
            height={25}
            alt="components icon"
          />
          <Image src="icons/gear.svg" width={25} height={25} alt="gear icon" />
          <Image
            src="icons/rocket.svg"
            width={25}
            height={25}
            alt="rocket icon"
          />
        </div>
        <div
          className={`${stages[stage]} h-[1px]  from-transparent via-[#586DE1] to-transparent`}
        >
          <div className="w-full flex justify-end">
            {/* <Image
              className="relative -top-12 -left-2 z-0"
              src="icons/location.svg"
              width={45}
              height={45}
              alt="location icon"
            /> */}
            <LocationIcon />
          </div>
        </div>
      </div>
      <div className={`bg-gray-300 h-[5px] w-full`}>
        <div className={`bg-[#586DE1] ${progressWidth[stage]} h-full`}></div>
      </div>
    </div>
  );
}

// prev static data -- to delete
// const projects = [
//   {
//     title: "My project 1",
//     lastEdit: "3.09.2024",
//     features: 40,
//     duration: "4 weeks",
//     cost: 5000,
//     stage: 0,
//   },
//   {
//     title: "My project 2",
//     lastEdit: "10.10.2024",
//     features: 25,
//     duration: "3 weeks",
//     cost: 3000,
//     stage: 1,
//   },
//   {
//     title: "My project 3",
//     lastEdit: "15.10.2024",
//     features: 50,
//     duration: "6 weeks",
//     cost: 7000,
//     stage: 2,
//   },
//   {
//     title: "My project 4",
//     lastEdit: "15.10.2024",
//     features: 50,
//     duration: "6 weeks",
//     cost: 7000,
//     stage: 3,
//   },
//   {
//     title: "My project 5",
//     lastEdit: "15.10.2024",
//     features: 50,
//     duration: "6 weeks",
//     cost: 7000,
//     stage: 4,
//   },
// ];

const ListIcon = () => (
  <svg
    width="25"
    height="25"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6.66667 5.00121L17.5 5.00181M6.66667 10.0012L17.5 10.0019M6.66667 15.0012L17.5 15.0019M2.91667 5.00065H2.925M2.91667 10.0007H2.925M2.91667 15.0007H2.925M3.33333 5.00065C3.33333 5.23077 3.14678 5.41732 2.91667 5.41732C2.68655 5.41732 2.5 5.23077 2.5 5.00065C2.5 4.77053 2.68655 4.58398 2.91667 4.58398C3.14678 4.58398 3.33333 4.77053 3.33333 5.00065ZM3.33333 10.0007C3.33333 10.2307 3.14678 10.4173 2.91667 10.4173C2.68655 10.4173 2.5 10.2307 2.5 10.0007C2.5 9.77057 2.68655 9.58398 2.91667 9.58398C3.14678 9.58398 3.33333 9.77057 3.33333 10.0007ZM3.33333 15.0007C3.33333 15.2307 3.14678 15.4173 2.91667 15.4173C2.68655 15.4173 2.5 15.2307 2.5 15.0007C2.5 14.7706 2.68655 14.584 2.91667 14.584C3.14678 14.584 3.33333 14.7706 3.33333 15.0007Z"
      stroke="#fff"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const LocationIcon = () => (
  <svg
    width="45"
    height="45"
    viewBox="0 0 31 38"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="relative -top-11 -left-2 z-0"
  >
    <path
      d="M4.7666 26.2998C-1.17964 20.3536 -1.17963 10.7128 4.7666 4.7666C10.7128 -1.17963 20.3536 -1.17963 26.2998 4.7666C32.246 10.7128 32.246 20.3536 26.2998 26.2998L15.5332 37.0664L4.7666 26.2998Z"
      fill="#586DE1"
    />
  </svg>
);
