import { describe, expect, it } from "vitest";
import { cumpleAA, contraste, luminancia } from "../packages/estilos/contraste";

describe("contraste WCAG de la paleta NEXO", () => {
  it("calcula 21 para negro y blanco en cualquier orden", () => {
    expect(contraste("#000000", "#ffffff")).toBe(21);
    expect(contraste("#ffffff", "#000000")).toBe(21);
  });

  it("calcula el contraste de texto, texto suave y texto tenue sobre superficie", () => {
    expect(contraste("#eef1e8", "#142426")).toBe(14.03);
    expect(contraste("#c0d0c6", "#142426")).toBe(9.98);
    expect(contraste("#a4b5b3", "#142426")).toBe(7.51);

    expect(cumpleAA("#eef1e8", "#142426")).toBe(true);
    expect(cumpleAA("#c0d0c6", "#142426")).toBe(true);
    expect(cumpleAA("#a4b5b3", "#142426")).toBe(true);
  });

  it("comprueba el acento lima sobre el fondo", () => {
    expect(contraste("#c9ee85", "#0c181a")).toBe(13.82);
    expect(cumpleAA("#c9ee85", "#0c181a")).toBe(true);
  });

  it("comprueba texto oscuro sobre acento lima y oro", () => {
    expect(cumpleAA("#142320", "#c9ee85")).toBe(true);
    expect(cumpleAA("#142320", "#dfc48a")).toBe(true);
  });

  it("distingue texto normal de texto grande", () => {
    expect(cumpleAA("#777777", "#ffffff")).toBe(false);
    expect(cumpleAA("#777777", "#ffffff", true)).toBe(true);
  });

  it("rechaza colores hexadecimales inválidos", () => {
    expect(() => luminancia("c9ee85")).toThrow(Error);
    expect(() => luminancia("#abc")).toThrow(Error);
    expect(() => contraste("#000000", "blanco")).toThrow(Error);
  });

  it("detecta que el borde normal no alcanza el contraste de interfaz y el fuerte sí", () => {
    expect(contraste("#304243", "#0c181a")).toBe(1.71);
    expect(contraste("#6d897a", "#0c181a")).toBe(4.74);
  });
});
