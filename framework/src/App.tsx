// App — главный компонент, который собирает страницу
import LoginForm from "./LoginForm";
export default function App() {
  return (
    <>
      <header>Учебный проект</header>

      <main>
        <h1>Вход в очень нежный аккаунт</h1>

        {/* Сердечко и линии рисуются стилями из index.css */}
        <div className="heart-divider" aria-hidden="true">
          <span className="heart" />
        </div>
        <LoginForm />
      </main>

      <footer>Самостоятельная работа по JavaScript</footer>
    </>
  );
}