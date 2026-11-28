-- BQ Tipo 4: ¿Qué carreras experimentan más ansiedad y estrés durante el semestre?
--
-- Cruza los check-ins (estado de ánimo) con la carrera que el estudiante
-- registra en su Perfil. Igual que resumen_actividad_departamento:
--   * solo usuarios con consentimiento_datos = true,
--   * nunca guarda IDs de usuario,
--   * solo expone grupos con 5 o más estudiantes distintos (k-anonimidad).

CREATE MATERIALIZED VIEW "resumen_animo_carrera" AS
SELECT
    d."id"                                   AS departamento_id,
    d."nombre"                               AS nombre_departamento,
    i."nombre"                               AS nombre_institucion,
    date_trunc('week', c."registrado_en")    AS semana,
    count(*)                                 AS total_chequeos,
    count(*) FILTER (WHERE e."nombre" = 'Ansioso')   AS chequeos_ansioso,
    count(*) FILTER (WHERE e."nombre" = 'Estresado') AS chequeos_estresado,
    count(DISTINCT c."usuario_id")           AS estudiantes
FROM "chequeos_animo" c
JOIN "estados_animo" e ON e."id" = c."estado_animo_id"
JOIN "usuarios" u      ON u."id" = c."usuario_id"
JOIN "departamentos" d ON d."id" = u."departamento_id"
JOIN "instituciones" i ON i."id" = d."institucion_id"
WHERE u."consentimiento_datos" = true
  AND u."eliminado_en" IS NULL
GROUP BY d."id", d."nombre", i."nombre", semana
HAVING count(DISTINCT c."usuario_id") >= 5;
