import {
  Link,
  Outlet,
  useNavigate,
} from "@tanstack/react-router";

import { useAuthStore } from "../store/authStore";

export function RootLayout(): React.JSX.Element {
  const navigate = useNavigate();

  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = (): void => {
    logout();

    void navigate({ to: "/login" });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Бічне меню */}
      <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">
        <h1 className="text-xl font-bold mb-10">
          Inventory System
        </h1>

        <nav className="flex flex-col gap-3">
          <Link
            className="p-3 rounded hover:bg-slate-700"
            to="/"
          >
            Головна
          </Link>

          <Link
            className="p-3 rounded hover:bg-slate-700"
            to="/employees"
          >
            Працівники
          </Link>

          <Link
            className="p-3 rounded hover:bg-slate-700"
            to="/storage-locations"
          >
            Місця зберігання
          </Link>

          {token ? (
            <button
              className="p-3 rounded bg-red-600 hover:bg-red-700 text-left"
              type="button"
              onClick={handleLogout}
            >
              Вийти
            </button>
          ) : (
            <Link
              className="p-3 rounded bg-blue-600 hover:bg-blue-700"
              to="/login"
            >
              Увійти
            </Link>
          )}
        </nav>
      </aside>

      {/* Основний вміст */}
      <main className="flex-1 p-8">
        <header className="bg-white p-5 rounded-xl shadow mb-6">
          <h2 className="text-xl font-semibold text-slate-800">
            Система обліку майна та персоналу
          </h2>
        </header>

        <section className="bg-white rounded-xl shadow p-6">
          <Outlet />
        </section>
      </main>
    </div>
  );
}
