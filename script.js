const offerBoxes = document.querySelectorAll(".offer-box");
const totalAmount = document.getElementById("total-amount");

offerBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    offerBoxes.forEach((b) => b.classList.remove("active"));

    box.classList.add("active");

    const radio = box.querySelector('input[type="radio"]');
    if (radio) radio.checked = true;

    const price = box.getAttribute("data-price");
    totalAmount.textContent = `$${price} USD`;
  });
});
