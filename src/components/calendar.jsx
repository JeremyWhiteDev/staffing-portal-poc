import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid' // a plugin!

export default function Calendar({events}) {
    return (
        <FullCalendar
            plugins={[ dayGridPlugin ]}
            initialView="dayGridMonth"
            events={events}
            dayMaxEventRows={true}  // show "+ more" in month/week views
            views={{
                dayGridMonth: {
                    dayMaxEventRows: 3 // limit before showing "+ more"
                }}}
            eventClick={(info) => {
                alert(`Clicked event: ${info.event.title}`);
            }}
        />
    )
}