export default class Cl_cEstudiantePlain {
    inNombre;
    inEdad;
    inSexo;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("estudiante");
        this.inNombre = document.getElementById("estudiante_inNombre");
        this.inEdad = document.getElementById("estudiante_inEdad");
        this.inSexo = document.getElementById("estudiante_inSexo");
        this.btCancelar = document.getElementById("estudiante_btCancelar");
        this.btAceptar = document.getElementById("estudiante_btAceptar");
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get edad() {
        return parseInt(this.inEdad.value.trim());
    }
    get sexo() {
        return this.inSexo.value.trim() === "1" ? "M" : "F";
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
//# sourceMappingURL=Cl_vEstudiante.js.map