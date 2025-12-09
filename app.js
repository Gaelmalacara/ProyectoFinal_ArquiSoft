import citaFacade from "./facade/citaFacade.js";


const clinica = new citaFacade();

clinica.add("Jorge Ortiz", "10-11-2005");
clinica.add("Juan Carlos", "07-11-2005", true);

clinica.list();