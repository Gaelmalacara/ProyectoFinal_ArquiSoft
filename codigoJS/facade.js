import controllerAppointment from "./controller.js";

export default class facadeAppointment {
  constructor(view) {
    this.controller = new facadeAppointment(view);
  }

    add(patient, date, urgent = false) {
        const id = this.generateId();
        let appointment= {id, patient, date, isUrgent: false};
        if (urgent) appointment = {...appointment, ...{ isUrgent: true, priority: "Alta" }};
        this.controller.createAppointment(appointment);
    }

    edit(id, patient, date, urgent = false) {
        const updated = { patient, date };
        if (urgent) updated.isUrgent = true;
            else updated.isUrgent = false;
        this.controller.updateAppointment(id, updated);
    }

    delete(id) {
        this.controller.deleteAppointment(id);
    }

    clearAll() {
        this.controller.clearAll();
    }

    filterAndSort(opts) {
        this.controller.filterAndSort(opts);
    }

    generateId() {
        //Id simple único
        return 'id_' + Date.now() + '_' + Math.floor(Math.random()*1000);
    }
}