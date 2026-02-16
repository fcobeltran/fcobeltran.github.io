# Peso padrón aplicado a cotización y facturación

**Contexto**  
Sistema ERP/logística existente donde la facturación depende del peso declarado por los clientes y debe ser consistente desde la cotización hasta el cobro final.

**Problema**  
Cuando el peso real era bajo, el margen se erosionaba y aparecían disputas: algunos equipos usaban pesos mínimos distintos y otros facturaban con el peso real. Se requería un peso padrón (mínimo facturable) aplicado de forma uniforme en todo el flujo.

**Restricciones**  
- La regla debía convivir con tarifas vigentes sin romper historiales.  
- Misma lógica en cotización y facturación para evitar diferencias.  
- Sin exponer datos sensibles; cambios en ambientes controlados con QA previo.

**Enfoque**  
- Incorporé una etapa de normalización de peso: si el peso real < umbral de rentabilidad, se usa el peso padrón configurado.  
- Alineé UI de cotización y proceso de facturación para reutilizar la misma función de cálculo.  
- Documenté la decisión en los contratos de servicio internos para reducir ambigüedad en operaciones y soporte.

**Lo entregado**  
- Regla de peso padrón parametrizable (mínimo facturable) aplicada en la ruta de cálculo usada por cotización y factura.  
- Validación y mensajería al usuario para mostrar qué peso se usó y por qué.  
- Logs de auditoría para rastrear entradas/salidas y peso resultante.

**Calidad y gestión de riesgo**  
- Casos de prueba con matrices de pesos (por debajo/en/por encima del umbral) y redondeos.  
- Feature flag para habilitar gradualmente y rollback rápido.  
- Revisiones QA en ambiente controlado con datos semilla y comparación contra valores esperados.

**Resultado**  
Margen protegido en envíos ligeros, menos disputas entre cotización y factura, y trazabilidad clara de la regla aplicada.

**Habilidades demostradas**  
Diseño de reglas de negocio, reutilización de lógica entre módulos, pruebas determinísticas, flags y trazabilidad.
