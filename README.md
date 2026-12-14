# Calculadora de citas perdidas

![Portada de la Calculadora de citas perdidas](assets/portada.svg)

Microherramienta gratuita para hacer una cuenta sencilla: si cada semana quedan consultas sin atender, ¿cuántas citas e ingresos podrían estar en riesgo según tus propias cifras?

**Demo prevista:** https://albertolopezmonzon.github.io/calculadora-citas-perdidas/

> Es una cuenta con tus cifras, no una previsión ni una promesa. No mide un negocio real ni garantiza recuperar citas o ingresos.

## Qué calcula

- Citas perdidas al mes.
- Ingreso en riesgo al mes y al año.
- Cuántas citas harían falta para cubrir el precio de un plan que tú indiques.

## Cómo funciona

Introduce:

1. Consultas por semana sin atender.
2. Porcentaje de consultas que acaba en cita.
3. Precio medio de una cita.
4. Precio del plan a comparar (39 € por defecto).

La fórmula principal es:

```text
citas perdidas/mes = consultas semanales × (52 ÷ 12) × porcentaje que acaba en cita
ingreso en riesgo/mes = citas perdidas/mes × precio medio
ingreso en riesgo/año = ingreso en riesgo/mes × 12
citas para cubrir el plan = redondeo hacia arriba(precio del plan ÷ precio medio)
```

Acepta coma decimal, por ejemplo `45,50`, y muestra los importes con formato español.

## Privacidad

Todo se calcula en el navegador. La herramienta no tiene backend, no hace peticiones de red, no guarda datos y no pide datos personales.

## Tecnologías

- HTML
- CSS
- JavaScript sin dependencias
- Pruebas de lógica con el ejecutor integrado de Node.js

## Ejecutar en local

Sirve la carpeta con cualquier servidor estático, por ejemplo `python3 -m http.server`, y abre la dirección local que indique.

Para ejecutar las pruebas:

```bash
node --test tests/calculo.test.mjs
```

## Estado

Proyecto educativo y gratuito, listo para publicar como sitio estático. La demo enlazada de reservas usa datos ficticios y no está conectada a WhatsApp ni a un calendario real.

## Licencia

MIT. Consulta el archivo [LICENSE](LICENSE).
