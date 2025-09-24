class Observable {
    private observers: Array<(data: unknown) => void> = [];
    constructor() {
        this.observers = [];
    }
    subscribe(observer: (data: unknown) => void): void {
        this.observers.push(observer);
    }
    unsubscribe(observer: (data: unknown) => void): void {
        this.observers = this.observers.filter(obs => obs !== observer);
    }
    notify(data: unknown): void {
        this.observers.forEach(observer => observer(data));
    }
}

export default new Observable();