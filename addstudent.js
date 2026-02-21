const prompt = require("prompt-sync")()

// IMPORT FUNCTIONS FROM MODULE
const {
  addStudent,
  getStudents,
  deleteStudent,
  findStudent,
  getPassedStudents,
  updateStudent
} = require("./data/studentData")

while (true) {

  console.log("\n--- STUDENT MANAGEMENT SYSTEM ---")
  console.log("1 Add student")
  console.log("2 Show students")
  console.log("6 Delete student")
  console.log("7 Search student")
  console.log("8 Show passed students")
  console.log("9 Update student marks")
  console.log("0 Exit")

  let choice = prompt("Enter choice: ")

  // ADD STUDENT
  if (choice === "1") {

    let name = prompt("Enter student name: ")
if(!name) {
console.log("Name can not be empty")
continue
}
    let marks = Number(prompt("Enter marks: "))
if(isNaN(marks)) {
console.log("Marks must be a number")
continue
}

    addStudent(name, marks)
    console.log("Student added")

  }

  // SHOW STUDENTS
  else if (choice === "2") {

    let students = getStudents()

    if (students.length === 0) {
      console.log("No students available")
    } else {
      console.log("Student list:")
      console.log(students)
    }

  }

  // DELETE STUDENT
  else if (choice === "6") {

    let name = prompt("Enter name to delete: ")

    if (deleteStudent(name)) {
      console.log("Student deleted")
    } else {
      console.log("Student not found")
    }

  }

  // SEARCH STUDENT
  else if (choice === "7") {

    let name = prompt("Enter name to search: ")
    let result = findStudent(name)

    if (result) {
      console.log("Found:", result)
    } else {
      console.log("Student not found")
    }

  }

  // SHOW PASSED STUDENTS
  else if (choice === "8") {

    let passed = getPassedStudents()

    if (passed.length > 0) {
      console.log("Passed students:")
      console.log(passed)
    } else {
      console.log("No student passed")
    }

  }

  // UPDATE STUDENT
  else if (choice === "9") {

    let name = prompt("Enter student name to update: ")
    let newMarks = Number(prompt("Enter new marks: "))

    if (updateStudent(name, newMarks)) {
      console.log("Student updated")
    } else {
      console.log("Student not found")
    }

  }

  // EXIT
  else if (choice === "0") {
    console.log("Goodbye")
    break
  }

  else {
    console.log("Invalid choice")
  }
}
