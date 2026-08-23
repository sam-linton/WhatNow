//
// View
//
import { Observer } from './observer.js';

export class View extends Observer {
    _active = false;
    _htmlElementId = '';
    _htmlElement;

    constructor() {
        super();
    }

    // Draw the view on demand
    update() {}

    // Override only if updates are required on the tick of a clock
    updateOnTick() {}

    // Set whether the view should be updated and rendered
    setActive(active) {
        this._active = active;
        if (this._htmlElement === undefined || this._htmlElement === null) return;
        this._htmlElement.style.display = this._active ? 'block' : 'none';
    }

    // Get active status
    get active() {
        return this._active;
    }

    // Get the HTML element based on its id
    setHtmlElement(id) {
        this._htmlElementId = id;
        this._htmlElement = document.getElementById(this._htmlElementId);
        if (this._htmlElement === null) {
            console.log('Missing HTML Element with id = ' + id);
        }
    }

    // Return top level html element
    get htmlElement() {
        return this._htmlElement;
    }
}