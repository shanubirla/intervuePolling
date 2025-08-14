const Teacher = require("../models/teacher.js");
console.log("Teacher import:", Teacher);
console.log("Teacher import:", Teacher);
console.log("Type of Teacher:", typeof Teacher);
exports.TeacherLogin = async(req, res) => {
  const randomNumber = Math.floor(1000 + Math.random() * 9000);
  let teacherUsername = `teacher${randomNumber}`;
  let newTeacher = new Teacher({ username: teacherUsername });
  newTeacher.save();
  let username =newTeacher.username
  res.status(201).json({
    status: "success",
    username,
  });
};
