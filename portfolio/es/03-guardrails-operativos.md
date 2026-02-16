# Guardrails operativos en ERP

**Contexto**  
ERP existente donde ciertas capturas de datos (guías, órdenes, montos) alimentan procesos operativos y financieros. Había riesgo de que datos mal formados ingresaran a la cadena.

**Problema**  
Se filtraban entradas con guías duplicadas, decimales excesivos o formatos inconsistentes, generando reprocesos y posibles impactos financieros.

**Restricciones**  
- No cambiar los puntos de integración externos; las validaciones debían insertarse donde el flujo ya existía.  
- Evitar ruido excesivo en alertas; priorizar bloqueos deterministas.  
- QA previo en ambiente controlado con ejemplos reales anonimizados.

**Enfoque**  
- Añadí validaciones en la capa de entrada del ERP: detección de guías duplicadas, límites de decimales y chequeos de formato.  
- Para fallos, bloqueé la transacción y devolví mensajes claros al usuario/operador.  
- Registré eventos de validación para seguimiento por operaciones/soporte.

**Lo entregado**  
- Conjunto de reglas aplicadas antes de persistir: duplicidad de guías, tope de decimales, formato básico.  
- Mensajería de error estandarizada para el front interno.  
- Logs de validación para auditoría y soporte.

**Calidad y gestión de riesgo**  
- Casuística de prueba con datos duplicados y formatos inválidos; pruebas de no-regresión con datos válidos.  
- Despliegue tras QA con monitoreo cercano y posibilidad de revertir a modo permisivo temporal si era necesario.  
- Revisión de ruido de errores para ajustar mensajes y umbrales.

**Resultado**  
Menos reprocesos, menor riesgo de inconsistencias financieras y detección temprana de capturas incorrectas.

**Habilidades demostradas**  
Validaciones en sistemas existentes, manejo de errores de usuario, hardening operativo, trazabilidad de eventos.
