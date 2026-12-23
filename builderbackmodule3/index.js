const numbers = require('./numbers');

const scores = [4, 9, 2, 9, 7, 4, 3, 8];

console.log('chunk:', numbers.chunk(scores, 2));

const students = require('./students');
const list = [
  { name: 'Ada', score: 82 },
  { name: 'Bola', score: 45 },
  { name: 'Chidi', score: 68 },];
  console.log('rankByScore:', students.rankByScore(list));

  const words = require('./words');
  const fruits = ['apple', 'banana', 'avocado', 'banana', 'cherry'];
  console.log('groupByFirstLetter:', words.groupByFirstLetter(fruits));


