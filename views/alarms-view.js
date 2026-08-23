//
// AlarmsView
//
import { View } from './view.js';
import { Class } from '../models/class.js';
import { ClassLibrary } from '../models/class-library.js';
import { Schedule } from '../models/schedule.js';

export class AlarmsView extends View {
    #alarmsTableId = 'alarms-table';
    #ringSchoolBellsCheckboxId = 'ring-school-bells-checkbox';
    #table;
    #ringSchoolBellsCheckbox;

    constructor() {
        super();
        this.setHtmlElement('alarms-view');

        this.#table = document.getElementById(this.#alarmsTableId);
        this.#ringSchoolBellsCheckbox = document.getElementById(this.#ringSchoolBellsCheckboxId);
        this.#ringSchoolBellsCheckbox.addEventListener('click', () => {
            Schedule.instance().setRingSchoolBellOption(this.#ringSchoolBellsCheckbox.checked);
            console.log('ring school bell checkbox clicked');
        });

        Schedule.instance().addObserver(this); // is this really needed?
    }

    // Display the table
    update() {
        console.log('Alarms View');

        if (this.#table === null || undefined) return;

        // Remove all existing rows
        while (this.#table.hasChildNodes() && this.#table.firstChild !== null) {
            this.#table.removeChild(this.#table.firstChild);
        }

        // Retrieve all the classes (in order)
        const classes = ClassLibrary.instance().getClasses();

        // Create textboxes
        const textboxes = this.#createTextboxes(classes);

        // Create checkboxes
        const checkboxes = this.#createCheckboxes(classes, textboxes);

        // Add header to table
        this.#addHeader();

        // Create table body
        this.#addBody(checkboxes, textboxes);

        // Ring School Bells checkbox
        this.#displayRingSchoolCheckbox();
    }

    #displayRingSchoolCheckbox() {
        this.#ringSchoolBellsCheckbox.checked = Schedule.instance().ringSchoolBellOption;
    }

    // Create checkboxes that enable/disable alarms
    #createCheckboxes(classes, textboxes) {
        let checkboxes = [];
        console.log('createCheckBoxes');

        for (let i = 0; i < classes.length; i++) {
            let checkbox = document.createElement('input');
            let alarmMinutes = classes[i].alarmMinutes;
            checkbox.setAttribute('type', 'checkbox');
            checkbox.checked = (alarmMinutes !== Class.NO_ALARM);
            checkbox.addEventListener('change', () => {
                alarmMinutes = (checkbox.checked ? 5 : Class.NO_ALARM);
                classes[i].setAlarmMinutes(alarmMinutes);
                console.log('checkbox: ' + alarmMinutes);
                Schedule.instance().updateClassInfo();
            });
            checkboxes.push(checkbox);
        }
        return checkboxes;
    }

    // Create textboxes in which to enter number of minutes
    #createTextboxes(classes) {
        let textboxes = [];

        for (let i = 0; i < classes.length; i++) {
            let textbox = document.createElement('input');
            textbox.setAttribute('type', 'text');
            let alarmMinutes = classes[i].alarmMinutes;
            textbox.value = alarmMinutes.toString();
            textbox.disabled = (alarmMinutes === Class.NO_ALARM);
            textbox.addEventListener('change', () => {
                const newValue = Number(textbox.value);
                if (!isNaN(newValue)) {
                    alarmMinutes = newValue;
                    classes[i].setAlarmMinutes(alarmMinutes);
                    Schedule.instance().updateClassInfo();
                }
            });
            textboxes.push(textbox);
        }
        return textboxes;
    }

    // Add header to the table
    #addHeader() {
        // Create the header
        let header = this.#table.createTHead();

        // Create the row
        let row = document.createElement('tr');
        header.appendChild(row);

        // Add in the headings
        row.appendChild(this.#createHeading('Class'));
        row.appendChild(this.#createHeading('Set'));
        row.appendChild(this.#createHeading('Minutes Before End'));

        this.#table.appendChild(header);
    }

    // Add rows to the table
    #addBody(checkboxes, textboxes) {
        let body = this.#table.createTBody();

        // Loop over all entries and add them to the table
        const classes = ClassLibrary.instance().getClasses();
        for (let i = 0; i < classes.length; i++) {
            let row = document.createElement('tr');
            body.appendChild(row);
            const label = classes[i].displayName;
            row.appendChild(this.#createDatum(label));
            row.appendChild(this.#createCheckboxDatum(checkboxes[i]));
            row.appendChild(this.#createTextboxDatum(textboxes[i]));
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

    #createCheckboxDatum(checkbox) {
        let datum = document.createElement('td');
        datum.appendChild(checkbox);
        return datum;
    }

    #createTextboxDatum(textbox) {
        let datum = document.createElement('td');
        datum.appendChild(textbox);
        return datum;
    }
}