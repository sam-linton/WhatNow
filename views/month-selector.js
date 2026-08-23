//
// MonthSelector
//
// Displays selected date, and allows the user to move to previous or next date.
//
import { MyDate } from '../models/my-date.js';
import { Schedule } from '../models/schedule.js';
import { View } from './view.js';

export class MonthSelector extends View {
    #monthDisplayId = 'month-display';
    #previousMonthId = 'previous-month';
    #nextMonthId = 'next-month';
    #thisMonthId = 'this-month-button';
    #monthDisplay;
    #previousMonth;
    #nextMonth;
    #thisMonth;

    constructor() {
        super();

        this.#monthDisplay = document.getElementById(this.#monthDisplayId);
        this.#previousMonth = document.getElementById(this.#previousMonthId);
        this.#nextMonth = document.getElementById(this.#nextMonthId);
        this.#thisMonth = document.getElementById(this.#thisMonthId);

        // Move to the previous month
        this.#previousMonth.addEventListener('click', () => {
            console.log('Previous Month');
            const selectedDate = Schedule.instance().selectedDate;
            Schedule.instance().setSelectedDate(selectedDate.previousMonthDate());
        });

        // // Move to the next month
        this.#nextMonth.addEventListener('click', () => {
            console.log('Next Month');
            const selectedDate = Schedule.instance().selectedDate;
            Schedule.instance().setSelectedDate(selectedDate.nextMonthDate());
        });

        // // Move to tomonth
        this.#thisMonth.addEventListener('click', () => {
            Schedule.instance().setSelectedDate(MyDate.today());
        });
    }

    update() {
        // console.log('month-selector: ' + MonthModel.displayMonth.toString());
        const selectedDate = Schedule.instance().selectedDate;
        this.#monthDisplay.innerText = selectedDate.monthAndYearString();
        if (this.#sameMonth(selectedDate, MyDate.today())) {
            this.#thisMonth.style.display = 'none';
        }
        else {
            this.#thisMonth.style.display = 'block';
        }
    }

    #sameMonth(date0, date1) {
        return date0.year === date1.year && date0.month === date1.month;
    }
}