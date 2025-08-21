"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function partialUpdate(obj, updates) {
    return { ...obj, ...updates };
}
const person = { name: 'Alice', age: 30, job: 'Developer' };
console.log(partialUpdate(person, { age: 31 }));
console.log(partialUpdate(person, { name: 'Bob', job: 'Designer' }));
//# sourceMappingURL=b8.js.map