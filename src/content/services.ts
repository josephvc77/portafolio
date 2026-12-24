import type { L10n, Locale } from './types';

export interface Faq {
  q: L10n;
  a: L10n;
}

export interface Service {
  id: string;
  title: L10n;
  body: L10n;
  tech: string;
  /** Everything below feeds the service's own page. */
  slug: Record<Locale, string>;
  /** H1 and <title>: worded the way a customer would search for it. */
  heading: L10n;
  description: L10n;
  intro: L10n;
  includes: readonly L10n[];
  idealFor: L10n;
  stack: readonly string[];
  /** Project shown as a visitable example. */
  example: string;
  faqs: readonly Faq[];
}

const l = (es: string, en: string): L10n => ({ es, en });

export const SERVICES: readonly Service[] = [
  {
    id: 'websites',
    title: l('Páginas web', 'Websites'),
    body: l('Sitios rápidos, claros en el celular y preparados para Google.', 'Fast sites, clear on mobile and ready for Google.'),
    tech: 'Angular · React · SEO',
    slug: { es: 'paginas-web', en: 'websites' },
    heading: l('Desarrollo de páginas web para negocios', 'Website development for businesses'),
    description: l(
      'Programamos páginas web rápidas, a la medida de tu marca y listas para aparecer en Google. Cotiza sin compromiso y recibe el alcance por escrito.',
      'We build fast websites tailored to your brand and ready to show up on Google. Get a no-commitment quote with the scope in writing.',
    ),
    intro: l(
      'Tu página debe responder tres cosas en segundos: qué vendes, por qué confiar en ti y cómo contactarte. La diseñamos y programamos desde cero para que cargue rápido, se lea bien en el celular y Google la entienda.',
      'Your website should answer three things within seconds: what you sell, why people should trust you and how to reach you. We design and code it from scratch so it loads fast, reads well on a phone and makes sense to Google.',
    ),
    includes: [
      l('Diseño propio, no una plantilla con tu logotipo encima', 'Original design, not a template with your logo on top'),
      l('Versión pensada para celular, tableta y computadora', 'Layouts planned for phone, tablet and desktop'),
      l('SEO técnico: títulos, datos estructurados, sitemap y alta en Search Console', 'Technical SEO: titles, structured data, sitemap and Search Console setup'),
      l('Formulario de contacto y enlaces a tus canales de venta', 'Contact form and links to your sales channels'),
      l('Accesibilidad y buen rendimiento desde el diseño', 'Accessibility and performance considered from the design stage'),
      l('Publicación en tu dominio con conexión segura (HTTPS)', 'Launch on your own domain over HTTPS'),
    ],
    idealFor: l(
      'Comercios, profesionistas, consultorios, restaurantes y empresas de servicios que quieren que los encuentren.',
      'Shops, professionals, clinics, restaurants and service companies that want to be found.',
    ),
    stack: ['angular', 'react', 'typescript', 'scss', 'seo', 'performance', 'wcag'],
    example: 'kiln-coffee',
    faqs: [
      { q: l('¿Mi página va a salir en Google?', 'Will my website show up on Google?'), a: l('La entregamos lista para que Google la lea y la damos de alta en Search Console. La posición depende también de tu contenido, tu competencia y el tiempo: nadie serio puede garantizar el primer lugar.', 'We deliver it ready for Google to read and register it in Search Console. Your position also depends on your content, your competition and time: nobody serious can guarantee first place.') },
      { q: l('¿El dominio queda a mi nombre?', 'Is the domain mine?'), a: l('Es lo que recomendamos siempre: el dominio debe estar a nombre del negocio, no del programador. Queda por escrito en la propuesta.', 'That is what we always recommend: the domain should belong to the business, not the developer. It goes in writing in the proposal.') },
      { q: l('¿Pueden mejorar la página que ya tengo?', 'Can you improve the site I already have?'), a: l('Sí. Primero la revisamos y te decimos si conviene corregirla o rehacerla, y por qué.', 'Yes. We review it first and tell you whether it is worth fixing or rebuilding, and why.') },
    ],
  },
  {
    id: 'stores',
    title: l('Tiendas en línea', 'Online stores'),
    body: l('Catálogo, carrito y cobros conectados a una pasarela de pago.', 'Catalog, cart and checkout wired to a payment gateway.'),
    tech: 'Angular · Node.js · Stripe',
    slug: { es: 'tiendas-en-linea', en: 'online-stores' },
    heading: l('Desarrollo de tiendas en línea a la medida', 'Custom online store development'),
    description: l(
      'Creamos tiendas en línea con catálogo, carrito, pagos e inventario según cómo vendes. Mira un ejemplo en vivo y cotiza la tuya.',
      'We build online stores with catalog, cart, payments and inventory shaped around how you sell. See a live example and get a quote.',
    ),
    intro: l(
      'Una tienda propia trabaja mientras duermes: enseña tu catálogo, cobra y te avisa del pedido. La armamos con tus reglas de envío, tus variantes y la pasarela de pago que prefieras.',
      'A store of your own works while you sleep: it shows your catalog, takes the payment and tells you about the order. We build it around your shipping rules, your variants and the payment gateway you prefer.',
    ),
    includes: [
      l('Catálogo con categorías, variantes y búsqueda', 'Catalog with categories, variants and search'),
      l('Carrito y proceso de compra cortos y claros', 'Short, clear cart and checkout'),
      l('Cobros con una pasarela de pago, como Stripe o Mercado Pago', 'Payments through a gateway such as Stripe or Mercado Pago'),
      l('Panel para productos, pedidos e inventario', 'Admin panel for products, orders and inventory'),
      l('Correos de confirmación para ti y tu cliente', 'Confirmation emails for you and your customer'),
      l('Fichas de producto preparadas para buscadores', 'Product pages prepared for search engines'),
    ],
    idealFor: l(
      'Marcas y negocios que hoy venden por redes sociales o mensajes y ya no se dan abasto.',
      'Brands and businesses selling through social media or messages that can no longer keep up.',
    ),
    stack: ['angular', 'typescript', 'nodejs', 'nestjs', 'postgresql', 'threejs'],
    example: 'kiln-store',
    faqs: [
      { q: l('¿Conviene Shopify o una tienda a la medida?', 'Shopify or a custom store?'), a: l('Si vendes pocos productos con reglas simples, una plataforma rentada puede bastar y te lo diremos. A la medida conviene cuando tus precios, envíos, inventario o diseño no caben ahí.', 'If you sell a few products with simple rules, a hosted platform may be enough, and we will tell you so. Custom makes sense when your pricing, shipping, inventory or design does not fit there.') },
      { q: l('¿Quién recibe el dinero?', 'Who receives the money?'), a: l('Tú, directamente en tu cuenta de la pasarela de pago. La pasarela cobra su propia comisión, que separamos en la cotización.', 'You do, straight into your own payment gateway account. The gateway charges its own fee, which we list separately in the quote.') },
      { q: l('¿Puedo cargar los productos yo?', 'Can I upload products myself?'), a: l('Sí. El panel está hecho para que lo use tu equipo, y te enseñamos a manejarlo antes de publicar.', 'Yes. The admin panel is made for your team, and we show you how to use it before launch.') },
    ],
  },
  {
    id: 'systems',
    title: l('Sistemas y plataformas', 'Systems & platforms'),
    body: l('Sistemas internos y SaaS con usuarios, permisos y reportes.', 'Internal tools and SaaS with users, permissions and reports.'),
    tech: 'NestJS · PostgreSQL',
    slug: { es: 'sistemas-web', en: 'web-systems' },
    heading: l('Desarrollo de sistemas web y plataformas a la medida', 'Custom web systems and platforms'),
    description: l(
      'Programamos sistemas web a la medida: usuarios, permisos, reportes y tu propia lógica de trabajo. Conoce Pupitre, nuestra plataforma en producción.',
      'We build custom web systems: users, permissions, reports and your own workflow. See Pupitre, our platform in production.',
    ),
    intro: l(
      'Cuando el negocio depende de hojas de cálculo, mensajes y memoria, tarde o temprano algo se pierde. Convertimos ese proceso en un sistema web al que tu equipo entra con su usuario, desde cualquier lugar.',
      'When a business runs on spreadsheets, messages and memory, sooner or later something gets lost. We turn that process into a web system your team signs in to from anywhere.',
    ),
    includes: [
      l('Análisis de cómo trabajas hoy, antes de escribir código', 'A look at how you work today, before writing code'),
      l('Usuarios, roles y permisos', 'Users, roles and permissions'),
      l('Tableros y reportes que puedes exportar', 'Dashboards and reports you can export'),
      l('Arquitectura multiempresa si planeas rentar el sistema', 'Multi-tenant architecture if you plan to sell the system as a service'),
      l('Validaciones, bitácora y respaldos', 'Validation, activity log and backups'),
      l('Entrega por etapas que puedes probar', 'Delivery in stages you can try'),
    ],
    idealFor: l(
      'Empresas, escuelas y emprendimientos que quieren su propio software en lugar de adaptarse a uno ajeno.',
      'Companies, schools and startups that want their own software instead of adapting to someone else’s.',
    ),
    stack: ['angular', 'react', 'nestjs', 'django', 'postgresql', 'redis', 'rbac', 'docker'],
    example: 'pupitre',
    faqs: [
      { q: l('¿Cuándo conviene un sistema a la medida?', 'When is a custom system worth it?'), a: l('Cuando repites el mismo trabajo a mano, varias personas necesitan la misma información o ningún programa comercial sigue tus reglas.', 'When you repeat the same work by hand, several people need the same information, or no off-the-shelf program follows your rules.') },
      { q: l('¿Se puede empezar con algo pequeño?', 'Can we start small?'), a: l('Es lo mejor. Definimos la parte que más tiempo te quita, la ponemos a funcionar y crecemos desde ahí.', 'That is the best way. We pick the part that takes most of your time, get it running and grow from there.') },
      { q: l('¿Pueden pasar mis datos de Excel?', 'Can you import my Excel data?'), a: l('Sí. Revisamos tus archivos, los limpiamos contigo y los importamos al sistema.', 'Yes. We review your files, clean them up with you and import them into the system.') },
    ],
  },
  {
    id: 'apps',
    title: l('Apps móviles', 'Mobile apps'),
    body: l('Android e iOS compartiendo base de código con tu sistema web.', 'Android and iOS sharing a codebase with your web system.'),
    tech: 'React Native · Capacitor',
    slug: { es: 'apps-moviles', en: 'mobile-apps' },
    heading: l('Desarrollo de apps móviles para Android y iOS', 'Mobile app development for Android and iOS'),
    description: l(
      'Desarrollamos apps para Android y iOS con una sola base de código, conectadas a tu sistema. Cuéntanos tu idea y recibe una propuesta por escrito.',
      'We build Android and iOS apps from a single codebase, connected to your system. Tell us your idea and get a written proposal.',
    ),
    intro: l(
      'No todos los negocios necesitan una app, y te lo vamos a decir si es tu caso. Cuando sí tiene sentido (uso diario, notificaciones, cámara o trabajo en campo), la hacemos para Android y iOS con una sola base de código.',
      'Not every business needs an app, and we will tell you if yours does not. When it does make sense (daily use, notifications, camera or field work), we build it for Android and iOS from a single codebase.',
    ),
    includes: [
      l('Una base de código para Android y iOS', 'One codebase for Android and iOS'),
      l('Conexión con tu sistema o con un backend nuevo', 'Connection to your system or to a new backend'),
      l('Notificaciones', 'Notifications'),
      l('Uso de cámara, archivos y ubicación cuando haga falta', 'Camera, files and location when needed'),
      l('Pruebas en dispositivos reales', 'Testing on real devices'),
      l('Preparación para publicar en las tiendas', 'Preparation for publishing in the stores'),
    ],
    idealFor: l(
      'Negocios con clientes frecuentes o con personal que trabaja desde el teléfono.',
      'Businesses with returning customers or staff who work from their phones.',
    ),
    stack: ['react-native', 'angular', 'typescript', 'nestjs', 'django', 'rest-api'],
    example: 'ikigai',
    faqs: [
      { q: l('¿Necesito una app o basta una página web?', 'Do I need an app or is a website enough?'), a: l('Si tus clientes entran de vez en cuando, una buena página web cuesta menos y llega a más gente. Una app se justifica con uso frecuente o funciones del teléfono.', 'If customers visit now and then, a good website costs less and reaches more people. An app is justified by frequent use or phone features.') },
      { q: l('¿Las cuentas de las tiendas son mías?', 'Do the store accounts belong to me?'), a: l('Sí, deben estar a tu nombre. Apple y Google cobran por ellas y ese costo va aparte del desarrollo.', 'Yes, they should be in your name. Apple and Google charge for them, and that cost is separate from development.') },
    ],
  },
  {
    id: 'backend',
    title: l('Backend e integraciones', 'Backend & integrations'),
    body: l('APIs seguras, automatizaciones, pagos, correo e IA.', 'Secure APIs, automations, payments, email and AI.'),
    tech: 'NestJS · Django · Docker',
    slug: { es: 'backend-e-integraciones', en: 'backend-integrations' },
    heading: l('Desarrollo backend, APIs e integraciones', 'Backend, API and integration development'),
    description: l(
      'Conectamos tus sistemas entre sí y con pagos, correo e inteligencia artificial. APIs seguras y documentadas con NestJS, Django y PostgreSQL.',
      'We connect your systems to each other and to payments, email and AI. Secure, documented APIs with NestJS, Django and PostgreSQL.',
    ),
    intro: l(
      'Es la parte que no se ve y sostiene todo lo demás. Diseñamos la base de datos, las APIs y las automatizaciones para que la información pase de un sistema a otro sin que nadie la copie a mano.',
      'It is the part nobody sees and everything else depends on. We design the database, APIs and automations so information moves between systems without anyone copying it by hand.',
    ),
    includes: [
      l('APIs REST documentadas', 'Documented REST APIs'),
      l('Diseño y optimización de base de datos', 'Database design and tuning'),
      l('Integración con pagos, correo y mensajería', 'Payment, email and messaging integrations'),
      l('Automatizaciones y funciones con inteligencia artificial', 'Automations and AI features'),
      l('Autenticación, permisos y límites de uso', 'Authentication, permissions and rate limits'),
      l('Despliegue con Docker', 'Docker-based deployment'),
    ],
    idealFor: l(
      'Equipos que ya tienen un sistema y necesitan ampliarlo, conectarlo o ponerlo en orden.',
      'Teams that already have a system and need to extend, connect or tidy it up.',
    ),
    stack: ['nestjs', 'nodejs', 'django', 'spring-boot', 'prisma', 'postgresql', 'redis', 'docker', 'gemini-api'],
    example: 'pupitre',
    faqs: [
      { q: l('¿Trabajan con código de otro equipo?', 'Do you work with another team’s code?'), a: l('Sí. Empezamos con una revisión para saber en qué estado está y qué riesgos tiene antes de comprometer fechas.', 'Yes. We start with a review to learn its condition and risks before committing to dates.') },
      { q: l('¿Pueden conectar un programa que ya uso?', 'Can you connect a program I already use?'), a: l('Si ese programa ofrece una API o una forma de exportar datos, casi siempre. Lo confirmamos antes de cotizar.', 'If that program offers an API or a way to export data, almost always. We confirm it before quoting.') },
    ],
  },
  {
    id: 'support',
    title: l('Soporte y mantenimiento', 'Support & maintenance'),
    body: l('Monitoreo, respaldos, actualizaciones y mejoras continuas.', 'Monitoring, backups, updates and ongoing improvements.'),
    tech: 'Linux · Cloudflare',
    slug: { es: 'soporte-y-mantenimiento', en: 'support-maintenance' },
    heading: l('Mantenimiento de páginas web y sistemas', 'Website and system maintenance'),
    description: l(
      'Cuidamos tu página o sistema: respaldos, actualizaciones de seguridad, monitoreo y cambios de contenido. También si lo hizo otro programador.',
      'We look after your website or system: backups, security updates, monitoring and content changes. Even if another developer built it.',
    ),
    intro: l(
      'Publicar es el principio. Un sitio sin atención se vuelve lento, inseguro y viejo. Lo mantenemos al día, respaldado y vigilado, para que te enteres de un problema por nosotros y no por un cliente.',
      'Launching is the beginning. A neglected site becomes slow, insecure and outdated. We keep it updated, backed up and monitored, so you hear about a problem from us and not from a customer.',
    ),
    includes: [
      l('Monitoreo de disponibilidad', 'Uptime monitoring'),
      l('Respaldos y prueba de restauración', 'Backups with restore tests'),
      l('Actualizaciones de seguridad', 'Security updates'),
      l('Cambios de textos, imágenes y secciones', 'Text, image and section changes'),
      l('Revisión de velocidad y SEO', 'Speed and SEO reviews'),
    ],
    idealFor: l('Quien ya tiene un sitio o sistema y nadie que lo atienda.', 'Anyone with a website or system and nobody looking after it.'),
    stack: ['linux', 'docker', 'ci-cd', 'performance', 'seo'],
    example: 'pupitre',
    faqs: [
      { q: l('Mi programador desapareció, ¿me pueden ayudar?', 'My developer disappeared, can you help?'), a: l('Sí. Empezamos por recuperar los accesos que son tuyos (dominio, hospedaje, código) y hacer un respaldo antes de tocar nada.', 'Yes. We start by recovering the access that belongs to you (domain, hosting, code) and making a backup before touching anything.') },
      { q: l('¿Puedo pedir solo un arreglo?', 'Can I ask for a single fix?'), a: l('Sí. Lo cotizamos por separado, sin obligarte a contratar mantenimiento.', 'Yes. We quote it separately, with no obligation to sign up for maintenance.') },
    ],
  },
];

/** Scroll story next to the 3D scene; one step per shape (see three/process/shapes.ts). */
export const STEPS: readonly { title: L10n; body: L10n }[] = [
  { title: { es: 'La idea', en: 'The idea' }, body: { es: 'Platicamos sobre tu negocio, tu meta y tu presupuesto, y lo convertimos en un alcance concreto.', en: 'We talk about your business, goal and budget, and turn them into a concrete scope.' } },
  { title: { es: 'Diseño web', en: 'Web design' }, body: { es: 'La estructura y la identidad aparecen en pantalla. Las ajustamos contigo antes de construir.', en: 'Structure and identity show up on screen. We refine them with you before building.' } },
  { title: { es: 'En tu bolsillo', en: 'In your pocket' }, body: { es: 'Cada vista se piensa para el celular, donde llega buena parte de tus clientes.', en: 'Every view is designed for phones, where many of your customers arrive.' } },
  { title: { es: 'Backend y datos', en: 'Backend & data' }, body: { es: 'API, base de datos, permisos y respaldos: lo que sostiene el producto.', en: 'API, database, permissions and backups: what holds the product up.' } },
  { title: { es: 'En producción', en: 'In production' }, body: { es: 'Lo publicamos, lo monitoreamos y seguimos mejorándolo contigo.', en: 'We launch it, monitor it and keep improving it with you.' } },
];
