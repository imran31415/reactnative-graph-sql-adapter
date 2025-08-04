import { GraphData, GraphAdapterSpec } from './types';

/**
 * Builds a graph from data and specifications
 * @param data - Record of data arrays keyed by entity name
 * @param specs - Array of graph adapter specifications
 * @returns GraphData with nodes and edges
 */
export function buildGraphFromSpecs(
  data: Record<string, any[]>,
  specs: GraphAdapterSpec[]
): GraphData {
  const nodes: Record<string, GraphData['nodes'][0]> = {};
  const edges: GraphData['edges'] = [];

  for (const spec of specs) {
    const sourceData = data[spec.source.name] || [];
    const targetData = data[spec.target.name] || [];

    const sourceIdMap = new Map<any, string>();
    const targetIdMap = new Map<any, string>();

    // Process source nodes
    for (const item of sourceData) {
      const rawId = item[spec.source.idField];
      if (rawId === undefined || rawId === null) continue;

      const id = `${spec.source.type}_${rawId}`;
      if (!nodes[id]) {
        nodes[id] = {
          id,
          label: item[spec.source.labelField || spec.source.idField]?.toString() || id,
          group: spec.source.type,
        };
      }
      sourceIdMap.set(rawId, id);
    }

    // Process target nodes
    for (const item of targetData) {
      const rawId = item[spec.target.idField];
      if (rawId === undefined || rawId === null) continue;

      const id = `${spec.target.type}_${rawId}`;
      if (!nodes[id]) {
        nodes[id] = {
          id,
          label: item[spec.target.labelField || spec.target.idField]?.toString() || id,
          group: spec.target.type,
        };
      }
      targetIdMap.set(rawId, id);
    }

    // Process relationships
    for (const item of targetData) {
      const sourceRaw = item[spec.relation.sourceKey];
      const targetRaw = item[spec.relation.targetKey];

      if (sourceRaw === undefined || sourceRaw === null ||
        targetRaw === undefined || targetRaw === null) continue;

      const from = spec.relation.reverse ? targetIdMap.get(targetRaw) : sourceIdMap.get(sourceRaw);
      const to = spec.relation.reverse ? sourceIdMap.get(sourceRaw) : targetIdMap.get(targetRaw);

      if (from && to) {
        edges.push({ from, to, label: spec.relation.label });
      }
    }
  }

  return {
    nodes: Object.values(nodes),
    edges,
  };
}

/**
 * Validates a graph adapter specification
 * @param spec - The specification to validate
 * @returns Array of validation errors, empty if valid
 */
export function validateSpec(spec: GraphAdapterSpec): string[] {
  const errors: string[] = [];

  if (!spec.source?.name) errors.push('Source name is required');
  if (!spec.source?.idField) errors.push('Source idField is required');
  if (!spec.source?.type) errors.push('Source type is required');

  if (!spec.target?.name) errors.push('Target name is required');
  if (!spec.target?.idField) errors.push('Target idField is required');
  if (!spec.target?.type) errors.push('Target type is required');

  if (!spec.relation?.sourceKey) errors.push('Relation sourceKey is required');
  if (!spec.relation?.targetKey) errors.push('Relation targetKey is required');

  return errors;
}

/**
 * Validates data structure matches the specifications
 * @param data - The data to validate
 * @param specs - The specifications to validate against
 * @returns Array of validation errors, empty if valid
 */
export function validateData(data: Record<string, any[]>, specs: GraphAdapterSpec[]): string[] {
  const errors: string[] = [];

  for (const spec of specs) {
    if (!data[spec.source.name]) {
      errors.push(`Missing source data for: ${spec.source.name}`);
    }
    if (!data[spec.target.name]) {
      errors.push(`Missing target data for: ${spec.target.name}`);
    }
  }

  return errors;
}
