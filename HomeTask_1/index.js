"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRandomNumber = getRandomNumber;
function getRandomNumber() {
    var num = Math.floor(Math.random() * 1000) + 1;
    return num;
}
var num = getRandomNumber();
console.log(num);
