"use client";

import React from "react";
import ReactFlow, {
  Background,
  Connection,
  ConnectionLineType,
  Controls,
  Edge,
  MarkerType,
  Node,
  addEdge,
  useEdgesState,
  useNodesState,
} from "react-flow-renderer";

const transparentNodeStyle = {
  background: "transparent",
  border: "none",
  padding: 0,
  width: "73.88px",
  height: "149.13px",
};

const initialNodes: Node[] = [
  {
    id: "1",
    position: { x: 500, y: 50 },
    data: { label: <img src="Frame.png" alt="Node 1" /> },
    style: transparentNodeStyle,
  },
  {
    id: "2",
    position: { x: 500, y: 250 },
    data: { label: <img src="Frame (1).png" alt="Node 2" /> },
    style: transparentNodeStyle,
  },
  {
    id: "3",
    position: { x: 300, y: 450 },
    data: { label: <img src="Frame (2).png" alt="Node 3" /> },
    style: transparentNodeStyle,
  },
  {
    id: "4",
    position: { x: 400, y: 450 },
    data: { label: <img src="Frame (3).png" alt="Node 4" /> },
    style: transparentNodeStyle,
  },
  {
    id: "5",
    position: { x: 500, y: 450 },
    data: { label: <img src="Frame (4).png" alt="Node 5" /> },
    style: transparentNodeStyle,
  },
  {
    id: "6",
    position: { x: 600, y: 450 },
    data: { label: <img src="Frame (5).png" alt="Node 6" /> },
    style: transparentNodeStyle,
  },
  {
    id: "7",
    position: { x: 700, y: 450 },
    data: { label: <img src="Frame (6).png" alt="Node 7" /> },
    style: transparentNodeStyle,
  },
  {
    id: "8",
    position: { x: 300, y: 650 },
    data: { label: <img src="Frame (7).png" alt="Node 8" /> },
    style: transparentNodeStyle,
  },
  {
    id: "9",
    position: { x: 400, y: 650 },
    data: { label: <img src="Frame (8).png" alt="Node 9" /> },
    style: transparentNodeStyle,
  },
  {
    id: "10",
    position: { x: 500, y: 650 },
    data: { label: <img src="Frame (9).png" alt="Node 10" /> },
    style: transparentNodeStyle,
  },
  {
    id: "11",
    position: { x: 600, y: 650 },
    data: { label: <img src="Frame (10).png" alt="Node 11" /> },
    style: transparentNodeStyle,
  },
  {
    id: "12",
    position: { x: 700, y: 650 },
    data: { label: <img src="Frame (11).png" alt="Node 12" /> },
    style: transparentNodeStyle,
  },
  {
    id: "13",
    position: { x: 400, y: 850 },
    data: { label: <img src="Frame (12).png" alt="Node 13" /> },
    style: transparentNodeStyle,
  },
];

const initialEdges: Edge[] = [
  {
    id: "e1-2",
    source: "1",
    target: "2",
    type: "smoothstep",
    animated: true,
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e2-3",
    source: "2",
    target: "3",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e2-4",
    source: "2",
    target: "4",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e2-5",
    source: "2",
    target: "5",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e2-6",
    source: "2",
    target: "6",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e2-7",
    source: "2",
    target: "7",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e3-8",
    source: "3",
    target: "8",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e4-9",
    source: "4",
    target: "9",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e5-10",
    source: "5",
    target: "10",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e6-11",
    source: "6",
    target: "11",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e7-12",
    source: "7",
    target: "12",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
  {
    id: "e9-13",
    source: "9",
    target: "13",
    type: "smoothstep",
    markerEnd: { type: MarkerType.Arrow },
  },
];

const ScreenTree: React.FC = () => {
  const [nodes, _setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = (params: Connection) =>
    setEdges((eds) => addEdge(params, eds));

  return (
    <div
      style={{
        height: "90vh",
        width: "100%",
        padding: "10px",
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        fitView
        connectionLineType={ConnectionLineType.SmoothStep}
        minZoom={0.5}
        maxZoom={8}
      >
        <Background color="#333" gap={16} />
        <Controls />
      </ReactFlow>
    </div>
  );
};

export default ScreenTree;
