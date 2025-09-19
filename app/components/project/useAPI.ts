import { BASE_URL } from "@/app/constants/baseUrl";
import { Node, Edge } from "react-flow-renderer";

interface UpdateProjectFeaturesAndNodes {
  id: string;
  nodes: Node[];
  featureId: string;
}
export const updateProjectFeaturesAndNodes = async ({
  id,
  nodes,
  featureId,
}: UpdateProjectFeaturesAndNodes) => {
  const response = await fetch(`${BASE_URL}/projects/feature/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nodes, featureId }),
  });

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

interface UpdateProjectEdgesParams {
  id: string;
  edges: Edge[];
}

interface UpdateProjectNodesParams {
  id: string;
  nodes: Node[];
}
export const updateProjectEdges = async ({
  id,
  edges,
}: UpdateProjectEdgesParams) => {
  const response = await fetch(`${BASE_URL}/projects/edges/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ edges }),
  });

  if (!response.ok) {
    console.log(response);
    throw new Error("Network response was not ok");
  }

  return response.json();
};

export const updateProjectNodes = async ({
  id,
  nodes,
}: UpdateProjectNodesParams) => {
  const response = await fetch(`${BASE_URL}/projects/nodes/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ nodes }),
  });

  if (!response.ok) {
    console.log(response);
    throw new Error("Network response was not ok");
  }

  return response.json();
};

interface PostNodeCustomization {
  projectId: string;
  imagePath: string;
  featureId: string;
  note: string;
}

export const postNodeCustomization = async ({
  featureId,
  projectId,
  imagePath,
  note,
}: PostNodeCustomization) => {
  const response = await fetch(`${BASE_URL}/custom-feature`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ featureId, projectId, imagePath, note }),
  });

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

interface GetOneNodeCustomization {
  imagePath: string;
}

export const getOneNodeCustomization = async ({
  imagePath,
}: GetOneNodeCustomization) => {
  const response = await fetch(`${BASE_URL}/custom-feature/${imagePath}`);

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};
