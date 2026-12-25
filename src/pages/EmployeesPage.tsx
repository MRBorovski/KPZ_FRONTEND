import { Link } from "@tanstack/react-router";

import {
  useEmployees,
  useDeleteEmployee,
} from "../features/employees/api";

export function EmployeesPage(): React.JSX.Element {
  const { data, isLoading, isError } = useEmployees();
  const deleteMutation = useDeleteEmployee();

  const handleDelete = (id: number): void => {
    const confirmed = window.confirm(
      "Ви впевнені, що хочете видалити працівника?",
    );

    if (confirmed) {
      deleteMutation.mutate(id);
    }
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
        Помилка завантаження працівників.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-800">
          Працівники
        </h1>

        <Link
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          to="/employees/new"
        >
          + Додати працівника
        </Link>
      </div>

      {deleteMutation.isError && (
        <p className="text-red-600">
          Помилка видалення працівника.
        </p>
      )}

      <div className="overflow-x-auto bg-white rounded-xl border">
        <table className="min-w-full text-left">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">ПІБ</th>
              <th className="p-4">Звання</th>
              <th className="p-4">Посада</th>
              <th className="p-4">Дії</th>
            </tr>
          </thead>

          <tbody>
            {data?.map((employee) => (
              <tr
                 key={employee.id}
                 className="border-t hover:bg-slate-50"
                >
                <td className="p-4">{employee.id}</td>
                <td className="p-4 font-medium">
                  {employee.fullName}
                </td>
                <td className="p-4">{employee.rank}</td>
                <td className="p-4">{employee.position}</td>

                <td className="p-4">
                  <div className="flex gap-2">
                   <Link
  className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
  to="/employees/$employeeId"
  params={{
    employeeId: String(employee.id),
  }}
>
                      Редагувати
                    </Link>

                    <button
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 disabled:opacity-50"
                      disabled={deleteMutation.isPending}
                      type="button"
                      onClick={(): void => {
                        handleDelete(employee.id);
                      }}
                    >
                      Видалити
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data?.length === 0 && (
        <p className="text-slate-500 text-center">
          Працівників поки немає.
        </p>
      )}
    </div>
  );
}