function rankByScore(students) {
  return [...students]
    .sort((a, b) => b.score - a.score)
    .map((student) => student.name);
}

module.exports={rankByScore};