import {
  useQuery,
  useMutation,
  useQueryClient,
  type UseQueryResult,
  type UseMutationResult,
} from "@tanstack/react-query";

import apiClient from "../../lib/axios";

export interface Employee {
  id: number;
  fullName: string;
  rank: string;
  position: string;
}

export interface CreateEmployeeData {
  fullName: string;
  rank: string;
  position: string;
}

export interface UpdateEmployeeData {
  fullName?: string;
  rank?: string;
  position?: string;
}

interface ApiResponse<T> {
  data: T;
}

interface UpdateEmployeeVariables {
  id: number;
  data: UpdateEmployeeData;
}

// Отримання всіх працівників
const getEmployees = async (): Promise<Array<Employee>> => {
  const response = await apiClient.get<
    ApiResponse<Array<Employee>>
  >("/employees");

  return response.data.data;
};

// Отримання працівника за ID
const getEmployeeById = async (
  id: number,
): Promise<Employee> => {
  const response = await apiClient.get<ApiResponse<Employee>>(
    `/employees/${id}`,
  );

  return response.data.data;
};

// Створення працівника
const createEmployee = async (
  employee: CreateEmployeeData,
): Promise<Employee> => {
  const response = await apiClient.post<ApiResponse<Employee>>(
    "/employees",
    employee,
  );

  return response.data.data;
};

// Оновлення працівника
const updateEmployee = async ({
  id,
  data,
}: UpdateEmployeeVariables): Promise<Employee> => {
  const response = await apiClient.patch<ApiResponse<Employee>>(
    `/employees/${id}`,
    data,
  );

  return response.data.data;
};

// Видалення працівника
const deleteEmployee = async (
  id: number,
): Promise<void> => {
  await apiClient.delete(`/employees/${id}`);
};

// Отримання списку
export const useEmployees = (): UseQueryResult<
  Array<Employee>,
  Error
> => {
  return useQuery<Array<Employee>, Error>({
    queryKey: ["employees"],
    queryFn: getEmployees,
  });
};

// Отримання одного працівника
export const useEmployee = (
  id: number,
): UseQueryResult<Employee, Error> => {
  return useQuery<Employee, Error>({
    queryKey: ["employees", id],
    queryFn: () => getEmployeeById(id),
    enabled: Number.isInteger(id) && id > 0,
  });
};

// Створення
export const useCreateEmployee = (): UseMutationResult<
  Employee,
  Error,
  CreateEmployeeData
> => {
  const queryClient = useQueryClient();

  return useMutation<Employee, Error, CreateEmployeeData>({
    mutationFn: createEmployee,

    onSuccess: async (): Promise<void> => {
      await queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },
  });
};

// Оновлення
export const useUpdateEmployee = (): UseMutationResult<
  Employee,
  Error,
  UpdateEmployeeVariables
> => {
  const queryClient = useQueryClient();

  return useMutation<Employee, Error, UpdateEmployeeVariables>({
    mutationFn: updateEmployee,

    onSuccess: async (employee): Promise<void> => {
      queryClient.setQueryData(
        ["employees", employee.id],
        employee,
      );

      await queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },
  });
};

// Видалення
export const useDeleteEmployee = (): UseMutationResult<
  void,
  Error,
  number
> => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: deleteEmployee,

    onSuccess: async (): Promise<void> => {
      await queryClient.invalidateQueries({
        queryKey: ["employees"],
      });
    },
  });
};