function isAdult(user) {
    return user.age >= 18;
}
var result = isAdult({ id: "u01", name: "John" });
console.log(result); // ควรได้ false
// Error ที่เจอคือ
