import Cl_mFundacion from "./Cl_mFundacion.js";
import Cl_vFundacion from "./Cl_vFundacion.js";

export default class Cl_Controlador {
    public modelo: Cl_mFundacion
    public vista: Cl_vFundacion

    constructor(modelo: Cl_mFundacion, vista: Cl_vFundacion) {
        this.modelo = modelo;
        this.vista = vista;
    }

procesarDonantes(){
    this.modelo.procesarDonantes(this.vista.procesarDonante());
    this.vista.reportarDonante({
        totalRecaudadoBs : this.modelo.totalBolivares(),
        totalRecaudadoUSD : this.modelo.totalDolares(),
        mejorDonante : this.modelo.donanteMayor()
    });
    }

}