import Image from "next/image";
import { BASE_URL } from "@/app/constants/baseUrl";
import { useMutation } from "@tanstack/react-query";
import { ITemplate } from "@/app/types/project";
import { useUserStore } from "../../store/userStore";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import type { CreateProject } from "@/app/types/project";
import Link from "next/link";

const postProject = async (projectData: CreateProject) => {
  const response = await fetch(`${BASE_URL}/projects`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(projectData),
  });
  if (!response.ok) {
    console.log(response);
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export default function CustomCard({ template }: { template: ITemplate }) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { user } = useUserStore();
  const mutation = useMutation({
    mutationFn: postProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });

  const handleChooseTemplate = async () => {
    const projectName = `Project ${Math.floor(Math.random() * 10000)}`;

    const projectData: CreateProject = {
      name: projectName,
      baseTemplate: template._id,
      userId: user?.id,
      stage: 0,
      lastEdit: new Date().toISOString(),
      nodes: template.nodes,
      edges: template.edges,
    };
    try {
      const newProject = await mutation.mutateAsync(projectData);
      console.log("Project created successfully:", newProject);
      router.push(`/projects/${newProject._id}`);
    } catch (error) {
      console.error("Error creating project:", error);
    }
  };

  return (
    <>
      {user ? (
        <button
          onClick={handleChooseTemplate}
          className="w-[345px] h-[360px] bg-[#1E293B] flex flex-col justify-center items-center p-4 rounded-lg shadow-lg"
        >
          <div className="flex flex-col items-center mb-4">
            <svg
              width="68"
              height="72"
              viewBox="0 0 68 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M58 39.4286H37.4286V60H30.5714V39.4286H10V32.5714H30.5714V12H37.4286V32.5714H58V39.4286Z"
                fill="#4C9DE6"
              />
            </svg>
            <h3 className="font-inter text-xl font-medium leading-[25px] tracking-[-0.02em] text-white mb-2">
              Empty Template
            </h3>
            <p className="font-segoe text-sm font-normal leading-[21px] tracking-[-0.02em] text-white text-center"></p>
          </div>
        </button>
      ) : (
        <Link
          href="/signup"
          className="w-[345px] h-[360px] bg-[#1E293B] flex flex-col justify-center items-center p-4 rounded-lg shadow-lg"
        >
          <div className="flex flex-col items-center mb-4">
            <svg
              width="68"
              height="72"
              viewBox="0 0 68 72"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M58 39.4286H37.4286V60H30.5714V39.4286H10V32.5714H30.5714V12H37.4286V32.5714H58V39.4286Z"
                fill="#4C9DE6"
              />
            </svg>
            <h3 className="font-inter text-xl font-medium leading-[25px] tracking-[-0.02em] text-white mb-2">
              Empty Template
            </h3>
            <p className="font-segoe text-sm font-normal leading-[21px] tracking-[-0.02em] text-white text-center"></p>
          </div>
        </Link>
      )}
    </>
  );
}

function Loader() {
  return (
    <div className="w-full h-full absolute flex justify-center items-center">
      <div
        className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
        role="status"
      >
        <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
          Loading...
        </span>
      </div>
    </div>
  );
}
