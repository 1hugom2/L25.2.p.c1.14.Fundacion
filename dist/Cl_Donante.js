export default class Cl_Donante {
    constructor(_nombre, _bolivares, _dolares) {
        this._nombre = _nombre;
        this._bolivares = _bolivares;
        this._dolares = _dolares;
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
    aporteDolaresTotal() {
        return this._dolares + this._bolivares / 40;
    }
    aporteBolivaresTotal() {
        return this._bolivares + this._dolares * 40;
    }
}
