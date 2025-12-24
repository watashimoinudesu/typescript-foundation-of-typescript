function processData(data: unknown): string {
  if (typeof data === "string") {
    return data.toUpperCase();
    }
  if (typeof data === "number") {
    return "Not a string";
    }
    return "Invalid data"
  }
  
console.log(processData("hello")); // ควรได้ "HELLO"
console.log(processData(123)); // ควรได้ "Not a string"

// Error ที่เจอคือ
// Property 'toUpperCase' does not exist on type 'unknown'.
//unknown = TypeScript ไม่รู้ว่าเป็นชนิดอะไร
//toUpperCase() ใช้ได้เฉพาะกับ string
//TypeScript ไม่ยอมให้เรียก method ใด ๆ บน unknown จนกว่าจะมีการตรวจสอบชนิดก่อน