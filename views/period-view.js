//
// PeriodView
//
import { View } from './view.js';
import { TimerFace } from './timer-face.js';
import { Time } from '../models/time.js';
import { MyDate } from '../models/my-date.js';
// import { Day } from '../models/day.js';
import { Schedule } from '../models/schedule.js';
import { MyEvent } from '../models/my-event.js';

export class PeriodView extends View {
    #currentTimeId = 'current-time';
    #currentDateId = 'current-date';
    #eventNameId = 'event-name';
    #nextInfoId = 'next-info';
    #currentTime;
    #currentDate;
    #eventName;
    #nextInfo;
    #timerFace;
    #timer = null;

    constructor() {
        super();
        this.setHtmlElement('period-view');
        this.#currentTime = document.getElementById(this.#currentTimeId);
        this.#currentDate = document.getElementById(this.#currentDateId);
        this.#eventName = document.getElementById(this.#eventNameId);
        this.#nextInfo = document.getElementById(this.#nextInfoId);

        this.#timerFace = new TimerFace();
    }

    setActive(active) {
        super.setActive(active);

        //  Start heartbeat
        if (active) {
            this.#timer = setInterval(() => {
                this.updateOnTick();
            }, 500);
        }
        else if (this.#timer !== null) {
            clearInterval(this.#timer);
        }
    }

    // Draw everything
    update() {
        if (! this.active) return;

        console.log('Period View');

        // Get current date and time
        const date = MyDate.today();
        const time = Time.now();

        // Update the time-date area
        this.#currentDate.innerText = date.dayAndDateString();
        this.#currentTime.innerText = time.toString(true);

        // Retrieve current dayEntry
        const day = Schedule.instance().getDayFromDate(date);

        // Add schedule type name
        this.#currentDate.innerText += `  --- Schedule ${day.classSequenceName}`;

        // Current event (or null)
        const event = day.getEventAtTime(time);

        // Display current period (and ending time or next period)
        if (event !== null) {
            this.#eventName.innerHTML = event.name;
            const nextEvent = day.getNextEventAfter(event);
            if (event.isPassing && nextEvent !== null) {
                this.#nextInfo.innerHTML = `Next Period...${nextEvent.name}`;
            }
            else {
                this.#nextInfo.innerHTML = `Ends at ${day.endTimeFor(event).toString()}`;
            }
        }
        else {
            this.#eventName.innerHTML = '';
            this.#nextInfo.innerHTML = '';
        }

        // Update the period face
        this.#timerFace.update(time, day);
    }

    updateOnTick() {
        this.update();
    }
}