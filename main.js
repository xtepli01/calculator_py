document.addEventListener("DOMContentLoaded", () => {
  const resultInput = document.getElementById("result");
  const buttons = document.querySelectorAll(".buttons button");

  let currentInput = "";
  let operatorSet = false;

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const value = button.getAttribute("data-value");

      if (value === "C") {
        currentInput = "";
        resultInput.value = "0";
        operatorSet = false;
        return;
      }

      if (value === "=") {
        try {
          const evaluated = eval(currentInput);
          resultInput.value = evaluated;
          currentInput = evaluated.toString();
          operatorSet = false;
        } catch (error) {
          resultInput.value = "Помилка";
          currentInput = "";
        }
        return;
      }

      // Запобігаємо повторному введенню оператора
      if (["+", "-", "*", "/"].includes(value)) {
        if (operatorSet || currentInput === "") return;
        operatorSet = true;
      } else {
        operatorSet = false;
      }

      currentInput += value;
      resultInput.value = currentInput;
    });
  });
});


