//RANDOM PASSWORD GENERATOR

function generatePassword(length, includeUppercase, includeLowercase, includeNumbers, includeSymbols) {

    const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+[]{}|;:,.<>?";

    let allowedChars = "";
    let password = "";

    allowedChars += includeUppercase ? uppercaseChars : "";
    allowedChars += includeLowercase ? lowercaseChars : "";
    allowedChars += includeNumbers ? numberChars : "";
    allowedChars += includeSymbols ? symbolChars : "";
    console.log(allowedChars);

    if (length <=0){
        return `Password length should be greater than 0`;
    }

    if (allowedChars.length === 0) {
        return "At least one character type should be selected";
    }

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    return password;
}

const passwordlength = 12;
const includeUppercase = true;
const includeLowercase = true;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePassword(passwordlength, includeUppercase, 
                                 includeLowercase, includeNumbers, includeSymbols);

console.log (`Genereated password: ${password}`);