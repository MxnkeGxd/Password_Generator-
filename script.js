function generatePassword() {
  const length =+ document.getElementById("length").value;
  const upper = document.getElementById("uppercase").checked;
  const lower = document.getElementById("lowercase").checked;
  const nums = document.getElementById("numbers").checked;
  const syms = document.getElementById("symbols").checked;
  const U = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const L = "abcdefghijklmnopqrstuvwxyz";
  const N = "0123456789";
  const S = "!@#$%^&*()_+[]{}<>?/";
  let chars = "";
  if (upper) chars += U;
  if (lower) chars += L;
  if (nums) chars += N;
  if (syms) chars += S;
  if (!chars) return alert("Select at least one option");
  let pass = "";
  for (let i = 0; i < length; i++) {
    pass += chars[Math.floor(Math.random() * chars.length)];
  }
  document.getElementById("password").value = pass;
  checkStrength(pass);
}
function copyPassword() {
  const pwd = document.getElementById("password");
  if (!pwd.value) return;
  navigator.clipboard.writeText(pwd.value);
  alert("Password copied!");
}
function checkStrength(password) {
  let score = 0;
  if (password.length >= 12) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const strength = ["Very Weak", "Weak", "Medium", "Strong", "Very Strong"];
  document.getElementById("strength").textContent =
    "Strength: " + strength[score - 1];
}

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
const element = document.getElementById("glados-text");
const targetText = element.dataset.text;
let iteration = 0;
const interval = setInterval(() => {
  element.textContent = targetText
    .split("")
    .map((char, index) => {
      if (index < iteration) return char;
      return letters[Math.floor(Math.random() * letters.length)];
    })
    .join("");

  if (iteration >= targetText.length) {
    clearInterval(interval);
  }

  iteration += 1 / 3;
}, 40);


