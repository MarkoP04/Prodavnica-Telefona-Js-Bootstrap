// Korpa

let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const price = parseFloat(button.dataset.price);

    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Telefon dodat u korpu!");
  });
});

// Filtriranje po brendovima

const filters = document.querySelectorAll(".brand-filter");
const phones = document.querySelectorAll(".phone-card");

filters.forEach((filter) => {
  filter.addEventListener("change", () => {
    const activeBrands = Array.from(filters)
      .filter((f) => f.checked)
      .map((f) => f.value);

    phones.forEach((phone) => {
      const brand = phone.dataset.brand;

      if (activeBrands.length === 0 || activeBrands.includes(brand)) {
        phone.style.display = "block";
      } else {
        phone.style.display = "none";
      }
    });
  });
});
