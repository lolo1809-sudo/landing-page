export const PROBLEMS_SOLVED = [
  {
    problem: "Socios que entrenan con la cuota vencida porque nadie alcanzó a revisar el cuaderno.",
    solution: "Validación instantánea al ingresar: en recepción ves al toque si la cuota está al día, por vencer o vencida.",
  },
  {
    problem: "No sabés cuánto recaudaste en los últimos meses, cuántos socios activos, por vencer o vencidos tenés, ni cuál es tu horario pico.",
    solution: "Control total de tus ingresos del último año y del estado de cada socio con todo su historial (pagos, asistencias y planes).",
  },
  {
    problem: "Desorden con el stock de productos y socios que no saben qué suplementos, bebidas o accesorios tenés disponibles.",
    solution: "Catálogo organizado para mostrar tus productos con stock actualizado y recibir consultas o pedidos directo por WhatsApp.",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "1",
    title: "Cargás tus planes, productos y socios",
    description: "Definís tus planes mensuales o anuales, cargás los socios actuales y armás tu catálogo con stock en pocos minutos.",
  },
  {
    step: "2",
    title: "Controlás el ingreso y registrás cobros",
    description: "Cada vez que llega un socio se valida su cuota al instante y queda registrada su asistencia, además de llevar al día los pagos.",
  },
  {
    step: "3",
    title: "Controlás tu gimnasio estés donde estés",
    description: "Entrás desde tu teléfono o computadora para ver recaudación, socios activos, asistencias y horarios pico.",
  },
];

export const STATS = [
  {
    value: "3 seg",
    label: "Para validar el ingreso y registrar asistencia en recepción",
  },
  {
    value: "100%",
    label: "Visibilidad de pagos, asistencias, productos y vencimientos en un solo lugar",
  },
  {
    value: "24/7",
    label: "Acceso para el dueño y vista del socio para consultar su membresía, hablar con entrenadores y dejar reseñas desde cualquier dispositivo.",
  },
  {
    value: "0",
    label: "Planillas de Excel o cuadernos paralelos para cerrar la caja del día",
  },
];

export const PLANS = [
  {
    id: "gratis",
    name: "Plan GRATIS",
    price: "$0",
    period: "1 mes gratis",
    description: "Si es tu primera vez usando nuestro servicio, tenés 1 mes gratis con todo incluido.",
    ctaLabel: "Pedir mes gratis",
    featured: false,
  },
  {
    id: "basico",
    name: "Plan Básico",
    price: "$30.000",
    period: "por 1 mes",
    description: "Ideal para empezar mes a mes sin compromisos largos y ordenar el control diario del gimnasio.",
    ctaLabel: "Contratar Plan Básico",
    featured: false,
  },
  {
    id: "plus",
    name: "Plan Plus",
    price: "$150.000",
    period: "por 6 meses",
    description: "Equivale a $25.000 por mes. Pensado para sostener la gestión todo el semestre con ahorro directo.",
    ctaLabel: "Contratar Plan Plus",
    featured: false,
  },
  {
    id: "pro",
    name: "Plan Pro",
    price: "$180.000",
    period: "por 12 meses",
    description: "Equivale a $15.000 por mes. La opción más conveniente para asegurar todo el año al menor costo.",
    ctaLabel: "Contratar Plan Pro",
    featured: true,
    badge: "Mejor valor anual",
  },
];

export const SYSTEM_INCLUDES = [
  "Control de ingresos y asistencias por socio",
  "Gestión de planes, renovaciones y vencimientos",
  "Catálogo de productos con stock actualizado y pedidos por WhatsApp",
  "Acceso completo tanto para el dueño como para el socio",
];

export const REVIEWS = [
  {
    quote:
      "Antes anotábamos todo en un cuaderno y a mitad de mes siempre nos faltaba cobrarle a cuatro o cinco socios. Desde que pusimos NexoGim en la compu de entrada, el recepcionista ve al segundo quién tiene la cuota vencida y la caja cierra exacta todos los días.",
    author: "Martín Quiroga",
    gym: "Hierro Sur Musculación, Lanús",
    featured: true,
  },
  {
    quote:
      "Lo que más nos sirvió fue tener el catálogo de aguas y proteínas bien ordenado con stock al día y recibir las consultas por WhatsApp. Ahora miro el teléfono a la noche y sé cómo viene el gimnasio sin estar diez horas en el local.",
    author: "Carolina Méndez",
    gym: "Estación Funcional, Córdoba",
    featured: false,
  },
  {
    quote:
      "Los socios se acostumbraron enseguida porque pueden entrar desde el celular a ver su membresía completa (asistencias, pagos y vencimientos), y en recepción no tenemos que andar revisando todo a mano cada vez que preguntan.",
    author: "Lucas Ferreyra",
    gym: "Club Norte Fitness, Rosario",
    featured: false,
  },
];

export const FAQS = [
  {
    question: "¿Necesito comprar lectores o hardware especial para usarlo?",
    answer:
      "No. NexoGim funciona desde cualquier computadora, tablet o celular con navegador y conexión a internet. Podés controlar los ingresos desde la pantalla de control de acceso, sin invertir en molinetes ni equipos caros.",
  },
  {
    question: "¿El Plan Gratis tiene funciones limitadas?",
    answer: "No. Si es tu primera vez usando NexoGim, el mes gratis incluye el sistema completo, tanto las herramientas para el dueño como el acceso para tus socios.",
  },
  {
    question: "¿Qué diferencia hay entre el Plan Básico, Plus y Pro?",
    answer: "Todos los planes incluyen exactamente las mismas funciones completas. La única diferencia es el período de contratación y el ahorro por abonar 1, 6 o 12 meses juntos.",
  },
  {
    question: "¿Puedo probar el sistema antes de escribir por WhatsApp?",
    answer: "Sí. Podés entrar ahora mismo a <a href='https://demo.nexogim.workers.dev/login' target='_blank' rel='noopener noreferrer' style='color: #d9ff4d; text-decoration: underline;'>demo.nexogim.workers.dev/login</a> con el usuario demo@gmail.com y la contraseña demo2026 para recorrer el panel y probar cómo funciona.",
  },
  {
    question: "¿Cómo empiezo si hoy llevo todo en Excel o en papel?",
    answer: "Nos escribís por WhatsApp con el plan que quieras activar, damos de alta tu gimnasio y te acompañamos en la carga inicial de tus planes y socios para que arranques enseguida.",
  },
];
