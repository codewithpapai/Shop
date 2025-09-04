import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const fruits = [
  { id: '1', name: 'Apple', price: 2.0 },
  { id: '2', name: 'Banana', price: 1.5 },
  { id: '3', name: 'Mango', price: 3.0 },
];

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Fruit Shop</Text>
      <FlatList
        data={fruits}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item}>
            <Text>{item.name} - ${item.price}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  item: { padding: 16, borderBottomWidth: 1, borderBottomColor: '#eee' }
});