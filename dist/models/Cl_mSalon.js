export default class Cl_mSalon {
    estudiantes = [];
    agregarEstudiante(cliente) {
        this.estudiantes.push(cliente);
    }
    porcentajeEstudiantesMayoresDeEdad() {
        if (this.estudiantes.length === 0)
            return 0;
        let contMayoresF = 0, contTotalF = 0;
        for (let i = 0; i < this.estudiantes.length; i++) {
            if (this.estudiantes[i].sexo === "F") {
                contTotalF++;
                if (this.estudiantes[i].edad >= 18) {
                    contMayoresF++;
                }
            }
        }
        if (contTotalF === 0)
            return 0;
        return (contMayoresF / contTotalF) * 100;
    }
    mayorEdad() {
        if (this.estudiantes.length === 0)
            return 0;
        let mayor = 0, mayorNombre = "";
        this.estudiantes.forEach((estudiante) => {
            if (estudiante.edad > mayor) {
                mayor = estudiante.edad;
                mayorNombre = estudiante.nombre;
            }
        });
        return mayorNombre;
    }
    promedioEdadEstudiantes() {
        let acEdades = 0, cntEstudiantes = 0;
        for (let i = 0; i < this.estudiantes.length; i++) {
            acEdades += this.estudiantes[i].edad;
            cntEstudiantes++;
        }
        if (cntEstudiantes === 0)
            return 0;
        return acEdades / cntEstudiantes;
    }
}
//# sourceMappingURL=Cl_mSalon.js.map