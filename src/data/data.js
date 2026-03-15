export const API = 'https://69a0082c3188b0b1d5378674.mockapi.io/eldos/eeee'

export const CATS = [
  {id:'all',     ky:'Баары',     ru:'Все',      e:'🍽'},
  {id:'burger',  ky:'Бургер',    ru:'Бургер',   e:'🍔'},
  {id:'pizza',   ky:'Пицца',     ru:'Пицца',    e:'🍕'},
  {id:'sushi',   ky:'Суши',      ru:'Суши',     e:'🍣'},
  {id:'kyrgyz',  ky:'Манты',     ru:'Манты',    e:'🥟'},
  {id:'chicken', ky:'Курица',    ru:'Курица',   e:'🍗'},
  {id:'pasta',   ky:'Паста',     ru:'Паста',    e:'🍝'},
  {id:'salad',   ky:'Салат',     ru:'Салат',    e:'🥗'},
  {id:'dessert', ky:'Десерт',    ru:'Десерт',   e:'🍰'},
  {id:'drinks',  ky:'Суусундук', ru:'Напиток',  e:'🥤'},
  {id:'shawarma',ky:'Шаурма',    ru:'Шаурма',   e:'🌯'},
  {id:'soup',    ky:'Шорпо',     ru:'Суп',      e:'🍲'},
]

export const RESTS = [
  {id:'r1',  name:'Классик Бургер',  cat:'burger',   img:'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&h=200&fit=crop',  rating:4.8, time:'20–30', badge:'−30%', bc:'#ef4444', tags:['Бургер','Фастфуд']},
  {id:'r2',  name:'Burger House',    cat:'burger',   img:'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=200&fit=crop',  rating:4.6, time:'25–35', badge:'Жаңы', bc:'#16a34a', tags:['Бургер','Комбо']},
  {id:'r3',  name:'Pizza Roma',      cat:'pizza',    img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&h=200&fit=crop',  rating:4.7, time:'25–35', badge:'ТОП',  bc:'#8b5cf6', tags:['Пицца','Итальян']},
  {id:'r4',  name:'Napoli Pizza',    cat:'pizza',    img:'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&h=200&fit=crop',  rating:4.5, time:'30–40', badge:'−20%', bc:'#f59e0b', tags:['Пицца']},
  {id:'r5',  name:'Суши Бишкек',     cat:'sushi',    img:'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&h=200&fit=crop',  rating:4.9, time:'30–45', badge:'ТОП',  bc:'#8b5cf6', tags:['Суши','Роллы']},
  {id:'r6',  name:'Tokyo Sushi',     cat:'sushi',    img:'https://images.unsplash.com/photo-1617196034538-9e4a7c2e0d39?w=600&h=200&fit=crop',  rating:4.7, time:'35–50', badge:'−15%', bc:'#3b82f6', tags:['Суши','Сашими']},
  {id:'r7',  name:'Лагман Хаус',     cat:'kyrgyz',   img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&h=200&fit=crop',  rating:4.9, time:'15–25', badge:'🔥',   bc:'#f59e0b', tags:['Лагман','Манты']},
  {id:'r8',  name:'Ошпаз Дастархан', cat:'kyrgyz',   img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&h=200&fit=crop',  rating:4.9, time:'20–30', badge:'ТОП',  bc:'#f59e0b', tags:['Манты','Бешбармак']},
  {id:'r9',  name:'Мурас Дастархан', cat:'kyrgyz',   img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=600&h=200&fit=crop',  rating:4.8, time:'20–35', badge:'Жаңы', bc:'#16a34a', tags:['Плов','Кыргыз']},
  {id:'r10', name:'KFC Бишкек',      cat:'chicken',  img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&h=200&fit=crop',  rating:4.5, time:'25–35', badge:'−30%', bc:'#ef4444', tags:['Курица','Фастфуд']},
  {id:'r11', name:'Chicken King',    cat:'chicken',  img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&h=200&fit=crop',  rating:4.6, time:'20–30', badge:'🔥',   bc:'#f59e0b', tags:['Курица','Гриль']},
  {id:'r12', name:'Шаурма Express',  cat:'shawarma', img:'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=600&h=200&fit=crop',  rating:4.7, time:'10–20', badge:'Тез',  bc:'#16a34a', tags:['Шаурма','Донер']},
  {id:'r13', name:'Sultan Shawarma', cat:'shawarma', img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600&h=200&fit=crop',  rating:4.8, time:'15–25', badge:'ТОП',  bc:'#8b5cf6', tags:['Шаурма','Фалафель']},
  {id:'r14', name:'Pasta & More',    cat:'pasta',    img:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=200&fit=crop',  rating:4.6, time:'20–30', badge:'NEW',  bc:'#16a34a', tags:['Паста','Итальян']},
  {id:'r15', name:'Sweet Moment',    cat:'dessert',  img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=200&fit=crop',  rating:4.8, time:'10–20', badge:'🎂',   bc:'#8b5cf6', tags:['Десерт','Торт']},
  {id:'r16', name:'Cafe Dolce',      cat:'dessert',  img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=200&fit=crop',  rating:4.7, time:'15–25', badge:'−10%', bc:'#f59e0b', tags:['Десерт','Мороженое']},
  {id:'r17', name:'Aroma Coffee',    cat:'drinks',   img:'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=600&h=200&fit=crop',  rating:4.7, time:'10–15', badge:'−50%', bc:'#8b5cf6', tags:['Кофе','Чай']},
  {id:'r18', name:'Green Bowl',      cat:'salad',    img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=200&fit=crop',  rating:4.6, time:'15–25', badge:'ПП',   bc:'#16a34a', tags:['Салат','ПП','Боул']},
]

export const FOODS = [
  // ── КЛАССИК БУРГЕР (6) ────────────────────────────────────────────────────
  {id:1,  name:'Классик Чизбургер',  cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',  p:280, w:.4, rest:'Классик Бургер'},
  {id:2,  name:'Двойной Смэш',       cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=300&fit=crop',  p:420, w:.6, rest:'Классик Бургер'},
  {id:3,  name:'BBQ Bacon',          cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop',  p:360, w:.5, rest:'Классик Бургер'},
  {id:4,  name:'Острый Бургер',      cat:'burger',  e:'🌶', img:'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop',  p:330, w:.5, rest:'Классик Бургер'},
  {id:5,  name:'Мушрум Бургер',      cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&h=300&fit=crop',  p:310, w:.4, rest:'Классик Бургер'},
  {id:6,  name:'Картошка Фри L',     cat:'burger',  e:'🍟', img:'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=300&fit=crop',  p:120, w:.2, rest:'Классик Бургер'},

  // ── BURGER HOUSE (6) ──────────────────────────────────────────────────────
  {id:7,  name:'House Burger',       cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop',  p:380, w:.5, rest:'Burger House'},
  {id:8,  name:'Тройной Чизбургер',  cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop',  p:520, w:.7, rest:'Burger House'},
  {id:9,  name:'Вегетариан Бургер',  cat:'burger',  e:'🥦', img:'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&h=300&fit=crop',  p:290, w:.4, rest:'Burger House'},
  {id:10, name:'Рыбный Бургер',      cat:'burger',  e:'🐟', img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&h=300&fit=crop',  p:310, w:.4, rest:'Burger House'},
  {id:11, name:'Онион Рингс',        cat:'burger',  e:'🧅', img:'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&h=300&fit=crop',  p:140, w:.2, rest:'Burger House'},
  {id:12, name:'Комбо Сет',          cat:'burger',  e:'🍔', img:'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=400&h=300&fit=crop',  p:550, w:.8, rest:'Burger House'},

  // ── PIZZA ROMA (6) ────────────────────────────────────────────────────────
  {id:13, name:'Маргарита',          cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop',  p:350, w:.8, rest:'Pizza Roma'},
  {id:14, name:'Пепперони',          cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop',  p:420, w:.9, rest:'Pizza Roma'},
  {id:15, name:'Четыре Сыра',        cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',  p:480, w:.9, rest:'Pizza Roma'},
  {id:16, name:'Барбекю Чикен',      cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',  p:440, w:.9, rest:'Pizza Roma'},
  {id:17, name:'Мясная Макс',        cat:'pizza',   e:'🥩', img:'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400&h=300&fit=crop',  p:520, w:1., rest:'Pizza Roma'},
  {id:18, name:'Гавайская',          cat:'pizza',   e:'🍍', img:'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400&h=300&fit=crop',  p:390, w:.8, rest:'Pizza Roma'},

  // ── NAPOLI PIZZA (5) ──────────────────────────────────────────────────────
  {id:19, name:'Неаполитана',        cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',  p:410, w:.9, rest:'Napoli Pizza'},
  {id:20, name:'Кватро Стаджони',    cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?w=400&h=300&fit=crop',  p:460, w:.9, rest:'Napoli Pizza'},
  {id:21, name:'Пицца Фунги',        cat:'pizza',   e:'🍄', img:'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400&h=300&fit=crop',  p:380, w:.8, rest:'Napoli Pizza'},
  {id:22, name:'Кальцоне',           cat:'pizza',   e:'🍕', img:'https://images.unsplash.com/photo-1555072956-7758afb20e8f?w=400&h=300&fit=crop',  p:430, w:.9, rest:'Napoli Pizza'},
  {id:23, name:'Пицца Дьябло',       cat:'pizza',   e:'🌶', img:'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop',  p:450, w:.9, rest:'Napoli Pizza'},

  // ── СУШИ БИШКЕК (6) ───────────────────────────────────────────────────────
  {id:24, name:'Калифорния',         cat:'sushi',   e:'🍣', img:'https://images.unsplash.com/photo-1617196034538-9e4a7c2e0d39?w=400&h=300&fit=crop',  p:520, w:.5, rest:'Суши Бишкек'},
  {id:25, name:'Филадельфия',        cat:'sushi',   e:'🍱', img:'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&h=300&fit=crop',  p:580, w:.6, rest:'Суши Бишкек'},
  {id:26, name:'Дракон Ролл',        cat:'sushi',   e:'🍣', img:'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=400&h=300&fit=crop',  p:620, w:.6, rest:'Суши Бишкек'},
  {id:27, name:'Спайси Тунец',       cat:'sushi',   e:'🌶', img:'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&h=300&fit=crop',  p:540, w:.5, rest:'Суши Бишкек'},
  {id:28, name:'Запечённый Ролл',    cat:'sushi',   e:'🍣', img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',  p:560, w:.5, rest:'Суши Бишкек'},
  {id:29, name:'Гункан с Икрой',     cat:'sushi',   e:'🐟', img:'https://images.unsplash.com/photo-1617196034096-9a07e0f28a19?w=400&h=300&fit=crop',  p:480, w:.3, rest:'Суши Бишкек'},

  // ── TOKYO SUSHI (5) ───────────────────────────────────────────────────────
  {id:30, name:'Токио Ролл',         cat:'sushi',   e:'🍣', img:'https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?w=400&h=300&fit=crop',  p:590, w:.5, rest:'Tokyo Sushi'},
  {id:31, name:'Сашими Лосось',      cat:'sushi',   e:'🍱', img:'https://images.unsplash.com/photo-1560717845-968823efbee1?w=400&h=300&fit=crop',  p:650, w:.4, rest:'Tokyo Sushi'},
  {id:32, name:'Темпура Ролл',       cat:'sushi',   e:'🍤', img:'https://images.unsplash.com/photo-1562802378-063ec186a863?w=400&h=300&fit=crop',  p:540, w:.5, rest:'Tokyo Sushi'},
  {id:33, name:'Мисо Суп',           cat:'soup',    e:'🍲', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop',  p:180, w:.4, rest:'Tokyo Sushi'},
  {id:34, name:'Эдамаме',            cat:'salad',   e:'🫛', img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',  p:140, w:.2, rest:'Tokyo Sushi'},

  // ── ЛАГМАН ХАУС (6) ───────────────────────────────────────────────────────
  {id:35, name:'Лагман Уйгурский',   cat:'kyrgyz',  e:'🍜', img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',  p:280, w:.7, rest:'Лагман Хаус'},
  {id:36, name:'Лагман Жареный',     cat:'kyrgyz',  e:'🍜', img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop',  p:310, w:.7, rest:'Лагман Хаус'},
  {id:37, name:'Шурпо Баранина',     cat:'soup',    e:'🍲', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop',  p:260, w:.8, rest:'Лагман Хаус'},
  {id:38, name:'Самса Говядина',     cat:'kyrgyz',  e:'🥟', img:'https://images.unsplash.com/photo-1624374053855-39a5a1a41402?w=400&h=300&fit=crop',  p:90,  w:.2, rest:'Лагман Хаус'},
  {id:39, name:'Жаркоп',             cat:'kyrgyz',  e:'🥘', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=300&fit=crop',  p:280, w:.6, rest:'Лагман Хаус'},
  {id:40, name:'Айран',              cat:'drinks',  e:'🥛', img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop',  p:60,  w:.4, rest:'Лагман Хаус'},

  // ── ОШПАЗ ДАСТАРХАН (7) ───────────────────────────────────────────────────
  {id:41, name:'Манты Классик',      cat:'kyrgyz',  e:'🥟', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop',  p:240, w:.6, rest:'Ошпаз Дастархан'},
  {id:42, name:'Манты Баранина',     cat:'kyrgyz',  e:'🥟', img:'https://images.unsplash.com/photo-1624374053855-39a5a1a41402?w=400&h=300&fit=crop',  p:270, w:.6, rest:'Ошпаз Дастархан'},
  {id:43, name:'Бешбармак',          cat:'kyrgyz',  e:'🥘', img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop',  p:350, w:.9, rest:'Ошпаз Дастархан'},
  {id:44, name:'Куурдак',            cat:'kyrgyz',  e:'🥘', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=300&fit=crop',  p:320, w:.7, rest:'Ошпаз Дастархан'},
  {id:45, name:'Самса Тандыр',       cat:'kyrgyz',  e:'🥟', img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',  p:100, w:.2, rest:'Ошпаз Дастархан'},
  {id:46, name:'Ашлянфу',            cat:'kyrgyz',  e:'🍜', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop',  p:220, w:.5, rest:'Ошпаз Дастархан'},
  {id:47, name:'Боорсок',            cat:'kyrgyz',  e:'🍞', img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop',  p:80,  w:.2, rest:'Ошпаз Дастархан'},

  // ── МУРАС ДАСТАРХАН (6) ───────────────────────────────────────────────────
  {id:48, name:'Плов Ош',            cat:'kyrgyz',  e:'🍚', img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop',  p:220, w:.6, rest:'Мурас Дастархан'},
  {id:49, name:'Чучук',              cat:'kyrgyz',  e:'🥩', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=300&fit=crop',  p:280, w:.3, rest:'Мурас Дастархан'},
  {id:50, name:'Дымдама',            cat:'kyrgyz',  e:'🥘', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop',  p:300, w:.8, rest:'Мурас Дастархан'},
  {id:51, name:'Ак Шорпо',           cat:'soup',    e:'🍲', img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop',  p:240, w:.7, rest:'Мурас Дастархан'},
  {id:52, name:'Нарын',              cat:'kyrgyz',  e:'🍝', img:'https://images.unsplash.com/photo-1574484284002-952d92456975?w=400&h=300&fit=crop',  p:260, w:.6, rest:'Мурас Дастархан'},
  {id:53, name:'Кымыз',              cat:'drinks',  e:'🥛', img:'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&h=300&fit=crop',  p:80,  w:.3, rest:'Мурас Дастархан'},

  // ── KFC БИШКЕК (6) ────────────────────────────────────────────────────────
  {id:54, name:'Наггетсы 6 шт',      cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop',  p:200, w:.4, rest:'KFC Бишкек'},
  {id:55, name:'Наггетсы 12 шт',     cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop',  p:350, w:.6, rest:'KFC Бишкек'},
  {id:56, name:'Куриный Crispy',      cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=300&fit=crop',  p:290, w:.4, rest:'KFC Бишкек'},
  {id:57, name:'Крылышки BBQ 6',      cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop',  p:280, w:.5, rest:'KFC Бишкek'},
  {id:58, name:'Баскет Семейный',     cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop',  p:680, w:1.2,rest:'KFC Бишкек'},
  {id:59, name:'Картошка KFC',        cat:'chicken', e:'🍟', img:'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=300&fit=crop',  p:130, w:.2, rest:'KFC Бишкek'},

  // ── CHICKEN KING (5) ──────────────────────────────────────────────────────
  {id:60, name:'Цыплёнок Табака',     cat:'chicken', e:'🐓', img:'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400&h=300&fit=crop',  p:480, w:.8, rest:'Chicken King'},
  {id:61, name:'Куриные Бёдра Гриль', cat:'chicken', e:'🍗', img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=400&h=300&fit=crop',  p:320, w:.6, rest:'Chicken King'},
  {id:62, name:'Куриный Ролл',        cat:'shawarma',e:'🌯', img:'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&h=300&fit=crop',  p:220, w:.4, rest:'Chicken King'},
  {id:63, name:'Куриный Суп',         cat:'soup',    e:'🍲', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop',  p:200, w:.5, rest:'Chicken King'},
  {id:64, name:'Картошка по-деревенски',cat:'chicken',e:'🥔',img:'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=400&h=300&fit=crop',  p:150, w:.3, rest:'Chicken King'},

  // ── ШАУРМА EXPRESS (5) ────────────────────────────────────────────────────
  {id:65, name:'Шаурма Курица',       cat:'shawarma',e:'🌯', img:'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&h=300&fit=crop',  p:180, w:.4, rest:'Шаурма Express'},
  {id:66, name:'Шаурма Говядина',     cat:'shawarma',e:'🌯', img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',  p:220, w:.5, rest:'Шаурма Express'},
  {id:67, name:'Шаурма Микс',         cat:'shawarma',e:'🌯', img:'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&h=300&fit=crop',  p:250, w:.5, rest:'Шаурма Express'},
  {id:68, name:'Дюнер Кебаб',         cat:'shawarma',e:'🥙', img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',  p:200, w:.4, rest:'Шаурма Express'},
  {id:69, name:'Фалафель Пита',       cat:'shawarma',e:'🥙', img:'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',  p:170, w:.3, rest:'Шаурма Express'},

  // ── SULTAN SHAWARMA (5) ───────────────────────────────────────────────────
  {id:70, name:'Шаурма Султан',       cat:'shawarma',e:'🌯', img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',  p:270, w:.5, rest:'Sultan Shawarma'},
  {id:71, name:'Шаурма Ягнёнок',      cat:'shawarma',e:'🌯', img:'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&h=300&fit=crop',  p:300, w:.6, rest:'Sultan Shawarma'},
  {id:72, name:'Хумус с Питой',       cat:'shawarma',e:'🥙', img:'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop',  p:160, w:.3, rest:'Sultan Shawarma'},
  {id:73, name:'Комбо Шаурма + Сок',  cat:'shawarma',e:'🌯', img:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop',  p:320, w:.6, rest:'Sultan Shawarma'},
  {id:74, name:'Лаваш с Курицей',     cat:'shawarma',e:'🌯', img:'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=400&h=300&fit=crop',  p:190, w:.4, rest:'Sultan Shawarma'},

  // ── PASTA & MORE (6) ──────────────────────────────────────────────────────
  {id:75, name:'Карбонара',           cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',  p:320, w:.5, rest:'Pasta & More'},
  {id:76, name:'Болоньезе',           cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',  p:300, w:.5, rest:'Pasta & More'},
  {id:77, name:'Феттучини Грибы',     cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',  p:340, w:.5, rest:'Pasta & More'},
  {id:78, name:'Лазанья Мясная',      cat:'pasta',   e:'🍝', img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop',  p:390, w:.6, rest:'Pasta & More'},
  {id:79, name:'Ризотто Грибы',       cat:'pasta',   e:'🍚', img:'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop',  p:360, w:.5, rest:'Pasta & More'},
  {id:80, name:'Минестроне',          cat:'soup',    e:'🍲', img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=300&fit=crop',  p:220, w:.5, rest:'Pasta & More'},

  // ── SWEET MOMENT (6) ──────────────────────────────────────────────────────
  {id:81, name:'Тирамису',            cat:'dessert', e:'🍰', img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',  p:180, w:.2, rest:'Sweet Moment'},
  {id:82, name:'Чизкейк Нью-Йорк',   cat:'dessert', e:'🎂', img:'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop',  p:160, w:.2, rest:'Sweet Moment'},
  {id:83, name:'Шоколадный Фондан',   cat:'dessert', e:'🍫', img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',  p:200, w:.2, rest:'Sweet Moment'},
  {id:84, name:'Вафли с Ягодами',     cat:'dessert', e:'🧇', img:'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=300&fit=crop',  p:220, w:.3, rest:'Sweet Moment'},
  {id:85, name:'Макарон Набор',       cat:'dessert', e:'🍬', img:'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop',  p:250, w:.2, rest:'Sweet Moment'},
  {id:86, name:'Панна Котта',         cat:'dessert', e:'🍮', img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',  p:160, w:.2, rest:'Sweet Moment'},

  // ── CAFE DOLCE (5) ────────────────────────────────────────────────────────
  {id:87, name:'Мороженое Шарики',    cat:'dessert', e:'🍨', img:'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=300&fit=crop',  p:120, w:.2, rest:'Cafe Dolce'},
  {id:88, name:'Наполеон',            cat:'dessert', e:'🎂', img:'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop',  p:180, w:.2, rest:'Cafe Dolce'},
  {id:89, name:'Круассан',            cat:'dessert', e:'🥐', img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&h=300&fit=crop',  p:90,  w:.1, rest:'Cafe Dolce'},
  {id:90, name:'Медовик',             cat:'dessert', e:'🍰', img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop',  p:170, w:.2, rest:'Cafe Dolce'},
  {id:91, name:'Эклер Шоколадный',    cat:'dessert', e:'🍫', img:'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',  p:130, w:.1, rest:'Cafe Dolce'},

  // ── AROMA COFFEE (7) ──────────────────────────────────────────────────────
  {id:92, name:'Капучино',            cat:'drinks',  e:'☕', img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop',  p:130, w:.3, rest:'Aroma Coffee'},
  {id:93, name:'Латте',               cat:'drinks',  e:'☕', img:'https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=400&h=300&fit=crop',  p:150, w:.3, rest:'Aroma Coffee'},
  {id:94, name:'Американо',           cat:'drinks',  e:'☕', img:'https://images.unsplash.com/photo-1551030173-122aabc4489c?w=400&h=300&fit=crop',  p:100, w:.3, rest:'Aroma Coffee'},
  {id:95, name:'Матча Латте',         cat:'drinks',  e:'🍵', img:'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&h=300&fit=crop',  p:170, w:.3, rest:'Aroma Coffee'},
  {id:96, name:'Свежий Апельсин',     cat:'drinks',  e:'🥤', img:'https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=400&h=300&fit=crop',  p:140, w:.4, rest:'Aroma Coffee'},
  {id:97, name:'Смузи Манго',         cat:'drinks',  e:'🍹', img:'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop',  p:160, w:.4, rest:'Aroma Coffee'},
  {id:98, name:'Молочный Коктейль',   cat:'drinks',  e:'🥤', img:'https://images.unsplash.com/photo-1572490122747-3e809b436702?w=400&h=300&fit=crop',  p:180, w:.4, rest:'Aroma Coffee'},

  // ── GREEN BOWL (6) ────────────────────────────────────────────────────────
  {id:99,  name:'Цезарь с Курицей',   cat:'salad',   e:'🥗', img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',  p:250, w:.4, rest:'Green Bowl'},
  {id:100, name:'Греческий Салат',    cat:'salad',   e:'🥗', img:'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',  p:220, w:.4, rest:'Green Bowl'},
  {id:101, name:'Тунец Боул',         cat:'salad',   e:'🥙', img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',  p:300, w:.5, rest:'Green Bowl'},
  {id:102, name:'Авокадо Тост',       cat:'salad',   e:'🥑', img:'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&h=300&fit=crop',  p:200, w:.3, rest:'Green Bowl'},
  {id:103, name:'Кинва Боул',         cat:'salad',   e:'🥗', img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',  p:280, w:.4, rest:'Green Bowl'},
  {id:104, name:'Детокс Смузи',       cat:'drinks',  e:'🥤', img:'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=400&h=300&fit=crop',  p:150, w:.4, rest:'Green Bowl'},
]

export const ZONES = {
  center:{ky:'Борбор 🏙', ru:'Центр 🏙',   p:100},
  south: {ky:'Түштүк 🌅', ru:'Юг 🌅',      p:120},
  east:  {ky:'Чыгыш 🌄',  ru:'Восток 🌄',  p:150},
  west:  {ky:'Батыш 🌇',  ru:'Запад 🌇',   p:130},
}

export const PROMOS = {
  БЫСТРО10: {d:.10, label:'−10%',           free:false},
  ЖАНЫ20:   {d:.20, label:'−20%',           free:false},
  БЕКЕР:    {d:0,   label:'Бекер жеткирүү', free:true},
  FOODASH20:{d:.20, label:'−20%',           free:false},
}
