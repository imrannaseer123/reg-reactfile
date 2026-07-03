// Simple database to store registered student data in-memory
export const studentsList = [];

// Function to add a student to the list
export const addStudent = (student) => {
  studentsList.push(student);
};
