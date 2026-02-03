const numbers = [5, 20, 15];
numbers[1] = 10;
console.log(numbers);

const strings = ["Apple", "Banana", "Orange"];
strings.push("Kiwi");
console.log(strings);

const sumArray = [1, 2, 3, 4, 5];
const totalSum = sumArray.reduce((acc, curr) => acc + curr, 0);
console.log(totalSum);

const fiveNumbers = [10, 20, 30, 40, 50];
for (let i = 0; i < fiveNumbers.length; i++) {
  console.log(fiveNumbers[i]);
}

const words = ["JS", "Programming", "Code", "HTML", "CSS"];
for (const word of words) {
  if (word.length > 5) {
    console.log(word);
  }
}

const tenNumbers = [19, 15, 9, 80, 13, 50, 3, 99, 15, 61];
let maxVal = Math.max(...tenNumbers);
console.log(maxVal);

const mixedNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (const num of mixedNumbers) {
  if (num % 2 === 0) {
    console.log(num);
  }
}