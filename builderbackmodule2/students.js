function averageScore(students) {
  if (students.length === 0) return 0;
  const total = students.reduce((sum, student) => sum + student.score, 0);
  return total / students.length
}

module.exports={averageScore};