
//my JS- functions

const inputText = document.querySelector("#inputText");
const changeTextBtn = document.querySelector("#okBtn");
const saveInput = document.querySelector("#saveInput");

changeTextBtn.addEventListener(
  'click', toUpperCases
);

function toUpperCases() {
  const textInput = inputText.value.toUpperCase();
  saveInput.textContent = textInput;

  console.log(textInput);
  inputText.value = " ";
};

