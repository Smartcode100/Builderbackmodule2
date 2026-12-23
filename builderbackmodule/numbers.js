function secondLargest(numbers) {
  return [...new Set(numbers)].sort((a, b) => b - a)[1];
}

module.exports = { secondLargest};