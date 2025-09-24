export default class Cl_vDonante {
    constructor() {
        this.controlador = null;
        this.inNombre = document.getElementById("donantesForm_inNombre");
        this.inBolivares = document.getElementById("donantesForm_inBolivares");
        this.inDolares = document.getElementById("donantesForm_inDolares");
        this.btProcesar = document.getElementById("donantesForm_btProcesar");
        //validar que los elementos existen
        if (!this.inNombre || !this.inBolivares || !this.inDolares || !this.btProcesar)
            throw new Error("No se encontraron los elementos del DOM");
        this.btProcesar.onclick = () => {
            if (!this.controlador)
                throw new Error("No se ha asignado el controlador");
            this.controlador.procesarDonantes();
        };
    }
    get Nombre() {
        return this.inNombre.value;
    }
    get Bolivares() {
        return +this.inBolivares.value;
    }
    get Dolares() {
        return +this.inDolares.value;
    }
}
