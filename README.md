<div align="center">

# LibreCorsa for Chromebooks

**Fork de LibreCorsa adaptado para ofrecer una experiencia más fluida en Chromebooks y equipos modestos.**

[![Deploy en Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL2-white?logo=threedotjs)](https://threejs.org/)
[![Licencia](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)

</div>

---

## ¿Qué es este proyecto?

Este repositorio contiene una versión modificada de **[LibreCorsa](https://github.com/librecorsa/librecorsa)**, un simulador de conducción y carreras que funciona directamente en el navegador mediante WebGL.

El objetivo de este fork es mejorar la experiencia en **Chromebooks y dispositivos con recursos limitados**, manteniendo el juego original reconocible y conservando sus contenidos.

- Simulación de conducción y físicas de vehículos.
- Coches, circuitos, variantes y recursos gráficos del proyecto LibreCorsa.
- Renderizado 3D con Three.js y WebGL.
- Controles mediante teclado, mando y dispositivos compatibles.
- Funciones de carrera, telemetría y opciones de configuración.
- Ajustes de rendimiento orientados a equipos modestos.

> Este proyecto es un fork independiente y no es una versión oficial de LibreCorsa. Se mantiene el reconocimiento a sus autores y colaboradores originales.

## Jugar

La versión web se publica mediante **Vercel** desde la rama `main`.

- **Repositorio:** [Itur3n/librecorsa-for-chromebooks](https://github.com/Itur3n/librecorsa-for-chromebooks)
- **Proyecto original:** [librecorsa/librecorsa](https://github.com/librecorsa/librecorsa)
- **Web oficial del proyecto original:** [librecorsa.org](https://librecorsa.org/)

Si el despliegue de Vercel está conectado al repositorio, cada actualización de `main` puede generar un nuevo despliegue según la configuración del proyecto.

## Rendimiento en Chromebook

Este fork incorpora ajustes destinados a reducir la carga gráfica y mantener una experiencia estable en hardware limitado.

Algunos principios de optimización:

- Priorizar una configuración gráfica ligera en equipos modestos.
- Evitar trabajo innecesario por fotograma.
- Mantener la carga de recursos bajo demanda cuando sea posible.
- Adaptar la calidad visual al rendimiento disponible.
- Conservar los modelos, sonidos, coches y circuitos originales; optimizar no significa eliminarlos ni sustituirlos.

La fluidez real depende del Chromebook, su GPU, la memoria disponible, el navegador y el circuito seleccionado. No se garantiza una tasa de fotogramas idéntica en todos los dispositivos.

## Coches, circuitos y recursos

El catálogo del juego puede incluir recursos alojados fuera de este repositorio. La configuración actual de despliegue utiliza el contenido alojado por el proyecto original para determinadas rutas de coches y circuitos.

Esto es importante al trabajar en el proyecto:

- No borres carpetas de recursos pensando que son duplicados sin comprobar antes cómo se cargan.
- No elimines reglas de `.gitignore` relacionadas con `public/cars`, `public/tracks` o `public/music` sin revisar el sistema de contenido alojado.
- No sustituyas modelos, texturas, sonidos ni circuitos por versiones simplificadas como solución de rendimiento.
- Los cambios de rendimiento deben centrarse en el código y en la carga/renderizado, no en recortar el catálogo.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| Next.js 16 | Aplicación web y exportación estática |
| React 19 | Interfaz |
| Three.js | Gráficos 3D y WebGL |
| TypeScript | Código y tipado |
| Tailwind CSS 4 | Estilos |
| Cloudflare | Servicios y recursos remotos utilizados por el proyecto original |
| Vercel | Despliegue de esta versión web |

## Ejecutar en local

### Requisitos

- Node.js compatible con Next.js 16 (20.9 o posterior).
- npm.
- Un navegador moderno con WebGL habilitado.

### Instalación

```bash
git clone https://github.com/Itur3n/librecorsa-for-chromebooks.git
cd librecorsa-for-chromebooks
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Compilar

```bash
npm run typecheck
npm run build
```

La compilación estática genera el sitio en `out/`.

### Comandos útiles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción |
| `npm run typecheck` | Comprueba los tipos de TypeScript |
| `npm run verify` | Ejecuta las suites de verificación del proyecto |
| `npm run compress-tracks` | Comprime los modelos GLB de circuitos disponibles localmente |

Hay otros comandos especializados definidos en `package.json`. Antes de ejecutar herramientas de importación, conversión o publicación de recursos, consulta sus instrucciones y comprueba qué archivos modifican.

## Despliegue en Vercel

El repositorio incluye `vercel.json`. La configuración está preparada para:

- Ejecutar `npm run build`.
- Publicar el directorio `out`.
- Activar el contenido alojado mediante `NEXT_PUBLIC_HOSTED_CONTENT=1`.
- Enviar las rutas de determinados coches y circuitos al alojamiento de recursos del proyecto original.

**No cambies el directorio de salida ni elimines estas reglas de reescritura sin probar antes la carga de coches y circuitos.** Una compilación correcta no garantiza por sí sola que los recursos remotos estén disponibles.

## Estructura general

| Ruta | Contenido |
| --- | --- |
| `src/` | Aplicación, interfaz, simulación y lógica del juego |
| `public/` | Archivos estáticos y recursos incluidos localmente |
| `scripts/` | Herramientas de desarrollo, verificación y procesamiento de recursos |
| `docs/` | Documentación técnica |
| `cloudflare/` | Integraciones y componentes del entorno Cloudflare heredados del proyecto |
| `launcher/` | Herramientas del lanzador de escritorio heredadas del proyecto original |
| `vercel.json` | Configuración de compilación y publicación en Vercel |

## Criterios para contribuir

1. **Conservar el juego:** no alterar las físicas, el comportamiento de los vehículos ni la conducción salvo que el cambio lo requiera expresamente.
2. **Conservar el catálogo:** no retirar coches, circuitos, variantes, modelos, texturas o sonidos para ganar rendimiento.
3. **Probar antes de publicar:** ejecutar las comprobaciones pertinentes y verificar que el juego arranca y que se pueden cargar coches y circuitos.
4. **Optimizar con criterio:** priorizar mejoras medibles en carga, memoria, renderizado y estabilidad.
5. **Evitar cambios innecesarios:** no añadir dependencias si la funcionalidad puede resolverse con las herramientas existentes.
6. **Respetar las atribuciones:** mantener los créditos y las licencias de los autores originales y de los recursos de terceros.

## Créditos y licencia

LibreCorsa es el proyecto original de sus autores y colaboradores: [repositorio oficial](https://github.com/librecorsa/librecorsa).

Este fork conserva los avisos de licencia y atribución incluidos en el proyecto original. Consulta [LICENSE](LICENSE), [CREDITS.md](CREDITS.md) y los avisos de cada recurso para conocer las condiciones aplicables. Los modelos, sonidos y otros contenidos pueden tener licencias distintas de la del código.

---

<div align="center">

**LibreCorsa for Chromebooks** · Fork independiente, no oficial.

</div>
