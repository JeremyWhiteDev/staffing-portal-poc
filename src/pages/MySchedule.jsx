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
import { Calendar } from "@/components/ui/calendar"; // shadcn calendar
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {ChevronLeft, ChevronRight} from "lucide-react";
import {useIsMobile} from "@/hooks/use-mobile.js";
import {IconCalendar} from "@tabler/icons-react";

export default function MySchedulePage() {
    // Dialog open state + selected event info
    const [open, setOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const calendarRef = useRef(null);


    const [events, setEvents] = useState([
        {
            id: 1,
            title: "Not Available", // is this an eventType of notAvailable/busy etc. or something similar.
            allDay: true,
            start: "2025-08-14",
            end: "2025-08-17",
            color: "red",
            textColor: "white",
            className: "line-through",
            editable: false // some events aren't editable. These would be the events from the company

        },
        {
            id: 2,
            title: "Event 2",
            start: "2025-08-20T18:00:00",
            end: "2025-08-22T10:00:00",
            color: "blue",
            textColor: "white",
            className: "line-through",
            editable: false
        },
        {
            id: 2,
            title: "Event 2",
            start: "2025-08-19T07:00:00",
            end: "2025-08-19T10:00:00",
            color: "blue",
            textColor: "white",
            className: "line-through",
            editable: false
        },
        {
            id: 3,
            title: "Event 3",
            start: "2025-08-22T09:00:00",
            end: "2025-08-22T10:00:00",
            color: "blue",
            textColor: "white",
            className: "line-through",
        },
        {
            id: 3,
            title: "Event 3",
            start: "2025-08-22T09:00:00",
            end: "2025-08-22T10:00:00",
            color: "blue",
            textColor: "white",
            className: "line-through",
        },
        {
            id: 3,
            title: "Event 3",
            start: "2025-08-22T09:00:00",
            end: "2025-08-22T10:00:00",
            color: "blue",
            textColor: "white",
            className: "line-through",
        },
        {
            id: 4,
            title: "Busy",
            start: "2025-08-24T18:00:00",
            end: "2025-08-25T10:00:00",
            // color: "Gray",
            // textColor: "white",
            classNames: ["line-through", "bg-red-900"] // TODO might want to handle this myself?
        },

    ])

    // Local start/end date state for editing
    const [startDate, setStartDate] = useState();
    const [endDate, setEndDate] = useState();

    // Handler for event click
    function handleEventClick(info) {
        // TODO read only for events that aren't editable
        setSelectedEvent(info.event);
        setStartDate(info.event.start ?? undefined);
        setEndDate(info.event.end ?? undefined);
        setOpen(true);
    }

    // Handler to save changes (you would update your backend or state here)
    function handleSave() {
        if (!selectedEvent) return;

        // Update event dates (FullCalendar event API)
        console.log(selectedEvent)
        console.log(startDate)
        console.log(endDate)
        selectedEvent.setStart(startDate);
        selectedEvent.setEnd(endDate);

        setOpen(false);
    }

    // TODO fix this. Some reason it's not updated that startDate correctly
    function onTimeChange(e, dateObject) {
        console.log(e.target.value)
        // setStartDate(setTimeFromString(dateObject, e.target.value))
    }

    function getHours(date) {
        if (!date) return
        const pad = (num, size = 2) => num.toString().padStart(size, "0");

        const hours = pad(date.getHours());
        const minutes = pad(date.getMinutes());
        const seconds = pad(date.getSeconds());
        console.log(`${hours}:${minutes}:${seconds}`)
        return`${hours}:${minutes}:${seconds}`
    }


    function setTimeFromString(dateObj, timeStr) {
        // timeStr format: "HH:mm.SSS" (e.g. "12:00.000")

        // Split on colon first
        const [hourPart, minutePart] = timeStr.split(":"); // ["12", "00.000"]

        const hours = parseInt(hourPart, 10);
        const minutes = parseInt(minutePart, 10);

        // Set the time on the dateObj (mutates the original)
        dateObj.setHours(hours);
        dateObj.setMinutes(minutes);
        dateObj.setSeconds(0); // no seconds in your input, so zero
        console.log(dateObj)

        return dateObj;
    }

    function handleDateClick(a, b, c) {
        console.log(a, b, c)
    }

    function handleDelete() {
        if (!selectedEvent) return;

        selectedEvent.remove()
        setOpen(false);
    }

    return (
        <>
            <CustomToolbar calendarRef={calendarRef} />
            <FullCalendar
                initialView="dayGridMonth"
                ref={calendarRef}
                // dragScroll={true}
                plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                headerToolbar={false}

                events={events}
                dayMaxEventRows={true}
                views={{
                    dayGridMonth: {
                        dayMaxEventRows: 3,
                    },
                }}
                // eventContent={renderEventContent} // add custom event content
                // DRAG AND DROP CONFIGURATION
                editable={true}                    // Enable dragging and resizing
                droppable={true}                   // Allow dropping external elements
                dragScroll={true}                  // Auto-scroll when dragging near edges

                // Event handlers for drag and drop
                // eventDrop={handleEventDrop}           // When event is moved
                // eventResize={handleEventResize}       // When event is resized
                // eventDragStart={handleEventDragStart} // When drag starts (optional)
                // eventDragStop={handleEventDragStop}   //
                //
                dateClick={handleDateClick}
                eventClick={handleEventClick}
                height="100%"
            />

            {/* Shadcn Dialog */}
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Edit Event: {selectedEvent?.title}</DialogTitle>
                    </DialogHeader>

                    <div className="flex flex-col gap-4 py-4">
                        {/* Title */}
                        <div className="space-y-1">
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="time-picker" className="px-1">
                                    Event Title
                                </Label>
                                <Input
                                    type="text"
                                    value={selectedEvent?.title}
                                    onChange={(e) => console.log(e.target.value)} // TODO handle time
                                    // defaultValue="10:30:00"
                                    className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                                />
                            </div>
                        </div>
                        {/* Start Date */}
                        <div className="space-y-1">
                            <Label htmlFor="start-date">Start Date</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        className="w-full justify-start text-left font-normal"
                                    >
                                        {startDate
                                            ? new Intl.DateTimeFormat("en-US", {
                                                dateStyle: "short",
                                                // TODO rendering in timezone
                                            }).format(startDate)
                                            : "Select start date"}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={startDate}
                                        onSelect={setStartDate} // TODO close popover
                                        disabled={(date) =>
                                            endDate ? date > endDate : false
                                        }
                                    />
                                </PopoverContent>
                            </Popover>
                            <div className="pt-2 flex flex-col space-y-1">
                                <Label htmlFor="time-picker" className="px-1">
                                    Start Time
                                </Label>
                                <Input
                                    type="time"
                                    id="time-picker"
                                    step="1"
                                    value={getHours(startDate)}
                                    onChange={(e) => onTimeChange(e, startDate)} // TODO handle time
                                    // defaultValue="10:30:00"
                                    className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                                />
                            </div>
                        </div>

                        {/* End Date */}
                        <div className="space-y-1">
                            <Label htmlFor="end-date">End Date</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant="outline"
                                        className="w-full justify-start text-left font-normal"
                                    >
                                        {endDate ? new Intl.DateTimeFormat("en-US", {
                                            dateStyle: "short",
                                            // TODO rendering in timezone
                                        }).format(endDate) : "Select end date"}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar
                                        mode="single"
                                        selected={endDate}
                                        onSelect={setEndDate}
                                        disabled={(date) =>
                                            startDate ? date < startDate : false
                                        }
                                    />
                                </PopoverContent>
                            </Popover>
                            <div className="flex flex-col gap-3">
                                <Label htmlFor="time-picker" className="px-1">
                                    End Time
                                </Label>
                                <Input
                                    type="time"
                                    id="time-picker"
                                    step="1"
                                    value={getHours(endDate)}
                                    onChange={(e) => onTimeChange(e, endDate)} // TODO handle time
                                    className="bg-background appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
                                />
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button variant="destructive" onClick={handleDelete}>Delete</Button>
                        <Button onClick={handleSave}>Save</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
// TODO event details with an edit button.


function CustomToolbar({calendarRef}) {
    const [currentTitle, setCurrentTitle] = useState("August 2025");
    const [currentView, setCurrentView] = useState("dayGridMonth");
    const isMobile = useIsMobile() // TODO clean up month/week/day stuff. only rendering buttons if need be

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
    // TODO different toolbar layout on mobile. Maybe hide the calendar type selection? have it be a dropdown? something like that.
    return (
        <div className="flex items-center justify-between flex flex-col sm:flex-row sm:items-center sm:justify-between">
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
                        onClick={() => changeView("dayGridMonth")}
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
