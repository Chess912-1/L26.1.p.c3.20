import { I_vFundacion } from "../interfaces/I_vFundacion.js";
import Cl_mDonante from "../models/Cl_mDonante.js";

const html = String.raw;

export default class Cl_vFundacion implements I_vFundacion {
  tbBilletes: HTMLTableElement;
  lblTotalRecaudadoBolivares: HTMLLabelElement;
  lblTotalRecaudadoDolares: HTMLLabelElement;
  lblMejorDonador: HTMLLabelElement;
  lblCantidadRegistros: HTMLLabelElement;
  lblUltimoAporteDolares: HTMLLabelElement;
  lblNombresSuperiores: HTMLLabelElement;
  btNuevoDonante: HTMLButtonElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoDonante = document.getElementById(
      "body_btNuevoDonante",
    ) as HTMLButtonElement;
    this.tbBilletes = document.getElementById(
      "body_tbBilletes",
    ) as HTMLTableElement;
    this.lblTotalRecaudadoBolivares = document.getElementById(
      "body_lblTotalRecaudadoBolivares",
    ) as HTMLLabelElement;
    this.lblTotalRecaudadoDolares = document.getElementById(
      "body_lblTotalRecaudadoDolares",
    ) as HTMLLabelElement;
    this.lblMejorDonador = document.getElementById(
      "body_lblMejorDonador",
    ) as HTMLLabelElement;
    this.lblCantidadRegistros = document.getElementById(
      "body_lblCantidadRegistros",
    ) as HTMLLabelElement;
    this.lblUltimoAporteDolares = document.getElementById(
      "body_lblUltimoAporteDolares",
    ) as HTMLLabelElement;
    this.lblNombresSuperiores = document.getElementById(
      "body_lblNombresSuperiores",
    ) as HTMLLabelElement;
  }
  onNuevoDonante(callback: () => void): void {
    this.btNuevoDonante.onclick = callback;
  }
  mostrarDonantes({
    donantes,
    totalRecaudadoBolivares,
    totalRecaudadoDolares,
    mejorDonador,
  }: {
    donantes: Cl_mDonante[];
    totalRecaudadoBolivares: number;
    totalRecaudadoDolares: number;
    mejorDonador: string;
  }): void {
    this.tbBilletes.innerHTML = "";
    donantes.forEach((donante) => {
      const tr = document.createElement("tr");
      tr.innerHTML = html`
        <td>Donante: ${donante.nombre} - Dólares: ${donante.montoDolares} - Bolivares: ${donante.montoBolivares}</td>
      `;
      this.tbBilletes.appendChild(tr);
    });
    this.lblTotalRecaudadoBolivares.innerHTML = totalRecaudadoBolivares.toString();
    this.lblTotalRecaudadoDolares.innerHTML = totalRecaudadoDolares.toString();
    this.lblMejorDonador.innerHTML = mejorDonador || "N/A";
  }
  mostrarReporteFinal({
    cantidadRegistros,
    ultimoAporteDolares,
    nombresSuperiores,
  }: {
    cantidadRegistros: number;
    ultimoAporteDolares: number;
    nombresSuperiores: string[];
  }): void {
    this.lblCantidadRegistros.innerHTML = cantidadRegistros.toString();
    this.lblUltimoAporteDolares.innerHTML = ultimoAporteDolares.toFixed(2);
    this.lblNombresSuperiores.innerHTML = nombresSuperiores.length > 0 
      ? nombresSuperiores.join(", ") 
      : "Ninguno";
  }
  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
}
