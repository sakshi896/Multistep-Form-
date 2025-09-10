
const nextBtns = document.querySelectorAll(".next-btn");
const prevBtns = document.querySelectorAll(".prev-btn");
const formSteps = document.querySelectorAll(".form-step");
let formStepsNum = 0;

// Show next step
nextBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    formStepsNum++;
    updateFormSteps();
  });
});

// Show previous step
prevBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    formStepsNum--;
    updateFormSteps();
  });
});

// Function to update steps
function updateFormSteps() {
  formSteps.forEach((step) => {
    step.classList.remove("active");
  });
  formSteps[formStepsNum].classList.add("active");
}