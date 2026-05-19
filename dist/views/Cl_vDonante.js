export default class Cl_vDonante {
    inNombre;
    inMontoBolivares;
    inMontoDolares;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("donante");
        this.inNombre = document.getElementById("donante_inNombre");
        this.inMontoBolivares = document.getElementById("donante_inMontoBolivares");
        this.inMontoDolares = document.getElementById("donante_inMontoDolares");
        this.btCancelar = document.getElementById("donante_btCancelar");
        this.btAceptar = document.getElementById("donante_btAceptar");
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get montoBolivares() {
        return +this.inMontoBolivares.value.trim();
    }
    get montoDolares() {
        return +this.inMontoDolares.value.trim();
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
}
//# sourceMappingURL=Cl_vDonante.js.map