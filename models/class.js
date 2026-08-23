//
// Class
//
export class Class {
    static NO_ALARM = 0;
    static NO_CLASS = 'No Class';
    #alias;
    #hasAlias = false;
    #alarmMinutes;
    #name;

    constructor(name) {
        this.#name = name;
        this.#alias = this.#name;
        this.#alarmMinutes = Class.NO_ALARM;
    }

    get name() {
        return this.#name;
    }

    get displayName() {
        return this.#hasAlias ? this.#alias : this.#name;
    }

    get alarmMinutes() {
        return this.#alarmMinutes;
    }

    get alias() {
        return this.#alias;
    }

    get hasAlias() {
        return this.#hasAlias;
    }

    setAlias(alias) {
        this.#alias = alias;
        this.#hasAlias = true;
    }

    setHasAlias(aliasValue) {
        this.#hasAlias = aliasValue;
    }

    setAlarmMinutes(alarmMinutes) {
        this.#alarmMinutes = alarmMinutes;
    }
}