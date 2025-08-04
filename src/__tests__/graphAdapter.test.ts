import { buildGraphFromSpecs, validateSpec, validateData } from '../graphAdapter';
import { GraphAdapterSpec } from '../types';

describe('graphAdapter', () => {
  const mockData = {
    users: [
      { id: 1, name: 'Alice', email: 'alice@example.com' },
      { id: 2, name: 'Bob', email: 'bob@example.com' },
      { id: 3, name: 'Charlie', email: 'charlie@example.com' },
    ],
    orders: [
      { id: 101, userId: 1, product: 'Laptop', amount: 1200 },
      { id: 102, userId: 2, product: 'Phone', amount: 800 },
      { id: 103, userId: 1, product: 'Tablet', amount: 600 },
    ],
    products: [
      { id: 'p1', name: 'Laptop', category: 'Electronics' },
      { id: 'p2', name: 'Phone', category: 'Electronics' },
      { id: 'p3', name: 'Tablet', category: 'Electronics' },
    ],
  };

  const userOrderSpec: GraphAdapterSpec = {
    source: {
      name: 'users',
      idField: 'id',
      labelField: 'name',
      type: 'user',
    },
    target: {
      name: 'orders',
      idField: 'id',
      labelField: 'product',
      type: 'order',
    },
    relation: {
      sourceKey: 'userId',
      targetKey: 'id',
      label: 'purchased',
    },
  };

  describe('buildGraphFromSpecs', () => {
    it('should build a graph with correct nodes and edges', () => {
      const result = buildGraphFromSpecs(mockData, [userOrderSpec]);

      expect(result.nodes).toHaveLength(6); // 3 users + 3 orders
      expect(result.edges).toHaveLength(3); // 3 order relationships

      // Check user nodes
      const userNodes = result.nodes.filter(node => node.group === 'user');
      expect(userNodes).toHaveLength(3);
      expect(userNodes[0].label).toBe('Alice');

      // Check order nodes
      const orderNodes = result.nodes.filter(node => node.group === 'order');
      expect(orderNodes).toHaveLength(3);
      expect(orderNodes[0].label).toBe('Laptop');

      // Check edges
      expect(result.edges[0]).toEqual({
        from: 'user_1',
        to: 'order_101',
        label: 'purchased',
      });
    });

    it('should handle reverse relationships', () => {
      const reverseSpec: GraphAdapterSpec = {
        ...userOrderSpec,
        relation: {
          ...userOrderSpec.relation,
          reverse: true,
        },
      };

      const result = buildGraphFromSpecs(mockData, [reverseSpec]);

      expect(result.edges[0]).toEqual({
        from: 'order_101',
        to: 'user_1',
        label: 'purchased',
      });
    });

    it('should handle missing data gracefully', () => {
      const emptyData = { users: [], orders: [] };
      const result = buildGraphFromSpecs(emptyData, [userOrderSpec]);

      expect(result.nodes).toHaveLength(0);
      expect(result.edges).toHaveLength(0);
    });

    it('should skip items with null or undefined IDs', () => {
      const dataWithNulls = {
        users: [
          { id: 1, name: 'Alice' },
          { id: null, name: 'Invalid' },
          { id: undefined, name: 'Also Invalid' },
        ],
        orders: [
          { id: 101, userId: 1, product: 'Laptop' },
        ],
      };

      const result = buildGraphFromSpecs(dataWithNulls, [userOrderSpec]);

      const userNodes = result.nodes.filter(node => node.group === 'user');
      expect(userNodes).toHaveLength(1);
      expect(userNodes[0].label).toBe('Alice');
    });

    it('should handle multiple specs', () => {
      const productSpec: GraphAdapterSpec = {
        source: {
          name: 'products',
          idField: 'id',
          labelField: 'name',
          type: 'product',
        },
        target: {
          name: 'orders',
          idField: 'id',
          labelField: 'product',
          type: 'order',
        },
        relation: {
          sourceKey: 'product',
          targetKey: 'id',
          label: 'ordered_as',
        },
      };

      const extendedData = {
        ...mockData,
        orders: mockData.orders.map(order => ({
          ...order,
          product: order.product === 'Laptop' ? 'p1' :
            order.product === 'Phone' ? 'p2' : 'p3',
        })),
      };

      const result = buildGraphFromSpecs(extendedData, [userOrderSpec, productSpec]);

      // Should have users, orders, and products
      expect(result.nodes.length).toBeGreaterThan(6);

      const productNodes = result.nodes.filter(node => node.group === 'product');
      expect(productNodes).toHaveLength(3);
    });
  });

  describe('validateSpec', () => {
    it('should return no errors for valid spec', () => {
      const errors = validateSpec(userOrderSpec);
      expect(errors).toHaveLength(0);
    });

    it('should return errors for missing source fields', () => {
      const invalidSpec = {
        ...userOrderSpec,
        source: {
          ...userOrderSpec.source,
          name: '',
          idField: '',
        },
      };

      const errors = validateSpec(invalidSpec);
      expect(errors).toContain('Source name is required');
      expect(errors).toContain('Source idField is required');
    });

    it('should return errors for missing target fields', () => {
      const invalidSpec = {
        ...userOrderSpec,
        target: {
          ...userOrderSpec.target,
          name: '',
          type: '',
        },
      };

      const errors = validateSpec(invalidSpec);
      expect(errors).toContain('Target name is required');
      expect(errors).toContain('Target type is required');
    });

    it('should return errors for missing relation fields', () => {
      const invalidSpec = {
        ...userOrderSpec,
        relation: {
          sourceKey: '',
          targetKey: '',
        },
      };

      const errors = validateSpec(invalidSpec);
      expect(errors).toContain('Relation sourceKey is required');
      expect(errors).toContain('Relation targetKey is required');
    });
  });

  describe('validateData', () => {
    it('should return no errors for valid data', () => {
      const errors = validateData(mockData, [userOrderSpec]);
      expect(errors).toHaveLength(0);
    });

    it('should return errors for missing source data', () => {
      const incompleteData = { orders: mockData.orders };
      const errors = validateData(incompleteData, [userOrderSpec]);
      expect(errors).toContain('Missing source data for: users');
    });

    it('should return errors for missing target data', () => {
      const incompleteData = { users: mockData.users };
      const errors = validateData(incompleteData, [userOrderSpec]);
      expect(errors).toContain('Missing target data for: orders');
    });

    it('should return multiple errors for multiple missing data sources', () => {
      const emptyData = {};
      const errors = validateData(emptyData, [userOrderSpec]);
      expect(errors).toHaveLength(2);
      expect(errors).toContain('Missing source data for: users');
      expect(errors).toContain('Missing target data for: orders');
    });
  });
});
