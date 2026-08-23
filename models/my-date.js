//
// MyDate
//
export class MyDate {
    static JAN = 0;
    static FEB = 1;
    static MAR = 2;
    static APR = 3;
    static MAY = 4;
    static JUN = 5;
    static JUL = 6;
    static AUG = 7;
    static SEP = 8;
    static OCT = 9;
    static NOV = 10;
    static DEC = 11;

    static SUN = 0;
    static MON = 1;
    static TUE = 2;
    static WED = 3;
    static THU = 4;
    static FRI = 5;
    static SAT = 6;

    // String representations
    static #days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    static #months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    #dayOfWeek;
    #hash;
    #year;
    #month;
    #dayOfMonth;

    // Constructor
    constructor(year, month, dayOfMonth) {
        this.#year = year;
        this.#month = month;
        this.#dayOfMonth = dayOfMonth;
        const day = new Date(year, month, dayOfMonth);
        this.#dayOfWeek = day.getDay();
        this.#hash = 10000 * year + 100 * (month + 1) + dayOfMonth;
    }

    // Accessors
    get year() {
        return this.#year;
    }

    get month() {
        return this.#month;
    }

    get dayOfMonth() {
        return this.#dayOfMonth;
    }

    get dayOfWeek() {
        return this.#dayOfWeek;
    }

    get hash() {
        return this.#hash;
    }

    toString() {
        return `${this.#year}, ${this.#month}, ${this.#dayOfMonth}`;
    }

    // Information about the date
    equals(date) {
        return this.hash === date.hash;
    }

    isWeekend() {
        return this.#dayOfWeek === MyDate.SAT || this.#dayOfWeek === MyDate.SUN;
    }

    #toDate() {
        return new Date(this.#year, this.#month, this.#dayOfMonth);
    }

    // Day methods
    isToday() {
        return this.equals(MyDate.today());
    }

    addDays(inc) {
        let newDate = this.#toDate();
        newDate.setDate(newDate.getDate() + inc);
        return new MyDate(newDate.getFullYear(), newDate.getMonth(), newDate.getDate());
    }

    nextWeekDayDate() {
        const inc = (this.#dayOfWeek === MyDate.FRI) ? 3 : 1;
        return this.addDays(inc);
    }

    prevWeekDayDate() {
        const inc = (this.#dayOfWeek === MyDate.MON) ? 3 : 1;
        return this.addDays(-inc);
    }

    nextMonthDate() {
        const date = new Date(this.year, this.month + 1);
        return MyDate.fromDate(date);
    }

    previousMonthDate() {
        const date = new Date(this.year, this.month - 1);
        return MyDate.fromDate(date);
    }

    inDayRange(d0, d1) {
        return d0.hash <= this.hash && this.hash <= d1.hash;
    }

    // String methods
    dayAndDateString() {
        const dayOfWeekString = MyDate.#days[this.#dayOfWeek];
        const monthString = MyDate.#months[this.#month];
        return `${dayOfWeekString}, ${monthString} ${this.#dayOfMonth}  ${this.#year}`;
    }

    dayOfWeekShortString() {
        return MyDate.#days[this.#dayOfWeek];
    }

    // Date in form 8/20/22
    numericalDateString() {
        const shortYearString = (`${this.#year}`).substring(2);
        return `${this.#month + 1}/${this.#dayOfMonth}/${shortYearString}`;
    }

    // Date in format 8/20
    numericalMonthAndDateString() {
        return `${this.#month + 1}/${this.#dayOfMonth}`;
    }

    // Date in format 8/20
    monthAndYearString() {
        return `${MyDate.#months[this.#month]} ${this.year}`;
    }

    // Week methods
    getWeek() {
        const sunday = this.addDays(-this.#dayOfWeek); // Sun

        // Create list of all dates for this week
        const datesOfWeek = [];
        for (let d = MyDate.SUN; d <= MyDate.SAT; d++) {
            datesOfWeek.push(sunday.addDays(d));
        }

        return datesOfWeek;
    }

    getDaysInMonth() {
        // Get next month, zeroth day (its the same as the last day of this month)
        const date = new Date(this.year, this.month + 1, 0);
        console.log('end of month date = ' + date.toDateString());
        console.log('month = ' + this.month);
        return date.getDate();
    }

    // Static methods
    static fromDate(date) {
        return new MyDate(date.getFullYear(), date.getMonth(), date.getDate());
    }

    static today() {
        return this.fromDate(new Date());
    }

}