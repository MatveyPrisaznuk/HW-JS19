const inputElements = document.querySelectorAll('input[type="radio"]');

inputElements.forEach((input) => {
  input.addEventListener("change", (event) => {
    document.body.style.background = event.target.value;
  });
});

const activeInput = document.querySelector('input[type="radio"]:checked');
if (activeInput) {
  document.body.style.background = activeInput.value;
}

//--------------------------

const inputEl = document.querySelector("#name-input");
const spanRef = document.querySelector("#name-output");

inputEl.addEventListener("input", (event) => {
  if (event.target.value === "") {
    spanRef.textContent = "незнайомець";
  } else {
    spanRef.textContent = event.target.value;
  }
});

//--------------------------

const inputRef = document.querySelector("#validation-input");
inputRef.addEventListener("blur", (event) => {
  const reqLength = +event.target.dataset.length;
  const curLegth = event.target.value.length;
  inputRef.classList.remove("valid", "invalid");
  if (curLegth === reqLength) {
    inputRef.classList.add("valid");
  } else {
    inputRef.classList.add("invalid");
  }
});

//--------------------------

const inpRef = document.querySelector("#font-size-control");
const textRef = document.querySelector("#text");

inpRef.addEventListener("input", (event) => {
  textRef.style.fontSize = event.target.value + "px";
});
