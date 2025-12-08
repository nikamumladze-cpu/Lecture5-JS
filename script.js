const textarea = document.getElementById("message");
const charCountDisplay = document.getElementById("charCount");
const MAX_LENGTH = 100;

function updateCounter() {
  let currentLength = textarea.value.length;

  if (currentLength > MAX_LENGTH) {
    textarea.value = textarea.value.substring(0, MAX_LENGTH);
    currentLength = MAX_LENGTH;
  }

  charCountDisplay.textContent = currentLength;

  if (currentLength === MAX_LENGTH) {
    charCountDisplay.parentElement.classList.add("limit-reached");
  } else {
    charCountDisplay.parentElement.classList.remove("limit-reached");
  }
}

textarea.addEventListener("input", updateCounter);

updateCounter();
