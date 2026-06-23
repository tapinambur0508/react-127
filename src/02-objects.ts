/**
 * - Типізація об'єктів
 * - Використання interface
 * - Опціональні (?) та readonly поля
 */

interface Student {
  name: string;
  age: number;
  course: string;
  readonly averageMark: number;
  isOnline: boolean;
  university: string;
  promocode?: string;
}

const student1: Student = {
  name: "Dave",
  age: 20,
  course: "Bachelor",
  averageMark: 80.5,
  isOnline: false,
  university: "Neoversity",
};

student1.name;
student1.unknown;

const student2: Student = {
  name: "Mary",
  age: 22,
  course: "Master",
  averageMark: 100,
  isOnline: true,
  university: "Neoversity",
  promocode: "GOIT",
};

console.log(student2.averageMark);
student2.averageMark = 10;
