function groupByFirstLetter(words) {
  return words.reduce((groups, word) => {
    const letter = word[0];
    groups[letter] = groups[letter] || [];
    groups[letter].push(word);
    return groups;
  }, {});}
module.exports={groupByFirstLetter};