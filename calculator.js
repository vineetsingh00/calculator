  let currentDisplay = '';
  const display = document.querySelector('#display');
  const buttons = document.querySelectorAll('.button');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const value = button.getAttribute('data-value');

      if (value === 'clearAll') {
        currentDisplay = '';
      } else if (value === 'clearOne') {
        currentDisplay = currentDisplay.slice(0, -1);
      } else if (value === '=') {
        try {
          currentDisplay = eval(currentDisplay).toString();
        } catch {
          currentDisplay = 'Error';
        }
      } else {
        currentDisplay += value;
      }

      display.value = currentDisplay;
    });
  });

const calculator = document.getElementById("calculator");
const toggleBtn = document.getElementById("toggle-theme");

toggleBtn.addEventListener("click", () => {
  calculator.classList.toggle("light-mode");
  calculator.classList.toggle("dark-mode");

  toggleBtn.textContent = calculator.classList.contains("light-mode") ? "🌙" : "🌞";
});