// Modelo Singleton
class citaModelo {
    constructor() {
        if (citaModelo.instance) return citaModelo.instance;
        this.cita = [];
        citaModelo.instance = this;
    }

    añadirCita(cita) {
        this.cita.push(cita);
    }

    getAll() {
        return this.cita;
    }
}

export default citaModelo;