# LINGUA X — Learn Without Limits

Premium uslubdagi, internetga ulanishni talab qilmaydigan til o‘rganish web ilovasi.
HTML5, CSS3 va Vanilla JavaScript. PHP, SQL, Firebase, npm yoki server backend kerak emas.

## MacBook / Windows’da ishga tushirish (VS Code)

1. ZIP arxivni oching.
2. VS Code orqali **LINGUA-X** papkasini oching (File → Open Folder).
3. Extensions bo‘limidan **Live Server** kengaytmasini o‘rnating.
4. `index.html` faylida o‘ng tugma → **Open with Live Server**.
5. Brauzerda ochilgan sahifada **Create account / Тіркелу / Создать аккаунт** orqali ro‘yxatdan o‘ting.
6. Ro‘yxatdan o'tishda bir martalik recovery code ko‘rsatiladi. Uni xavfsiz joyda saqlang.
7. Til kartasini tanlang va A darajasining birinchi darsini boshlang.

Mac terminal muqobili (Python 3 mavjud bo‘lsa): LINGUA-X papkasida
```sh
python3 -m http.server 8000
```
Brauzerda http://localhost:8000 ni oching. Serverni Ctrl+C bilan to‘xtating.
Windows'da Python o‘rnatilgan bo‘lsa `py -m http.server 8000` foydalanish mumkin.

**Muhim:** Live Server yoki localhost orqali ochish tavsiya etiladi. Web Crypto
API xavfsiz kontekst talab qiladi. Boshqa port/origin yoki brauzer orqali ochish
alohida lokal akkauntlar va progress hosil qiladi.

## Funksiyalar

- KZ, RU, EN interfeysi; dark/light; mobil va kompyuter uchun moslashuvchan CSS.
- Mahalliy ro‘yxatdan o‘tish, login, parolni ko‘rsatish/yashirish, ikki marta tasdiqlash,
  parol kuchliligi va recovery code orqali tiklash.
- Profil, surat yuklash, ism-familiya, email, parolni o‘zgartirish, til va mavzu sozlamalari.
- 5 til (qozoq, rus, ingliz, turk va xitoy); 9 bosqich (A, A1, A2, B, B1, B2, C, C1, C2).
- Har bir tilda 105 dars: har bosqich 10 tadan, B2 esa 25 ta. Jami 525 dars.
- Har darsda o‘rganish kartasi, turli savollar, tarjima, tinglash, gap tuzish,
  bo‘sh joy, yozma javob, rang, rasm, juftlik, xotira o‘yini va to‘g‘ri/noto‘g‘ri testi.
- Xitoy tilida namunaviy gaplar uchun Pinyin va ton belgisi.
- Har dars bir nechta savol; xatolarni takrorlash, eng yuqori natijani saqlash.
- Daraja bo‘yicha sovg‘a she'rlari, 5 tilning har birida 21 ta o‘qish materiali
  (3 original hikoya/maqola, 9 darajaviy yig‘ma matn va 9 she’r).
- Kutubxona filtrlari, tarjima, ovozli o‘qish, sevimlilar, betbelgi va o‘qish testi.
- Sertifikatni PNG qilib saqlash yoki brauzerning Print / Save as PDF funksiyasi.
- Haftalik statistika, streak, XP, medallar, JSON eksport.
- LocalStorage — akkauntlar/progress; IndexedDB — yuqori bosqichlarda mustaqil yozuv qoralamalari.

## Baholash qoidalari

| Natija | Yulduz | Ball |
|---|---:|---:|
| 90–100% | 3 | 10 |
| 70–89.99% | 2 | 5 |
| 50–69.99% | 1 | 1 |
| 0–49.99% | 0 | 0 |

Keyingi dars barcha avvalgi darslardan kamida 1 yulduz olinsa ochiladi.
Keyingi bosqich avvalgi bosqich to‘liq tugatilgach ochiladi.
Bir dars bir necha marta bajarilsa, faqat eng yuqori natija hisoblanadi.
Xatolar bilan ishlash reytingni o‘zgartirmaydi; yaxshilash uchun butun darsni
qaytadan bajaring.

Core rating = (A–B2 dagi 75 darsning eng yaxshi ballari ÷ 750) × 100.
C, C1 va C2 alohida advanced progress hisobida ishtirok etadi.
Sertifikat ochilishi uchun barcha 75 asosiy dars yakunlanishi va rating ≥ 90%
bo‘lishi shart. Foydalanuvchining ismi-sharifi sertifikatga ochilish vaqtida yoziladi.
Sertifikat chiqqan kundagi nom, sana va reyting saqlanadi.

A, B va C yordamchi tayyorgarlik bosqichlari. CEFR A1–C2 va HSK uchun to‘liq
rasmiy til kursi yoki akkreditatsiyalangan imtihon emas. Bu mustaqil o‘rganishga
mo‘ljallangan, darajasiga moslashtirilgan original gaplar va mashqlar to‘plami.
Yozma javoblar namuna bilan tekshiriladi; erkin yozish mashqlari o‘zini-o‘zi baholaydi.
Haqiqiy til o‘qituvchisi tekshiruvi, kengaytirilgan grammatika darslari va
rasmiy sertifikatsiya uchun alohida pedagogik resurslar talab qilinadi.

## Mahalliy autentifikatsiya va xavfsizlik

- Parollar ochiq ko‘rinishda saqlanmaydi: Web Crypto PBKDF2 SHA-256 (210 000
  iteratsiya va tasodifiy salt). Recovery code ham hash shaklida saqlanadi.
- Email orqali haqiqiy xat yuborilmaydi. Recovery code — faqat shu brauzerdagi
  akkaunt uchun.
- Login sessiyasi standart holda sessionStorage, Remember me belgilansa
  localStorage orqali saqlanadi.
- Foydalanuvchi ma’lumotlari faqat shu brauzerning profilida saqlanadi. Brauzer
  ma’lumotlarini o‘chirish natijalarni va akkauntni ham o‘chirishi mumkin.
- Bu frontend-only demo autentifikatsiyasi; LocalStorage va client-side
  reytingni dasturchi konsoli orqali o‘zgartirish mumkin. Haqiqiy himoyalangan
  ko‘p foydalanuvchili server, masofaviy sinxronizatsiya va tekshiriladigan
  sertifikat uchun backend, ma’lumotlar bazasi va server-side authorization
  qo‘shilishi kerak.
- Ovoz brauzer va operatsion tizimda mavjud tillarga bog‘liq. Mos ovoz bo‘lmasa
  yozma alternativ foydalaniladi; mikrofon/talaffuz tanish brauzerda qo‘llab-
  quvvatlanmasa, ovozsiz mashqlar ishlaydi. Talaffuzga rasmiy baho berilmaydi.

## Fayllar

```
LINGUA-X/
  index.html          - asosiy HTML, barcha sahifalar SPA ichida
  style.css           - premium moslashuvchan dark/light dizayn
  data.js             - 5 til, 105 original parallel dars va kutubxona
  i18n.js             - EN/KZ/RU interfeys tarjimalari
  engine.js           - autentifikatsiya, baholash, progress, o‘yin savollari
  app.js              - interfeys va barcha interaktiv funksiyalar
  assets/logo.svg     - original logo
  assets/journey.svg  - original vektor illyustratsiya
  tests/check.cjs      - avtomatik dasturiy testlar
```

## Tekshirish

Agar Node.js o‘rnatilgan bo‘lsa, loyiha papkasida:
```sh
node tests/check.cjs
```

Avtomatik testlar: 525 ta dars, 1575 ta (dars × interfeys tili) kombinatsiyasi,
savol javoblari, kalitlar, daraja va lesson gate, 90% sertifikat chegarasi,
PBKDF2/recovery hash, barcha asosiy sahifalarning HTML render funksiyalari.
Testlar haqiqiy brauzer emas, Node.js va yengil DOM stub bilan bajarilgan.
Haqiqiy Safari, Chrome, Edge va Firefox’dagi grafik/ovoz/mikrofon va PDF
chop etish sinovi bu muhitda bajarilmagan; lokal brauzer ishga tushmadi.

Qo‘lda tekshirish tavsiya etiladi: registratsiya, logout/login,
recovery code, har bir tilga o‘tish, A-1 natijasi, keyingi dars qulfi,
xatolarni qayta ko‘rish, dark/light, telefon o‘lchami va kutubxona.
