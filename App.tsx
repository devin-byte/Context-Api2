import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,ScrollView,SafeAreaView, SafeAreaViewBase } from 'react-native';
import { StudentsProvider } from './context/StudentsContext';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';

export default function App() {
  return (
    <StudentsProvider>
      <SafeAreaView>
      <ScrollView style={{ padding: 20, marginTop: 40 }} >
        <Text style={{ fontSize: 24, marginBottom: 20 }}>
          Lista de Estudiantes
        </Text>
        <StudentForm />
        <StudentList />
      </ScrollView>
      </SafeAreaView>
    </StudentsProvider>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
   
  },
});