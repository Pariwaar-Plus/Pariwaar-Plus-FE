"use client";

import FullCalendar, { useCalendarController } from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/monarch";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import listPlugin from "@fullcalendar/react/list";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/green.css";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getMyAssignments } from "@/features/care-assignment/api/care-assignment.api";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  NotebookPen,
  UserRound,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const formatAppointmentDate = (value: string) =>
  new Date(
    value.length === 10 ? `${value}T00:00:00` : value,
  ).toLocaleDateString(undefined, { dateStyle: "long" });

const formatAppointmentTime = (value: string) =>
  new Date(value).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });

const CareAgentAppointments = () => {
  const controller = useCalendarController();
  const buttons = controller.getButtonState();

  const [selectedEvent, setSelectedEvent] = useState<{
    title: string;
    start: string;
    end?: string;
    careReceiverName: string;
    location: string;
    notes: string;
  } | null>(null);

  const {
    data: assignments = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["my-assignments"],
    queryFn: getMyAssignments,
  });

  const events = assignments.flatMap((assignment) => {
    const visitDate = assignment.schedule?.nextVisit;
    if (assignment.schedule?.frequency !== "ON_DEMAND" || !visitDate) return [];

    return [
      {
        id: assignment.id,
        title:
          assignment.careReceiver?.name.split(" ")[0] + " - " + "Home visit",
        start: assignment.schedule.startTime
          ? `${new Date(visitDate).toISOString().slice(0, 10)}T${assignment.schedule.startTime}:00`
          : new Date(visitDate).toISOString().slice(0, 10),
        ...(assignment.schedule.endTime && {
          end: `${new Date(visitDate).toISOString().slice(0, 10)}T${assignment.schedule.endTime}:00`,
        }),
        extendedProps: {
          careReceiverName: assignment.careReceiver?.name || "Care receiver",
          location: assignment.careReceiver?.city || "",
          notes: assignment.notes || "",
        },
      },
    ];
  });

  const views = [
    { name: "dayGridMonth", label: "Month" },
    { name: "dayGridWeek", label: "Week" },
    { name: "listWeek", label: "List" },
  ];

  return (
    <>
      {/* custom header, outside the calendar */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => controller.today()}
            disabled={buttons.today.isDisabled}
            aria-label={buttons.today.hint}
          >
            {buttons.today.text}
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => controller.prev()}
          >
            <ChevronLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => controller.next()}
          >
            <ChevronRight className="size-4" />
          </Button>
          <h2 className="ml-2 text-lg font-semibold">
            {controller.view?.title}
          </h2>
        </div>

        <div className="flex gap-1">
          {views.map((v) => {
            const isActive = controller.view?.type === v.name;
            return (
              <Button
                key={v.name}
                variant="outline"
                onClick={() => controller.changeView(v.name)}
                className={cn(
                  "hover:bg-green-700 hover:text-white",
                  isActive && "bg-green-700 text-white",
                )}
              >
                {v.label}
              </Button>
            );
          })}
        </div>
      </div>

      {isLoading ? (
        <p className="py-8 text-center text-sm text-muted-foreground">
          Loading home visits...
        </p>
      ) : isError ? (
        <p className="py-8 text-center text-sm text-destructive">
          Could not load home visits.
        </p>
      ) : (
        <>
          <FullCalendar
            controller={controller}
            initialView="dayGridMonth"
            height={750}
            plugins={[themePlugin, dayGridPlugin, listPlugin]}
            events={events}
            eventClass={() => "cursor-pointer"}
            eventContent={({ event, timeText }) => (
              <div className="flex min-w-0 items-center gap-1 overflow-hidden px-0.5">
                {timeText && (
                  <span className="shrink-0 font-semibold">{timeText}</span>
                )}
                <span className="min-w-0 truncate font-medium">
                  {event.title}
                </span>
              </div>
            )}
            eventClick={(info) => {
              setSelectedEvent({
                title: info.event.title,
                start: info.event.startStr,
                end: info.event.endStr || undefined,
                careReceiverName: String(
                  info.event.extendedProps.careReceiverName ?? "Care receiver",
                ),
                location: String(info.event.extendedProps.location ?? ""),
                notes: String(info.event.extendedProps.notes ?? ""),
              });
            }}
          />
          <Dialog
            open={selectedEvent !== null}
            onOpenChange={(open) => {
              if (!open) setSelectedEvent(null);
            }}
          >
            <DialogContent className="overflow-hidden p-0 sm:max-w-md">
              <div className="border-b bg-emerald-50/70 px-6 py-5 dark:bg-emerald-950/25">
                <DialogHeader className="gap-3 pr-7">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-emerald-200 bg-white text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                      <CalendarDays className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <DialogTitle className="text-lg font-semibold">
                        Home visit
                      </DialogTitle>
                      <DialogDescription className="mt-1 truncate">
                        {selectedEvent?.careReceiverName}
                      </DialogDescription>
                    </div>
                  </div>
                </DialogHeader>
              </div>

              <div className="space-y-5 px-6 py-5">
                <div className="flex gap-3">
                  <Clock3 className="mt-0.5 size-4 shrink-0 text-emerald-700 dark:text-emerald-300" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      Appointment time
                    </p>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {selectedEvent?.start &&
                        formatAppointmentDate(selectedEvent.start)}
                    </p>
                    {selectedEvent?.start?.length !== 10 &&
                      selectedEvent?.start && (
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          {formatAppointmentTime(selectedEvent.start)}
                          {selectedEvent.end &&
                            ` - ${formatAppointmentTime(selectedEvent.end)}`}
                        </p>
                      )}
                  </div>
                </div>

                <div className="border-t" />

                <div className="flex gap-3">
                  <UserRound className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-muted-foreground">
                      Care receiver
                    </p>
                    <p className="mt-1 text-sm font-medium text-foreground">
                      {selectedEvent?.careReceiverName}
                    </p>
                  </div>
                </div>

                {selectedEvent?.location && (
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        Location
                      </p>
                      <p className="mt-1 wrap-break-word text-sm text-foreground">
                        {selectedEvent.location}
                      </p>
                    </div>
                  </div>
                )}

                {selectedEvent?.notes && (
                  <div className="flex gap-3">
                    <NotebookPen className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-muted-foreground">
                        Notes
                      </p>
                      <p className="mt-1 whitespace-pre-line wrap-break-word text-sm text-foreground">
                        {selectedEvent.notes}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        </>
      )}
    </>
  );
};

export default CareAgentAppointments;
