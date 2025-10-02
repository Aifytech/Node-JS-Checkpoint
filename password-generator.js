const generator = require('generate-password');

function createPassword() {
  const password = generator.generate({
    length: 12,          // length of password
    numbers: true,       // include numbers
    symbols: true,       // include symbols
    uppercase: true,     // include uppercase letters
    lowercase: true,     // include lowercase letters
    strict: true         // enforce at least one of each character type
  });

  console.log("Generated Password:", password);
}

createPassword();