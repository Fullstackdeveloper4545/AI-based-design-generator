import React, { useCallback } from "react";
import EditingProjectSpace from "./EditingProjectSpace";
import ProjectHeader from "./ProjectHeader";
import FeatureModal from "../features/FeaturesModal";
import { IFeature, IProject } from "@/app/types/project";
import { User } from "@/app/store/userStore";

import { useNodesState } from "react-flow-renderer";
import "./save.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getOneNodeCustomization, postNodeCustomization, updateProjectFeaturesAndNodes } from "./useAPI";

interface ReactFlowComponentProps {
  projectData: IProject;
  user: User;
  isFeaturesModalOpen: boolean;
  closeFeaturesModal: () => void;
}

const ReactFlowComponent = ({
  projectData,
  user,
  isFeaturesModalOpen,
  closeFeaturesModal,
}: ReactFlowComponentProps) => {
  const [nodes, setNodes, onNodesChange] = useNodesState(projectData.nodes);
  const getNodeId = () => `node_${+new Date()}`;

  const queryClient = useQueryClient();
  const nodesMutation = useMutation({
    mutationFn: updateProjectFeaturesAndNodes,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [`project_${projectData._id}`],
      });
    },
    onError: (error) => {
      console.error("Error updating edges:", error);
    },
  });

  const customNodesMutation = useMutation({
    mutationFn: postNodeCustomization,
    onSuccess: () => {
      // queryClient.invalidateQueries({
      //   queryKey: [`project_${projectData._id}`],
      // });
    },
    onError: (error) => {
      console.error("Error updating edges:", error);
    },
  });


  // const onAdd = useCallback(
  //   (feature: IFeature) => {
  //     setNodes((els) => {
  //       const lastNode = els[els.length - 1];
  //       const newNodePosition = lastNode
  //         ? { x: lastNode.position.x + 150, y: lastNode.position.y }
  //         : { x: 100, y: 100 };

  //       const newNode = {
  //         id: getNodeId(),
  //         data: feature.image,
  //         position: newNodePosition,
  //       };

  //       const updatedNodes = els.concat(newNode);

  //       if (projectData._id) {
  //         nodesMutation.mutate({
  //           id: projectData._id,
  //           nodes: updatedNodes,
  //           featureId: feature._id,
  //         });
  //       } else {
  //         console.error("Project ID is undefined");
  //       }
  //       return updatedNodes;
  //     });

  //     closeFeaturesModal();
  //   },

  //   [nodes]
  // );

  const nodeRandeomId = getNodeId();
  const AddCustomization = useCallback(
    (feature: IFeature, note: string) => {
      setNodes((els) => {
        const lastNode = els[els.length - 1];
        const newNodePosition = lastNode
          ? { x: lastNode.position.x + 150, y: lastNode.position.y }
          : { x: 100, y: 100 };

        const newNode = {
          id: nodeRandeomId,
          data: feature.image,
          position: newNodePosition,
        };

        const updatedNodes = els.concat(newNode);

        if (projectData._id) {
          nodesMutation.mutate({
            id: projectData._id,
            nodes: updatedNodes,
            featureId: feature._id,
          });
        } else {
          console.error("Project ID is undefined");
        }
        return updatedNodes;
      });

      if (projectData._id) {
        customNodesMutation.mutate({
          featureId: feature._id,
          projectId: projectData._id,
          imagePath: feature.image,
          note: note,
        });
      }

      closeFeaturesModal();
    },

    [nodes]
  );

  return (
    <div className="bg-[#1A1A1A] flex-1 flex flex-col">
      {user && <ProjectHeader projectData={projectData} userName={user.name} />}

      <EditingProjectSpace
        project={projectData}
        onNodesChange={onNodesChange}
        nodes={nodes}
        setNodes={setNodes}
      />

      {isFeaturesModalOpen && (
        <FeatureModal
          AddCustomization={AddCustomization}
          // onAdd={onAdd}
          closeFeaturesModal={closeFeaturesModal}
        />
      )}
    </div>
  );
};

export default ReactFlowComponent;
