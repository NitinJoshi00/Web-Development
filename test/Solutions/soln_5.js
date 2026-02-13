// The Sum Selector: You are working on a function that should sum all numbers in an array until it encounters a negative number. Write a function that performs this summation.

let arr = [1, 2, 1, 2, 1, 2, 1, 2, 34, 3, 43, 43, -23, 45, 32];

function sumSelector(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length && arr[i] >= 0; i++) {
        sum += arr[i];
    }
    return sum

}


console.log(sumSelector(arr))