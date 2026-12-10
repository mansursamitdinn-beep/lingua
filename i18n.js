const STR = {};
// English | Kazakh | Russian. All interface keys are shared by every screen.
const TRANSLATIONS = `
dashboard|Dashboard|Басты бет|Главная
courses|Languages|Тілдер|Языки
library|Library|Кітапхана|Библиотека
certs|Certificates|Сертификаттар|Сертификаты
achievements|Achievements|Жетістіктер|Достижения
profile|Profile|Профиль|Профиль
settings|Settings|Баптаулар|Настройки
learning|LEARNING SPACE|ОҚУ КЕҢІСТІГІ|ПРОСТРАНСТВО ОБУЧЕНИЯ
account|ACCOUNT|АККАУНТ|АККАУНТ
daily|Daily goal|Күндік мақсат|Цель на день
minutes|minutes|минут|минут
continue|Continue learning|Оқуды жалғастыру|Продолжить обучение
welcome|Welcome back|Қош келдіңіз|С возвращением
heroTitle|Every word opens a new world.|Әр сөз жаңа әлем ашады.|Каждое слово открывает новый мир.
heroDesc|Build confidence one lesson at a time. Five languages, a library of original readings, and a path from first words to advanced expression.|Әр сабақпен сенімділік жинаңыз. Бес тіл, түпнұсқа мәтіндер және алғашқы сөздерден еркін сөйлеуге дейінгі жол.|Обретайте уверенность с каждым уроком. Пять языков, авторские тексты и путь от первых слов к свободному выражению.
xp|XP points|XP ұпайы|Очки XP
streak|Day streak|Күндік серия|Дней подряд
stars|Stars earned|Жұлдыздар|Звёзды
finished|Lessons completed|Аяқталған сабақтар|Пройденные уроки
yourLanguages|Choose your language|Тілді таңдаңыз|Выберите язык
allLanguages|All languages|Барлық тілдер|Все языки
lessons|lessons|сабақ|уроков
lesson|Lesson|Сабақ|Урок
level|Level|Деңгей|Уровень
rating|Core rating|Негізгі рейтинг|Основной рейтинг
progress|Course progress|Курс барысы|Прогресс курса
advanced|Advanced progress|Жоғары деңгей|Продвинутый прогресс
weekly|Weekly activity|Апталық белсенділік|Активность за неделю
recent|Recent lessons|Соңғы сабақтар|Недавние уроки
emptyRecent|Your learning history will appear here.|Оқу тарихы осы жерде көрсетіледі.|Здесь появится история обучения.
start|Start learning|Оқуды бастау|Начать обучение
openCourse|Open course|Курсты ашу|Открыть курс
courseDesc|A structured practice path from A to C2.|A-дан C2-ге дейінгі жүйелі жаттығулар.|Последовательная практика от A до C2.
levels|Your learning path|Оқу жолыңыз|Ваш путь обучения
locked|Locked|Құлыптаулы|Закрыто
completed|Completed|Аяқталған|Завершено
available|Available|Қолжетімді|Доступно
back|Back|Артқа|Назад
practice|Practice|Жаттығу|Практика
learn|Learn first|Алдымен үйреніңіз|Сначала изучите
learnHint|Read the model sentence, compare its meaning, listen and repeat it aloud. Then test yourself without looking.|Үлгі сөйлемді оқып, мағынасын салыстырып, тыңдап, дауыстап қайталаңыз. Содан кейін өзіңізді тексеріңіз.|Прочитайте образец, сравните значение, прослушайте и повторите вслух. Затем проверьте себя без подсказки.
studyTip|Study tip|Оқу кеңесі|Совет по обучению
meaning|Meaning|Мағынасы|Значение
listen|Listen|Тыңдау|Прослушать
slow|Slow audio|Баяу дыбыс|Медленное аудио
speak|Practise speaking|Сөйлеуге жаттығу|Практика речи
voiceMissing|This language voice is unavailable. Use the written alternative.|Бұл тілдің дауысы қолжетімсіз. Жазбаша нұсқаны пайдаланыңыз.|Голос для этого языка недоступен. Используйте письменный вариант.
speechMissing|Speech recognition is unavailable. Read the sentence aloud and use the written exercise.|Сөйлеуді тану қолжетімсіз. Сөйлемді дауыстап оқып, жазбаша жаттығуды орындаңыз.|Распознавание речи недоступно. Прочитайте фразу вслух и выполните письменное задание.
speechResult|Recognised speech|Танылған сөйлеу|Распознанная речь
speechPractice|Speech recognition is practice only, not an official pronunciation score.|Сөйлеуді тану тек жаттығуға арналған, ресми баға емес.|Распознавание речи — только практика, не официальная оценка произношения.
begin|Begin exercises|Жаттығуларды бастау|Начать упражнения
chooseMeaning|Choose the correct meaning|Дұрыс мағынаны таңдаңыз|Выберите правильное значение
chooseTarget|Choose the correct translation|Дұрыс аударманы таңдаңыз|Выберите правильный перевод
orderWords|Build the sentence|Сөйлем құрастырыңыз|Соберите предложение
orderHint|Tap or drag the pieces into the correct order.|Бөліктерді дұрыс ретпен басыңыз немесе сүйреңіз.|Нажмите или перетащите части в правильном порядке.
fillBlank|Complete the sentence|Сөйлемді толықтырыңыз|Заполните пропуск
writeTarget|Write the sentence in the learning language|Үйреніп жатқан тілде сөйлем жазыңыз|Напишите предложение на изучаемом языке
writeHint|Use the model wording. Punctuation and capitalisation are not scored.|Үлгідегі сөздерді қолданыңыз. Тыныс белгілері мен бас әріп бағаланбайды.|Используйте формулировку образца. Пунктуация и регистр не оцениваются.
listenQuestion|Listen and select what you hear|Тыңдап, естігеніңізді таңдаңыз|Прослушайте и выберите услышанное
showText|Show written alternative|Жазбаша нұсқаны көрсету|Показать письменный вариант
colorQuestion|Match the colour name to its colour card|Түс атауын тиісті түспен сәйкестендіріңіз|Сопоставьте название цвета с карточкой
trueFalse|Does the translation match?|Аударма сәйкес келе ме?|Совпадает ли перевод?
true|True|Дұрыс|Верно
false|False|Қате|Неверно
check|Check answer|Жауапты тексеру|Проверить ответ
next|Next|Келесі|Далее
correct|Correct!|Дұрыс!|Верно!
incorrect|Not quite.|Әлі дұрыс емес.|Не совсем.
correctAnswer|Correct answer|Дұрыс жауап|Правильный ответ
explanation|Explanation|Түсіндірме|Объяснение
answer|Your answer|Жауабыңыз|Ваш ответ
question|Question|Сұрақ|Вопрос
result|Lesson result|Сабақ нәтижесі|Результат урока
accuracy|Accuracy|Дәлдік|Точность
right|Correct|Дұрыс|Верно
wrong|Incorrect|Қате|Ошибки
time|Time spent|Жұмсалған уақыт|Затраченное время
nextLesson|Next lesson|Келесі сабақ|Следующий урок
review|Review mistakes|Қателермен жұмыс|Работа над ошибками
retry|Try again|Қайта орындау|Повторить
reviewDone|Mistake review complete|Қателерді талдау аяқталды|Разбор ошибок завершён
reviewNote|Review does not add extra rating points. Repeat the full lesson to improve your best score.|Қателерді қайталау рейтингке ұпай қоспайды. Ең жақсы нәтиже үшін толық сабақты қайталаңыз.|Разбор не добавляет очки рейтинга. Повторите весь урок, чтобы улучшить лучший результат.
reward|Level reward|Деңгей сыйлығы|Награда за уровень
rewardSaved|Reward saved to your collection|Сыйлық топтамаға сақталды|Награда сохранена в коллекции
rewardCollection|Reward collection|Сыйлықтар топтамасы|Коллекция наград
levelComplete|Level completed!|Деңгей аяқталды!|Уровень завершён!
viewReward|View reward|Сыйлықты көру|Посмотреть награду
certificate|Certificate of Achievement|Жетістік сертификаты|Сертификат достижений
certRequirement|Complete all 75 core lessons (A–B2) and reach a rating of at least 90%.|75 негізгі сабақты (A–B2) аяқтап, кемінде 90% рейтинг жинаңыз.|Завершите все 75 основных уроков (A–B2) и наберите рейтинг не менее 90%.
certNote|This is a local course achievement, not an accredited CEFR, IELTS or HSK certificate.|Бұл жергілікті курстың жетістігі, ресми CEFR, IELTS немесе HSK сертификаты емес.|Это достижение локального курса, а не аккредитованный сертификат CEFR, IELTS или HSK.
unlocked|Unlocked|Ашылды|Открыто
download|Download PNG|PNG жүктеу|Скачать PNG
print|Print / Save PDF|Басып шығару / PDF|Печать / PDF
issued|Issued|Берілген күні|Выдан
fullName|Full name|Толық аты-жөні|Полное имя
core|Core course|Негізгі курс|Основной курс
libraryDesc|Read original stories, poetry and graded collections in your learning language.|Үйреніп жатқан тілде түпнұсқа әңгімелер, өлеңдер мен мәтіндер оқыңыз.|Читайте оригинальные рассказы, стихи и сборники на изучаемом языке.
all|All|Барлығы|Все
saved|Saved|Сақталған|Сохранённые
read|Read|Оқу|Читать
translation|Translation|Аударма|Перевод
showTranslation|Show translation|Аударманы көрсету|Показать перевод
hideTranslation|Hide translation|Аударманы жасыру|Скрыть перевод
bookmark|Bookmark|Бетбелгі|Закладка
favorite|Favorite|Таңдаулы|Избранное
markRead|Mark as read|Оқылды деп белгілеу|Отметить прочитанным
readingQuiz|Reading quiz|Оқу тесті|Тест по чтению
readingDone|Reading marked complete|Оқу аяқталды|Чтение завершено
readingQuizPrompt|Which sentence appears in this reading?|Бұл мәтінде қай сөйлем бар?|Какое предложение есть в этом тексте?
readerSize|Text size|Мәтін өлшемі|Размер текста
story|Story / article|Әңгіме / мақала|Рассказ / статья
poetry|Poetry|Өлең|Поэзия
collection|Practice reader|Оқу жинағы|Сборник для чтения
firstName|First name|Аты|Имя
lastName|Last name|Тегі|Фамилия
email|Email|Электрондық пошта|Электронная почта
password|Password|Құпиясөз|Пароль
confirmPassword|Confirm password|Құпиясөзді қайталау|Повторите пароль
showPassword|Show password|Құпиясөзді көрсету|Показать пароль
hidePassword|Hide password|Құпиясөзді жасыру|Скрыть пароль
login|Sign in|Кіру|Войти
register|Create account|Тіркелу|Создать аккаунт
forgot|Forgot password?|Құпиясөзді ұмыттыңыз ба?|Забыли пароль?
reset|Reset password|Құпиясөзді қалпына келтіру|Сбросить пароль
remember|Remember me|Мені есте сақтау|Запомнить меня
haveAccount|Already have an account?|Аккаунтыңыз бар ма?|Уже есть аккаунт?
noAccount|New to Lingua X?|Lingua X-ке жаңадан келдіңіз бе?|Впервые в Lingua X?
authLocal|Local edition — accounts and progress stay in this browser. No emails are sent.|Жергілікті нұсқа — аккаунт пен прогресс осы браузерде қалады. Хат жіберілмейді.|Локальная версия — аккаунты и прогресс остаются в этом браузере. Письма не отправляются.
authWelcome|Your language journey starts here.|Тіл үйрену жолыңыз осы жерден басталады.|Ваше языковое путешествие начинается здесь.
loginDesc|Sign in to continue your personal learning journey.|Жеке оқу жолыңызды жалғастыру үшін кіріңіз.|Войдите, чтобы продолжить своё обучение.
registerDesc|Enter your real full name for your future certificates.|Болашақ сертификаттар үшін шын аты-жөніңізді енгізіңіз.|Укажите настоящее имя и фамилию для будущих сертификатов.
resetDesc|Enter the recovery code generated when you registered. A local account cannot send reset emails.|Тіркелгенде берілген қалпына келтіру кодын енгізіңіз. Жергілікті аккаунт хат жібере алмайды.|Введите код восстановления, выданный при регистрации. Локальный аккаунт не отправляет письма.
recovery|Recovery code|Қалпына келтіру коды|Код восстановления
recoverySave|Save this code somewhere safe. It is shown once and is needed to reset your password.|Кодты қауіпсіз жерде сақтаңыз. Ол бір рет көрсетіледі және құпиясөзді қалпына келтіруге қажет.|Сохраните код в надёжном месте. Он показывается один раз и нужен для сброса пароля.
recoveryNew|A new recovery code has been generated. Your previous code is invalid.|Жаңа код жасалды. Алдыңғы код жарамсыз.|Создан новый код. Предыдущий код недействителен.
copy|Copy|Көшіру|Копировать
copied|Copied|Көшірілді|Скопировано
continueApp|Continue to dashboard|Басты бетке өту|Перейти на главную
passwordMin|Use at least 8 characters.|Кемінде 8 таңба қолданыңыз.|Используйте не менее 8 символов.
weak|Weak|Әлсіз|Слабый
medium|Medium|Орташа|Средний
strong|Strong|Күшті|Сильный
mismatch|Passwords do not match.|Құпиясөздер сәйкес келмейді.|Пароли не совпадают.
invalidLogin|Incorrect email or password.|Пошта немесе құпиясөз қате.|Неверная почта или пароль.
duplicate|An account with this email already exists.|Бұл поштаға тіркелген аккаунт бар.|Аккаунт с этой почтой уже существует.
invalidRecovery|Incorrect email or recovery code.|Пошта немесе қалпына келтіру коды қате.|Неверная почта или код восстановления.
requiredName|Enter your first and last name.|Атыңыз бен тегіңізді енгізіңіз.|Введите имя и фамилию.
cryptoUnavailable|Secure browser cryptography is unavailable. Open the site through localhost or HTTPS.|Қауіпсіз криптография қолжетімсіз. Сайтты localhost немесе HTTPS арқылы ашыңыз.|Безопасная криптография недоступна. Откройте сайт через localhost или HTTPS.
storageError|Could not save locally. Check browser storage permissions or available space.|Жергілікті сақтау мүмкін болмады. Браузер рұқсаттары мен бос орынды тексеріңіз.|Не удалось сохранить. Проверьте разрешения браузера или свободное место.
saving|Saving…|Сақталуда…|Сохранение…
save|Save changes|Өзгерістерді сақтау|Сохранить изменения
savedChanges|Changes saved|Өзгерістер сақталды|Изменения сохранены
memberSince|Member since|Тіркелген күні|Дата регистрации
avatar|Profile photo|Профиль суреті|Фото профиля
uploadPhoto|Upload photo|Сурет жүктеу|Загрузить фото
imageError|Choose a valid image under 5 MB.|5 МБ-тан кіші жарамды сурет таңдаңыз.|Выберите изображение размером до 5 МБ.
interface|Interface language|Интерфейс тілі|Язык интерфейса
theme|Appearance|Көрініс|Оформление
light|Light|Жарық|Светлая
dark|Dark|Қараңғы|Тёмная
sound|Sound effects|Дыбыс әсерлері|Звуковые эффекты
motion|Animations|Анимациялар|Анимации
changePassword|Change password|Құпиясөзді өзгерту|Изменить пароль
oldPassword|Current password|Ағымдағы құпиясөз|Текущий пароль
newPassword|New password|Жаңа құпиясөз|Новый пароль
export|Export progress|Прогресті экспорттау|Экспорт прогресса
logout|Sign out|Шығу|Выйти
delete|Delete local account|Жергілікті аккаунтты жою|Удалить локальный аккаунт
deleteConfirm|Delete your local account and all progress permanently?|Жергілікті аккаунт пен барлық прогресті біржола жоясыз ба?|Навсегда удалить локальный аккаунт и весь прогресс?
cancel|Cancel|Бас тарту|Отмена
confirm|Confirm|Растау|Подтвердить
close|Close|Жабу|Закрыть
nameCert|Your name will appear on certificates.|Аты-жөніңіз сертификатта көрсетіледі.|Ваше имя будет указано в сертификатах.
progressNote|Best attempt only. 3 stars = 10 points; 2 = 5; 1 = 1. Core rating = points ÷ 750 × 100.|Тек үздік нәтиже. 3 жұлдыз = 10 ұпай; 2 = 5; 1 = 1. Рейтинг = ұпай ÷ 750 × 100.|Учитывается лучший результат. 3 звезды = 10 очков; 2 = 5; 1 = 1. Рейтинг = очки ÷ 750 × 100.
advancedNote|A, B and C are preparation stages. Official CEFR levels are A1, A2, B1, B2, C1 and C2. Advanced lessons have separate progress.|A, B және C — дайындық кезеңдері. Ресми CEFR деңгейлері: A1, A2, B1, B2, C1, C2. Жоғары кезеңдер бөлек есептеледі.|A, B и C — подготовительные этапы. Официальные уровни CEFR: A1, A2, B1, B2, C1, C2. Продвинутые уроки учитываются отдельно.
firstStep|First step|Алғашқы қадам|Первый шаг
perfect|Perfect lesson|Мінсіз сабақ|Идеальный урок
rising|Rising star|Өсіп келе жатқан жұлдыз|Восходящая звезда
master|Core course master|Негізгі курс шебері|Мастер основного курса
bookLover|Book lover|Кітапқұмар|Любитель книг
polyglot|Polyglot|Полиглот|Полиглот
seven|7-day streak|7 күндік серия|7 дней подряд
thirty|30-day streak|30 күндік серия|30 дней подряд
certHolder|Certificate holder|Сертификат иесі|Обладатель сертификата
achievementDesc|Earn badges as you learn, read and practise consistently.|Үйрену, оқу және тұрақты жаттығу арқылы белгілер жинаңыз.|Получайте значки за обучение, чтение и регулярную практику.
noRewards|Finish a level to unlock an original poem.|Түпнұсқа өлеңді ашу үшін деңгейді аяқтаңыз.|Завершите уровень, чтобы открыть авторское стихотворение.
noBooks|No matching readings.|Сәйкес мәтін жоқ.|Нет подходящих текстов.
alphabet|Script and pronunciation|Әліпби және айтылым|Алфавит и произношение
colors|Colour vocabulary|Түстер сөздігі|Словарь цветов
resetOrder|Reset sentence|Сөйлемді тазалау|Очистить предложение
practiceReader|Practice reading collection|Жаттығу мәтіндерінің жинағы|Сборник учебных текстов
sourceText|Reference sentence|Үлгі сөйлем|Предложение-образец
localOnly|Local practice edition|Жергілікті жаттығу нұсқасы|Локальная учебная версия
levelGate|Pass every lesson in the previous level first.|Алдыңғы деңгейдегі барлық сабақты өтіңіз.|Сначала пройдите все уроки предыдущего уровня.
lessonGate|Earn at least one star in the previous lesson.|Алдыңғы сабақтан кемінде бір жұлдыз алыңыз.|Получите хотя бы одну звезду в предыдущем уроке.
allDone|Course finished|Курс аяқталды|Курс завершён
startCourse|Choose a language to get started.|Бастау үшін тіл таңдаңыз.|Выберите язык для начала.
dailyStats|Today|Бүгін|Сегодня
readerDone|Read|Оқылды|Прочитано
reviewAgain|Review again|Қайта талдау|Разобрать снова
levelStars|Level stars|Деңгей жұлдыздары|Звёзды уровня
score|Score|Нәтиже|Результат
gold|Gold achievement|Алтын жетістік|Золотое достижение
noText|Enter your answer|Жауабыңызды жазыңыз|Введите ответ
pinyin|Pinyin & tones|Пиньинь және тондар|Пиньинь и тоны
certName|Certificate preview|Сертификат үлгісі|Образец сертификата
learned|Learned|Үйренген|Изучено
clear|Clear|Тазалау|Очистить
noActivity|Finish a lesson to see your activity.|Белсенділік үшін сабақты аяқтаңыз.|Завершите урок, чтобы увидеть активность.
offline|Local data only|Тек жергілікті деректер|Только локальные данные
newCode|Generate new recovery code|Жаңа қалпына келтіру коды|Новый код восстановления
`;
TRANSLATIONS.trim().split("\n").forEach(line=>{const [key,en,kk,ru]=line.split("|");STR[key]=[en,kk,ru]});
const UI_LANGS=["en","kk","ru"];
function uiValue(a){return a[UI_LANGS.indexOf(uiLang)] || a[0];}
function t(key){return uiValue(STR[key]||[key]);}
Object.assign(STR,{
pictureQuestion:["Choose the word for the picture","Суретке сәйкес сөзді таңдаңыз","Выберите слово для картинки"],
newVocabulary:["New vocabulary","Жаңа сөздер","Новые слова"],
pairQuestion:["Match the phrases with their meanings","Тіркестерді мағынасымен сәйкестендіріңіз","Сопоставьте фразы с их значениями"],
pairHint:["Choose a phrase on the left, then its matching meaning on the right. Tap a matched item to reset it.","Сол жақтағы тіркесті, содан кейін оң жақтағы мағынасын таңдаңыз. Жұпты қалпына келтіру үшін басыңыз.","Выберите фразу слева, затем соответствующее значение справа. Нажмите на пару, чтобы сбросить её."],
memoryQuestion:["Memory: find the matching pairs","Жад: сәйкес жұптарды табыңыз","Память: найдите пары"],
memoryHint:["Reveal two cards, one phrase and its meaning. Match all pairs; mistakes count toward this question.","Екі картаны ашыңыз: тіркес пен мағына. Барлық жұпты табыңыз; қателер есептеледі.","Откройте две карточки: фразу и значение. Найдите все пары; ошибки учитываются."],
moreExamples:["Additional examples","Қосымша мысалдар","Дополнительные примеры"],
writePractice:["Independent writing practice","Өз бетінше жазу","Самостоятельное письмо"],
writePracticeHint:["Use the model to write a new sentence of your own. Check meaning, word order and grammar yourself. This practice does not affect the rating.","Үлгі бойынша өз сөйлеміңізді жазыңыз. Мағынасы, сөз тәртібі және грамматикасын өзіңіз тексеріңіз. Бұл рейтингке әсер етпейді.","По образцу напишите собственное предложение. Самостоятельно проверьте смысл, порядок слов и грамматику. Это не влияет на рейтинг."],
dragColor:["Drag the word onto its colour, or tap the matching card.","Сөзді тиісті түске сүйреңіз немесе картаны басыңыз.","Перетащите слово на нужный цвет или нажмите на карточку."],
pairMatched:["Pairs matched","Табылған жұптар","Найдено пар"],
repeatImprove:["Repeat to improve score","Нәтижені жақсарту үшін қайталаңыз","Повторить для улучшения результата"],
saveReward:["Save reward","Сыйлықты сақтау","Сохранить награду"]
});
