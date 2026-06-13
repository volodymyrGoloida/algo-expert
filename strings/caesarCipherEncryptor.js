// abc ,
function caesarCipherEncryptor(string, key) {
  const arr = [];
  const maxCharCode = 122;
  const minCharCode = 96;
  const caesarCipherEncryptorHelper = (str, diffOfCharCode) => {
    if (diffOfCharCode > maxCharCode) {
      const newDiff = minCharCode + (diffOfCharCode - maxCharCode);
      caesarCipherEncryptorHelper(str, newDiff);
    } else {
      arr.push(String.fromCharCode(diffOfCharCode));
      return;
    }
  };
  string.split("").forEach((element) => {
    const newCharCode = element.charCodeAt() + key;
    caesarCipherEncryptorHelper(element, newCharCode);
  });
  return arr.join("");
}


const res = caesarCipherEncryptor("xyz", 2);
res;

function caesarCipherEncryptoRefactored(string, key) {
  const arr = [];
  const maxCharCode = 'z'.charCodeAt(); // 122
  const minCharCode = 'a'.charCodeAt(); - 1 // 96 - 1 = 97
  const caesarCipherEncryptorHelper = (str, diffOfCharCode) => {
    if (diffOfCharCode >= maxCharCode) {
      const newDiff = minCharCode + (diffOfCharCode - maxCharCode);
      caesarCipherEncryptorHelper(str, newDiff);
    } else {
      arr.push(String.fromCharCode(diffOfCharCode));
      return;
    }
  };
  string.split("").forEach((element) => {
    const newCharCode = element.charCodeAt() + key;
    caesarCipherEncryptorHelper(element, newCharCode);
  });
  return arr.join("");
}