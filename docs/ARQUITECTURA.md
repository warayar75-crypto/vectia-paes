# Arquitectura conceptual de Vectia

## Plataforma web
Dirigida a docente, coordinación PAES y administración. Gestiona resultados, habilidades, agrupamientos, intervenciones, hitos, reportes y permisos.

## Aplicación móvil
Dirigida al estudiante. Presenta resultados resumidos, semáforo de habilidades, ruta semanal, microactividades, retroalimentación y progreso.

## Integración propuesta
Web y móvil comparten autenticación, roles, reglas de negocio, API, base de datos, analítica, recursos, notificaciones y auditoría. La API centraliza validación y evita acceso directo de las interfaces a la persistencia.

Flujo: Ensayo -> importación/registro -> diagnóstico por habilidad -> decisión docente -> intervención -> ruta móvil -> práctica -> reevaluación -> comparación entre hitos.
