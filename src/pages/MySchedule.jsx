import React, {useRef, useState} from "react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction"; // ADD THIS IMPORT
import FullCalendar from "@fullcalendar/react";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogClose,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar"; // shadcn calendar
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock} from "lucide-react";

export default function MySchedulePage() {
    // Dialog open state + selected event info
    const [open, setOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [isEditMode, setIsEditMode] = useState(false);
    const [isReadOnly, setIsReadOnly] = useState(false);
    const calendarRef = useRef(null);

    const [events, setEvents] = useState([
        {
            id: 1,
            title: "Bonnaroo",
            allDay: true,
            start: "2025-08-14T00:00:00",
            end: "2025-08-17T00:00:00",
            color: "red",
            textColor: "white",
            className: "line-through",
            editable: false
        },
        {
            id: 101,
            title: "Bonnaroo load in",
            start: "2025-08-14T05:00:00",
            end: "2025-08-14T10:00:00",
            color: "red",
            textColor: "white",
            className: "line-through",
            editable: false
        },
        {
            id: 102,
            title: "Bonnaroo Sound Check",
            start: "2025-08-14T14:00:00",
            end: "2025-08-14T15:30:00",
            color: "red",
            textColor: "white",
            className: "line-through",
            editable: false
        },
        {
            id: 103,
            title: "Bonnaroo Show 1",
            start: "2025-08-14T17:00:00",
            end: "2025-08-14T19:30:00",
            color: "red",
            textColor: "white",
            className: "line-through",
            editable: false
        },
        {
            id: 2,
            title: "Breakout Con",
            start: "2025-08-20T18:00:00",
            end: "2025-08-22T10:00:00",
            color: "blue",
            textColor: "white",
            className: "line-through",
            editable: false
        },
        {
            id: 3,
            title: "Busy",
            start: "2025-08-19T07:00:00",
            end: "2025-08-19T10:00:00",
            color: "gray",
            textColor: "white",
            className: "line-through",
            editable: true
        },
        {
            id: 4,
            title: "Busy",
            start: "2025-08-24T18:00:00",
            end: "2025-08-25T10:00:00",
            color: "gray",
            classNames: ["line-through", "bg-red-900"],
            editable: true

        },
    ])

    // Form state for editing/creating events
    const [eventTitle, setEventTitle] = useState("");
    const [startDate, setStartDate] = useState();
    const [endDate, setEndDate] = useState();
    const [isAllDay, setIsAllDay] = useState(false);

    // Handler for event click (Edit mode)
    function handleEventClick(info) {
        const event = info.event;

        setSelectedEvent(event);
        setIsEditMode(true);
        setIsReadOnly(!event.durationEditable);
        setEventTitle(event.title);
        setIsAllDay(event.allDay);
        setStartDate(event.start ? new Date(event.start) : new Date());
        setEndDate(event.end ? new Date(event.end) : new Date());
        setOpen(true);
    }

    // Handler for date click (Create mode)
    function handleDateClick(info) {
        const clickedDate = new Date(info.date);
        const endDate = new Date(clickedDate);
        endDate.setHours(clickedDate.getHours() + 1); // Default to 1 hour duration

        console.log('dateclick')

        setSelectedEvent(null);
        setIsEditMode(false);
        setIsReadOnly(false);
        setEventTitle("");
        setIsAllDay(false);
        setStartDate(clickedDate);
        setEndDate(endDate);
        setOpen(true);
    }

    // Handler to save changes or create new event
    function handleSave() {
        if (isEditMode && selectedEvent) {
            // Update existing event
            selectedEvent.setProp('title', eventTitle);
            selectedEvent.setStart(startDate);
            selectedEvent.setEnd(endDate);
            selectedEvent.setAllDay(isAllDay);
        } else {
            // Create new event
            const calendarApi = calendarRef.current?.getApi();
            if (calendarApi) {
                const newEvent = {
                    id: Date.now(), // Simple ID generation
                    title: eventTitle,
                    start: startDate,
                    end: endDate,
                    editable: true,
                    allDay: isAllDay
                };
                calendarApi.addEvent(newEvent);

                // Also update the events state
                setEvents(prev => [...prev, newEvent]);
            }
        }
        setOpen(false);
    }

    function handleDelete() {
        if (!selectedEvent) return;
        selectedEvent.remove();
        setOpen(false);
    }

    function onTimeChange(e, dateObject, setDateFunction) {
        const timeStr = e.target.value;
        if (!timeStr || !dateObject) return;

        const newDate = new Date(dateObject);
        const [hours, minutes] = timeStr.split(':');
        newDate.setHours(parseInt(hours, 10));
        newDate.setMinutes(parseInt(minutes, 10));
        newDate.setSeconds(0);

        console.log(newDate)

        setDateFunction(newDate);
    }

    function getTimeString(date) {
        if (!date) return "";
        const pad = (num) => num.toString().padStart(2, "0");
        return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
    }

    function formatDateTime(date) {
        if (!date) return "";
        if (isAllDay) {
            return new Intl.DateTimeFormat("en-US", {
                dateStyle: "medium",
            }).format(date);
        }
        return new Intl.DateTimeFormat("en-US", {
            dateStyle: "medium",
            timeStyle: "short",
        }).format(date);
    }

    // Handle all day checkbox change
    function handleAllDayChange(checked) {
        setIsAllDay(checked);

        if (checked) {
            // Convert to all day - set times to start of day
            const newStartDate = new Date(startDate);
            newStartDate.setHours(0, 0, 0, 0);
            setStartDate(newStartDate);

            const newEndDate = new Date(endDate);
            newEndDate.setHours(23, 59, 59, 999);
            setEndDate(newEndDate);
        } else {
            // Convert from all day - set default times
            const newStartDate = new Date(startDate);
            newStartDate.setHours(9, 0, 0, 0); // 9 AM default
            setStartDate(newStartDate);

            const newEndDate = new Date(endDate);
            newEndDate.setHours(10, 0, 0, 0); // 10 AM default (1 hour duration)
            setEndDate(newEndDate);
        }
    }

    return (
        <>
            <CustomToolbar calendarRef={calendarRef} />
            <FullCalendar
                initialView="dayGridMonth"
                ref={calendarRef}
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                headerToolbar={false}
                events={events}
                dayMaxEventRows={true}
                views={{
                    dayGridMonth: {
                        dayMaxEventRows: 3,
                    },
                }}
                editable={true}
                droppable={true}
                dragScroll={true}
                dateClick={handleDateClick}
                eventClick={handleEventClick}
                height="100%"
            />

            {/* Create/Edit Dialog */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>
                            {isEditMode
                                ? (isReadOnly ? `View Event: ${selectedEvent?.title}` : `Edit Event: ${selectedEvent?.title}`)
                                : "Create New Event"
                            }
                        </DialogTitle>
                    </DialogHeader>

                    <div className="flex flex-col gap-4 py-4">
                        {/* Title */}
                        <div className="space-y-2">
                            <Label htmlFor="event-title">Event Title</Label>
                            {isReadOnly ? (
                                <div className="px-3 py-2 bg-muted rounded-md text-sm">
                                    {eventTitle}
                                </div>
                            ) : (
                                <Input
                                    id="event-title"
                                    type="text"
                                    value={eventTitle}
                                    onChange={(e) => setEventTitle(e.target.value)}
                                    placeholder="Enter event title"
                                />
                            )}
                        </div>

                        {/* All Day Checkbox */}
                        {!isReadOnly && (
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="all-day"
                                    checked={isAllDay}
                                    onCheckedChange={handleAllDayChange}
                                />
                                <Label
                                    htmlFor="all-day"
                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                >
                                    All day event
                                </Label>
                            </div>
                        )}

                        {/* All Day Display for Read Only */}
                        {isReadOnly && isAllDay && (
                            <div className="px-3 py-2 bg-muted rounded-md text-sm">
                                <span className="font-medium">All day event</span>
                            </div>
                        )}

                        {/* Start Date & Time */}
                        <div className="space-y-2">
                            <Label>Start Date {isAllDay ? '' : '& Time'}</Label>
                            {isReadOnly ? (
                                <div className="px-3 py-2 bg-muted rounded-md text-sm flex items-center gap-2">
                                    <CalendarIcon className="h-4 w-4" />
                                    {formatDateTime(startDate)}
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className="w-full justify-start text-left font-normal"
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {startDate
                                                    ? new Intl.DateTimeFormat("en-US", {
                                                        dateStyle: "medium",
                                                    }).format(startDate)
                                                    : "Select start date"}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={startDate}
                                                onSelect={(date) => {
                                                    if (date) {
                                                        const newDate = new Date(date);
                                                        if (startDate) {
                                                            newDate.setHours(startDate.getHours());
                                                            newDate.setMinutes(startDate.getMinutes());
                                                        }
                                                        setStartDate(newDate);
                                                    }
                                                }}
                                                disabled={(date) =>
                                                    endDate ? date > endDate : false
                                                }
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    {!isAllDay && <div className="flex items-center gap-2">
                                        <Input
                                            type="time"
                                            value={getTimeString(startDate)}
                                            onChange={(e) => onTimeChange(e, startDate, setStartDate)}
                                            className="flex-1"
                                        />
                                    </div>}
                                </div>
                            )}
                        </div>

                        {/* End Date & Time */}
                        <div className="space-y-2">
                            <Label>End Date {isAllDay ? '' : '& Time'}</Label>
                            {isReadOnly ? (
                                <div className="px-3 py-2 bg-muted rounded-md text-sm flex items-center gap-2">
                                    <CalendarIcon className="h-4 w-4" />
                                    {formatDateTime(endDate)}
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant="outline"
                                                className="w-full justify-start text-left font-normal"
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {endDate
                                                    ? new Intl.DateTimeFormat("en-US", {
                                                        dateStyle: "medium",
                                                    }).format(endDate)
                                                    : "Select end date"}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={endDate}
                                                onSelect={(date) => {
                                                    if (date) {
                                                        const newDate = new Date(date);
                                                        if (endDate) {
                                                            newDate.setHours(endDate.getHours());
                                                            newDate.setMinutes(endDate.getMinutes());
                                                        }
                                                        setEndDate(newDate);
                                                    }
                                                }}
                                                disabled={(date) =>
                                                    startDate ? date < startDate : false
                                                }
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    {!isAllDay && <div className="flex items-center gap-2">
                                        <Input
                                            type="time"
                                            value={getTimeString(endDate)}
                                            onChange={(e) => onTimeChange(e, endDate, setEndDate)}
                                            className="flex-1"
                                        />
                                    </div>}
                                </div>
                            )}
                        </div>

                        {/* Additional info for read-only events */}
                        {isReadOnly && selectedEvent && (
                            <div className="mt-4 p-3 bg-muted rounded-md">
                                <p className="text-sm text-muted-foreground">
                                    This event is read-only and cannot be edited.
                                </p>
                            </div>
                        )}
                    </div>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">
                                {isReadOnly ? "Close" : "Cancel"}
                            </Button>
                        </DialogClose>

                        {!isReadOnly && (
                            <>
                                {isEditMode && (
                                    <Button variant="destructive" onClick={handleDelete}>
                                        Delete
                                    </Button>
                                )}
                                <Button onClick={handleSave}>
                                    {isEditMode ? "Save Changes" : "Create Event"}
                                </Button>
                            </>
                        )}
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}

function CustomToolbar({calendarRef}) {
    const [currentTitle, setCurrentTitle] = useState("August 2025");
    const [currentView, setCurrentView] = useState("dayGridMonth");

    // Navigation functions
    const goToPrev = () => {
        const calendarApi = calendarRef.current?.getApi();
        if (calendarApi) {
            calendarApi.prev();
            setCurrentTitle(calendarApi.view.title);
        }
    };

    const goToNext = () => {
        const calendarApi = calendarRef.current?.getApi();
        if (calendarApi) {
            calendarApi.next();
            setCurrentTitle(calendarApi.view.title);
        }
    };

    const goToToday = () => {
        const calendarApi = calendarRef.current?.getApi();
        if (calendarApi) {
            calendarApi.today();
            setCurrentTitle(calendarApi.view.title);
        }
    }

    const changeView = (viewName) => {
        const calendarApi = calendarRef.current?.getApi();
        if (calendarApi) {
            calendarApi.changeView(viewName);
            setCurrentView(viewName);
            setCurrentTitle(calendarApi.view.title);
        }
    };

    return (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            {/* Left section: Navigation */}
            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={goToPrev}
                    className="h-8 w-8 p-0"
                >
                    <ChevronLeft className="h-4 w-4"/>
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={goToNext}
                    className="h-8 w-8 p-0"
                >
                    <ChevronRight className="h-4 w-4" />
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={goToToday}
                    className="ml-2"
                >
                    Today
                </Button>
            </div>

            {/* Center section: Current title */}
            <div className="flex-1 text-center">
                <h2 className="text-lg font-semibold text-foreground">
                    {currentTitle}
                </h2>
            </div>

            {/* Right section: View buttons */}
            <div className="flex items-center gap-1">
                <Button
                    size="sm"
                    variant="outline"
                    onClick={() => console.log('Add blackout days')}
                >
                    Add Blackout Days
                </Button>
                <Button
                    variant={currentView === "dayGridMonth" ? "default" : "outline"}
                    size="sm"
                    onClick={() => changeView("dayGridMonth")}
                >
                    Month
                </Button>

                <Button
                    variant={currentView === "timeGridWeek" ? "default" : "outline"}
                    size="sm"
                    onClick={() => changeView("timeGridWeek")}
                >
                    Week
                </Button>

                <Button
                    variant={currentView === "timeGridDay" ? "default" : "outline"}
                    size="sm"
                    onClick={() => changeView("timeGridDay")}
                >
                    Day
                </Button>
            </div>
        </div>
    );
}

function renderEventContent(eventInfo) {
    return(
        <>
            <b>{eventInfo.timeText} </b>
            <i>{eventInfo.event.title}</i>
        </>
    )
}