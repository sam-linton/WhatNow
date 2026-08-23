//
// DaySelector
//
// Displays selected date, and allows the user to move to previous or next date.
//
import { MyDate } from '../models/my-date.js';
import { Schedule } from '../models/schedule.js';
import { View } from './view.js';

export class DaySelector extends View {

    #dateDisplayId = 'date-display';
    #previousDayId = 'previous-day';
    #nextDayId = 'next-day';
    #todayId = 'today-button';
    #dateDisplay;
    #previousDay;
    #nextDay;
    #today;
    #schedule;

    constructor() {
        super();

        this.#dateDisplay = document.getElementById(this.#dateDisplayId);
        this.#previousDay = document.getElementById(this.#previousDayId);
        this.#nextDay = document.getElementById(this.#nextDayId);
        this.#today = document.getElementById(this.#todayId);

        this.#schedule = Schedule.instance();

        // Move to the previous day (skip weekend days)
        this.#previousDay.addEventListener('click', () => {
            console.log('Previous Day');
            const selectedDate = this.#schedule.selectedDate;
            this.#schedule.setSelectedDate(selectedDate.prevWeekDayDate());
        });

        // Move to the next day (skip weekend days)
        this.#nextDay.addEventListener('click', () => {
            console.log('Next Day');
            const selectedDate = this.#schedule.selectedDate;
            this.#schedule.setSelectedDate(selectedDate.nextWeekDayDate());
        });

        // Move back to today
        this.#today.addEventListener('click', () => {
            this.#schedule.setSelectedDate(MyDate.today());
        });
    }

    update() {
        // console.log('DaySelector update');
        const selectedDate = this.#schedule.selectedDate;
        this.#dateDisplay.innerText = selectedDate.dayAndDateString();
        if (selectedDate.isToday()) {
            this.#today.style.display = 'none';
        }
        else {
            this.#today.style.display = 'block';
        }
    }
}