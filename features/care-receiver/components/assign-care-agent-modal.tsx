"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  createCareAssignment,
  deleteCareAssignment,
  getCareAssignmentByCareReceiver,
} from "@/features/care-assignment/api/care-assignment.api";
import { getCareAgents } from "@/features/sahara-staff/api/care-agent.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  CareAssignmentFormValues,
  careAssignmentSchema,
} from "@/features/care-assignment/schemas/care-assignment.schema";

// ----------------------
// Types
// ----------------------

export type CareAgent = {
  id: string;
  name: string;
  email: string;
};

interface AssignCareAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  careReceiverId: string;
  careReceiverName: string;
}

type VisitFrequency = "DAILY" | "WEEKLY" | "BIWEEKLY" | "MONTHLY" | "ON_DEMAND";

// type AssignmentFormValues = {
//   careAgentId: string;
//   startDate: string;
//   endDate?: string;
//   notes?: string;
//   frequency: VisitFrequency
// };

export function ManageCareAgentsModal({
  isOpen,
  onClose,
  careReceiverId,
  careReceiverName,
}: AssignCareAgentModalProps) {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const { data: careReceiverAssignments, isLoading: isLoadingExisting } =
    useQuery({
      queryKey: ["care-assignments-for-care-receiver", careReceiverId],
      queryFn: () => getCareAssignmentByCareReceiver(careReceiverId!),
    });

  const { data: allAgents = [], isLoading } = useQuery({
    queryKey: ["care-agents"],
    queryFn: getCareAgents,
  });

  const form = useForm<CareAssignmentFormValues>({
    resolver: zodResolver(careAssignmentSchema),
    defaultValues: {
      careAgentId: "",
      frequency: "" as VisitFrequency,
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
      notes: "",
      careReceiverId,
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = form;
  const startDate = watch("startDate");

  // ----------------------
  // Mutations
  // ----------------------

  const mutation = useMutation({
    mutationFn: createCareAssignment,
    onSuccess: () => {
      toast.success("Assignment created");

      queryClient.invalidateQueries({
        queryKey: ["care-assignments-for-care-receiver", careReceiverId],
      });
      queryClient.invalidateQueries({ queryKey: ["care-assignments"] });
      queryClient.invalidateQueries({ queryKey: ["my-assignments"] });
      queryClient.invalidateQueries({
        queryKey: ["care-receivers"],
      });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard-summary"] });

      reset();
      // onOpenChange(false);
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to create assignment");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCareAssignment,

    onSuccess: () => {
      toast.success("Assignment removed");

      queryClient.invalidateQueries({
        queryKey: ["care-assignments-for-care-receiver", careReceiverId],
      });
      queryClient.invalidateQueries({
        queryKey: ["care-receivers"],
      });
      queryClient.invalidateQueries({ queryKey: ["admin-dashboard-summary"] });
    },

    onError: () => {
      toast.error("Failed to remove assignment");
    },
  });

  // ---------------- SUBMIT ----------------

  const onSubmit = (values: CareAssignmentFormValues) => {
    if (!values.careAgentId || !values.startDate || !values.frequency) {
      toast.error("Care agent, visit frequency and start date are required");
      return;
    }

    mutation.mutate(values);
  };

  const assignedIds = useMemo(
    () => new Set(careReceiverAssignments?.map((a) => a.careAgentId)),
    [careReceiverAssignments],
  );

  const availableAgents = useMemo(() => {
    return allAgents
      .filter((a) => !assignedIds.has(a.id))
      .filter((a) => a.user.name.toLowerCase().includes(search.toLowerCase()));
  }, [allAgents, assignedIds, search]);

  const visitFrequency = {
    DAILY: "DAILY",
    WEEKLY: "WEEKLY",
    BIWEEKLY: "BIWEEKLY",
    MONTHLY: "MONTHLY",
    ON_DEMAND: "ON_DEMAND",
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>Manage Care Agents</DialogTitle>
          <p className="text-sm text-muted-foreground">
            Care receiver:{" "}
            <span className="font-medium text-foreground">
              {careReceiverName}
            </span>
          </p>
        </DialogHeader>

        <div className="space-y-6">
          {/* ---------------- Assigned Agents ---------------- */}
          <div>
            <h3 className="font-semibold mb-3">Assigned Care Agents</h3>
            {isLoadingExisting && <p>Loading..</p>}

            {careReceiverAssignments?.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No care agents assigned.
              </p>
            ) : (
              <div className="space-y-2">
                {careReceiverAssignments?.map((assignment) => (
                  <div
                    key={assignment.id}
                    className="flex items-center justify-between border rounded-lg p-3"
                  >
                    <div>
                      <p className="font-medium">
                        {assignment.careAgent?.user.name}
                      </p>
                      {/* <p className="text-xs text-muted-foreground">
                        {format(assignment.startDate, "yyyy/MM/dd")}-{assignment.endDate ? format(assignment.endDate, "yyyy/MM/dd") : ""}
                      </p> */}
                    </div>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm">
                          Remove
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Are you absolutely sure?
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently
                            delete your account from our servers.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            variant={"destructive"}
                            className="cursor-pointer"
                            onClick={() => deleteMutation.mutate(assignment.id)}
                            disabled={deleteMutation.isPending}
                          >
                            Remove
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Separator />

          {/* ---------------- Add Agents ---------------- */}
          <div className="space-y-3">
            <h3 className="font-semibold">New Assignment</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Care Agent */}
              <div>
                <label
                  htmlFor="care-agent"
                  className="mb-1 block text-sm font-medium"
                >
                  Care Agent
                </label>
                <select
                  id="care-agent"
                  className="w-full border rounded p-2"
                  {...register("careAgentId")}
                >
                  <option value="">Select Care Agent</option>
                  {availableAgents.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.user.name}
                    </option>
                  ))}
                </select>
                {errors.careAgentId && (
                  <p className="text-sm text-red-500">
                    {errors.careAgentId.message}
                  </p>
                )}
              </div>

              {/* Visit Frequency */}
              <div>
                <label
                  htmlFor="visit-frequency"
                  className="mb-1 block text-sm font-medium"
                >
                  Visit Frequency
                </label>
                <select
                  id="visit-frequency"
                  className="w-full border rounded p-2"
                  {...register("frequency")}
                >
                  <option value="">Select Visit Frequency</option>
                  {Object.entries(visitFrequency).map(([key, value]) => (
                    <option key={value} value={value}>
                      {key}
                    </option>
                  ))}
                </select>
                {errors.frequency && (
                  <p className="text-sm text-red-500">
                    {errors.frequency.message}
                  </p>
                )}
              </div>

              {/* Start Date */}
              <div>
                <label
                  htmlFor="start-date"
                  className="mb-1 block text-sm font-medium"
                >
                  Start Date
                </label>
                <Input id="start-date" type="date" {...register("startDate")} />
                {errors.startDate && (
                  <p className="text-sm text-red-500">
                    {errors.startDate.message}
                  </p>
                )}
              </div>

              {/* End Date */}
              <div>
                <label
                  htmlFor="end-date"
                  className="mb-1 block text-sm font-medium"
                >
                  End Date
                </label>
                <Input
                  id="end-date"
                  type="date"
                  min={startDate || undefined}
                  {...register("endDate")}
                />
                {errors.endDate && (
                  <p className="text-sm text-red-500">
                    {errors.endDate.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="start-time"
                    className="mb-1 block text-sm font-medium"
                  >
                    Start Time
                  </label>
                  <Input
                    id="start-time"
                    type="time"
                    {...register("startTime")}
                  />
                  {errors.startTime && (
                    <p className="text-sm text-red-500">
                      {errors.startTime.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="end-time"
                    className="mb-1 block text-sm font-medium"
                  >
                    End Time
                  </label>
                  <Input id="end-time" type="time" {...register("endTime")} />
                  {errors.endTime && (
                    <p className="text-sm text-red-500">
                      {errors.endTime.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label
                  htmlFor="assignment-notes"
                  className="mb-1 block text-sm font-medium"
                >
                  Notes
                </label>
                <Textarea
                  id="assignment-notes"
                  placeholder="Notes..."
                  {...register("notes")}
                />
              </div>

              <Button type="submit" disabled={mutation.isPending}>
                Assign Care Agent
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
