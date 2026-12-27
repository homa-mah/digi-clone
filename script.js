//شمارش معکوس شگفت‌انگیز 
const timers = document.querySelectorAll(".timer");

timers.forEach(function (timer) {
  const hSpan = timer.querySelector('[data-unit="h"]');
  const mSpan = timer.querySelector('[data-unit="m"]');
  const sSpan = timer.querySelector('[data-unit="s"]');

  const startSeconds =
    Number(hSpan.textContent) * 3600 + Number(mSpan.textContent) * 60 + Number(sSpan.textContent);
  let remaining = startSeconds;

  function show(num) {
    return num.toLocaleString("fa-IR", { minimumIntegerDigits: 2 });
  }

  function tick() {
    const h = Math.floor(remaining / 3600);
    const m = Math.floor((remaining % 3600) / 60);
    const s = remaining % 60;

    hSpan.textContent = show(h);
    mSpan.textContent = show(m);
    sSpan.textContent = show(s);

    remaining = remaining - 1;
    if (remaining < 0) {
      remaining = startSeconds;
    }
  }

  tick();
  setInterval(tick, 1000);
});

//بازگشت به بالا 
const scrollTopBtn = document.getElementById("scroll-top");

scrollTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

//  دکمه ثبت 
const emailInput = document.getElementById("newsletter-email");
const newsletterBtn = document.getElementById("newsletter-btn");

emailInput.addEventListener("input", function () {
  const valid = emailInput.checkValidity() && emailInput.value !== "";
  newsletterBtn.classList.toggle("bg-[#ef394e]", valid);
  newsletterBtn.classList.toggle("bg-[#dddddf]", !valid);
});

newsletterBtn.addEventListener("click", function () {
  if (emailInput.checkValidity() && emailInput.value !== "") {
    newsletterBtn.textContent = "ثبت شد ✓";
    emailInput.value = "";
  }
});

const floatTop = document.getElementById("float-top");
const headerBar = document.querySelector("header");

window.addEventListener("scroll", function () {
  floatTop.classList.toggle("hidden", window.scrollY < 600);
  headerBar.classList.toggle("shadow-md", window.scrollY > 0);
});

floatTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// سبد خرید
const cartCount = document.getElementById("cart-count");
const toast = document.getElementById("toast");
let count = Number(localStorage.getItem("cart")) || 0;

function showCart() {
  cartCount.textContent = count.toLocaleString("fa-IR");
  cartCount.classList.toggle("hidden", count === 0);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("opacity-0");
  setTimeout(function () {
    toast.classList.add("opacity-0");
  }, 1800);
}

document.querySelectorAll(".amazing-swiper .swiper-slide").forEach(function (card) {
  card.classList.add("cursor-pointer");
  card.addEventListener("click", function () {
    count = count + 1;
    localStorage.setItem("cart", count);
    showCart();
    showToast("به سبد خرید اضافه شد");
  });
});

showCart();
