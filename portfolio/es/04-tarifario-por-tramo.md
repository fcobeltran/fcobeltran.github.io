# Maestro de tarifas de rutas reutilizable en cotización

**Contexto**  
ERP de logística existente donde las rutas y parámetros de pricing (km, valores base, etc.) se ingresaban manualmente en cotización, generando variabilidad y tiempos largos.

**Problema**  
No había un maestro de tarifas por ruta reutilizable; cada cotización implicaba reingresar datos, aumentando riesgo de errores y falta de estandarización.

**Restricciones**  
- Convivir con tarifas ya cargadas sin romper registros históricos.  
- Reutilizar el maestro en el flujo actual de cotización sin cambios mayores de UX.  
- QA con datos semilla y validación de cálculos antes de liberar.

**Enfoque**  
- Creé un maestro de tarifas por ruta con parámetros clave (ej. km, valor base, ajustes) para ser referenciado desde la cotización.  
- Ajusté la lógica de cálculo para que primero consulte el maestro y solo pida insumos mínimos al usuario.  
- Añadí visibilidad de la versión de tarifa aplicada para trazabilidad.

**Lo entregado**  
- Catálogo/maestro de tarifas de rutas con campos parametrizables.  
- Integración de cotización para autocompletar valores desde el maestro y reducir entrada manual.  
- Mensajes en UI mostrando qué tarifa/versión se usó.

**Calidad y gestión de riesgo**  
- Pruebas de cálculo comparando resultados manuales vs. maestro.  
- Revisión QA con casos semilla y rutas frecuentes; flag para activar por segmentos de usuarios.  
- Mecanismo de rollback a la entrada manual si se detectaban desviaciones.

**Resultado**  
Cotizaciones más rápidas y consistentes, menos errores de digitación y pricing estandarizado por ruta.

**Habilidades demostradas**  
Normalización de catálogos en sistemas existentes, integración incremental, pruebas de regresión de cálculo, trazabilidad de tarifas.
