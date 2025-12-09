class citaVista {
    render(list) {
        console.log("Listado de citas médicas:");
        list.forEach(a =>
            console.log (
                `Paciente: ${a.paciente}, Fecha: ${a.date}, ` +
                `Urgente: ${a.esUrgente ? "Sí" : "No"}`
            ));
            console.log("/n");
    }
}

export default citaVista;