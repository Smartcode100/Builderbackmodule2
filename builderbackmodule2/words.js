function countOccurrences(words) {
  return words.reduce((counts, word) => {
    counts[word] = (counts[word] || 0) + 1;
    return counts;
  }, {});
}

module.exports={countOccurrences};