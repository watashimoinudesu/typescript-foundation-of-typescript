function sumEvenNumbers(numbers: number[]): number {
 let result = []
 for (let i in numbers){
  if(numbers[i] %2 === 0){
    result.push(numbers[i])
  }else{
    result.push(0)
  }
 }
 return result.reduce((acc , curr)=> acc +curr)
}

console.log(sumEvenNumbers([1, 2, 3, 4, 5, 6])); // 12
console.log(sumEvenNumbers([11, 13, 15])); // 0
