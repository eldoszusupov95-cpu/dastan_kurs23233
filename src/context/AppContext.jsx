import React, { createContext, useContext, useState, useCallback } from 'react'
import { API, PROMOS } from '../data/data.js'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

const ss = {
  get: k => { try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : null } catch { return null } },
  set: (k, v) => { try { sessionStorage.setItem(k, JSON.stringify(v)) } catch {} },
  rm:  k => { try { sessionStorage.removeItem(k) } catch {} }
}

const T = {
  ky: {
    appName:'Быстро 🚀', appTag:'Тез жана оңой жеткирүү',
    login:'Кирүү', register:'Катталуу',
    loginBtn:'Кирүү →', regBtn:'Катталуу →', demoBtn:'🚀 Демо кирүү',
    wait:'Күтүңүз...', terms:'Колдонуу шарттарын',
    agreeWith:'Кирүү менен', agreeLink:'кабыл аласыз',
    emailPh:'Email', passPh:'Сырсөз', namePh:'Аты-жөн', phonePh:'Телефон',
    emailOpt:'Email (милдеттүү эмес)',
    errEmail:'Email жазыңыз', errPass:'Сырсөз жазыңыз',
    errName:'Атыңызды жазыңыз', errPhone:'📱 Телефон номерин жазыңыз',
    errEmailFmt:'Email туура эмес', errPassLen:'Сырсөз мин. 6',
    errNet:'Тармак катасы.',
    errAuth:'❌ Email же сырсөз туура эмес',
    errReg:'❌ Катталуу мүмкүн болгон жок.',
    errEmailTaken:'❌ Бул email менен колдонуучу бар',
    welcome:'👋 Кош келдиңиз,', regOk:'🎉 Каттоо ийгиликтүү!',
    logout:'Чыгуу',
    addrSub:'Жеткирүү дареги', searchPh:'Тамак, ресторан издөө...',
    cats:'Категориялар', promosSec:'⚡ Акциялар', allLink:'Баары ›',
    popularSec:'Популярдуу 🔥', whatOrder:'Эмне заказ берели?',
    aiTitle:'AI Жардамчы', aiSub:'Тамак тандоодо жардам берет',
    flashTitle:'Flash Sale', flashSub:'Бардык буйрутмага −40%!',
    flashTimer:'Аяктаганга чейин:', flashBtn:'Алуу →',
    trackerOn:'🛵 Буйрутма жолдо...', trackerSub:'~20 мин · Азамат жеткирет',
    navHome:'Башкы', navCart:'Себет', navChat:'Чат', navProf:'Профиль',
    cartTitle:'🛒 Себет', cartEmpty:'Себет бош', cartEmptySub:'Тамак кошуңуз!',
    toMenu:'Менюга →', promoPh:'Промокод',
    zoneTitle:'📍 Жеткирүү зонасы', payTitle:'💳 Төлөм ыкмасы',
    cash:'💵 Накталай', card:'💳 Карта', mbank:'📱 MBank', opay:'📲 O! Pay',
    subtotal:'Тамактар', delivery:'Жеткирүү', total:'Жалпы',
    freeShip:'Бекер!', heavy:'⚖️ >5кг → +50',
    checkoutBtn:'Буйрутма берүү',
    promoOk:'✅ колдонулду!', promoErr:'❌ Туура эмес промокод',
    promoToast:'🎁 Промокод колдонулду!', addedToast:' кошулду!',
    freeDelivery:'Бекер жеткирүү',
    loyaltyLabel:'🏆 Балл', loyaltyPts:'балл',
    loyaltyInfo:'1 балл = 1 сом', loyaltyEarn:'Бул заказдан:',
    loyaltyUse:'Колдонуу', loyaltyUsed:'✓ Колдонулду',
    cardTitle:'💳 Карта маалыматы',
    cardNumber:'Карта номери', cardName:'Картадагы ат',
    cardExpiry:'Мөөнөт MM/YY', cardCvv:'CVV',
    cardSave:'Картаны сактоо', cardSaved:'✅ Карта сакталды!',
    cardNumPh:'0000 0000 0000 0000', cardNamePh:'AZIZ MANAS',
    cardExpPh:'MM/YY', cardCvvPh:'123',
    cardErrNum:'16 цифра жазыңыз', cardErrName:'Атты жазыңыз',
    cardErrExp:'Мөөнөтүн жазыңыз', cardErrCvv:'CVV 3 цифра',
    savedCard:'Сакталган карта', changeCard:'Өзгөртүү',
    noCard:'Карта кошулган жок', addCard:'+ Карта кошуу',
    waTitle:'📱 WhatsApp номер', waSub:'Буйрутма ушул номерге жөнөтүлөт',
    waPh:'+996 700 000 000', waSave:'Сактоо',
    waSent:'✅ WhatsApp аркылуу жөнөтүлдү!', waSkip:'Өткөрүп жибер',
    ratingTitle:'⭐ Баа бер', ratingQ:'Заказ кандай болду?',
    ratingSend:'Жөнөтүү', ratingClose:'Жабуу', ratingThanks:'⭐ Рахмат!',
    chatTitle:'💬 Чат',
    riderName:'Азамат (Курьер)', riderSub:'Онлайн · ⭐ 4.9',
    suppName:'Aigerim (Оператор)', suppSub:'Онлайн · Колдоо',
    aiName:'AI Жардамчы', chatPh:'Жазыңыз...',
    greetAI:'Салам! 👋 Мен Быстро AI. Тамак тандоодо жардам берем 😊',
    greetRider:'Салам! 🛵 Буйрутма жолдо, ~20 мин!',
    greetSupport:'Салам! 🎧 Колдоо кызматы. Кандай жардам керек?',
    riderArr:['Макул! 🛵','~15 мин калды','Эшик алдына чыгыңыз!'],
    suppArr:['Дароо текшерем!','Чечебиз!','Рахмат! ✅'],
    q1:'🍽 Эмне жесем?', q2:'🎁 Акциялар', q3:'🛒 Корзинам',
    q4:'⏱ Убакыт', q5:'💰 Арзан', q6:'🥟 Кыргызча',
    trackTitle:'🛵 Жеткирүү', trackMsg:'Буйрутма жолдо! ~20 мин',
    st1:'Кабыл', st2:'Даяр', st3:'Жолдо', st4:'Жетти',
    orderSec:'📋 Буйрутмалар', noOrders:'Буйрутмалар жок',
    delivered:'✅ Жеткирилди', inProg:'🔥 Жолдо',
    items:' блюдо', promoSec:'🎁 Промокоддор',
    settingsSec:'⚙️ Орнотуулар', myAddr:'Даректерим', addrSub2:'Үй, Иш',
    suppItem:'Колдоо', suppSub2:'7/24',
    myCard:'Менин картам', myWa:'WhatsApp',
    loyaltyCard:'🏆 Лоялдык баллдарым',
    favTitle:'❤️ Сүйүктүүлөр', favEmpty:'Сүйүктүүлөр жок',
    addedFav:'❤️ Сүйүктүүлөргө кошулду', removedFav:'💔 Алынды',
    addrModal:'📍 Жеткирүү дареги', addrHome:'Үй', addrWork:'Иш',
    addrNew:'Жаңы дарек', addrOk:'Ырастоо', addrDone:'📍 Дарек өзгөртүлдү',
    sucTitle:'Буйрутма кабыл алынды!', sucSub:'~20 мин ичинде жетет!',
    sucMap:'🗺️ Байкоо', sucChat:'💬 Курьер', sucClose:'Жабуу',
    copied:' скопировалды!',
    searchEmpty:'Тамак же ресторан жазыңыз...', searchNone:'Эч нерсе жок',
    rests:'Рестораттар', foods:'Тамактар', cartItems:' товар',
    cartEmpty2:'❌ Себет бош', orders:'Буйрутма', favs:'Сүйүктүү', saved:'Үнөмдөлдү',
  },
  ru: {
    appName:'Быстро 🚀', appTag:'Быстрая и удобная доставка',
    login:'Войти', register:'Регистрация',
    loginBtn:'Войти →', regBtn:'Зарегистрироваться →', demoBtn:'🚀 Демо вход',
    wait:'Подождите...', terms:'Условия использования',
    agreeWith:'Входя, вы принимаете', agreeLink:'условия',
    emailPh:'Email', passPh:'Пароль', namePh:'Имя', phonePh:'Телефон',
    emailOpt:'Email (необязательно)',
    errEmail:'Введите Email', errPass:'Введите пароль',
    errName:'Введите имя', errPhone:'📱 Введите номер телефона',
    errEmailFmt:'Неверный Email', errPassLen:'Пароль мин. 6',
    errNet:'Ошибка сети.',
    errAuth:'❌ Неверный email или пароль',
    errReg:'❌ Регистрация не удалась.',
    errEmailTaken:'❌ Пользователь с таким email уже существует',
    welcome:'👋 Добро пожаловать,', regOk:'🎉 Регистрация успешна!',
    logout:'Выйти',
    addrSub:'Адрес доставки', searchPh:'Найти блюдо или ресторан...',
    cats:'Категории', promosSec:'⚡ Акции', allLink:'Все ›',
    popularSec:'Популярное 🔥', whatOrder:'Что заказать?',
    aiTitle:'AI Помощник', aiSub:'Помогает выбрать блюдо',
    flashTitle:'Flash Sale', flashSub:'Скидка −40% на всё!',
    flashTimer:'До конца акции:', flashBtn:'Купить →',
    trackerOn:'🛵 Заказ в пути...', trackerSub:'~20 мин · Азамат везёт',
    navHome:'Главная', navCart:'Корзина', navChat:'Чат', navProf:'Профиль',
    cartTitle:'🛒 Корзина', cartEmpty:'Корзина пуста', cartEmptySub:'Добавьте блюдо!',
    toMenu:'В меню →', promoPh:'Промокод',
    zoneTitle:'📍 Зона доставки', payTitle:'💳 Способ оплаты',
    cash:'💵 Наличные', card:'💳 Карта', mbank:'📱 MBank', opay:'📲 O! Pay',
    subtotal:'Блюда', delivery:'Доставка', total:'Итого',
    freeShip:'Бесплатно!', heavy:'⚖️ >5кг → +50',
    checkoutBtn:'Оформить заказ',
    promoOk:'✅ применён!', promoErr:'❌ Неверный промокод',
    promoToast:'🎁 Промокод применён!', addedToast:' добавлено!',
    freeDelivery:'Бесплатная доставка',
    loyaltyLabel:'🏆 Баллы', loyaltyPts:'балл',
    loyaltyInfo:'1 балл = 1 сом', loyaltyEarn:'С этого заказа:',
    loyaltyUse:'Использовать', loyaltyUsed:'✓ Использовано',
    cardTitle:'💳 Данные карты',
    cardNumber:'Номер карты', cardName:'Имя на карте',
    cardExpiry:'Срок MM/YY', cardCvv:'CVV',
    cardSave:'Сохранить карту', cardSaved:'✅ Карта сохранена!',
    cardNumPh:'0000 0000 0000 0000', cardNamePh:'AZIZ MANAS',
    cardExpPh:'MM/YY', cardCvvPh:'123',
    cardErrNum:'16 цифр', cardErrName:'Введите имя',
    cardErrExp:'Введите срок', cardErrCvv:'CVV 3 цифры',
    savedCard:'Сохранённая карта', changeCard:'Изменить',
    noCard:'Карта не добавлена', addCard:'+ Добавить карту',
    waTitle:'📱 Номер WhatsApp', waSub:'Информация о заказе придёт сюда',
    waPh:'+996 700 000 000', waSave:'Сохранить',
    waSent:'✅ Отправлено в WhatsApp!', waSkip:'Пропустить',
    ratingTitle:'⭐ Оценить', ratingQ:'Как прошёл заказ?',
    ratingSend:'Отправить', ratingClose:'Закрыть', ratingThanks:'⭐ Спасибо!',
    chatTitle:'💬 Чат',
    riderName:'Азамат (Курьер)', riderSub:'Онлайн · ⭐ 4.9',
    suppName:'Aigerim (Оператор)', suppSub:'Онлайн · Поддержка',
    aiName:'AI Помощник', chatPh:'Написать...',
    greetAI:'Привет! 👋 Я AI Быстро. Помогу выбрать блюдо 😊',
    greetRider:'Привет! 🛵 Заказ в пути, буду через ~20 мин!',
    greetSupport:'Привет! 🎧 Поддержка. Чем помочь?',
    riderArr:['Понял! 🛵','~15 мин','Выходите к подъезду!'],
    suppArr:['Сейчас проверю!','Решим!','Спасибо! ✅'],
    q1:'🍽 Что посоветуешь?', q2:'🎁 Акции', q3:'🛒 Корзина',
    q4:'⏱ Время', q5:'💰 Дешевле', q6:'🥟 Кыргызская',
    trackTitle:'🛵 Доставка', trackMsg:'Заказ в пути! ~20 минут',
    st1:'Принят', st2:'Готовится', st3:'В пути', st4:'Доставлен',
    orderSec:'📋 История заказов', noOrders:'Заказов нет',
    delivered:'✅ Доставлен', inProg:'🔥 В пути',
    items:' блюд', promoSec:'🎁 Промокоды',
    settingsSec:'⚙️ Настройки', myAddr:'Мои адреса', addrSub2:'Дом, Работа',
    suppItem:'Поддержка', suppSub2:'7/24',
    myCard:'Моя карта', myWa:'WhatsApp',
    loyaltyCard:'🏆 Мои бонусные баллы',
    favTitle:'❤️ Избранное', favEmpty:'Избранных нет',
    addedFav:'❤️ Добавлено в избранное', removedFav:'💔 Удалено',
    addrModal:'📍 Адрес доставки', addrHome:'Дом', addrWork:'Работа',
    addrNew:'Добавить адрес', addrOk:'Подтвердить', addrDone:'📍 Адрес изменён',
    sucTitle:'Заказ принят!', sucSub:'Курьер приедет через ~20 мин!',
    sucMap:'🗺️ Следить', sucChat:'💬 Курьер', sucClose:'Закрыть',
    copied:' скопировано!',
    searchEmpty:'Напишите блюдо или ресторан...', searchNone:'Ничего не найдено',
    rests:'Рестораны', foods:'Блюда', cartItems:' товар',
    cartEmpty2:'❌ Корзина пуста', orders:'Заказов', favs:'Избранное', saved:'Сэкономлено',
  }
}

export function AppProvider({ children }) {
  const [user,      setUser]      = useState(() => ss.get('bu'))
  const [lang,      setLang]      = useState('ky')
  const [curr,      setCurr]      = useState('som')
  const [dark,      setDark]      = useState(false)
  const [cart,      setCart]      = useState({})
  const [zone,      setZone]      = useState('center')
  const [payM,      setPayM]      = useState('cash')
  const [promo,     setPromo]     = useState(null)
  const [savedCard, setSavedCard] = useState(() => ss.get('bcard'))
  const [waNum,     setWaNumS]    = useState(() => ss.get('bwa') || '')
  const [orders,    setOrders]    = useState([])
  const [favs,      setFavs]      = useState(new Set())
  const [loyalty,   setLoyalty]   = useState(0)
  const [toasts,    setToasts]    = useState([])
  const [catFilter, setCatFilter] = useState('all')

  const t    = useCallback(k => T[lang]?.[k] ?? k, [lang])
  const zL   = useCallback(k => lang === 'ky'
    ? ({ center:'Борбор 🏙', south:'Түштүк 🌅', east:'Чыгыш 🌄', west:'Батыш 🌇' })[k]
    : ({ center:'Центр 🏙',  south:'Юг 🌅',     east:'Восток 🌄', west:'Запад 🌇' })[k], [lang])
  const fmt  = useCallback(p => curr==='som' ? `${p} сом` : `${Math.round(p*1.5)} ₽`, [curr])
  const fmtN = useCallback(p => curr==='som' ? p : Math.round(p*1.5), [curr])
  const sym  = curr==='som' ? 'сом' : '₽'

  const toggleLang = useCallback(() => setLang(l => l==='ky' ? 'ru' : 'ky'), [])
  const toggleCurr = useCallback(() => setCurr(c => c==='som' ? 'rub' : 'som'), [])
  const toggleDark = useCallback(() => setDark(d => {
    const n = !d
    document.documentElement.setAttribute('data-dark', n ? '1' : '0')
    return n
  }), [])

  const toast = useCallback((msg, dur=2600) => {
    const id = Date.now() + Math.random()
    setToasts(p => [...p, { id, msg }])
    setTimeout(() => setToasts(p => p.filter(x => x.id !== id)), dur)
  }, [])

  const loginUser = useCallback(u => { setUser(u); ss.set('bu', u) }, [])
  const logout    = useCallback(() => {
    setUser(null); setCart({}); setOrders([]); setFavs(new Set()); setLoyalty(0)
    ss.rm('bu')
  }, [])

  const doLogin = useCallback(async (email, pass) => {
    let users
    try {
      const res = await fetch(API)
      users = await res.json()
    } catch { throw new Error('network') }
    if (!Array.isArray(users)) throw new Error('network')
    const u = users.find(x => (x.email===email || x.username===email) && x.password===pass)
    if (!u) throw new Error('not_found')
    loginUser(u)
    toast(t('welcome') + ' ' + (u.name||'').split(' ')[0] + '!')
  }, [loginUser, toast, t])

  const doRegister = useCallback(async (name, phone, email, pass) => {
    // ── 1. MockAPI'ден мурда катталган email барбы текшер ──────────────────
    let users
    try {
      const check = await fetch(API)
      users = await check.json()
    } catch { throw new Error('network') }

    if (Array.isArray(users)) {
      const exists = users.find(
        x => x.email?.toLowerCase() === email.toLowerCase() ||
             x.username?.toLowerCase() === email.toLowerCase()
      )
      if (exists) throw new Error('email_taken')
    }

    // ── 2. Email жок болсо — жаңы колдонуучу түз ──────────────────────────
    let u
    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          password: pass,
          username: email,
          avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`
        })
      })
      u = await res.json()
    } catch { throw new Error('network') }

    if (!u?.id) throw new Error('reg_failed')
    loginUser(u)
    toast(t('regOk'))
  }, [loginUser, toast, t])

  const addToCart  = useCallback(id => setCart(p => ({ ...p, [id]: (p[id]||0)+1 })), [])
  const removeItem = useCallback(id => setCart(p => { const n={...p}; delete n[id]; return n }), [])
  const changeQty  = useCallback((id, d) => setCart(p => {
    const q = (p[id]||0) + d
    if (q <= 0) { const n={...p}; delete n[id]; return n }
    return { ...p, [id]: q }
  }), [])
  const clearCart  = useCallback(() => { setCart({}); setPromo(null) }, [])
  const cartCount  = Object.values(cart).reduce((s, v) => s+v, 0)

  const toggleFav = useCallback(id => setFavs(p => {
    const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n
  }), [])

  const addOrder = useCallback(order => {
    setOrders(p => [order, ...p])
    setLoyalty(p => p + Math.floor(order.total * 0.01))
    setTimeout(() => setOrders(p => p.map((o,i) => i===0 ? {...o, status:'done'} : o)), 15000)
  }, [])

  const setWaNum = useCallback(v => { setWaNumS(v); ss.set('bwa', v) }, [])
  const saveCard = useCallback(c => { setSavedCard(c); ss.set('bcard', c) }, [])

  return (
    <Ctx.Provider value={{
      user, loginUser, logout, doLogin, doRegister,
      lang, toggleLang, t, zL,
      curr, toggleCurr, fmt, fmtN, sym,
      dark, toggleDark,
      cart, addToCart, removeItem, changeQty, clearCart, cartCount,
      zone, setZone, payM, setPayM, promo, setPromo,
      savedCard, saveCard, waNum, setWaNum,
      orders, addOrder, favs, toggleFav, loyalty,
      toasts, toast, catFilter, setCatFilter,
      PROMOS,
    }}>
      {children}
    </Ctx.Provider>
  )
}
