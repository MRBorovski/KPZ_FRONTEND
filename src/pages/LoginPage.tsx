import { useState } from "react";

import { useNavigate } from "@tanstack/react-router";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useLogin } from "../features/auth/api";

const loginSchema = z.object({
  email: z.email("Некоректний email"),
  password: z.string().min(1, "Введіть пароль"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginPage(): React.JSX.Element {
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginFormData): void => {
    loginMutation.mutate(data, {
      onSuccess: (): void => {
        void navigate({ to: "/" });
      },
    });
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">
        Вхід до системи
      </h1>

      <form
        className="space-y-4"
        onSubmit={(event): void => {
          void handleSubmit(onSubmit)(event);
        }}
      >
        {/* Email */}
        <div>
          <label
            className="block mb-1"
            htmlFor="login-email"
          >
            Email
          </label>

          <input
            autoComplete="username"
            className="border p-2 w-full rounded"
            id="login-email"
            placeholder="admin@admin.com"
            type="email"
            {...register("email")}
          />

          {errors.email && (
            <p className="text-red-500">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Пароль */}
        <div>
          <label
            className="block mb-1"
            htmlFor="login-password"
          >
            Пароль
          </label>

          <div className="relative">
            <input
              autoComplete="current-password"
              className="border p-2 pr-24 w-full rounded"
              id="login-password"
              placeholder="Введіть пароль"
              type={showPassword ? "text" : "password"}
              {...register("password")}
            />

            <button
  aria-pressed={showPassword}
  className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-600 hover:text-blue-800 text-sm font-medium"
  type="button"
  aria-label={
    showPassword
      ? "Приховати пароль"
      : "Показати пароль"
  }
  onClick={(): void => {
    setShowPassword(!showPassword);
  }}
>
              {showPassword ? "Приховати" : "Показати"}
            </button>
          </div>

          {errors.password && (
            <p className="text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Кнопка входу */}
        <button
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          disabled={loginMutation.isPending}
          type="submit"
        >
          {loginMutation.isPending ? "Вхід..." : "Увійти"}
        </button>

        {/* Помилка авторизації */}
        {loginMutation.isError && (
          <p className="text-red-500">
            Не вдалося увійти. Перевірте email і пароль.
          </p>
        )}
      </form>
    </div>
  );
}