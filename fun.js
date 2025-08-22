function generatePassword(length) {
    const includeUppercase = document.getElementById("uppercase").checked;
    const includeLowercase = document.getElementById("lowercase").checked;
    const includeNumbers = document.getElementById("numbers").checked;
    const includeSymbols = document.getElementById("symbols").checked;
  
    let chars = "";
  
    if (includeUppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLowercase) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumbers) chars += "0123456789";
    if (includeSymbols) chars += "!@#$%^&*()_+[]{}<>?/";
  
    if (chars === "") {
      return " Please select at least one character type!";
    }
  
    let password = "";
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      password += chars[randomIndex];
    }
  
    return password;
  }
  
  function generatePasward() {
    const lengthInput = document.getElementById("length");
    const length = parseInt(lengthInput.value) || 12; 
  
    const password = generatePassword(length);
    document.getElementById("output").textContent = " Generated Password: " + password;
  }