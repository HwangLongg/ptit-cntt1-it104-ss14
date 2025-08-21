"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function findFirstDivisibleByTwo(arr) {
    return arr.find(item => typeof item === "number" && item % 2 === 0);
}
console.log(findFirstDivisibleByTwo([1, 3, 5, 8, 10]));
console.log(findFirstDivisibleByTwo([1, 3, 5]));
console.log(findFirstDivisibleByTwo(["a", "b", "c"]));
//# sourceMappingURL=b5.js.map