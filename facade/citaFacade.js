import citaControlador from "../controller/citaControlador.js";

class citaFacade {
    constructor() {
        this.controlador = new citaControlador();
    }

    add(paciente, date, urgente = false) {
        this.controlador.crearCita(paciente, date, urgente);
    }

    list() {
        this.controlador.mostrarCita();
    }
}
export default citaFacade;