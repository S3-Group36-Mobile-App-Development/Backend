import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // --- Estados de ánimo (check-in diario) ---
  const estados = [
    { nombre: 'Feliz', orden: 1 },
    { nombre: 'Tranquilo', orden: 2 },
    { nombre: 'Ansioso', orden: 3 },
    { nombre: 'Triste', orden: 4 },
    { nombre: 'Estresado', orden: 5 },
  ];
  for (const e of estados) {
    const existe = await prisma.estadoAnimo.findFirst({
      where: { nombre: e.nombre },
    });
    if (!existe) {
      await prisma.estadoAnimo.create({ data: e });
    }
  }

  // --- Líneas de emergencia (catálogo fijo) ---
  const lineas = [
    {
      nombre: 'Línea de Prevención del Suicidio (EE. UU.)',
      telefono: '988',
      pais: 'US',
      descripcion: '988 Suicide and Crisis Lifeline.',
    },
    {
      nombre: 'Emergencias generales',
      telefono: '911',
      pais: 'US',
      descripcion: 'Emergencias médicas y de seguridad.',
    },
  ];
  for (const l of lineas) {
    const existe = await prisma.lineaEmergencia.findFirst({
      where: { nombre: l.nombre },
    });
    if (!existe) {
      await prisma.lineaEmergencia.create({ data: l });
    }
  }

  // --- Ejercicios de respiración ---
  const ejercicios = [
    {
      titulo: 'Respiración de caja',
      descripcion: 'Inhala, sostén, exhala y sostén en partes iguales.',
      duracion: 192,
      patron: { inhalar: 4, sostener: 4, exhalar: 4, sostener2: 4, ciclos: 12 },
      vibra: true,
    },
    {
      titulo: 'Respiración 4-7-8',
      descripcion: 'Ideal para calmar la ansiedad y el estrés, poniendo especial énfasis en una exhalación lenta.',
      duracion: 76,
      patron: { inhalar: 4, sostener: 7, exhalar: 8, ciclos: 4 },
      vibra: true,
    },
    {
      titulo: 'Suspiro cíclico',
      descripcion: 'Respiración controlada para estar más consciente de nuestro cuerpo y ritmo de respiración.',
      duracion: 72,
      patron: { inhalar: 3, exhalar: 6, ciclos: 8 },
      vibra: true,
    },
    {
      titulo: 'Respiración de coherencia',
      descripcion:
        'Seis respiraciones por minuto para equilibrar el ritmo cardíaco.',
      duracion: 300,
      patron: { inhalar: 5, exhalar: 5, ciclos: 30},
      vibra: false,
    },
  ];
  for (const ej of ejercicios) {
    const existe = await prisma.ejercicioRespiracion.findFirst({
      where: { titulo: ej.titulo },
    });
    if (!existe) {
      await prisma.ejercicioRespiracion.create({ data: ej });
    }
  }

  // --- Flashcards (dos niveles: tema -> cards) ---
  const temas = [
    {
      titulo: 'Primeros Auxilios Psicológicos (PAP)',
      categoria: 'Apoyo en crisis',
      iconType: 'heart',
      cards: [
        { titulo: 'Qué son los PAP', contenido: 'Los Primeros Auxilios Psicológicos son una respuesta humana de apoyo a alguien que sufre y puede necesitar ayuda. No son terapia ni consisten en analizar lo ocurrido.', fuente: 'OMS / OPS' },
        { titulo: 'Principio: Observar', contenido: 'Antes de acercarte, observa la seguridad del entorno, quién necesita ayuda y qué necesidades básicas o urgentes tiene la persona.', fuente: 'OMS / OPS' },
        { titulo: 'Principio: Escuchar', contenido: 'Acércate con respeto, preséntate, escucha sin presionar a que hable y ayuda a la persona a sentirse en calma. No la obligues a contar lo que vivió.', fuente: 'OMS / OPS' },
        { titulo: 'Principio: Conectar', contenido: 'Ayuda a cubrir necesidades básicas, a acceder a servicios y a reconectar con seres queridos y redes de apoyo.', fuente: 'OMS / OPS' },
        { titulo: 'Qué NO hacer', contenido: 'No presiones por detalles, no juzgues, no des falsas promesas ni consejos que no te piden, y no cuentes la historia de esa persona a otros.', fuente: 'IASC' },
        { titulo: 'Cuida a quien ayuda', contenido: 'Apoyar en crisis desgasta. Reconoce tus límites, descansa y busca apoyo: cuidarte también protege a quien ayudas.', fuente: 'IASC' },
      ],
    },
    {
      titulo: 'Ataques de pánico',
      categoria: 'Apoyo en crisis',
      iconType: 'search',
      cards: [
        { titulo: 'Qué es un ataque de pánico', contenido: 'Es una oleada repentina de miedo intenso con síntomas físicos fuertes. Suele alcanzar su punto máximo en minutos y luego baja.', fuente: 'NHS' },
        { titulo: 'Síntomas frecuentes', contenido: 'Palpitaciones, falta de aire, mareo, sudoración, temblor, hormigueo y sensación de irrealidad o de pérdida de control.', fuente: 'APA' },
        { titulo: 'No es peligroso', contenido: 'Aunque se sienta aterrador, un ataque de pánico no te hará daño físico y pasa por sí solo. Recordarlo reduce el miedo al miedo.', fuente: 'NHS' },
        { titulo: 'Cómo sobrellevarlo', contenido: 'No luches contra él. Respira lento alargando la exhalación, apoya los pies en el suelo y espera: la oleada descenderá.', fuente: 'NHS' },
        { titulo: 'Cuándo buscar ayuda', contenido: 'Si los ataques se repiten, temes que vuelvan o evitas lugares por miedo, consulta a un profesional de salud mental.', fuente: 'APA' },
      ],
    },
    {
      titulo: 'Entender la ansiedad',
      categoria: 'Entender lo que sientes',
      iconType: 'search',
      cards: [
        { titulo: 'Qué es la ansiedad', contenido: 'La ansiedad es una respuesta natural ante una amenaza. Se vuelve un problema cuando es muy intensa, dura mucho o interfiere con tu vida.', fuente: 'MedlinePlus' },
        { titulo: 'Síntomas físicos', contenido: 'Palpitaciones, sudoración, temblores, dificultad para respirar, tensión muscular y fatiga son señales físicas comunes.', fuente: 'Mayo Clinic' },
        { titulo: 'Síntomas mentales', contenido: 'Preocupación excesiva, pensamientos acelerados, dificultad para concentrarse y sensación de peligro inminente.', fuente: 'Healthline' },
        { titulo: 'Ansiedad útil vs excesiva', contenido: 'Algo de ansiedad te prepara para actuar. El problema es cuando aparece sin amenaza real o no te deja funcionar.', fuente: 'APA' },
        { titulo: 'Cuándo buscar ayuda', contenido: 'Si la ansiedad dura semanas, te limita o aparecen ataques de pánico, conviene consultar a un profesional.', fuente: 'OMS' },
      ],
    },
    {
      titulo: 'Entender la depresión',
      categoria: 'Entender lo que sientes',
      iconType: 'heart',
      cards: [
        { titulo: 'Qué es la depresión', contenido: 'La depresión es más que estar triste: es un ánimo bajo y pérdida de interés que se mantiene casi todo el día durante al menos dos semanas.', fuente: 'OMS' },
        { titulo: 'Señales frecuentes', contenido: 'Tristeza o vacío, pérdida de interés, cambios en sueño o apetito, cansancio, dificultad para concentrarse y culpa.', fuente: 'NIMH' },
        { titulo: 'No es debilidad', contenido: 'La depresión no es falta de voluntad ni un defecto de carácter. Es un problema de salud tratable.', fuente: 'OMS' },
        { titulo: 'Cómo apoyar a alguien', contenido: 'Escucha sin juzgar, acompaña, toma en serio lo que siente y anímalo con calidez a buscar ayuda profesional.', fuente: 'NIMH' },
        { titulo: 'Señales de urgencia', contenido: 'Si hay pensamientos de muerte o de hacerse daño, es una urgencia: busca ayuda o una línea de crisis de inmediato.', fuente: 'OMS' },
      ],
    },
    {
      titulo: 'Manejo del estrés',
      categoria: 'Herramientas',
      iconType: 'search',
      cards: [
        { titulo: 'Estrés agudo vs crónico', contenido: 'El estrés agudo es puntual y puede ayudarte a reaccionar. El crónico se mantiene en el tiempo y desgasta cuerpo y mente.', fuente: 'APA' },
        { titulo: 'Efectos del estrés sostenido', contenido: 'Dolores de cabeza, tensión muscular, problemas de sueño, irritabilidad y dificultad para concentrarte.', fuente: 'Mayo Clinic' },
        { titulo: 'Técnica rápida', contenido: 'Haz una pausa, respira lento alargando la exhalación y suelta la tensión de hombros y mandíbula durante un minuto.', fuente: 'Mayo Clinic' },
        { titulo: 'Divide la tarea', contenido: 'Frente a algo abrumador, elige un solo paso pequeño y empieza por ahí. Avanzar reduce la sobrecarga.', fuente: 'APA' },
        { titulo: 'Pon límites', contenido: 'Decir que no y proteger tu tiempo de descanso no es egoísmo: es parte de cuidar tu salud.', fuente: 'APA' },
      ],
    },
    {
      titulo: 'Técnicas de grounding',
      categoria: 'Herramientas',
      iconType: 'heart',
      cards: [
        { titulo: 'Qué es el grounding', contenido: 'El grounding o anclaje te ayuda a volver al presente cuando aparecen ansiedad, pánico o pensamientos abrumadores.', fuente: 'Healthline' },
        { titulo: 'Técnica 5-4-3-2-1', contenido: 'Nombra 5 cosas que ves, 4 que tocas, 3 que oyes, 2 que hueles y 1 que saboreas para reconectar con el entorno.', fuente: 'Healthline' },
        { titulo: 'Respiración de anclaje', contenido: 'Inhala 4 segundos, sostén 4 y exhala 6. Repite centrando la atención en el aire que entra y sale.', fuente: 'Mayo Clinic' },
        { titulo: 'Anclaje con objetos', contenido: 'Sostén un objeto y describe su textura, peso y temperatura para volver al momento presente.', fuente: 'MedlinePlus' },
        { titulo: 'Anclaje con el cuerpo', contenido: 'Apoya los pies en el suelo, siente el contacto con la silla y presiona las palmas: tu cuerpo está aquí y ahora.', fuente: 'Healthline' },
      ],
    },
    {
      titulo: 'Respiración consciente',
      categoria: 'Herramientas',
      iconType: 'search',
      cards: [
        { titulo: 'Efecto en el cuerpo', contenido: 'Respirar lenta y profundamente activa el sistema nervioso parasimpático, bajando el ritmo cardíaco y el cortisol.', fuente: 'Mayo Clinic' },
        { titulo: 'Respiración diafragmática', contenido: 'Respirar con el diafragma (no el pecho) mejora la oxigenación y promueve una sensación de calma profunda.', fuente: 'Healthline' },
        { titulo: 'Respiración de caja', contenido: 'Inhala 4, sostén 4, exhala 4 y sostén 4. Este patrón equilibrado reduce el estrés en minutos.', fuente: 'MedlinePlus' },
        { titulo: 'Exhala más lento', contenido: 'Inhala 4 segundos y exhala 6. Alargar la exhalación es la forma más rápida de bajar la activación.', fuente: 'Healthline' },
        { titulo: 'Cuándo practicarla', contenido: 'Úsala antes de dormir, en momentos de estrés o como pausa durante el día para recuperar el foco.', fuente: 'OMS' },
      ],
    },
    {
      titulo: 'Higiene del sueño',
      categoria: 'Herramientas',
      iconType: 'heart',
      cards: [
        { titulo: 'Rutina constante', contenido: 'Acostarte y levantarte a la misma hora regula tu reloj biológico y mejora la calidad del descanso.', fuente: 'OMS' },
        { titulo: 'Evita pantallas', contenido: 'La luz azul de los dispositivos suprime la melatonina. Evita pantallas al menos una hora antes de dormir.', fuente: 'Healthline' },
        { titulo: 'Ambiente adecuado', contenido: 'Una habitación oscura, fresca y silenciosa facilita conciliar y mantener el sueño durante la noche.', fuente: 'Mayo Clinic' },
        { titulo: 'Cuida la cafeína', contenido: 'Evita café, té o energéticas en la tarde-noche: la cafeína puede afectar el sueño hasta 6 horas después.', fuente: 'MedlinePlus' },
        { titulo: 'Si no puedes dormir', contenido: 'Si llevas rato sin dormir, levántate, haz algo tranquilo con poca luz y vuelve a la cama cuando tengas sueño.', fuente: 'NHS' },
      ],
    },
  ];

  await prisma.flashcardReaccion.deleteMany();
  await prisma.flashcardVista.deleteMany();
  await prisma.flashcard.deleteMany();
  await prisma.flashcardTema.deleteMany();

  for (const t of temas) {
    await prisma.flashcardTema.create({
      data: {
        titulo: t.titulo,
        categoria: t.categoria,
        iconType: t.iconType,
        cards: {
          create: t.cards.map((c) => ({
            titulo: c.titulo,
            contenido: c.contenido,
            fuente: c.fuente,
          })),
        },
      },
    });
  }

  // --- Juegos ---
  const juegos = [
    { nombre: 'Burbujas de calma', tipo: 'relajación', descripcion: 'Revienta burbujas a tu ritmo.' },
    { nombre: 'Jardín zen', tipo: 'relajación', descripcion: 'Dibuja patrones en la arena.' },
  ];
  for (const j of juegos) {
    const existe = await prisma.juego.findFirst({ where: { nombre: j.nombre } });
    if (!existe) {
      await prisma.juego.create({ data: j });
    }
  }

  // --- Audios predefinidos ---
  const audios = [
    {
      titulo: 'Lluvia suave',
      url: 'https://cdn.zenmind.app/audios/lluvia.mp3',
      duracionSegundos: 600,
    },
    {
      titulo: 'Meditación guiada 10 min',
      url: 'https://cdn.zenmind.app/audios/meditacion10.mp3',
      duracionSegundos: 600,
    },
  ];
  for (const a of audios) {
    const existe = await prisma.audio.findFirst({ where: { titulo: a.titulo } });
    if (!existe) {
      await prisma.audio.create({ data: a });
    }
  }

  // --- Protocolos predefinidos (técnicas clínicas reconocidas) ---
  // Cada uno es esPredefinido: true y usuarioId: null. Idempotente por título.
  const protocolos: { titulo: string; pasos: string[] }[] = [
    {
      titulo: 'Grounding 5-4-3-2-1 (anclaje sensorial)',
      pasos: [
        'Siéntate o quédate quieto y respira lento una vez.',
        'Nombra 5 cosas que puedes VER a tu alrededor.',
        'Nombra 4 cosas que puedes TOCAR o sentir.',
        'Nombra 3 cosas que puedes OÍR.',
        'Nombra 2 cosas que puedes OLER.',
        'Nombra 1 cosa que puedes SABOREAR.',
        'Nota cómo tu atención volvió al presente.',
      ],
    },
    {
      titulo: 'Respiración diafragmática',
      pasos: [
        'Siéntate o recuéstate en una posición cómoda.',
        'Pon una mano en el pecho y otra en el abdomen.',
        'Inhala por la nariz 4 segundos llevando el aire al abdomen.',
        'Mantén el aire 2 segundos.',
        'Exhala lento por la boca durante 6 segundos.',
        'Repite durante 5 minutos, solo con el abdomen moviéndose.',
      ],
    },
    {
      titulo: 'Relajación muscular progresiva (Jacobson)',
      pasos: [
        'Busca un lugar tranquilo y cierra los ojos.',
        'Tensa los pies y pantorrillas 5 segundos, luego suelta.',
        'Tensa muslos y glúteos 5 segundos y relaja.',
        'Tensa abdomen y pecho 5 segundos y relaja.',
        'Cierra los puños y tensa los brazos, luego suelta.',
        'Tensa hombros, cuello y cara, y relaja.',
        'Nota la diferencia entre tensión y relajación en todo el cuerpo.',
      ],
    },
    {
      titulo: 'Técnica STOP para manejar impulsos',
      pasos: [
        'S — Detente (Stop): no actúes de inmediato.',
        'T — Toma un respiro profundo y lento.',
        'O — Observa qué sientes, piensas y qué pasa alrededor.',
        'P — Procede con intención, eligiendo la mejor respuesta.',
      ],
    },
    {
      titulo: 'Protocolo para crisis de ansiedad',
      pasos: [
        'Busca un lugar seguro y siéntate.',
        'Recuerda: una crisis de ansiedad no es peligrosa y pasará.',
        'Respira lento: inhala 4s, exhala 6s.',
        'Ancla tus pies al suelo y nombra 5 cosas que ves.',
        'Repite una frase de calma: “esto es pasajero, estoy a salvo”.',
        'Si lo necesitas, llama a tu contacto de apoyo.',
      ],
    },
    {
      titulo: 'TIPP para angustia intensa (DBT)',
      pasos: [
        'T — Temperatura: moja tu cara con agua fría unos segundos.',
        'I — Intenso ejercicio: muévete con fuerza 1-2 minutos.',
        'P — Respiración Pausada: exhalaciones más largas que las inhalaciones.',
        'P — Relajación muscular Progresiva: tensa y suelta grupos de músculos.',
      ],
    },
    {
      titulo: 'Reestructuración cognitiva (cuestionar pensamientos)',
      pasos: [
        'Identifica el pensamiento que te angustia y escríbelo.',
        '¿Qué evidencia tengo a favor de este pensamiento?',
        '¿Qué evidencia tengo en contra?',
        '¿Hay otra forma más realista de ver la situación?',
        '¿Qué le diría a un amigo en esta situación?',
        'Formula un pensamiento alternativo más equilibrado.',
      ],
    },
    {
      titulo: 'Activación conductual contra el desánimo',
      pasos: [
        'Elige una actividad pequeña y concreta para hoy.',
        'Divídela en el primer paso más fácil posible.',
        'Agenda una hora específica para hacerla.',
        'Hazla aunque no tengas ganas; la motivación llega después.',
        'Al terminar, reconoce tu logro por pequeño que sea.',
      ],
    },
    {
      titulo: 'Higiene del sueño',
      pasos: [
        'Acuéstate y levántate a la misma hora todos los días.',
        'Evita pantallas al menos 30 minutos antes de dormir.',
        'Evita cafeína y comidas pesadas por la tarde-noche.',
        'Mantén el cuarto oscuro, fresco y silencioso.',
        'Si no concilias el sueño en 20 min, levántate y haz algo tranquilo.',
        'Reserva la cama solo para dormir y descansar.',
      ],
    },
    {
      titulo: 'Pausa de autocompasión',
      pasos: [
        'Reconoce tu malestar: “este es un momento de sufrimiento”.',
        'Recuerda que el sufrimiento es parte de ser humano.',
        'Pon una mano en el pecho y siente su calidez.',
        'Date un mensaje amable: “que pueda ser amable conmigo mismo”.',
        'Respira con suavidad y permite que la tensión baje.',
      ],
    },
  ];

  for (const p of protocolos) {
    const existe = await prisma.protocolo.findFirst({
      where: { titulo: p.titulo, esPredefinido: true },
    });
    if (!existe) {
      await prisma.protocolo.create({
        data: {
          titulo: p.titulo,
          esPredefinido: true,
          usuarioId: null,
          pasos: {
            create: p.pasos.map((descripcion, i) => ({
              ordenPaso: i + 1,
              descripcion,
            })),
          },
        },
      });
    }
  }

  // --- Instituciones y carreras (para el Perfil y la analítica por carrera) ---
  const catalogo = [
    {
      nombre: 'Universidad de los Andes',
      tipo: 'universidad' as const,
      carreras: [
        'Administración',
        'Arquitectura',
        'Biología',
        'Derecho',
        'Diseño',
        'Economía',
        'Ingeniería Industrial',
        'Ingeniería de Sistemas y Computación',
        'Medicina',
        'Psicología',
      ],
    },
  ];
  for (const inst of catalogo) {
    let institucion = await prisma.institucion.findFirst({
      where: { nombre: inst.nombre },
    });
    if (!institucion) {
      institucion = await prisma.institucion.create({
        data: { nombre: inst.nombre, tipo: inst.tipo },
      });
    }
    for (const nombre of inst.carreras) {
      const existe = await prisma.departamento.findFirst({
        where: { institucionId: institucion.id, nombre },
      });
      if (!existe) {
        await prisma.departamento.create({
          data: { institucionId: institucion.id, nombre },
        });
      }
    }
  }

  // eslint-disable-next-line no-console
  console.log('Seed completado.');
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
