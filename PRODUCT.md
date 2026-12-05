# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Administrador**: gestiona talleres, usuarios y consulta la bitácora de acciones. Es quien prepara el registro antes y después de cada taller.
- **Docente**: consulta y opera el registro de los talleres que le corresponden, sin administrar usuarios.
- **Visitante sin cuenta**: consulta el sitio público de solo lectura (talleres programados y ejecuciones) sin registrarse.

Contexto de uso: personal de la actividad Creando Sabores, en escritorio y en el celular durante el
taller. El equipo del proyecto son tres estudiantes que además son los operadores reales del sistema.

## Product Purpose

Registrar, administrar y visualizar los talleres gastronómicos de la actividad Creando Sabores:
talleres, recetas en PDF, documentos, videos y la ejecución real de cada taller.

Existe porque el registro de la actividad vive hoy en documentos sueltos, y la ejecución (qué pasó
realmente en el taller, con cuántos participantes) se pierde o queda separada de la receta que se usó.

Éxito significa: cada requerimiento del SRS es demostrable en la aplicación y en sus pruebas, y el
registro de un taller queda completo desde la receta hasta lo que efectivamente ocurrió.

## Positioning

El sistema separa dos cosas que un gestor de contenidos mezcla: la **receta**, que es reutilizable y
pertenece a varios talleres (relación muchos a muchos, decidida contra el diagrama del SRS), y la
**ejecución**, que es el hecho puntual con fecha y participantes. Ese par receta reutilizable +
ejecución registrada es el mecanismo que otro gestor genérico no puede copiar sin su modelo de datos.

## Operating Context

- Proyecto académico de Analista Programador; el SRS v1.0 y la trazabilidad en
  `docs/requerimientos.md` son la vara de revisión con el tutor.
- Equipo de tres personas con tareas separadas por módulo (`odd/tasks/creando-sabores.md`).
- Se levanta con Docker Compose (Node 20, Express 4, EJS, PostgreSQL 16) o con PostgreSQL local.
- Las pruebas son de integración por HTTP real (`node:test`) y **borran el esquema `public`** de la
  base que reciben: siempre contra una base de pruebas.
- Idioma de la interfaz: español. Los mensajes de error dicen qué corregir.

## Capabilities and Constraints

Implementado: sesión con roles (administrador, docente), bitácora `auditoria`, panel principal con
totales y últimos ejecutados, alta/edición/baja de talleres con estado (planificado, en ejecución,
finalizado), sitio público de solo lectura.

Pendiente: recetas y su vínculo con talleres, ejecuciones, documentos PDF, videos, adaptabilidad/PWA,
CI y despliegue.

Fuera de alcance por el SRS: inscripción de participantes, asistencia, certificados, pagos e
inventario. No son huecos a llenar.

Restricciones técnicas confirmadas: CSS propio sin framework; subidas fuera de `public/` con tipo y
tamaño validados y nombre generado por el servidor; contraseñas con bcrypt (costo 10); sesión en base
con cookie `httpOnly`, `sameSite=lax` y `secure` en producción.

## Brand Commitments

Nombre: **Creando Sabores**. El material de la actividad pertenece a sus autores y la licencia es de
uso académico. La interfaz se refiere a talleres, recetas y ejecuciones con esa terminología, no con
términos de e-commerce ni de LMS.

## Evidence on Hand

- `docs/requerimientos.md`: requerimientos funcionales y no funcionales con su trazabilidad a código
  y prueba.
- `docs/modelo-datos.md`: modelo y la decisión de `receta_taller` contra el diagrama del SRS.
- `app/tests/`: pruebas de integración reales por HTTP.
- `app/src/schema.sql`: modelo completo.
- **Ausencias que el trabajo de diseño no debe inventar**: el repositorio no trae logotipo,
  fotografías de talleres, testimonios ni cifras de uso. Solo existe `app/public/css/estilos.css`.
  Cualquier marca gráfica o foto deberá venir del equipo o de la actividad, no fabricarse.

## Product Principles

1. El registro manda: si un dato no quedó registrado, no ocurrió. La interfaz prioriza completar el
   registro sobre cualquier efecto visual.
2. Reutilizar antes que duplicar: la receta se escribe una vez y se asocia a los talleres que la usan.
3. Lo público es de solo lectura y sin datos personales: el sitio abierto muestra talleres y
   ejecuciones, nunca usuarios ni nombres de participantes.
4. La trazabilidad es parte del producto: cada requerimiento debe poder señalarse en pantalla.
5. La pantalla se usa de pie, en un taller, muchas veces desde el celular: nada que dependa de
   precisión de ratón ni de texto minúsculo.

## Accessibility & Inclusion

Requerimiento del SRS: diseño adaptable a computador, tablet y celular, revisado a 390 px y a
1280 px. Formularios de una columna y mensajes en español que indican qué corregir.

Sin definir todavía (no inventar): nivel de conformidad WCAG exigido, soporte de lector de pantalla y
contraste objetivo. La tarea T9 cubre adaptabilidad, PWA y accesibilidad y está pendiente.
