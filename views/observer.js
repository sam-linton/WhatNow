//
// Observer
//
export class Observer {
    // Subclasses must override this method
    update() {
        throw new Error('update() must be implemented by subclass');
    }
}