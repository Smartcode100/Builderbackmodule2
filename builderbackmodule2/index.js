const numbers = require('./numbers');

const scores=[4,2,2,4,5,5,2,3,1,1];
console.log('removeDuplicates:', numbers.removeDuplicates(scores));

const students = require('./students');
const list = [
  { name: 'Ada', score:50},
  { name: 'Bola', score:40},
  { name: 'Chidi', score:70}];
  console.log('averageScore:', students.averageScore(list));

  const words = require('./words');
  const fruits = ['apple', 'banana', 'avocado', 'banana', 'mango'];
  console.log('countOccurrences:', words.countOccurrences(fruits));