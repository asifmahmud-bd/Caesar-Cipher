// FR007	Caesar Cipher Implementation
// Caesar Cipher encryption program that: takes a phrase and a shift number from process.argv, 
// applies the shift (both positive and negative), and outputs the encrypted text.	

const alphabet = "abcdefghijklmnopqrstuvwxyz";

//Store the encrypted message
let encryptedPhrase = "";


// Get inputs from the command line
const phrase = process.argv[2];
const shift =  Number(process.argv[3]);

for(let latter of phrase){

    // Keep spaces, other non-alphabet or number characters unchanged
    if(!alphabet.includes(latter)){

        encryptedPhrase += latter;
        continue;
    }

    // Find the letter's position in the alphabet
    const latterPosition = alphabet.indexOf(latter.toLowerCase());

    // Calculate the new position using shift
    const newPosition = (latterPosition + shift + 26) % 26;

    // Get the new encrypted letter using newPosition
    const encryptedLatter = alphabet[newPosition];

    // Adding the encrypted letter to the result
    encryptedPhrase += encryptedLatter;
}

console.log('New encrypted message is: ', encryptedPhrase);

