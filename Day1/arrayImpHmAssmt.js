// Assignment Details:
// Write JavaScript programs using different array methods instead of loops.
// Assignment Requirements:
// 1 Use push() to add elements into an array
// 2 Use pop() to remove the last element
// 3 Use shift() to remove the first element
// 4 Use unshift() to add an element at the beginning
// 5 Use includes() to check whether an element exists
// 6 Use indexOf() to find the position of an element
// 7 Use join() to convert array into string
// 8 Use reverse() to reverse the array
// 9 Use sort() to sort the array

let arr = ['Karthick', 30, true, 'welcome']

// 1 Use push() to add elements into an array
arr.push('newElement');
console.log(arr);

// 2 Use pop() to remove the last element
arr.pop();
console.log(arr);

// 3 Use shift() to remove the first element
arr.shift();
console.log(arr);

// 4 Use unshift() to add an element at the beginning
arr.unshift('firstElement');
console.log(arr);

// 5 Use includes() to check whether an element exists
console.log(arr.includes('Karthick')); // true
console.log(arr.includes('nonExistent')); // false

// 6 Use indexOf() to find the position of an element
console.log(arr.indexOf('Karthick')); // 0
console.log(arr.indexOf('nonExistent')); // -1

// 7 Use join() to convert array into string
let str = arr.join(', ');
console.log(str);

// 8 Use reverse() to reverse the array
arr.reverse();
console.log(arr);

// 9 Use sort() to sort the array
arr.sort();
console.log(arr);
