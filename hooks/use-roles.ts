"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";

export function useRoles(params?: Record<string, any>) {
  const {
    data: roles,
    isLoading: isLoadingRoles,
    error: rolesError,
    refetch: refetchRoles,
  } = useQuery({
    queryKey: ["roles", params],
    queryFn: () => apiClient.roles.getAll(params),
  });

  // Handle errors
  if (rolesError) {
    toast.error("Failed to fetch roles.");
  }

  return {
    roles: roles || [],
    isLoading: isLoadingRoles,
    error: rolesError,
    refetch: () => {
      refetchRoles();
    },
  };
}

export function useRoleById(id: any) {
  const {
    data: role,
    isLoading: isLoadingRole,
    error: roleError,
    refetch: refetchRole,
  } = useQuery({
    queryKey: ["role", id],
    queryFn: () => apiClient.roles.getById(id),
    enabled: !!id
  });

  // Handle errors
  if (roleError) {
    toast.error("Failed to fetch role.");
  }

  return {
    role: role || [],
    isLoading: isLoadingRole,
    error: roleError,
    refetch: () => {
      refetchRole();
    },
  };
}

export function usePermissions(params?: Record<string, any>) {
  const {
    data: permissions,
    isLoading: isLoadingPermissions,
    error: permissionsError,
    refetch: refetchPermissions,
  } = useQuery({
    queryKey: ["permissions", params],
    queryFn: () => apiClient.roles.getPermissions(params),
  });

  // Handle errors
  if (permissionsError) {
    toast.error("Failed to fetch roles.");
  }

  return {
    permissions: permissions || [],
    isLoading: isLoadingPermissions,
    error: permissionsError,
    refetch: () => {
      refetchPermissions();
    },
  };
}

export function useAddRole() {
  const queryClient = useQueryClient();

  const {
    mutate: addRole,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (data: Record<string, any>) =>
      apiClient.roles.addRole(data),
    onSuccess: () => {
      toast.success("Role added successfully.");
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    },
  });

  return {
    addRole,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useEditRole() {
  const queryClient = useQueryClient();

  const {
    mutate: editRole,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Record<string, any>;
    }) => apiClient.roles.editRole(id, data),

    onSuccess: () => {
      toast.success("Role updated successfully.");
      queryClient.invalidateQueries({ queryKey: ["role"] });
    },

    onError: (error: any) => {
      toast.error("Failed to update role.");
    },
  });

  return {
    editRole,
    isLoading,
    isError,
    isSuccess,
  };
}