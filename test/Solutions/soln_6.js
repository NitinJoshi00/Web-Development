// The Vowel Counter: You need to create a function that counts the number of vowels in a given string. Consider both uppercase and lowercase vowels.


let str = 'This is a string';

function vowelCounter(str) {
    let count = 0;
    for (const char of str.toLowerCase()) {
        if (/[aeiou]/.test(char)) {
            count++;
        }
    }
    return count;
}


// Shorter method
/*
In the regex /[aeiou]/gi, the flags g and i mean:
g — global: This tells the regex engine to find all matches in the string, not just the first one.
i — case-insensitive: This makes the matching ignore case, so it matches both uppercase and lowercase vowels.

So, /[aeiou]/gi means: find all vowels in the string, regardless of case.
*/


// function vowelCounter(str) {
//     const matches = str.match(/[aeiou]/gi);
//     return matches ? matches.length : 0;
// }

console.log("Vowels in string: ", vowelCounter(str));