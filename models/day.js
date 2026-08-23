//
// Day
//
import { Class } from './class.js';
import { ClassSequenceLibrary } from './class-sequence-library.js';
import { EventSequenceLibrary } from './event-sequence-library.js';

export class Day {
    #events = [];
    #date;
    #eventSequenceName;
    #classSequenceName;
    #label;

    // Constructor
    constructor(date, eventSequenceName, classSequenceName, label) {
        this.#date = date;
        this.#eventSequenceName = eventSequenceName;
        this.#classSequenceName = classSequenceName;
        this.#label = label;

        // Not normal or special
        if (classSequenceName === 'X') {
            this.#label = 'No School';
            this.#eventSequenceName = 'None';
            return;
        }
        else if (this.#classSequenceName === 'S') {
            this.#label = 'Special Schedule';
            this.#eventSequenceName = 'None';
            return;
        }
        else {
            this.#label = `Schedule ${this.#classSequenceName}`;
        }

        const classes = ClassSequenceLibrary.instance().get(this.#classSequenceName);

        // Combine the list of events and classes
        let classCount = 0;
        const events = EventSequenceLibrary.instance().get(this.#eventSequenceName);
        events.forEach((event) => {
            const clonedEvent = event.clone();
            this.#events.push(clonedEvent);
            if (clonedEvent.isClass) {
                if (classCount < classes.length) {
                    clonedEvent.setClass(classes[classCount++]);
                }
                else {
                    clonedEvent.setName(Class.NO_CLASS);
                }
            }
        });
    }

    get events() {
        return this.#events;
    }

    getEventAtTime(time) {
        for (let i = 0; i < this.events.length; i++) {
            if (time.inRange(this.events[i].start, this.events[i].end)) {
                return this.events[i];
            }
        }
        return null;
    }

    getNextEventAfter(event) {
        for (let i = 0; i < this.events.length - 1; i++) {
            if (event === this.events[i]) {
                return this.events[i + 1];
            }
        }
        return null;
    }

    get label() {
        return this.#label;
    }

    get date() {
        return this.#date;
    }

    get classSequenceName() {
        return this.#classSequenceName;
    }

    get eventSequenceName() {
        return this.#eventSequenceName;
    }

    setLabel(label) {
        this.#label = label;
    }

    hasEvents() {
        return EventSequenceLibrary.instance().get(this.#eventSequenceName).length > 0;
    }

    isSchoolDay() {
        return !this.date.isWeekend() && this.eventSequenceName !== 'X';
    }

    isSpecialSchedule() {
        return this.eventSequenceName === 'S';
    }

    startTimeFor(event) {
        return event.start;
    }

    endTimeFor(event) {
        return event.end;
    }
}