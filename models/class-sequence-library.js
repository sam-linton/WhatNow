//
// ClassSequenceLibrary
//
import { ClassLibrary } from './class-library.js';

export class ClassSequenceLibrary {
    static #instance;
    #eventsMap = new Map();

    constructor() {
        this.#add('M', [1, 2, 3, 4, 5]);
        this.#add('T', [7, 8, 6, 3, 4]);
        this.#add('W', [1, 2, 5, 6, 7]);
        this.#add('R', [8, 3, 4, 5]);
        this.#add('F', [1, 2, 6, 7, 8]);
        this.#add('4A', [1, 2, 3, 4]);
        this.#add('4B', [7, 8, 5, 6]);
        this.#add('A', [1, 2, 3, 4, 5]);
        this.#add('B', [7, 8, 6, 3, 4]);
        this.#add('C', [1, 2, 5, 6, 7]);
        this.#add('D', [8, 2, 3, 4, 5]);
        this.#add('E', [1, 7, 6, 8, 3]);
        this.#add('FO', [1, 2, 4, 5, 6]);
        this.#add('G', [7, 8, 3, 4, 5]);
        this.#add('H', [1, 2, 6, 7, 8]);
        this.#add('A-3+6', [1, 2, 4, 5, 6]);
        this.#add('E-3', [1, 7, 6, 8]);
        this.#add('B-6', [7, 8, 3, 4]);
        this.#add('1-4', [1, 2, 3, 4]);
        this.#add('5-8', [5, 6, 7, 8]);
        this.#add('1-2-5-6', [1, 2, 5, 6]);
        this.#add('1-2', [1, 2]);
        this.#add('3-4', [3, 4]);
        this.#add('5-6', [5, 6]);
        this.#add('7-8', [7, 8]);
        this.#add('8-6', [8, 7, 6]);
        this.#add('6-8', [6, 7, 8]);
        this.#add('2-1', [2, 1]);
        this.#add('5-3', [5, 4, 3]);
        this.#add('H+3', [1, 2, 6, 7, 8, 3]);
        this.#add('H+5', [1, 2, 6, 7, 8, 5]);
        this.#add('C+8', [1, 2, 5, 6, 7, 8]);
        this.#add('G+6', [7, 8, 3, 4, 5, 6]);
        this.#add('1-8', [1, 2, 3, 4, 5, 6, 7, 8]);
        this.#add('ERB1', [1, 2, 3]);
        this.#add('ERB2', [4, 5]);
        this.#add('ERB3', [6, 7, 8]);
        this.#add('X', []); // No School
        this.#add('S', []); // Special School Day
    }

    static instance() {
        if (this.#instance === undefined) {
            this.#instance = new ClassSequenceLibrary();
        }
        return this.#instance;
    }

    get(name) {
        const classes = this.#eventsMap.get(name);
        return classes === undefined ? [] : classes;
    }

    #add(name, classNumbers) {
        const classes = [];
        classNumbers.forEach((classNumber) => {
            classes.push(ClassLibrary.instance().getOrCreateClass(classNumber));
        });
        this.#eventsMap.set(name, classes);
    }
}