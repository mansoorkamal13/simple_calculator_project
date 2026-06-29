let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    let value = button.getAttribute("data-value");

    if (!value) return;

    // 🧹 CLEAR ALL
    if (value === "C") {
      display.value = "";
      return;
    }

    // 🔙 BACKSPACE
    if (value === "back") {
      display.value = display.value.slice(0, -1);
      return;
    }

    // ⚖️ EQUALS (CALCULATE)
    if (value === "=") {
      try {
        display.value = eval(display.value);
      } catch (error) {
        display.value = "Error";
      }
      return;
    }

    // 🔁 +/- TOGGLE
    if (value === "+/-") {
      if (display.value) {
        display.value = display.value.startsWith("-")
          ? display.value.slice(1)
          : "-" + display.value;
      }
      return;
    }

    // 📊 PERCENTAGE
    if (value === "%") {
      if (display.value) {
        display.value = eval(display.value) / 100;
      }
      return;
    }

    // ❌ PREVENT DOUBLE OPERATORS
    let operators = ["+", "-", "*", "/"];
    let lastChar = display.value.slice(-1);

    if (operators.includes(value)) {
      if (operators.includes(lastChar)) {
        display.value = display.value.slice(0, -1) + value;
        return;
      }
    }

    // ➕ NORMAL INPUT
    display.value += value;
  });
});
