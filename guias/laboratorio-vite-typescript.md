# Laboratorio Vite y TypeScript

## Ejecutar el laboratorio

Desde la raíz del repositorio:

```bash
npm install
npm run dev
```

Vite sirve el laboratorio configurado en `labs/vite`. Edita un título o componente y guarda el archivo: HMR actualiza el módulo en el navegador sin reconstruir toda la aplicación ni perder innecesariamente el estado.

## Build de producción

```bash
npm run typecheck
npm run build
```

TypeScript comprueba los tipos con `tsc --noEmit`. Después Vite/Rolldown empaqueta los módulos, optimiza los recursos y genera los archivos estáticos en `dist`. El servidor de desarrollo prioriza la rapidez y la actualización incremental; el build produce recursos optimizados para desplegar.

## Tipos y validación en runtime

`Heroe` y `EstadoCarga<T>` son contratos estáticos compartidos desde `packages/dominio`. La unión discriminada permite representar carga, error y éxito sin estados incompatibles. El parámetro genérico `T` permite reutilizar el estado para distintos datos.

TypeScript desaparece al ejecutar JavaScript, por eso el tipo declarado no valida una respuesta HTTP. `CatalogoSchema` de Zod comprueba en runtime el catálogo completo antes de guardarlo en el estado. `esObjeto` es un type guard que permite estrechar el tipo de un valor desconocido.

En pantalla, pulsa **Probar fixture inválido**. El fixture contiene un coste de texto, aunque el esquema exige un número. Zod rechaza la respuesta y la interfaz muestra el error. Pulsa **Reintentar catálogo real** para volver a cargar la API.

No se utiliza `any`: la respuesta de red se trata como `unknown` hasta validarla.
