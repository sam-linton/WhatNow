//
// DayView
//
// Holds all views that relate to bells for a day
//
import { View } from './view.js';
import { MyDate } from '../models/my-date.js';
import { DaySelector } from './day-selector.js';
import { DayTable } from './day-table.js';
import { Schedule } from '../models/schedule.js';

export class DayView extends View {
    #daySelector;
    #dayTable;
    #timer = null;

    // Constructor
    constructor() {
        super();
        this.setHtmlElement('day-view');
        this.#daySelector = new DaySelector();
        this.#dayTable = new DayTable();

        Schedule.instance().addObserver(this);
    }

    setActive(active) {
        super.setActive(active);

        //  Start heartbeat
        if (active) {
            console.log('Setting day view active');
            Schedule.instance().setSelectedDate(MyDate.today());
            this.#timer = setInterval(() => {
                this.updateOnTick();
            }, 500);
        }
        else if (this.#timer !== null) {
            clearInterval(this.#timer);
        }
    }

    // Display all views
    update() {
        if (! this.active) return;

        // console.log('Day View');
        this.#daySelector.update();
        this.#dayTable.update();
    }

    // Display update on tick
    updateOnTick() {
        this.update();
    }
}