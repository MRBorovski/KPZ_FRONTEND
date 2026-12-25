import { useEffect } from "react";

import {
  useNavigate,
  useParams,
} from "@tanstack/react-router";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { useEmployees } from "../features/employees/api";

import {
  useStorageLocation,
  useUpdateStorageLocation,
} from "../features/storage-locations/api";

const storageLocationSchema = z.object({
  name: z.string().min(2, "Назва складу занадто коротка"),
  employeeId: z.number().int().positive(
    "Оберіть відповідального працівника",
  ),
});

type StorageLocationFormData = z.infer<
  typeof storageLocationSchema
>;

export function EditStorageLocationPage(): React.JSX.Element {
  const { locationId } = useParams({
    from: "/storage-locations/$locationId",
  });

  const id = Number(locationId);
  const navigate = useNavigate();

  const {
    data: location,
    isLoading,
    isError,
  } = useStorageLocation(id);

  const {
    data: employees,
    isLoading: employeesLoading,
    isError: employeesError,
  } = useEmployees();

  const updateMutation = useUpdateStorageLocation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StorageLocationFormData>({
    resolver: zodResolver(storageLocationSchema),
  });

  useEffect((): void => {
    if (location) {
      reset({
        name: location.name,
        employeeId: location.employee?.id,
      });
    }
  }, [location, reset]);

  const onSubmit = (data: StorageLocationFormData): void => {
    updateMutation.mutate(
      { id, data },
      {
        onSuccess: (): void => {
          void navigate({ to: "/storage-locations" });
        },
      },
    );
  };

  if (isLoading || employeesLoading) {
    return (
      <div className="p-10">
        Завантаження даних...
      </div>
    );
  }

  if (isError || !location) {
    return (
      <div className="p-10">
        Склад не знайдено.
      </div>
    );
  }

  if (employeesError) {
    return (
      <div className="p-10 text-red-500">
        Не вдалося завантажити працівників.
      </div>
    );
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Редагувати місце зберігання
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
            htmlFor="edit-storage-name"
          >
            Назва складу
          </label>

          <input
            className="border p-2 w-full rounded"
            id="edit-storage-name"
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
            htmlFor="edit-storage-employee"
          >
            Відповідальний працівник
          </label>

          <select
            className="border p-2 w-full rounded"
            id="edit-storage-employee"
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
            Помилка оновлення складу.
          </p>
        )}
      </form>
    </div>
  );
}