//
// Subject
//
export class Subject {
    #observers = [];

    // Add Observer
    addObserver(observer) {
        this.#observers.push(observer);
    }

    // Force re-display of all subscribed views
    notify() {
        this.#observers.forEach((observer) => {
            observer.update();
        });
    }
}