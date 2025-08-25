const totalPrice = document.getElementById("total-price");
const dropdownContainer = document.getElementById("dropdown-container");

const prices = {
  1: 10.00,
  2: 18.00,
  3: 24.00
};

function selectOption(value) {
  document.getElementById(`unit${value}`).checked = true;
  totalPrice.textContent = prices[value].toFixed(2);

  // Hide all selectors first
  [2, 3].forEach(i => {
    const container = document.getElementById(`selectors-${i}`);
    if (container) {
      container.classList.add("hidden");
      container.innerHTML = ""; 
    }
  });

  if (value > 1) {
    const container = document.getElementById(`selectors-${value}`);
    container.classList.remove("hidden");

    for (let i = 1; i <= value; i++) {
      const row = document.createElement("div");
      row.innerHTML = `
        #${i}
        <select>
          <option>Size</option>
          <option>S</option>
          <option>M</option>
          <option>L</option>
        </select>
        <select>
          <option>Colour</option>
          <option>Black</option>
          <option>White</option>
        </select>
      `;
      container.appendChild(row);
    }
  }
}
