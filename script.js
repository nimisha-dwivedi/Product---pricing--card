
const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");

const prices = document.querySelectorAll(".price");
const periods = document.querySelectorAll(".card p");

monthlyBtn.addEventListener("click", function () {
  prices.forEach(price => {
    price.textContent = "₹" + price.dataset.month;
  });

  periods.forEach(period => {
    period.textContent = "per month";
  });

  monthlyBtn.classList.add("active");
  yearlyBtn.classList.remove("active");
});

yearlyBtn.addEventListener("click", function () {
  prices.forEach(price => {
    price.textContent = "₹" + price.dataset.year;
  });

  periods.forEach(period => {
    period.textContent = "per year";
  });

  yearlyBtn.classList.add("active");
  monthlyBtn.classList.remove("active");
});

