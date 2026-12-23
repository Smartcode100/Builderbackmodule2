function getPassed(students, passMark) {
  return students
    .filter((student) => student.score >= passMark)
    .map((student) => student.name);
}

module.exports={getPassed};