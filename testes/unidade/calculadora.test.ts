import { describe, expect, it } from "vitest";
import { calcular, EXEMPLO, lerNumero, validar } from "../../src/nucleo/calculadora";

const base = { ...EXEMPLO, remuneracao: 6000, horasMes: 160, faturavel: 50, impostos: 10, comissao: 10, ferramentas: 300, infraestrutura: 100, reserva: 10, margem: 20, horasProjeto: 10 };

describe("calculadora", () => {
  it("chega aos valores calculados à mão", () => {
    const r = calcular(base)!;
    // 6400 ÷ (80 h × 0,8) = 100; 100 × 1,1 × 1,2 = 132
    expect(r.horasFaturaveis).toBe(80);
    expect(r.horaMinima).toBeCloseTo(100, 6);
    expect(r.horaSugerida).toBeCloseTo(132, 6);
    expect(r.brutoMensal).toBeCloseTo(10560, 6);
    expect(r.liquidoMensal).toBeCloseTo(10560 * 0.8 - 400, 6);
    expect(r.projetoBruto).toBeCloseTo(1320, 6);
    expect(r.projetoLiquido).toBeCloseTo(1056, 6);
  });

  it("a hora mínima paga exatamente a remuneração desejada", () => {
    const r = calcular({ ...base, reserva: 0, margem: 0 })!;
    expect(r.horaSugerida).toBeCloseTo(r.horaMinima, 6);
    expect(r.liquidoMensal).toBeCloseTo(6000, 6);
  });

  it("recusa parâmetros que não fecham", () => {
    expect(calcular({ ...base, impostos: 60, comissao: 40 })).toBeNull();
    expect(calcular({ ...base, horasMes: 0 })).toBeNull();
    expect(calcular({ ...base, remuneracao: Number.NaN })).toBeNull();
    expect(validar({ ...base, faturavel: 120 })).toEqual(["faturavel"]);
  });

  it("lê números no formato brasileiro", () => {
    expect(lerNumero("1.234,56")).toBe(1234.56);
    expect(lerNumero("5.000")).toBe(5000);
    expect(lerNumero("5.45")).toBe(5.45);
    expect(lerNumero("0,5")).toBe(0.5);
    for (const ruim of ["", "abc", "-5", "1e9", "1,2,3"]) expect(lerNumero(ruim)).toBeNaN();
  });
});
