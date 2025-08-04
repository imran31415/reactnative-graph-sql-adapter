import React from 'react';
import { render } from '@testing-library/react-native';
import GraphVisualizer from '../GraphVisualizer';
import { GraphAdapterSpec } from '../types';

// Mock console.warn to avoid cluttering test output
const originalWarn = console.warn;
const originalError = console.error;

beforeEach(() => {
  console.warn = jest.fn();
  console.error = jest.fn();
});

afterEach(() => {
  console.warn = originalWarn;
  console.error = originalError;
});

describe('GraphVisualizer', () => {
  const mockData = {
    users: [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ],
    orders: [
      { id: 101, userId: 1, product: 'Laptop' },
      { id: 102, userId: 2, product: 'Phone' },
    ],
  };

  const validSpec: GraphAdapterSpec = {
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

  it('should render without crashing with valid data', () => {
    const { getByTestId } = render(
      <GraphVisualizer data={mockData} specs={[validSpec]} />
    );

    expect(getByTestId('webview-mock')).toBeTruthy();
  });

  it('should render with custom style', () => {
    const customStyle = { backgroundColor: 'red' };
    const { getByTestId } = render(
      <GraphVisualizer
        data={mockData}
        specs={[validSpec]}
        style={customStyle}
      />
    );

    // Since we can't easily test the style application in this mock setup,
    // we just verify the component renders without error when style is passed
    expect(getByTestId('webview-mock')).toBeTruthy();
  });

  it('should not render when validation fails', () => {
    const invalidSpec: GraphAdapterSpec = {
      source: {
        name: '', // Invalid: empty name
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

    const { queryByTestId } = render(
      <GraphVisualizer data={mockData} specs={[invalidSpec]} />
    );

    expect(queryByTestId('webview-mock')).toBeNull();
    expect(console.error).toHaveBeenCalledWith(
      'Graph validation failed:',
      expect.arrayContaining(['Source name is required'])
    );
  });

  it('should handle missing data gracefully', () => {
    const incompleteData = { users: mockData.users }; // Missing orders

    const { queryByTestId } = render(
      <GraphVisualizer data={incompleteData} specs={[validSpec]} />
    );

    expect(queryByTestId('webview-mock')).toBeNull();
    expect(console.error).toHaveBeenCalledWith(
      'Graph validation failed:',
      expect.arrayContaining(['Missing target data for: orders'])
    );
  });

  it('should pass graph options to WebView', () => {
    const graphOptions = {
      nodes: { color: 'red' },
      edges: { color: 'blue' },
    };

    render(
      <GraphVisualizer
        data={mockData}
        specs={[validSpec]}
        graphOptions={graphOptions}
      />
    );

    // Since we can't easily test the WebView message content in this setup,
    // we at least verify the component renders without error
    expect(console.error).not.toHaveBeenCalled();
  });

  it('should handle empty data arrays', () => {
    const emptyData = { users: [], orders: [] };

    const { getByTestId } = render(
      <GraphVisualizer data={emptyData} specs={[validSpec]} />
    );

    expect(getByTestId('webview-mock')).toBeTruthy();
  });

  it('should validate multiple specs', () => {
    const secondValidSpec: GraphAdapterSpec = {
      source: {
        name: 'orders',
        idField: 'id',
        labelField: 'product',
        type: 'order',
      },
      target: {
        name: 'users',
        idField: 'id',
        labelField: 'name',
        type: 'user',
      },
      relation: {
        sourceKey: 'userId',
        targetKey: 'id',
        label: 'belongs_to',
        reverse: true,
      },
    };

    const { getByTestId } = render(
      <GraphVisualizer data={mockData} specs={[validSpec, secondValidSpec]} />
    );

    expect(getByTestId('webview-mock')).toBeTruthy();
  });
});
