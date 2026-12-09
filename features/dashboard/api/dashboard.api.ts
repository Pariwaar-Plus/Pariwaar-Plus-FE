import api, { ApiResponse } from "@/lib/axios";

export interface AdminDashboardSummary {
  totalStaff: number;
  totalClients: number;
  totalCareReceivers: number;
  totalAssignments: number;
}

export const getAdminDashboardSummary =
  async (): Promise<AdminDashboardSummary> => {
    const response =
      await api.get<ApiResponse<AdminDashboardSummary>>("/dashboard/summary");

    return response.data.data;
  };
