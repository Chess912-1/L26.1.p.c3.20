import Cl_mDonante from "../models/Cl_mDonante.js";

export interface I_vFundacion {
  onNuevoDonante(callback: () => void): void;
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
  }): void;
  mostrarReporteFinal({
    cantidadRegistros,
    ultimoAporteDolares,
    nombresSuperiores,
  }: {
    cantidadRegistros: number;
    ultimoAporteDolares: number;
    nombresSuperiores: string[];
  }): void;
  mostrar(): void;
  ocultar(): void;
}
