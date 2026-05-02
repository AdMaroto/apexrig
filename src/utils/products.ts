export interface Product {
  id: string;
  name: string;
  category: 'volante' | 'pedales' | 'cockpit' | 'silla' | 'monitor' | 'accesorio' | 'gadget';
  price: number;
  level: 'principiante' | 'intermedio' | 'pro';
  type: 'carreras' | 'rally' | 'faa' | 'mixto';
  asin: string;
  image: string;
  description: string;
  amazonUrl: string;
}

export const products: Product[] = [
  {
    id: 'logitech-g923',
    name: 'Logitech G923',
    category: 'volante',
    price: 349,
    level: 'principiante',
    type: 'carreras',
    asin: 'B07W7KFFFF',
    image: '/products/B07W7KFFFF.jpg',
    description: 'Volante con force feedback TRUEFORCE realista, pedalera incluida. Ideal para empezar.',
    amazonUrl: 'https://www.amazon.es/dp/B07W7KFFFF?tag=domotica038-21'
  },
  {
    id: 'thrustmaster-t300-rs',
    name: 'Thrustmaster T300 RS GT',
    category: 'volante',
    price: 549,
    level: 'intermedio',
    type: 'mixto',
    asin: 'B01HRYFODO',
    image: '/products/B01HRYFODO.jpg',
    description: 'Force feedback potente, estructura robusta. Un clásico en simracing.',
    amazonUrl: 'https://www.amazon.es/dp/B01HRYFODO?tag=domotica038-21'
  },
  {
    id: 'fanatec-csl-elite',
    name: 'Fanatec CSL Elite',
    category: 'volante',
    price: 699,
    level: 'intermedio',
    type: 'carreras',
    asin: 'B0F94B7PTB',
    image: '/products/B0F94B7PTB.jpg',
    description: 'Volante con licencia oficial Playstation. Sistema modular Fanatec.',
    amazonUrl: 'https://www.amazon.es/dp/B0F94B7PTB?tag=domotica038-21'
  },
  {
    id: 'fanatec-csl-dd',
    name: 'Fanatec CSL DD',
    category: 'volante',
    price: 449,
    level: 'intermedio',
    type: 'mixto',
    asin: 'B0FJFMNP4M',
    image: '/products/B0FJFMNP4M.jpg',
    description: 'Direct Drive de entrada. Excelente relación calidad-precio en DD.',
    amazonUrl: 'https://www.amazon.es/dp/B0FJFMNP4M?tag=domotica038-21'
  },
  {
    id: 'logitech-pedals',
    name: 'Logitech Driving Force Shifter',
    category: 'pedales',
    price: 79,
    level: 'principiante',
    type: 'carreras',
    asin: 'B00ZWOUH4S',
    image: '/products/B00ZWOUH4S.jpg',
    description: 'Palanca de cambios H-pattern para volantes Logitech.',
    amazonUrl: 'https://www.amazon.es/dp/B00ZWOUH4S?tag=domotica038-21'
  },
  {
    id: 'thrustmaster-raceline-pedals',
    name: 'Thrustmaster Raceline Pedals',
    category: 'pedales',
    price: 249,
    level: 'intermedio',
    type: 'mixto',
    asin: 'B0DPXFT28V',
    image: '/products/B0DPXFT28V.jpg',
    description: 'Pedales modulares con buena progresividad. Mejora notable sobre los básicos.',
    amazonUrl: 'https://www.amazon.es/dp/B0DPXFT28V?tag=domotica038-21'
  },
  {
    id: 'fanatec-pedals-v3',
    name: 'Fanatec ClubSport Pedals V3',
    category: 'pedales',
    price: 399,
    level: 'intermedio',
    type: 'carreras',
    asin: 'B06XW2HZ89',
    image: '/products/B06XW2HZ89.jpg',
    description: 'Load cell de 90kg, freno progresivo. Calidad profesional.',
    amazonUrl: 'https://www.amazon.es/dp/B06XW2HZ89?tag=domotica038-21'
  },
  {
    id: 'he-sprint-pedals',
    name: 'Heusinkveld Sprint Pedals',
    category: 'pedales',
    price: 499,
    level: 'pro',
    type: 'carreras',
    asin: 'B0CPD3PLRJ',
    image: '/products/B0CPD3PLRJ.jpg',
    description: 'Load cell de 45kg, construcción en aluminio. Referencia en el mercado.',
    amazonUrl: 'https://www.amazon.es/dp/B0CPD3PLRJ?tag=domotica038-21'
  },
  {
    id: 'sim-pro-gt-essentials',
    name: 'Sim Pro GT Essentials',
    category: 'cockpit',
    price: 349,
    level: 'principiante',
    type: 'mixto',
    asin: 'B083JW5YKM',
    image: '/products/B083JW5YKM.jpg',
    description: 'Cockpit de entrada robusto. Buena relación calidad-precio.',
    amazonUrl: 'https://www.amazon.es/dp/B083JW5YKM?tag=domotica038-21'
  },
  {
    id: 'next-level-racing-gt-elite',
    name: 'Next Level Racing GT Elite',
    category: 'cockpit',
    price: 549,
    level: 'intermedio',
    type: 'carreras',
    asin: 'B07KFY7TKC',
    image: '/products/B07KFY7TKC.jpg',
    description: 'Cockpit profesional con pedalero y soporte de shifter ajustables.',
    amazonUrl: 'https://www.amazon.es/dp/B07KFY7TKC?tag=domotica038-21'
  },
  {
    id: 'gt-omega-artemis',
    name: 'GT Omega Artemis',
    category: 'cockpit',
    price: 499,
    level: 'intermedio',
    type: 'mixto',
    asin: 'B07FY342LV',
    image: '/products/B07FY342LV.jpg',
    description: 'Diseño robusto, compatible con muchos accesorios. Muy popular.',
    amazonUrl: 'https://www.amazon.es/dp/B07FY342LV?tag=domotica038-21'
  },
  {
    id: 'playseat-challenge',
    name: 'Playseat Challenge ActiFit',
    category: 'cockpit',
    price: 249,
    level: 'principiante',
    type: 'mixto',
    asin: 'B09MKT7PRZ',
    image: '/products/B09MKT7PRZ.jpg',
    description: 'Plegable y portable. Perfecto para espacios limitados.',
    amazonUrl: 'https://www.amazon.es/dp/B09MKT7PRZ?tag=domotica038-21'
  },
  {
    id: 'secretlab-titan-evo',
    name: 'Secretlab Titan Evo 2022',
    category: 'silla',
    price: 449,
    level: 'intermedio',
    type: 'mixto',
    asin: 'B0B3RH59X8',
    image: '/products/B0B3RH59X8.jpg',
    description: 'Silla gaming premium con soporte lumbar adaptativo. Muy cómoda.',
    amazonUrl: 'https://www.amazon.es/dp/B0B3RH59X8?tag=domotica038-21'
  },
  {
    id: 'lg-ultragear-27g810a',
    name: 'LG UltraGear 27G810A',
    category: 'monitor',
    price: 799,
    level: 'pro',
    type: 'carreras',
    asin: 'B0FVYGPJ17',
    image: '/products/B0FVYGPJ17.jpg',
    description: 'Monitor gaming OLED, alta tasa de refresco. Ideal para simracing competitivo.',
    amazonUrl: 'https://www.amazon.es/dp/B0FVYGPJ17?tag=domotica038-21'
  },
  {
    id: 'next-level-wheel-stand',
    name: 'Next Level Racing Wheel Stand',
    category: 'accesorio',
    price: 129,
    level: 'principiante',
    type: 'mixto',
    asin: 'B09KZRRJ9Y',
    image: '/products/B09KZRRJ9Y.jpg',
    description: 'Soporte de volante portátil. Buena opción económica.',
    amazonUrl: 'https://www.amazon.es/dp/B09KZRRJ9Y?tag=domotica038-21'
  },
  {
    id: 'thrustmaster-handbrake',
    name: 'Thrustmaster Handbrake',
    category: 'accesorio',
    price: 179,
    level: 'intermedio',
    type: 'rally',
    asin: 'B0CV47G5F5',
    image: '/products/B0CV47G5F5.jpg',
    description: 'Freno de mano progresivo. Esencial para rally y drift.',
    amazonUrl: 'https://www.amazon.es/dp/B0CV47G5F5?tag=domotica038-21'
  },
  {
    id: 'sim-racing-cushion',
    name: 'Almohadilla Térmica',
    category: 'gadget',
    price: 29,
    level: 'principiante',
    type: 'mixto',
    asin: 'B0FX8ZD4FG',
    image: '/products/B0FX8ZD4FG.jpg',
    description: 'Almohadilla térmica para asientos. Comodidad extra en sesiones largas.',
    amazonUrl: 'https://www.amazon.es/dp/B0FX8ZD4FG?tag=domotica038-21'
  },
  {
    id: 'usb-fan',
    name: 'Wastou Ventilador USB',
    category: 'gadget',
    price: 15,
    level: 'principiante',
    type: 'mixto',
    asin: 'B0DT6Q4NJT',
    image: '/products/B0DT6Q4NJT.jpg',
    description: 'Ventilador USB recargable con varias velocidades. Frescor en sesiones largas.',
    amazonUrl: 'https://www.amazon.es/dp/B0DT6Q4NJT?tag=domotica038-21'
  },
  {
    id: 'led-strip',
    name: 'PAUTIX Tira LED RGB',
    category: 'gadget',
    price: 25,
    level: 'principiante',
    type: 'mixto',
    asin: 'B0DGKFC7B8',
    image: '/products/B0DGKFC7B8.jpg',
    description: 'Tira LED RGB direccionable con controlador. Mejora ambiental para tu setup.',
    amazonUrl: 'https://www.amazon.es/dp/B0DGKFC7B8?tag=domotica038-21'
  },
  {
    id: 'lumbar-support',
    name: 'Soporte Lumbar Ergonómico',
    category: 'gadget',
    price: 45,
    level: 'principiante',
    type: 'mixto',
    asin: 'B096RRKV2Y',
    image: '/products/B096RRKV2Y.jpg',
    description: 'Respaldo viscoelástico para sillas gaming. Reduce fatiga lumbar.',
    amazonUrl: 'https://www.amazon.es/dp/B096RRKV2Y?tag=domotica038-21'
  },
  {
    id: 'headrest-pillow',
    name: 'Crofy Reposacabezas',
    category: 'gadget',
    price: 35,
    level: 'principiante',
    type: 'mixto',
    asin: 'B09BDZZQ4Y',
    image: '/products/B09BDZZQ4Y.jpg',
    description: 'Reposacabezas transpirable y ergonómico. Comodidad en sesiones largas.',
    amazonUrl: 'https://www.amazon.es/dp/B09BDZZQ4Y?tag=domotica038-21'
  }
];

export function getProductsByCategory(category: Product['category']): Product[] {
  return products.filter(p => p.category === category);
}

export function getProductsByLevel(level: Product['level']): Product[] {
  return products.filter(p => p.level === level);
}

export function getProductsByType(type: Product['type']): Product[] {
  return products.filter(p => p.type === type || p.type === 'mixto');
}

export function getProductsInRange(min: number, max: number): Product[] {
  return products.filter(p => p.price >= min && p.price <= max);
}
