function chunk(numbers, size) {
  const result = [];
  for (let i = 0; i < numbers.length; i += size) {
    result.push(numbers.slice(i, i + size));
  }
  return result;
}

module.exports={chunk};