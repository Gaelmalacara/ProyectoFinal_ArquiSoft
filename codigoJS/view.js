export default class viewAppointment {
    constructor(listElement) {
        this.listElement = listElement;
        this.onEdit = null;
        this.onDelete = null;
    }

    bindEdit(handler) {
        this.onEdit = handler;
    }
    
    bindDelete(handler) {
        this.onDelete = handler;
    }

    render(list) {
        this.listElement.innerHTML = "";
        if (list.length === 0) {
            this.listElement.innerHTML = "<p>No hay citas registradas.</p>";
            return;
        }

        list.forEach(a => {
            const card = document.createElement("div");
            card.className = "card";
            const date = new Date(a.date).toLocaleDateString();
            card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <strong>${a.patient}</strong> <span style="color:#666">— ${date}</span>
                    ${a.isUrgent ? <span class="urgent">[URGENTE]</span> : ""}
                    ${a.priority ? <small> (${a.priority})</small> : ""}
                </div>
                <div class="actions small">
                    <button data-id="${a.id}" class="editBtn">Editar</button>
                    <button data-id="${a.id}" class="deleteBtn">Eliminar</button>
                </div>
            </div>`;
            this.listElement.appendChild(card);
        });

        //Delegación de eventos
        this.listElement.querySelectorAll(".editBtn").forEach(btn => btn.addEventListener("click", e => {
            const id = e.target.dataset.id;
            if (this.onEdit) this.onEdit(id);
        })
        );

        this.listElement.querySelectorAll(".deleteBtn").forEach(btn => btn.addEventListener("click", e => {
            const id = e.target.dataset.id;
            if (this.onDelete) this.onDelete(id);
        })
        );
    }
}