// Example 1: Count length of last word in string
let s = "Hello World"
console.log(s)
//count length of last word in string by splitting string into array of words and find last word and calculate lenght of that

let words = s.split(' ');
let lastWord = words[words.length - 1];
console.log(lastWord.length);



// example 2: trim string, split string to words, identify last word, calculate length of last word, return the length.
let str = "   fly me   to   the moon  "
console.log(str)
let trimmedStr = str.trim();
let words1 = trimmedStr.split(' ');
let lastWord1 = words1[words1.length - 1];
console.log(lastWord1.length);

//example 3: write function to check if two strins are anagrams.
// Remove spaces and convert all letters to same case. Sort the characters. compare sorted strings. Return the Result.

// input1: listen, silent
// input2: hello, world

function areAnagrams(str1, str2) {
    let normalizedStr1 = str1.replace(/\s+/g, '').toLowerCase();
    let normalizedStr2 = str2.replace(/\s+/g, '').toLowerCase();
    let sortedStr1 = normalizedStr1.split('').sort().join('');
    let sortedStr2 = normalizedStr2.split('').sort().join('');
    return sortedStr1 === sortedStr2;
}   

console.log(areAnagrams('listen', 'silent')); // true
console.log(areAnagrams('hello', 'world')); // false
