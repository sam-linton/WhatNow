//
// DayTable
//
// Displays table of selected day's bell schedule
// Uses DayScheduleModel, ScheduleTypeModel
//
import { Time } from '../models/time.js';
import { Schedule } from '../models/schedule.js';
import { View } from './view.js';

export class DayTable extends View {
    #tableId = 'day-table';
    #scheduleTypeLabelId = 'schedule-type-label';
    #table;
    #scheduleTypeLabel;
    #schedule;

    constructor() {
        super();
        this.#schedule = Schedule.instance();
        this.#table = document.getElementById(this.#tableId);
        this.#scheduleTypeLabel = document.getElementById(this.#scheduleTypeLabelId);
    }

    // Display the table
    update() {
        // console.log('Day Table update');
        if (this.#table === null || this.#table === undefined) return;

        // Get the selected day
        const day = this.#schedule.getDayFromDate(this.#schedule.selectedDate);
        // if (day === null) return;

        // Add label
        this.#addLabel(day);

        // Add table
        this.#addTable(day);
    }

    #addLabel(day) {
        this.#scheduleTypeLabel.innerHTML = day.label;
    }

    #addTable(day) {
        // Remove all existing rows
        while (this.#table.hasChildNodes() && this.#table.firstChild !== null) {
            this.#table.removeChild(this.#table.firstChild);
        }
        if (!day.hasEvents()) return;

        this.#addHeader();
        this.#addBody(day);
    }

    // Add header to the table
    #addHeader() {
        // Create the header
        let header = this.#table.createTHead();

        // Create the row
        let row = document.createElement('tr');
        header.appendChild(row);

        // Add in the headings
        row.appendChild(this.#createHeading('Start'));
        row.appendChild(this.#createHeading('End'));
        row.appendChild(this.#createHeading('Class'));

        this.#table.appendChild(header);
    }

    // Add rows to the table
    #addBody(day) {

        const now = Time.now();

        let body = this.#table.createTBody();

        // Get the events and bells from the day
        const events = day.events;

        // Display rows
        for (let i = 0; i < events.length; i++) {
            if (!events[i].isPassing) {
                let row = document.createElement('tr');
                row.appendChild(this.#createDatum(events[i].start.toString()));
                row.appendChild(this.#createDatum(events[i].end.toString()));
                row.appendChild(this.#createDatum(events[i].name));
                body.appendChild(row);

                // Highlight if this is current event
                if (Schedule.instance().selectedDate.isToday()) {
                    if (now.inRange(events[i].start, events[i].end)) {
                        row.classList.add('highlighted-row');
                    }
                }
            }
        }
        this.#table.appendChild(body);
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
        datum.appendChild(document.createTextNode(innerHTML));
        return datum;
    }
}