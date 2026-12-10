# Evidencias de NEXO

Cada tema necesita implementación y prueba. Este archivo no es una calificación.

## Módulo 3 · Gestores de paquetes

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Primer proyecto React y Vite

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · TypeScript profundizado

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Funciones flecha y anónimas

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Recorrer arrays y objetos

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Spread y rest

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · JavaScript moderno

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Funciones síncronas y asíncronas

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Hooks desde cero

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Gestión de estado global

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Formatos de intercambio

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Componentes UI modernos

Archivo y símbolo: `packages/estilos/primitivos.css` y `packages/estilos/semanticos.css`; tokens primitivos en `:root` y tema `.tema-formacion`.
Prueba o captura: comprobación del navegador completada para los tokens semánticos y el tema de formación.
Qué aprendí: separar tokens primitivos y semánticos permite conservar una sola implementación de los componentes. Los primitivos guardan los valores de la paleta y los semánticos expresan su función (fondo, texto, acento o borde). El tema de formación solo sobrescribe el acento, su estado hover y el foco con tonos dorados; los demás estilos se heredan, sin duplicar reglas ni componentes.
Pendiente: aplicar los tokens a los demás componentes y verificar su integración.

## Módulo 3 · Tooling y flujo de desarrollo

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 3 · Testing frontend

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Meta-frameworks

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Arquitecturas de rendering

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Servicios web

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · REST API

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Autenticación y autorización

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · Formularios complejos

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · APIs type-safe

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 5 · GraphQL

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Reactividad y signals

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · WebAssembly

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Performance web

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Desarrollo asistido por IA

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · CI/CD y DevOps

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Despliegue en producción

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 6 · Profesionalización frontend

Archivo y símbolo:
Prueba o captura:
Qué aprendí:
Pendiente:

## Módulo 4 · Escalas de texto, espacio y movimiento

Archivo y símbolo: `packages/estilos/escalas.css`; tokens de tipografía, títulos fluidos, espaciado, radios, sombras, anchos y movimiento.
Prueba o captura: comprobación del navegador completada por el usuario con casos controlados.
Qué aprendí: centralizar las escalas de diseño permite reutilizar medidas consistentes y ajustar tipografía, espacios, profundidad y transiciones desde variables CSS.
Pendiente: integrar las escalas en los demás componentes y verificar esa integración cuando corresponda.

## Módulo 4 · Estilos base globales

Archivo y símbolo: `packages/estilos/base.css`; estilos globales de `body`, encabezados, foco visible y clases reutilizables `.kicker`, `.boton-primario` y `.superficie`.
Prueba o captura: comprobación del navegador completada por el usuario con casos controlados.
Qué aprendí: los estilos base conectan los tokens semánticos y las escalas con la interfaz, mantienen un modelo de caja consistente, mejoran el foco visible y respetan la preferencia del usuario por reducir el movimiento.
Pendiente: integrar los estilos base en los demás componentes y verificar esa integración cuando corresponda.

## Módulo 4 · Contraste comprobable de la paleta

Archivo y símbolo: `packages/estilos/contraste.ts`; funciones `luminancia`, `contraste` y `cumpleAA`. Pruebas en `tests/contraste.test.ts` con Vitest.
Prueba o captura: comprobación del navegador completada por el usuario; se añadieron pruebas automatizadas para pares de la paleta, hexadecimal inválido, texto grande y simetría del contraste. La ejecución local de Vitest queda pendiente de verificación.
Qué aprendí: WCAG calcula la luminancia relativa linealizando cada canal sRGB y ponderando rojo, verde y azul. La razón de contraste compara la luminancia mayor y menor con el ajuste de 0.05. AA exige 4.5:1 para texto normal y 3:1 para texto grande.
Decisión de accesibilidad: el borde normal `#304243` sobre el fondo `#0c181a` alcanza solo 1.71:1, por debajo del contraste 3:1 recomendado para identificar componentes y límites de controles. Por eso los campos deben usar `--color-borde-fuerte` (`#6d897a`), que alcanza 4.74:1 sobre ese fondo.
Pendiente: ejecutar `npm test` en el entorno local e integrar la comprobación donde se consuman los tokens.

## Módulo 4 · Componentes que solo usan tokens

Archivo y símbolo: `apps/web/components/TarjetaHeroe.module.css`; clases `.tarjeta`, `.seleccionada`, `.cuerpo`, `.rol` y `.nombre`. Integración en `TarjetaHeroe.tsx` con `EnlaceHeroe`, `useEquipo` y la clase global `.boton-primario`.
Prueba o captura: comprobación del navegador completada por el usuario para los estilos del módulo CSS; captura visual pendiente de adjuntar.
Qué aprendí: los módulos CSS aíslan los estilos de cada componente y los tokens mantienen coherentes superficie, bordes, acento, tipografía, espacios, elevación y movimiento. La selección hereda el acento del tema activo y la animación respeta `prefers-reduced-motion`.
Pendiente: aplicar el mismo criterio a los demás componentes y adjuntar una captura de la tarjeta integrada.
