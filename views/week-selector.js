//
// WeekSelector
//
// Displays selected date, and allows the user to move to previous or next date.
//
import { Schedule } from '../models/schedule.js';
import { MyDate } from '../models/my-date.js';
import { View } from './view.js';

export class WeekSelector extends View {
    #dateRangeDisplayId = 'date-range-display';
    #previousWeekId = 'previous-week';
    #nextWeekId = 'next-week';
    #thisWeekId = 'this-week-button';
    #dateRangeDisplay;
    #previousWeek;
    #nextWeek;
    #thisWeek;

    constructor() {
        super();

        this.#dateRangeDisplay = document.getElementById(this.#dateRangeDisplayId);
        this.#previousWeek = document.getElementById(this.#previousWeekId);
        this.#nextWeek = document.getElementById(this.#nextWeekId);
        this.#thisWeek = document.getElementById(this.#thisWeekId);

        // Move to the previous week
        this.#previousWeek.addEventListener('click', () => {
            // console.log('Previous Week');
            let selectedDate = Schedule.instance().selectedDate;
            Schedule.instance().setSelectedDate(selectedDate.addDays(-7));
            // console.log('prev: ' + Schedule.instance().selectedDate.numericalDateString());
        });

        // // // Move to the next week
        this.#nextWeek.addEventListener('click', () => {
            // console.log('Next Week');
            // console.log('next: ' + Schedule.instance().selectedDate.numericalDateString());
            let selectedDate = Schedule.instance().selectedDate;
            Schedule.instance().setSelectedDate(selectedDate.addDays(7));
        });

        // // // Move to toweek
        this.#thisWeek.addEventListener('click', () => {
            Schedule.instance().setSelectedDate(MyDate.today());
        });
    }

    update() {
        //const selectedDate = Schedule.instance().selectedDate;
        //console.log('update selected date = ' + selectedDate);
        //const week = selectedDate.getWeek();
        const week = Schedule.instance().selectedWeek;

        // week.forEach((date) => {
        //     console.log(date.numericalDateString());
        // })

        this.#dateRangeDisplay.innerText = `${week[MyDate.MON].numericalDateString()} - ${week[MyDate.FRI].numericalDateString()}`;
        if (MyDate.today().inDayRange(week[MyDate.SUN], week[MyDate.SAT])) {
            this.#thisWeek.style.display = 'none';
        }
        else {
            this.#thisWeek.style.display = 'block';
        }
    }
}