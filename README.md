# TeamCoach

Aplicación web académica para el diagnóstico y orientación de equipos de trabajo, desarrollada con Vue 3, TypeScript, Pinia, Vue Router y Tailwind CSS.

## Requisitos

- Node.js 20.19 o superior
- npm 10 o superior

## Instalación

```bash
npm install
npm run dev
```

Para verificar la versión de producción:

```bash
npm run typecheck
npm run build
npm run preview
```

## Alcance incluido

- Captura de datos generales del equipo.
- Instrumento de 35 preguntas dividido en 7 módulos.
- Validación de todas las respuestas.
- Persistencia local automática mediante `localStorage`.
- Indicadores por módulo y resultado general.
- Fortalezas, áreas de oportunidad y recomendaciones fundamentadas.
- Reporte imprimible y opción para iniciar un diagnóstico nuevo.

## Escala utilizada

Cada pregunta se responde del 1 al 5: Nunca, Casi nunca, Algunas veces, Casi siempre y Siempre. Los resultados se expresan como porcentaje.

| Porcentaje | Interpretación |
| --- | --- |
| 0-39 % | Área crítica |
| 40-59 % | En desarrollo |
| 60-79 % | Nivel favorable |
| 80-100 % | Fortaleza |

La aplicación es una herramienta académica de orientación. No es una prueba psicológica ni sustituye la evaluación de un profesional.

## Estructura principal

```text
src/
├── components/       Componentes reutilizables
├── data/             Preguntas y recomendaciones
├── router/           Rutas de la aplicación
├── services/         Algoritmo del diagnóstico
├── stores/           Estado global con Pinia
├── types/            Interfaces de TypeScript
└── views/            Pantallas principales
```
