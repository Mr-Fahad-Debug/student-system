const fs = require("fs")

let students = []

// LOAD DATA
if (fs.existsSync("students.json")) {
  let data = fs.readFileSync("students.json")
  students = JSON.parse(data)
}

// SAVE DATA
function saveData() {
  fs.writeFileSync("students.json", JSON.stringify(students))
}

// ADD STUDENT
function addStudent(name, marks) {
  students.push({ name, marks })
  saveData()
}

// GET STUDENTS
function getStudents() {
  return students
}

// DELETE STUDENT
function deleteStudent(name) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].name === name) {
      students.splice(i, 1)
      saveData()
      return true
    }
  }
  return false
}

// SEARCH STUDENT
function findStudent(name) {
  return students.find(student => student.name === name)
}

// FILTER PASSED
function getPassedStudents() {
  return students.filter(student => student.marks >= 50)
}

// UPDATE STUDENT
function updateStudent(name, newMarks) {
  for (let i = 0; i < students.length; i++) {
    if (students[i].name === name) {
      students[i].marks = newMarks
      saveData()
      return true
    }
  }
  return false
}

module.exports = {
  addStudent,
  getStudents,
  deleteStudent,
  findStudent,
  getPassedStudents,
  updateStudent
}
