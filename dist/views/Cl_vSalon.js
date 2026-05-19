const html = String.raw;
export default class Cl_cSalon {
    lblCntFemMayores;
    lblMayorEdad;
    lblPromedioEdad;
    btNuevoEstudiante;
    tbEstudiantes;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoEstudiante = document.getElementById("body_btNuevoEstudiante");
        this.lblCntFemMayores = document.getElementById("body_lblCntFemMayores");
        this.lblPromedioEdad = document.getElementById("body_lblPromedioEdad");
        this.lblMayorEdad = document.getElementById("body_lblMayorEdad");
        this.tbEstudiantes = document.getElementById("body_estudiantes");
    }
    onNuevoEstudiante(callback) {
        this.btNuevoEstudiante.onclick = callback;
    }
    mostrarEstudiantes({ estudiantes, cntFemMayores, mayorEdad, promedioEdad, }) {
        this.tbEstudiantes.innerHTML = "";
        estudiantes.forEach((estudiante) => {
            const tr = document.createElement("tr");
            tr.innerHTML = html `
        <td>${estudiante.nombre}</td>
        <td>${estudiante.edad}</td>
        <td>${estudiante.sexo}</td>
      `;
            this.tbEstudiantes.appendChild(tr);
        });
        this.lblCntFemMayores.innerHTML = cntFemMayores.toString();
        this.lblMayorEdad.innerHTML = mayorEdad.toString();
        this.lblPromedioEdad.innerHTML = promedioEdad.toString();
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
//# sourceMappingURL=Cl_vSalon.js.map