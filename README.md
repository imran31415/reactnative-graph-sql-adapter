# React Native Graph SQL Adapter

A powerful React Native library for visualizing graph data from structured JSON with SQL-like relationship adapters. Built for Expo compatibility with interactive graph visualization using vis-network.

## Features

- 🔗 **Flexible Relationship Mapping**: Define complex relationships between data entities using simple specifications
- 📱 **React Native & Expo Compatible**: Works seamlessly with both bare React Native and Expo projects
- 🎨 **Interactive Visualizations**: Powered by vis-network for smooth, interactive graph experiences
- 🔧 **TypeScript Support**: Full TypeScript support with comprehensive type definitions
- ✅ **Well Tested**: Comprehensive test suite with high coverage
- 🚀 **Performance Optimized**: Efficient data processing and rendering
- 📊 **Multiple Graph Types**: Support for various node and edge configurations

## Installation

```bash
yarn add react-native-graph-sql-adapter react-native-webview
```

For Expo projects:
```bash
expo install react-native-graph-sql-adapter react-native-webview
```

## Quick Start

```tsx
import React from 'react';
import { View } from 'react-native';
import { GraphVisualizer, GraphAdapterSpec } from 'react-native-graph-sql-adapter';

const data = {
  users: [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' },
  ],
  orders: [
    { id: 101, userId: 1, product: 'Laptop' },
    { id: 102, userId: 2, product: 'Phone' },
  ],
};

const specs: GraphAdapterSpec[] = [
  {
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
  },
];

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <GraphVisualizer data={data} specs={specs} />
    </View>
  );
}
```

## API Reference

### GraphVisualizer Component

#### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `data` | `Record<string, any[]>` | ✅ | Object containing arrays of data keyed by entity name |
| `specs` | `GraphAdapterSpec[]` | ✅ | Array of specifications defining relationships |
| `style` | `ViewStyle` | ❌ | Custom styles for the container |
| `graphOptions` | `object` | ❌ | Custom options for vis-network configuration |

### GraphAdapterSpec

Defines how entities relate to each other:

```typescript
type GraphAdapterSpec = {
  source: {
    name: string;        // Key in data object
    idField: string;     // Field to use as unique identifier
    labelField?: string; // Field to use as node label (defaults to idField)
    type: string;        // Node type for grouping/styling
  };
  target: {
    name: string;
    idField: string;
    labelField?: string;
    type: string;
  };
  relation: {
    sourceKey: string;   // Field in target data that references source
    targetKey: string;   // Field in target data that serves as its ID
    label?: string;      // Edge label
    reverse?: boolean;   // Reverse the edge direction
  };
};
```

## Examples

### E-commerce System

```typescript
const ecommerceData = {
  users: [
    { id: 1, name: 'Alice', city: 'NYC' },
    { id: 2, name: 'Bob', city: 'LA' },
  ],
  orders: [
    { id: 101, userId: 1, productId: 'p1', amount: 1200 },
    { id: 102, userId: 2, productId: 'p2', amount: 800 },
  ],
  products: [
    { id: 'p1', name: 'Laptop', category: 'Electronics' },
    { id: 'p2', name: 'Phone', category: 'Electronics' },
  ],
};

const specs = [
  // User -> Orders
  {
    source: { name: 'users', idField: 'id', labelField: 'name', type: 'user' },
    target: { name: 'orders', idField: 'id', labelField: 'id', type: 'order' },
    relation: { sourceKey: 'userId', targetKey: 'id', label: 'placed' },
  },
  // Products -> Orders
  {
    source: { name: 'products', idField: 'id', labelField: 'name', type: 'product' },
    target: { name: 'orders', idField: 'id', labelField: 'id', type: 'order' },
    relation: { sourceKey: 'productId', targetKey: 'id', label: 'sold_as' },
  },
];
```

### Social Network

```typescript
const socialData = {
  users: [
    { id: 1, name: 'Alice', verified: true },
    { id: 2, name: 'Bob', verified: false },
    { id: 3, name: 'Charlie', verified: true },
  ],
  follows: [
    { followerId: 1, followingId: 2 },
    { followerId: 2, followingId: 3 },
    { followerId: 3, followingId: 1 },
  ],
};

const socialSpecs = [
  {
    source: { name: 'users', idField: 'id', labelField: 'name', type: 'user' },
    target: { name: 'users', idField: 'id', labelField: 'name', type: 'user' },
    relation: { sourceKey: 'followerId', targetKey: 'followingId', label: 'follows' },
  },
];
```

## Customization

### Graph Styling

```tsx
<GraphVisualizer
  data={data}
  specs={specs}
  graphOptions={{
    nodes: {
      shape: 'dot',
      size: 25,
      font: { size: 16, color: '#333' },
      borderWidth: 2,
      shadow: true,
    },
    edges: {
      arrows: 'to',
      color: { color: '#666', highlight: '#333' },
      smooth: { type: 'continuous' },
    },
    physics: {
      stabilization: { iterations: 200 },
      barnesHut: { gravitationalConstant: -2000 },
    },
  }}
/>
```

### Node Groups & Colors

Nodes are automatically grouped by their `type` field. You can customize colors using vis-network's group configuration:

```tsx
graphOptions={{
  groups: {
    user: { color: { background: '#97C2FC', border: '#2B7CE9' } },
    order: { color: { background: '#FFAB91', border: '#FF5722' } },
    product: { color: { background: '#C8E6C9', border: '#4CAF50' } },
  },
}}
```

## Utility Functions

### buildGraphFromSpecs

Manually build graph data from specifications:

```typescript
import { buildGraphFromSpecs } from 'react-native-graph-sql-adapter';

const graphData = buildGraphFromSpecs(data, specs);
// Returns: { nodes: GraphNode[], edges: GraphEdge[] }
```

### Validation

```typescript
import { validateSpec, validateData } from 'react-native-graph-sql-adapter';

// Validate specifications
const specErrors = validateSpec(mySpec);

// Validate data structure
const dataErrors = validateData(myData, mySpecs);
```

## Requirements

- React Native 0.60+
- react-native-webview 11.0+
- Expo SDK 47+ (for Expo projects)

## Contributing

We welcome contributions! Please see our [Development Guide](DEVELOPMENT.md) for detailed setup instructions.

### Quick Development Setup

```bash
# Clone and install
git clone <repository-url>
cd react-native-graph-sql-adapter
yarn install

# Build and test
yarn build
yarn test

# Run example app
yarn example:install
yarn example
```

### Development Scripts

- `yarn build` - Build the library
- `yarn build:watch` - Build in watch mode
- `yarn test` - Run tests
- `yarn test:watch` - Run tests in watch mode
- `yarn test:coverage` - Run tests with coverage
- `yarn lint` - Check code style
- `yarn lint:fix` - Fix auto-fixable issues
- `yarn typecheck` - Type checking

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Testing

```bash
yarn test                 # Run tests
yarn test:watch          # Run tests in watch mode
yarn test:coverage       # Run tests with coverage
```

## License

MIT License - see the [LICENSE](LICENSE) file for details.

## Changelog

### 1.0.0
- Initial release
- Basic graph visualization
- TypeScript support
- Comprehensive test suite
- Expo compatibility
