"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
const person = { name: "minh", age: 20 };
const job = { title: "it", salary: 1500 };
const merged = mergeObjects(person, job);
console.log(merged);
//# sourceMappingURL=b4.js.map