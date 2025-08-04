export type GraphAdapterSpec = {
  source: {
    name: string;
    idField: string;
    labelField?: string;
    type: string;
  };
  target: {
    name: string;
    idField: string;
    labelField?: string;
    type: string;
  };
  relation: {
    sourceKey: string;
    targetKey: string;
    label?: string;
    reverse?: boolean;
  };
};

export type GraphData = {
  nodes: { id: string; label: string; group: string }[];
  edges: { from: string; to: string; label?: string }[];
};

export type GraphVisualizerProps = {
  data: Record<string, any[]>;
  specs: GraphAdapterSpec[];
  style?: any;
  graphOptions?: any;
};

export type GraphNode = {
  id: string;
  label: string;
  group: string;
};

export type GraphEdge = {
  from: string;
  to: string;
  label?: string;
};
