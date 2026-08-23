//
// WeekView
//
// Holds all views that relate to bells for a week
//
//
import { View } from './view.js';
import { MyDate } from '../models/my-date.js';
import { WeekTable } from './week-table.js';
import { WeekSelector } from './week-selector.js';
import { Schedule } from '../models/schedule.js';

export class WeekView extends View {
    #weekSelector;
    #weekTable;

    // Constructor
    constructor() {
        super();
        this.setHtmlElement('week-view');
        this.#weekSelector = new WeekSelector();

        Schedule.instance().addObserver(this);
        this.#weekTable = new WeekTable();
    }

    setActive(active) {
        super.setActive(active);
        if (active) {
            Schedule.instance().setSelectedDate(MyDate.today());
        }
    }

    // Display all views
    update() {
        if (! this.active) return;

        console.log('Week View');
        this.#weekSelector.update();
        this.#weekTable.update();
    }
}