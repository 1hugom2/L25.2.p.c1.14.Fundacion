export default class Cl_mDonante {
    constructor({ nombre = "", bolivares = 1, dolares = 1 }) {
        this._nombre = "";
        this._bolivares = 1;
        this._dolares = 1;
        this.Nombre = nombre;
        this.Bolivares = bolivares;
        this.Dolares = dolares;
    }
    set Nombre(nombre) {
        this._nombre = nombre;
    }
    get Nombre() {
        return this._nombre;
    }
    set Bolivares(bolivares) {
        this._bolivares = bolivares;
    }
    get Bolivares() {
        return this._bolivares;
    }
    set Dolares(dolares) {
        this._dolares = dolares;
    }
    get Dolares() {
        return this._dolares;
    }
    //metodos de calculo//
    aporteDolaresTotal() {
        return this.Dolares + this.Bolivares / 40;
    }
    aporteBolivaresTotal() {
        return this.Bolivares + this.Dolares * 40;
    }
}
