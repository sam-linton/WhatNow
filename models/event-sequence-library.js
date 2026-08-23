//
// EventSequenceLibrary
//
// TODO: New Event Sequence: similar but tweak breaks, asm
//
// npm run build
// sav
// git push heroku master
import { MyEvent } from './my-event.js';
import { Time } from './time.js';

export class EventSequenceLibrary {
    static #instance;
    #eventsMap = new Map();

    constructor() {
        this.#add('BAD8',
            ['Passing', 'Office Hours', 'Passing', 'Show', 'Break',
                'Passing', 'Class', 'Passing', 'Class',
                'Passing', 'Class', 'Passing', 'Class', 'Lunch 1', 'Lunch 2',
                'Passing', 'Class', 'Passing', 'Class',
                'Passing', 'Class', 'Passing', 'Class', 'Office Hours'],
            ['7:15', '8:15', '8:50', '9:00', '10:00', '10:15', '10:20', '10:45',
                '10:50', '11:15', '11:20', '11:45', '11:50', '12:15', '12:40', '13:05',
                '13:10', '13:35', '13:40', '14:05', '14:10', '14:35', '14:40', '15:05',
                '15:25']
        );
        this.#add('Mon',
            ['Passing', 'Class', 'Passing', 'Class', 'Passing', 'Meeting',
                'Break', 'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class', 'Office Hours'],
            [' 7:15', ' 8:15', ' 9:20', ' 9:25', '10:30', '10:35',
                '10:50', '11:05', '11:10', '12:15', '12:40', '13:05', '13:10',
                '14:15', '14:20', '15:25', '15:40']
        );
        this.#add('Tue',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing', 'Advisory',
                'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class', 'Office Hours'],
            [' 7:15', ' 8:15', ' 9:20', ' 9:25', '10:30', '10:40', '10:45',
                '11:05', '11:10', '12:15',
                '12:40', '13:05', '13:10', '14:15', '14:20', '15:25',
                '15:40']
        );
        this.#add('Wed',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing',
                'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:20', ' 9:25', '10:30',
                '10:45', '10:50', '11:55', '12:30', '13:05', '13:10',
                '14:15', '14:20', '15:25']
        );
        this.#add('WedShortLunch',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing',
                'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:20', ' 9:25', '10:30',
                '10:45', '10:50', '11:55', '12:20', '12:45', '12:50', '13:55',
                '14:00', '15:05'
            ]
        );
        this.#add('Thu',
            ['Passing', 'Class', 'Passing', 'Assembly', 'Break', 'Passing',
                'Office Hours',
                'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:20', ' 9:25', '10:20', '10:30',
                '10:35', '11:05', '11:10', '12:15', '12:40', '13:05', '13:10',
                '14:15', '14:20', '15:25']
        );
        this.#add('Fri',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing', 'Advisory',
                'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:20', ' 9:25', '10:30',
                '10:40', '10:45', '11:05', '11:10', '12:15', '12:40',
                '13:05', '13:10', '14:15', '14:20', '15:25']
        );
        this.#add('M4',
            ['Passing', 'Class', 'Passing', 'Meeting', 'Break', 'Passing', 'Class',
                'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class', 'Office Hours'],
            [' 7:15', ' 8:15', ' 9:35', ' 9:40', '9:55', '10:10', '10:15',
                '11:35', '12:00', '12:30', '12:35', '13:55', '14:05', '15:25',
                '15:40']
        );
        this.#add('T4',
            ['Passing', 'Class', 'Break', 'Passing', 'Advisory',
                'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class', 'Office Hours'],
            [' 7:15', ' 8:15', ' 9:35', ' 9:45', '9:50', '10:10', '10:15',
                '11:35', '12:00', '12:30', '12:35', '13:55', '14:05', '15:25',
                '15:40']
        );
        this.#add('W4',
            ['Passing', 'Class', 'Break', 'Passing',
                'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:35', ' 9:50', ' 9:55', '11:15',
                '11:50', '12:30', '12:35', '13:55', '14:05', '15:25']
        );
        this.#add('R4',
            ['Passing', 'Class', 'Break', 'Passing', 'Office Hours',
                'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:35', ' 9:45', ' 9:50', '10:10',
                '10:15', '11:35', '12:00', '12:30', '12:35', '13:55',
                '14:05', '15:25']
        );
        this.#add('F4',
            ['Passing', 'Class', 'Break', 'Passing', 'Advisory',
                'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:35', ' 9:45', ' 9:50', '10:10', '10:15',
                '11:35', '12:00', '12:30', '12:35',
                '13:55', '14:05', '15:25']
        );
        this.#add('Asm',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing',
                'Advisory', 'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:20', '10:30', '10:40', '10:45',
                '11:05', '11:10', '11:10', '12:15', '12:40',
                '13:05', '13:10', '14:15', '14:20', '15:25']
        );
        this.#add('LongAsm',
            ['Passing', 'Class', 'Passing', 'Class', 'Passing', 'Assembly',
                'Passing', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class', 'Advisory'],
            [' 7:15', ' 8:15', ' 9:15', ' 9:20', '10:20', '10:25',
                '11:55', '12:00', '12:30', '13:00', '13:05',
                '14:05', '14:10', '15:10', '15:25']
        );
        this.#add('Show',
            ['Passing', 'Office Hours', 'Passing', 'Show', 'Break', 'Passing', 'Class',
                'Passing', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class', 'Office Hours'],
            [' 7:15', ' 8:15', '8:50', ' 9:00', '10:00', '10:15', '10:20', '11:25',
                '11:30', '12:00', '12:30', '12:35', '13:40',
                '13:45', '14:50', '15:25']
        );
        this.#add('AftShow',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing', 'Class',
                'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Show/Adv'],
            [' 7:15', ' 8:15', ' 9:10', '9:15', '10:10', '10:25', '10:30', '11:25',
                '11:50', '12:15', '12:20', '13:15', '13:20', '15:25']
        );
        this.#add('Jamz1',
            ['Passing', 'Office Hours', 'Dance Jamz', 'Break', 'Passing', 'Class', 'Passing', 'Class',
                'Lunch 1', 'Lunch 2', 'Passing', 'Class', 'Passing', 'Class'],
            [
                '7:15', '8:15', '8:45', '9:45', '10:00', '10:05', '11:10', '11:15', '12:05', '12:35',
                '13:05', '13:10', '14:00', '14:05', '14:55'
            ]
        );
        this.#add('Jamz2',
            ['Passing', 'Office Hours', 'Dance Jamz', 'Break', 'Passing', 'Class', 'Passing', 'Class',
                'Lunch 1', 'Lunch 2', 'Passing', 'Class', 'Passing', 'Class', 'Passing', 'Class'],
            [
                '7:15', '8:15', '8:45', '9:45', '9:55', '10:00', '10:50', '10:55', '11:45', '12:10',
                '12:35', '12:40', '13:30', '13:35', '14:25', '14:35', '15:25'
            ]
        );
        this.#add('Bus',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing',
                'Class', '6 Lunch, 8 Bus', '8 Lunch, 7 Bus', ' 7 Lunch, 6 Bus', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:20', ' 9:25', '10:30',
                '10:45', '10:50', '11:55', '12:15', '12:35', '13:05', '13:10',
                '14:15', '14:20', '15:25']
        );
        this.#add('Exams',
            ['Passing', 'Class', 'Break', 'Class', 'Lunch', 'Office Hours'],
            [' 7:30', ' 8:30', '10:00', '10:30', '12:00', '13:00', '14:00']
        );
        this.#add('ExamsTW',
            ['Passing', 'Class', 'Break', 'Passing', 'Class', 'Lunch1', 'Lunch 2', 'Class', 'Office Hours'],
            [' 7:30', ' 8:30', '10:00', '10:25', '10:30', '12:00', '12:25', '13:00', '14:30', '15:00']
        );
        this.#add('ExamsR',
            ['Passing', 'Class', 'Break', 'Passing', 'Class'],
            [' 7:20', ' 8:20', '9:50', '10:05', '10:10', '11:40']
        );
        this.#add('Super8',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing', 'Class', 'Passing', 'Class',
                'Lunch 1', 'Lunch 2', 'Passing', 'Class', 'Passing',
                'Class', 'Break', 'Passing', 'Class', 'Passing', 'Class', 'Office Hours'],
            [' 7:15', '8:15', ' 8:55', '9:00', ' 9:40', ' 9:50', ' 9:55', '10:35',
                '10:40', '11:20', '11:45', '12:10',
                '12:15', '12:55', '13:00', '13:40', '13:50', '13:55', '14:35', '14:40', '15:20', '15:35']
        );
        this.#add('ERB1',
            ['Passing', 'Attendance', 'Verbal', 'Vocab', 'Reading', 'Break', 'Passing', 'Class', 'L1', 'L2',
                'Passing', 'Class', 'Passing', 'Class', 'Office Hours'],
            [' 7:30', ' 8:15', '8:40', '9:15', '9:35', '10:15', '10:30', '10:35', '11:50',
                '12:15', '12:40', '12:45', '14:00', '14:10', '15:25', '15:40']
        );
        this.#add('ERB2',
            ['Passing', 'Attendance', 'Writing Mech', 'Writing Skills', 'Break', 'Passing', 'Quant Reasoning',
                'Passing', 'Class', 'L1', 'L2', 'Passing', 'Class', 'Assembly', 'Office Hours'],
            [' 7:30', ' 8:15', '8:25', '8:55', '9:40', '9:55', '10:00', '10:45', '10:55',
                '12:10', '12:45', '13:20', '13:25', '14:40', '15:05', '15:25']
        );
        this.#add('ERB3',
            ['Passing', 'Attendance', 'Math 1', 'Math 2', 'Answer Sheets', 'Break', 'Passing', 'Class',
                'L1', 'L2', 'Passing', 'Class', 'Passing', 'Class'],
            [' 7:30', ' 8:15', '8:25', '9:15', '10:00', '10:15', '10:30', '10:35',
                '11:50', '12:15', '12:40', '12:45', '14:00', '14:10', '15:25']
        );
        this.#add('LateAssembly',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Assembly', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:20', '9:25', '10:30', '10:45', '10:50',
                '11:55', '12:20', '12:45', '12:50',
                '14:05', '14:10', '15:15']);
        this.#add('ThuNoAssembly',
            ['Passing', 'Class', 'Passing', 'Class', 'Break', 'Passing',
                'Office Hours',
                'Passing', 'Class', 'Lunch 1', 'Lunch 2', 'Passing',
                'Class', 'Passing', 'Class'],
            [' 7:15', ' 8:15', ' 9:20', ' 9:25', '10:30',
                '10:40', '10:45', '11:05', '11:10', '12:15', '12:40', '13:05', '13:10',
                '14:15', '14:20', '15:25']
        );
        this.#addMultiple('Weekend', 'Free', [' 8:00', ' 9:00', '10:00', '11:00', '12:00',
            '13:00', '14:00', '15:00', '16:00', '17:00',
            '18:00', '19:00', '20:00', '21:00', '22:00']);

        this.#eventsMap.set('None', []);

    }

    static instance() {
        if (this.#instance === undefined) {
            this.#instance = new EventSequenceLibrary();
        }
        return this.#instance;
    }

    get(name) {
        const events = this.#eventsMap.get(name);
        return events === undefined ? [] : events;
    }

    get keys() {
        return [...this.#eventsMap.keys()];
    }

    #add(name, eventNames, times) {
        const events = [];
        const numEvents = Math.min(eventNames.length, times.length - 1);
        for (let i = 0; i < numEvents; i++) {
            events.push(new MyEvent(eventNames[i], Time.from(times[i]), Time.from(times[i + 1])));
        }
        this.#eventsMap.set(name, events);
    }

    #addMultiple(name, eventName, times) {
        const num = times.length - 1;
        const events = [];
        for (let i = 0; i < num; i++) {
            events.push(new MyEvent(eventName, Time.from(times[i]), Time.from(times[i + 1])));
        }
        this.#eventsMap.set(name, events);
    }
}