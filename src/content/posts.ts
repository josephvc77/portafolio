import type { L10n, Locale } from './types';

export interface PostSection {
  heading: L10n;
  body: readonly L10n[];
  list?: readonly L10n[];
}

export interface Post {
  id: string;
  slug: Record<Locale, string>;
  title: L10n;
  description: L10n;
  /** ISO dates. Bump `updated` only when the text really changes: it feeds the sitemap. */
  published: string;
  updated: string;
  intro: L10n;
  sections: readonly PostSection[];
  /** Service linked at the end of the article. */
  service: string;
}

const l = (es: string, en: string): L10n => ({ es, en });

export const POSTS: readonly Post[] = [
  {
    id: 'website-cost',
    slug: { es: 'cuanto-cuesta-una-pagina-web', en: 'how-much-does-a-website-cost' },
    title: l('¿Cuánto cuesta una página web y de qué depende?', 'How much does a website cost, and what does it depend on?'),
    description: l(
      'Qué mueve el precio de una página web, qué costos se repiten cada año y cómo pedir cotizaciones que de verdad puedas comparar.',
      'What drives the price of a website, which costs come back every year and how to ask for quotes you can actually compare.',
    ),
    published: '2026-12-23',
    updated: '2026-12-23',
    intro: l(
      'Dos cotizaciones para «una página web» pueden diferir diez veces y ser honestas las dos. Casi siempre es porque no están cotizando lo mismo. Esto es lo que cambia el precio.',
      'Two quotes for “a website” can differ tenfold and both be honest. Usually they are not quoting the same thing. This is what changes the price.',
    ),
    sections: [
      {
        heading: l('El precio sigue al trabajo', 'The price follows the work'),
        body: [
          l('Una página de una sola pantalla con tus datos y una tienda con inventario se llaman igual, pero son proyectos distintos. Lo que cuenta es cuántas pantallas hay, cuánta lógica tienen y cuánto contenido falta preparar.', 'A single screen with your details and a store with inventory share a name, but they are different projects. What counts is how many screens there are, how much logic they hold and how much content still has to be prepared.'),
        ],
        list: [
          l('Funciones: un formulario es sencillo; pagos, cuentas de usuario o reservas necesitan backend y pruebas.', 'Features: a form is simple; payments, user accounts or bookings need a backend and testing.'),
          l('Diseño: adaptar una plantilla cuesta menos que diseñar desde cero para tu marca.', 'Design: adapting a template costs less than designing from scratch for your brand.'),
          l('Contenido: escribir los textos y producir las fotos también es trabajo, lo haga quien lo haga.', 'Content: writing copy and producing photos is work too, whoever does it.'),
          l('Integraciones: conectar tu punto de venta, tu facturación o tu correo suma horas.', 'Integrations: connecting your point of sale, invoicing or email adds hours.'),
        ],
      },
      {
        heading: l('Los costos que se repiten', 'The costs that come back'),
        body: [
          l('El desarrollo se paga una vez, pero un sitio tiene gastos cada mes o cada año: dominio, hospedaje, mantenimiento y, si vendes en línea, la comisión de la pasarela de pago. Una buena cotización los pone aparte. Si no aparecen, pregunta.', 'Development is paid once, but a website has monthly or yearly expenses: domain, hosting, maintenance and, if you sell online, the payment gateway fee. A good quote lists them separately. If they are missing, ask.'),
        ],
      },
      {
        heading: l('Cómo comparar cotizaciones', 'How to compare quotes'),
        body: [l('Pide lo mismo a todos y que te respondan por escrito:', 'Ask everyone for the same thing and get the answers in writing:')],
        list: [
          l('Qué incluye y qué no.', 'What is included and what is not.'),
          l('Fecha de entrega y qué pasa si se retrasa.', 'Delivery date and what happens if it slips.'),
          l('Cuántas rondas de cambios hay.', 'How many rounds of changes there are.'),
          l('Quién queda como dueño del dominio, el código y las cuentas.', 'Who ends up owning the domain, the code and the accounts.'),
          l('Cuánto cuesta mantenerlo después.', 'What it costs to maintain afterwards.'),
        ],
      },
      {
        heading: l('Señales de alerta', 'Warning signs'),
        body: [
          l('Desconfía de quien te garantiza el primer lugar en Google, registra tu dominio a su nombre o cotiza sin hacerte preguntas. Un precio muy bajo no siempre es malo, pero sí conviene saber qué quedó fuera.', 'Be wary of anyone who guarantees first place on Google, registers your domain in their own name or quotes without asking questions. A very low price is not always bad, but it is worth knowing what was left out.'),
        ],
      },
    ],
    service: 'websites',
  },
  {
    id: 'hire-developer',
    slug: { es: 'programador-freelance-agencia-o-estudio', en: 'freelance-developer-agency-or-studio' },
    title: l('¿Programador freelance, agencia o estudio? Cómo elegir', 'Freelance developer, agency or studio? How to choose'),
    description: l(
      'Ventajas y riesgos de contratar a un programador independiente, una agencia o un estudio de desarrollo, y las preguntas que debes hacer antes de pagar.',
      'The pros and risks of hiring an independent developer, an agency or a development studio, and the questions to ask before you pay.',
    ),
    published: '2026-12-23',
    updated: '2026-12-23',
    intro: l(
      'Las tres opciones pueden salir muy bien o muy mal. Depende del tamaño de tu proyecto y de lo que dejes por escrito. Nosotros somos un estudio, así que toma esta guía sabiendo de qué lado estamos.',
      'All three can go very well or very badly. It depends on the size of your project and on what you put in writing. We are a studio, so read this guide knowing which side we are on.',
    ),
    sections: [
      {
        heading: l('Programador freelance', 'Freelance developer'),
        body: [
          l('Suele ser la opción más económica y directa: hablas con quien escribe el código. Funciona muy bien para proyectos acotados. El riesgo es que todo depende de una sola persona; si se enferma o se ocupa, tu proyecto se detiene.', 'Usually the most affordable and direct option: you talk to the person writing the code. It works very well for well-defined projects. The risk is that everything depends on one person; if they fall ill or get busy, your project stops.'),
        ],
      },
      {
        heading: l('Agencia', 'Agency'),
        body: [
          l('Reúne diseño, publicidad y desarrollo, y puede llevar campañas completas. A cambio, hay más intermediarios y un costo mayor. Pregunta si programan ellos o subcontratan, y quién dará soporte después.', 'It brings together design, advertising and development, and can run full campaigns. In exchange there are more go-betweens and a higher cost. Ask whether they code in-house or subcontract, and who will provide support afterwards.'),
        ],
      },
      {
        heading: l('Estudio de desarrollo', 'Development studio'),
        body: [
          l('Está en medio: un equipo pequeño centrado en construir software. Conviene para sistemas, tiendas y apps que van a crecer. No es lo ideal si lo que buscas es sobre todo publicidad o redes sociales.', 'It sits in between: a small team focused on building software. It suits systems, stores and apps that will grow. It is not ideal if what you mostly need is advertising or social media.'),
        ],
      },
      {
        heading: l('Qué preguntar antes de pagar', 'What to ask before you pay'),
        body: [l('Sirve igual para los tres:', 'It works for all three:')],
        list: [
          l('¿Puedo abrir y usar algo que hayas hecho?', 'Can I open and use something you have built?'),
          l('¿Voy a ver avances que funcionen, o solo imágenes?', 'Will I see working progress, or only pictures?'),
          l('¿El código, el dominio y las cuentas quedan a mi nombre?', 'Will the code, domain and accounts be in my name?'),
          l('¿Qué pasa con los respaldos y las actualizaciones después de publicar?', 'What happens with backups and updates after launch?'),
          l('¿Me das el alcance, el precio y la fecha por escrito?', 'Will you give me the scope, price and date in writing?'),
        ],
      },
      {
        heading: l('Una prueba sencilla', 'A simple test'),
        body: [
          l('Cuéntale tu idea en cinco minutos y fíjate en qué responde. Quien te pregunta por tu negocio antes de hablar de tecnología suele entregar mejor que quien te da un precio de inmediato.', 'Describe your idea in five minutes and watch the reply. Someone who asks about your business before talking about technology usually delivers better than someone who gives you a price on the spot.'),
        ],
      },
    ],
    service: 'systems',
  },
  {
    id: 'show-up-on-google',
    slug: { es: 'como-aparecer-en-google', en: 'how-to-show-up-on-google' },
    title: l('Cómo aparecer en Google con un negocio local', 'How to show up on Google as a local business'),
    description: l(
      'Cinco pasos concretos para que te encuentren en Google: Perfil de Negocio, una página por servicio, velocidad, reseñas y Search Console.',
      'Five concrete steps to be found on Google: Business Profile, one page per service, speed, reviews and Search Console.',
    ),
    published: '2026-12-23',
    updated: '2026-12-23',
    intro: l(
      'No hay truco secreto. Google intenta mostrar negocios reales con información clara. Estos cinco pasos cubren casi todo lo que depende de ti, y los dos primeros los puedes hacer hoy.',
      'There is no secret trick. Google tries to show real businesses with clear information. These five steps cover almost everything in your control, and you can do the first two today.',
    ),
    sections: [
      {
        heading: l('1. Crea tu Perfil de Negocio', '1. Create your Business Profile'),
        body: [l('Es gratuito y es lo que aparece en el mapa. Registra nombre, categoría, horarios, zona de servicio y fotos reales. Los datos deben coincidir con los de tu página.', 'It is free and it is what shows up on the map. Add your name, category, hours, service area and real photos. The details should match the ones on your website.')],
      },
      {
        heading: l('2. Una página por cada servicio', '2. One page per service'),
        body: [l('Si ofreces tres servicios, explica cada uno en su propia página, con las palabras que usaría tu cliente y no con las de tu gremio. Una sola página que menciona todo compite mal por cualquier búsqueda.', 'If you offer three services, explain each one on its own page, using your customer’s words rather than your trade’s. A single page that mentions everything competes poorly for any search.')],
      },
      {
        heading: l('3. Que cargue rápido en el celular', '3. Make it load fast on phones'),
        body: [l('Usa imágenes ligeras y quita lo que no ayude a decidir. Puedes medir tu página gratis con PageSpeed Insights, de Google.', 'Use lightweight images and remove whatever does not help people decide. You can measure your site for free with Google’s PageSpeed Insights.')],
      },
      {
        heading: l('4. Pide reseñas reales', '4. Ask for real reviews'),
        body: [l('Después de entregar un trabajo, manda el enlace directo para dejar una reseña. No las compres: va contra las reglas de Google y se nota.', 'After you finish a job, send the direct link to leave a review. Do not buy them: it breaks Google’s rules and it shows.')],
      },
      {
        heading: l('5. Mide con Search Console', '5. Measure with Search Console'),
        body: [
          l('Es gratis y te dice por qué búsquedas apareces, qué páginas conoce Google y qué errores encontró. Registra también tu sitio en Bing Webmaster Tools; toma unos minutos.', 'It is free and tells you which searches you appear for, which pages Google knows and what errors it found. Register your site in Bing Webmaster Tools too; it takes a few minutes.'),
          l('Ten paciencia: los resultados tardan semanas o meses. La constancia cuenta más que los trucos.', 'Be patient: results take weeks or months. Consistency matters more than tricks.'),
        ],
      },
    ],
    service: 'websites',
  },
  {
    id: 'website-or-social',
    slug: { es: 'pagina-web-o-redes-sociales', en: 'website-or-social-media' },
    title: l('Página web o redes sociales: ¿qué necesita tu negocio?', 'Website or social media: what does your business need?'),
    description: l(
      'Qué aporta cada una, cuándo basta con redes sociales y cuándo te está costando clientes no tener página web propia.',
      'What each one gives you, when social media is enough and when not having your own website is costing you customers.',
    ),
    published: '2026-12-23',
    updated: '2026-12-23',
    intro: l(
      'Muchos negocios venden bien solo con redes. Otros pierden clientes todos los días porque nadie los encuentra fuera de ellas. Así puedes saber en cuál estás.',
      'Many businesses sell well with social media alone. Others lose customers every day because nobody can find them anywhere else. Here is how to tell which one you are.',
    ),
    sections: [
      {
        heading: l('Lo que te dan las redes', 'What social media gives you'),
        body: [l('Alcance y conversación: sirven para que te descubran y para resolver dudas rápido. Pero el algoritmo decide quién te ve, y una cuenta bloqueada o robada puede dejarte sin clientes de un día para otro.', 'Reach and conversation: they help people discover you and get quick answers. But the algorithm decides who sees you, and a blocked or stolen account can leave you without customers overnight.')],
      },
      {
        heading: l('Lo que te da tu página', 'What your website gives you'),
        body: [l('Es tuya. Ordenas la información como quieras, apareces cuando alguien busca lo que vendes y no compites con el video de al lado. También da confianza: mucha gente revisa si tienes página antes de pagar.', 'It is yours. You organize the information as you like, you appear when someone searches for what you sell and you do not compete with the next video. It also builds trust: many people check whether you have a website before paying.')],
      },
      {
        heading: l('Señales de que ya la necesitas', 'Signs you already need one'),
        body: [],
        list: [
          l('Contestas las mismas preguntas todos los días: precios, horarios, envíos.', 'You answer the same questions every day: prices, hours, shipping.'),
          l('Buscas tu servicio en Google y solo sale tu competencia.', 'You search for your service on Google and only your competitors show up.'),
          l('Vendes a empresas, que suelen pedir algo más formal que un perfil.', 'You sell to companies, which often expect something more formal than a profile.'),
          l('Pierdes pedidos entre los mensajes.', 'Orders get lost among your messages.'),
        ],
      },
      {
        heading: l('Juntas funcionan mejor', 'They work better together'),
        body: [l('Usa las redes para atraer y tu página para convencer: catálogo, precios, preguntas frecuentes y un contacto de un toque. Si hoy solo puedes con una, empieza por donde ya están tus clientes.', 'Use social media to attract and your website to convince: catalog, prices, frequent questions and one-tap contact. If you can only manage one today, start where your customers already are.')],
      },
    ],
    service: 'websites',
  },
];
