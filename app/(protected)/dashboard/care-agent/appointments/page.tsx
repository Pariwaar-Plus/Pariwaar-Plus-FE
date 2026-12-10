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
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const CareAgentAppointments = () => {
  const controller = useCalendarController();
  const buttons = controller.getButtonState();

  const [selectedEvent, setSelectedEvent] = useState<{
    title: string;
    start: string;
    description: string;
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

    const details = [
      assignment.careReceiver?.name &&
        `Care receiver: ${assignment.careReceiver.name}`,
      assignment.careReceiver?.city &&
        `Location: ${assignment.careReceiver.city}`,
      assignment.notes && `Notes: ${assignment.notes}`,
    ]
      .filter(Boolean)
      .join("\n");

    return [
      {
        id: assignment.id,
        title: "Home Visit",
        start: new Date(visitDate).toISOString().slice(0, 10),
        extendedProps: { description: details },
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
            eventClick={(info) => {
              setSelectedEvent({
                title: info.event.title,
                start: info.event.startStr,
                description: String(info.event.extendedProps.description ?? ""),
              });
            }}
          />
          <Dialog
            open={selectedEvent !== null}
            onOpenChange={(open) => {
              if (!open) setSelectedEvent(null);
            }}
          >
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{selectedEvent?.title}</DialogTitle>
                <DialogDescription>
                  {selectedEvent?.start &&
                    new Date(`${selectedEvent.start}`).toLocaleDateString(
                      undefined,
                      { dateStyle: "long" },
                    )}
                </DialogDescription>
              </DialogHeader>
              <p className="whitespace-pre-line text-sm text-foreground">
                {selectedEvent?.description || "No additional visit details."}
              </p>
            </DialogContent>
          </Dialog>
        </>
      )}
    </>
  );
};

export default CareAgentAppointments;
