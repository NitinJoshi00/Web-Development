// The Password Validator: You are building a password validation feature. Create a function that checks if a given password meets the following criteria: at least 8 characters long, contains both uppercase and lowercase letters, and includes at least one digit.

function passValidator(pass) {
    if (pass.length < 8) return "Password needs to be at least 8 characters long.";
    if (!/[A-Z]/.test(pass) || !/[a-z]/.test(pass)) return "Password needs to contain both upper and lower case alphabets.";
    if (!/\d/.test(pass)) return "Password needs to contain at least one digit.";
    return "Password is good";
}

let pass = "Pass@123";
console.log(passValidator(pass));
