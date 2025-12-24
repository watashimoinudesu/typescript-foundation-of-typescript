function sumEvenNumbers(numbers: number[]): number {
  //Start Coding Here
  let total : number = 0;
  for (let i = 0; i < numbers.length; i++) {
      if (numbers[i] %2 === 0) {
        total += numbers[i];
      }    
  }
  return total;
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12
console.log(sumEvenNumbers([11, 13, 15])); // 0

