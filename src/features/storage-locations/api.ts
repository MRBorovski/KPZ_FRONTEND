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

export interface StorageLocation {
  id: number;
  name: string;
  employee: Employee;
}

export interface CreateStorageLocationData {
  name: string;
  employeeId: number;
}

export interface UpdateStorageLocationData {
  name?: string;
  employeeId?: number;
}

interface ApiResponse<T> {
  data: T;
}

interface UpdateStorageLocationVariables {
  id: number;
  data: UpdateStorageLocationData;
}

// Отримання всіх місць зберігання
const getStorageLocations = async (): Promise<
  Array<StorageLocation>
> => {
  const response = await apiClient.get<
    ApiResponse<Array<StorageLocation>>
  >("/storage-locations");

  return response.data.data;
};

// Отримання місця за ID
const getStorageLocationById = async (
  id: number,
): Promise<StorageLocation> => {
  const response = await apiClient.get<
    ApiResponse<StorageLocation>
  >(`/storage-locations/${id}`);

  return response.data.data;
};

// Створення
const createStorageLocation = async (
  data: CreateStorageLocationData,
): Promise<StorageLocation> => {
  const response = await apiClient.post<
    ApiResponse<StorageLocation>
  >("/storage-locations", data);

  return response.data.data;
};

// Оновлення
const updateStorageLocation = async ({
  id,
  data,
}: UpdateStorageLocationVariables): Promise<StorageLocation> => {
  const response = await apiClient.patch<
    ApiResponse<StorageLocation>
  >(`/storage-locations/${id}`, data);

  return response.data.data;
};

// Видалення
const deleteStorageLocation = async (
  id: number,
): Promise<void> => {
  await apiClient.delete(`/storage-locations/${id}`);
};

// Отримання списку
export const useStorageLocations = (): UseQueryResult<
  Array<StorageLocation>,
  Error
> => {
  return useQuery<Array<StorageLocation>, Error>({
    queryKey: ["storage-locations"],
    queryFn: getStorageLocations,
  });
};

// Отримання одного місця
export const useStorageLocation = (
  id: number,
): UseQueryResult<StorageLocation, Error> => {
  return useQuery<StorageLocation, Error>({
    queryKey: ["storage-locations", id],
    queryFn: () => getStorageLocationById(id),
    enabled: Number.isInteger(id) && id > 0,
  });
};

// Створення
export const useCreateStorageLocation = (): UseMutationResult<
  StorageLocation,
  Error,
  CreateStorageLocationData
> => {
  const queryClient = useQueryClient();

  return useMutation<
    StorageLocation,
    Error,
    CreateStorageLocationData
  >({
    mutationFn: createStorageLocation,

    onSuccess: async (): Promise<void> => {
      await queryClient.invalidateQueries({
        queryKey: ["storage-locations"],
      });
    },
  });
};

// Оновлення
export const useUpdateStorageLocation = (): UseMutationResult<
  StorageLocation,
  Error,
  UpdateStorageLocationVariables
> => {
  const queryClient = useQueryClient();

  return useMutation<
    StorageLocation,
    Error,
    UpdateStorageLocationVariables
  >({
    mutationFn: updateStorageLocation,

    onSuccess: async (location): Promise<void> => {
      queryClient.setQueryData(
        ["storage-locations", location.id],
        location,
      );

      await queryClient.invalidateQueries({
        queryKey: ["storage-locations"],
      });
    },
  });
};

// Видалення
export const useDeleteStorageLocation = (): UseMutationResult<
  void,
  Error,
  number
> => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, number>({
    mutationFn: deleteStorageLocation,

    onSuccess: async (): Promise<void> => {
      await queryClient.invalidateQueries({
        queryKey: ["storage-locations"],
      });
    },
  });
};