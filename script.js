
const $ = id => document.getElementById(id);

let lang = "uz";
let soundOn = true;
let currentTopic = 0;
let questions = [];
let questionIndex = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let timer = 20;
let timerInterval = null;
let answered = false;
let lastQuestion = null;

const topicNames = [
  ["🥗 Sog‘lom ovqatlanish", "🥗 Здоровое питание"],
  ["🏃 Jismoniy faollik", "🏃 Физическая активность"],
  ["🌙 Sog‘lom odatlar", "🌙 Здоровые привычки"],
  ["🩺 Mutaxassislar tavsiyasi", "🩺 Советы специалистов"]
];

// Har bir qatorda: [savol uz, savol ru, javob uz, javob ru]
const bank = [
[
["Sog‘lom ovqatlanishda qaysi mahsulotlar muhim?", "Какие продукты важны для здорового питания?", "Sabzavot va mevalar", "Овощи и фрукты"],
["Organizmga suv nima uchun kerak?", "Для чего организму нужна вода?", "Organizm faoliyati uchun", "Для работы организма"],
["Qaysi mahsulot don mahsulotiga kiradi?", "Какой продукт относится к зерновым?", "Guruch", "Рис"],
["Oqsilga boy mahsulotni toping.", "Выберите продукт, богатый белком.", "Tuxum", "Яйцо"],
["Sut mahsulotiga qaysi biri kiradi?", "Что относится к молочным продуктам?", "Qatiq", "Кефир"],
["Mevalar tarkibida ko‘pincha nima mavjud?", "Что часто содержится во фруктах?", "Vitaminlar", "Витамины"],
["Sabzavotlarni iste’mol qilishdan oldin nima qilish kerak?", "Что нужно сделать перед употреблением овощей?", "Yaxshilab yuvish", "Тщательно вымыть"],
["Nonning asosiy tarkibiy qismi nima?", "Какой основной ингредиент хлеба?", "Un", "Мука"],
["Qaysi mahsulot o‘simlikdan olinadi?", "Какой продукт получают из растений?", "O‘simlik yog‘i", "Растительное масло"],
["Turli xil mahsulotlarni iste’mol qilish nimaga yordam beradi?", "Чему помогает разнообразное питание?", "Turli oziq moddalarni olishga", "Получению разных питательных веществ"],
["Qaysi ichimlik kundalik chanqoqni qondirish uchun yaxshi tanlov?", "Какой напиток хорошо подходит для утоления жажды?", "Oddiy suv", "Обычная вода"],
["Asal qanday mahsulot hisoblanadi?", "К какому виду продуктов относится мёд?", "Asalarichilik mahsuloti", "Продукт пчеловодства"],
["Qaysi mahsulot baliq mahsulotiga kiradi?", "Какой продукт относится к рыбным?", "Losos", "Лосось"],
["Sabzining rangi odatda qanday?", "Какого цвета обычно морковь?", "To‘q sariq", "Оранжевого"],
["Olma qaysi mahsulot turiga kiradi?", "К какому виду продуктов относится яблоко?", "Meva", "Фрукт"],
["Qaysi mahsulot dukkakli hisoblanadi?", "Какой продукт относится к бобовым?", "Loviya", "Фасоль"],
["Tuzni juda ko‘p iste’mol qilish qanday ta’sir qilishi mumkin?", "Как может повлиять чрезмерное употребление соли?", "Salomatlikka salbiy ta’sir qilishi mumkin", "Может отрицательно повлиять на здоровье"],
["Mahsulot yorlig‘ini o‘qish nima uchun foydali?", "Зачем читать этикетку продукта?", "Tarkibini bilish uchun", "Чтобы узнать состав"],
["Qaysi mahsulotda kalsiy mavjud?", "В каком продукте содержится кальций?", "Sut", "Молоко"],
["Yong‘oqlar qaysi oziq moddaga boy?", "Чем богаты орехи?", "Foydali yog‘larga", "Полезными жирами"],
["Nonushta kunning qaysi qismida bo‘ladi?", "В какое время дня бывает завтрак?", "Ertalab", "Утром"],
["Qaysi biri sabzavot?", "Что из этого является овощем?", "Bodring", "Огурец"],
["Ovqatlanishdan oldin nima qilish foydali?", "Что полезно сделать перед едой?", "Qo‘lni yuvish", "Вымыть руки"],
["Qaysi mahsulot C vitaminiga boy?", "Какой продукт богат витамином C?", "Apelsin", "Апельсин"],
["Muvozanatli ovqatlanish nimani anglatadi?", "Что означает сбалансированное питание?", "Turli oziq moddalarni me’yorida olish", "Получение разных питательных веществ в подходящем количестве"]
],
[
["Jismoniy faollikka qaysi mashg‘ulot kiradi?", "Какое занятие относится к физической активности?", "Yugurish", "Бег"],
["Sport bilan shug‘ullanish nimaga yordam beradi?", "Чему помогает занятие спортом?", "Jismoniy salomatlikni qo‘llab-quvvatlashga", "Поддержанию физического здоровья"],
["Mashqdan oldin nima qilish foydali?", "Что полезно сделать перед тренировкой?", "Badanni qizdirish", "Разминку"],
["Qaysi mashg‘ulot yurak faoliyatini faollashtiradi?", "Какое занятие активизирует работу сердца?", "Tez yurish", "Быстрая ходьба"],
["Suzish qaysi faoliyat turiga kiradi?", "К какому виду активности относится плавание?", "Jismoniy mashq", "Физическое упражнение"],
["Uzoq vaqt o‘tirganda nima qilish foydali?", "Что полезно делать при долгом сидении?", "Tanaffus qilib harakatlanish", "Делать перерывы и двигаться"],
["Jamoaviy sport turini toping.", "Выберите командный вид спорта.", "Futbol", "Футбол"],
["Basketbolda to‘p qayerga tashlanadi?", "Куда забрасывают мяч в баскетболе?", "Savatga", "В корзину"],
["Velosiped haydash nimani rivojlantiradi?", "Что развивает езда на велосипеде?", "Chidamlilik va muvozanatni", "Выносливость и равновесие"],
["Mashq paytida tananing holatini qanday kuzatish kerak?", "Как следует следить за состоянием тела во время тренировки?", "O‘z holatini tinglash", "Прислушиваться к своему состоянию"],
["Jismoniy faollik uchun qaysi joy mos?", "Какое место подходит для физической активности?", "Sport maydonchasi", "Спортивная площадка"],
["Cho‘zilish mashqlari nima uchun bajariladi?", "Для чего выполняют упражнения на растяжку?", "Harakatchanlikni yaxshilash uchun", "Для улучшения подвижности"],
["Qaysi biri qishki sport turi?", "Какой вид спорта является зимним?", "Chang‘i sporti", "Лыжный спорт"],
["Futbolda o‘yinchilar nimadan foydalanadi?", "Чем пользуются игроки в футболе?", "To‘pdan", "Мячом"],
["Muntazam yurish qanday foyda beradi?", "Какую пользу приносит регулярная ходьба?", "Faollikni oshiradi", "Повышает активность"],
["Mashq vaqtida bosh aylansa nima qilish kerak?", "Что делать, если во время тренировки закружилась голова?", "Mashqni to‘xtatib, yordam so‘rash", "Остановиться и обратиться за помощью"],
["Jismoniy mashqdan keyin nima qilish kerak?", "Что полезно сделать после физической нагрузки?", "Tinchlanib, dam olish", "Успокоиться и отдохнуть"],
["Qaysi sport turi suvda bajariladi?", "Какой вид спорта выполняется в воде?", "Suzish", "Плавание"],
["Badantarbiya qachon bajarilishi mumkin?", "Когда можно делать зарядку?", "Kunning qulay vaqtida", "В удобное время дня"],
["Sport poyabzali qanday bo‘lishi kerak?", "Какой должна быть спортивная обувь?", "Qulay va mos o‘lchamda", "Удобной и подходящего размера"],
["Harakatli o‘yinlar bolalarga nima beradi?", "Что дают подвижные игры детям?", "Faollik va jamoada ishlash tajribasi", "Активность и опыт командной работы"],
["Qaysi biri muvozanat mashqiga misol?", "Что является примером упражнения на равновесие?", "Bir oyoqda turish", "Стояние на одной ноге"],
["Sport bilan shug‘ullanishda qaysi qoida muhim?", "Какое правило важно при занятиях спортом?", "Xavfsizlik qoidalariga rioya qilish", "Соблюдать правила безопасности"],
["Jismoniy faollik kayfiyatga qanday ta’sir qilishi mumkin?", "Как физическая активность может повлиять на настроение?", "Kayfiyatni yaxshilashi mumkin", "Может улучшить настроение"],
["Mashqlarni qanday boshlash ma’qul?", "Как лучше начинать упражнения?", "Yengil mashqlardan", "С лёгких упражнений"]
],
[
["Uyqu nima uchun muhim?", "Почему важен сон?", "Dam olish va tiklanish uchun", "Для отдыха и восстановления"],
["Qo‘lni qachon yuvish kerak?", "Когда нужно мыть руки?", "Ovqatdan oldin va hojatxonadan keyin", "Перед едой и после туалета"],
["Tishlarni kuniga necha marta tozalash tavsiya etiladi?", "Сколько раз в день рекомендуется чистить зубы?", "Ikki marta", "Два раза"],
["Xonani shamollatish nima uchun kerak?", "Зачем проветривать комнату?", "Havoni yangilash uchun", "Чтобы обновить воздух"],
["Shaxsiy gigiyena nimani anglatadi?", "Что означает личная гигиена?", "Tanani toza saqlash odatlari", "Привычки поддержания чистоты тела"],
["Uyqudan oldin qaysi odat foydali?", "Какая привычка полезна перед сном?", "Tinchlanib, ekran vaqtini kamaytirish", "Успокоиться и сократить время перед экраном"],
["Tish cho‘tkasini nima qilish kerak?", "Что нужно делать с зубной щёткой?", "Muntazam almashtirish", "Регулярно менять"],
["Yo‘tal yoki aksirishda nima bilan og‘izni yopish kerak?", "Чем прикрывать рот при кашле или чихании?", "Tirsak bukilmasi yoki salfetka bilan", "Сгибом локтя или салфеткой"],
["Kiyimlarni qanday saqlash foydali?", "Как полезно хранить одежду?", "Toza va quruq holda", "В чистом и сухом виде"],
["Kun tartibi nima uchun kerak?", "Для чего нужен распорядок дня?", "Vaqtni tartibli tashkil qilish uchun", "Для правильной организации времени"],
["Dam olish vaqtida nima qilish mumkin?", "Что можно делать во время отдыха?", "Sayr qilish yoki sevimli mashg‘ulot bilan shug‘ullanish", "Гулять или заниматься любимым делом"],
["Ko‘zlarni ekran qarshisida uzoq ishlatganda nima qilish kerak?", "Что делать при долгой работе перед экраном?", "Tanaffus qilib ko‘zlarni dam oldirish", "Делать перерывы и давать глазам отдых"],
["Tirnoqlarni qanday saqlash kerak?", "Как следует ухаживать за ногтями?", "Toza va tartibli", "Чистыми и аккуратными"],
["Toza havo uchun nima qilish foydali?", "Что полезно делать ради свежего воздуха?", "Xonani shamollatish", "Проветривать комнату"],
["Suv ichish odatini qanday shakllantirish mumkin?", "Как сформировать привычку пить воду?", "Kun davomida suv ichishni eslab turish", "Вспоминать о воде в течение дня"],
["Shaxsiy sochiqdan foydalanish nima uchun muhim?", "Почему важно пользоваться личным полотенцем?", "Gigiyenani saqlash uchun", "Для соблюдения гигиены"],
["Maktab sumkasini qanday tutish kerak?", "Как следует носить школьный рюкзак?", "Ikki yelkaga teng taqish", "Носить на двух плечах"],
["Kun davomida tanaffus qilish nima uchun kerak?", "Зачем делать перерывы в течение дня?", "Charchoqni kamaytirish uchun", "Чтобы уменьшить усталость"],
["Uyqu uchun qanday muhit qulay?", "Какая обстановка подходит для сна?", "Tinch, qorong‘iroq va qulay xona", "Тихая, затемнённая и комфортная комната"],
["Gigiyena vositalariga qaysi biri kiradi?", "Что относится к средствам гигиены?", "Tish pastasi", "Зубная паста"],
["Ertalabki tartibni nimadan boshlash mumkin?", "С чего можно начать утренний распорядок?", "Yuz-qo‘lni yuvish", "Умывание"],
["Dam olish va o‘qish vaqtini qanday tashkil qilish yaxshi?", "Как лучше организовать время отдыха и учёбы?", "Reja asosida", "По плану"],
["Qo‘l yuvishda nima ishlatiladi?", "Что используют для мытья рук?", "Sovun va suv", "Мыло и вода"],
["Sog‘lom odatlarni shakllantirishda nima muhim?", "Что важно при формировании здоровых привычек?", "Muntazamlik", "Регулярность"],
["Uyqu yetarli bo‘lmasa, nima yuz berishi mumkin?", "Что может произойти при недостатке сна?", "Diqqat pasayishi mumkin", "Может снизиться внимание"]
],
[
["Salomatlik bo‘yicha savol tug‘ilsa kimga murojaat qilish kerak?", "К кому обратиться с вопросом о здоровье?", "Shifokorga", "К врачу"],
["Dietolog kim?", "Кто такой диетолог?", "Ovqatlanish bo‘yicha mutaxassis", "Специалист по питанию"],
["Tish salomatligi bilan qaysi mutaxassis shug‘ullanadi?", "Какой специалист занимается здоровьем зубов?", "Stomatolog", "Стоматолог"],
["Dori vositasini kim tavsiya qilishi kerak?", "Кто должен рекомендовать лекарство?", "Tibbiyot mutaxassisi", "Медицинский специалист"],
["Profilaktika nima?", "Что такое профилактика?", "Kasalliklarning oldini olish choralari", "Меры по предупреждению заболеваний"],
["Tibbiy ko‘rik nima uchun o‘tkaziladi?", "Для чего проводят медицинский осмотр?", "Salomatlik holatini baholash uchun", "Для оценки состояния здоровья"],
["Emlashning asosiy maqsadi nima?", "Какова основная цель вакцинации?", "Ayrim yuqumli kasalliklardan himoyalanish", "Защита от некоторых инфекционных заболеваний"],
["Allergiya belgilari paydo bo‘lsa nima qilish kerak?", "Что делать при появлении признаков аллергии?", "Shifokor bilan maslahatlashish", "Проконсультироваться с врачом"],
["Birinchi yordam nima?", "Что такое первая помощь?", "Voqea joyida ko‘rsatiladigan dastlabki yordam", "Первая помощь на месте происшествия"],
["Shoshilinch holatda nima qilish kerak?", "Что делать в экстренной ситуации?", "Tez yordam xizmatiga qo‘ng‘iroq qilish", "Вызвать скорую помощь"],
["Ruhiy salomatlik haqida kim bilan gaplashish mumkin?", "С кем можно поговорить о психологическом здоровье?", "Ishonchli katta yoki mutaxassis bilan", "С доверенным взрослым или специалистом"],
["Qon bosimini qaysi asbob o‘lchaydi?", "Какой прибор измеряет артериальное давление?", "Tonometr", "Тонометр"],
["Tana haroratini nima bilan o‘lchash mumkin?", "Чем можно измерить температуру тела?", "Termometr", "Термометр"],
["Shifokor bemorni nima orqali tekshiradi?", "С помощью чего врач обследует пациента?", "Ko‘rik va kerakli tekshiruvlar orqali", "Осмотра и необходимых обследований"],
["Tibbiy maslahatni kimdan olish ma’qul?", "У кого лучше получать медицинскую консультацию?", "Malakali tibbiyot xodimidan", "У квалифицированного медицинского работника"],
["Antibiotiklar qaysi kasalliklarga qarshi ishlatiladi?", "Против каких заболеваний применяют антибиотики?", "Ayrim bakterial infeksiyalarga", "Против некоторых бактериальных инфекций"],
["Dori yo‘riqnomasini nima uchun o‘qish kerak?", "Зачем читать инструкцию к лекарству?", "Undagi muhim ma’lumotlarni bilish uchun", "Чтобы узнать важную информацию"],
["Kasallik alomatlari uzoq davom etsa nima qilish kerak?", "Что делать, если симптомы долго не проходят?", "Shifokorga murojaat qilish", "Обратиться к врачу"],
["Sog‘lom turmush tarzi nimalarni birlashtiradi?", "Что объединяет здоровый образ жизни?", "Ovqatlanish, harakat, uyqu va gigiyenani", "Питание, движение, сон и гигиену"],
["Mutaxassis tavsiyasi nima uchun muhim?", "Почему важны рекомендации специалиста?", "Ishonchli ma’lumot olish uchun", "Чтобы получить достоверную информацию"],
["Qaysi mutaxassis jismoniy mashqlar bo‘yicha yordam berishi mumkin?", "Какой специалист может помочь с физическими упражнениями?", "Jismoniy tarbiya murabbiyi", "Тренер по физической подготовке"],
["Yuqumli kasalliklarning tarqalishini kamaytirishga nima yordam beradi?", "Что помогает снизить распространение инфекционных заболеваний?", "Gigiyena qoidalariga rioya qilish", "Соблюдение правил гигиены"],
["Sog‘liq haqidagi ma’lumotni qayerdan tekshirish kerak?", "Где следует проверять информацию о здоровье?", "Ishonchli tibbiy manbalardan", "В надёжных медицинских источниках"],
["Tibbiy ko‘rsatmalarga qanday munosabatda bo‘lish kerak?", "Как следует относиться к медицинским рекомендациям?", "Ularni diqqat bilan bajarish", "Внимательно им следовать"],
["Shifokorga borishdan oldin savollarni yozib olish nima uchun foydali?", "Почему полезно записать вопросы перед визитом к врачу?", "Muhim savollarni unutmaslik uchun", "Чтобы не забыть важные вопросы"]
]
];

// Savollarni dastur uchun tayyorlash
const allTopics = bank.map((group, topicIndex) => {
  return group.map((item, i) => ({
    id: topicIndex * 25 + i,
    topic: topicIndex,
    uz: item[0],
    ru: item[1],
    answer: [item[2], item[3]],
    // Bir mavzudagi boshqa javoblar chalg‘ituvchi variant sifatida ishlatiladi
    distractors: [
      group[(i + 5) % 25],
      group[(i + 11) % 25],
      group[(i + 17) % 25]
    ].map(x => [x[2], x[3]])
  }));
});

function playSound(type) {
  if (!soundOn) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioContextClass();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    const settings = {
      correct: [660, 880],
      wrong: [220, 160],
      click: [440, 520],
      finish: [523, 659, 784]
    };

    const notes = settings[type] || settings.click;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(notes[0], ctx.currentTime);

    if (notes.length > 1) {
      oscillator.frequency.setValueAtTime(notes[1], ctx.currentTime + 0.12);
    }

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.3);
    oscillator.onended = () => ctx.close();
  } catch (e) {}
}

function text(uz, ru) {
  return lang === "uz" ? uz : ru;
}

function setLanguage() {
  $("langBtn").textContent = lang === "uz" ? "🇷🇺 Русский" : "🇺🇿 O‘zbekcha";

  const translations = {
    subtitle: ["Bilimingizni sinab ko‘ring!", "Проверьте свои знания!"],
    heroTag: ["BILIM • SALOMATLIK • HAYOT", "ЗНАНИЯ • ЗДОРОВЬЕ • ЖИЗНЬ"],
    welcomeTitle: ["Sog‘lom hayot sari bir qadam!", "Шаг к здоровому образу жизни!"],
    welcomeText: ["Mavzuni tanlang va bilimingizni sinab ko‘ring.", "Выберите тему и проверьте свои знания."],
    chooseTitle: ["Mavzuni tanlang", "Выберите тему"],
    totalQuestions: ["100 ta savol", "100 вопросов"],
    statQuestions: ["Savol", "Вопросов"],
    statTopics: ["Mavzu", "Темы"],
    statLanguages: ["Til", "Языка"],
    backText: ["Mavzular", "Темы"],
    questionLabel: ["SAVOL", "ВОПРОС"],
    scoreLabel: ["BALL", "БАЛЛЫ"],
    timeLabel: ["VAQT", "ВРЕМЯ"],
    questionCategory: ["BILIMLAR SINOVI", "ПРОВЕРКА ЗНАНИЙ"],
    quizTip: ["To‘g‘ri javob uchun 10 ball!", "За правильный ответ — 10 баллов!"],
    resultKicker: ["TEST YAKUNLANDI", "ТЕСТ ЗАВЕРШЁН"],
    resultTitle: ["Ajoyib natija!", "Отличный результат!"],
    resultDescription: ["Siz testni yakunladingiz.", "Вы завершили тест."],
    correctLabel: ["To‘g‘ri javob", "Правильные ответы"],
    wrongLabel: ["Xato javob", "Ошибочные ответы"],
    recordLabel: ["Rekord", "Рекорд"],
    retryText: ["Qayta o‘ynash", "Играть снова"],
    homeText: ["Bosh sahifa", "Главная"],
    footerText: ["Sog‘lom hayot — baxtli kelajak!", "Здоровая жизнь — счастливое будущее!"]
  };

  Object.entries(translations).forEach(([id, values]) => {
    $(id).textContent = values[lang === "uz" ? 0 : 1];
  });

  document.querySelectorAll(".topic-name, .topic-desc").forEach(el => {
    el.textContent = el.dataset[lang];
  });

  if (!$("quizScreen").classList.contains("hidden") && lastQuestion) {
    renderQuestion(false);
  }

  if (!$("resultScreen").classList.contains("hidden")) {
    showResult(false);
  }
}

function showScreen(id) {
  ["homeScreen", "quizScreen", "resultScreen"].forEach(screen => {
    $(screen).classList.toggle("hidden", screen !== id);
  });
}

function startGame(topic) {
  clearInterval(timerInterval);
  currentTopic = topic;
  questions = [...allTopics[topic]].sort(() => Math.random() - 0.5);
  questionIndex = 0;
  score = 0;
  correct = 0;
  wrong = 0;
  lastQuestion = null;

  $("topicBadge").textContent = topicNames[topic][lang === "uz" ? 0 : 1];
  $("score").textContent = "0";
  showScreen("quizScreen");
  renderQuestion();
}

function renderQuestion(resetTimer = true) {
  if (questionIndex >= questions.length) {
    finishGame();
    return;
  }

  answered = false;
  const q = questions[questionIndex];
  lastQuestion = q;

  $("questionCount").textContent = `${questionIndex + 1}/25`;
  $("score").textContent = score;
  $("questionText").textContent = q[lang];
  $("progressBar").style.width = `${(questionIndex / 25) * 100}%`;
  $("topicBadge").textContent = topicNames[currentTopic][lang === "uz" ? 0 : 1];

  $("feedback").classList.add("hidden");
  $("nextBtn").classList.add("hidden");
  $("answers").innerHTML = "";

  const options = [
    { value: q.answer, isCorrect: true },
    ...q.distractors.map(value => ({ value, isCorrect: false }))
  ].sort(() => Math.random() - 0.5);

  options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.innerHTML = `<span class="answer-letter">${"ABCD"[index]}</span><span></span>`;
    button.querySelector("span:last-child").textContent = option.value[lang === "uz" ? 0 : 1];
    button.addEventListener("click", () => chooseAnswer(option.isCorrect, button));
    $("answers").appendChild(button);
  });

  if (resetTimer) {
    timer = 20;
    $("timer").textContent = timer;
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (answered) return;
      timer--;
      $("timer").textContent = timer;
      if (timer <= 0) {
        chooseAnswer(false, null, true);
      }
    }, 1000);
  }
}

function chooseAnswer(isCorrect, selectedButton, timeout = false) {
  if (answered) return;
  answered = true;
  clearInterval(timerInterval);

  const buttons = [...$("answers").querySelectorAll(".answer-btn")];
  buttons.forEach(btn => btn.disabled = true);

  const q = lastQuestion;

  if (isCorrect) {
    correct++;
    score += 10;
    $("score").textContent = score;
    if (selectedButton) selectedButton.classList.add("correct");
    $("feedback").textContent = text(
      "✓ To‘g‘ri! Barakalla, siz 10 ball oldingiz.",
      "✓ Правильно! Отлично, вы получили 10 баллов."
    );
    playSound("correct");
  } else {
    wrong++;
    if (selectedButton) selectedButton.classList.add("wrong");

    buttons.forEach(btn => {
      const answerText = btn.querySelector("span:last-child").textContent;
      if (answerText === q.answer[lang === "uz" ? 0 : 1]) {
        btn.classList.add("correct");
      }
    });

    $("feedback").textContent = timeout
      ? text("⏰ Vaqt tugadi! To‘g‘ri javob: ", "⏰ Время вышло! Правильный ответ: ") + q.answer[lang === "uz" ? 0 : 1]
      : text("✗ Bu javob noto‘g‘ri. To‘g‘ri javob: ", "✗ Неверный ответ. Правильный ответ: ") + q.answer[lang === "uz" ? 0 : 1];

    playSound("wrong");
  }

  $("feedback").classList.remove("hidden");
  $("nextBtn").textContent = questionIndex === 24
    ? text("Natijani ko‘rish →", "Посмотреть результат →")
    : text("Keyingi savol →", "Следующий вопрос →");
  $("nextBtn").classList.remove("hidden");
}

function nextQuestion() {
  if (!answered) return;
  questionIndex++;
  if (questionIndex >= 25) {
    finishGame();
  } else {
    renderQuestion();
  }
}

function finishGame() {
  clearInterval(timerInterval);
  $("progressBar").style.width = "100%";
  showResult(true);
  showScreen("resultScreen");
  playSound("finish");
}

function showResult(updateRecord = true) {
  const key = `healthyLifeRecord_${currentTopic}`;
  let record = Number(localStorage.getItem(key) || 0);

  if (updateRecord && score > record) {
    record = score;
    localStorage.setItem(key, String(record));
  }

  $("finalScore").textContent = score;
  $("outOf").textContent = "/ 250 " + text("ball", "баллов");
  $("correctCount").textContent = correct;
  $("wrongCount").textContent = wrong;
  $("bestScore").textContent = record;

  const percent = Math.round((correct / 25) * 100);
  $("resultIcon").textContent = percent >= 80 ? "🏆" : percent >= 50 ? "🌟" : "💪";

  $("resultTitle").textContent = percent >= 80
    ? text("Ajoyib natija!", "Отличный результат!")
    : percent >= 50
      ? text("Yaxshi natija!", "Хороший результат!")
      : text("Yana urinib ko‘ring!", "Попробуйте ещё раз!");

  $("resultDescription").textContent = text(
    `Siz ${percent}% natija ko‘rsatdingiz!`,
    `Ваш результат — ${percent}%!`
  );
}

// Hodisalar
$("langBtn").addEventListener("click", () => {
  lang = lang === "uz" ? "ru" : "uz";
  setLanguage();
  playSound("click");
});

$("soundBtn").addEventListener("click", () => {
  soundOn = !soundOn;
  $("soundBtn").textContent = soundOn ? "🔊" : "🔇";
  playSound("click");
});

document.querySelectorAll(".topic-card").forEach(card => {
  card.addEventListener("click", () => {
    playSound("click");
    startGame(Number(card.dataset.topic));
  });
});

$("backBtn").addEventListener("click", () => {
  clearInterval(timerInterval);
  showScreen("homeScreen");
});

$("nextBtn").addEventListener("click", nextQuestion);

$("retryBtn").addEventListener("click", () => {
  startGame(currentTopic);
});

$("homeBtn").addEventListener("click", () => {
  showScreen("homeScreen");
});

setLanguage();
