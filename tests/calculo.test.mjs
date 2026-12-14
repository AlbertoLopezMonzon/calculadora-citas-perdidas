import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularCitasPerdidas, formatearEuros, parseNumero } from '../assets/calculo.js';

test('calcula citas e ingreso en riesgo con semanas por mes 52/12', () => {
  const resultado = calcularCitasPerdidas({
    consultasSemana: 6,
    porcentajeCita: 40,
    precioMedio: 45,
    precioPlan: 39,
  });

  assert.equal(resultado.ok, true);
  assert.ok(Math.abs(resultado.citasPerdidasMes - 10.4) < 1e-9);
  assert.ok(Math.abs(resultado.ingresoRiesgoMes - 468) < 1e-9);
  assert.ok(Math.abs(resultado.ingresoRiesgoAnio - 5616) < 1e-9);
  assert.equal(resultado.citasParaCubrirPlan, 1);
});

test('redondea hacia arriba las citas necesarias para cubrir el plan', () => {
  const resultado = calcularCitasPerdidas({
    consultasSemana: 1,
    porcentajeCita: 10,
    precioMedio: 30,
    precioPlan: 39,
  });

  assert.equal(resultado.citasParaCubrirPlan, 2);
});

test('acepta coma decimal y símbolos habituales', () => {
  assert.equal(parseNumero('45,50'), 45.5);
  assert.equal(parseNumero(' 39 € '), 39);
  assert.equal(parseNumero('40 %'), 40);
  assert.equal(parseNumero('1.234,56'), 1234.56);
});

test('valida rangos y valores no numéricos', () => {
  const resultado = calcularCitasPerdidas({
    consultasSemana: -1,
    porcentajeCita: 101,
    precioMedio: NaN,
    precioPlan: 39,
  });

  assert.equal(resultado.ok, false);
  assert.match(resultado.errores.consultasSemana, /entre 0 y 10000/);
  assert.match(resultado.errores.porcentajeCita, /entre 0 y 100/);
  assert.match(resultado.errores.precioMedio, /número válido/);
});

test('con precio medio cero no inventa citas para cubrir el plan', () => {
  const resultado = calcularCitasPerdidas({
    consultasSemana: 5,
    porcentajeCita: 50,
    precioMedio: 0,
    precioPlan: 39,
  });

  assert.equal(resultado.ok, true);
  assert.equal(resultado.ingresoRiesgoMes, 0);
  assert.equal(resultado.citasParaCubrirPlan, null);
});

test('formatea euros en español', () => {
  assert.match(formatearEuros(1234.5), /1234,50\s€|1\.234,50\s€/);
});
