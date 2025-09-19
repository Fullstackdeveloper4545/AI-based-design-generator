
export interface INode {
	id: string;
	position: {
		x: number;
		y: number;
	};
	data: string;
}

export interface IEdge {
	id: string;
	source: INode["id"];
	target: INode["id"];
}

export interface ITemplate {
    tags?: string[];
	_id: string;
	icon: string;
	title: string;
	descriptions: string[];
	features: number;
	price: string;
	color: string;
	nodes: INode[];
	edges: IEdge[];
}

export interface IFeature {
  _id: string;
  title: string;
  description: string;
  cost: string;
  duration: string;
  type: string;
  image: string;
}

export interface ICustomFeature {
  _id: string;
  baseFeature: IFeature;
  projectId: string;
  notes?: string;
}

export interface IProject {
	_id?: string;
	name: string;
	description: string;
	userId: string;
	baseTemplate: ITemplate ;
	addedFeatures: IFeature[];
	nodes: INode[];
	edges: IEdge[];
	platforms: string[];
	coreFeatures: string[];
	colorScheme: string;
	logo: string;
	budgetConstraints: string;
	timelineConstraints: string;
	ownershipSharingOptions: string;
	lastEdit: string;
	stage: number;
}

export interface CreateProject {
	name: string;
	baseTemplate: string;
	userId?: string;
	stage: number;
	lastEdit: string;
	nodes: INode[];
	edges: IEdge[];
}