//
// Time
//
export class Time {
    #hash;
    #hours;
    #minutes;
    #seconds;

    // Constructor creates time from military time hours, minutes
    constructor(hours, minutes, seconds = 0) {
        this.#hours = hours;
        this.#minutes = minutes;
        this.#seconds = seconds;
        this.#hash = 10000 * this.#hours + 100 * this.#minutes + this.#seconds;
    }

    // Create a Time object with current time
    static now() {
        return this.fromDate(new Date());
    }

    // Create a time object from a Date object
    static fromDate(date) {
        return new Time(date.getHours(), date.getMinutes(), date.getSeconds());
    }

    // Create a time object from string with format: "hh:mm" or "h:mm"
    // Must be military time
    static from(timeString) {
        const colonIndex = timeString.indexOf(':');
        const hours = parseInt(timeString.substring(0, colonIndex), 10);
        const minutes = parseInt(timeString.substring(colonIndex + 1), 10);
        return new Time(hours, minutes);
    }

    // return number of hours, 0-23
    get hours() {
        return this.#hours;
    }

    // return number of minutes, 0-59
    get minutes() {
        return this.#minutes;
    }

    // return number of seconds
    get seconds() {
        return this.#seconds;
    }

    // return the hash
    get hash() {
        return this.#hash;
    }

    // True if it is in range
    inRange(t0, t1) {
        return this.hash >= t0.hash && this.hash <= t1.hash;
    }

    // Useful for computing relative times
    secondsFromMidnight() {
        return this.#seconds + 60 * this.#minutes + 3600 * this.#hours;
    }

    // Assume same day...
    secondsUntil(t) {
        return t.secondsFromMidnight() - this.secondsFromMidnight();
    }

    // Get a string representation (suffix true means add AM or PM)
    toString(suffix = false) {

        // Get hours representation
        let hours = this.#hours % 12;
        hours = (hours === 0 ? 12 : hours);
        const hoursString = `${hours}`;

        // Get minutes representation
        let minutesString = `${this.#minutes}`;
        minutesString = minutesString.padStart(2, '0');

        // Combine
        let timeString = `${hoursString}:${minutesString}`;
        timeString = timeString.padStart(5, ' '); // make all times 5 characters

        // Add AM/PM
        if (suffix) {
            const suffixString = (this.#hours < 12 ? 'AM' : 'PM');
            timeString += ' ' + suffixString;
        }
        return timeString;
    }

    static secondsToMinutesString(seconds) {
        const minutes = Math.floor(seconds / 60);
        const secondsRemaining = seconds % 60;
        let secondsString = `${secondsRemaining}`;
        secondsString = secondsString.padStart(2, '0');
        return `${minutes}:${secondsString}`;
    }
}