"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  FileText,
  Loader2,
  Repeat,
  Save,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isValid,
  parseISO,
  startOfMonth,
  startOfWeek,
  subMonths,
} from "date-fns";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { CareAssignment } from "../types/care-assignment.type";
import {
  UpdateCareAssignmentFormValues,
  updateCareAssignmentSchema,
} from "../schemas/care-assignment.schema";
import { updateAssignment } from "../api/care-assignment.api";

/* ── Shared styles ── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3 mt-6 first:mt-0">
      {children}
    </p>
  );
}

function FieldWithIcon({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none z-10" />
      <div className="[&_input]:pl-9">{children}</div>
    </div>
  );
}

const inputClass = cn(
  "h-9 rounded-lg border border-slate-200 dark:border-slate-700",
  "bg-white dark:bg-slate-800/60",
  "text-sm text-slate-800 dark:text-slate-100",
  "placeholder:text-slate-400",
  "focus-visible:ring-2 focus-visible:ring-emerald-400/30 focus-visible:border-emerald-400",
  "transition-all duration-150",
);

const labelClass = "text-xs font-medium text-slate-600 dark:text-slate-400";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function AssignmentDatePicker({
  value,
  onChange,
}: {
  value: string | undefined;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const selectedDate = value ? parseISO(value) : null;
  const [visibleMonth, setVisibleMonth] = React.useState(() =>
    startOfMonth(selectedDate && isValid(selectedDate) ? selectedDate : new Date()),
  );

  const calendarDays = eachDayOfInterval({
    start: startOfWeek(startOfMonth(visibleMonth)),
    end: endOfWeek(endOfMonth(visibleMonth)),
  });

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (nextOpen && selectedDate && isValid(selectedDate)) {
          setVisibleMonth(startOfMonth(selectedDate));
        }
      }}
    >
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(inputClass, "w-full pl-9 text-left font-normal")}
          aria-label={
            selectedDate && isValid(selectedDate)
              ? `Selected date ${format(selectedDate, "MMMM d, yyyy")}`
              : "Choose date"
          }
        >
          {selectedDate && isValid(selectedDate)
            ? format(selectedDate, "MMM d, yyyy")
            : "Choose date"}
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        side="bottom"
        sideOffset={4}
        collisionPadding={12}
        className="w-72 max-w-[calc(100vw-1.5rem)] p-3"
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Previous month"
            onClick={() => setVisibleMonth((month) => subMonths(month, 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
            {format(visibleMonth, "MMMM yyyy")}
          </p>
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Next month"
            onClick={() => setVisibleMonth((month) => addMonths(month, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-7 justify-items-center text-xs text-slate-500">
          {WEEKDAYS.map((day) => (
            <span key={day} className="py-2">
              {day}
            </span>
          ))}
          {calendarDays.map((day) => {
            const isSelected =
              selectedDate !== null &&
              isValid(selectedDate) &&
              isSameDay(day, selectedDate);

            return (
              <button
                key={day.toISOString()}
                type="button"
                aria-label={format(day, "MMMM d, yyyy")}
                aria-pressed={isSelected}
                onClick={() => {
                  onChange(format(day, "yyyy-MM-dd"));
                  setOpen(false);
                }}
                className={cn(
                  "h-8 w-8 rounded-md text-xs hover:bg-slate-100 dark:hover:bg-slate-800",
                  !isSameMonth(day, visibleMonth) &&
                    "text-slate-300 dark:text-slate-600",
                  isSelected &&
                    "bg-emerald-600 text-white hover:bg-emerald-700 dark:hover:bg-emerald-500",
                )}
              >
                {format(day, "d")}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}

interface EditAssignmentSheetProps {
  assignment: CareAssignment | null;
  isOpen: boolean;
  onClose: () => void;
}

export function EditAssignmentSheet({
  assignment,
  isOpen,
  onClose,
}: EditAssignmentSheetProps) {
  const queryClient = useQueryClient();

  const form = useForm<UpdateCareAssignmentFormValues>({
    resolver: zodResolver(updateCareAssignmentSchema) as any,
    defaultValues: {
      frequency: "WEEKLY",
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
      notes: "",
    },
  });

  React.useEffect(() => {
    if (!assignment) return;
    form.reset({
      frequency: assignment.schedule.frequency,
      startDate: assignment.schedule.startDate
        ? assignment.schedule.startDate.split("T")[0]
        : "",
      endDate: assignment.schedule.endDate
        ? assignment.schedule.endDate.split("T")[0]
        : "",
      startTime: assignment.schedule.startTime ?? "",
      endTime: assignment.schedule.endTime ?? "",
      notes: assignment.notes ?? "",
    });
  }, [assignment, form]);

  const mutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateCareAssignmentFormValues;
    }) => updateAssignment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["care-assignments"] });
      toast.success("Assignment updated successfully");
      onClose();
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update assignment");
    },
  });

  const onSubmit = (values: UpdateCareAssignmentFormValues) => {
    if (!assignment) return;
    mutation.mutate({ id: assignment.id, data: values });
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-115 p-0 flex flex-col gap-0 overflow-hidden">
        {/* ── Header ── */}
        <SheetHeader className="px-6 pt-6 pb-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-900/40 border border-emerald-200 dark:border-emerald-700 flex items-center justify-center shrink-0">
              <Repeat className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <SheetTitle className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-tight">
                Edit Assignment
              </SheetTitle>
              <SheetDescription className="text-xs text-slate-400 mt-0.5 truncate">
                {assignment?.careAgent?.user.name ?? "Loading…"} →{" "}
                {assignment?.careReceiver?.name ?? ""}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {/* ── Form body ── */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          <Form {...form}>
            <form
              id="edit-assignment-form"
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-4"
            >
              <SectionLabel>Schedule</SectionLabel>

              <FormField
                control={form.control}
                name="frequency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>
                      Visit Frequency
                    </FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className={inputClass}>
                          <SelectValue placeholder="Select frequency" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="DAILY">Daily</SelectItem>
                        <SelectItem value="WEEKLY">Weekly</SelectItem>
                        <SelectItem value="BIWEEKLY">Biweekly</SelectItem>
                        <SelectItem value="MONTHLY">Monthly</SelectItem>
                        <SelectItem value="ON_DEMAND">On demand</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-3">
                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>Start Date</FormLabel>
                      <FormControl>
                        <FieldWithIcon icon={Calendar}>
                          <AssignmentDatePicker
                            value={field.value}
                            onChange={field.onChange}
                          />
                        </FieldWithIcon>
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="endDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>
                        End Date{" "}
                        <span className="text-slate-300 dark:text-slate-600 font-normal">
                          (optional)
                        </span>
                      </FormLabel>
                      <FormControl>
                        <FieldWithIcon icon={Calendar}>
                          <AssignmentDatePicker
                            value={field.value}
                            onChange={field.onChange}
                          />
                        </FieldWithIcon>
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <FormField
                  control={form.control}
                  name="startTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>Start Time</FormLabel>
                      <FormControl>
                        <Input {...field} type="time" className={inputClass} />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="endTime"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>End Time</FormLabel>
                      <FormControl>
                        <Input {...field} type="time" className={inputClass} />
                      </FormControl>
                      <FormMessage className="text-xs" />
                    </FormItem>
                  )}
                />
              </div>

              {/* <SectionLabel>Status</SectionLabel> */}

              {/* <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>Assignment Status</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className={inputClass}>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="ACTIVE">Active</SelectItem>
                        <SelectItem value="ON_HOLD">On Hold</SelectItem>
                        <SelectItem value="COMPLETED">Completed</SelectItem>
                        <SelectItem value="CANCELLED">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              /> */}

              <SectionLabel>Notes</SectionLabel>

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>
                      Notes{" "}
                      <span className="text-slate-300 dark:text-slate-600 font-normal">
                        (optional)
                      </span>
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        className={cn(inputClass, "h-20 resize-none pt-2")}
                        placeholder="Any special instructions for this assignment…"
                      />
                    </FormControl>
                    <FormMessage className="text-xs" />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>

        {/* ── Footer ── */}
        <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between gap-3">
          {form.formState.isDirty && (
            <p className="text-[11px] text-amber-500 font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
              Unsaved changes
            </p>
          )}
          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-4 h-9 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Cancel
            </button>
            <button
              type="submit"
              form="edit-assignment-form"
              disabled={mutation.isPending || !form.formState.isDirty}
              className={cn(
                "inline-flex items-center gap-1.5 px-4 h-9 rounded-lg text-sm font-semibold",
                "bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white",
                "shadow-sm hover:shadow-md hover:shadow-emerald-500/20",
                "hover:-translate-y-px active:translate-y-0 transition-all duration-150",
                "disabled:opacity-55 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none",
              )}
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
