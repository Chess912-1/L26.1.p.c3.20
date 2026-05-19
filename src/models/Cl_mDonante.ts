export default class Cl_mDonante {
    private _nombre: string;
    private _montoDolares: number;
    private _montoBolivares: number;

    constructor({ nombre, montoDolares = 0, montoBolivares = 0 }: { nombre: string, montoDolares?: number, montoBolivares?: number }) {
        this._nombre = nombre;
        this._montoDolares = +montoDolares;
        this._montoBolivares = +montoBolivares;
    }

    set nombre(n: string) {
        this._nombre = n;
    }
    get nombre(): string {
        return this._nombre;
    }

    set montoDolares(d: number) {
        this._montoDolares = +d;
    }
    get montoDolares(): number {
        return this._montoDolares;
    }

    set montoBolivares(b: number) {
        this._montoBolivares = +b;
    }
    get montoBolivares(): number {
        return this._montoBolivares;
    }

    aporteTotalDolares(tasaCambio: number): number {
        return this._montoDolares + (this._montoBolivares / tasaCambio);
    }

    aporteTotalBolivares(tasaCambio: number): number {
        return this._montoBolivares + (this._montoDolares * tasaCambio);
    }
}