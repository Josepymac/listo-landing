/* =====================================================================
   CONFIGURACIÓN CENTRAL — edite SOLO este archivo.
   - enabled:false oculta una sección, botón, plan, ítem o red social.
   - Imágenes: ruta relativa (images/archivo.png) o URL https://
   - Planes: cada recurso se escribe y("Texto") = incluido, n("Texto") = no incluido.
     Puede agregar, quitar, reordenar y renombrar líneas libremente en cada plan.
   - Testimonios y capturas se cambian más abajo (campos "photo" e "image").
   ===================================================================== */
const y = t => ({ text: t, included: true });
const n = t => ({ text: t, included: false });

const siteConfig = {
  brand: { name: "Listo System", logo: "images/listo-logo.png", favicon: "images/listo-favicon.png", tagline: "La tecnología que impulsa tu negocio." },
  seo: {
    title: "Listo System — Ventas, caja, stock y crédito en cuotas para tu comercio",
    description: "Sistema de gestión con punto de venta, caja, inventario, presupuestos, delivery y venta en cuotas. Con niveles de acceso para tu equipo."
  },
  theme: { primary: "#4f46e5", accent: "#10b981" },

  // ⚠ CAMBIAR por su número real: formato internacional, solo dígitos (Paraguay: 595 + número sin 0).
  whatsapp: { enabled: true, phone: "595973414096", floatingButton: true,
    defaultMessage: "¡Hola! Me gustaría conocer Listo System." },

  navigation: { enabled: true, items: [
    { label: "Para pymes", href: "#pymes", enabled: true },
    { label: "Sistemas", href: "#systems", enabled: true },
    { label: "Funcionalidades", href: "#features", enabled: true },
    { label: "Servicios", href: "#services", enabled: true },
    { label: "WhatsApp API", href: "#waapi", enabled: true },
    { label: "Planes", href: "#pricing", enabled: true },
        { label: "Seguridad", href: "#security", enabled: true },
    { label: "FAQ", href: "#faq", enabled: true } ],
    contactButton: { enabled: true, label: "Contacto", message: "¡Hola! Quisiera hablar con alguien del equipo de Listo System." } },

  hero: { enabled: true,
    eyebrow: "Sistema de gestión para emprendedores y pymes",
    title: "Vendé, cobrá y controlá tu stock. Todo en un solo sistema.",
    subtitle: "Punto de venta, caja, stock y finanzas en un solo lugar. Sabé cuánto tenés que vender, cuánto ganás de verdad y cuánto te falta para tu meta.",
    extra: "Con versiones para minimercados (Listo Flux), ferreterías con servicio técnico (Listo Krom), autocentros y lubricentros (Listo Sabra) y clínicas estéticas y spa (Listo Clinic).",
    ctaHire: { enabled: true, text: "Contratar Listo System", style: "primary", order: 1,
      message: "¡Hola! Quisiera solicitar información para contratar Listo System." },
    ctaBuy: { enabled: true, text: "Ver planes y funciones", style: "outline", order: 2,
      message: "¡Hola! Me interesa conocer los planes de Listo System." },
    badges: ["Soporte por WhatsApp", "9 roles con permisos propios", "Crédito en cuotas incluido"],
    image: "images/hero.svg", phoneImage: "images/hero-phone.svg",
    floating: [
      { enabled: true, icon: "✓", label: "Venta cobrada", value: "Gs. 53.000" },
      { enabled: true, icon: "3", label: "Venta en cuotas", value: "3 × Gs. 500.000" },
      { enabled: true, icon: "!", label: "Cuotas que vencen esta semana", value: "Ver cobros" } ],
    proof: { text: "Ventas, caja y crédito bajo control",
      avatars: ["images/avatar-a1.svg", "images/avatar-a2.svg", "images/avatar-a3.svg"] },
    segments: ["Minimercados", "Supermercados", "Ferreterías", "Autocentros", "Lubricentros", "Repuestos", "Clínicas estéticas", "Spa", "Corralones", "Materiales eléctricos", "Pinturerías", "Sanitarios", "Almacenes", "Distribuidoras", "Tiendas"] },

  // Franja en gris antes de "Sobre nosotros". "labels" = etiquetas de texto (sin marcas de terceros).
  // Los logos ("logos") solo deben ser de clientes reales que lo hayan autorizado.
  trustBadges: { enabled: true, title: "Pensado para comercios de todos los tamaños",
    labels: ["Ferreterías", "Supermercados", "Minimercados", "Corralones", "Distribuidoras", "Pinturerías", "Materiales eléctricos", "Sanitarios", "Almacenes", "Tiendas"],
    logos: [ /* { enabled:true, name:"Cliente", image:"images/cliente1.png" } */ ] },

  // Capturas: reemplace "image" por sus capturas reales (ej. "images/pos.png").
  features: { enabled: true, eyebrow: "Funcionalidades", title: "Todo lo que hace Listo System",
    subtitle: "Cada módulo pensado para el día a día de un comercio.",
    items: [
      { enabled: true, title: "Tu negocio de un vistazo",
        description: "Un panel con las ventas de los últimos días, lo que te deben, lo vencido y las cuotas que vencen esta semana.",
        benefits: ["Ventas por período", "Cuentas por cobrar y mora acumulada", "Cuotas de la semana"], image: "images/dashboard.svg" },
      { enabled: true, title: "Punto de venta rápido (POS)",
        description: "Buscá productos, armá el carrito y cobrá en pocos clics. Imprimí el ticket al instante.",
        benefits: ["Búsqueda por nombre o código", "Ticket de comprobante interno", "Devoluciones y anulaciones con motivo"], image: "images/caja.svg" },
      { enabled: true, title: "Cobro con varios medios y monedas",
        description: "Efectivo, transferencia y más, con cálculo de vuelto. Actualizá la cotización del dólar y del real.",
        benefits: ["Varios medios de pago", "Cotización USD y BRL", "Vuelto automático"], image: "images/pagos.svg" },
      { enabled: true, title: "Venta en cuotas, con control",
        description: "Elegí cantidad de cuotas y frecuencia. El sistema calcula recargo, entrega mínima y vencimientos, y arma el cronograma.",
        benefits: ["Cuotas mensuales, quincenales o semanales", "Recargo, mora y días de gracia configurables", "Estado de cuenta del cliente en A4"], image: "images/cuotas.svg" },
      { enabled: true, title: "Caja ordenada, turno por turno",
        description: "Abrí tu caja, registrá retiros e ingresos e imprimí el cierre X (parcial) y Z (final). Si hay diferencia, queda explicada.",
        benefits: ["Varias cajas", "Cierre X y Z", "Historial de turnos"], image: "images/caja-turno.svg" },
      { enabled: true, title: "Stock, inventario físico y etiquetas",
        description: "Contá la mercadería, revisá diferencias y aplicalas. Generá códigos de barras internos e imprimí etiquetas.",
        benefits: ["Inventario físico con diferencias", "Códigos internos y etiquetas", "Historial y actualización masiva de precios"], image: "images/stock.svg" },
      { enabled: true, title: "Presupuestos, pedidos de WhatsApp y delivery",
        description: "Enviá presupuestos por WhatsApp y pasalos al POS con un clic. Registrá pedidos y programá entregas con prueba de quién recibió.",
        benefits: ["Presupuestos que se convierten en venta", "Pedidos de WhatsApp con estados", "Delivery con registro de entrega"], image: "images/pedidos.svg" },
      { enabled: true, title: "Cada persona ve lo que le corresponde",
        description: "Nueve roles: propietario, administrador, gerente, vendedor, cajero, encargado de inventario, encargado de compras, técnico y finanzas. Costos, finanzas y cuotas quedan solo para quien corresponde.",
        benefits: ["Nueve roles con permisos propios", "Motivo obligatorio al anular o perdonar mora", "Usuarios creados solo desde el sistema"], image: "images/accesos.svg" } ] },

  // Para emprendedores y pymes
  pymes: { enabled: true, eyebrow: "Para emprendedores y pymes", title: "Todo lo que necesitás para saber si tu negocio gana plata",
    subtitle: "Vender no alcanza: hay que saber cuánto queda. Listo te muestra los números del negocio todos los días, sin planillas ni contador al lado.",
    promises: ["Sabés cuánto tenés que vender", "Sabés cuánto ganás de verdad", "Decidís con números, no a ojo"],
    panel: { label: "Ejemplo del panel", month: "Meta del mes", monthValue: 52000000, sold: 34800000, daysLeft: 9,
      today: "Meta de hoy", todayValue: 1910000, todaySold: 1460000, breakEven: "Punto de equilibrio", breakEvenValue: 38500000,
      note: "Incluye tus gastos fijos, tu sueldo como dueño y la ganancia que querés." },
    items: [
      { enabled: true, icon: "🎯", title: "Punto de equilibrio", text: "Cuánto tenés que vender por mes para cubrir todos tus costos y no perder plata." },
      { enabled: true, icon: "📈", title: "Meta diaria y del mes", text: "Sumá tu sueldo como dueño y la ganancia que querés: el sistema te dice cuánto vender cada día y te avisa cuando llegás." },
      { enabled: true, icon: "💰", title: "Ganancia real", text: "Rentabilidad por producto y categoría, calculada sobre el precio sin IVA. Sabés qué te deja plata y qué no." },
      { enabled: true, icon: "🔄", title: "Flujo de dinero", text: "Lo que entró y lo que salió, por concepto y por período. Sin sorpresas a fin de mes." },
      { enabled: true, icon: "🧾", title: "IVA estimado", text: "Cuánto IVA vas a pagar, antes de que llegue el vencimiento." },
      { enabled: true, icon: "📋", title: "Quién te debe y a quién le debés", text: "Cuentas por cobrar con mora y cuentas por pagar con su vencimiento." },
      { enabled: true, icon: "📦", title: "Stock bajo control", text: "Avisos de stock bajo, inventario físico y costo de lo que tenés en el depósito." },
      { enabled: true, icon: "🗂️", title: "Gastos ordenados", text: "Gastos fijos y variables por categoría, con comprobante y aprobación." },
      { enabled: true, icon: "👥", title: "Tu equipo, con reglas", text: "Cada persona ve lo que le corresponde y todo queda registrado." } ],
    button: { enabled: true, text: "Quiero ordenar los números de mi negocio", message: "¡Hola! Quiero conocer cómo Listo me ayuda a controlar metas, ganancias y punto de equilibrio." } },

  // Sistemas por rubro
  systems: { enabled: true, eyebrow: "Elegí tu sistema", title: "Un Listo para cada rubro",
    subtitle: "La misma base de ventas, caja, stock y finanzas, con las herramientas propias de tu negocio.",
    items: [
      { enabled: true, name: "Listo Flux", tag: "Minimercados y supermercados",
        text: "Para la caja que tiene que cobrar rápido, con fila y productos sueltos.",
        benefits: ["Caja rápida con lector y códigos cortos", "Venta por kilo, por peso o por monto, y etiquetas de balanza", "Pantalla para que el cliente vea lo que se cobra", "Promociones y fiado a clientes"],
        button: "Quiero Listo Flux", message: "¡Hola! Me interesa Listo Flux para mi minimercado." },
      { enabled: true, name: "Listo Krom", tag: "Ferreterías con servicio técnico",
        text: "Para la ferretería que además repara, instala o presta servicios.",
        benefits: ["Presupuestos técnicos que se envían al cliente", "Órdenes de trabajo con estado", "Agenda y técnicos asignados", "Garantías de productos y de servicios"],
        button: "Quiero Listo Krom", message: "¡Hola! Me interesa Listo Krom para mi ferretería." },
      { enabled: true, name: "Listo Sabra", tag: "Autocentros, lubricentros y repuestos",
        text: "Para el taller y la casa de repuestos que atiende por vehículo.",
        benefits: ["Ficha del vehículo y venta por chapa", "Buscar repuesto por marca y modelo", "Recordatorios de service al cliente", "Turnos del taller y mecánicos"],
        button: "Quiero Listo Sabra", message: "¡Hola! Me interesa Listo Sabra para mi taller." },
      { enabled: true, name: "Listo Clinic", tag: "Clínicas estéticas y spa",
        text: "Para la clínica que trabaja con turnos, profesionales y tratamientos.",
        benefits: ["Agenda por profesional, cabina y sucursal", "Ficha clínica con fotos antes y después y consentimiento firmado", "Paquetes de sesiones, gift cards y membresías", "Comisiones y liquidación de profesionales", "Recordatorios de turno por WhatsApp"],
        button: "Quiero Listo Clinic", message: "¡Hola! Me interesa Listo Clinic para mi clínica." } ] },

  // Más funciones
  extras: { enabled: true, eyebrow: "Y además", title: "Más que un punto de venta",
    subtitle: "Funciones que ordenan todo el negocio, no solo el mostrador.",
    items: [
      { enabled: true, icon: "🛒", title: "Compras y proveedores", text: "Órdenes de compra con aprobación, recepción de mercadería y cuentas por pagar." },
      { enabled: true, icon: "🏬", title: "Varios depósitos", text: "Stock por local y depósito, con movimientos y faltantes del mostrador." },
      { enabled: true, icon: "📲", title: "Pagos por QR verificados", text: "Las transferencias y pagos QR quedan pendientes hasta que alguien los confirma." },
      { enabled: true, icon: "🔎", title: "Padrón de RUC", text: "Buscá el RUC del cliente o proveedor y completá sus datos." },
      { enabled: true, icon: "📱", title: "App en el celular", text: "Se instala desde el navegador, sin tiendas de aplicaciones." },
      { enabled: true, icon: "🚀", title: "Puesta en marcha guiada", text: "Un paso a paso para cargar productos, usuarios y caja el primer día." },
      { enabled: true, icon: "📊", title: "Informes para exportar", text: "Ventas, compras, inventario, clientes y finanzas, en PDF o Excel." },
      { enabled: true, icon: "🏦", title: "Bancos", text: "Cuentas bancarias con sus movimientos y saldos por moneda." },
      { enabled: true, icon: "🌎", title: "Varias monedas", text: "Guaraníes, dólares y reales, con la cotización del día." } ] },

  // Servicios
  services: { enabled: true, eyebrow: "Servicios", title: "Te dejamos todo funcionando",
    subtitle: "No solo el sistema: armamos tu presencia en internet y nos ocupamos de que todo ande.",
    items: [
      { enabled: true, icon: "🌐", title: "Página web", text: "Diseñamos la web de tu negocio, lista para el celular, con tu marca, tus servicios y el botón de WhatsApp.",
        benefits: ["Diseño a medida con tu logo y colores", "Pensada primero para el celular", "Formulario y WhatsApp para recibir consultas"] },
      { enabled: true, icon: "🖥️", title: "Hosting y dominio", text: "Nos encargamos del alojamiento, el dominio y el certificado de seguridad, para que no tengas que pensar en eso.",
        benefits: ["Dominio propio (tunegocio.com.py)", "Conexión segura con candado (HTTPS)", "Mantenimiento y actualizaciones"] },
      { enabled: true, icon: "🚀", title: "Puesta en marcha", text: "Cargamos tus productos, clientes y usuarios, configuramos todo y capacitamos a tu equipo.",
        benefits: ["Carga inicial de datos", "Usuarios y permisos para cada persona", "Capacitación y acompañamiento al empezar"] } ],
    button: { enabled: true, text: "Quiero mi web y sistema funcionando", message: "¡Hola! Quiero que me armen la página web y dejen todo funcionando." } },

  // Apartado especial: API de WhatsApp
  waApi: { enabled: true, eyebrow: "Especialistas en WhatsApp", title: "Implementamos la API oficial de WhatsApp en tu negocio",
    subtitle: "Mensajes automáticos desde tu número de empresa, sin depender de que alguien los mande a mano.",
    steps: [
      { title: "Verificación del negocio", text: "Te guiamos en la verificación de tu empresa ante Meta y en la cuenta de WhatsApp Business." },
      { title: "Número dedicado", text: "Configuramos el número de tu empresa para enviar y recibir mensajes desde el sistema." },
      { title: "Plantillas aprobadas", text: "Redactamos las plantillas de mensajes y las presentamos para su aprobación." },
      { title: "Conexión con tu sistema", text: "Conectamos WhatsApp con Listo para que los mensajes salgan solos." } ],
    uses: ["Recordatorio de turno o service", "Confirmación de pedidos y presupuestos", "Aviso de cuotas por vencer", "Saludo de cumpleaños y promociones", "Encuesta después de la atención"],
    usesTitle: "Mensajes que se envían solos",
    sample: { label: "Ejemplo de mensaje", text: "Hola María 👋 Te recordamos tu turno de mañana, jueves a las 10:00. Respondé 1 para confirmar o 2 para cambiar el horario.", time: "09:00" },
    button: { enabled: true, text: "Quiero WhatsApp automático", message: "¡Hola! Me interesa implementar la API de WhatsApp en mi negocio." } },

  // Datos propios del producto (no son cifras de clientes).
  statistics: { enabled: true, eyebrow: "En números", title: "Listo System, por dentro", animate: true,
    items: [
      { enabled: true, value: 9, prefix: "", suffix: "", title: "Roles de usuario", description: "del propietario al técnico, cada uno con su acceso" },
      { enabled: true, value: 3, prefix: "", suffix: "", title: "Frecuencias de cuota", description: "mensual, quincenal y semanal" },
      { enabled: true, value: 2, prefix: "", suffix: "", title: "Cierres de caja", description: "X parcial y Z final" },
      { enabled: true, value: 2, prefix: "+", suffix: "", title: "Monedas extra", description: "dólar y real, con cotización" } ] },

  // Testimonios. "featured" = DOS tarjetas fijas arriba (máximo 2). "carousel" = carrusel que se mueve de derecha a izquierda debajo.
  // Cada testimonio: name, company, segment (rubro), text. Foto opcional: photo: "images/archivo.jpg" (sin foto se muestran las iniciales).
  // Agregue "rating: 5" solo si quiere mostrar estrellas. Use enabled:false para ocultar un testimonio o un bloque entero.
  testimonials: { enabled: true, eyebrow: "Testimonios", title: "Quien lo usa, lo recomienda",
    subtitle: "Opiniones de comerciantes que ordenaron ventas, caja y crédito.",
    featured: { enabled: true, items: [
      { enabled: true, name: "Roberto Acosta", photo: "", company: "Minimercado La Economía", segment: "Minimercado",
        text: "El sistema es muy bueno, pero quiero destacar especialmente la atención que recibimos. Siempre que necesitamos ayuda tenemos a alguien que nos responde y nos acompaña. Eso vale muchísimo, porque uno no quiere solamente contratar un sistema, también necesita saber que tiene respaldo." },
      { enabled: true, name: "Lorena Duarte", photo: "", company: "Moda Urbana", segment: "Tienda de ropa",
        text: "Buscábamos algo que nos ayudara a administrar mejor el negocio sin tener que aprender a manejar un sistema complicado. Con LISTO encontramos justamente eso. Es práctico, fácil de utilizar y nos permite tener más orden en nuestro trabajo." } ] },
    carousel: { enabled: true, seconds: 50, items: [
      { enabled: true, name: "Andrea Fernández", photo: "", company: "Detalles & Hogar", segment: "Emprendimiento",
        text: "Cuando uno empieza un emprendimiento, tiene que encargarse de absolutamente todo. LISTO fue una gran ayuda para comenzar a organizarme mejor y trabajar de una manera más profesional. Me gusta porque es fácil de entender y no tiene esa complicación que muchas veces tienen otros sistemas." },
      { enabled: true, name: "Patricia Ramírez", photo: "", company: "Restaurante Sabor Casero", segment: "Gastronomía",
        text: "En nuestro rubro necesitamos rapidez y organización. LISTO nos ayudó bastante a simplificar el trabajo. El equipo pudo aprender a utilizarlo sin complicaciones y ahora tenemos una herramienta que realmente nos facilita las tareas de todos los días." },
      { enabled: true, name: "Miguel González", photo: "", company: "Lubricentro El Motor", segment: "Lubricentro",
        text: "Lo que más valoro es que es sencillo y práctico. No necesitás ser un experto para aprender a utilizarlo. Desde que empezamos a trabajar con LISTO tenemos un mejor control de nuestro negocio y eso nos facilita muchísimo el día a día." },
      { enabled: true, name: "Carlos Benítez", photo: "", company: "Ferretería San Miguel", segment: "Ferretería",
        text: "La verdad que estamos muy conformes con LISTO. Es un sistema fácil de usar y nos ayuda muchísimo a tener todo más organizado. Antes perdíamos bastante tiempo llevando los controles manualmente. Ahora tenemos todo mucho más práctico y podemos trabajar con mayor tranquilidad." } ] } },

  // Precios y módulos por plan: edite libremente (price, popular, badge y la lista de recursos).
  pricing: { enabled: true, eyebrow: "Planes y precios", title: "Elegí el nivel que necesita tu negocio",
    subtitle: "Cada plan habilita más módulos y niveles de acceso. Valores en guaraníes.",
    currency: "Gs.", locale: "es-PY",
    plans: [
      { id: "basic", enabled: true, name: "Plan Básico", subtitle: "Vender y cobrar", description: "Lo esencial para vender, cobrar y llevar el control del día.",
        price: 149000, oldPrice: null, period: "/mes", note: "Sin permanencia.", popular: false, badge: "", buttonText: "Contratar Básico",
        message: "¡Hola! Me interesa el Plan Básico de Listo System.",
        features: [ y("Productos, categorías y clientes"), y("Punto de venta (POS) con ticket"), y("Historial de ventas, devoluciones y anulaciones"),
          y("Apertura y cierre de caja"), y("Acceso: propietario y vendedor"),
          n("Cierres X y Z, retiros e ingresos"), n("Presupuestos y pedidos de WhatsApp"), n("Venta en cuotas con recargo y mora"),
          n("Cuentas por cobrar y estado de cuenta"), n("Inventario físico y etiquetas"), n("Actualización masiva de precios"),
          n("Delivery con prueba de entrega"), n("Varias cajas y cotización USD/BRL"), y("Soporte por WhatsApp") ] },
      { id: "professional", enabled: true, name: "Plan Profesional", subtitle: "Crédito y control", description: "Crédito en cuotas, caja completa y control de stock para crecer con orden.",
        price: 199000, oldPrice: null, period: "/mes", note: "El mejor equilibrio entre recursos y precio.", popular: true, badge: "MÁS VENDIDO", buttonText: "Contratar Profesional",
        message: "¡Hola! Me interesa el Plan Profesional de Listo System.",
        features: [ y("Productos, categorías y clientes"), y("Punto de venta (POS) con ticket"), y("Historial de ventas, devoluciones y anulaciones"),
          y("Apertura y cierre de caja"), y("Acceso: propietario, gerente y vendedor"),
          y("Cierres X y Z, retiros e ingresos"), y("Presupuestos y pedidos de WhatsApp"), y("Venta en cuotas con recargo y mora"),
          y("Cuentas por cobrar y estado de cuenta"), y("Inventario físico y etiquetas"), y("Actualización masiva de precios"),
          n("Delivery con prueba de entrega"), n("Varias cajas y cotización USD/BRL"), y("Soporte por WhatsApp") ] },
      { id: "premium", enabled: true, name: "Plan Premium", subtitle: "Todo incluido", description: "Todos los módulos, varias cajas, delivery y soporte prioritario.",
        price: 299000, oldPrice: null, period: "/mes", note: "Ideal para varios puntos de venta.", popular: false, badge: "", buttonText: "Contratar Premium",
        message: "¡Hola! Me interesa el Plan Premium de Listo System.",
        features: [ y("Productos, categorías y clientes"), y("Punto de venta (POS) con ticket"), y("Historial de ventas, devoluciones y anulaciones"),
          y("Apertura y cierre de caja"), y("Acceso: propietario, gerente y vendedor"),
          y("Cierres X y Z, retiros e ingresos"), y("Presupuestos y pedidos de WhatsApp"), y("Venta en cuotas con recargo y mora"),
          y("Cuentas por cobrar y estado de cuenta"), y("Inventario físico y etiquetas"), y("Actualización masiva de precios"),
          y("Delivery con prueba de entrega"), y("Varias cajas y cotización USD/BRL"), y("Soporte prioritario por WhatsApp") ] }
    ] },

  faq: { enabled: true, title: "Preguntas frecuentes", subtitle: "Resolvé tus dudas antes de empezar.",
    whatsappText: "¿No encontraste tu respuesta? Escribinos por WhatsApp.",
    whatsappMessage: "¡Hola! Tengo algunas dudas sobre Listo System y me gustaría hablar con un asesor.",
    items: [
      { enabled: true, q: "¿Puedo vender a crédito en cuotas?", a: "Sí. Elegís cantidad de cuotas, frecuencia (mensual, quincenal o semanal) y fecha del primer vencimiento. El sistema calcula recargo, entrega mínima y cronograma. Solo gerente y propietario pueden ofrecer cuotas, y por ahora son en guaraníes." },
      { enabled: true, q: "¿Me sirve si recién estoy empezando?", a: "Sí. Está pensado para emprendedores y pymes: cargás tus gastos fijos, lo que querés ganar y tu sueldo como dueño, y el sistema te dice cuánto tenés que vender por día. La puesta en marcha te guía paso a paso." },
      { enabled: true, q: "¿Mis vendedores ven los costos?", a: "No. Los costos quedan para propietario, administrador, gerente, finanzas y los encargados de compras e inventario. Vendedores, cajeros y técnicos no los ven." },
      { enabled: true, q: "¿Qué sistema Listo es para mi negocio?", a: "Todos traen ventas, caja, stock, compras y finanzas. Flux suma la caja rápida del minimercado: códigos cortos, venta por kilo, etiquetas de balanza y pantalla del cliente. Krom suma servicio técnico para ferreterías (presupuestos técnicos, órdenes de trabajo, agenda y técnicos). Sabra suma lo del taller mecánico: ficha del vehículo, repuestos por modelo, recordatorios de service y mecánicos. Clinic suma lo de la clínica estética: agenda por profesional y cabina, ficha clínica, paquetes de sesiones y comisiones." },
      { enabled: true, q: "¿Me hacen también la página web?", a: "Sí. Diseñamos la página web de tu negocio y nos encargamos del hosting, el dominio y la conexión segura. Te la entregamos funcionando." },
      { enabled: true, q: "¿Qué hace falta para usar la API de WhatsApp?", a: "Un número de teléfono para la empresa y la verificación del negocio ante Meta. Nosotros te guiamos en todo el proceso, armamos las plantillas de mensajes y lo conectamos con tu sistema." },
      { enabled: true, q: "¿Funciona sin internet?", a: "No. El sistema necesita conexión a internet para guardar y consultar la información." },
      { enabled: true, q: "¿El ticket tiene validez fiscal?", a: "El ticket es un comprobante interno, sin validez fiscal. Consultá con tu contador por la facturación legal." },
      { enabled: true, q: "¿Puedo cambiar de plan más adelante?", a: "Sí. Escribinos por WhatsApp y te ayudamos a pasar al plan que mejor se adapte a tu negocio." },
      { enabled: true, q: "¿Qué pasa si me equivoco en una venta?", a: "Podés anular o devolver desde el historial de ventas. Siempre se pide un motivo, para que quede registro." } ] },

  about: { enabled: true, eyebrow: "Sobre nosotros", title: "Hecho para comercios que venden en serio",
    description: "Listo System reúne ventas, caja, stock y crédito en un solo lugar, con permisos por nivel para que cada persona haga lo que le corresponde.",
    mission: "Nuestra misión: que cada comerciante controle su negocio con claridad.", image: "images/about.svg",
    highlights: [
      { enabled: true, title: "Crédito bajo control", text: "Cuotas, mora y cuentas por cobrar en un solo lugar." },
      { enabled: true, title: "Atención humana", text: "Un equipo disponible por WhatsApp para ayudarte." },
      { enabled: true, title: "Permisos por rol", text: "Nueve roles con accesos distintos, del propietario al técnico." } ],
    button: { enabled: true, text: "Hablar con el equipo", message: "¡Hola! Me gustaría conocer mejor Listo System." } },

  security: { enabled: true, eyebrow: "Seguridad y confianza", title: "Acceso controlado, acciones con registro",
    subtitle: "Así protege Listo System la operación de tu negocio.",
    items: [
      { enabled: true, title: "Ingreso con usuario y contraseña", text: "Solo entra quien tiene una cuenta." },
      { enabled: true, title: "Registro cerrado", text: "Los usuarios se crean únicamente desde el sistema." },
      { enabled: true, title: "Permisos por rol", text: "Nueve roles, del propietario al técnico, ven y hacen cosas distintas." },
      { enabled: true, title: "Acciones con motivo y auditoría", text: "Anular, devolver o perdonar mora exige escribir el motivo, y queda registrado quién hizo cada cambio." } ] },

  finalCta: { enabled: true, title: "¿Listo para ordenar tu negocio?", text: "Escribinos por WhatsApp y te ayudamos a elegir el plan indicado.",
    primary: { enabled: true, text: "Hablar por WhatsApp", message: "¡Hola! Quisiera solicitar información para contratar Listo System." },
    secondary: { enabled: true, text: "Ver planes", href: "#pricing" } },

  contact: { email: "", address: "" },

  socialMedia: {
    instagram: { enabled: false, name: "Instagram", short: "IG", url: "" },
    facebook:  { enabled: false, name: "Facebook",  short: "FB", url: "" },
    tiktok:    { enabled: false, name: "TikTok",    short: "TT", url: "" },
    linkedin:  { enabled: false, name: "LinkedIn",  short: "in", url: "" },
    youtube:   { enabled: false, name: "YouTube",   short: "YT", url: "" },
    x:         { enabled: false, name: "X",         short: "X",  url: "" } },

  footer: { enabled: true, description: "Sistema de gestión para emprendedores y pymes: ventas, caja, stock, finanzas y metas.",
    showNav: true, showContact: true, showSocial: true, copyright: "Todos los derechos reservados.", legal: [] }
};
