export default class Cl_Fundacion {
    constructor() {
        this.acmBolivares = 0;
        this.acmDolares = 0;
        this.auxMayor = 0;
        this.auxDonanteMayor = "";
    }
    procesarDonantes(Donantes) {
        if (Donantes.aporteBolivaresTotal() > this.auxMayor) {
            this.auxMayor = Donantes.aporteBolivaresTotal();
            this.auxDonanteMayor = Donantes.Nombre;
        }
        this.acmBolivares += Donantes.aporteBolivaresTotal();
        this.acmDolares += Donantes.aporteDolaresTotal();
    }
    totalBolivares() {
        return this.acmBolivares;
    }
    totalDolares() {
        return this.acmDolares;
    }
    donanteMayor() {
        return this.auxDonanteMayor;
    }
}
