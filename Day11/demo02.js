
// p1 is a dictionary
p1 = {name: "Nilesh", age: 42, address: "Pune"}
console.log("p1:", p1)

// p2 is another dictionary -- with same contents as of p1
p2 = {...p1} // ...p1 --> unpacks dictionary --> name: "Nilesh", age: 42, address: "Pune"
console.log("p2:", p2)

p3 = {...p1, address: "Mumbai"}
// ...p1 --> unpacks dictionary --> name: "Nilesh", age: 42, address: "Pune"
//  adding a new key-value -> address: "Mumbai"
//  but key name is same -- so it overwrites old address key
// so p3 will be --> name: "Nilesh", age: 42, address: "Mumbai"
console.log("p3:", p3)
