import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import LoginForm from "./LoginForm";

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function submitWithPassword(password: string) {
  render(<LoginForm />);

  fireEvent.change(screen.getByLabelText("Электронная почта"), {
    target: { value: "loginform@google.com" },
  });

  fireEvent.change(screen.getByLabelText("Пароль"), {
    target: { value: password },
  });

fireEvent.click(screen.getByRole("button", { name: /^Войти$/ }));
}

test("показывает ошибку, если пароль слишком короткий", () => {
  submitWithPassword("123");

  expect(screen.getByRole("status").textContent).toBe(
    "Пароль должен содержать минимум 8 символов.",
  );
});

test("показывает сообщение об успешном входе", () => {
  submitWithPassword("11111111");

  expect(screen.getByRole("status").textContent).toBe("Вход выполнен!");
});