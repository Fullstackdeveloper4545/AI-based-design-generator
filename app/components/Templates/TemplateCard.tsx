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

export default function TemplateCard({ template }: { template: ITemplate }) {
  const { tags = [] } = template; // Provide a default value for `tags`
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
    <div className="w-[345px] h-[360px] bg-[#1E293B] flex flex-col p-4 rounded-lg shadow-lg">
      <div className="flex items-start gap-3 mb-4">
        <div className="min-w-[48px] h-[48px] rounded-md border border-[#B6B6B64D] mr-3 flex justify-center items-center mb-8">
          <Image
            src={template.icon}
            alt={template.title}
            width={32}
            height={32}
            className="w-[32px] h-[32px]"
          />
        </div>
        <div>
          <h3 className="text-white font-inter text-lg font-medium leading-[25px] tracking-[-0.02em] mb-1">
            {template.title}
          </h3>
          <p className="font-segoe text-sm font-normal leading-[21px] tracking-[-0.02em] text-[#9B9B9B]">
            {template.descriptions.join(", ")}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag: string, index: number) => (
          <button
            key={index}
            className="bg-[#314358] text-white text-sm px-3 py-1 rounded-full mb-2 mr-2"
          >
            {tag}
          </button>
        ))}
      </div>
      <div
        style={{
          width: "100%",
          backgroundColor: "#9B9B9B",
          height: "0.3px",
          marginBottom: "10px",
        }}
      ></div>

      <div className="flex justify-between mb-2">
        <div>
          <p className="font-segoe text-sm font-normal leading-[21px] tracking-[-0.02em] text-[#9B9B9B]">
            Features
          </p>
          <p className="text-white text-lg font-semibold">
            {template.features.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="font-segoe text-sm font-normal leading-[21px] tracking-[-0.02em] text-[#9B9B9B]">
            Per platform
          </p>
          <p className="text-white text-lg font-semibold">
            ${template.price.toLocaleString()}
          </p>
        </div>
      </div>
      {user ? (
        <button
          onClick={handleChooseTemplate}
          className="w-full bg-[#4C9DE6] text-white py-2 rounded-md hover:bg-blue-600 flex justify-center items-center mt-4"
        >
          {mutation.isSuccess ? (
            <Loader />
          ) : (
            <>
              <svg
                width="15"
                height="14"
                viewBox="0 0 15 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mr-2"
              >
                <path
                  d="M14.5 8H8.5V14H6.5V8H0.5V6H6.5V0H8.5V6H14.5V8Z"
                  fill="white"
                />
              </svg>
              <p>Select Template</p>
            </>
          )}
        </button>
      ) : (
        <Link href="/signup">
          <h2 className="w-full bg-[#4C9DE6] text-white py-2 rounded-md hover:bg-blue-600 flex justify-center items-center mt-4">
            Select Template
          </h2>
        </Link>
      )}
    </div>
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
