const totalPrice = document.getElementById("total-price");
const prices = {
  1: 195,
  2: 345,
  3: 528
};

function selectOption(pairCount) {
  document.getElementById(`pair${pairCount}`).checked = true;

  totalPrice.textContent = prices[pairCount].toFixed(2);

  [2, 3].forEach(i => {
    const selector = document.getElementById(`selectors-${i}`);
    if (selector) {
      if (i === pairCount) {
        selector.classList.remove("hidden");
      } else {
        selector.classList.add("hidden");
      }
    }
  });
}
