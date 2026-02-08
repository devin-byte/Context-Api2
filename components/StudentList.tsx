import React, { useContext } from 'react';
import { View, Text, FlatList } from 'react-native';
import { StudentsContext } from '../context/StudentsContext';

export default function StudentList() {
  const context = useContext(StudentsContext);

  if (!context) {
    return <Text>Error: Contexto no disponible</Text>;
  }

  const { students } = context;

  return (
    <FlatList
      data={students}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Text style={{ fontSize: 18, marginVertical: 4 }}>
          • {item.name}
        </Text>
      )}
    />
  );
}