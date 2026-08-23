//
// MonthTable
//
// Displays table of selected month's bell schedule
//

import { View } from './view.js';
import { MyDate } from '../models/my-date.js';
import { Schedule } from '../models/schedule.js';

export class MonthTable extends View {
    #tableId = 'month-table';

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
        this.#addDayOfWeekHeader();

        // Create body
        this.#addBody();
    }

    // Add the headers to the table
    #addDayOfWeekHeader() {

        // Create the header
        let header = this.htmlElement.createTHead();
        const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

        // Create the row
        let row = document.createElement('tr');
        header.appendChild(row);

        for (let i = 0; i < daysOfWeek.length; i++) {
            const heading = `<h2>${daysOfWeek[i]}</h2>`;
            row.appendChild(this.#createHeading(heading));
        }

        this.htmlElement.appendChild(header);
    }

    // Add rows to the table
    #addBody() {
        let body = this.htmlElement.createTBody();

        const selectedDate = Schedule.instance().selectedDate;
        const daysInMonth = selectedDate.getDaysInMonth();
        console.log('daysInMonth = ' + daysInMonth);
        const weekRows = Math.ceil((daysInMonth + selectedDate.dayOfWeek) / 7);
        const firstDayOfMonth = new MyDate(selectedDate.year, selectedDate.month, 1);

        let row;

        // // Loop over all weeks in the month
        for (let w = 0; w < weekRows; w++) {
            row = document.createElement('tr');
            body.appendChild(row);

            // Loop over all the days in the row
            for (let d = 0; d < 7; d++) {
                let dayIndex = w * 7 + d - firstDayOfMonth.dayOfWeek + 1;
                if (dayIndex > 0 && dayIndex <= daysInMonth) {
                    const date = new MyDate(selectedDate.year, selectedDate.month, dayIndex);
                    const day = Schedule.instance().getDayFromDate(date);
                    let classSequenceName = 'O';
                    if (day !== undefined && day !== null) {
                        classSequenceName = day.classSequenceName;
                    }
                    if (classSequenceName === '') {
                        classSequenceName = '&nbsp';
                    }
                    const label = '<h2>' + date.dayOfMonth + '<h2><h3>' + classSequenceName + '</h3>';
                    row.appendChild(this.#createDatum(label));
                }
                else {
                    row.appendChild(this.#createDatum(''));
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