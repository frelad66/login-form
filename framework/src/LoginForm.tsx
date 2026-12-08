import { useState } from "react";
import type { CSSProperties, FormEvent } from "react";
import SocialButtons from "./SocialButtons";

const savedEmailKey = "nezhny-account-email";
const heartDirections = [-64, -32, 0, 32, 64];

export default function LoginForm() {
  const [message, setMessage] = useState("");
  const [confettiRun, setConfettiRun] = useState(0);
  const [savedEmail] = useState(
    () => localStorage.getItem(savedEmailKey) ?? "",
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email") ?? "").trim();
    const password = String(fields.get("password") ?? "");

    if (email === "") {
      setMessage("Введите электронную почту.");
      return;
    }

    const emailInput =
      event.currentTarget.querySelector<HTMLInputElement>("#email");

    if (emailInput?.validity.typeMismatch) {
      setMessage("Введите почту в формате name@example.com.");
      return;
    }

    if (password.length < 8) {
      setMessage("Пароль должен содержать минимум 8 символов.");
      return;
    }

    if (email !== "loginform@google.com" || password !== "11111111") {
      setMessage("Почта или пароль не совпадают с учебными данными.");
      return;
    }

    setMessage("Вход выполнен!");

    if (fields.has("remember")) {
      localStorage.setItem(savedEmailKey, email);
    } else {
      localStorage.removeItem(savedEmailKey);
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setConfettiRun((run) => run + 1);
    }
  }

  return (
    <form id="login-form" onSubmit={handleSubmit} noValidate>
      <SocialButtons
        onSocialClick={() =>
          setMessage("В учебной форме вход через Google и Apple не подключён.")
        }
      />

      <div>
        <label htmlFor="email">Электронная почта</label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={savedEmail}
          required
        />
      </div>

      <div>
        <label htmlFor="password">Пароль</label>
        <input id="password" name="password" type="password" required />
      </div>

      <label>
        <input
          id="remember"
          name="remember"
          type="checkbox"
          defaultChecked={savedEmail !== ""}
        />
        Сохранять сессию
      </label>

      <button type="submit">
        Войти
        {confettiRun > 0 &&
          heartDirections.map((distance) => (
            <span
              key={`${confettiRun}-${distance}`}
              className="heart heart-confetti"
              aria-hidden="true"
              style={{ "--drift": `${distance}px` } as CSSProperties}
            />
          ))}
      </button>

      <p id="login-message" role="status">{message}</p>
    </form>
  );
}