import Cl_vDonante from "./Cl_vDonante.js";
import Cl_mDonante from "./Cl_mDonante.js";
import Cl_Controlador from "./Cl_Controlador.js";
//define una interfaz para el controlador
export default class Cl_vFundacion {
    private _Controlador : Cl_Controlador | null = null
    private salida : HTMLElement
    private vDonante: Cl_vDonante
    private mDonante: Cl_mDonante | null = null

    constructor() {
        this.salida= document.getElementById("mainForm_salida") as HTMLElement
        if(!this.salida) throw new Error("No se encontro el elemento salida")
        this.vDonante = new Cl_vDonante()
    }
    set controlador(controlador: Cl_Controlador) {
        this._Controlador = controlador
        this.vDonante.controlador = controlador
    }

    get controlador(): Cl_Controlador | null {
        return this._Controlador
    }

    procesarDonante(): Cl_mDonante {
        this.mDonante = new Cl_mDonante({
            nombre: this.vDonante.Nombre,
            bolivares: this.vDonante.Bolivares,
            dolares: this.vDonante.Dolares
        })
        return this.mDonante
    }

    reportarDonante({
        totalRecaudadoBs = 0,
        totalRecaudadoUSD = 0,
        mejorDonante = ""
    }): void{
        if(!this.mDonante) throw new Error("No se ha procesado ningun donante")
            this.salida.innerHTML += `<br><br>${
                this.mDonante.Nombre} aporta ${this.mDonante.aporteDolaresTotal()}$ (${this.mDonante.aporteBolivaresTotal()}Bs.)
                <br><br>En total se recaudaron: ${totalRecaudadoUSD}$ (${totalRecaudadoBs}Bs.)
                <br><br>El mejor donante fue: ${mejorDonante}`
        }
    }

