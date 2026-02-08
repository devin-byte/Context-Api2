import React, { createContext, useState, useEffect } from 'react';

export interface Student {
  id: string;
  name: string;
}

interface StudentsContextType {
  students: Student[];
  addStudent: (name: string) => void;
}

export const StudentsContext = createContext<StudentsContextType | undefined>(undefined);

export const StudentsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    const initialStudents: Student[] = [
      { id: '1', name: 'Juan' },
      { id: '2', name: 'María' },
      { id: '3', name: 'Carlos' },
      { id: '4', name: 'Ana' },
      { id: '5', name: 'Luis' },
      { id: '6', name: 'Pedro' },
      { id: '7', name: 'Sofía' },
      { id: '8', name: 'Miguel' },
      { id: '9', name: 'Laura' },
      { id: '10', name: 'José' },
    ];

    setStudents(initialStudents);

    const timer = setTimeout(() => {
      setStudents(prev => [...prev, { id: Date.now().toString(), name: 'Nuevo estudiante' }]);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const addStudent = (name: string) => {
    setStudents(prev => [
      ...prev,
      { id: Date.now().toString(), name }
    ]);
  };

  return (
    <StudentsContext.Provider value={{ students, addStudent }}>
      {children}
    </StudentsContext.Provider>
  );
};