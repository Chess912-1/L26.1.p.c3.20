import Cl_mDonante from "./Cl_mDonante";

export default class Cl_mFundacion {
    private _tasaCambio: number;
    private _fondoDolares: number;
    private _fondoBolivares: number;
    public donantes: Cl_mDonante[] = [];

    constructor({ tasaCambio = 40, fondoDolares = 0, fondoBolivares = 0 }: { tasaCambio: number, fondoDolares?: number, fondoBolivares?: number }) {
        this._tasaCambio = +tasaCambio;
        this._fondoDolares = +fondoDolares;
        this._fondoBolivares = +fondoBolivares;
    }

    set tasaCambio(t: number) { this._tasaCambio = +t; }
    get tasaCambio(): number { return this._tasaCambio; }

    set fondoDolares(d: number) { this._fondoDolares = +d; }
    get fondoDolares(): number { return this._fondoDolares; }

    set fondoBolivares(b: number) { this._fondoBolivares = +b; }
    get fondoBolivares(): number { return this._fondoBolivares; }

    agregarDonante(donante: Cl_mDonante): void {
        this.donantes.push(donante);
    }

    totalRecaudadoDolares(): number {
        let total = 0;
        for (const donante of this.donantes) {
            total += donante.aporteTotalDolares(this._tasaCambio);
        }
        return total;
    }

    totalRecaudadoBolivares(): number {
        let total = 0;
        for (const donante of this.donantes) {
            total += donante.aporteTotalBolivares(this._tasaCambio);
        }
        return total;
    }

    totalFinalDolares(): number {
        return this._fondoDolares + (this._fondoBolivares / this._tasaCambio) + this.totalRecaudadoDolares();
    }

    totalFinalBolivares(): number {
        return this._fondoBolivares + (this._fondoDolares * this._tasaCambio) + this.totalRecaudadoBolivares();
    }

    mejorDonador(): string {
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


cantidadDonantes(): number {
    return this.donantes.length;
}

ultimoAporteDolares(): number {
    if (this.donantes.length === 0) return 0;
    return this.donantes[this.donantes.length - 1].aporteTotalDolares(this._tasaCambio);
}

nombresSuperiorAlUltimo(): string[] {
    let nombres: string[] = [];
    const ultimo = this.ultimoAporteDolares();

    this.donantes.forEach((donante) => {
        if (donante.aporteTotalDolares(this._tasaCambio) > ultimo) {
            nombres.push(donante.nombre);
        }
    });
    return nombres;
}
}


