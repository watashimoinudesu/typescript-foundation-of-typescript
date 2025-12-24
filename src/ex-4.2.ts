function processData(data: unknown): string {
  let result = ""
  if(typeof data === "string"){
    return result = data.toUpperCase();
  }else {
    return result = "Not a string"
  }
  
}

console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
