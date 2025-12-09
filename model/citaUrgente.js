// Utilizamos decorator para añadir urgencias a una cita
function urgencia(cita) {
    cita.esUrgente = true;
    cita.prioridad = "Alta";
    return cita;
}

export default urgencia;