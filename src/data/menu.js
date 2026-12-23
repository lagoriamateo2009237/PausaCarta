// Carta real de PAUSA Coffee & Bakery (Río Gallegos)
// Extraída de su menú actual — precios en ARS
export const CATEGORIAS = [
  { id: 'cafeteria', nombre: 'Cafetería', tagline: 'Espresso doble, fríos y los matchas que nos hicieron conocidos' },
  { id: 'brunch', nombre: 'Brunch', tagline: 'Para arrancar la tarde con todo' },
  { id: 'sandwich', nombre: 'Sandwiches & Tostados', tagline: 'Masa madre, brioche y fermentación lenta' },
  { id: 'cookies', nombre: 'Cookies', tagline: 'Horneadas del día, rellenas' },
  { id: 'porciones', nombre: 'Porciones & Tartas', tagline: 'De vitrina, por porción' },
  { id: 'waffles', nombre: 'Waffles', tagline: 'Calientes, con todo encima' },
  { id: 'budines', nombre: 'Budines', tagline: 'Húmedos, de manteca' },
  { id: 'alfajores', nombre: 'Alfajores', tagline: 'Sablee y artesanía de Gaby Cakes' },
  { id: 'bebidas', nombre: 'Bebidas', tagline: 'Exprimidas, licuadas y latas con perlas' },
  { id: 'productos', nombre: 'Para llevar', tagline: 'Café, matcha y OATLY para tu casa' },
]

export const ITEMS = [
  // ── Cafetería ──────────────────────────────────────────────
  { cat: 'cafeteria', nombre: 'Ristretto', precio: 4500, desc: 'Espresso corto e intenso, taza chica.' },
  { cat: 'cafeteria', nombre: 'Doppio', precio: 5000, desc: 'Café expresso doble, taza chica.' },
  { cat: 'cafeteria', nombre: 'Lungo', precio: 5000, desc: 'Espresso alargado, más suave y largo.' },
  { cat: 'cafeteria', nombre: 'Long black / Americano', precio: 5000, desc: 'Espresso doble sobre agua caliente.' },
  { cat: 'cafeteria', nombre: 'Macchiato', precio: 5500, desc: 'Espresso con un toque de espuma de leche.' },
  { cat: 'cafeteria', nombre: 'Macchiato doble', precio: 7500 },
  { cat: 'cafeteria', nombre: 'Flat white', precio: 6000, desc: 'Expresso doble con leche microespumada, taza mediana.' },
  { cat: 'cafeteria', nombre: 'Flat white doble', precio: 7500 },
  { cat: 'cafeteria', nombre: 'Capuccino', precio: 7900, desc: 'Expresso doble, leche, canela y cacao.' },
  { cat: 'cafeteria', nombre: 'Latte', precio: 7500, desc: 'Doble espresso con leche. Adicional sabor: vainilla, avellana o caramelo.' },
  { cat: 'cafeteria', nombre: 'Latte frío clásico', precio: 8000 },
  { cat: 'cafeteria', nombre: 'Latte frío saborizado', precio: 8900, desc: 'Vainilla, caramelo o avellana.' },
  { cat: 'cafeteria', nombre: 'Moccacino', precio: 8000, desc: 'Espresso, leche y chocolate belga.' },
  { cat: 'cafeteria', nombre: 'Chocolate caliente', precio: 6000, desc: 'Emulsión de leche con chocolate belga.', img: '/img/f04-chocolate-caliente.jpg' },
  { cat: 'cafeteria', nombre: 'Cold brew', precio: 8000, desc: 'Café infusionado en agua fría durante varias horas.' },
  { cat: 'cafeteria', nombre: 'Té en hebras', precio: 6000 },
  { cat: 'cafeteria', nombre: 'Matcha caliente', precio: 12000, desc: 'Matcha ceremonial japonés con leche emulsionada.' },
  { cat: 'cafeteria', nombre: 'Matcha frío', precio: 12000, img: '/img/f01-matcha-frutilla.jpg' },
  { cat: 'cafeteria', nombre: 'Matcha PAUSA', precio: 14000, tag: 'fav', desc: 'Pulpa de frutilla, leche OATLY de avena y matcha ceremonial japonés.', img: '/img/f06-matcha-oatly.jpg' },
  { cat: 'cafeteria', nombre: 'Hojicha caliente', precio: 12000, desc: 'Té verde japonés tostado: notas dulces a caramelo, nueces y cacao, muy poco amargor, con leche emulsionada.' },
  { cat: 'cafeteria', nombre: 'Hojicha PAUSA', precio: 14000, desc: 'Té verde japonés tostado con leche OATLY de avena y pulpa de frutilla.', img: '/img/f02-hojicha-pausa.jpg' },

  // ── Brunch ─────────────────────────────────────────────────
  { cat: 'brunch', nombre: 'Avocado toast', precio: 16000, tag: 'fav', desc: 'Tostada de pan de masa madre, cherrys confitados, huevo revuelto y palta.', img: '/img/f09-avocado.jpg' },
  { cat: 'brunch', nombre: 'Tostadas con queso y mermelada', precio: 8000, img: '/img/f08-tostadas.jpg' },
  { cat: 'brunch', nombre: 'Scons de queso parmesano', precio: 6000, desc: '1 unidad.' },
  { cat: 'brunch', nombre: 'Scons de queso parmesano XL', precio: 9500 },
  { cat: 'brunch', nombre: 'Medialuna XL', precio: 6000, desc: 'Laminada de manteca.' },
  { cat: 'brunch', nombre: 'Roll de canela', precio: 7000 },

  // ── Sandwiches & Tostados ─────────────────────────────────
  { cat: 'sandwich', nombre: 'Medialuna XL J&Q', precio: 12000, desc: 'Medialuna laminada de manteca con jamón natural y queso danbo.' },
  { cat: 'sandwich', nombre: 'Scons de queso J&Q', precio: 14000, desc: 'Scons de queso con jamón natural, queso danbo y pategras.' },
  { cat: 'sandwich', nombre: 'Tostado de pan brioche', precio: 16000, desc: 'Jamón natural.' },
  { cat: 'sandwich', nombre: 'Tostado pan de masa madre', precio: 16000 },
  { cat: 'sandwich', nombre: 'Panuozzo napolitano', precio: 21000, tag: 'fav', desc: 'Pan de masa de pizza con fermentación lenta, tomate confitado, pesto, jamón natural y queso danbo.' },

  // ── Cookies ───────────────────────────────────────────────
  { cat: 'cookies', nombre: 'Cookie Clásica', precio: 12000, img: '/img/f05-cookies.jpg' },
  { cat: 'cookies', nombre: 'Cookie Doble chocolate', precio: 12000 },
  { cat: 'cookies', nombre: 'Cookie Nutella', precio: 12000, desc: 'Insert de nutella.' },
  { cat: 'cookies', nombre: 'Cookie Oreo', precio: 12000 },
  { cat: 'cookies', nombre: 'Cookie Red velvet', precio: 12000 },
  { cat: 'cookies', nombre: 'Cookie Lotus', precio: 12000, desc: 'Especiada: canela, anís, clavo de olor, nuez moscada y galletas Lotus.' },
  { cat: 'cookies', nombre: 'Cookie Arándanos', precio: 12000, desc: 'Con insert de queso crema.' },
  { cat: 'cookies', nombre: 'Cookie Amapolas', precio: 12000, desc: 'Amapolas, limón y chocolate blanco.' },
  { cat: 'cookies', nombre: "Cookie S'more", precio: 12000, desc: 'Harina integral, marshmallow, chocolate con leche y semiamargo.' },
  { cat: 'cookies', nombre: 'Cookie Kinder', precio: 12000 },
  { cat: 'cookies', nombre: 'Cookie Lemon pie', precio: 13000 },
  { cat: 'cookies', nombre: 'Cookie Pistachos', precio: 13000, tag: 'fav', desc: 'Con insert de pistachos y queso crema.', img: '/img/f11-cookie-pistacho.jpg' },
  { cat: 'cookies', nombre: 'Galletita de jengibre', precio: 2500, desc: 'Valor por unidad.' },
  { cat: 'cookies', nombre: 'Pepa de frambuesa', precio: 3000 },

  // ── Porciones & Tartas ────────────────────────────────────
  { cat: 'porciones', nombre: 'Chocotorta', precio: 12000 },
  { cat: 'porciones', nombre: 'Porción torta Nuez', precio: 12000 },
  { cat: 'porciones', nombre: 'Porción torta Red velvet', precio: 12000 },
  { cat: 'porciones', nombre: 'Crumble de frambuesa', precio: 12000 },
  { cat: 'porciones', nombre: 'Tarta manzana', precio: 12000 },
  { cat: 'porciones', nombre: 'Marquise de frutos rojos', precio: 14000 },
  { cat: 'porciones', nombre: 'Porción torta Bombón suizo', precio: 14000 },
  { cat: 'porciones', nombre: 'Porción torta fresca de frutillas', precio: 14000, desc: 'Base de chocolate, crema chantilly, frutillas, decorada con pistachos y menta.' },
  { cat: 'porciones', nombre: 'Tarta Vasca', precio: 14000 },
  { cat: 'porciones', nombre: 'Vasca de chocolate belga', precio: 14000 },
  { cat: 'porciones', nombre: 'Balcarce', precio: 15000, desc: 'Pionono, dulce de leche, merengue, crema chantilly, castañas en almíbar y nueces.' },
  { cat: 'porciones', nombre: 'Key Lime Pie', precio: 15000 },
  { cat: 'porciones', nombre: 'Porción torta Rogel', precio: 16000 },
  { cat: 'porciones', nombre: 'Torta de hojaldre', precio: 16000, desc: '100% manteca.' },

  // ── Waffles ───────────────────────────────────────────────
  { cat: 'waffles', nombre: 'Waffle Dulce de leche', precio: 15000 },
  { cat: 'waffles', nombre: 'Waffle DDL, chantilly y banana', precio: 16000 },
  { cat: 'waffles', nombre: 'Waffle Nutella', precio: 16000 },
  { cat: 'waffles', nombre: 'Waffle Nutella + frutas', precio: 16800 },
  { cat: 'waffles', nombre: 'Waffle Cookies and cream Oreo', precio: 17000 },

  // ── Budines ───────────────────────────────────────────────
  { cat: 'budines', nombre: 'Budín Marmolado', precio: 7000, desc: 'Budín húmedo de vainilla y chocolate.' },

  // ── Alfajores ─────────────────────────────────────────────
  { cat: 'alfajores', nombre: 'Alfajor de nuez', precio: 7000 },
  { cat: 'alfajores', nombre: 'Alfajor sablee de cacao', precio: 7000 },

  // ── Bebidas ───────────────────────────────────────────────
  { cat: 'bebidas', nombre: 'Agua Nestlé 500ml', precio: 4000 },
  { cat: 'bebidas', nombre: 'Coca Cola 354ml', precio: 4000 },
  { cat: 'bebidas', nombre: 'Sprite 354ml', precio: 4000 },
  { cat: 'bebidas', nombre: 'Fanta 354ml', precio: 4000 },
  { cat: 'bebidas', nombre: 'Pepsi 354ml', precio: 4000 },
  { cat: 'bebidas', nombre: 'Cerveza Stella Artois 0.0%', precio: 6000, desc: 'Cerveza sin alcohol.' },
  { cat: 'bebidas', nombre: 'Corona 0.0%', precio: 6000, desc: 'Cerveza sin alcohol.' },
  { cat: 'bebidas', nombre: 'Jugo de naranja', precio: 8000, desc: 'Exprimido.' },
  { cat: 'bebidas', nombre: 'Limonada', precio: 8000 },
  { cat: 'bebidas', nombre: 'Limonada de frambuesa', precio: 8000 },
  { cat: 'bebidas', nombre: 'Naranjada', precio: 8000 },
  { cat: 'bebidas', nombre: 'Licuado de banana', precio: 9000 },
  { cat: 'bebidas', nombre: 'Licuado de frutilla', precio: 9000 },
  { cat: 'bebidas', nombre: 'Lata grande con perlas', precio: 14000, tag: 'fav', desc: 'Limonada, limonada de frambuesa o jugo de naranja exprimido, con perlas explosivas.', img: '/img/f03-latas.jpg' },
  { cat: 'bebidas', nombre: 'Lata Sprite y limonada de frambuesa', precio: 15000, desc: 'Con perlas explosivas.' },
  { cat: 'bebidas', nombre: 'Perlas boom arándanos', precio: 2500, desc: 'Adicional.' },

  // ── Para llevar ───────────────────────────────────────────
  { cat: 'productos', nombre: 'Bolsita de café 250g', precio: 1000 },
  { cat: 'productos', nombre: 'Leche OATLY', precio: 12000, desc: 'Avena, para tus cafés en casa.' },
  { cat: 'productos', nombre: 'Lata de matcha', precio: 70000, desc: 'Matcha ceremonial japonés.' },
]

export const fmtPrecio = (n) => '$ ' + n.toLocaleString('es-AR')
