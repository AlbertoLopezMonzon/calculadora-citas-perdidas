export const SEMANAS_POR_MES = 52 / 12;

export function parseNumero(valor) {
  if (typeof valor === 'number') return valor;
  if (typeof valor !== 'string') return NaN;
  const limpio = valor.trim().replace(/\s/g, '').replace(/€|%/g, '');
  if (!limpio) return NaN;
  // Acepta coma decimal (12,5) y también punto decimal (12.5).
  // Si aparecen ambos, el último se interpreta como separador decimal.
  let normalizado = limpio;
  if (limpio.includes(',') && limpio.includes('.')) {
    const ultimoComa = limpio.lastIndexOf(',');
    const ultimoPunto = limpio.lastIndexOf('.');
    if (ultimoComa > ultimoPunto) {
      normalizado = limpio.replace(/\./g, '').replace(',', '.');
    } else {
      normalizado = limpio.replace(/,/g, '');
    }
  } else if (limpio.includes(',')) {
    normalizado = limpio.replace(',', '.');
  }
  return Number(normalizado);
}

const REGLAS = {
  consultasSemana: { min: 0, max: 10000, etiqueta: 'consultas por semana sin atender' },
  porcentajeCita: { min: 0, max: 100, etiqueta: 'porcentaje que acaba en cita' },
  precioMedio: { min: 0, max: 100000, etiqueta: 'precio medio de cita' },
  precioPlan: { min: 0, max: 100000, etiqueta: 'precio del plan a comparar' },
};

export function validarEntradas(entradas) {
  const errores = {};
  for (const [campo, regla] of Object.entries(REGLAS)) {
    const valor = entradas?.[campo];
    if (!Number.isFinite(valor)) {
      errores[campo] = `Escribe un número válido para ${regla.etiqueta}.`;
    } else if (valor < regla.min || valor > regla.max) {
      errores[campo] = `El valor de ${regla.etiqueta} debe estar entre ${regla.min} y ${regla.max}.`;
    }
  }
  return errores;
}

export function calcularCitasPerdidas(entradas) {
  const errores = validarEntradas(entradas);
  if (Object.keys(errores).length > 0) {
    return { ok: false, errores };
  }

  const { consultasSemana, porcentajeCita, precioMedio, precioPlan } = entradas;
  const citasPerdidasMes = consultasSemana * SEMANAS_POR_MES * (porcentajeCita / 100);
  const ingresoRiesgoMes = citasPerdidasMes * precioMedio;
  const ingresoRiesgoAnio = ingresoRiesgoMes * 12;
  const citasParaCubrirPlan = precioMedio > 0 ? Math.ceil(precioPlan / precioMedio) : null;

  return {
    ok: true,
    errores: {},
    citasPerdidasMes,
    ingresoRiesgoMes,
    ingresoRiesgoAnio,
    citasParaCubrirPlan,
  };
}

export function formatearNumero(valor, decimales = 1) {
  return new Intl.NumberFormat('es-ES', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(valor);
}

export function formatearEuros(valor) {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(valor);
}
