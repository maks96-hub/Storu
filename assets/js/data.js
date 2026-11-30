/* STORU — данные каталога (демо). */
window.STORU_CATEGORIES = [
  { id: 'all', name: 'Все' },
  { id: 'sofas', name: 'Диваны' },
  { id: 'chairs', name: 'Кресла и стулья' },
  { id: 'tables', name: 'Столы' },
  { id: 'beds', name: 'Спальня' },
  { id: 'storage', name: 'Хранение' },
  { id: 'light', name: 'Свет' },
  { id: 'decor', name: 'Декор' }
];

/* colors: [название, hex]; art: имя функции из art.js; bg: фон карточки */
window.STORU_PRODUCTS = [
  { id: 'nord', name: 'Норд', type: 'Диван трёхместный', cat: 'sofas', art: 'sofa', price: 124900, old: 146900, badge: 'Хит', bg: '#E4E0D3',
    colors: [['Шалфей', '#7B8A6E'], ['Песок', '#CBB89A'], ['Графит', '#4A4D4A'], ['Терракота', '#B4532A']],
    size: '228 × 96 × 82 см', material: 'Рогожка, массив берёзы', lead: '14 дней', rating: 4.9 },
  { id: 'fjord', name: 'Фьорд', type: 'Угловой диван', cat: 'sofas', art: 'corner', price: 189500, badge: 'Новинка', bg: '#E7E2DA',
    colors: [['Молоко', '#E2D8C6'], ['Туман', '#9AA3A1'], ['Мох', '#5F6B4E']],
    size: '296 × 172 × 80 см', material: 'Букле, металлические опоры', lead: '21 день', rating: 4.8 },
  { id: 'vesta', name: 'Веста', type: 'Диван двухместный', cat: 'sofas', art: 'sofa', price: 89900, bg: '#EDE3D6',
    colors: [['Карамель', '#B98A5E'], ['Шалфей', '#7B8A6E'], ['Молоко', '#E2D8C6']],
    size: '176 × 92 × 80 см', material: 'Велюр, массив бука', lead: '14 дней', rating: 4.7 },
  { id: 'luna', name: 'Луна', type: 'Кресло-лаунж', cat: 'chairs', art: 'lounge', price: 54900, old: 61900, badge: '−11%', bg: '#E9E1D2',
    colors: [['Молоко', '#E2D8C6'], ['Олива', '#6E7559'], ['Ржавчина', '#A4552F']],
    size: '86 × 84 × 78 см', material: 'Букле, массив дуба', lead: '10 дней', rating: 4.9 },
  { id: 'oslo', name: 'Осло', type: 'Кресло', cat: 'chairs', art: 'armchair', price: 42500, bg: '#E2E3DC',
    colors: [['Графит', '#4A4D4A'], ['Горчица', '#C29A43'], ['Шалфей', '#7B8A6E']],
    size: '78 × 82 × 88 см', material: 'Рогожка, массив дуба', lead: '10 дней', rating: 4.8 },
  { id: 'tora', name: 'Тора', type: 'Стул обеденный', cat: 'chairs', art: 'chair', price: 14900, bg: '#EFE6D8',
    colors: [['Терракота', '#B4532A'], ['Молоко', '#E2D8C6'], ['Чернила', '#2F3A33']],
    size: '48 × 54 × 82 см', material: 'Велюр, массив ясеня', lead: '7 дней', rating: 4.7 },
  { id: 'kai', name: 'Кай', type: 'Барный стул', cat: 'chairs', art: 'stool', price: 11900, bg: '#E6E4DD',
    colors: [['Орех', '#8A5B3A'], ['Чернила', '#2F3A33'], ['Песок', '#CBB89A']],
    size: '40 × 40 × 76 см', material: 'Экокожа, сталь', lead: '7 дней', rating: 4.6 },
  { id: 'aura', name: 'Аура', type: 'Стол обеденный', cat: 'tables', art: 'table', price: 76900, badge: 'Хит', bg: '#EAE2D6',
    colors: [['Дуб натуральный', '#B4865A'], ['Орех', '#7A5233'], ['Беленый дуб', '#D8C3A2']],
    size: '200 × 95 × 75 см', material: 'Массив дуба, масло-воск', lead: '21 день', rating: 5.0 },
  { id: 'orbita', name: 'Орбита', type: 'Журнальный столик', cat: 'tables', art: 'coffee', price: 32900, bg: '#E4DFD4',
    colors: [['Дуб', '#A47148'], ['Травертин', '#D9CBB2'], ['Чёрный мрамор', '#3A3A38']],
    size: 'Ø 90 × 38 см', material: 'Шпон дуба, сталь', lead: '10 дней', rating: 4.8 },
  { id: 'studio', name: 'Студио', type: 'Рабочий стол', cat: 'tables', art: 'desk', price: 38500, badge: 'Новинка', bg: '#E5E6E0',
    colors: [['Дуб', '#B4865A'], ['Беленый дуб', '#D8C3A2'], ['Графит', '#4A4D4A']],
    size: '140 × 70 × 75 см', material: 'Шпон дуба, сталь', lead: '10 дней', rating: 4.7 },
  { id: 'dream', name: 'Дрим', type: 'Кровать с мягким изголовьем', cat: 'beds', art: 'bed', price: 98900, old: 112000, badge: '−12%', bg: '#E9E3DA',
    colors: [['Туман', '#9AA3A1'], ['Песок', '#CBB89A'], ['Шалфей', '#7B8A6E'], ['Пыльная роза', '#B98C82']],
    size: '160 × 200 см', material: 'Велюр, ортопедическое основание', lead: '14 дней', rating: 4.9 },
  { id: 'soma', name: 'Сома', type: 'Пуф', cat: 'beds', art: 'pouf', price: 12900, bg: '#EDE5D9',
    colors: [['Молоко', '#E2D8C6'], ['Горчица', '#C29A43'], ['Терракота', '#B4532A']],
    size: 'Ø 50 × 44 см', material: 'Букле', lead: '7 дней', rating: 4.8 },
  { id: 'linea', name: 'Линея', type: 'Комод', cat: 'storage', art: 'sideboard', price: 64900, bg: '#E8E0D2',
    colors: [['Дуб', '#B4865A'], ['Орех', '#7A5233'], ['Молоко', '#E2D8C6']],
    size: '180 × 45 × 78 см', material: 'Шпон дуба, рейка', lead: '14 дней', rating: 4.9 },
  { id: 'arch', name: 'Арка', type: 'Стеллаж', cat: 'storage', art: 'shelf', price: 27900, bg: '#E6E3DA',
    colors: [['Дуб', '#B4865A'], ['Графит', '#4A4D4A'], ['Беленый дуб', '#D8C3A2']],
    size: '90 × 35 × 200 см', material: 'Массив сосны', lead: '7 дней', rating: 4.6 },
  { id: 'lumen', name: 'Лумен', type: 'Торшер', cat: 'light', art: 'lamp', price: 18900, badge: 'Хит', bg: '#E8E2D5',
    colors: [['Лён', '#E9DFC9'], ['Терракота', '#B4532A'], ['Олива', '#6E7559']],
    size: 'Ø 45 × 165 см', material: 'Лён, сталь', lead: '5 дней', rating: 4.9 },
  { id: 'dome', name: 'Купол', type: 'Подвесной светильник', cat: 'light', art: 'pendant', price: 15400, bg: '#E3E1D9',
    colors: [['Чернила', '#2F3A33'], ['Латунь', '#C9A86A'], ['Молоко', '#E2D8C6']],
    size: 'Ø 50 × 26 см', material: 'Металл, порошковая окраска', lead: '5 дней', rating: 4.7 },
  { id: 'halo', name: 'Гало', type: 'Зеркало напольное', cat: 'decor', art: 'mirror', price: 21900, bg: '#E9E4DA',
    colors: [['Латунь', '#C9A86A'], ['Чернила', '#2F3A33'], ['Дуб', '#A47148']],
    size: '60 × 170 см', material: 'Зеркало, металл', lead: '7 дней', rating: 4.8 },
  { id: 'monstera', name: 'Терра', type: 'Кашпо с растением', cat: 'decor', art: 'plant', price: 6900, bg: '#E4E3D8',
    colors: [['Глина', '#E3D6C1'], ['Терракота', '#C4704A'], ['Графит', '#4A4D4A']],
    size: 'Ø 30 × 90 см', material: 'Керамика', lead: '3 дня', rating: 4.7 }
];

window.STORU_SHOWROOMS = {
  'Москва': [
    ['STORU Флагман', 'Ленинградский пр-т, 36', 'Ежедневно 10:00–22:00', '2 400 м²'],
    ['STORU Хамовники', 'ул. Льва Толстого, 18', 'Ежедневно 10:00–21:00', '900 м²'],
    ['STORU Outlet', 'Калужское ш., 21 км', 'Ежедневно 10:00–22:00', '1 600 м²']
  ],
  'Санкт-Петербург': [
    ['STORU Петроградская', 'Большой пр. П.С., 68', 'Ежедневно 10:00–22:00', '1 200 м²'],
    ['STORU Мега Дыбенко', 'Мурманское ш., 12 км', 'Ежедневно 10:00–22:00', '1 800 м²']
  ],
  'Казань': [['STORU Казань', 'ул. Петербургская, 1', 'Ежедневно 10:00–21:00', '800 м²']],
  'Екатеринбург': [['STORU Екатеринбург', 'ул. Малышева, 5', 'Ежедневно 10:00–21:00', '950 м²']],
  'Новосибирск': [['STORU Новосибирск', 'Красный пр-т, 101', 'Ежедневно 10:00–21:00', '700 м²']]
};
