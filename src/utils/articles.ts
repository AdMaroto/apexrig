export interface Article {
  id: string;
  title: string;
  lang: 'es' | 'en';
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  content: string;
  author?: string;
  publishedAt?: string;
  alternateId?: string; // id of the version in the other language
}

const DEFAULT_AUTHOR = 'Equipo ApexRig';
const DEFAULT_DATE = '2026-04-15';

export const articles: Article[] = [
  {
    id: 'iracing-vs-assetto-corsa-competizione',
    title: 'iRacing vs Assetto Corsa Competizione: ¿cuál elegir en 2026?',
    lang: 'es',
    excerpt: 'Comparativa completa de los dos simuladores más serios del mercado. Física, contenido, comunidad, precio y curva de aprendizaje analizados al detalle.',
    category: 'Análisis',
    readTime: '11 min',
    image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?w=1600&h=800&fit=crop&auto=format',
    publishedAt: '2026-05-02',
    content: `
      <h2>Resumen rápido</h2>
      <p>Si quieres <strong>competir online en serio</strong>, con un sistema de licencias que premia conducción limpia y campeonatos oficiales todo el año: <strong>iRacing</strong>. Si prefieres la <strong>mejor física GT3/GT4 del mercado</strong>, compra única y un buen offline + multiplayer casual: <strong>Assetto Corsa Competizione (ACC)</strong>. Los dos son excelentes; la decisión depende más de tu objetivo que de la calidad técnica.</p>

      <h2>Modelo de negocio: el primer filtro</h2>
      <p><strong>iRacing</strong> es suscripción: 13€/mes el plan básico, más el coste extra de coches y circuitos (de 12 a 15$ cada uno). Un setup competitivo puede costarte 200-400€ de contenido. La gran ventaja: actualización continua, contenido nuevo cada trimestre.</p>
      <p><strong>ACC</strong> es compra única (~30€) más DLCs sueltos. El base game incluye todo lo necesario para empezar y cubre 4 temporadas Blancpain/SRO. DLCs añaden circuitos modernos pero no son indispensables. Coste total para divertirte: 50-80€.</p>
      <p><strong>Ganador para presupuesto ajustado:</strong> ACC. <strong>Ganador para inversión a largo plazo:</strong> iRacing si planeas darle muchas horas.</p>

      <h2>Física y feedback</h2>
      <p>Los dos están entre los <strong>top 3 simuladores</strong> en cuanto a realismo. Las diferencias son sutiles pero importantes:</p>
      <ul>
        <li><strong>iRacing</strong>: física más "predictible". Los coches se comportan de forma muy consistente vuelta a vuelta. El neumático es preciso pero algo "frío". El FFB transmite mucha información de la suspensión.</li>
        <li><strong>ACC</strong>: física más "viva". Notas más el peso del coche, las transferencias de carga son brutales. Es más exigente porque pequeños errores se castigan, pero la sensación de pilotar es superior.</li>
      </ul>
      <p>Si vienes de juegos arcade o casuales, <strong>iRacing es más fácil de coger</strong>. ACC tiene una curva de aprendizaje más empinada pero recompensa más cuando dominas un coche.</p>

      <h2>Contenido y categorías</h2>
      <p><strong>iRacing</strong>: prácticamente todo. F1, NASCAR, IndyCar, Le Mans Hypercar, GT3, GT4, Touring, dirt oval, rallycross, karts, históricos. Si te gusta cualquier categoría de motor, está. <strong>+30 circuitos</strong> escaneados con láser de altísima precisión.</p>
      <p><strong>ACC</strong>: solo GT (GT3 + GT4 + GT2 + Cup) sobre los circuitos del campeonato Blancpain/SRO. Profundidad enorme pero sin variedad. <strong>~25 circuitos</strong>, menos en cantidad pero igual de calidad.</p>
      <p>Si vives para los GT3, ACC es insuperable. Para todo lo demás, iRacing.</p>

      <h2>Multiplayer</h2>
      <p>Aquí iRacing gana por goleada. Su <strong>sistema de licencias y rating</strong> (iR + SR) hace que cada carrera te empareje con pilotos de tu nivel. Carreras oficiales 24/7, salidas cada hora, sistema antitrampas, replays, telemetría. Es lo más cerca que hay del esports profesional.</p>
      <p>ACC tiene multiplayer pero menos pulido. Servidores privados, partidas casuales, ligas organizadas por la comunidad. Funciona bien pero el matchmaking automático es más débil.</p>
      <p><strong>Para quien busca competición seria, iRacing no tiene rival.</strong> Para quien quiere "echar carreras con amigos", ACC sobra.</p>

      <h2>Comunidad y soporte</h2>
      <p><strong>iRacing</strong>: comunidad más profesional, ligas con sponsors, eSeries de F1 y NASCAR semi-oficiales. Foros activos. Atención al cliente decente.</p>
      <p><strong>ACC</strong>: comunidad GT3 muy apasionada. Servidores Discord enormes. Mods limitados (al ser Unreal Engine no es modeable como Assetto Corsa original).</p>

      <h2>Requisitos técnicos</h2>
      <p>Ambos corren bien en PC modernos pero ACC es más exigente:</p>
      <ul>
        <li><strong>iRacing</strong>: motor antiguo pero optimizado. Va bien hasta en PCs de gama media. Triple monitor a 144Hz lo aguanta cualquier RTX 3060.</li>
        <li><strong>ACC</strong>: Unreal Engine 4. A 1440p en single monitor con todo en alto pide RTX 3070 mínimo. Triple monitor a 4K = RTX 4080+.</li>
      </ul>

      <h2>Curva de aprendizaje</h2>
      <p>Para alguien que nunca ha pilotado simracing:</p>
      <ul>
        <li><strong>iRacing</strong>: 20-30 horas hasta sentirte cómodo. El sistema de licencias te obliga a empezar lento (rookie con coches "fáciles").</li>
        <li><strong>ACC</strong>: 30-50 horas. Los GT3 son coches difíciles, exigentes con la frenada y muy intolerantes con errores de gas.</li>
      </ul>
      <p>Curiosamente, los pilotos que empiezan con ACC suelen mejorar más rápido cuando luego prueban iRacing — están acostumbrados a la exigencia.</p>

      <h2>¿Cuál te conviene?</h2>
      <p><strong>Compra iRacing si:</strong></p>
      <ul>
        <li>Tu objetivo es competición online seria con sistema de rating</li>
        <li>Te interesan múltiples categorías (F1, NASCAR, GT, dirt, históricos)</li>
        <li>No te importa pagar mensualidad + DLCs</li>
        <li>Tu PC es modesto (rinde mejor que ACC)</li>
      </ul>
      <p><strong>Compra ACC si:</strong></p>
      <ul>
        <li>Solo te interesan los GT3 / Blancpain</li>
        <li>Quieres la mejor física de coche / sensación de conducción</li>
        <li>Prefieres compra única sin compromisos mensuales</li>
        <li>Tienes PC potente para sacarle el jugo gráfico</li>
      </ul>

      <h2>La opción híbrida</h2>
      <p>Muchos pilotos serios tienen <strong>ambos</strong> y los usan para distintas cosas: ACC para sesiones inmersivas de GT3 con mandos amigos, iRacing para competición seria oficial. La inversión combinada (~150€ inicial + 13€/mes) es razonable si te dedicas al simracing varias horas a la semana.</p>

      <h2>Veredicto</h2>
      <p>Como redacción, en 2026 recomendamos <strong>empezar por ACC</strong> a quien sea novato — es más barato, te enseña a pilotar coches difíciles desde el principio, y la inversión inicial es baja. Cuando lleves 3-6 meses y quieras dar el salto a competición seria, añade iRacing y aprovecha tu base sólida de pilotaje.</p>
    `
  },
  {
    id: 'cuanto-cuesta-empezar-simracing-2026',
    title: 'Cuánto cuesta empezar en simracing en 2026: presupuestos reales',
    lang: 'es',
    excerpt: 'Análisis del coste real de un setup de simracing por niveles: básico, intermedio y avanzado. Sin tonterías, con productos concretos y precios actualizados.',
    category: 'Guía',
    readTime: '9 min',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&h=800&fit=crop&auto=format',
    publishedAt: '2026-05-02',
    content: `
      <h2>La pregunta del millón</h2>
      <p>Antes de meter dinero en un setup, todo el mundo se pregunta lo mismo: <em>"¿cuánto me va a costar realmente esto?"</em>. La respuesta honesta es <strong>"depende"</strong>, pero no más de lo necesario. Aquí van presupuestos reales por nivel, con productos concretos que funcionan, sin recomendaciones infladas para sacarte más comisión.</p>

      <h2>Setup mínimo viable: 400-600€</h2>
      <p>Lo justo para tener una experiencia simracing real. Cero compromiso de calidad de force feedback, pero suficiente para ver si el hobby te engancha.</p>
      <ul>
        <li><strong>Volante + pedales</strong>: Logitech G923 (~349€) — el clásico entry-level con TRUEFORCE</li>
        <li><strong>Soporte</strong>: Next Level Wheel Stand (~129€) — plegable, portable</li>
        <li><strong>Software</strong>: Assetto Corsa (~10€ en sales) o iRacing (suscripción aparte)</li>
        <li><strong>Asiento</strong>: la silla de tu escritorio, perfectamente válida para empezar</li>
      </ul>
      <p><strong>Total: ~480-490€</strong> + lo que pagues por software.</p>
      <p>A este nivel ya puedes hacer carreras decentes en cualquier juego. Notarás muchas limitaciones (FFB básico, pedales sin load cell), pero entiendes lo que es el simracing.</p>

      <h2>Setup intermedio: 1.000-1.500€</h2>
      <p>El sweet spot del simracing amateur. Aquí entras en territorio de Direct Drive y pedales con load cell, lo que cambia radicalmente la experiencia.</p>
      <ul>
        <li><strong>Base + volante</strong>: Fanatec CSL DD 5Nm + llanta P1 (~600€ pack)</li>
        <li><strong>Pedales</strong>: Fanatec ClubSport V3 (~399€) con load cell de 90kg</li>
        <li><strong>Cockpit</strong>: GT Omega Artemis (~499€) — acero, ajustable, robusto</li>
        <li><strong>Asiento</strong>: incluido en el cockpit</li>
      </ul>
      <p><strong>Total: ~1.500€</strong>.</p>
      <p>Con esto puedes competir online de forma seria, sentir cargas reales del coche, y el equipo te durará 5+ años sin necesidad de mejorar nada salvo capricho. <strong>Es el setup que recomendamos a la mayoría</strong>.</p>

      <h2>Setup avanzado / competitivo: 2.500-4.000€</h2>
      <p>Para pilotos serios que compiten en ligas o tienen presupuesto para no escatimar.</p>
      <ul>
        <li><strong>Base Direct Drive premium</strong>: Fanatec ClubSport DD+ (~1.300€) o Simucube 2 Sport (~1.200€)</li>
        <li><strong>Llanta</strong>: Fanatec Formula V2.5 X (~600€) o BMW GT2 (~500€)</li>
        <li><strong>Pedales pro</strong>: Heusinkveld Sprint (~600€) o Asetek Forte (~700€)</li>
        <li><strong>Cockpit aluminio</strong>: Sim-Lab P1-X (~700€) o Trak Racer TR8 (~600€)</li>
        <li><strong>Asiento racing</strong>: Sparco / OMP / RECARO (~300-500€) — opcional, pero notas la diferencia</li>
      </ul>
      <p><strong>Total: ~3.000-3.500€</strong>.</p>
      <p>A este nivel estás en el <strong>top 5%</strong> de pilotos amateur del mundo en cuanto a equipamiento. La sensación es indistinguible de un coche real para el 95% de pilotos.</p>

      <h2>Costes ocultos que casi nadie menciona</h2>
      <p>Cuando calcules tu presupuesto real, no olvides:</p>
      <ul>
        <li><strong>Monitor</strong>: si tu pantalla actual es básica, considera un 27" 1440p 144Hz (200-300€). Para triple monitor, multiplica por 3 + soportes (1.000-1.500€).</li>
        <li><strong>PC</strong>: simracing moderno pide RTX 3060 mínimo (700-900€ todo el equipo si no tienes uno).</li>
        <li><strong>Software</strong>: iRacing 13€/mes + DLCs (~200€ primer año). ACC 30€ una vez. AC 10€ + mods gratis.</li>
        <li><strong>Accesorios</strong>: alfombra antideslizante (50€), regleta multipistas (30€), bridas y organizadores cables (10€).</li>
        <li><strong>Cascos / mando volante</strong>: si vas en serio, micrófono decente para Discord (50€), opcional cascos (50-200€).</li>
      </ul>

      <h2>Estrategia de inversión recomendada</h2>
      <p>Si tienes presupuesto para 1.500€ pero estás dudando, este es el orden óptimo de gasto:</p>
      <ol>
        <li>Setup básico (~500€) — empieza ya, no esperes</li>
        <li>Tras 3-6 meses: <strong>actualiza pedales</strong> a load cell antes que el volante. Cambio enorme en sensación y tiempos.</li>
        <li>Tras 12 meses: <strong>actualiza la base</strong> a Direct Drive si sigues enganchado.</li>
        <li>Cockpit y monitor: lo que esté en último orden si todavía cabes en el setup actual.</li>
      </ol>

      <h2>Lo que NO necesitas (todavía)</h2>
      <ul>
        <li>Triple monitor o VR — un solo monitor decente es suficiente los primeros 1-2 años</li>
        <li>Asiento racing carísimo — cualquier silla cómoda vale, hasta que estés en el setup pro</li>
        <li>Volante removible quick release — bonito pero innecesario los primeros años</li>
        <li>Shifter H-pattern — solo si juegas históricos / rally regularmente</li>
        <li>Handbrake — solo para rally / drift</li>
      </ul>

      <h2>Conclusión</h2>
      <p>Empezar en simracing no requiere arruinarte. Con <strong>500€</strong> tienes una experiencia real. Con <strong>1.500€</strong> tienes un setup que te sirve para competir online en serio durante años. Más allá de eso son refinamientos cada vez menos perceptibles.</p>
      <p>Lo importante: empieza con lo justo, prueba, y mejora cuando tengas claro qué te falta. <strong>Comprar caro de entrada es el error nº 1 que comete todo principiante.</strong></p>
    `
  },
  {
    id: 'logitech-g923-vs-thrustmaster-t300',
    title: 'Logitech G923 vs Thrustmaster T300 RS GT: ¿cuál comprar en 2026?',
    lang: 'es',
    excerpt: 'Comparativa directa entre los dos volantes entry-level más vendidos. Force feedback, calidad de construcción, compatibilidad y precio analizados al detalle.',
    category: 'Análisis',
    readTime: '12 min',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1600&h=800&fit=crop&auto=format',
    publishedAt: '2026-04-28',
    content: `
      <h2>Resumen rápido</h2>
      <p>Si vienes con prisa: el <strong>Logitech G923</strong> es la mejor compra si tu prioridad es presupuesto ajustado, plataforma PlayStation y simplicidad plug-and-play. El <strong>Thrustmaster T300 RS GT</strong> es claramente superior en sensación de force feedback y vale la pena los 150-200€ de diferencia si planeas tomarte el simracing en serio.</p>

      <h2>Force feedback: el factor decisivo</h2>
      <p>El G923 entrega <strong>2.3 Nm</strong> de torque mediante engranajes helicoidales y la tecnología TRUEFORCE de Logitech. Funciona, pero tiene un "ruido" mecánico (notas los engranajes) y filtra muchos detalles del asfalto.</p>
      <p>El T300 RS GT da <strong>4 Nm</strong> mediante transmisión por correa con motor brushless. La diferencia es notable desde el primer minuto: detalles más finos, vibraciones limpias, sensación más "líquida". No es Direct Drive, pero es el mejor belt drive de su rango.</p>
      <p><strong>Ganador:</strong> Thrustmaster T300 RS GT, sin discusión.</p>

      <h2>Construcción y materiales</h2>
      <p>El G923 tiene volante forrado en cuero (no Alcantara) y pedales de plástico con base metálica. Los pedales del G923 son su punto débil: el freno usa potenciómetro con tope de goma, no tiene load cell ni la opción de añadirlo.</p>
      <p>El T300 RS GT trae volante de goma con inserción de Alcantara en los laterales y pedales 3PV totalmente metálicos. El freno también es potenciómetro pero con mejor recorrido. Como bonus: la base del T300 es metálica, no plástica.</p>
      <p><strong>Ganador:</strong> T300 RS GT en construcción, G923 en accesibilidad de cuero.</p>

      <h2>Compatibilidad</h2>
      <ul>
        <li><strong>G923:</strong> PC, PS4, PS5, Xbox One, Xbox Series. La versión Xbox no es compatible con PlayStation y viceversa.</li>
        <li><strong>T300 RS GT:</strong> PC, PS4, PS5. No es compatible con Xbox.</li>
      </ul>
      <p>Si juegas en Xbox, el G923 es tu única opción de las dos. Si tienes PlayStation o PC, ambos sirven.</p>

      <h2>Software y configuración</h2>
      <p><strong>G Hub</strong> (Logitech) es simple: un slider de FFB, otro de filtros y poco más. Apto para principiantes, limitado para configuradores avanzados.</p>
      <p>El <strong>Thrustmaster Control Panel</strong> es más feo pero ofrece muchos más parámetros (overall, constant, periodic, spring, damper, auto-center). Si te gusta ajustar al milímetro, es mejor.</p>

      <h2>Precio y relación calidad-precio</h2>
      <p>El G923 ronda los <strong>349€</strong>. El T300 RS GT está sobre los <strong>549€</strong>. Es un 57% más caro.</p>
      <p>¿Vale el sobrecoste? Si vas a meter más de 200 horas al año en simracing: <strong>sí, claramente</strong>. La diferencia de FFB se nota en cada vuelta y el T300 dura años. Si solo vas a jugar de vez en cuando o quieres "probar", el G923 te da el 70% de la experiencia al 64% del precio.</p>

      <h2>¿Cuál te conviene?</h2>
      <p><strong>Compra el Logitech G923 si:</strong></p>
      <ul>
        <li>Tu presupuesto total para el setup es menos de 600€</li>
        <li>Juegas en Xbox</li>
        <li>Es tu primer volante y no estás seguro de cuánto te vas a enganchar</li>
        <li>Priorizas plug-and-play sobre calidad de feedback</li>
      </ul>
      <p><strong>Compra el Thrustmaster T300 RS GT si:</strong></p>
      <ul>
        <li>Vas a jugar regularmente (3+ sesiones a la semana)</li>
        <li>Te tomas la inmersión y la precisión en serio</li>
        <li>Tu plataforma es PC o PlayStation</li>
        <li>Planeas mejorar a pedales con load cell pronto (el T300 acepta el T-LCM/Raceline directamente)</li>
      </ul>

      <h2>Veredicto final</h2>
      <p>Como redacción, en 2026 recomendamos el <strong>T300 RS GT</strong> como el sweet spot del entry-level si el presupuesto lo permite. La diferencia de FFB justifica el precio extra y el upgrade path con sus pedales modulares es muy sólido. Para quien busca una primera toma de contacto sin compromiso, el G923 sigue siendo válido y honesto por su precio.</p>
    `
  },
  {
    id: 'mejor-volante-simracing-calidad-precio-2026',
    title: 'Mejor volante de simracing calidad-precio en 2026',
    lang: 'es',
    excerpt: 'Análisis del volante con la mejor relación calidad-precio del año por nivel: principiante, intermedio y direct drive de entrada.',
    category: 'Guía',
    readTime: '10 min',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&h=800&fit=crop&auto=format',
    publishedAt: '2026-04-30',
    content: `
      <h2>Cómo elegimos los ganadores</h2>
      <p>Para 2026 hemos analizado los volantes más vendidos en Amazon España y comunidades simracing en función de cuatro criterios: <strong>calidad del force feedback</strong>, <strong>construcción y durabilidad</strong>, <strong>compatibilidad de software</strong> y <strong>precio relativo a la competencia</strong>. No buscamos "el mejor" en términos absolutos — buscamos el que más calidad da por euro invertido.</p>

      <h2>Mejor entry-level: Logitech G923</h2>
      <p>Por debajo de 350€, el G923 sigue siendo el rey. Es robusto, plug-and-play en cualquier plataforma (PC/PS/Xbox), y aunque su FFB de 2.3 Nm con engranajes no es premium, cumple para aprender los fundamentos del simracing.</p>
      <p><strong>Por qué gana en su rango:</strong> ningún competidor en ese precio ofrece la combinación de fiabilidad + soporte multiplataforma + calidad de pedales (aunque sea estándar). Logitech lleva años perfeccionándolo.</p>
      <p><strong>Inconveniente:</strong> el FFB notas los engranajes y los pedales no son load cell. Pero por ese precio, no hay alternativa razonable.</p>

      <h2>Mejor mid-range: Fanatec CSL DD (5 Nm)</h2>
      <p>Aquí es donde 2026 ha cambiado el panorama: por <strong>449€</strong> tienes acceso a Direct Drive real. El CSL DD en su versión de 5 Nm es la puerta de entrada al "verdadero" simracing y la mejor compra si tu presupuesto está entre 400-700€.</p>
      <p><strong>Por qué gana:</strong></p>
      <ul>
        <li>Direct Drive con sensación que belt drive nunca puede igualar — sientes texturas, microcorrecciones, contacto neumático.</li>
        <li>Sistema modular Fanatec: cuando subas de gama, puedes mantener pedales, llantas y otros componentes.</li>
        <li>Calidad de construcción premium para el precio: base de metal, conectores QR, firmware actualizable.</li>
      </ul>
      <p><strong>Aviso:</strong> Fanatec tiene fama de drivers regulares y servicio técnico mejorable. Si buscas un setup "lo enchufo y funciona y nunca toco nada", quizás el T300 sigue siendo más cómodo. Pero el techo del CSL DD es mucho más alto.</p>

      <h2>Mejor "puente": Thrustmaster T300 RS GT</h2>
      <p>Si por alguna razón no quieres meterte en el ecosistema Fanatec, el T300 RS GT (549€) es el siguiente mejor mid-range. Belt drive de 4 Nm, software estable, plug-and-play casi total. Es lo que recomendamos a quien viene de un G923 y quiere mejorar sin saltar a Direct Drive.</p>

      <h2>Mejor "premium accesible": Fanatec CSL Elite</h2>
      <p>Por encima de los 700€ entras en territorio premium. El CSL Elite, con sus 8 Nm reales y construcción más robusta, es la última parada antes de los Simucube y Asetek de 1500€+.</p>
      <p>Para quien va a entrar en ligas competitivas pero no quiere invertir 2.000€, es la mejor opción del rango.</p>

      <h2>Lo que NO te recomendamos</h2>
      <ul>
        <li><strong>Volantes "gaming" tipo Hori, PXN, etc.</strong> Por debajo de 200€ no hay simracing real — son juguetes con force feedback simulado.</li>
        <li><strong>Logitech G29 / G920</strong> en 2026: técnicamente inferiores al G923 (no tienen TRUEFORCE) y solo son ~30€ más baratos. No vale la pena.</li>
        <li><strong>Volantes Mad Catz / segundas marcas chinas</strong>: drivers inestables, FFB pobre, soporte inexistente.</li>
      </ul>

      <h2>Tabla resumen 2026</h2>
      <ul>
        <li><strong>&lt; 200€</strong>: no compres volante; mejor mando + un buen monitor.</li>
        <li><strong>200-400€</strong>: Logitech G923. Punto.</li>
        <li><strong>400-600€</strong>: Fanatec CSL DD 5Nm + pedales V3 cuando puedas.</li>
        <li><strong>600-1000€</strong>: Fanatec CSL Elite o CSL DD 8Nm.</li>
        <li><strong>1000-2000€</strong>: Simucube 2 Sport, Moza R9/R12, Fanatec ClubSport DD.</li>
        <li><strong>&gt; 2000€</strong>: territorio profesional. Asetek Invicta, Simucube 2 Pro.</li>
      </ul>

      <h2>El factor pedales</h2>
      <p>Una recomendación importante para todos los rangos: <strong>no infravalores los pedales</strong>. Un volante mid-range con buenos pedales con load cell rinde más que un volante premium con pedales malos. Si tienes que recortar, recórtale al volante y mantén buenos pedales.</p>
    `
  },
  {
    id: 'configurar-force-feedback-iracing',
    title: 'Cómo configurar el force feedback en iRacing correctamente',
    lang: 'es',
    excerpt: 'Guía paso a paso para ajustar el FFB en iRacing según tu volante. Valores recomendados, errores comunes y por qué un FFB bajo es mejor que uno alto.',
    category: 'Consejos',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&h=800&fit=crop&auto=format',
    publishedAt: '2026-05-01',
    content: `
      <h2>El error más común</h2>
      <p>El primer impulso al estrenar volante es subir el FFB al 100% para "sentirlo todo". Es exactamente lo contrario de lo que debes hacer. Un FFB bien calibrado <strong>te da información</strong>, no te castiga los antebrazos. Los pilotos profesionales suelen rodar con FFB al 50-70% del torque máximo del hardware. Aprende a leer la información, no a aguantar la fuerza bruta.</p>

      <h2>Los dos sliders importantes en iRacing</h2>
      <p>iRacing tiene dos parámetros principales en el menú de control:</p>
      <ul>
        <li><strong>Strength (Fuerza):</strong> qué porcentaje del torque máximo de tu volante usa iRacing. Lo medimos en Nm del coche al volante.</li>
        <li><strong>Min Force (Fuerza mínima):</strong> compensa la zona muerta de los volantes. Cruz​ial para belt drive (G923, T300, T-GT). Innecesario para Direct Drive.</li>
      </ul>

      <h2>Configuración recomendada por hardware</h2>
      <h3>Logitech G923</h3>
      <ul>
        <li>Strength: <strong>auto</strong> (botón F) y luego ajusta hasta que el coche más exigente no clipee</li>
        <li>Min Force: <strong>10-15%</strong></li>
        <li>En G HUB: 100% overall, 0% damper, 0% spring</li>
      </ul>

      <h3>Thrustmaster T300 RS GT</h3>
      <ul>
        <li>Strength: <strong>auto + ajuste fino</strong>, target sobre 4-6 Nm</li>
        <li>Min Force: <strong>5-8%</strong> (el T300 tiene menos zona muerta que el G923)</li>
        <li>En el panel de Thrustmaster: 75% overall, 100% constant, 100% periodic, 0% spring, 0% damper</li>
      </ul>

      <h3>Fanatec CSL DD / CSL Elite (Direct Drive)</h3>
      <ul>
        <li>Strength: <strong>auto + reducción manual</strong>. Empieza al 60-70% del max</li>
        <li>Min Force: <strong>0%</strong> (Direct Drive no tiene zona muerta)</li>
        <li>En Fanatec Control Panel: SEN Auto, FF entre 50-65, FFS Peak, INT 4, FEI 100, FOR/SPR/DPR a gusto</li>
      </ul>

      <h2>El botón F: tu mejor amigo</h2>
      <p>Durante una vuelta en iRacing, mira el icono FFB arriba a la derecha (F en negro). Si parpadea en rojo, es que estás <strong>clipeando</strong>: tu volante no puede transmitir más fuerza que la que el coche está enviando. Pierdes información en los puntos críticos.</p>
      <p>Para arreglarlo: pulsa <strong>F en el menú</strong> después de haber rodado unos minutos en condiciones competitivas (curva rápida, salida exigente). iRacing detecta tu pico máximo y ajusta el strength automáticamente. Después puedes reducirlo manualmente un 5-10% si quieres más cabeza.</p>

      <h2>Errores frecuentes</h2>
      <h3>FFB demasiado fuerte</h3>
      <p>Te cansas en 30 minutos, tu precisión cae, y el volante "se mueve solo" arrancando vibraciones. La solución es bajarlo, no entrenar más fuerza.</p>

      <h3>Min Force a 0% en belt drive</h3>
      <p>En la zona central del volante (recto) no notas nada. Súbelo gradualmente hasta que sientas el centro mínimamente. Para G923, 10-15% es el típico sweet spot.</p>

      <h3>Filtros (damper, spring, friction) altos</h3>
      <p>Estos efectos son muletas. Filtran información real para "suavizar" el FFB, pero te quitan precisión. Déjalos a 0% siempre que tu volante lo permita. La excepción es algún coche concreto con FFB muy seco.</p>

      <h3>FFB diferente por coche pero ajustando "Strength" global</h3>
      <p>Cada coche en iRacing transmite distinta cantidad de FFB. La forma correcta es <strong>ajustar el strength por coche</strong> (con el botón F en cada uno) y dejar el global sin tocar. Las preferencias se guardan automáticamente.</p>

      <h2>Cómo saber que está bien configurado</h2>
      <p>Estos son los síntomas de un FFB bien calibrado:</p>
      <ul>
        <li>No clipeas en condiciones normales (luz F siempre verde, solo rojo en frenadas extremas)</li>
        <li>Sientes los pianos al pisarlos, pero no tan fuerte que te asuste</li>
        <li>Notas la pérdida de tracción trasera <em>antes</em> de irte al trompo</li>
        <li>Después de 1 hora de rodar, no tienes los antebrazos entumecidos</li>
        <li>Puedes hacer microcorrecciones precisas con muñeca, sin movimientos bruscos</li>
      </ul>

      <h2>Lección final</h2>
      <p>El FFB no es para "sentir más", es para <strong>recibir más información en menos esfuerzo</strong>. Configúralo con esa mentalidad y verás cómo bajan tus tiempos. Una buena prueba: si después de una hora rodando puedes seguir igual de preciso, está bien. Si tienes que parar a descansar los brazos, está demasiado fuerte.</p>
    `
  },
  {
    id: 'guia-completa-simracing-2024',
    title: 'Guía completa de simracing: todo lo que necesitas saber',
    lang: 'es',
    excerpt: 'Desde los conceptos básicos hasta los setups más avanzados, te enseñamos todo sobre el mundo de la simulación de carreras.',
    category: 'Guía',
    readTime: '15 min',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&h=800&fit=crop&auto=format',
    content: `
      <h2>¿Qué es el simracing?</h2>
      <p>El simracing es la simulación de carreras de coches usando hardware especializado: volantes con force feedback, pedales realistas, cockpits y software que reproduce con precisión la física de un coche real. No es solo un videojuego — es una disciplina que entrenan pilotos profesionales y donde existen campeonatos con premios millonarios.</p>
      <p>Lando Norris, Max Verstappen y Charles Leclerc, entre muchos otros pilotos de F1, usan el simracing como entrenamiento. Las academias de jóvenes talentos ya consideran las habilidades en sim como una métrica más a la hora de evaluar pilotos.</p>

      <h2>Hardware esencial</h2>
      <p>Un setup de simracing decente arranca con tres piezas: <strong>volante con force feedback</strong>, <strong>pedales</strong> (idealmente con load cell para el freno), y un <strong>soporte o cockpit</strong> que mantenga todo firme. Sin esa base, ningún software te dará la sensación correcta.</p>
      <p>El force feedback es la clave: el volante "responde" en tus manos según lo que pasa en pista. Sientes el subviraje, la pérdida de tracción trasera, los pianos, las bumps del asfalto. Es lo que separa el simracing del gaming casual.</p>

      <h2>Software: ¿por dónde empiezo?</h2>
      <p><strong>iRacing</strong> es el estándar competitivo. Servicio por suscripción, contenido premium, sistema de licencias y rating de seguridad/habilidad muy serio. Es donde están las leagues profesionales.</p>
      <p><strong>Assetto Corsa Competizione (ACC)</strong> ofrece la mejor física de GT3 y GT4. Compra única, contenido oficial Blancpain/SRO. Comunidad muy activa.</p>
      <p><strong>Assetto Corsa</strong> (el original con mods) es el más versátil. Miles de coches y circuitos creados por la comunidad. Curva de aprendizaje empinada para los mods, pero las posibilidades son infinitas.</p>
      <p><strong>Dirt Rally 2.0</strong> y <strong>EA Sports WRC</strong> son lo mejor para rally. Para principiantes con mando, F1 23/24 es accesible y entretenido.</p>

      <h2>Configuración inicial</h2>
      <p>Tres ajustes que cambian todo:</p>
      <ul>
        <li><strong>FOV correcto</strong> — usa nuestra calculadora. El FOV por defecto del juego suele estar en 90°+ y es completamente irreal en un monitor a 70cm.</li>
        <li><strong>Force feedback bien calibrado</strong> — no demasiado fuerte. Debe transmitir información, no agotarte. Empieza al 50-60% del torque máximo.</li>
        <li><strong>Posición de asiento realista</strong> — rodillas ligeramente flexionadas, brazos alcanzando el volante sin estirarse, espalda apoyada.</li>
      </ul>

      <h2>Errores comunes al empezar</h2>
      <p>Comprar el equipo más caro sin saber qué necesitas. Ignorar los pedales (es donde más se nota la mejora). Usar FOV incorrecto. Sentarte demasiado lejos del monitor. Olvidar la postura. Querer competir online antes de aprender los circuitos solo.</p>

      <h2>Progresión recomendada</h2>
      <p>Empieza con un Logitech G923 o Thrustmaster T248 + cockpit plegable. Tras 6-12 meses sabrás si te engancha y qué quieres mejorar. La progresión natural es:</p>
      <ol>
        <li>Pedales con load cell (T-LCM, V3) — cambio más grande en sensación.</li>
        <li>Base direct drive (CSL DD, Simucube Sport) — detalle de FFB en otro nivel.</li>
        <li>Cockpit de aluminio — estabilidad y rigidez para feedback puro.</li>
        <li>Triple monitor o VR — inmersión total.</li>
      </ol>

      <h2>Conclusión</h2>
      <p>El simracing es un hobby caro pero gratificante. La curva de aprendizaje es real y satisfactoria — cada décima que ganas cuesta semanas de práctica. La comunidad es enorme y hay sitio para todos los niveles, desde el dominguero hasta el aspirante a profesional.</p>
    `
  },
  {
    id: 'diferencias-niveles-equipamiento',
    title: 'Diferencias entre niveles de equipamiento',
    lang: 'es',
    excerpt: '¿Realmente notas la diferencia entre un volante básico y uno de gama alta? Analizamos las diferencias técnicas.',
    category: 'Análisis',
    readTime: '10 min',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1600&h=800&fit=crop&auto=format',
    content: `
      <h2>Belt drive vs Direct drive</h2>
      <p>Los volantes entry-level (G923, T248, T300) usan transmisión por correa. Funciona, pero pierde detalle: las correas filtran las vibraciones finas. Los direct drive (CSL DD, Simucube) tienen el motor conectado directamente al eje del volante.</p>
      <p>Resultado: percibes texturas del asfalto, microcorrecciones, contacto neumático-pista. Es como pasar de mp3 a vinilo. Una vez has probado direct drive, volver a belt drive cuesta.</p>

      <h2>Torque: ¿más es mejor?</h2>
      <p>No necesariamente. Un G923 da 2.3 Nm. Un CSL DD entrega 5-8 Nm. Un Simucube 2 Pro llega a 25 Nm. Con más torque sientes mejor las cargas, pero pasados 8-10 Nm el riesgo de fatiga (e incluso lesiones) sube. Los pros suelen rodar a 60-70% del torque máximo del hardware.</p>
      <p>Para usuarios casuales, 5 Nm es más que suficiente. Para competición seria, 8-12 Nm. Pasar de 15 Nm es ya territorio de "quiero sentirme como en un coche real" — y los coches reales pesan mucho en el volante.</p>

      <h2>Pedales: el upgrade más infravalorado</h2>
      <p>Los pedales básicos (G923) usan un potenciómetro: presionas más y registra más. Los pedales con <strong>load cell</strong> (T-LCM, V3, Heusinkveld Sprint) miden la fuerza real que aplicas.</p>
      <p>Frenas igual que en un coche real — modulación por presión, no por recorrido. Bajada de tiempos garantizada en circuitos donde el frenado importa (Nordschleife, Spa, cualquier tracción a final de recta larga).</p>

      <h2>Cockpit: estabilidad = consistencia</h2>
      <p>Un cockpit que vibra o se mueve filtra todo el feedback. Los plegables (Playseat Challenge) están bien para empezar pero limitan progresión. Los de acero (GT Omega Artemis, NLR GT Elite) son el sweet spot calidad-precio. Los de aluminio perfilado (Trak Racer, Sim-Lab) son rígidos como una roca y se ajustan a milímetros.</p>

      <h2>¿Cuándo merece la pena subir de nivel?</h2>
      <p>Cuando notes que el hardware te limita. Si ya estás en el podio de tu split en iRacing y sientes que necesitas más detalle, sube. Si todavía haces trompos en la salida, no es el hardware.</p>
      <p>La progresión típica que vemos en la comunidad: G923 → T300 + V3 → CSL DD + V3 → Simucube + Heusinkveld. Cada salto es notable, pero las ganancias relativas decrecen — la mejora de G923 a T300 es enorme; la de Simucube Sport a Pro es marginal.</p>

      <h2>Conclusión</h2>
      <p>Sí, se nota la diferencia. Pero el orden de magnitud importa: pasar de pedales sin load cell a load cell mejora más tus tiempos que pasar de un Belt Drive de 8 Nm a un Direct Drive de 10 Nm. Prioriza pedales primero, base después.</p>
    `
  },
  {
    id: 'errores-comunes-empezar',
    title: '10 errores comunes al empezar en simracing',
    lang: 'es',
    excerpt: 'Evita los fallos que cometen los principiantes y ahorra tiempo y dinero con estos consejos.',
    category: 'Consejos',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1600&h=800&fit=crop&auto=format',
    content: `
      <h2>1. Comprar caro de entrada</h2>
      <p>Gastar 2.000€ sin haber probado nunca un volante decente es tirar dinero. Empieza con 300-500€, aprende qué te gusta, y mejora con criterio. Si te enganchas, mejor. Si no, has perdido poco.</p>

      <h2>2. Ignorar los pedales</h2>
      <p>Mucha gente se obsesiona con el volante y deja unos pedales malos. Error: el 80% del tiempo de vuelta lo decide el frenado. Unos pedales con load cell mejoran tus tiempos más que un volante el doble de caro.</p>

      <h2>3. FOV por defecto</h2>
      <p>El FOV de fábrica de los juegos suele estar en 90°+. En un monitor de 27" a 70cm, el FOV real es de unos 50°. Con FOV incorrecto pierdes percepción de velocidad y distancia. Usa nuestra calculadora.</p>

      <h2>4. No medir el espacio</h2>
      <p>Compras un cockpit y descubres que no entra. Mide tu habitación: típico mínimo 1.8m de fondo, 80cm de ancho. Asegúrate también del peso del rig si vives en un piso alto y de que tienes acceso para subirlo.</p>

      <h2>5. Force feedback al 100%</h2>
      <p>Querer "sentir todo" cansa los brazos en 30 minutos. El FFB debe ser informativo, no agresivo. Empieza al 50-60% y sube poco a poco. Los pros usan menos FFB que los principiantes — la información es lo que importa, no la fuerza.</p>

      <h2>6. No calibrar correctamente</h2>
      <p>Pedales sin calibrar: el freno se queda al 80% pensando que es 100%. Volante sin centrar: derivas a un lado en recta. Calibra al instalar y revisa cada par de meses.</p>

      <h2>7. Postura de gaming, no de racing</h2>
      <p>Sentarse demasiado lejos, demasiado bajo, brazos estirados. La postura correcta replica un coche real: rodillas ligeramente flexionadas, codos en ángulo, espalda apoyada. Tu cuerpo aguantará mejor sesiones largas.</p>

      <h2>8. Cables enredados</h2>
      <p>Trivial pero frustra a diario. Brida los cables al cockpit, deja holgura en las uniones móviles (asiento, pedales). Un cable USB tirante se rompe internamente y luego diagnosticarlo es un dolor de cabeza.</p>

      <h2>9. Saltar a multiplayer demasiado pronto</h2>
      <p>Antes de meterte en iRacing rookies, dale 20-30 horas de práctica solo. Aprende los circuitos, encuentra tu setup, y luego compite. Te ahorrarás incidentes y rating bajo.</p>

      <h2>10. Comparar tus tiempos con pros</h2>
      <p>Tus referencias deben ser tu yo de hace una semana. Los aliens que ves en YouTube llevan miles de horas. La progresión es personal y no lineal — habrá semanas en las que mejoras y semanas en las que estancas. Es normal.</p>
    `
  },
  {
    id: 'mantenimiento-equipamiento',
    title: 'Cómo mantener tu equipamiento de simracing',
    lang: 'es',
    excerpt: 'Consejos de mantenimiento para que tu equipo dure más y funcione siempre al máximo.',
    category: 'Mantenimiento',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=1600&h=800&fit=crop&auto=format',
    content: `
      <h2>Limpieza del volante</h2>
      <p>El sudor y el polvo se acumulan en el cuero/Alcantara. Limpia cada 2-3 semanas con un paño microfibra ligeramente húmedo (agua + unas gotas de jabón neutro). Para Alcantara, cepillo de cerdas suaves siguiendo la dirección del tejido.</p>
      <p>Evita productos químicos agresivos: alcohol o limpiadores de baño desgastan el revestimiento.</p>

      <h2>Pedales: el punto crítico</h2>
      <p>Los pedales acumulan suciedad de los zapatos. Desmonta las gomas/topes cada 3-6 meses, limpia el polvo del mecanismo. Si tus pedales tienen muelle metálico, una gota de aceite ligero (3-en-1) en el pivote elimina chirridos.</p>
      <p>Si usas zapatos de calle, planteate dejar unas zapatillas dedicadas para el rig — alargas la vida de los pedales.</p>

      <h2>Calibración periódica</h2>
      <p>Cada 2-3 meses revisa la calibración: ¿el volante centra exactamente? ¿el freno alcanza el 100% con la presión que esperas? ¿el acelerador llega a 0 sin presionar? Pequeñas derivas son normales con el uso, recalibrar las elimina.</p>

      <h2>Force feedback: actualizaciones</h2>
      <p>Fanatec, Logitech, Thrustmaster sacan firmwares con regularidad. Suelen mejorar la fluidez del FFB y arreglar bugs. Revisa la app del fabricante una vez al mes.</p>

      <h2>Cockpit: tornillos y holguras</h2>
      <p>Con el uso, los tornillos del cockpit se aflojan ligeramente por las vibraciones del FFB. Cada 2-3 meses, repasa con la llave allen los puntos críticos: anclaje del volante, soporte de pedales, base del asiento. Detectarás holguras antes de que se conviertan en problema.</p>

      <h2>Gestión de cables</h2>
      <p>Los cables que se mueven con el asiento o pedales se desgastan en las dobleces. Usa pasacables flexibles y deja holgura en las uniones. Un cable USB con corte interno es muy frustrante de diagnosticar.</p>

      <h2>Almacenamiento si no usas el rig</h2>
      <p>Si tu cockpit es plegable y lo guardas, asegúrate de que el volante quede en horizontal o protegido — colgarlo de un perno por mucho tiempo daña el eje. Y guarda los pedales en un sitio seco; la humedad oxida los muelles.</p>
    `
  },
  {
    id: 'complete-guide-simracing',
    title: 'Complete guide to simracing: everything you need to know',
    lang: 'en',
    excerpt: 'From basics to advanced setups, learn everything about the world of racing simulation.',
    category: 'Guide',
    readTime: '15 min',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&h=800&fit=crop&auto=format',
    content: `
      <h2>What is simracing?</h2>
      <p>Simracing is the simulation of car racing using specialized hardware: force feedback wheels, realistic pedals, cockpits, and software that accurately reproduces the physics of a real car. It's not just a video game — it's a discipline trained by professional drivers, with championships offering substantial prize money.</p>
      <p>Lando Norris, Max Verstappen, and Charles Leclerc, among many other F1 drivers, use simracing as training. Young driver academies now consider sim skills as another metric when evaluating talent.</p>

      <h2>Essential hardware</h2>
      <p>A decent simracing setup starts with three pieces: a <strong>force feedback wheel</strong>, <strong>pedals</strong> (ideally with a load cell brake), and a <strong>stand or cockpit</strong> that keeps everything stable. Without that foundation, no software will give you the right feel.</p>
      <p>Force feedback is key: the wheel "responds" in your hands based on what's happening on track. You feel understeer, rear-end loss, kerbs, asphalt bumps. That's what separates simracing from casual gaming.</p>

      <h2>Software: where do I start?</h2>
      <p><strong>iRacing</strong> is the competitive standard. Subscription service, premium content, very serious license and safety/skill rating system. It's where pro leagues are.</p>
      <p><strong>Assetto Corsa Competizione (ACC)</strong> offers the best GT3 and GT4 physics. One-time purchase, official Blancpain/SRO content. Very active community.</p>
      <p><strong>Assetto Corsa</strong> (original with mods) is the most versatile. Thousands of community-made cars and tracks. Steep learning curve for mods, but possibilities are endless.</p>
      <p><strong>Dirt Rally 2.0</strong> and <strong>EA Sports WRC</strong> are best for rally. For controller beginners, F1 23/24 is accessible and fun.</p>

      <h2>Initial setup</h2>
      <p>Three settings that change everything:</p>
      <ul>
        <li><strong>Correct FOV</strong> — use our calculator. The default game FOV is usually 90°+ and is completely unrealistic on a monitor at 70cm.</li>
        <li><strong>Well-calibrated force feedback</strong> — not too strong. It should convey information, not exhaust you. Start at 50-60% of max torque.</li>
        <li><strong>Realistic seat position</strong> — knees slightly bent, arms reaching the wheel without stretching, back supported.</li>
      </ul>

      <h2>Common beginner mistakes</h2>
      <p>Buying the most expensive equipment without knowing what you need. Ignoring pedals (where the biggest improvement is felt). Using incorrect FOV. Sitting too far from the monitor. Forgetting posture. Wanting to compete online before learning tracks solo.</p>

      <h2>Recommended progression</h2>
      <p>Start with a Logitech G923 or Thrustmaster T248 + foldable cockpit. After 6-12 months you'll know if you're hooked and what to upgrade. The natural progression is:</p>
      <ol>
        <li>Load cell pedals (T-LCM, V3) — biggest change in feel.</li>
        <li>Direct drive base (CSL DD, Simucube Sport) — FFB detail at another level.</li>
        <li>Aluminum cockpit — stability and rigidity for pure feedback.</li>
        <li>Triple monitor or VR — total immersion.</li>
      </ol>

      <h2>Conclusion</h2>
      <p>Simracing is an expensive but rewarding hobby. The learning curve is real and satisfying — every tenth you gain costs weeks of practice. The community is huge and there's room for all levels, from Sunday driver to aspiring pro.</p>
    `
  },
  {
    id: 'equipment-levels-explained',
    title: 'Equipment levels explained: beginner vs intermediate vs pro',
    lang: 'en',
    excerpt: 'Do you really notice the difference between basic and high-end wheels? We analyze the technical differences.',
    category: 'Analysis',
    readTime: '10 min',
    image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=1600&h=800&fit=crop&auto=format',
    content: `
      <h2>Belt drive vs Direct drive</h2>
      <p>Entry-level wheels (G923, T248, T300) use belt transmission. It works, but loses detail: belts filter fine vibrations. Direct drive wheels (CSL DD, Simucube) have the motor directly connected to the wheel shaft.</p>
      <p>Result: you perceive asphalt textures, microcorrections, tire-track contact. It's like going from mp3 to vinyl. Once you've tried direct drive, going back to belt drive is hard.</p>

      <h2>Torque: is more better?</h2>
      <p>Not necessarily. A G923 delivers 2.3 Nm. A CSL DD delivers 5-8 Nm. A Simucube 2 Pro reaches 25 Nm. More torque means better load feel, but past 8-10 Nm fatigue (and even injury) risk increases. Pros typically run at 60-70% of max hardware torque.</p>
      <p>For casual users, 5 Nm is more than enough. For serious competition, 8-12 Nm. Going past 15 Nm is "I want to feel like in a real car" territory — and real cars are heavy on the wheel.</p>

      <h2>Pedals: the most underrated upgrade</h2>
      <p>Basic pedals (G923) use a potentiometer: press more, register more. Pedals with <strong>load cell</strong> (T-LCM, V3, Heusinkveld Sprint) measure the actual force you apply.</p>
      <p>You brake like in a real car — modulating by pressure, not travel. Lap time drops are guaranteed on tracks where braking matters (Nordschleife, Spa, any traction zone at the end of a long straight).</p>

      <h2>Cockpit: stability = consistency</h2>
      <p>A cockpit that vibrates or moves filters all the feedback. Foldable ones (Playseat Challenge) are fine to start but limit progression. Steel ones (GT Omega Artemis, NLR GT Elite) are the sweet spot for value. Aluminum profile cockpits (Trak Racer, Sim-Lab) are rock-solid and adjust to the millimeter.</p>

      <h2>When is upgrading worth it?</h2>
      <p>When you notice the hardware limits you. If you're already on the podium of your iRacing split and feel you need more detail, upgrade. If you're still spinning on the start, it's not the hardware.</p>
      <p>Typical progression we see in the community: G923 → T300 + V3 → CSL DD + V3 → Simucube + Heusinkveld. Each jump is noticeable, but relative gains diminish — improvement from G923 to T300 is huge; from Simucube Sport to Pro is marginal.</p>

      <h2>Conclusion</h2>
      <p>Yes, you notice the difference. But the order of magnitude matters: going from non-load-cell pedals to load cell improves your times more than going from a Belt Drive 8 Nm to a Direct Drive 10 Nm. Prioritize pedals first, base after.</p>
    `
  }
];

export const categoryGroups: Record<string, string[]> = {
  'Guía': ['Guía', 'Guide'],
  'Análisis': ['Análisis', 'Analysis'],
  'Consejos': ['Consejos'],
  'Mantenimiento': ['Mantenimiento']
};

// Cross-language pairs (for hreflang)
const alternates: Record<string, string> = {
  'guia-completa-simracing-2024': 'complete-guide-simracing',
  'complete-guide-simracing': 'guia-completa-simracing-2024',
  'diferencias-niveles-equipamiento': 'equipment-levels-explained',
  'equipment-levels-explained': 'diferencias-niveles-equipamiento'
};

// Inject defaults
articles.forEach(a => {
  if (!a.author) a.author = DEFAULT_AUTHOR;
  if (!a.publishedAt) a.publishedAt = DEFAULT_DATE;
  if (!a.alternateId && alternates[a.id]) a.alternateId = alternates[a.id];
});
