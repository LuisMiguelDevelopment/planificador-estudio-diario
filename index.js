/**
 * ALGORITMO: SISTEMA DE PLANIFICACIÓN DE ESTUDIO DIARIO
 * Descripción: Este algoritmo ayuda a un estudiante a organizar sus tareas
 * de estudio diarias según prioridad, tiempo disponible y fechas de entrega
 * Autor: Luis Miguel Alvarez Marin
 * Fecha: Octubre 2025
 * Lenguaje: JavaScript
 */

// ============== CLASE PARA GESTIÓN DE TAREAS ==============
class Tarea {
    constructor(nombre, horasRequeridas, diasParaEntrega, dificultad) {
        this.nombre = nombre;
        this.horasRequeridas = horasRequeridas;
        this.diasParaEntrega = diasParaEntrega;
        this.dificultad = dificultad;
        this.prioridad = 0;
        this.horasAsignadas = 0;
    }
    
    // Método para calcular la prioridad de la tarea
    calcularPrioridad() {
        // Condicional: Asignar prioridad según días para entrega
        if (this.diasParaEntrega <= 2) {
            this.prioridad = 1; // Urgente
        } else if (this.diasParaEntrega <= 5) {
            this.prioridad = 2; // Importante
        } else {
            this.prioridad = 3; // Normal
        }
        
        // Condicional anidado: Ajustar prioridad según dificultad
        if (this.dificultad.toLowerCase() === "alta") {
            if (this.prioridad > 1) {
                this.prioridad = this.prioridad - 1; // Aumentar prioridad
            }
        }
    }
    
    // Método para obtener texto de prioridad
    obtenerTextoPrioridad() {
        const prioridades = {
            1: "URGENTE",
            2: "IMPORTANTE",
            3: "NORMAL"
        };
        return prioridades[this.prioridad] || "NO DEFINIDA";
    }
}

// ============== CLASE PRINCIPAL DEL PLANIFICADOR ==============
class PlanificadorEstudioDiario {
    constructor() {
        this.horasDisponibles = 0;
        this.tareas = [];
        this.totalHorasAsignadas = 0;
        this.hayDescanso = false;
    }
    
    // Método para validar entrada numérica
    validarNumero(valor, min, max, mensajeError) {
        // Ciclo de validación
        while (isNaN(valor) || valor < min || valor > max) {
            console.log(mensajeError);
            return false;
        }
        return true;
    }
    
    // Método para configurar horas disponibles
    configurarHorasDisponibles(horas) {
        // Asignación con validación
        if (this.validarNumero(horas, 1, 24, 
            "Error: Las horas deben estar entre 1 y 24")) {
            this.horasDisponibles = horas;
            return true;
        }
        return false;
    }
    
    // Método para agregar una tarea
    agregarTarea(nombre, horasRequeridas, diasParaEntrega, dificultad) {
        // Crear nueva instancia de tarea
        const nuevaTarea = new Tarea(nombre, horasRequeridas, diasParaEntrega, dificultad);
        
        // Calcular su prioridad
        nuevaTarea.calcularPrioridad();
        
        // Asignar tiempo disponible
        this.asignarTiempo(nuevaTarea);
        
        // Agregar a la lista
        this.tareas.push(nuevaTarea);
        
        return nuevaTarea;
    }
    
    // Método para asignar tiempo a una tarea
    asignarTiempo(tarea) {
        // Condicional: Verificar si hay tiempo suficiente
        if (this.totalHorasAsignadas + tarea.horasRequeridas <= this.horasDisponibles) {
            // Hay tiempo suficiente para la tarea completa
            tarea.horasAsignadas = tarea.horasRequeridas;
            this.totalHorasAsignadas += tarea.horasAsignadas;
        } else {
            // No hay tiempo suficiente - asignar lo que queda
            const tiempoRestante = this.horasDisponibles - this.totalHorasAsignadas;
            
            if (tiempoRestante > 0) {
                tarea.horasAsignadas = tiempoRestante;
                this.totalHorasAsignadas = this.horasDisponibles;
            } else {
                tarea.horasAsignadas = 0;
            }
        }
        
        // Evaluar si se necesita descanso
        if (this.totalHorasAsignadas >= 2) {
            this.hayDescanso = true;
        }
    }
    
    // Método para ordenar tareas por prioridad
    ordenarTareasPorPrioridad() {
        // Ciclo de ordenamiento (algoritmo de burbuja)
        for (let i = 0; i < this.tareas.length - 1; i++) {
            for (let j = 0; j < this.tareas.length - i - 1; j++) {
                // Condicional: Comparar prioridades
                if (this.tareas[j].prioridad > this.tareas[j + 1].prioridad) {
                    // Asignación: Intercambiar tareas
                    const temp = this.tareas[j];
                    this.tareas[j] = this.tareas[j + 1];
                    this.tareas[j + 1] = temp;
                }
            }
        }
    }
    
    // Método para generar recomendaciones
    generarRecomendaciones() {
        const recomendaciones = [];
        
        // Condicional: Recomendación de descansos
        if (this.hayDescanso) {
            recomendaciones.push(
                "Toma descansos de 10-15 minutos cada 2 horas para mantener la concentración."
            );
        }
        
        // Condicional: Carga alta de estudio
        if (this.totalHorasAsignadas >= 6) {
            recomendaciones.push(
                "Tienes una carga alta de estudio. Asegúrate de hidratarte y alimentarte bien."
            );
        }
        
        // Condicional: Tiempo adicional disponible
        if (this.totalHorasAsignadas < this.horasDisponibles * 0.5) {
            recomendaciones.push(
                "Tienes tiempo adicional disponible. Considera adelantar otras tareas o repasar."
            );
        }
        
        return recomendaciones;
    }
    
    // Método para mostrar el resumen
    mostrarResumen() {
        console.log("\n==========================================");
        console.log("  RESUMEN DE TU PLAN DE ESTUDIO");
        console.log("==========================================\n");
        
        // Ciclo: Mostrar cada tarea
        for (let i = 0; i < this.tareas.length; i++) {
            const tarea = this.tareas[i];
            console.log(`Tarea ${i + 1}: ${tarea.nombre}`);
            console.log(`  Prioridad: ${tarea.obtenerTextoPrioridad()}`);
            console.log(`  Horas asignadas: ${tarea.horasAsignadas}h de ${tarea.horasRequeridas}h requeridas`);
            
            // Condicional: Verificar si la tarea está completa
            if (tarea.horasAsignadas < tarea.horasRequeridas) {
                const pendiente = tarea.horasRequeridas - tarea.horasAsignadas;
                console.log(`  ⚠ Quedan ${pendiente}h pendientes`);
            } else {
                console.log(`  ✓ Tarea completa en el plan`);
            }
            console.log("");
        }
        
        console.log("==========================================");
        console.log(`Total de horas planificadas: ${this.totalHorasAsignadas}h`);
        console.log(`Horas libres restantes: ${this.horasDisponibles - this.totalHorasAsignadas}h`);
        console.log("==========================================\n");
        
        // Mostrar recomendaciones
        const recomendaciones = this.generarRecomendaciones();
        if (recomendaciones.length > 0) {
            console.log("RECOMENDACIONES:");
            // Ciclo: Mostrar cada recomendación
            for (let i = 0; i < recomendaciones.length; i++) {
                console.log(`${i + 1}. ${recomendaciones[i]}`);
            }
            console.log("");
        }
    }
}

// ============== FUNCIÓN PRINCIPAL DEL PROGRAMA ==============
function ejecutarPlanificador() {
    console.log("==========================================");
    console.log("  PLANIFICADOR DE ESTUDIO DIARIO");
    console.log("==========================================\n");
    
    // Crear instancia del planificador
    const planificador = new PlanificadorEstudioDiario();
    
    // Configurar horas disponibles
    const horasDisponibles = 8; // Este valor vendría de entrada del usuario
    planificador.configurarHorasDisponibles(horasDisponibles);
    console.log(`Horas disponibles para estudiar: ${horasDisponibles}h\n`);
    
    // Agregar tareas (estos datos vendrían de entrada del usuario)
    console.log("Agregando tareas al planificador...\n");
    
    // Tarea 1
    planificador.agregarTarea(
        "Elementos de Teorías de la Computación",
        3,      // horas requeridas
        1,      // días para entrega
        "Alta"  // dificultad
    );
    
    // Tarea 2
    planificador.agregarTarea(
        "Programación Orientada a Objetos",
        2.5,
        3,
        "Media"
    );
    
    // Tarea 3
    planificador.agregarTarea(
        "Bases de Datos",
        2,
        7,
        "Baja"
    );
    
    // Tarea 4
    planificador.agregarTarea(
        "Estadística",
        1.5,
        2,
        "Media"
    );
    
    // Ordenar tareas por prioridad
    planificador.ordenarTareasPorPrioridad();
    
    // Mostrar resumen del plan
    planificador.mostrarResumen();
    
    // Verificar si todas las tareas se completaron
    let tareasPendientes = 0;
    
    // Ciclo: Contar tareas incompletas
    for (let i = 0; i < planificador.tareas.length; i++) {
        if (planificador.tareas[i].horasAsignadas < planificador.tareas[i].horasRequeridas) {
            tareasPendientes++;
        }
    }
    
    // Condicional: Mensaje final según resultado
    if (tareasPendientes > 0) {
        console.log(`⚠ ADVERTENCIA: Hay ${tareasPendientes} tarea(s) con tiempo insuficiente.`);
        console.log("Considera redistribuir el tiempo o estudiar mañana.\n");
    } else {
        console.log("✓ ¡Excelente! Todas las tareas caben en tu horario de estudio.\n");
    }
    
    console.log("==========================================");
}

// ============== EJECUCIÓN DEL PROGRAMA ==============
ejecutarPlanificador();

/**
 * ELEMENTOS DEL ALGORITMO IMPLEMENTADOS:
 * 
 * CONDICIONALES:
 * - if simple (líneas 23-31)
 * - if-else (líneas 58-68)
 * - if anidados (líneas 33-37)
 * - Múltiples condicionales en métodos de validación y recomendaciones
 * 
 * CICLOS:
 * - for tradicional (líneas 97-106, 128-137, 150-154, 199-205)
 * - while para validación (línea 53)
 * 
 * ASIGNACIONES:
 * - Variables simples (líneas 16, 24, 60, etc.)
 * - Propiedades de objetos (líneas 9-13, 66)
 * - Operaciones aritméticas (líneas 36, 61, 67)
 * - Asignaciones con operadores compuestos (línea 62)
 * 
 * TOMA DE DECISIONES:
 * - Cálculo de prioridad automático
 * - Asignación inteligente de tiempo
 * - Generación de recomendaciones personalizadas
 * - Ordenamiento por prioridad
 * 
 */
