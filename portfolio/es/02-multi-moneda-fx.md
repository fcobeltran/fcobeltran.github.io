# Conversión multi-moneda con criterio por periodo

**Contexto**  
ERP existente con flujos que pueden recibir montos en distintas divisas; el sistema opera principalmente en CLP pero hay tarifas, costos u órdenes en otras monedas.

**Problema**  
Si un valor no venía en CLP, debía convertirse. Distintos escenarios requerían criterios basados en periodo (ej. usar mínimo o máximo del periodo) para mantener consistencia entre cotización, operación e invoicing. Sin una regla clara, aparecían discrepancias y reprocesos.

**Restricciones**  
- No exponer proveedores ni credenciales de tasas.  
- Aplicar la misma conversión a lo largo del flujo (cotización → operación → factura).  
- QA en ambiente controlado para validaciones de redondeo y de criterios por periodo.

**Enfoque**  
- Añadí una capa de conversión que detecta montos no-CLP y elige la tasa según la política del escenario (mínimo o máximo del periodo).  
- Normalicé el tratamiento de precisión/escala para evitar variaciones por redondeo.  
- Documenté cuándo aplicar min vs. max y cómo registrar la tasa usada.

**Lo entregado**  
- Función de conversión reutilizable en cotización, operación e invoicing, con selección de tasa por política (min/max del periodo).  
- Campos explícitos para guardar monto original, moneda, tasa aplicada y resultado en CLP.  
- Mensajería en UI y logs para auditar qué criterio se aplicó.

**Calidad y gestión de riesgo**  
- Casos de prueba de conversión con escenarios min/max y bordes de redondeo.  
- Validación de frescura de tasa en QA antes de promover.  
- Flag de activación y rollback rápido a la lógica previa en caso de desvíos.

**Resultado**  
Flujos financieros consistentes, menos reprocesos por discrepancias de conversión y menor ruido en conciliación.

**Habilidades demostradas**  
Diseño multi-moneda en sistemas existentes, manejo de precisión, trazabilidad financiera, pruebas por escenario.
