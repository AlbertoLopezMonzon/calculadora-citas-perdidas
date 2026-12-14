import { calcularCitasPerdidas, formatearEuros, formatearNumero, parseNumero } from './calculo.js';

const campos = {
  consultasSemana: document.querySelector('#consultas'),
  porcentajeCita: document.querySelector('#porcentaje'),
  precioMedio: document.querySelector('#precio-medio'),
  precioPlan: document.querySelector('#precio-plan'),
};

const erroresEl = {
  consultasSemana: document.querySelector('#error-consultas'),
  porcentajeCita: document.querySelector('#error-porcentaje'),
  precioMedio: document.querySelector('#error-precio-medio'),
  precioPlan: document.querySelector('#error-precio-plan'),
};

const salida = {
  citasMes: document.querySelector('#citas-mes'),
  ingresoMes: document.querySelector('#ingreso-mes'),
  ingresoAnio: document.querySelector('#ingreso-anio'),
  citasPlan: document.querySelector('#citas-plan'),
  notaPlan: document.querySelector('#nota-plan'),
};

const ejemplos = {
  prudente: { consultasSemana: '3', porcentajeCita: '25', precioMedio: '35', precioPlan: '39' },
  medio: { consultasSemana: '6', porcentajeCita: '40', precioMedio: '45', precioPlan: '39' },
  alto: { consultasSemana: '12', porcentajeCita: '55', precioMedio: '60', precioPlan: '39' },
};

function actualizar() {
  const entradas = Object.fromEntries(
    Object.entries(campos).map(([clave, input]) => [clave, parseNumero(input.value)]),
  );
  const resultado = calcularCitasPerdidas(entradas);

  for (const [clave, input] of Object.entries(campos)) {
    const mensaje = resultado.errores[clave] ?? '';
    erroresEl[clave].textContent = mensaje;
    erroresEl[clave].hidden = !mensaje;
    input.setAttribute('aria-invalid', mensaje ? 'true' : 'false');
  }

  if (!resultado.ok) {
    salida.citasMes.textContent = '—';
    salida.ingresoMes.textContent = '—';
    salida.ingresoAnio.textContent = '—';
    salida.citasPlan.textContent = '—';
    salida.notaPlan.textContent = 'Corrige los campos marcados para ver el resultado.';
    return;
  }

  salida.citasMes.textContent = formatearNumero(resultado.citasPerdidasMes, 1);
  salida.ingresoMes.textContent = formatearEuros(resultado.ingresoRiesgoMes);
  salida.ingresoAnio.textContent = formatearEuros(resultado.ingresoRiesgoAnio);
  if (resultado.citasParaCubrirPlan === null) {
    salida.citasPlan.textContent = '—';
    salida.notaPlan.textContent = 'Con un precio medio de 0 € no se puede calcular.';
  } else {
    salida.citasPlan.textContent = formatearNumero(resultado.citasParaCubrirPlan, 0);
    salida.notaPlan.textContent = `Con citas de ${formatearEuros(entradas.precioMedio)} para cubrir ${formatearEuros(entradas.precioPlan)}.`;
  }
}

for (const input of Object.values(campos)) {
  input.addEventListener('input', actualizar);
}

document.querySelectorAll('[data-ejemplo]').forEach((boton) => {
  boton.addEventListener('click', () => {
    const ejemplo = ejemplos[boton.dataset.ejemplo];
    for (const [clave, valor] of Object.entries(ejemplo)) {
      campos[clave].value = valor;
    }
    actualizar();
  });
});

actualizar();
