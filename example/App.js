import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GraphVisualizer } from 'react-native-graph-sql-adapter';

// Sample data representing an e-commerce system
const sampleData = {
  users: [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', city: 'New York' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', city: 'Los Angeles' },
    { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', city: 'Chicago' },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', city: 'New York' },
  ],
  orders: [
    { id: 101, userId: 1, productId: 'p1', amount: 1200, status: 'completed' },
    { id: 102, userId: 2, productId: 'p2', amount: 800, status: 'completed' },
    { id: 103, userId: 1, productId: 'p3', amount: 600, status: 'pending' },
    { id: 104, userId: 3, productId: 'p1', amount: 1200, status: 'completed' },
    { id: 105, userId: 4, productId: 'p2', amount: 800, status: 'cancelled' },
  ],
  products: [
    { id: 'p1', name: 'MacBook Pro', category: 'Electronics', price: 1200 },
    { id: 'p2', name: 'iPhone 15', category: 'Electronics', price: 800 },
    { id: 'p3', name: 'iPad Air', category: 'Electronics', price: 600 },
  ],
  categories: [
    { id: 'cat1', name: 'Electronics', department: 'Technology' },
    { id: 'cat2', name: 'Books', department: 'Media' },
  ],
};

// Different graph configurations to demonstrate various relationships
const graphConfigurations = {
  userOrders: {
    name: 'User-Order Relationships',
    specs: [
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
          labelField: 'id',
          type: 'order',
        },
        relation: {
          sourceKey: 'userId',
          targetKey: 'id',
          label: 'placed',
        },
      },
    ],
  },
  productOrders: {
    name: 'Product-Order Network',
    specs: [
      {
        source: {
          name: 'products',
          idField: 'id',
          labelField: 'name',
          type: 'product',
        },
        target: {
          name: 'orders',
          idField: 'id',
          labelField: 'id',
          type: 'order',
        },
        relation: {
          sourceKey: 'productId',
          targetKey: 'id',
          label: 'ordered_as',
        },
      },
    ],
  },
  fullNetwork: {
    name: 'Complete E-commerce Network',
    specs: [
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
          labelField: 'id',
          type: 'order',
        },
        relation: {
          sourceKey: 'userId',
          targetKey: 'id',
          label: 'placed',
        },
      },
      {
        source: {
          name: 'products',
          idField: 'id',
          labelField: 'name',
          type: 'product',
        },
        target: {
          name: 'orders',
          idField: 'id',
          labelField: 'id',
          type: 'order',
        },
        relation: {
          sourceKey: 'productId',
          targetKey: 'id',
          label: 'ordered_as',
        },
      },
    ],
  },
};

export default function App() {
  const [selectedConfig, setSelectedConfig] = useState('userOrders');

  const currentConfig = graphConfigurations[selectedConfig];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.header}>
        <Text style={styles.title}>Graph Visualizer Demo</Text>
        <Text style={styles.subtitle}>{currentConfig.name}</Text>
      </View>

      <ScrollView horizontal style={styles.buttonContainer} showsHorizontalScrollIndicator={false}>
        {Object.entries(graphConfigurations).map(([key, config]) => (
          <TouchableOpacity
            key={key}
            style={[
              styles.configButton,
              selectedConfig === key && styles.configButtonActive,
            ]}
            onPress={() => setSelectedConfig(key)}
          >
            <Text
              style={[
                styles.configButtonText,
                selectedConfig === key && styles.configButtonTextActive,
              ]}
            >
              {config.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.graphContainer}>
        <GraphVisualizer
          data={sampleData}
          specs={currentConfig.specs}
          graphOptions={{
            nodes: {
              shape: 'dot',
              size: 20,
              font: { size: 14, color: '#333' },
              borderWidth: 2,
              shadow: true,
            },
            edges: {
              arrows: 'to',
              font: { size: 12, align: 'middle' },
              color: { color: '#666', highlight: '#333' },
              smooth: { type: 'continuous' },
            },
            physics: {
              stabilization: { iterations: 150 },
              barnesHut: {
                gravitationalConstant: -2000,
                springConstant: 0.001,
                springLength: 200,
              },
            },
            interaction: {
              hover: true,
              selectConnectedEdges: false,
            },
          }}
        />
      </View>

      <View style={styles.legend}>
        <Text style={styles.legendTitle}>Graph Legend:</Text>
        <View style={styles.legendItems}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#97C2FC' }]} />
            <Text style={styles.legendText}>Users</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#FFAB91' }]} />
            <Text style={styles.legendText}>Orders</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: '#C8E6C9' }]} />
            <Text style={styles.legendText}>Products</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginTop: 5,
  },
  buttonContainer: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  configButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    minWidth: 120,
  },
  configButtonActive: {
    backgroundColor: '#007AFF',
  },
  configButtonText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
    fontWeight: '500',
  },
  configButtonTextActive: {
    color: '#fff',
  },
  graphContainer: {
    flex: 1,
    margin: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  legend: {
    backgroundColor: '#fff',
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  legendItems: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  legendText: {
    fontSize: 14,
    color: '#666',
  },
});
