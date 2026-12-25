import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useCreateEmployee } from "../features/employees/api";

const employeeSchema = z.object({
  fullName: z.string().min(3, "Ім'я занадто коротке"),
  rank: z.string().min(2, "Вкажіть звання"),
  position: z.string().min(2, "Вкажіть посаду"),
});

type EmployeeFormData = z.infer<typeof employeeSchema>;

export function NewEmployeePage(): React.JSX.Element {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
  });

  const createEmployeeMutation = useCreateEmployee();

  const onSubmit = (data: EmployeeFormData): void => {
    createEmployeeMutation.mutate(data);
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Створення працівника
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
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
          disabled={createEmployeeMutation.isPending}
          type="submit"
        >
          {createEmployeeMutation.isPending
            ? "Створення..."
            : "Створити"}
        </button>

        {createEmployeeMutation.isSuccess && (
          <p className="text-green-600">
            Працівника успішно створено!
          </p>
        )}

        {createEmployeeMutation.isError && (
          <p className="text-red-600">
            Помилка створення працівника.
          </p>
        )}
      </form>
    </div>
  );
}