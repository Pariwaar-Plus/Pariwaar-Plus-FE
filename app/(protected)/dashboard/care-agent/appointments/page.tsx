"use client";

import { useState } from "react";
import FullCalendar, {
  CalendarOptions,
  useCalendarController,
} from "@fullcalendar/react";
import themePlugin from "@fullcalendar/react/themes/monarch";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import listPlugin from "@fullcalendar/react/list";
import interactionPlugin from "@fullcalendar/react/interaction";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/green.css";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type DateClickArg = Parameters<NonNullable<CalendarOptions["dateClick"]>>[0];
type EventDropArg = Parameters<NonNullable<CalendarOptions["eventDrop"]>>[0];

const CareAgentAppointments = () => {
  const controller = useCalendarController();
  const buttons = controller.getButtonState();

  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null); // "YYYY-MM-DD"
  const [title, setTitle] = useState("");
  const [events, setEvents] = useState([
    { id: "1", title: "Appointment 1", start: "2026-12-01T09:30:00" },
    { id: "2", title: "Appointment 2", start: "2026-12-07" },
  ]);

  const handleDateClick = (info: DateClickArg) => {
    setSelectedDate(info.dateStr.slice(0, 10)); // date part only
    setOpen(true);
  };

  const handleEventDrop = (info: EventDropArg) => {
    setEvents((prev) =>
      prev.map((e) =>
        e.id === info.event.id ? { ...e, start: info.event.startStr } : e,
      ),
    );
  };

  const handleSave = () => {
    if (!selectedDate || !title.trim()) return;
    setEvents((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: title.trim(), start: selectedDate },
    ]);
    setTitle("");
    setOpen(false);
  };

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

      <FullCalendar
        controller={controller}
        headerToolbar={false}
        initialView="dayGridMonth"
        height={800}
        plugins={[themePlugin, dayGridPlugin, interactionPlugin, listPlugin]}
        dateClick={handleDateClick}
        editable={true}
        eventResizableFromStart={true}
        eventDrop={handleEventDrop}
        events={events}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New appointment</DialogTitle>
            <DialogDescription>
              {selectedDate &&
                new Date(selectedDate + "T00:00:00").toLocaleDateString(
                  undefined,
                  {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  },
                )}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CareAgentAppointments;
