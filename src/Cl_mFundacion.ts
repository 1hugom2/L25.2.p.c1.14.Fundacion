import Cl_mDonante from "./Cl_mDonante.js";

export default class Cl_Fundacion {
    private acmBolivares: number;
    private acmDolares: number;
    private auxMayor: number;
    private auxDonanteMayor: string;

    constructor() {
        this.acmBolivares = 0;
        this.acmDolares = 0;
        this.auxMayor = 0;
        this.auxDonanteMayor = "";
    }

    public procesarDonantes(Donantes: Cl_mDonante) {
        if (Donantes.aporteBolivaresTotal() > this.auxMayor) {
            this.auxMayor = Donantes.aporteBolivaresTotal();
            this.auxDonanteMayor = Donantes.Nombre;
        }
        this.acmBolivares += Donantes.aporteBolivaresTotal();
        this.acmDolares += Donantes.aporteDolaresTotal();
    }

    public totalBolivares(): number {
        return this.acmBolivares;
    }

    public totalDolares(): number {
        return this.acmDolares;
    }

    public donanteMayor(): string {
        return this.auxDonanteMayor;
    }
}
