//
// Schedule
//
import { Subject } from './subject.js';
import { Day } from './day.js';
import { MyDate } from './my-date.js';
import { ClassLibrary } from './class-library.js';

export class Schedule extends Subject {
    static #RING_BELLS = 'RingBells';
    static #scheduleInfo = [
        `2026, ${MyDate.AUG}, 24,  S,  S, W, R, F`,
        `2026, ${MyDate.AUG}, 31,  M, T, W, R, F`,
        `2026, ${MyDate.SEP},  7, X, 4A/T4, 4B/W4, 4A/R4, 4B/F4`,
        `2026, ${MyDate.SEP}, 14, M, T, W, R, F`,
        `2026, ${MyDate.SEP}, 21, X, 4A/T4, 4B/W4, 4A/R4, 4B/F4`,
        `2026, ${MyDate.SEP}, 28, M, T, W, R, F`,
        `2026, ${MyDate.OCT},  5, M, T, W, R, F`,
        `2026, ${MyDate.OCT}, 12, M, T, W, R, F`,
        `2026, ${MyDate.OCT}, 19, X, X, X, X, X`, // **** School Trip
        `2026, ${MyDate.OCT}, 26, X, 4A/T4, 4B/W4, 4A/R4, 4B/F4`,
        `2026, ${MyDate.NOV},  2, M, T, W, R, F`,
        `2026, ${MyDate.NOV},  9, M, T, S, S, S`, // **** Play
        `2026, ${MyDate.NOV}, 16, M, T, W, R, F`,
        `2026, ${MyDate.NOV}, 23, S, S, X, X, X`, // **** Conferences
        `2026, ${MyDate.NOV}, 30, M, T, W, R, F`,
        `2026, ${MyDate.DEC},  7, 4A/M4, 4B/T4, 4A/W4, 4B/R4, 1-8/BAD8`, 
        `2026, ${MyDate.DEC}, 14, 1-8/Super8, 1-2/Exams, 3-4/Exams, 5-6/Exams, 7-8/Exams`, // ***** Exams
        `2026, ${MyDate.DEC}, 21, X, X, X, X, X`,
        `2026, ${MyDate.DEC}, 28, X, X, X, X, X`,
        `2027, ${MyDate.JAN},  4, M, T, W, R, F`,
        `2027, ${MyDate.JAN}, 11, M, T, W, R, F`,
        `2027, ${MyDate.JAN}, 18, X, 4A/T4, 4B/W4, 4A/R4, 4B/F4`,
        `2027, ${MyDate.JAN}, 25, M, T, W, R, F`,
        `2027, ${MyDate.FEB},  1, M, T, W, R, F`,
        `2027, ${MyDate.FEB},  8, X, X, X, X, X`,
        `2027, ${MyDate.FEB}, 15, X, 4A/T4, 4B/W4, 4A/R4, 4B/F4`,
        `2027, ${MyDate.FEB}, 22, M, T, W, R, F`,
        `2027, ${MyDate.MAR},  1, M, T, W/WedShortLunch, R/Jamz1, F/Jamz2`,
        `2027, ${MyDate.MAR},  8, M, T, W, R, F`,
        `2027, ${MyDate.MAR}, 15, M, T, W, R, F`,
        `2027, ${MyDate.MAR}, 22, M, T, W, R, F`,
        `2027, ${MyDate.MAR}, 29, X, X, X, X, X`,
        `2027, ${MyDate.APR},  5, M, T, W, R, F`,
        `2027, ${MyDate.APR}, 12, ERB1/ERB1, ERB2/ERB2, ERB3/ERB3, 4A/R4, 4B/F4`,
        `2027, ${MyDate.APR}, 19, M, T, W, R, F`,
        `2027, ${MyDate.APR}, 26, M, T, W, R, F`,
        `2027, ${MyDate.MAY},  3, 4A/M4, 4B/T4, 4A/AftShow, 4B/AftShow, 1-8/Super8`,
        `2027, ${MyDate.MAY}, 10, M, T, W, R, F`,
        `2027, ${MyDate.MAY}, 17, 4A/M4, 4B/T4, 4A/W4, 4B/R4, S`,
        `2027, ${MyDate.MAY}, 24, M, T, W, R, F`,
        `2027, ${MyDate.MAY}, 31, X, 8-6/Exams, 5-3/Exams, 2-1/Exams, X` // Exams
    ];

    // Memorial day? Presidents Day?
    static #labels = [
        `2026, ${MyDate.SEP},  7, 1,  Labor Day`,
        `2026, ${MyDate.SEP}, 21, 1,  Fall Break 1`,
        //`2026, ${MyDate.OCT},  4, 1,  Harker Day`,
        `2026, ${MyDate.OCT}, 19, 5,  School Trip`,
        `2026, ${MyDate.OCT}, 26, 1,  Fall Break 2`,
        `2026, ${MyDate.NOV}, 23, 2,  Conferences`,
        `2026, ${MyDate.NOV}, 25, 3,  Thanksgiving`,
        `2026, ${MyDate.DEC}, 15, 4,  Exams`,
        `2026, ${MyDate.DEC}, 21, 5,  Winter Break`,
        `2026, ${MyDate.DEC}, 28, 5,  Winter Break`,
        `2027, ${MyDate.JAN}, 18, 1,  MLK Day`,
        `2027, ${MyDate.FEB},  8, 5,  February Break`,
        `2027, ${MyDate.MAR}, 29, 5,  Spring Break`,
        `2027, ${MyDate.JUN},  1, 4,  Exams`
    ];

    static #instance;
    #days = new Map();
    #selectedDate;
    #ringSchoolBellsOption;

    constructor() {
        super();

        this.#selectedDate = MyDate.today();

        this.#readScheduleInfo();

        this.#readLabels();

        this.#printSchedule();

        this.#readRingSchoolBellOption();
    }

    // This is a singleton
    static instance() {
        if (this.#instance === undefined) {
            this.#instance = new Schedule();
        }
        return this.#instance;
    }

    get ringSchoolBellOption() {
        return this.#ringSchoolBellsOption;
    }

    // Read in the basic schedule information
    #readScheduleInfo() {
        Schedule.#scheduleInfo.forEach((weekInfo) => {
            this.addWeek(weekInfo);
        });
    }

    #readLabels() {
        console.log('numlabels = ' + Schedule.#labels.length);
        Schedule.#labels.forEach((labelString) => {
            console.log('labelString = ' + labelString);
            const values = labelString.split(',');
            const year = parseInt(values[0]);
            const month = parseInt(values[1]);
            const dayOfMonth = parseInt(values[2]);
            console.log(`${year} ${month} ${dayOfMonth}`);
            const rootDate = new MyDate(year, month, dayOfMonth);
            const numDays = parseInt(values[3]);
            for (let d = 0; d < numDays; d++) {
                const date = rootDate.addDays(d);
                console.log(`day ${d}: ${date.dayAndDateString()}`);
                const day = this.getDayFromDate(date);
                console.log(values[4]);
                day.setLabel(values[4].trim());
            }
        });
    }

    #printSchedule() {
        for (const key of this.#days.keys()) {
            const day = this.#days.get(key);
            console.log(`${key} : ${day.classSequenceName}  ${day.eventSequenceName}`);
        }
    }

    addWeek(weekInfo) {
        const values = weekInfo.split(',');
        const year = parseInt(values[0]);
        const month = parseInt(values[1]);
        const dayOfMonth = parseInt(values[2]);
        const rootDate = new MyDate(year, month, dayOfMonth);
        console.log(`weekInfo = ${weekInfo}`);
        console.log(rootDate.dayAndDateString());

        const week = rootDate.getWeek();
        for (let d = MyDate.SUN; d <= MyDate.SAT; d++) {
            const date = week[d];
            let day;
            if (date.isWeekend()) {
                day = new Day(date, 'Weekend', '', '');
            }
            else {
                const label = '';
                let classSequenceName = values[2 + d].trim();

                let eventSequenceName = date.dayOfWeekShortString();

                const indexOfSlash = classSequenceName.indexOf('/');
                if (indexOfSlash !== -1) {
                    eventSequenceName = classSequenceName.substring(indexOfSlash + 1).trim();
                    classSequenceName = classSequenceName.substring(0, indexOfSlash).trim();
                }

                // Holiday or Special Schedule: no events
                if (classSequenceName === 'S' || classSequenceName === 'X') {
                    eventSequenceName = 'None';
                }
                if (classSequenceName === undefined) {
                    console.log(`>>>>>>>>>>> Undefined classSequenceName for ${date.numericalDateString()}`);
                }

                console.log(`${date.numericalDateString()} ${classSequenceName} ${eventSequenceName}`);

                day = new Day(date, eventSequenceName, classSequenceName, label);
            }
            this.#days.set(date.hash, day);
        }
    }

    get selectedDate() {
        return this.#selectedDate;
    }

    get selectedWeek() {
        return this.#selectedDate.getWeek();
    }

    getDayFromDate(date) {
        let day = this.#days.get(date.hash);
        if (day === undefined || day === null) {
            day = new Day(date, 'X', 'None', 'NA');
        }
        return day;
    }

    setSelectedDate(date) {
        this.#selectedDate = date;
        this.notify();
    }

    updateClassInfo() {
        console.log('updateClassInfo');
        ClassLibrary.instance().saveClassInfo();
        this.notify();
    }

    setRingSchoolBellOption(ringSchoolBellOption) {
        this.#ringSchoolBellsOption = ringSchoolBellOption;
        this.#saveRingSchoolBellOption();
        this.notify();
    }

    #saveRingSchoolBellOption() {
        localStorage.setItem(Schedule.#RING_BELLS, JSON.stringify(this.#ringSchoolBellsOption));
    }

    #readRingSchoolBellOption() {
        const ringBellsString = localStorage.getItem(Schedule.#RING_BELLS);
        if (ringBellsString !== null && ringBellsString !== undefined) {
            this.#ringSchoolBellsOption = JSON.parse(ringBellsString);
        }
    }
}