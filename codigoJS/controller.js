import modelAppointment from "./model.js";
import decoratorUrgent from "./decorator.js";

export default class controllerAppointment {
    constructor(view) {
        this.model = new modelAppointment();
        this.view = view;

        //Suscribir vista a cambios del modelo
        this.model.subscribe((list) => {
            this.currentList = list;
            this.view.render(list);
        });

        //Bind view events
        this.view.bindEdit(this.handleEdit.bind(this));
        this.view.bindDelete(this.handleDelete.bind(this));

        //Estado local para busquedas/orden
        this.currentList = this.model.getAll();
    }

    createAppointment(appointment) {
        //Validaciones
        if (!appointment.patient || !appointment.date) {
            throw new Erro("Paciente y fecha son obligatorios");
        }
        this.model.addAppointment(appointment);
    }

    updateAppointment(id, updated) {
        this.model.updateAppointment(id, updated);
    }

    deleteAppointment(id) {
        if (!confirm("¿Deseas eliminar esta cita?"))
            return;
        this.model.deleteAppointment(id);
    }

    handleEdit(id) {
        const item = this.model.getById(id);
        if (!item) return alert("Cita no encontrada");
        
        //El controlador delega a la UI (main.js) para rellenar el formulario
        const event = new CustomEvent("appointment:edit", { detail: item });
        window.dispatchEvent(event);
    }

    handleDelete(id) {
        this.deleteAppointment(id);
    }

    clearAll() {
        if (!confirm("¿Borrar todas las citas?")) return;
        this.model.clearAll();
    }

    //Utilidades para búsqueda y orden
    filterAndSort({ search = "", sort = "date_asc" } = {}) {
        let list = this.model.getAll();
        if (search) {
            const q = search.toLowerCase();
            list = list.filter(a => a.patient.toLowerCase().includes(q));
        }
        if (sort === "date_asc") {
            list.sort((a,b) => new Date(a.date) - new Date(b.date));
        }   else if (sort === "date_desc") {
                list.sort((a,b) => new Date(b.date) - new Date(a.date));
            }   else if (sort === "urgent_first") {
                    list.sort((a,b) => (b.isUrgent ? 1 : 0) - (a.isUrgent ? 1 : 0));
                }
    this.view.render(list);
    }
}