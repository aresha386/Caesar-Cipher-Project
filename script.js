const keyInput = document.getElementById('key');
keyInput.oninput = () => document.getElementById('keyVal').innerText = keyInput.value;

function caesar(text, shift) {
  return text.replace(/[a-z]/gi, char => {
    let base = char <= 'Z' ? 65 : 97;
    return String.fromCharCode((char.charCodeAt(0) - base + shift) % 26 + base);
  });
}

function encrypt() {
  let text = document.getElementById('text').value;
  let key = parseInt(keyInput.value);
  document.getElementById('result').innerText = caesar(text, key);
}

function decrypt() {
  let text = document.getElementById('text').value;
  let key = parseInt(keyInput.value);
  document.getElementById('result').innerText = caesar(text, 26 - key);
}

function bruteForce() {
  let text = document.getElementById('text').value;
  let output = "";
  for (let i = 1; i < 26; i++) {
    output += "Key " + i + ": " + caesar(text, 26 - i) + "\n";
  }
  document.getElementById('result').innerText = output;
}

function clearAll() {
  document.getElementById('text').value = "";
  document.getElementById('result').innerText = "Your result will appear here...";
}
function copyResult() {
  let text = document.getElementById("result").innerText;
  navigator.clipboard.writeText(text);
  alert("Result Copied!");
}
