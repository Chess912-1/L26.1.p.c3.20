export default class Cl_mFundacion {
    _tasaCambio;
    _fondoDolares;
    _fondoBolivares;
    donantes = [];
    constructor({ tasaCambio = 40, fondoDolares = 0, fondoBolivares = 0 }) {
        this._tasaCambio = +tasaCambio;
        this._fondoDolares = +fondoDolares;
        this._fondoBolivares = +fondoBolivares;
    }
    set tasaCambio(t) { this._tasaCambio = +t; }
    get tasaCambio() { return this._tasaCambio; }
    set fondoDolares(d) { this._fondoDolares = +d; }
    get fondoDolares() { return this._fondoDolares; }
    set fondoBolivares(b) { this._fondoBolivares = +b; }
    get fondoBolivares() { return this._fondoBolivares; }
    agregarDonante(donante) {
        this.donantes.push(donante);
    }
    // Acumulador de lo recaudado (solo de los donantes)
    totalRecaudadoDolares() {
        let total = 0;
        for (const donante of this.donantes) {
            total += donante.aporteTotalDolares(this._tasaCambio);
        }
        return total;
    }
    totalRecaudadoBolivares() {
        let total = 0;
        for (const donante of this.donantes) {
            total += donante.aporteTotalBolivares(this._tasaCambio);
        }
        return total;
    }
    // Cálculo del total final (Fondos de la fundación + Recaudación)
    totalFinalDolares() {
        return this._fondoDolares + (this._fondoBolivares / this._tasaCambio) + this.totalRecaudadoDolares();
    }
    totalFinalBolivares() {
        return this._fondoBolivares + (this._fondoDolares * this._tasaCambio) + this.totalRecaudadoBolivares();
    }
    // Lógica para encontrar el mejor donador
    mejorDonador() {
        let maxAporte = 0;
        let nombreMejor = "";
        for (const donante of this.donantes) {
            let aporteActual = donante.aporteTotalDolares(this._tasaCambio);
            if (aporteActual > maxAporte) {
                maxAporte = aporteActual;
                nombreMejor = donante.nombre;
            }
        }
        return nombreMejor;
    }
    cantidadDonantes() {
        return this.donantes.length;
    }
    ultimoAporteDolares() {
        if (this.donantes.length === 0)
            return 0;
        return this.donantes[this.donantes.length - 1].aporteTotalDolares(this._tasaCambio);
    }
    nombresSuperiorAlUltimo() {
        let nombres = [];
        const ultimo = this.ultimoAporteDolares();
        this.donantes.forEach((donante) => {
            if (donante.aporteTotalDolares(this._tasaCambio) > ultimo) {
                nombres.push(donante.nombre);
            }
        });
        return nombres;
    }
}
//# sourceMappingURL=Cl_mFundacion.js.map