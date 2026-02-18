import { dom } from "./dom.js";
import { state } from "./state.js";
import { renderHabits } from "./render.js";
import { addHabit } from "./habits.js";

// Enable button only when input has text
dom.habitInput.addEventListener("input", () => {
  dom.addHabitBtn.disabled = dom.habitInput.value.trim() === "";
});

dom.addHabitBtn.addEventListener("click", () => {
  addHabit(dom.habitInput.value.trim());
  dom.habitInput.value = "";
  dom.addHabitBtn.disabled = true;
  renderHabits();
});

// Filter buttons
dom.filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    state.currentFilter = button.dataset.filter;
    dom.filterButtons.forEach(btn => btn.classList.remove("active-filter"));
    button.classList.add("active-filter");
    renderHabits();
  });
});

// Initial render
renderHabits();
