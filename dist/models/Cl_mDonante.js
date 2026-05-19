export default class Cl_mDonante {
    _nombre;
    _montoDolares;
    _montoBolivares;
    constructor({ nombre, montoDolares = 0, montoBolivares = 0 }) {
        this._nombre = nombre;
        this._montoDolares = +montoDolares;
        this._montoBolivares = +montoBolivares;
    }
    // Manteniendo estrictamente todos los setters y getters
    set nombre(n) {
        this._nombre = n;
    }
    get nombre() {
        return this._nombre;
    }
    set montoDolares(d) {
        this._montoDolares = +d;
    }
    get montoDolares() {
        return this._montoDolares;
    }
    set montoBolivares(b) {
        this._montoBolivares = +b;
    }
    get montoBolivares() {
        return this._montoBolivares;
    }
    // Métodos de procesamiento individual
    aporteTotalDolares(tasaCambio) {
        return this._montoDolares + (this._montoBolivares / tasaCambio);
    }
    aporteTotalBolivares(tasaCambio) {
        return this._montoBolivares + (this._montoDolares * tasaCambio);
    }
}
//# sourceMappingURL=Cl_mDonante.js.map