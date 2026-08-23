//
// TimerFace
//
import { Time } from '../models/time.js';
import { MyDate } from '../models/my-date.js';
import { Class } from '../models/class.js';
import { Schedule } from '../models/schedule.js';

export class TimerFace {
    #timerId = 'timer';
    #alarmSound = new Audio();
    #schoolBellSound = new Audio();
    #alarmHasRung = false;
    #schoolBellHasRung = false;
    #canvas;
    #context;
    #gray = '#303030';
    #backgroundColor = '#F0F0F0';

    constructor() {
        // Load sounds
        this.#alarmSound.src = '../assets/sounds/alarm.mp3';
        this.#schoolBellSound.src = '../assets/sounds/school-bell.mp3';
        this.#alarmSound.load();
        this.#schoolBellSound.load();

        // Get the canvas element and context
        this.#canvas = document.getElementById(this.#timerId);
        this.#context = this.#canvas.getContext('2d');

        // When window resizes
        window.addEventListener('resize', () => {
            const schedule = Schedule.instance();
            const now = Time.now();
            const date = MyDate.today();
            const day = schedule.getDayFromDate(date);
            this.update(now, day);
        });
    }

    // Draw everything
    update(currentTime, day) {

        // Get html dimensions of the canvas
        const clientWidth = this.#canvas.clientWidth;
        const clientHeight = this.#canvas.clientHeight;

        // Use these dimensions for the canvas coords
        this.#canvas.width = clientWidth;
        this.#canvas.height = clientHeight;

        // Convenience variables
        const width = this.#canvas.width;
        const height = this.#canvas.height;

        // Useful coordinates
        const radius = 0.75 * Math.min(width, height) / 2;
        const xc = width / 2;
        const yc = 1.3 * radius; // Keep the face near the top of the canvas

        // Compute important parameters
        let secondsRemaining = 0;
        let alarmSecondsBeforeEnd = Class.NO_ALARM;
        let periodColor = '#FF0000';
        if (day !== null) {
            const event = day.getEventAtTime(currentTime);
            if (event !== null) {
                const endTime = day.endTimeFor(event);
                if (endTime !== null) {
                    secondsRemaining = currentTime.secondsUntil(endTime);
                    periodColor = (event.isPassing ? '#0000FF' : '#FF0000');

                    if (event.class !== null) {
                        console.log('class alarmMinutes = ' + event.class.alarmMinutes);
                        alarmSecondsBeforeEnd = event.class.alarmMinutes * 60;
                    }

                }
            }
        }
        console.log('alarmSecondsBeforeEnd = ' + alarmSecondsBeforeEnd);

        // Draw the clock
        this.drawArcs(xc, yc, radius, periodColor, secondsRemaining, alarmSecondsBeforeEnd);
        this.#drawFace(xc, yc, radius);
        this.#drawTicMarks(xc, yc, radius, 12, 40, 2);
        this.#drawTicMarks(xc, yc, radius, 60, 15, 1);
        this.#drawTimeLeftText(xc, yc, radius, secondsRemaining, alarmSecondsBeforeEnd);
        this.#drawLabels(xc, yc, radius);

        // Sound alarm if needed
        this.#handleAlarm(secondsRemaining, alarmSecondsBeforeEnd);

        // Sound school bell if needed
        this.#handleSchoolBell(secondsRemaining);
    }

    // Sound alarm when needed
    #handleAlarm(secondsRemaining, alarmSecondsBeforeEnd) {

        // No action if alarm is not set
        if (alarmSecondsBeforeEnd === Class.NO_ALARM) {
            return;
        }

        // If the alarm has not yet rung, but it should...
        if (!this.#alarmHasRung && secondsRemaining <= alarmSecondsBeforeEnd) {
            this.#alarmSound.play();
            this.#alarmHasRung = true;
        }

        // Reset alarmHasRung when secondsRemaining > alarmSeconds
        if (this.#alarmHasRung && secondsRemaining > alarmSecondsBeforeEnd) {
            this.#alarmHasRung = false;
        }
    }

    // Play school bell needed
    #handleSchoolBell(secondsRemaining) {

        // No action if option not set
        // TODO
        // if (!AlarmsModel.getRingSchoolBellsOption()) {
        //     return;
        // }

        // If the alarm has not yet rung, but it should...
        if (!this.#schoolBellHasRung && secondsRemaining <= 0) {
            this.#schoolBellSound.play();
            this.#schoolBellHasRung = true;
        }

        // Reset alarmHasRung when secondsRemaining > alarmSeconds
        if (this.#schoolBellHasRung && secondsRemaining > 0) {
            this.#schoolBellHasRung = false;
        }
    }

    // Draw face
    #drawFace(xc, yc, radius) {
        // Draw face boundary
        if (this.#context === null) return;

        this.#context.fillStyle = this.#gray;
        this.#context.lineWidth = 2;
        this.#context.beginPath();
        this.#context.arc(xc, yc, radius, 0, 2 * Math.PI);
        this.#context.stroke();
    }

    // Draw arcs to represent remaining time
    // NOTE: kept public (not #) since this was `protected` in the TS
    // version, signaling it's meant to be overridable by a subclass.
    drawArcs(xc, yc, radius, arcColor, secondsRemaining, alarmSecondsBeforeEnd) {

        // Draw red arc for time remaining in period, less alarm time
        this.#drawArc(xc, yc, radius, secondsRemaining, arcColor);

        // Draw alarm arc if it exists
        if (alarmSecondsBeforeEnd > 0 && secondsRemaining > alarmSecondsBeforeEnd) {
            this.#drawArc(xc, yc, radius, alarmSecondsBeforeEnd, '#FFFF00');
        }
    }

    // Draw time remaining pie slice
    #drawArc(xc, yc, radius, seconds, fillStyle) {
        if (this.#context === null) return;

        const sweepAngle = 2.0 * Math.PI * seconds / 3600.0;
        const startAngle = 1.5 * Math.PI - sweepAngle;
        const endAngle = 1.5 * Math.PI;

        this.#context.globalAlpha = 0.8;
        this.#context.beginPath();
        this.#context.fillStyle = fillStyle;
        this.#context.moveTo(xc, yc);
        this.#context.arc(xc, yc, radius, startAngle, endAngle);
        this.#context.lineTo(xc, yc);
        this.#context.fill();
        this.#context.globalAlpha = 1.0;
    }

    // Draw tic marks around face
    #drawTicMarks(xc, yc, radius, numTics, ticSize, lineWidth) {
        if (this.#context === null) return;

        const dtheta = 2.0 * Math.PI / numTics;
        this.#context.strokeStyle = this.#gray;
        this.#context.lineWidth = lineWidth;
        const r0 = radius - ticSize;
        const r1 = radius;
        for (let i = 0; i < numTics; i++) {
            const theta = i * dtheta - 0.5 * Math.PI;
            const x0 = xc + r0 * Math.cos(theta);
            const y0 = yc + r0 * Math.sin(theta);
            const x1 = xc + r1 * Math.cos(theta);
            const y1 = yc + r1 * Math.sin(theta);

            this.#context.beginPath();
            this.#context.moveTo(x0, y0);
            this.#context.lineTo(x1, y1);
            this.#context.stroke();
        }
    }

    // Draw labels
    #drawLabels(xc, yc, radius) {
        if (this.#context === null) return;

        const numTics = 12;
        const dtheta = 2.0 * Math.PI / numTics;
        this.#context.strokeStyle = this.#gray;
        const r = radius + 25.0;
        for (let i = 0; i < numTics; i++) {
            const theta = 1.5 * Math.PI - i * dtheta;
            const x = xc + r * Math.cos(theta);
            const y = yc + r * Math.sin(theta);

            this.#context.font = '25px Arial'; // Adjust for smaller
            this.#context.textBaseline = 'middle';
            this.#context.textAlign = 'center';
            this.#context.fillStyle = this.#gray;
            this.#context.fillText((5 * i).toString(), x, y);
        }
    }

    // Write remaining time
    #drawTimeLeftText(xc, yc, radius, secondsRemaining, alarmSecondsBeforeEnd) {
        if (this.#context === null) return;

        // Compute seconds to display
        let seconds = secondsRemaining;
        if (alarmSecondsBeforeEnd > 0 && secondsRemaining > alarmSecondsBeforeEnd) {
            seconds -= alarmSecondsBeforeEnd;
        }

        // Create string from the number of seconds remaining
        const timeLeftString = Time.secondsToMinutesString(seconds);

        // Draw center circle to cover pie-slices
        this.#context.fillStyle = this.#backgroundColor;
        this.#context.beginPath();
        this.#context.arc(xc, yc, radius / 3, 0, 2 * Math.PI);
        this.#context.fill();

        // Write the remaining time in the center
        this.#context.font = '30px Arial';
        this.#context.textBaseline = 'middle';
        this.#context.textAlign = 'center';
        this.#context.fillStyle = this.#gray;
        this.#context.fillText(timeLeftString, xc, yc);
    }
}