//
// NamesView
//
import { View } from './view.js';
import { Class } from '../models/class.js';
import { Schedule } from '../models/schedule.js';
import { ClassLibrary } from '../models/class-library.js';

export class NamesView extends View {
    #namesTableId = 'names-table';
    #table;

    constructor() {
        super();
        this.setHtmlElement('names-view');
        this.#table = document.getElementById(this.#namesTableId);
        Schedule.instance().addObserver(this);
    }

    // Display the table
    update() {
        if (!this.active) return;

        console.log('Names View');

        if (this.#table === null || undefined) return;

        // Remove all existing rows
        while (this.#table.hasChildNodes() && this.#table.firstChild !== null) {
            this.#table.removeChild(this.#table.firstChild);
        }

        // Retrieve all classes
        const classes = ClassLibrary.instance().getClasses();

        // Create textboxes
        const textboxes = this.#createTextboxes(classes);

        // // Create checkboxes
        const checkboxes = this.#createCheckboxes(classes, textboxes);

        // // Add header to table
        this.#addHeader();

        // // Create body
        this.#addBody(classes, checkboxes, textboxes);
    }

    #createCheckboxes(classes, textboxes) {
        let checkboxes = [];

        for (let i = 0; i < classes.length; i++) {
            let checkbox = document.createElement('input');
            checkbox.setAttribute('type', 'checkbox');
            checkbox.checked = classes[i].hasAlias;
            checkbox.addEventListener('change', () => {
                classes[i].setHasAlias(!classes[i].hasAlias);
                Schedule.instance().updateClassInfo();
            });
            checkboxes.push(checkbox);
        }
        return checkboxes;
    }

    #createTextboxes(classes) {
        let textboxes = [];

        for (let i = 0; i < classes.length; i++) {
            let textbox = document.createElement('input');
            textbox.setAttribute('type', 'text');
            textbox.value = classes[i].displayName;
            textbox.readOnly = ! classes[i].hasAlias;
            textbox.addEventListener('change', () => {
                const newValue = textbox.value;
                classes[i].setAlias(newValue);
                Schedule.instance().updateClassInfo();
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
        row.appendChild(this.#createHeading('Rename'));
        row.appendChild(this.#createHeading('Name'));

        this.#table.appendChild(header);
    }

    // Add rows to the table
    #addBody(classes, checkboxes, textboxes) {
        let body = this.#table.createTBody();

        // Loop over all entries and add them to the table
        for (let i = 0; i < classes.length; i++) {
            let row = document.createElement('tr');
            body.appendChild(row);
            row.appendChild(this.#createDatum(`${i + 1}`));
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