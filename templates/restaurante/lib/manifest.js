(function () {
  "use strict";
  var today = "20260520";
  window.__BRAND__ = {
    name: "Sakura Sushi",
    tagline: "Sushi artesanal con tradición japonesa.",
    heroTitle: "El arte del <em>sushi</em> en cada bocado.",
    heroSub: "Rollos artesanales, nigiris frescos y creaciones exclusivas. Ingredientes premium importados directamente de Japón.",
    cta: "Ver Carta",
    ctaWhatsapp: "https://wa.me/56912345678",
    ctaPhone: "+56 2 2123 4567",

    story: "Todo comenzó en 2015, cuando el chef Takashi Yamamoto trajo desde Tokio una visión: compartir el auténtico sabor del sushi artesanal en Santiago. Desde entonces, cada rollo que sale de nuestra cocina lleva ingredientes importados, técnicas tradicionales y la pasión por el detalle que nos ha convertido en referentes de la cocina japonesa en Chile.",
    stats: [
      { num: 10, suffix: "+", label: "años de tradición" },
      { num: 150, suffix: "+", label: "rollos" },
      { num: 50000, suffix: "+", label: "comensales" },
      { num: 4.9, suffix: "", label: "puntaje" }
    ],

    signature: [
      { name: "Sakura Roll", desc: "Salmón tempura, queso crema, palta y salsa de maracuyá. Nuestra creación estrella.", price: "$13.900", img: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?auto=format&w=600&q=80" },
      { name: "Samurai Roll", desc: "Atún sellado, tartar de salmón y topping de masago. Un golpe de sabor.", price: "$14.900", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&w=600&q=80" },
      { name: "Geisha Roll", desc: "Camarón tempura, palta, queso crema y salsa de anguila. El favorito de siempre.", price: "$12.900", img: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&w=600&q=80" }
    ],

    menuCategories: [
      {
        id: "nigiri", name: "Nigiri", desc: "Bocados de arroz avinagrado con pescado fresco.",
        items: [
          { name: "Salmón", desc: "Salmón noruego con wasabi.", price: "$6.500", portion: "2p" },
          { name: "Atún", desc: "Atún rojo corte sashimi.", price: "$7.500", portion: "2p" },
          { name: "Ebi", desc: "Camarón con teriyaki.", price: "$6.900", portion: "2p" },
          { name: "Toro", desc: "Corte graso de atún.", price: "$9.900", portion: "2p" },
          { name: "Hamachi", desc: "Yellowtail con cebollín.", price: "$8.500", portion: "2p" },
          { name: "Unagi", desc: "Anguila glaseada.", price: "$8.900", portion: "2p" }
        ]
      },
      {
        id: "maki", name: "Maki & Rolls", desc: "Rollos envueltos en alga nori.",
        items: [
          { name: "California Roll", desc: "Cangrejo, palta y pepino.", price: "$7.900", portion: "8p" },
          { name: "Philadelphia", desc: "Salmón ahumado y queso crema.", price: "$8.500", portion: "8p" },
          { name: "Dragon Roll", desc: "Tempura de camarón y anguila.", price: "$10.900", portion: "8p" },
          { name: "Spicy Tuna", desc: "Atún picante con sriracha.", price: "$8.900", portion: "8p" },
          { name: "Rainbow Roll", desc: "Salmón, atún y palta.", price: "$11.900", portion: "8p" },
          { name: "Avocado Roll", desc: "Vegetariano con palta y pepino.", price: "$6.500", portion: "8p" }
        ]
      },
      {
        id: "especiales", name: "Especiales", desc: "Creaciones exclusivas del chef.",
        items: [
          { name: "Sakura Roll", desc: "Salmón tempura, salsa de maracuyá.", price: "$13.900", portion: "8p", badge: "Chef" },
          { name: "Samurai Roll", desc: "Atún sellado, tartar de salmón.", price: "$14.900", portion: "8p", badge: "Chef" },
          { name: "Geisha Roll", desc: "Camarón tempura, salsa de anguila.", price: "$12.900", portion: "8p" },
          { name: "Emperador Roll", desc: "Salmón envuelto con cangrejo.", price: "$15.900", portion: "8p", badge: "Chef" },
          { name: "Volcán Roll", desc: "Roll picante gratinado.", price: "$12.500", portion: "8p" },
          { name: "Tokyo Roll", desc: "Salmón, atún envueltos en soya.", price: "$13.500", portion: "8p" }
        ]
      },
      {
        id: "tempura", name: "Tempura", desc: "Acompañamientos calientes.",
        items: [
          { name: "Tempura Camarón", desc: "Camarones rebozados.", price: "$8.900", portion: "6p" },
          { name: "Edamame", desc: "Soya al vapor con sal.", price: "$4.500", portion: "ración" },
          { name: "Gyoza", desc: "Empanaditas de cerdo.", price: "$6.900", portion: "6p" },
          { name: "Karaage", desc: "Pollo frito japonés.", price: "$7.500", portion: "ración" },
          { name: "Wakame", desc: "Ensalada de algas.", price: "$4.900", portion: "ración" },
          { name: "Miso Soup", desc: "Sopa tradicional.", price: "$3.500", portion: "tazón" }
        ]
      },
      {
        id: "bebidas", name: "Bebidas", desc: "Para acompañar.",
        items: [
          { name: "Sake Junmai", desc: "Sake tradicional.", price: "$6.900", portion: "300ml" },
          { name: "Sake Premium", desc: "Ginjo de Niigata.", price: "$12.900", portion: "300ml" },
          { name: "Umeshu", desc: "Licor de ciruela.", price: "$5.900", portion: "vaso" },
          { name: "Matcha Latte", desc: "Té matcha ceremonial.", price: "$4.900", portion: "350ml" },
          { name: "Ramune", desc: "Refresco japonés.", price: "$2.900", portion: "200ml" },
          { name: "Té Verde", desc: "Sencha de Uji.", price: "$2.500", portion: "taza" }
        ]
      }
    ],

    team: [
      { name: "Takashi Yamamoto", role: "Chef Ejecutivo", bio: "25 años de experiencia en Tokio y Osaka. Ex chef de Ginza Sushi.", img: "https://images.pexels.com/photos/3060744/pexels-photo-3060744.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop&q=80" },
      { name: "Mariko Tanaka", role: "Chef Sushi Senior", bio: "Especialista en cortes de pescado. Entrenada en el mercado Tsukiji.", img: "https://images.pexels.com/photos/5876464/pexels-photo-5876464.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop&q=80" },
      { name: "Diego Muñoz", role: "Chef de Cocina", bio: "Experto en tempuras y platos wok.", img: "https://images.pexels.com/photos/4253307/pexels-photo-4253307.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop&q=80" }
    ],

    testimonials: [
      { name: "Valentina R.", text: "El Sakura Roll es de otro mundo. La combinación de maracuyá con salmón tempura es perfecta.", service: "Sakura Roll" },
      { name: "Pedro L.", text: "El mejor sushi de Santiago. Pido delivery al menos una vez por semana y la calidad siempre es consistente.", service: "Delivery" },
      { name: "Isidora M.", text: "El Omakase es una experiencia que todos deberían probar. El chef Takashi es un verdadero artista.", service: "Omakase" },
      { name: "Francisca G.", text: "Los precios son justos para la calidad que ofrecen. El Rainbow Roll es mi favorito.", service: "Rainbow Roll" }
    ],

    contact: {
      address: "Av. Nueva Costanera 4200, Local 3, Las Condes",
      phone: "+56 2 2123 4567",
      email: "hola@sakurasushi.cl",
      hours: "Dom–Jue 12:30–23:00 / Vie–Sáb 12:30–00:00"
    },

    version: today
  };
})();
