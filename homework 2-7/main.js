const numbers = [4, 8, 6];

let sum = 0;
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i];
}

const average = sum / numbers.length;

console.log("Среднее арифметическое:", average);