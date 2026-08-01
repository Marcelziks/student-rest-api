const express = require('express');
const app = express();
const port = 3002;

let students = [];
app.use(express.json());

app.get('/students', (req, res) =>{
  res.json(students);
});

app.post('/students', (req, res)=>{
  let newStudent = req.body;

  //push the new student into your array
  students.push(newStudent);

  // respond back to postman with the student we just added
  res.status(201).json(newStudent);
})

app.get('/students/:id', (req, res) =>{

  //get the ID that the user typed into the url
  let studentId = req.params.id;

  //look through the array to find the student with that ID
  let foundStudent = students.find(s => s.id === Number(studentId));

  // send that specific student back to postman
  res.json(foundStudent);

});

//  app.put because we are updating. 
// use /:id because we need to know WHICH student to update.
app.put('/students/:id', (req, res) => {
  
  //  Identifying the student from the URL (Just like your GET route!)
  let studentId = req.params.id;

  //  Find that student inside your array
  let student = students.find(s => s.id === Number(studentId));

  // Check if the student actually exists
  if (student) {

  // If we found them, overwrite their old details with the new data from Postman (req.body)
    student.name = req.body.name;
    student.course = req.body.course;

  // Send the updated student back to Postman to show it worked
    res.json(student);
  } else {

  // If the ID doesn't match anyone in our array, send a 404 error
    res.status(404).json({ message: "Student not found" });
  }
  
});

// use app.delete because we are removing data
app.delete('/students/:id', (req, res) => {
  let studentId = req.params.id;

  // Reassign the students array to a new array that EXCLUDES the target ID
  students = students.filter(s => s.id !== Number(studentId));

  // Send a success message back to Postman
  res.json({ message: `Student with ID ${studentId} has been deleted` });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
}); 