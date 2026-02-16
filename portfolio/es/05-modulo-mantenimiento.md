# Módulo de mantenimiento (participación)

**Contexto**  
ERP existente al que se fueron agregando capacidades de mantenimiento: preventivos, órdenes de trabajo y visibilidad de costos/partes.

**Problema**  
La planificación preventiva era manual, las órdenes estaban dispersas y los costos/partes no quedaban trazados en un solo flujo.

**Restricciones**  
- Integrar en el modelo y UI existentes sin romper otros módulos.  
- Despliegue progresivo a grupos piloto con QA previo.  
- Auditoría de cambios en schedules y cierres de órdenes.

**Enfoque**  
- Colaboré en definir entidades y flujos: activos, planes preventivos, órdenes, partes y costos.  
- Ayudé a implementar la generación de órdenes preventivas (time/usage-based) y el flujo de OT (crear → asignar → ejecutar → cerrar) con validaciones básicas.  
- Añadí campos para registrar insumos y costos, manteniendo consistencia con el plan preventivo.

**Lo entregado**  
- Triggers de preventivos que crean órdenes según frecuencia y uso.  
- Estados y validaciones mínimas para el ciclo de órdenes, con mensajes claros en UI.  
- Captura de costos/partes en la orden y visibilidad básica de backlog.

**Calidad y gestión de riesgo**  
- Pruebas de flujos de OT en QA (creación, asignación, cierre) y generación programada sin duplicados.  
- Feature flags para habilitar por piloto y rollback rápido.  
- Datos semilla para validar planes y órdenes antes de liberar.

**Resultado**  
Mejor planificación preventiva, mayor trazabilidad de órdenes y mejor visibilidad de costos/partes en un solo flujo.

**Habilidades demostradas**  
Integración incremental en ERP, definición de flujos operativos, validaciones prácticas, coordinación con QA.
