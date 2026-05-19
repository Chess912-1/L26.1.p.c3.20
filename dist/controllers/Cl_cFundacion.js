import Cl_mFundacion from "../models/Cl_mFundacion.js";
import Cl_mDonante from "../models/Cl_mDonante.js";
export default class Cl_cFundacion {
    mFundacion = new Cl_mFundacion({ tasaCambio: 40 });
    vFundacion;
    cDonante;
    constructor(vistaFundacion, controladorDonante) {
        this.vFundacion = vistaFundacion;
        this.cDonante = controladorDonante;
        this.cargarDatosHardcoded();
        this.vFundacion.onNuevoDonante(() => this.procesar1Donante());
    }
    cargarDatosHardcoded() {
        // Instanciar 4 donantes con tasa de cambio 40
        const sofia = new Cl_mDonante({ nombre: "Sofía", montoDolares: 10, montoBolivares: 80 });
        const mateo = new Cl_mDonante({ nombre: "Mateo", montoDolares: 0, montoBolivares: 600 });
        const elena = new Cl_mDonante({ nombre: "Elena", montoDolares: 50, montoBolivares: 0 });
        const david = new Cl_mDonante({ nombre: "David", montoDolares: 20, montoBolivares: 100 });
        // Agregar donantes al modelo
        this.mFundacion.agregarDonante(sofia);
        this.mFundacion.agregarDonante(mateo);
        this.mFundacion.agregarDonante(elena);
        this.mFundacion.agregarDonante(david);
        // Mostrar la tabla de donantes con totales y mejor donador
        this.vFundacion.mostrarDonantes({
            donantes: this.mFundacion.donantes,
            totalRecaudadoBolivares: this.mFundacion.totalRecaudadoBolivares(),
            totalRecaudadoDolares: this.mFundacion.totalRecaudadoDolares(),
            mejorDonador: this.mFundacion.mejorDonador(),
        });
        // Mostrar el reporte final
        this.vFundacion.mostrarReporteFinal({
            cantidadRegistros: this.mFundacion.cantidadDonantes(),
            ultimoAporteDolares: this.mFundacion.ultimoAporteDolares(),
            nombresSuperiores: this.mFundacion.nombresSuperiorAlUltimo(),
        });
    }
    procesar1Donante() {
        this.cDonante.solicitarDonante((donante) => {
            if (donante !== null) {
                this.mFundacion.agregarDonante(donante);
                this.vFundacion.mostrarDonantes({
                    donantes: this.mFundacion.donantes,
                    totalRecaudadoBolivares: this.mFundacion.totalRecaudadoBolivares(),
                    totalRecaudadoDolares: this.mFundacion.totalRecaudadoDolares(),
                    mejorDonador: this.mFundacion.mejorDonador(),
                });
                // Actualizar también el reporte final
                this.vFundacion.mostrarReporteFinal({
                    cantidadRegistros: this.mFundacion.cantidadDonantes(),
                    ultimoAporteDolares: this.mFundacion.ultimoAporteDolares(),
                    nombresSuperiores: this.mFundacion.nombresSuperiorAlUltimo(),
                });
            }
        });
    }
}
//# sourceMappingURL=Cl_cFundacion.js.map