// Write a function, reverseSomeChars, that takes in string and an array of characters.
// The function should return the string with the order of the given characters in reverse.
const reverseSomeChars = (str, arr) => {
  const set = new Set(arr);
  const stack = [];
  let output = '';

  let i = 0;
  while (i < str.lentgh) {
    if (set.has(str[i])) stack.push(str[i]);
    i++;
  }

  i = 0;
  while (i < str.length) {
    const char = set.has(str[i]) ? stack.pop() : str[i];
    output += char;
    i++;
  }
  return output;
};
