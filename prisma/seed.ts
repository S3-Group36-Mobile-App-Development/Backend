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
      titulo: 'Qué es la ansiedad',
      categoria: 'INFORMATIVAS',
      iconType: 'search',
      cards: [
        {
          titulo: 'Definición',
          contenido:
            'La ansiedad es un sentimiento de miedo, temor e inquietud. Puede hacer que sudes, te sientas inquieto y tenso, y tener palpitaciones.',
          fuente: 'MedlinePlus',
        },
        {
          titulo: 'Síntomas físicos',
          contenido:
            'Palpitaciones, sudoración, temblores, dificultad para respirar, tensión muscular y fatiga son señales físicas comunes de la ansiedad.',
          fuente: 'Mayo Clinic',
        },
        {
          titulo: 'Síntomas mentales',
          contenido:
            'Preocupación excesiva, pensamientos acelerados, dificultad para concentrarse y sensación de peligro inminente acompañan a la ansiedad.',
          fuente: 'Healthline',
        },
        {
          titulo: 'Cuándo buscar ayuda',
          contenido:
            'Si la ansiedad interfiere con tu vida diaria, dura semanas o aparecen ataques de pánico, conviene consultar a un profesional de salud.',
          fuente: 'OMS',
        },
      ],
    },
    {
      titulo: 'Técnicas de grounding',
      categoria: 'INFORMATIVAS',
      iconType: 'heart',
      cards: [
        {
          titulo: 'Qué es el grounding',
          contenido:
            'El grounding o anclaje es una técnica que te ayuda a volver al presente cuando experimentas ansiedad, pánico o pensamientos abrumadores.',
          fuente: 'Healthline',
        },
        {
          titulo: 'Técnica 5-4-3-2-1',
          contenido:
            'Nombra 5 cosas que ves, 4 que tocas, 3 que oyes, 2 que hueles y 1 que saboreas para reconectar con el entorno.',
          fuente: 'Healthline',
        },
        {
          titulo: 'Respiración de anclaje',
          contenido:
            'Inhala 4 segundos, sostén 4 y exhala 6. Repite centrando la atención en el aire que entra y sale.',
          fuente: 'Mayo Clinic',
        },
        {
          titulo: 'Anclaje con objetos',
          contenido:
            'Sostén un objeto (una piedra, una llave) y describe su textura, peso y temperatura para volver al momento presente.',
          fuente: 'MedlinePlus',
        },
      ],
    },
    {
      titulo: 'Beneficios de la respiración',
      categoria: 'INFORMATIVAS',
      iconType: 'search',
      cards: [
        {
          titulo: 'Efecto en el cuerpo',
          contenido:
            'Respirar lenta y profundamente activa el sistema nervioso parasimpático, reduciendo el ritmo cardíaco y los niveles de cortisol.',
          fuente: 'Mayo Clinic',
        },
        {
          titulo: 'Respiración diafragmática',
          contenido:
            'Respirar con el diafragma (no el pecho) mejora la oxigenación y promueve una sensación de calma profunda.',
          fuente: 'Healthline',
        },
        {
          titulo: 'Respiración de caja',
          contenido:
            'Inhala 4, sostén 4, exhala 4 y sostén 4. Este patrón equilibrado ayuda a reducir el estrés en minutos.',
          fuente: 'MedlinePlus',
        },
        {
          titulo: 'Cuándo practicarla',
          contenido:
            'Úsala antes de dormir, en momentos de estrés o como pausa durante el día para recuperar el foco.',
          fuente: 'OMS',
        },
      ],
    },
    {
      titulo: 'Higiene del sueño',
      categoria: 'INFORMATIVAS',
      iconType: 'heart',
      cards: [
        {
          titulo: 'Rutina constante',
          contenido:
            'Acostarte y levantarte a la misma hora todos los días regula tu reloj biológico y mejora la calidad del descanso.',
          fuente: 'OMS',
        },
        {
          titulo: 'Evita pantallas',
          contenido:
            'La luz azul de los dispositivos suprime la melatonina. Evita pantallas al menos una hora antes de dormir.',
          fuente: 'Healthline',
        },
        {
          titulo: 'Ambiente adecuado',
          contenido:
            'Una habitación oscura, fresca y silenciosa facilita conciliar y mantener el sueño durante la noche.',
          fuente: 'Mayo Clinic',
        },
        {
          titulo: 'Cuida la cafeína',
          contenido:
            'Evita café, té o bebidas energéticas en la tarde-noche: la cafeína puede afectar el sueño hasta 6 horas después.',
          fuente: 'MedlinePlus',
        },
      ],
    },
    {
      titulo: 'Disfruta tu alegría',
      categoria: 'Alegría',
      iconType: 'heart',
      cards: [
        {
          titulo: 'Guarda el momento',
          contenido:
            'Escribe qué te hizo sentir bien hoy. Volver a leerlo en un día difícil puede ayudarte.',
          fuente: null,
        },
        {
          titulo: 'Compártelo',
          contenido:
            'Contarle a alguien algo bueno que te pasó hace que esa sensación dure más.',
          fuente: null,
        },
      ],
    },
    {
      titulo: 'Aprovecha la calma',
      categoria: 'Calma',
      iconType: 'heart',
      cards: [
        {
          titulo: 'Aprovecha la pausa',
          contenido:
            'Es un buen momento para practicar una respiración lenta y fortalecer el hábito.',
          fuente: null,
        },
        {
          titulo: 'Nota lo que te ayudó',
          contenido:
            'Identifica qué te trajo calma hoy para repetirlo cuando lo necesites.',
          fuente: null,
        },
      ],
    },
    {
      titulo: 'Cuando sientes ansiedad',
      categoria: 'Ansiedad',
      iconType: 'search',
      cards: [
        {
          titulo: 'Técnica 5-4-3-2-1',
          contenido:
            'Nombra 5 cosas que ves, 4 que puedes tocar, 3 que oyes, 2 que hueles y 1 que saboreas.',
          fuente: null,
        },
        {
          titulo: 'Exhala más lento',
          contenido:
            'Inhala durante 4 segundos y exhala durante 6. Alargar la exhalación ayuda a bajar la activación.',
          fuente: null,
        },
      ],
    },
    {
      titulo: 'Cuando te sientes triste',
      categoria: 'Tristeza',
      iconType: 'heart',
      cards: [
        {
          titulo: 'Date permiso',
          contenido:
            'Sentirte triste es válido. No tienes que resolverlo de inmediato.',
          fuente: null,
        },
        {
          titulo: 'Busca compañía',
          contenido:
            'Hablar con alguien de confianza puede aliviar. Si la tristeza dura semanas, considera buscar apoyo profesional.',
          fuente: null,
        },
      ],
    },
    {
      titulo: 'Cuando sientes estrés',
      categoria: 'Estrés',
      iconType: 'search',
      cards: [
        {
          titulo: 'Divide la tarea',
          contenido:
            'Elige un solo paso pequeño y empieza por ahí.',
          fuente: null,
        },
        {
          titulo: 'Pausa activa',
          contenido:
            'Cinco minutos de caminar o estirarte pueden bajar la tensión.',
          fuente: null,
        },
      ],
    },
  ];

  for (const t of temas) {
    const existe = await prisma.flashcardTema.findFirst({
      where: { titulo: t.titulo },
    });
    if (!existe) {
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
