"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { toast } from "sonner";
import { parseApiError } from "@/utils/helpers";

export function useUsers(params?: Record<string, any>) {
  const {
    data: users,
    isLoading: isLoadingUsers,
    error: usersError,
    refetch: refetchUsers,
  } = useQuery({
    queryKey: ["users", params],
    queryFn: () => apiClient.users.getAll(params),
  });

  // Handle errors
  if (usersError) {
    toast.error("Failed to fetch users.");
  }

  return {
    users: users || [],
    isLoading: isLoadingUsers,
    error: usersError,
    refetch: () => {
      refetchUsers();
    },
  };
}

export function useUserById(id: any) {
  const {
    data: user,
    isLoading: isLoadingUser,
    error: userError,
    refetch: refetchUser,
  } = useQuery({
    queryKey: ["user", id],
    queryFn: () => apiClient.users.getById(id),
  });

  // Handle errors
  if (userError) {
    toast.error("Failed to fetch user.");
  }

  return {
    user: user || [],
    isLoading: isLoadingUser,
    error: userError,
    refetch: () => {
      refetchUser();
    },
  };
}

export function useRoleUsers(roleId: any) {
  const {
    data: users,
    isLoading: isLoadingUsers,
    error: usersError,
    refetch: refetchUsers,
  } = useQuery({
    queryKey: ["roleUsers", roleId],
    queryFn: () => apiClient.users.getRoleUsers(roleId),
  });

  // Handle errors
  if (usersError) {
    toast.error("Failed to fetch user.");
  }

  return {
    users: users || [],
    isLoading: isLoadingUsers,
    error: usersError,
    refetch: () => {
      refetchUsers();
    },
  };
}

export function useDeactivateMember(activate: boolean) {
  const queryClient = useQueryClient();

  const {
    mutate: deactivateMember,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (memberId: string | undefined) =>
      apiClient.users.activateDeactivateCustomer({ memberId, activate }),
    onSuccess: () => {
      toast.success("Member deactivated successfully.");
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: () => {
      toast.error("Failed to deactivate member.");
    },
  });

  return {
    deactivateMember,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useInviteMember() {
  const queryClient = useQueryClient();

  const {
    mutate: inviteMember,
    isPending: isLoading,
    error: isError,
    isSuccess,
  } = useMutation({
    mutationFn: (data: Record<string, any>) =>
      apiClient.users.inviteMember(data),
    onSuccess: () => {
      toast.success("Member invited successfully.");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (error) => {
      const errorMessage = parseApiError(error);
      toast.error(errorMessage.messages.join(", "));
    },
  });

  return {
    inviteMember,
    isLoading,
    isError,
    isSuccess,
  };
}

export function useUsersActivityLog(params?: Record<string, any>) {
  // Filter out empty date parameters
  const filteredParams = { ...params };
  if (!filteredParams.start || filteredParams.start === "") {
    delete filteredParams.start;
  }
  if (!filteredParams.end || filteredParams.end === "") {
    delete filteredParams.end;
  }

  const {
    data: usersActivities,
    isLoading: isLoadingUsersActivity,
    error: usersActivitiesError,
    refetch: refetchUsersActivities,
  } = useQuery({
    queryKey: ["usersActivities", filteredParams],
    queryFn: () => apiClient.users.getUsersActivityLogs(filteredParams),
  });

  // Handle errors
  if (usersActivitiesError) {
    toast.error("Failed to fetch users activities.");
  }

  return {
    userActivities: usersActivities || [],
    isLoading: isLoadingUsersActivity,
    error: usersActivitiesError,
    refetch: () => {
      refetchUsersActivities();
    },
  };
}

export function useUserActivityById(params: Record<string, any>) {
  const {
    data: userActivity,
    isLoading: isLoadingUserActivity,
    error: userActivityError,
    refetch: refetchUserActivity,
  } = useQuery({
    queryKey: ["userActivity", params],
    queryFn: () => apiClient.users.getUserActivityById(params),
  });

  // Handle errors
  if (userActivityError) {
    toast.error("Failed to fetch User Activity.");
  }

  return {
    userActivity: userActivity || [],
    isLoading: isLoadingUserActivity,
    error: userActivityError,
    refetch: () => {
      refetchUserActivity();
    },
  };
}
