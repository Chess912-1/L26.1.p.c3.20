const html = String.raw;
export default class Cl_vFundacion {
    tbBilletes;
    lblTotalRecaudadoBolivares;
    lblTotalRecaudadoDolares;
    lblMejorDonador;
    lblCantidadRegistros;
    lblUltimoAporteDolares;
    lblNombresSuperiores;
    btNuevoDonante;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoDonante = document.getElementById("body_btNuevoDonante");
        this.tbBilletes = document.getElementById("body_tbBilletes");
        this.lblTotalRecaudadoBolivares = document.getElementById("body_lblTotalRecaudadoBolivares");
        this.lblTotalRecaudadoDolares = document.getElementById("body_lblTotalRecaudadoDolares");
        this.lblMejorDonador = document.getElementById("body_lblMejorDonador");
        this.lblCantidadRegistros = document.getElementById("body_lblCantidadRegistros");
        this.lblUltimoAporteDolares = document.getElementById("body_lblUltimoAporteDolares");
        this.lblNombresSuperiores = document.getElementById("body_lblNombresSuperiores");
    }
    onNuevoDonante(callback) {
        this.btNuevoDonante.onclick = callback;
    }
    mostrarDonantes({ donantes, totalRecaudadoBolivares, totalRecaudadoDolares, mejorDonador, }) {
        this.tbBilletes.innerHTML = "";
        donantes.forEach((donante) => {
            const tr = document.createElement("tr");
            tr.innerHTML = html `
        <td>Donante: ${donante.nombre} - Dólares: ${donante.montoDolares} - Bolivares: ${donante.montoBolivares}</td>
      `;
            this.tbBilletes.appendChild(tr);
        });
        this.lblTotalRecaudadoBolivares.innerHTML = totalRecaudadoBolivares.toString();
        this.lblTotalRecaudadoDolares.innerHTML = totalRecaudadoDolares.toString();
        this.lblMejorDonador.innerHTML = mejorDonador || "N/A";
    }
    mostrarReporteFinal({ cantidadRegistros, ultimoAporteDolares, nombresSuperiores, }) {
        this.lblCantidadRegistros.innerHTML = cantidadRegistros.toString();
        this.lblUltimoAporteDolares.innerHTML = ultimoAporteDolares.toFixed(2);
        this.lblNombresSuperiores.innerHTML = nombresSuperiores.length > 0
            ? nombresSuperiores.join(", ")
            : "Ninguno";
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
//# sourceMappingURL=Cl_vFundacion.js.map