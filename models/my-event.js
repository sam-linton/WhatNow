//
// MyEvent - activity period
//
export class MyEvent {
    _isClass;
    _class = null;
    _name;
    _start;
    _end;

    constructor(name, start, end) {
        this._name = name;
        this._start = start;
        this._end = end;
        this._isClass = (this._name === 'Class');
    }

    get name() {
        return this._class !== null ? this._class.displayName : this._name; // TODO: change to display name
    }

    get start() {
        return this._start;
    }

    get end() {
        return this._end;
    }

    get isClass() {
        return this._isClass;
    }

    get class() {
        return this._class;
    }

    get isPassing() {
        return this._name === 'Passing';
    }

    setName(name) {
        this._name = name;
    }

    setClass(c) {
        this._class = c;
    }

    clone() {
        return new MyEvent(this._name, this._start, this._end);
    }
}