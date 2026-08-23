//
// AppView
//
// import { View } from './view.js';
import { PeriodView } from './period-view.js';
import { DayView } from './day-view.js';
import { WeekView } from './week-view.js';
import { MonthView } from './month-view.js';
import { AlarmsView } from './alarms-view.js';
import { NamesView } from './names-view.js';

export class AppView {
    #views = [];

    constructor() {
        // Create and all all views
        this.addView('period-menu', new PeriodView());
        this.addView('day-menu', new DayView());
        this.addView('week-menu', new WeekView());
        this.addView('month-menu', new MonthView());
        this.addView('alarms-menu', new AlarmsView());
        this.addView('periods-menu', new NamesView());

        // Select the view that was selected the last time the program was run (or 0)
        this.setAllViewsActive(false);
        const selectedViewIndex = this.getSelectedViewIndex();
        this.setDisplayedView(this.#views[selectedViewIndex]);

        // Setup Menu
        let hamburger = document.getElementById('hamburger');
        hamburger.addEventListener('click', this.toggleMobileMenuDisplay);
    }

    // Change the displayed view to the one provided
    setDisplayedView(view) {

        // Remove existing children from the activeView container
        let activeView = document.getElementById('active-view');
        while (activeView.hasChildNodes() && activeView.firstChild !== null) {
            activeView.removeChild(activeView.firstChild);
        }

        // Add in the specified view and make it active, and display it.
        const selectedIndex = this.#views.findIndex((v) => {
            return v === view;
        });
        localStorage.setItem('selectedViewIndex', selectedIndex.toString());
        activeView.appendChild(view.htmlElement);
        view.setActive(true);
        view.update();

        // Collapse the hamburger menu if it is open
        let menuItems = document.getElementById('menu-items');
        menuItems.className = 'menu-items';
    }

    // Display all views
    update() {
        this.#views.forEach((view) => {
            if (view.active) {
                view.update();
            }
        });
    }

    // Set all views active (true/false)
    setAllViewsActive(active) {
        this.#views.forEach((view) => {
            view.setActive(active);
        });
    }

    // Add a view to the list
    addView(menuName, view) {
        // Add the view to the list and set its controller
        this.#views.push(view);

        // Get the corresponding menu
        let menu = document.getElementById(menuName);
        if (menu === null || menu === undefined) {
            console.log('*** Unknown menu id = ' + menuName);
        }

        // Add the menu action
        menu.addEventListener('click', () => {
            this.setAllViewsActive(false);
            this.setDisplayedView(view);
        });
    }

    // Toggle the mobile menu display
    toggleMobileMenuDisplay() {
        console.log('toggle');
        let menuItems = document.getElementById('menu-items');
        if (menuItems.className === 'menu-items') {
            menuItems.className = 'mobile-format';
        } else {
            menuItems.className = 'menu-items';
        }
    }

    getSelectedViewIndex() {
        let selectedIndex = 0;

        // Read from local storage
        const selectedViewIndexString = localStorage.getItem('selectedViewIndex');

        // None selected. Go ahead and store "0"
        if (selectedViewIndexString === null) {
            localStorage.setItem('selectedViewIndex', '0');
        }
        else {
            selectedIndex = Number(selectedViewIndexString);
        }

        // Just in case views were removed
        selectedIndex = Math.min(selectedIndex, this.#views.length - 1);

        console.log('constructor selectedIndex = ' + selectedIndex);
        return selectedIndex;
    }

}
