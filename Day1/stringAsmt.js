let string = 'level'
character = string.split('')
let reverseString = ''
for (let i = character.length - 1; i >= 0; i--) {
    reverseString += character[i];
}   
console.log(reverseString);
if (string === reverseString) {
    console.log('The given string is a palindrome');
}   
else {
    console.log('The given string is not a palindrome');
}   
