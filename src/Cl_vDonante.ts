import Cl_Controlador from "./Cl_Controlador.js";

export default class Cl_vDonante {
    public controlador: Cl_Controlador | null = null
    private inNombre: HTMLInputElement 
    private inBolivares: HTMLInputElement
    private inDolares: HTMLInputElement
    private btProcesar: HTMLButtonElement

    constructor() {
        this.inNombre = document.getElementById("donantesForm_inNombre") as HTMLInputElement
        this.inBolivares = document.getElementById("donantesForm_inBolivares") as HTMLInputElement
        this.inDolares = document.getElementById("donantesForm_inDolares") as HTMLInputElement
        this.btProcesar = document.getElementById("donantesForm_btProcesar") as HTMLButtonElement


        //validar que los elementos existen
        if(!this.inNombre || !this.inBolivares || !this.inDolares || !this.btProcesar )
            throw new Error("No se encontraron los elementos del DOM");
        this.btProcesar.onclick = () => {
            if(!this.controlador) throw new Error("No se ha asignado el controlador");
            this.controlador.procesarDonantes()
        }
}

get Nombre(): string {
        return this.inNombre.value;
    }
get Bolivares(): number{
        return +this.inBolivares.value;
}
get Dolares(): number{
        return +this.inDolares.value;
}



}