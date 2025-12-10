import viewAppointment from "./view.js";
import facadeAppointment from "./facade.js";

const listElement = document.getElementById("appointmentList");
const view = new viewAppointment(listElement);
const clinic = new facadeAppointment(view);

//Elementos Form
const form = document.getElementById("appointmentForm");
const patientInput = document.getElementById("patient");
const dateInput = document.getElementById("date");
const urgentInput = document.getElementById("urgent");
const idInput = document.getElementById("appointmentInput");
const saveBtn = document.getElementById("saveBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const clearAllBtn = document.getElementById("clearAllBtn");

const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");

//Submit
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const patient = patientInput.ariaValueMax.trim();
    const date = dateInput.value;
    const urgent = urgentInput.checked;

    const existId = idInput.value;
    if (existId) {
        clinic.edit(existId, patient, date, urgent);
        resetForm();
    } else {
        clinic.add(patient, date, urgent);
        form.reset();
    }
});

    //Cancelar
    cancelEditBtn.addEventListener("click", () => resetForm());

    //Limpiar todo
    clearAllBtn.addEventListener("click", () => clinic.clearAll());

    //Buscar
    searchInput.addEventListener("input", () => {
        clinic.filterAndSort({search: searchInput.value, sort: sortSelect.value});
    });
    
    //Filtrar
    sortSelect.addEventListener("change", () => {
        clinic.filterAndSort({search: searchInput.value, sort: sortSelect.value})
    });

    //Evento de edición disparado por controller
    window.addEventListener("appointment:edit", (e) => {
        const item = e.detail;
        idInput.value = item.id;
        patientInput.value = item.patient;
        dateInput.value = item.date;
        urgentInput.checked = !!item.isUrgent;
        cancelEditBtn.classList.remove("hidden");
        saveBtn.textContent = "Guardar cambios";
    });

    //Resetear el formulario
    function resetForm() {
        idInput.value = "";
        form.reset();
        cancelEditBtn.classList.add("hidden");
        saveBtn.textContent = "Agregar / Guardar";
    }

    //Inicializar localStorage
    clinic.filterAndSort({search: "", sort: sortSelect.value});