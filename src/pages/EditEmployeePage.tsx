import { useEffect } from "react";

import {
  useNavigate,
  useParams,
} from "@tanstack/react-router";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  useEmployee,
  useUpdateEmployee,
} from "../features/employees/api";

const employeeSchema = z.object({
  fullName: z.string().min(3, "Ім'я занадто коротке"),
  rank: z.string().min(2, "Вкажіть звання"),
  position: z.string().min(2, "Вкажіть посаду"),
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

export function EditEmployeePage(): React.JSX.Element {
  const { employeeId } = useParams({
    from: "/employees/$employeeId",
  });

  const id = Number(employeeId);
  const navigate = useNavigate();

  const {
    data: employee,
    isLoading,
    isError,
  } = useEmployee(id);

  const updateMutation = useUpdateEmployee();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
  });

  useEffect((): void => {
    if (employee) {
      reset({
        fullName: employee.fullName,
        rank: employee.rank,
        position: employee.position,
      });
    }
  }, [employee, reset]);

  const onSubmit = (data: EmployeeFormData): void => {
    updateMutation.mutate(
      { id, data },
      {
        onSuccess: (): void => {
          void navigate({ to: "/employees" });
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="p-10">
        Завантаження працівника...
      </div>
    );
  }

  if (isError || !employee) {
    return (
      <div className="p-10">
        Працівника не знайдено.
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Редагування працівника
      </h1>

      <form
        className="space-y-4 max-w-md"
        onSubmit={(event): void => {
          void handleSubmit(onSubmit)(event);
        }}
      >
        <div>
          <input
            className="border p-2 w-full"
            placeholder="ПІБ"
            {...register("fullName")}
          />

          {errors.fullName && (
            <p className="text-red-500">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div>
          <input
            className="border p-2 w-full"
            placeholder="Звання"
            {...register("rank")}
          />

          {errors.rank && (
            <p className="text-red-500">
              {errors.rank.message}
            </p>
          )}
        </div>

        <div>
          <input
            className="border p-2 w-full"
            placeholder="Посада"
            {...register("position")}
          />

          {errors.position && (
            <p className="text-red-500">
              {errors.position.message}
            </p>
          )}
        </div>

        <button
          className="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
          disabled={updateMutation.isPending}
          type="submit"
        >
          {updateMutation.isPending
            ? "Збереження..."
            : "Зберегти зміни"}
        </button>

        {updateMutation.isError && (
          <p className="text-red-500">
            Помилка оновлення працівника.
          </p>
        )}
      </form>
    </div>
  );
}