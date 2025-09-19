"use client";

import React, { useCallback, useRef, useState } from "react";
import {
  useMutation,
  UseMutationResult,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import _ from "lodash";

import ReactFlow, {
  ReactFlowProvider,
  Background,
  Connection,
  ConnectionLineType,
  Controls,
  MarkerType,
  addEdge,
  useEdgesState,
  Node,
  NodeChange,
} from "react-flow-renderer";

import localforage from "localforage";
import "./save.css";

localforage.config({
  name: "react-flow-docs",
  storeName: "flows",
});

import { IEdge, IProject } from "@/app/types/project";
import { mapNodesForRendering, sanitizeImagePath } from "./mappings";
import ScreenNode from "./ScreenNode";
import EditCustomFeatureModal from "./EditCustomFeatureModal";
import {
  updateProjectEdges,
  updateProjectNodes,
  postNodeCustomization,
  getOneNodeCustomization,
} from "./useAPI";
import { BASE_URL } from "@/app/constants/baseUrl";
import { Edge } from "@xyflow/react";

interface EditingProjectSpaceProps {
  project: IProject;
  onNodesChange: (changes: NodeChange[]) => void;
  nodes: Node[];
  setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
}

const EditingProjectSpace: React.FC<EditingProjectSpaceProps> = ({
  project,
  onNodesChange,
  nodes,
  setNodes,
}) => {
  // EDGES
const [edges, setEdges, onEdgesChange] = useEdgesState(
  project.edges.length > 0
    ? project.edges
    : [{ id: "dummy_id", source: "dummy_source", target: "dummy_target" }]
);

  const queryClient = useQueryClient();
  const edgesMutation = useMutation({
    mutationFn: updateProjectEdges,
    onSuccess: (data, variables) => {
      setEdges(data.edges);
      //@ts-expect-error - for deploy
      queryClient.invalidateQueries([`project_${data._id}`]);
    },
    onError: (error) => {
      console.error("Error updating edges:", error); // Error handling
    },
  });
  const onConnect = (params: Connection) => {
    console.log(params);
    setEdges((prevEdges) => {
      const newEdges = addEdge(params, prevEdges);

      if (project._id) {
        edgesMutation.mutate({ id: project._id, edges: newEdges });
      }
      return newEdges;
    });
  };

  // NODES
  const nodesMutation = useMutation({
    mutationFn: updateProjectNodes,
    onSuccess: (data, variables) => {
      //@ts-expect-error - for deploy
      queryClient.invalidateQueries([`project_${data._id}`]);
    },
    onError: (error) => {
      console.error("Error updating edges:", error); 
    },
  });

  const [rfInstance, setRfInstance] = useState(null);


  // DELETE FUNCTIONALITY
  const handleDeleteNode = (nodeId: string) => {
    setEdges((prevEdges) =>
      prevEdges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      )
    );
    setNodes((prevNodes) => prevNodes.filter((node) => node.id !== nodeId));

    if (project._id) {
      nodesMutation.mutate({
        id: project._id,
        nodes: nodes.filter((node) => node.id !== nodeId),
      });
      edgesMutation.mutate({
        id: project._id,
        edges: edges.filter(
          (edge) => edge.source !== nodeId && edge.target !== nodeId
        ),
      });
    }
  };


  // Customization Functionality
  const [showNodeCusomizationModal, setShowNodeCusomizationModal] =
    useState(false);
  const [customFeature, setCustomFeature] = useState({
    feature: {},
    customFeature: {},
  });

  const AddCustomization = async (imagePath: string) => {
    const encodedImagePath = encodeURIComponent(imagePath);
    const responseCustomFeature = await fetch(
      `${BASE_URL}/custom-feature/${encodedImagePath}/project/${project._id}`
    );
    if (!responseCustomFeature.ok) {
      console.log("Network response was not ok");
    }
    const resultsCF = await responseCustomFeature.json();

    const responseFeature = await fetch(
      `${BASE_URL}/custom-feature/feature/${encodedImagePath}`
    );

    if (!responseFeature.ok) {
      console.log("Network response was not ok");
    }
    const resultsF = await responseFeature.json();

    setCustomFeature({
      feature: resultsF,
      customFeature: resultsCF,
    });
    setShowNodeCusomizationModal(true);
  };

  const closeFeaturesModal = () => {
    setShowNodeCusomizationModal(false);
  };

  const modifiedNodes = mapNodesForRendering(
    nodes,
    handleDeleteNode,
    AddCustomization
  );


  // auto dave with onMoveEnd
  const onNodeFinishDragging = useCallback(() => {
    if (rfInstance) {
      //@ts-expect-error - for deploy
      const flow = rfInstance.toObject();
      const refNodes = flow.nodes;
      const clonedNodes = _.cloneDeep(refNodes);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const simplifiedNodes = clonedNodes.map((node: any) => ({
        id: node.id,
        position: node.position,
        data: sanitizeImagePath(node.data.label.props.children[0].props.src),
      }));

      if (project._id) {
        nodesMutation.mutate({
          id: project._id,
          nodes: simplifiedNodes,
        });
      } else {
        console.error("Project ID is undefined");
      }
    }
  }, [rfInstance]);


  // delete edge
  const onEdgeDelete = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (_: React.MouseEvent, edge: Edge<any>) => {
      const edgeId = edge.id;
      setEdges((prevEdges) => prevEdges.filter((e) => e.id !== edgeId));

      // Update the backend with the new edges list
      if (project._id) {
        edgesMutation.mutate({
          id: project._id,
          edges: edges.filter((e) => e.id !== edgeId),
        });
      }
    },
    [edges, project._id, edgesMutation]
  );

  return (
    <ReactFlowProvider>
      {showNodeCusomizationModal && project._id && (
        <div className="w-[60%] h-[600px] mx-auto my-auto fixed inset-0 flex items-center justify-center bg-[#2C2C2C] bg-opacity-50 z-50 border-2 border-[#7CD1F5] rounded-lg">
          <EditCustomFeatureModal
            feature={customFeature}
            closeFeaturesModal={closeFeaturesModal}
            projectId={project._id}
            // AddCustomization={AddCustomization}
          />
        </div>
      )}
      <div style={{ height: "93vh", width: "100%", zIndex: 0 }}>
        <ReactFlow
          // nodes={nodes}
          edges={edges}
          nodes={modifiedNodes}
          // edges={modifiedEdges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          //@ts-expect-error - for deploy
          onInit={setRfInstance}
          fitView
          connectionLineType={ConnectionLineType.SimpleBezier}
          minZoom={0.5}
          maxZoom={8}
          // for easy connect
          // connectionRadius={100}
          // nodeTypes={nodeTypes}
          onNodeDragStop={onNodeFinishDragging}
          onEdgeDoubleClick={onEdgeDelete}
          // autoPanOnConnect={true}
          // autoPanOnNodeDrag={true}
        >
          <Background color="#333" gap={16} />
          <Controls />

          {/* <div className="save__controls">
            <button className="save__controls__btn" onClick={onSave}>
              add node
            </button>
            <button onClick={onSave}>Save Flow</button>
          </div> */}
        </ReactFlow>
      </div>
    </ReactFlowProvider>
  );
};

export default EditingProjectSpace;
