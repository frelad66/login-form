const form = document.querySelector("#login-form");
const email = document.querySelector("#email");
const password = document.querySelector("#password");
const message = document.querySelector("#login-message");
// сохранение сессии
const remember = document.querySelector("#remember");
const savedEmailKey = "nezhny-account-email";
const savedEmail = localStorage.getItem(savedEmailKey);

if (savedEmail) {
  email.value = savedEmail;
  remember.checked = true;
}
//Функция анимации после входа
function showHeartConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const submitButton = form.querySelector('button[type="submit"]');
  const directions = [-64, -32, 0, 32, 64];

  directions.forEach((distance) => {
    const heart = document.createElement("span");
    heart.className = "heart heart-confetti";
    heart.setAttribute("aria-hidden", "true");
    heart.style.setProperty("--drift", `${distance}px`);
    heart.addEventListener("animationend", () => heart.remove(), { once: true });
    submitButton.append(heart);
  });
}

// проверка данных
function handleSubmit(event) {
  event.preventDefault();
  if (email.value.trim() === "") {
    message.textContent = "Введите электронную почту.";
    return;
  }
  if (email.validity.typeMismatch) {
    message.textContent = "Введите почту в формате name@example.com.";
    return;
  }

  if (password.value.length < 8) {
    message.textContent = "Пароль должен содержать минимум 8 символов.";
    return;
  }

    if (email.value.trim() === "loginform@google.com" && password.value === "11111111") {
    message.textContent = "Вход выполнен!";
    showHeartConfetti();
    if (remember.checked) {
      localStorage.setItem(savedEmailKey, email.value.trim());
    } else {
      localStorage.removeItem(savedEmailKey);
    }
  } else {
    message.textContent = "Почта или пароль не совпадают с учебными данными.";
  }
}

form.addEventListener("submit", handleSubmit);
// Реакция на кнопки др входа
const socialButtons = form.querySelectorAll('button[type="button"]');

socialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    message.textContent = "В данной учебной форме вход через Google и Apple не подключён";
  });
});