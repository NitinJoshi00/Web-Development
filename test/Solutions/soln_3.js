// The Mirror Mirror: Imagine you have a string, and you need to create a new string that is a mirror image of the original. Write a function that appends the reversed version of the original string to itself.


let str = "This is a sample string"


let ultistr = str.split(" ").map(i => i.split("").reverse().join("")).reverse().join(" ");


str = str + ultistr
console.log(str)