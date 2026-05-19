import Cl_mSalon from "../models/Cl_mSalon.js";
export default class Cl_cSalon {
    mSalon = new Cl_mSalon();
    vSalon;
    cEstudiante;
    constructor(vistaSalon, controladorEstudiante) {
        this.vSalon = vistaSalon;
        this.cEstudiante = controladorEstudiante;
        this.vSalon.onNuevoEstudiante(() => this.procesar1Estudiante());
    }
    procesar1Estudiante() {
        this.cEstudiante.solicitarEstudiante((estudiante) => {
            if (estudiante !== null) {
                this.mSalon.agregarEstudiante(estudiante);
                this.vSalon.mostrarEstudiantes({
                    estudiantes: this.mSalon.estudiantes,
                    cntFemMayores: this.mSalon.porcentajeEstudiantesMayoresDeEdad(),
                    mayorEdad: String(this.mSalon.mayorEdad()),
                    promedioEdad: this.mSalon.promedioEdadEstudiantes(),
                });
            }
        });
    }
}
//# sourceMappingURL=Cl_cSalon.js.map