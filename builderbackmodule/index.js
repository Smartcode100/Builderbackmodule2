const numbers = require('./numbers');

const scores = [2,14,20,25];
console.log('secondLargest:', numbers.secondLargest(scores));

const students = require('./students');
const list = [
  { name: 'Ada', score: 82 },
  { name: 'Bola', score: 45 },
  { name: 'Chidi', score: 68 },];
console.log('getPassed:', students.getPassed(list, 50));

const words = require('./words');
const fruits = ['apple', 'banana', 'avocado', 'banana', 'cherry'];
console.log('longestWord:', words.longestWord(fruits));