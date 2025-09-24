export default class Cl_mDonante {
    private _nombre: string = "";
    private _bolivares: number = 1;
    private _dolares: number = 1;
    constructor( {nombre = "", bolivares = 1, dolares = 1} ) {
        this.Nombre = nombre;
        this.Bolivares = bolivares;
        this.Dolares = dolares;
    }

   public set Nombre(nombre: string) {
        this._nombre = nombre;
    }

    public get Nombre(): string {
        return this._nombre;
    }

    public set Bolivares(bolivares: number) {
        this._bolivares = bolivares;
    }
    public get Bolivares(): number {
        return this._bolivares;
    }
    public set Dolares(dolares: number) {
        this._dolares = dolares;
    }
    public get Dolares(): number {
        return this._dolares;
    }

    //metodos de calculo//
    public aporteDolaresTotal(): number {
        return this.Dolares + this.Bolivares / 40;
    }

    public aporteBolivaresTotal(): number{
        return this.Bolivares + this.Dolares * 40;
    }
}