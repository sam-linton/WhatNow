//
// WeekTable
//
// Displays table of selected week's bell schedule
//
// TODO: aliases
// TODO: make 2d datastructure of event names
// TODO: Use flexbox strutures
import { MyDate } from '../models/my-date.js';
import { Schedule } from '../models/schedule.js';
import { View } from './view.js';

export class WeekTable extends View {
    #tableId = 'week-table';

    constructor() {
        super();
        this.setHtmlElement(this.#tableId);
    }

    // Display the table
    update() {
        if (this.htmlElement === null || undefined) return;

        // Remove all existing rows
        while (this.htmlElement.hasChildNodes() && this.htmlElement.firstChild !== null) {
            this.htmlElement.removeChild(this.htmlElement.firstChild);
        }

        // Add header to table
        this.#addScheduleTypeHeader();

        // Create body
        this.#addBody();
    }

    #addScheduleTypeHeader() {
        // Create the header
        let header = this.htmlElement.createTHead();

        const week = Schedule.instance().selectedWeek;

        // Create the row
        let row = document.createElement('tr');
        header.appendChild(row);

        for (let d = MyDate.MON; d <= MyDate.FRI; d++) {
            const date = week[d];
            const dayOfWeek = date.dayOfWeekShortString();
            const dateString = date.numericalMonthAndDateString();
            const day = Schedule.instance().getDayFromDate(date);
            const classSequenceName = day.classSequenceName === '' ? '<br>' : day.classSequenceName;
            const heading = `<h2>${dayOfWeek}</h2><h3>${dateString}</h3><h3>${classSequenceName}</h3>`;
            row.appendChild(this.#createHeading(heading));
        }

        this.htmlElement.appendChild(header);
    }

    // Add rows to the table
    #addBody() {
        let body = this.htmlElement.createTBody();
        const week = Schedule.instance().selectedWeek;
        let row;

        // Get period information for the current week
        let maxNumEvents = 0;
        for (let d = MyDate.MON; d <= MyDate.FRI; d++) {
            const date = week[d];
            const day = Schedule.instance().getDayFromDate(date);
            const events = day.events.filter((event) => {
                // console.log(event.name);
                return event.isClass;
            });
            // console.log('Events');
            // events.forEach((event) => {
            //     console.log(event.name);
            // });

            maxNumEvents = Math.max(maxNumEvents, events.length);

        }
        //console.log('maxNumEvents = ' + maxNumEvents);

        // Loop over every event and create a row
        for (let j = 0; j < maxNumEvents; j++) {
            row = document.createElement('tr');
            body.appendChild(row);

            // Loop over all days for this period
            for (let d = MyDate.MON; d <= MyDate.FRI; d++) {
                const date = week[d];
                const day = Schedule.instance().getDayFromDate(date);
                const events = day.events.filter((event) => {
                    return event.isClass;
                });

                // TODO: use alias
                if (j < events.length) {
                    row.appendChild(this.#createDatum(events[j].name));
                }
                else {
                    row.appendChild(this.#createDatum('&nbsp;'));
                }
            }
        }

        this.htmlElement.appendChild(body);
    }

    // Create heading for the table
    #createHeading(innerHTML) {
        let heading = document.createElement('th');
        heading.innerHTML = innerHTML;
        return heading;
    }

    // Create single td for the table
    #createDatum(innerHTML) {
        let datum = document.createElement('td');
        datum.innerHTML = innerHTML;
        return datum;
    }

}