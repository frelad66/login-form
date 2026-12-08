import { isPasswordLongEnough } from "./validation";
function getElement<T extends Element>(
  selector: string,
  elementType: new () => T,
): T {
  const element = document.querySelector(selector);

  if (!(element instanceof elementType)) {
    throw new Error(`Не найден нужный элемент: ${selector}`);
  }

  return element;
}

const form = getElement("#login-form", HTMLFormElement);
const email = getElement("#email", HTMLInputElement);
const password = getElement("#password", HTMLInputElement);
const remember = getElement("#remember", HTMLInputElement);
const message = getElement("#login-message", HTMLParagraphElement);

const savedEmailKey = "nezhny-account-email";

const savedEmail = localStorage.getItem(savedEmailKey);

if (savedEmail) {
  email.value = savedEmail;
  remember.checked = true;
}

// конфети из сердечек
function showHeartConfetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const submitButton = getElement('button[type="submit"]', HTMLButtonElement);

  const directions = [-64, -32, 0, 32, 64];

  directions.forEach((distance) => {
    const heart = document.createElement("span");
    heart.className = "heart heart-confetti";
    heart.setAttribute("aria-hidden", "true");
    heart.style.setProperty("--drift", `${distance}px`);

    heart.addEventListener("animationend", () => heart.remove(), {
      once: true,
    });
    submitButton.append(heart);
  });
}

//Проверка полей
function handleSubmit(event: SubmitEvent) {
  event.preventDefault();

  const enteredEmail = email.value.trim();
  const enteredPassword = password.value;

  if (enteredEmail === "") {
    message.textContent = "Введите электронную почту.";
    return;
  }

  if (email.validity.typeMismatch) {
    message.textContent = "Введите почту в формате name@example.com.";
    return;
  }

  if (!isPasswordLongEnough(enteredPassword)) {
    message.textContent = "Пароль должен содержать минимум 8 символов.";
    return;
  }

  if (
    enteredEmail !== "loginform@google.com" ||
    enteredPassword !== "11111111"
  ) {
    message.textContent = "Почта или пароль не совпадают с учебными данными.";
    return;
  }

  message.textContent = "Вход выполнен!";
  showHeartConfetti();

  if (remember.checked) {
    localStorage.setItem(savedEmailKey, enteredEmail);
  } else {
    localStorage.removeItem(savedEmailKey);
  }
}

form.addEventListener("submit", handleSubmit);

const socialButtons = form.querySelectorAll('button[type="button"]');

socialButtons.forEach((button) => {
  button.addEventListener("click", () => {
    message.textContent =
      "В учебной форме вход через Google и Apple не подключён.";
  });
});
