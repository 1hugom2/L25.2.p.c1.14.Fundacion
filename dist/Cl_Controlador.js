export default class Cl_Controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarDonantes() {
        this.modelo.procesarDonantes(this.vista.procesarDonante());
        this.vista.reportarDonante({
            totalRecaudadoBs: this.modelo.totalBolivares(),
            totalRecaudadoUSD: this.modelo.totalDolares(),
            mejorDonante: this.modelo.donanteMayor()
        });
    }
}
