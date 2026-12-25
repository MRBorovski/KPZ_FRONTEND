import { Link } from "@tanstack/react-router";

import { useEmployees } from "../features/employees/api";
import { useStorageLocations } from "../features/storage-locations/api";

export const Home = (): React.JSX.Element => {
  const {
    data: employees,
    isLoading: employeesLoading,
  } = useEmployees();

  const {
    data: locations,
    isLoading: locationsLoading,
  } = useStorageLocations();

  const isLoading = employeesLoading || locationsLoading;

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Панель керування
        </h1>

        <p className="text-slate-500 mt-2">
          Загальна інформація про персонал та місця зберігання
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-blue-800">
            Працівники
          </h2>

          <p className="text-4xl font-bold text-blue-900 mt-4">
            {isLoading ? "..." : employees?.length ?? 0}
          </p>

          <Link
            className="inline-block mt-4 text-blue-600 font-medium hover:underline"
            to="/employees"
          >
            Переглянути працівників →
          </Link>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-green-800">
            Місця зберігання
          </h2>

          <p className="text-4xl font-bold text-green-900 mt-4">
            {isLoading ? "..." : locations?.length ?? 0}
          </p>

          <Link
            className="inline-block mt-4 text-green-600 font-medium hover:underline"
            to="/storage-locations"
          >
            Переглянути склади →
          </Link>
        </div>

      </div>

      <div className="bg-white border rounded-xl p-6">
        <h2 className="text-xl font-semibold text-slate-800 mb-3">
          Про систему
        </h2>

        <p className="text-slate-600">
          Цей застосунок призначений для обліку працівників,
          місць зберігання та відповідальних осіб.
          Система використовує React, TypeScript, Express,
          TypeORM та PostgreSQL.
        </p>
      </div>

    </div>
  );
};