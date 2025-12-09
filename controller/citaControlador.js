import citaModelo from "../model/cita.js";
import citaVista from "../view/citaVista.js";
import urgencia from "../model/citaUrgente.js";

class citaControlador {
    constructor() {
        this.modelo = new citaModelo();
        this.vista = new citaVista();
    }

    crearCita(paciente, date, urgente = false) {
        let cita = {paciente, date};
        if (urgente) {
            cita = urgencia(cita);
        }
        this.modelo.añadirCita(cita);
    }
    mostrarCita() {
        const list = this.modelo.getAll();
        this.vista.render(list);
    }
}

export default citaControlador;