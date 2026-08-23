//
// ClassLibrary
//
import { Class } from './class.js';

export class ClassLibrary {
    static #instance;
    static #ALIASES = 'Aliases';
    static #HAS_ALIASES = 'HasAliases';
    static #ALARM_MINUTES = 'AlarmMinutes';
    #classes = new Map();

    constructor() {
        for (let classNumber = 1; classNumber <= 8; classNumber++) {
            const _class = new Class(`Class ${classNumber}`);
            this.#classes.set(classNumber, _class);
        }

        this.readClassInfo();
    }

    static instance() {
        if (this.#instance === undefined) {
            this.#instance = new ClassLibrary();
        }
        return this.#instance;
    }

    // Caution: assumes order. TODO:
    getOrCreateClass(classNumber) {
        let _class = this.#classes.get(classNumber);

        if (_class === undefined || _class === null) {
            _class = new Class(`Class ${classNumber}`);
            this.#classes.set(classNumber, _class);
            return _class;
        }
        else {
            return _class;
        }
    }

    getClasses() {
        const classes = [];
        for (const value of this.#classes.values()) {
            classes.push(value);
        }
        return classes;
    }

    readClassInfo() {
        const classes = this.getClasses();

        // Read aliases
        const aliasesString = localStorage.getItem(ClassLibrary.#ALIASES);
        if (aliasesString !== null && aliasesString !== undefined) {
            const aliases = JSON.parse(aliasesString);
            console.log('Names read');
            for (let i = 0; i < classes.length; i++) {
                classes[i].setAlias(aliases[i]);
            }
        }

        // Read hasAliases
        const hasAliasesString = localStorage.getItem(ClassLibrary.#HAS_ALIASES);
        if (hasAliasesString !== null && hasAliasesString !== undefined) {
            const hasAliases = JSON.parse(hasAliasesString);
            for (let i = 0; i < classes.length; i++) {
                classes[i].setHasAlias(hasAliases[i]);
            }
        }

        // Read alarmMinutes
        const alarmMinutesString = localStorage.getItem(ClassLibrary.#ALARM_MINUTES);
        if (alarmMinutesString !== null && alarmMinutesString !== undefined) {
            const alarmMinutes = JSON.parse(alarmMinutesString);
            for (let i = 0; i < classes.length; i++) {
                classes[i].setAlarmMinutes(alarmMinutes[i]);
            }
        }
    }

    saveClassInfo() {
        console.log('saveClassInfo');
        const classes = this.getClasses();

        const aliases = [];
        const hasAliases = [];
        const alarmMinutes = [];
        for (let i = 0; i < classes.length; i++) {
            aliases.push(classes[i].alias);
            hasAliases.push(classes[i].hasAlias);
            alarmMinutes.push(classes[i].alarmMinutes);
        }
        localStorage.setItem(ClassLibrary.#ALIASES, JSON.stringify(aliases));
        localStorage.setItem(ClassLibrary.#HAS_ALIASES, JSON.stringify(hasAliases));
        localStorage.setItem(ClassLibrary.#ALARM_MINUTES, JSON.stringify(alarmMinutes));
    }
}