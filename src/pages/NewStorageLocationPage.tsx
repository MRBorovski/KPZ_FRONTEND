import { useNavigate } from "@tanstack/react-router";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useEmployees } from "../features/employees/api";
import { useCreateStorageLocation } from "../features/storage-locations/api";

const storageLocationSchema = z.object({
  name: z.string().min(2, "Назва складу занадто коротка"),
  employeeId: z.number().int().positive(
    "Оберіть відповідального працівника",
  ),
});

type StorageLocationFormData = z.infer<
  typeof storageLocationSchema
>;

export function NewStorageLocationPage(): React.JSX.Element {
  const navigate = useNavigate();

  const {
    data: employees,
    isLoading,
    isError,
  } = useEmployees();

  const createMutation = useCreateStorageLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<StorageLocationFormData>({
    resolver: zodResolver(storageLocationSchema),
  });

  const onSubmit = (data: StorageLocationFormData): void => {
    createMutation.mutate(data, {
      onSuccess: (): void => {
        void navigate({ to: "/storage-locations" });
      },
    });
  };

  if (isLoading) {
    return (
      <div className="p-10">
        Завантаження працівників...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-10 text-red-500">
        Не вдалося завантажити працівників.
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Додати місце зберігання
      </h1>

      <form
        className="space-y-4 max-w-md"
        onSubmit={(event): void => {
          void handleSubmit(onSubmit)(event);
        }}
      >
        <div>
          <label
            className="block mb-1"
            htmlFor="storage-name"
          >
            Назва складу
          </label>

          <input
            className="border p-2 w-full rounded"
            id="storage-name"
            placeholder="Наприклад, Склад №3"
            {...register("name")}
          />

          {errors.name && (
            <p className="text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            className="block mb-1"
            htmlFor="storage-employee"
          >
            Відповідальний працівник
          </label>

          <select
            className="border p-2 w-full rounded"
            id="storage-employee"
            {...register("employeeId", {
              valueAsNumber: true,
            })}
          >
            <option value="">
              Оберіть працівника
            </option>

            {employees?.map((employee) => (
              <option
                key={employee.id}
                value={employee.id}
              >
                {employee.fullName}
              </option>
            ))}
          </select>

          {errors.employeeId && (
            <p className="text-red-500">
              {errors.employeeId.message}
            </p>
          )}
        </div>

        <button
          className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
          disabled={createMutation.isPending}
          type="submit"
        >
          {createMutation.isPending
            ? "Створення..."
            : "Створити"}
        </button>

        {createMutation.isError && (
          <p className="text-red-500">
            Помилка створення складу.
          </p>
        )}
      </form>
    </div>
  );
}