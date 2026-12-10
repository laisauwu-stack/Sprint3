const HEX_VALIDO = /^#([0-9a-fA-F]{6})$/;

function obtenerCanales(hex: string): number[] {
  const coincidencia = hex.match(HEX_VALIDO);

  if (!coincidencia) {
    throw new Error(`Color hexadecimal inválido: ${hex}`);
  }

  const valor = coincidencia[1];

  return [
    parseInt(valor.slice(0, 2), 16) / 255,
    parseInt(valor.slice(2, 4), 16) / 255,
    parseInt(valor.slice(4, 6), 16) / 255,
  ];
}

function linealizar(canal: number): number {
  return canal <= 0.04045
    ? canal / 12.92
    : Math.pow((canal + 0.055) / 1.055, 2.4);
}

export function luminancia(hex: string): number {
  const [rojo, verde, azul] = obtenerCanales(hex);

  return (
    0.2126 * linealizar(rojo) +
    0.7152 * linealizar(verde) +
    0.0722 * linealizar(azul)
  );
}

export function contraste(color1: string, color2: string): number {
  const luminancia1 = luminancia(color1);
  const luminancia2 = luminancia(color2);

  const mayor = Math.max(luminancia1, luminancia2);
  const menor = Math.min(luminancia1, luminancia2);

  return Number(((mayor + 0.05) / (menor + 0.05)).toFixed(2));
}

export function cumpleAA(
  texto: string,
  fondo: string,
  grande = false
): boolean {
  const luminanciaTexto = luminancia(texto);
  const luminanciaFondo = luminancia(fondo);

  const mayor = Math.max(luminanciaTexto, luminanciaFondo);
  const menor = Math.min(luminanciaTexto, luminanciaFondo);

  const razon = (mayor + 0.05) / (menor + 0.05);
  const minimo = grande ? 3 : 4.5;

  return razon >= minimo;
}
