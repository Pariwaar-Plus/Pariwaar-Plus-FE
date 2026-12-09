"use client";

import { useQuery } from "@tanstack/react-query";
import {
  CreditCard,
  Handshake,
  ListCheck,
  ScanHeart,
  User,
  Users,
  Users2,
} from "lucide-react";
import { getAdminDashboardSummary } from "@/features/dashboard/api/dashboard.api";
import React from "react";
import { AddSaharaModal } from "@/features/sahara-staff/components/add-sahara-modal";
import { AddClientModal } from "@/features/clients/components/add-client-modal";
import { AddCareReceiverModal } from "@/features/care-receiver/components/add-care-receiver-modal";

export default function AdminDashboardPage() {
  const [openAddStaff, setOpenAddStaff] = React.useState(false);
  const [openAddClients, setOpenAddClients] = React.useState(false);
  const [openAddCareReceivers, setOpenAddCareReceivers] = React.useState(false);

  const {
    data: summary,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["admin-dashboard-summary"],
    queryFn: getAdminDashboardSummary,
  });

  const getCardValue = (value: number | undefined) => {
    if (isLoading) return "...";
    if (isError) return "—";
    return value ?? 0;
  };

  return (
    <main className="space-y-4">
      <h2 className="text-3xl font-bold tracking-tight">Admin Overview</h2>

      {/* overview cards */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="p-6 bg-white border border-l-8 border-l-purple-600 rounded-xl shadow-sm flex items-center justify-between gap-4">
          <Users2 size={32} className="text-purple-600" />
          <div>
            <p className="text-sm font-medium text-gray-500">Total Staff</p>
            <p className="text-2xl font-bold">
              {getCardValue(summary?.totalStaff)}
            </p>
          </div>
        </div>
        <div className="p-6 bg-white border border-l-8 border-l-green-500 rounded-xl shadow-sm flex items-center justify-between gap-4">
          <Handshake size={32} className="text-green-500" />
          <div>
            <p className="text-sm font-medium text-gray-500">Total Clients</p>
            <p className="text-2xl font-bold">
              {getCardValue(summary?.totalClients)}
            </p>
          </div>
        </div>
        <div className="p-6 bg-white border border-l-8 border-l-pink-500 rounded-xl shadow-sm flex items-center justify-between gap-4">
          <ScanHeart size={32} className="text-pink-500" />
          <div>
            <p className="text-sm font-medium text-gray-500">
              Total Care Receivers
            </p>
            <p className="text-2xl font-bold">
              {getCardValue(summary?.totalCareReceivers)}
            </p>
          </div>
        </div>
        <div className="p-6 bg-white border border-l-8 border-l-yellow-500 rounded-xl shadow-sm flex items-center justify-between gap-4">
          <ListCheck size={32} className="text-yellow-500" />
          <div>
            <p className="text-sm font-medium text-gray-500">
              Total Assignments
            </p>
            <p className="text-2xl font-bold">
              {getCardValue(summary?.totalAssignments)}
            </p>
          </div>
        </div>
      </section>
      {isError && (
        <p role="alert" className="text-sm text-red-600">
          Could not load dashboard counts. Please try again.
        </p>
      )}

      {/* quick actions */}
      <section className="flex flex-col items-center justify-center mt-24 border border-dashed p-4 max-w-4xl mx-auto space-y-6 rounded-2xl">
        <h1 className="text-xl text-gray-800">
          Get started with these Quick Actions
        </h1>
        <div className="flex items-center justify-center gap-4">
          <button
            className="border px-8 py-3 flex items-center gap-2 rounded-lg cursor-pointer hover:bg-purple-600 hover:text-white transition-colors"
            onClick={() => setOpenAddStaff(true)}
          >
            <User /> Add Sahara Staff
          </button>
          <button
            className="border px-8 py-3 flex items-center gap-2 rounded-lg cursor-pointer hover:bg-green-600 hover:text-white transition-colors"
            onClick={() => setOpenAddClients(true)}
          >
            <CreditCard /> Add Clients
          </button>
          <button
            className="border px-8 py-3 flex items-center gap-2 rounded-lg cursor-pointer hover:bg-yellow-600 hover:text-white transition-colors"
            onClick={() => setOpenAddCareReceivers(true)}
          >
            <Users /> Add Care Receivers
          </button>
        </div>
      </section>

      <AddSaharaModal open={openAddStaff} onOpenChange={setOpenAddStaff} />
      <AddClientModal open={openAddClients} onOpenChange={setOpenAddClients} />
      <AddCareReceiverModal
        open={openAddCareReceivers}
        onOpenChange={setOpenAddCareReceivers}
      />
    </main>
  );
}
