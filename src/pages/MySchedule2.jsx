"use client"

import * as React from "react"
import { formatDateRange } from "little-date"
import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {Calendar, CalendarDayButton} from "@/components/ui/calendar"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import {useEffect} from "react";
import {IconBadge, IconDots} from "@tabler/icons-react";

const events = [
    {
        id: 1,
        title: "Team Sync Meeting",
        from: "2025-08-12T09:00:00",
        to: "2025-08-12T10:00:00",
    },
    {
        id: 2,
        title: "Design Review",
        from: "2025-08-12T11:30:00",
        to: "2025-08-12T12:30:00",
    },
    {
        id: 3,
        title: "Client Presentation",
        from: "2025-08-14T14:00:00",
        to: "2025-08-14T15:00:00",
    },
    {
        id: 4,
        title: "Team Sync Meeting",
        from: "2025-08-14T09:00:00",
        to: "2025-08-14T10:00:00",
    },
    {
        id: 5,
        title: "Design Review",
        from: "2025-08-14T11:30:00",
        to: "2025-08-14T12:30:00",
    },
    {
        id: 6,
        title: "Client Presentation",
        from: "2025-08-14T14:00:00",
        to: "2025-08-14T15:00:00",
    },
]

export function MySchedule2() {
    const [date, setDate] = React.useState(new Date())
    const [filteredEvents, setFilteredEvents] = React.useState([])


    useEffect(() => {
        setFilteredEvents(
            events.filter(e => {
                const eventDate = new Date(e.from)
                return (
                    eventDate.getFullYear() === date.getFullYear() &&
                    eventDate.getMonth() === date.getMonth() &&
                    eventDate.getDate() === date.getDate()
                )
            })
        )
    }, [date])
    return (
        <Card className="w-fit w-full py-4">
            <CardContent className="px-4">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="bg-transparent p-0 w-full"
                    required
                    components={{
                        DayButton: ({ children, modifiers, day, ...props }) => {
                            const hasEvents =             events.filter(e => {
                                const eventDate = new Date(e.from)
                                return (
                                    eventDate.getFullYear() === day.date.getFullYear() &&
                                    eventDate.getMonth() === day.date.getMonth() &&
                                    eventDate.getDate() === day.date.getDate()
                                )
                            }).length
                                console.log(hasEvents)
                            return (
                                <CalendarDayButton day={day} modifiers={modifiers} {...props}>
                                    {children}
                                    {!modifiers.outside && <div className={'h-4'}>{hasEvents ? <IconDots /> : ''}</div>}
                                </CalendarDayButton>
                            )
                        },
                    }}
                />
            </CardContent>
            <CardFooter className="flex flex-col items-start gap-3 border-t px-4 !pt-4">
                <div className="flex w-full items-center justify-between px-1">
                    <div className="text-sm font-medium">
                        {date?.toLocaleDateString("en-US", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                        })}
                    </div>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="size-6"
                        title="Add Event"
                    >
                        <PlusIcon />
                        <span className="sr-only">Add Event</span>
                    </Button>
                </div>
                <div className="flex w-full flex-col gap-2">
                    {filteredEvents.map((event) => (
                        <div
                            key={event.id}
                            className="bg-muted after:bg-primary/70 relative rounded-md p-2 pl-6 text-sm after:absolute after:inset-y-2 after:left-2 after:w-1 after:rounded-full"
                        >
                            <div className="font-medium">{event.title}</div>
                            <div className="text-muted-foreground text-xs">
                                {formatDateRange(new Date(event.from), new Date(event.to))}
                            </div>
                        </div>
                    ))}
                </div>
            </CardFooter>
        </Card>
    )
}
