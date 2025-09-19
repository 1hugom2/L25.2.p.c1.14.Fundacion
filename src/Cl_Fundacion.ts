import Cl_Donante from "./Cl_Donante";

export default class Cl_Fundacion {
    private acmBolivares: number = 0;
    private acmDolares: number = 0
    private auxMayor: number = 0;
    private auxDonanteMayor: string = "";

    constructor() {}

    procesarDonantes(Donantes: Cl_Donante) {
        if (Donantes.aporteBolivaresTotal() > this.auxMayor) {
            this.auxMayor = Donantes.aporteBolivaresTotal();
            this.auxDonanteMayor = Donantes.Nombre;
        }
        this.acmBolivares += Donantes.aporteBolivaresTotal();
        this.acmDolares += Donantes.aporteDolaresTotal();
    }

    totalBolivares(): number {
        return this.acmBolivares;
    }

    totalDolares(): number {
        return this.acmDolares;
    }

    donanteMayor(): string {
        return this.auxDonanteMayor;
    }
}