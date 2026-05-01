const passwordOutput = document.getElementById('passwordOutput');
const lengthRange = document.getElementById('lengthRange');
const lengthValue = document.getElementById('lengthValue');
const includeLower = document.getElementById('includeLower');
const includeUpper = document.getElementById('includeUpper');
const includeNumbers = document.getElementById('includeNumbers');
const includeSymbols = document.getElementById('includeSymbols');
const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const strengthLabel = document.getElementById('strengthLabel');
const strengthBar = document.getElementById('strengthBar');
const savedPassword = document.getElementById('savedPassword');

const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+[]{}|;:,.<>?/~`-=';

const saveKey = 'passwordGenerator.lastPassword';

function updateLengthValue() {
  lengthValue.textContent = lengthRange.value;
}

function getStrength(password) {
  let score = 0;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  const length = password.length;

  if (hasLower) score += 1;
  if (hasUpper) score += 1;
  if (hasNumber) score += 1;
  if (hasSymbol) score += 1;
  if (length >= 12) score += 1;
  if (length >= 20) score += 1;

  const labels = ['Very Weak', 'Weak', 'Moderate', 'Good', 'Strong', 'Very Strong'];
  const widths = [10, 30, 50, 70, 90, 100];
  return { label: labels[Math.min(score, labels.length - 1)], width: widths[Math.min(score, widths.length - 1)] };
}

function updateStrength(password) {
  if (!password) {
    strengthLabel.textContent = '-';
    strengthBar.style.setProperty('--strength-width', '0%');
    strengthBar.style.background = '#e5e7eb';
    strengthBar.innerHTML = '';
    return;
  }

  const result = getStrength(password);
  strengthLabel.textContent = result.label;
  strengthBar.innerHTML = '';
  const fill = document.createElement('div');
  fill.style.height = '100%';
  fill.style.width = `${result.width}%`;
  fill.style.borderRadius = '999px';
  fill.style.background = result.width < 40 ? '#f97316' : result.width < 70 ? '#f59e0b' : '#34d399';
  strengthBar.appendChild(fill);
}

function generatePassword() {
  const length = Number(lengthRange.value);
  const parts = [];
  let charPool = '';

  if (includeLower.checked) {
    charPool += LOWER;
    parts.push(LOWER[Math.floor(Math.random() * LOWER.length)]);
  }
  if (includeUpper.checked) {
    charPool += UPPER;
    parts.push(UPPER[Math.floor(Math.random() * UPPER.length)]);
  }
  if (includeNumbers.checked) {
    charPool += NUMBERS;
    parts.push(NUMBERS[Math.floor(Math.random() * NUMBERS.length)]);
  }
  if (includeSymbols.checked) {
    charPool += SYMBOLS;
    parts.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
  }

  if (!charPool) {
    alert('Select at least one character type to generate a password.');
    return '';
  }

  const remainingCount = Math.max(length - parts.length, 0);
  for (let i = 0; i < remainingCount; i += 1) {
    const randomChar = charPool[Math.floor(Math.random() * charPool.length)];
    parts.push(randomChar);
  }

  for (let i = parts.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [parts[i], parts[j]] = [parts[j], parts[i]];
  }

  return parts.join('');
}

function saveLastPassword(password) {
  try {
    localStorage.setItem(saveKey, password);
    savedPassword.textContent = password || 'None';
  } catch (error) {
    console.warn('Unable to save password:', error);
  }
}

function loadLastPassword() {
  const stored = localStorage.getItem(saveKey);
  savedPassword.textContent = stored || 'None';
}

function copyToClipboard(text) {
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    copyBtn.textContent = 'Copied!';
    setTimeout(() => {
      copyBtn.textContent = 'Copy';
    }, 1500);
  }).catch(() => {
    alert('Copying to clipboard failed.');
  });
}

lengthRange.addEventListener('input', () => {
  updateLengthValue();
});

generateBtn.addEventListener('click', () => {
  const password = generatePassword();
  if (!password) return;
  passwordOutput.textContent = password;
  updateStrength(password);
  saveLastPassword(password);
});

copyBtn.addEventListener('click', () => {
  copyToClipboard(passwordOutput.textContent);
});

window.addEventListener('load', () => {
  updateLengthValue();
  loadLastPassword();
  updateStrength('');
});
