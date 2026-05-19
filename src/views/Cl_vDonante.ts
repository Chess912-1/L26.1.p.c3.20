import { I_vDonante } from "../interfaces/I_vDonante.js";

export default class Cl_vDonante implements I_vDonante {
  inNombre: HTMLInputElement;
  inMontoBolivares: HTMLInputElement;
  inMontoDolares: HTMLInputElement;

  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;
  constructor() {
    this.vista = document.getElementById("donante") as HTMLElement;
    this.inNombre = document.getElementById(
      "donante_inNombre",
    ) as HTMLInputElement;
    this.inMontoBolivares = document.getElementById(
      "donante_inMontoBolivares",
    ) as HTMLInputElement;
    this.inMontoDolares = document.getElementById(
      "donante_inMontoDolares",
    ) as HTMLInputElement;
    this.btCancelar = document.getElementById(
      "donante_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "donante_btAceptar",
    ) as HTMLButtonElement;
  }
  get nombre(): string {
    return this.inNombre.value.trim();
  }
  get montoBolivares(): number {
    return +this.inMontoBolivares.value.trim();
  }
  get montoDolares(): number {
    return +this.inMontoDolares.value.trim();
  }
  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }
  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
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
