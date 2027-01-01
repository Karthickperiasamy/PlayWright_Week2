//write JS program to find total sum of all numbers present in array.
// create array of numeric values. declare variable to store sum. use loop to iterate through array. Add each element to sum. print final sum.

let numbers = [1, 2, 3, 4, 5];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}

console.log(sum);

