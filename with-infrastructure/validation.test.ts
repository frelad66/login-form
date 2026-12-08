import { expect, test } from "vitest";
import { isPasswordLongEnough } from "./validation";

// Проверка пароля на один символ короче минимума
test("7 символов — пароль слишком короткий", () => {
  expect(isPasswordLongEnough("1234567")).toBe(false);
});

// Проверка пароля из 8 символов
test("8 символов — длина пароля подходит", () => {
  expect(isPasswordLongEnough("12345678")).toBe(true);
});