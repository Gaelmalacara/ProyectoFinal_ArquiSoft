const storage_key = "citas_medicas_v2"

export default class modelAppointment {
    constructor() {
        if (modelAppointment.instance) return modelAppointment.instance;
        this.appointments = this.loadFromStorage();
        this.subscribers = [];
        modelAppointment.instance = this; 
    }
    
    loadFromStorage() {
        const raw = localStorage.getItem(storage_key);
        return raw ? JSON.parse(raw) : [];
    }

    saveToStorage() {
        localStorage.setItem(storage_key, JSON.stringify(this.appointments));
    }

    notify() {
        this.subscribers.forEach(fn => fn(this.getAll()));
    }

    subscribe(fn) {
        this.subscribers.push(fn);
    }

    unsubscribe(fn) {
        this.subscribers = this.subscribers.filter(f => f != fn);
    }

    addAppointment(appointment) {
        this.appointments.push(appointment);
        this.saveToStorage();
        this.notify();
    }

    updateAppointment(id, updated) {
        const idx = this.appointments.findIndex(a => a.id === id);
        if (idx === -1) 
            throw new Error("Cita no encontrada");
        this.appointments[idx] = {...this.appointments[idx], ...updated};
        this.saveToStorage();
        this.notify();
    }

    deleteAppointment(id) {
        this.appointments = this.appointments.filter(a => a.id !== id);
        this.saveToStorage();
        this.notify();
    }

    clearAll() {
        this.appointments = [];
        this.saveToStorage();
        this.notify();
    }

    getAll() {
        return [...this.appointments];
    }

    getById(id) {
        return this.appointments.find(a => a.id === id) || null;
    }
}