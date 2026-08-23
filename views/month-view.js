//
// MonthView
//
// Holds all views that relate to bells for a month
//
import { View } from './view.js';
import { MyDate } from '../models/my-date.js';
import { MonthTable } from './month-table.js';
import { MonthSelector } from './month-selector.js';
import { Schedule } from '../models/schedule.js';

export class MonthView extends View {
    #monthSelector;
    #monthTable;

    // Constructor
    constructor() {
        super();
        this.setHtmlElement('month-view');
        Schedule.instance().addObserver(this);
        this.#monthSelector = new MonthSelector();
        this.#monthTable = new MonthTable();
    }

    // Set active
    setActive(active) {
        super.setActive(active);
        if (active) {
            Schedule.instance().setSelectedDate(MyDate.today());
        }
    }

    // Display all views
    update() {
        if (!this._active) return;
        console.log('Month View');
        this.#monthSelector.update();
        this.#monthTable.update();
    }
}