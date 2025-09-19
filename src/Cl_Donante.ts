export default class Cl_Donante {
    constructor(private _nombre: string,
         private _bolivares: number,
          private _dolares: number) {
    }

    set Nombre(nombre: string) {
        this._nombre = nombre;
    }

    get Nombre(): string {
        return this._nombre;
    }

    set Bolivares(bolivares: number) {
        this._bolivares = bolivares;
    }
    get Bolivares(): number {
        return this._bolivares;
    }
    set Dolares(dolares: number) {
        this._dolares = dolares;
    }
    get Dolares(): number {
        return this._dolares;
    }

    aporteDolaresTotal(){
        return this._dolares + this._bolivares / 40;
    }

    aporteBolivaresTotal(){
        return this._bolivares + this._dolares * 40;
    }
}