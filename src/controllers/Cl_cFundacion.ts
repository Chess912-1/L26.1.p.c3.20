import Cl_mFundacion from "../models/Cl_mFundacion.js";
import { I_vFundacion } from "../interfaces/I_vFundacion.js";
import Cl_cDonante from "./Cl_cDonante.js";
import Cl_mDonante from "../models/Cl_mDonante.js";

export default class Cl_cFundacion {
  private mFundacion: Cl_mFundacion = new Cl_mFundacion({ tasaCambio: 40 });
  private vFundacion: I_vFundacion;
  private cDonante: Cl_cDonante;

  constructor(vistaFundacion: I_vFundacion, controladorDonante: Cl_cDonante) {
    this.vFundacion = vistaFundacion;
    this.cDonante = controladorDonante;

    this.cargarDatosHardcoded();

    this.vFundacion.onNuevoDonante(() => this.procesar1Donante());
  }

  private cargarDatosHardcoded() {
    const sofia = new Cl_mDonante({ nombre: "Sofía", montoDolares: 10, montoBolivares: 80 });
    const mateo = new Cl_mDonante({ nombre: "Mateo", montoDolares: 0, montoBolivares: 600 });
    const elena = new Cl_mDonante({ nombre: "Elena", montoDolares: 50, montoBolivares: 0 });
    const david = new Cl_mDonante({ nombre: "David", montoDolares: 20, montoBolivares: 100 });

    this.mFundacion.agregarDonante(sofia);
    this.mFundacion.agregarDonante(mateo);
    this.mFundacion.agregarDonante(elena);
    this.mFundacion.agregarDonante(david);

    this.vFundacion.mostrarDonantes({
      donantes: this.mFundacion.donantes,
      totalRecaudadoBolivares: this.mFundacion.totalRecaudadoBolivares(),
      totalRecaudadoDolares: this.mFundacion.totalRecaudadoDolares(),
      mejorDonador: this.mFundacion.mejorDonador(),
    });

    this.vFundacion.mostrarReporteFinal({
      cantidadRegistros: this.mFundacion.cantidadDonantes(),
      ultimoAporteDolares: this.mFundacion.ultimoAporteDolares(),
      nombresSuperiores: this.mFundacion.nombresSuperiorAlUltimo(),
    });
  }

  private procesar1Donante() {
    this.cDonante.solicitarDonante((donante) => {
      if (donante !== null) {
        this.mFundacion.agregarDonante(donante);
        this.vFundacion.mostrarDonantes({
          donantes: this.mFundacion.donantes,
          totalRecaudadoBolivares: this.mFundacion.totalRecaudadoBolivares(),
          totalRecaudadoDolares: this.mFundacion.totalRecaudadoDolares(),
          mejorDonador: this.mFundacion.mejorDonador(),
        });
        this.vFundacion.mostrarReporteFinal({
          cantidadRegistros: this.mFundacion.cantidadDonantes(),
          ultimoAporteDolares: this.mFundacion.ultimoAporteDolares(),
          nombresSuperiores: this.mFundacion.nombresSuperiorAlUltimo(),
        });
      }
    });
  }
}
