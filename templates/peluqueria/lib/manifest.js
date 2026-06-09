(function () {
  "use strict";
  var today = "20260519";
  window.__BRAND__ = {
    name: "Peluquería",
    tagline: "Cortes, color y cuidado para cada estilo.",
    heroTitle: "Donde tu cabello <em>encuentra su voz</em>.",
    heroSub: "Cortes premium, coloración de alta calidad y tratamientos capilares. Vive tu experiencia con nosotros.",
    heroBadge: "Peluquería Profesional &middot; Desde 2018",
    cta: "Agendar tu Hora",
    ctaWhatsapp: "https://wa.me/56912345678",

    services: [
      { icon: "scissors", name: "Cortes &amp; Peinados", items: [
        { name: "Corte Básico", desc: "Corte de precisión con lavado y secado", price: "$45.000", dur: "45 min" },
        { name: "Corte Avanzado", desc: "Corte personalizado con consultoría de styling", price: "$65.000", dur: "60 min" },
        { name: "Corte Hombre", desc: "Corte clásico o moderno con toalla caliente", price: "$35.000", dur: "30 min" },
        { name: "Corte Infantil", desc: "Corte suave y amigable para niños hasta 12 años", price: "$30.000", dur: "30 min" },
        { name: "Blowout", desc: "Lavado, secado y styling con cepillo redondo", price: "$55.000", dur: "45 min" },
        { name: "Peinado Eventos", desc: "Peinado elegante para bodas, fiestas y ocasiones especiales", price: "$95.000", dur: "75 min" },
        { name: "Retoque de Flequillo", desc: "Corte rápido de flequillo o fringe", price: "$15.000", dur: "15 min" }
      ]},
      { icon: "palette", name: "Coloración", items: [
        { name: "Color Completo", desc: "Color permanente o demi-permanente en todo el cabello", price: "$85.000", dur: "60 min" },
        { name: "Mechas Parciales", desc: "Reflejos en corona y marco facial", price: "$110.000", dur: "75 min" },
        { name: "Mechas Completas", desc: "Aplicación completa de reflejos con papel aluminio", price: "$145.000", dur: "105 min" },
        { name: "Balayage", desc: "Coloración natural pintada a mano", price: "$160.000", dur: "120 min" },
        { name: "Retoque de Raíz", desc: "Color para crecimiento de 4 a 8 semanas", price: "$70.000", dur: "45 min" },
        { name: "Corrección de Color", desc: "Servicio correctivo (requiere consulta previa)", price: "$185.000", dur: "180 min" },
        { name: "Gloss / Glaze", desc: "Brillo tonificador para refrescar el color", price: "$50.000", dur: "30 min" }
      ]},
      { icon: "spa", name: "Tratamientos", items: [
        { name: "Hidratación Profunda", desc: "Tratamiento intensivo de humedad y reparación", price: "$40.000", dur: "30 min" },
        { name: "Keratina", desc: "Alisado progresivo que elimina el encrespado por 6 a 8 semanas", price: "$220.000", dur: "120 min" },
        { name: "Tratamiento Capilar", desc: "Limpieza y masaje terapéutico del cuero cabelludo", price: "$60.000", dur: "45 min" },
        { name: "Botox Capilar", desc: "Reparación de enlaces capilares con Olaplex", price: "$55.000", dur: "45 min" },
        { name: "Mascarilla + Vapor", desc: "Hidratación profunda con infusión de vapor", price: "$45.000", dur: "30 min" }
      ]},
      { icon: "sparkles", name: "Barbería", items: [
        { name: "Corte + Estilo", desc: "Corte, lavado y styling con producto de acabado", price: "$35.000", dur: "30 min" },
        { name: "Arreglo de Barba", desc: "Perfilado preciso de barba con toalla caliente", price: "$25.000", dur: "20 min" },
        { name: "Corte + Barba", desc: "Combo de corte, barba, toalla caliente y styling", price: "$55.000", dur: "45 min" },
        { name: "Afeitado Clásico", desc: "Afeitado con navaja recta y toalla caliente", price: "$40.000", dur: "30 min" }
      ]},
      { icon: "eye", name: "Cejas &amp; Pestañas", items: [
        { name: "Depilación de Cejas", desc: "Perfilado de cejas con precisión", price: "$22.000", dur: "15 min" },
        { name: "Depilación Labio", desc: "Depilación rápida de labio superior", price: "$12.000", dur: "10 min" },
        { name: "Tinte de Cejas", desc: "Color semipermanente para cejas", price: "$25.000", dur: "15 min" },
        { name: "Tinte de Pestañas", desc: "Oscurecimiento semipermanente de pestañas", price: "$30.000", dur: "20 min" }
      ]}
    ],

    team: [
      { name: "Amara Chen", role: "Directora &amp; Estilista Senior", bio: "12 años transformando looks. Especialista en coloración y cortes personalizados.", img: "https://images.pexels.com/photos/11928214/pexels-photo-11928214.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop&q=80" },
      { name: "Jordan Rivera", role: "Colorista Profesional", bio: "Experta en balayage, mechas y tratamientos de keratina avanzados.", img: "https://images.pexels.com/photos/10954819/pexels-photo-10954819.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop&q=80" },
      { name: "Diego Soto", role: "Barbero Profesional", bio: "Especialista en degradados, afeitado clásico y arreglo de barba.", img: "https://images.pexels.com/photos/1453005/pexels-photo-1453005.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop&q=80" },
      { name: "Priya Patel", role: "Especialista en Tratamientos", bio: "Experta en keratina, botox capilar y tratamientos de hidratación profunda.", img: "https://images.pexels.com/photos/10318060/pexels-photo-10318060.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop&q=80" }
    ],

    testimonials: [
      { name: "María F.", location: "Providencia", text: "El mejor corte que me han hecho en años. Valentina entendió exactamente lo que quería. El salón es precioso y el ambiente súper relajado.", stars: 5, service: "Corte Avanzado" },
      { name: "Carlos M.", location: "Ñuñoa", text: "Vine por un corte y barba con Diego. Resultado impecable. La toalla caliente y el afeitado clásico son otro nivel.", stars: 5, service: "Corte + Barba" },
      { name: "Andrea G.", location: "Las Condes", text: "Mi balayage quedó espectacular. Jordan tiene una mano increíble para los colores. 100% recomendada.", stars: 5, service: "Balayage" },
      { name: "Felipe R.", location: "Santiago Centro", text: "Llegué sin hora y me atendieron altiro. Rápido, profesional y el precio justo. Mi nueva peluquería de confianza.", stars: 4, service: "Corte Hombre" },
      { name: "Carolina S.", location: "Vitacura", text: "El tratamiento de keratina me dejó el cabello como seda. Súper contenta con el resultado y la atención.", stars: 5, service: "Keratina" }
    ],

    gallery: [
      { img: "https://images.pexels.com/photos/11928214/pexels-photo-11928214.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop&q=80", name: "Corte + Peinado", cat: "Cortes" },
      { img: "https://images.pexels.com/photos/9214362/pexels-photo-9214362.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop&q=80", name: "Balayage Rubio", cat: "Coloración" },
      { img: "https://images.pexels.com/photos/10954819/pexels-photo-10954819.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop&q=80", name: "Cabello Largo", cat: "Cortes" },
      { img: "https://images.pexels.com/photos/10318060/pexels-photo-10318060.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop&q=80", name: "Styling Profesional", cat: "Peinados" },
      { img: "https://images.pexels.com/photos/7382929/pexels-photo-7382929.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop&q=80", name: "Tratamiento Capilar", cat: "Tratamientos" },
      { img: "https://images.pexels.com/photos/3736398/pexels-photo-3736398.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop&q=80", name: "Coloración Premium", cat: "Coloración" },
      { img: "https://images.pexels.com/photos/7440053/pexels-photo-7440053.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop&q=80", name: "Productos Profesionales", cat: "Tratamientos" },
      { img: "https://images.pexels.com/photos/4677850/pexels-photo-4677850.jpeg?auto=compress&cs=tinysrgb&w=600&h=750&fit=crop&q=80", name: "Manicura Elegante", cat: "Uñas" }
    ],

    stats: [
      { num: 15, suffix: "+", label: "Años de experiencia" },
      { num: 8, suffix: "", label: "Estilistas certificados" },
      { num: 12000, suffix: "+", label: "Clientes felices" },
      { num: 4.9, suffix: "", label: "Calificación promedio" }
    ],

    serviceDetails: {
      "corte-basico": { img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop&q=80", longDesc: "Un corte clásico y versátil que se adapta a cualquier tipo de cabello. Incluye lavado con shampoo profesional, acondicionador, y un secado con estilo básico. Ideal para mantener un look limpio y ordenado con mantención regular.", includes: ["Lavado con shampoo profesional", "Acondicionador", "Corte personalizado", "Secado con estilo"] },
      "corte-avanzado": { img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop&q=80", longDesc: "Una experiencia completa de styling donde nuestro estilista analiza tu tipo de rostro, textura capilar y estilo de vida para crear un look totalmente personalizado. Incluye consultoría de imagen, corte de precisión con técnicas avanzadas y acabado profesional.", includes: ["Consultoría de imagen capilar", "Corte de precisión", "Técnicas avanzadas (texturizado, capas, etc.)", "Lavado y acondicionador premium", "Styling completo con productos profesionales"] },
      "corte-hombre": { img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop&q=80", longDesc: "Corte moderno o clásico para hombre, realizado con máquina y tijera según tu preferencia. Incluye toalla caliente relajante para preparar el cuero cabelludo, lavado revitalizante y aplicación de producto de acabado.", includes: ["Corte a máquina y/o tijera", "Toalla caliente", "Lavado revitalizante", "Aplicación de producto (cera, pasta o spray)"] },
      "corte-infantil": { img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop&q=80", longDesc: "Un corte pensado para los más pequeños, en un ambiente amigable y paciente. Nuestros estilistas tienen experiencia trabajando con niños, asegurando una experiencia divertida y sin estrés. Corte suave con tijera y máquina según la preferencia de los padres.", includes: ["Corte suave y rápido", "Ambiente amigable", "Lavado suave", "Premio sorpresa para los niños"] },
      "blowout": { img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop&q=80", longDesc: "Un lavado y styling profesional con cepillo redondo que deja tu cabello con volumen, brillo y movimiento. Ideal para prepararte para una ocasión especial o simplemente consentirte. Incluye shampoo, acondicionador, protección térmica y soplado con cepillo.", includes: ["Lavado con shampoo profesional", "Acondicionador", "Protección térmica", "Soplado con cepillo redondo", "Brillo y fijación suave"] },
      "peinado-eventos": { img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop&q=80", longDesc: "Un peinado espectacular para bodas, graduaciones, fiestas o cualquier ocasión especial. Incluye consulta previa para diseñar el look ideal, prueba de peinado si es necesario, y styling con productos de fijación profesional. Trabajamos con fotos de referencia para asegurar el resultado.", includes: ["Consulta de diseño de peinado", "Lavado y preparación", "Peinado con herramientas profesionales", "Fijación de larga duración", "Toque final con brillo"] },
      "retoque-flequillo": { img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop&q=80", longDesc: "Un retoque rápido de flequillo o fringe para mantener el largo y la forma ideal entre cortes. Servicio exprés sin necesidad de lavado. Incluye corte preciso con tijera y peinado básico.", includes: ["Corte de flequillo preciso", "Peinado básico", "Consejos de mantención"] },
      "color-completo": { img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop&q=80", longDesc: "Aplicación de color permanente o demi-permanente en todo el cabello. Nuestros coloristas utilizan productos de alta calidad que cuidan la fibra capilar mientras entregan un color vibrante y duradero. Incluye test de alergia previo, aplicación profesional, lavado y tratamiento sellador.", includes: ["Test de alergia previo", "Color completo (permanente o demi)", "Tiempo de reposo controlado", "Lavado con shampoo post-color", "Tratamiento sellador de color", "Acondicionador profundo"] },
      "mechas-parciales": { img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop&q=80", longDesc: "Reflejos estratégicos en corona y marco facial para iluminar tu rostro de forma natural. Técnica con papel aluminio que permite un control preciso del color. Ideal para un cambio sutil pero notorio con bajo mantenimiento.", includes: ["Aplicación en corona y marco facial", "Papel aluminio", "Lavado post-color", "Tratamiento hidratante", "Styling básico"] },
      "mechas-completas": { img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop&q=80", longDesc: "Aplicación completa de reflejos en todo el cabello con papel aluminio para un cambio de look total. Técnica que permite múltiples tonos y dimensiones. Ideal para quienes buscan iluminar todo su cabello con reflejos naturales.", includes: ["Aplicación completa en todo el cabello", "Técnica con papel aluminio", "Múltiples tonos disponibles", "Lavado post-color", "Tratamiento reconstructor", "Styling completo"] },
      "balayage": { img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop&q=80", longDesc: "Técnica francesa de coloración pintada a mano que crea un degradado natural y luminoso. Sin papel aluminio, el color se aplica directamente sobre el cabello para un resultado más orgánico y suave. Ideal para quienes buscan un look playero y de bajo mantenimiento.", includes: ["Aplicación mano alzada (pintada a mano)", "Degradado natural personalizado", "Proceso sin aluminio", "Lavado post-color", "Tratamiento nutritivo", "Styling con ondas"] },
      "retoque-raiz": { img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop&q=80", longDesc: "Retoque de crecimiento de raíz para mantener tu color uniforme entre sesiones de coloración completa. Ideal para quienes ya tienen un color base y necesitan cubrir el crecimiento de 4 a 8 semanas. Incluye aplicación precisa en raíz, lavado y acondicionador.", includes: ["Aplicación precisa en raíz", "Lavado post-color", "Acondicionador sellador"] },
      "correccion-color": { img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop&q=80", longDesc: "Servicio especializado para corregir coloraciones no deseadas, decoloraciones disparejas o resultados previos insatisfactorios. Requiere consulta presencial obligatoria para evaluar el estado del cabello y definir el plan de acción. Puede requerir múltiples sesiones dependiendo de la complejidad.", includes: ["Consulta obligatoria previa", "Evaluación de fibra capilar", "Plan de corrección personalizado", "Productos reconstructores", "Aplicación profesional", "Tratamiento reparador post-servicio"] },
      "gloss-glaze": { img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&h=300&fit=crop&q=80", longDesc: "Tratamiento tonificador que refresca y revitaliza el color entre coloraciones. Aporta brillo espectacular, neutraliza tonos no deseados (como naranja o amarillo) y deja el cabello suave y sedoso. Ideal para mantener el color vibrante por más tiempo.", includes: ["Aplicación de gloss/glaze tonificador", "Lavado con agua fría", "Sellador de brillo", "Styling básico"] },
      "hidratacion-profunda": { img: "https://images.unsplash.com/photo-1596728325488-58e87691d241?w=400&h=300&fit=crop&q=80", longDesc: "Tratamiento intensivo de hidratación que restaura la humedad natural del cabello seco o deshidratado. Utilizamos mascarillas profesionales con ingredientes como keratina, aceite de argán y aloe vera. Incluye lavado, aplicación de mascarilla con vapor y sellado de cutículas.", includes: ["Lavado con shampoo suave", "Mascarilla hidratante profesional", "Vapor para penetración profunda", "Sellado de cutículas", "Styling ligero"] },
      "keratina": { img: "https://images.unsplash.com/photo-1596728325488-58e87691d241?w=400&h=300&fit=crop&q=80", longDesc: "Alisado progresivo brasileño que elimina el encrespado y deja el cabello liso, suave y manejable por 6 a 8 semanas. Aplica keratina líquida que se sella con plancha profesional. Incluye lavado, aplicación, sellado con calor y recomendaciones post-servicio.", includes: ["Lavado con shampoo clarificante", "Aplicación de keratina", "Sellado con plancha profesional", "Sellador de puntas", "Recomendaciones post-servicio"] },
      "botox-capilar": { img: "https://images.unsplash.com/photo-1596728325488-58e87691d241?w=400&h=300&fit=crop&q=80", longDesc: "Tratamiento reconstructor que repara la fibra capilar dañada por químicos, calor o factores ambientales. Utiliza una fórmula con botox capilar, ácido hialurónico y vitaminas que rellenan las grietas de la cutícula. Resultado: cabello más fuerte, brillante y saludable.", includes: ["Lavado con shampoo reparador", "Aplicación de fórmula reconstructora", "Vapor para penetración", "Sellado con plancha", "Mascarilla final"] },
      "mascarilla-vapor": { img: "https://images.unsplash.com/photo-1596728325488-58e87691d241?w=400&h=300&fit=crop&q=80", longDesc: "Hidratación profunda con infusión de vapor que abre las cutículas del cabello para una absorción máxima de nutrientes. Incluye lavado, aplicación de mascarilla premium según tu tipo de cabello, vapor durante 15 minutos y sellado con agua fría.", includes: ["Lavado suave", "Mascarilla personalizada", "Vapor por 15 minutos", "Sellado con agua fría", "Styling básico"] },
      "tratamiento-scalp": { img: "https://images.unsplash.com/photo-1596728325488-58e87691d241?w=400&h=300&fit=crop&q=80", longDesc: "Limpieza profunda y masaje terapéutico del cuero cabelludo para eliminar impurezas, exceso de grasa y residuos de productos. Incluye exfoliación suave, masaje relajante con aceites esenciales y aplicación de tónico revitalizante. Ideal para quienes sufren de picazón, caspa o caída estacional.", includes: ["Exfoliación del cuero cabelludo", "Masaje terapéutico", "Vapor relajante", "Tónico revitalizante", "Lavado suave"] },
      "corte-estilo": { img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=300&fit=crop&q=80", longDesc: "Corte moderno para hombre con lavado y styling completo. Incluye análisis de forma de rostro y tipo de cabello para recomendar el estilo ideal. Finaliza con aplicación de producto de acabado (cera, pomada o spray) para un look impecable.", includes: ["Corte a máquina y tijera", "Lavado revitalizante", "Aplicación de producto de acabado", "Consejos de styling diario"] },
      "arreglo-barba": { img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=300&fit=crop&q=80", longDesc: "Perfilado preciso de barba con toalla caliente para suavizar el vello facial. Incluye delineado con máquina y tijera, recorte de largo, y aplicación de aceite hidratante para barba. Tu barba lucirá definida, suave y bien cuidada.", includes: ["Toalla caliente", "Perfilado con máquina y tijera", "Aceite hidratante para barba", "Cepillado final"] },
      "corte-barba": { img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=300&fit=crop&q=80", longDesc: "El combo completo: corte de pelo + arreglo de barba con toalla caliente y styling. Nuestro servicio más popular entre los clientes que buscan una renovación completa. Incluye lavado, corte personalizado, perfilado de barba y producto de acabado.", includes: ["Corte personalizado", "Toalla caliente", "Arreglo de barba completo", "Lavado revitalizante", "Producto de acabado"] },
      "afeitado-clasico": { img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=300&fit=crop&q=80", longDesc: "La experiencia tradicional de afeitado con navaja recta y toalla caliente. Incluye preparación con aceite pre-afeitado, espuma natural, afeitado con navaja recta profesional, toalla fría para cerrar poros y bálsamo after-shave. Una experiencia relajante que deja la piel suave.", includes: ["Toalla caliente", "Aceite pre-afeitado", "Espuma natural", "Afeitado con navaja recta", "Toalla fría", "Bálsamo after-shave"] },
      "limpieza-facial": { img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop&q=80", longDesc: "Limpieza facial profunda que elimina impurezas, puntos negros y células muertas. Incluye vapor para abrir poros, extracción manual de imperfecciones, mascarilla revitalizante según tu tipo de piel e hidratación final. Deja tu piel limpia, fresca y radiante.", includes: ["Vapor facial", "Extracción de impurezas", "Mascarilla personalizada", "Hidratación final", "Protector solar"] },
      "depilacion-cejas": { img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop&q=80", longDesc: "Depilación profesional con pinza para definir la forma natural de tus cejas. Nuestra estilista analiza la forma de tu rostro y arco natural para realzar tu mirada. Incluye delineado preciso, medición de proporciones y gel calmante post-depilación.", includes: ["Análisis de forma de rostro", "Depilación con pinza precisa", "Medición de proporciones", "Gel calmante post-depilación"] },
      "tinte-cejas": { img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop&q=80", longDesc: "Tinte semipermanente para cejas que define, rellena y oscurece las cejas de forma natural. Ideal para cejas claras, despobladas o para quienes buscan un look más definido sin maquillaje diario. Resultado dura de 2 a 4 semanas.", includes: ["Selección de color personalizado", "Aplicación precisa", "Tiempo de revelado", "Sellador final"] },
      "tinte-pestanas": { img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop&q=80", longDesc: "Oscurecimiento semipermanente de pestañas que realza tu mirada de forma natural. Ideal para quienes quieren evitar el rímel diario o tienen pestañas claras. Incluye protección de ojos, aplicación precisa y revelado controlado.", includes: ["Protección ocular", "Aplicación precisa", "Revelado controlado", "Retiro suave"] },
      "depilacion-labio": { img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop&q=80", longDesc: "Depilación rápida y efectiva del labio superior con pinza profesional. Servicio exprés ideal para mantener una piel suave y libre de vello. Rápido, preciso y con mínimas molestias.", includes: ["Depilación con pinza", "Gel calmante", "Protección solar"] },
      "manicure-clasico": { img: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=300&fit=crop&q=80", longDesc: "Manicure tradicional que incluye limado y modelado de uñas, cuidado de cutículas, exfoliación suave de manos, masaje relajante con crema hidratante y esmaltado a elección. Tus manos lucirán impecables y cuidadas.", includes: ["Limado y modelado de uñas", "Cuidado de cutículas", "Exfoliación suave", "Masaje de manos", "Esmaltado a elección"] },
      "pedicure-completo": { img: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=300&fit=crop&q=80", longDesc: "Pedicure completo que incluye exfoliación de pies, corte y limado de uñas, cuidado de cutículas, eliminación de durezas, masaje relajante de pies y pantorrillas, y esmaltado a elección. Ideal para preparar tus pies para sandalias o simplemente consentirte.", includes: ["Exfoliación de pies", "Corte y limado de uñas", "Cuidado de cutículas", "Eliminación de durezas", "Masaje de pies y pantorrillas", "Esmaltado a elección"] },
      "esmalte-semipermanente": { img: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=300&fit=crop&q=80", longDesc: "Esmaltado en gel de larga duración que mantiene tus uñas perfectas por 2 a 3 semanas. Incluye preparación de la uña, aplicación de base coat, esmalte en gel del color que elijas (nuestra carta tiene +50 colores), top coat y curado en lámpara LED.", includes: ["Preparación de uña", "Base coat", "Esmalte en gel (+50 colores)", "Top coat", "Curado en lámpara LED"] },
      "pedicure-gel": { img: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=300&fit=crop&q=80", longDesc: "Pedicure con esmalte en gel de larga duración para pies. Incluye exfoliación, cuidado de cutículas, eliminación de durezas, masaje relajante y aplicación de esmalte en gel con curado LED. Perfecto para mantener tus pies impecables por semanas.", includes: ["Exfoliación y cuidado de pies", "Corte y limado de uñas", "Cuidado de cutículas", "Eliminación de durezas", "Masaje de pies", "Esmalte en gel con curado LED"] }
    },

    contact: {
      address: "Av. Providencia 1234, Santiago, Chile",
      phone: "+56 2 2123 4567",
      email: "hola@peluqueria.cl",
      hours: "Lun &ndash; S&aacute;b: 9:00 &ndash; 20:00",
      mapPlaceholder: "https://maps.google.com/maps?q=Providencia+Santiago+Chile&output=embed"
    },

    social: {
      instagram: "#",
      facebook: "#",
      tiktok: "#",
      pinterest: "#"
    },

    version: today
  };
})();
