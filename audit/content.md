# Полная выгрузка контента и медиа: `empireedukacije.send-pulse.com`

**Дата инспекции:** 2026-12-02  
**Исходный URL:** `https://empireedukacije.send-pulse.com`  
**Платформа:** SendPulse Sites / WebBuilder (Angular SSR/SPA)  
**Язык контента:** хорватский (`hr-HR`) с вкраплениями сербской/русифицированной терминологии и латиницы  
**Атрибут `<html lang>` в коде:** `sh-RS` (ошибка локализации)

---

## 1. Метаданные и структура страниц

Все 6 страниц сайта возвращают `HTTP 200 OK`, но **ни на одной из 6 страниц нет тега `<h1>`** — главные заголовки размечены как `<h2>`.

| Страница | `<title>` | `<meta name="description">` | Canonical | `<h1>` / `<h2>`..`<h4>` |
|---|---|---|---|---|
| `/` | `Empire Beauty \| Edukacije za nadogradnju kose` | `Profesionalne edukacije za nadogradnju kose za početnike, frizere i iskusne stručnjake – od osnovne i napredne obuke do profesionalne edukacije, izrade proizvoda od kose i Empire Beauty franšize.` *(тег продублирован дважды в `<head>`)* | `https://empireedukacije.send-pulse.com` | `h1: 0`, `h2: 10`, `h3: 3`, `h4: 3` |
| `/osnovna` | `Osnovna edukacija za kapsulatore i asistente \| Empire Beauty` | `Osnovna edukacija za kapsulatore i asistente u ekstenzijama kose. Naučite kapsuliranje kose, pripremu keratinskih spojeva, rad s kartom boja i asistiranje pri nadogradnji kose.` | `https://empireedukacije.send-pulse.com/osnovna` | `h1: 0`, `h2: 2`, `h3: 1` |
| `/napredna` | `Napredna obuka za stručnjake u nadogradnji kose \| Empire Beauty` | `Napredna edukacija za frizere i stručnjake koji već rade s ekstenzijama kose. Usavršite tehniku, korekciju, preciznost, koloristiku i kvalitetu spojeva za profesionalan rad.` | `https://empireedukacije.send-pulse.com/napredna` | `h1: 0`, `h2: 2`, `h3: 1` |
| `/profesionalna` | `Profesionalna edukacija za nadogradnju kose od nule \| Empire Beauty` | `Profesionalna edukacija za nadogradnju kose od osnova do samostalnog rada s klijentima. Naučite kapsuliranje, korekciju, koloristiku i tehnike za kvalitetne i dugotrajne spojeve.` | `https://empireedukacije.send-pulse.com/profesionalna` | `h1: 0`, `h2: 2`, `h3: 1` |
| `/izrada` | `Individualna edukacija za izradu tresseva i repova \| Empire Education` | `Individualna edukacija za izradu tresseva i repova od prirodne kose. Naučite izraditi proizvode prema potrebama klijenta, proširiti ponudu i povećati prihod.` | `https://empireedukacije.send-pulse.com/izrada` | `h1: 0`, `h2: 2`, `h3: 1` |
| `/franchiza` | `Franšiza za nadogradnju kose \| Empire Beauty` | `Franšiza za stručnjake i salone koji žele razvijati posao u području nadogradnje kose. Edukacija, profesionalna kosa i alati, tehnička podrška, promocija i podrška u razvoju poslovanja.` | `https://empireedukacije.send-pulse.com/franchiza` | `h1: 0`, `h2: 2`, `h3: 1` |

### Дополнительные мета-теги главной страницы (`/`)
- `<meta charset="utf-8">`
- `<meta name="keywords" content="edukacija za nadogradnju kose, tečaj nadogradnje kose, nadogradnja kose, ekstenzije kose, edukacija za frizere, edukacija za kapsulatore, usavršavanje nadogradnje kose, izrada proizvoda od kose, nadogradnja kose Osijek, edukacija za nadogradnju kose Hr">`
- `<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, minimum-scale=1.0">`
- `<meta property="og:title" content="Empire Beauty | Edukacije za nadogradnju kose">`
- `<meta property="og:site_name" content="empireedukacije">`
- `<meta property="og:type" content="website">`
- `<meta property="og:url" content="https://empireedukacije.send-pulse.com">`
- `<meta property="og:image" content="https://userimages-sendpulse.s3.eu-central-1.amazonaws.com/sites/34f4ea170ec70c5123c9a6df587f53d0/1aadaa7656cb8280dac8be53d63e55d8/RmsogbaOeAE2zLrzxoyGVPpcHYQyT3zuV85UnZm2.png">` *(фактически это логотип 50×50 px)*
- `<meta name="google-site-verification" content="MWOdkZqbf2_kdSmgmm4sUVq9D7-zWfZr0WyjrhHv-78">`

---

## 2. Полный текст главной страницы (`/` — без сокращений)

### Навигация (Header)
- Пункты верхнего меню:
  - `EDUKACIJE` *(выпадающее подменю при наведении на Desktop / раскрытии стрелки на Mobile)*:
    - `OSNOVNA EDUKACIJA ZA KAPSULATORE` → `/osnovna`
    - `NAPREDNA OBUKA ZA STRUČNJAKE` → `/napredna`
    - `PROFESIONALNA OBUKA OD NULE DO STRUČNJAKA` → `/profesionalna`
    - `INDIVIDUALNA EDUKACIJA ZA IZRADU PROIZVODA OD KOSE` → `/izrada`
  - `FRANCHIZA` → `/franchiza`
  - `O MENI` → `#5b3a3e62`
  - `KONTAKTI` → `#9ea3b015`
- Кнопка в шапке: `+385 99 5467 466` (`tel:+385995467466`)

### Первый экран (Hero)
**`<h2>`:** `EDUKACIJE ZA NADOGRADNJU KOSE`

Usvoji nova znanja i vještine potrebne za zanimanje profesionalne majstorice za nadogradnju kose. U samo 2 dana stekni certifikat koji ti omogućava zaradu s prvim klijentima veću od 1000 €.

Naši tečajevi su praktična edukacija suvremenih tehnika nadogradnje kose, nakon kojih ćeš s pouzdanjem graditi karijeru u salonu ili pokrenuti vlastiti posao.

### Блок курсов (5 карточек)

#### 1. Osnovna edukacija
**`<h2>`:** `OSNOVNA EDUKACIJA ZA KAPSULATORE I ASISTENTE U EKSTENZIJAMA KOSE`  
Ova obuka je za one koji žele savladati praktične osnove rada s ekstenzijama kose i postati kvalificirani asistenti ili kapsulatori. Također idealno za početnike koji žele razumjeti proces pripreme kose za nadogradnju.  
**CTA:** `Saznaj više` → `/osnovna`

#### 2. Napredna obuka
**`<h2>`:** `NAPREDNA OBUKA ZA STRUČNJAKE U NADOGRADNJI KOSE`  
Ovaj kurs je namijenjen iskusnim frizerima i majstorima koji već rade s ekstenzijama. Obuka je usmjerena na usavršavanje tehnike, korekciju i preciznost.  
**CTA:** `Saznaj više` → `/napredna`

#### 3. Profesionalna obuka
**`<h2>`:** `PROFESIONALNA OBUKA OD NULE DO STRUČNJAKA U NADOGRADNJI KOSE`  
Ova edukacija je investicija u novu, traženu profesiju koja donosi stabilan prihod i prepoznatljivost. Mi te učimo od osnova do samostalnog rada s klijentima.  
**CTA:** `Saznaj više` → `/profesionalna`

#### 4. Individualna edukacija
**`<h2>`:** `INDIVIDUALNA EDUKACIJA ZA IZRADU PROIZVODA OD KOSE`  
Ova edukacija namijenjena je frizerima, stručnjacima za nadogradnju kose, asistentima frizera, kao i stručnjacima i tvrtkama koje se bave prodajom kose, perika i drugih proizvoda od kose.  
**CTA:** `Saznaj više` → `/izrada`

#### 5. Franchiza
**`<h2>`:** `FRANCHIZA EMPIRE HAIR EXTENSIONS`  
Franchiza Empire namijenjena je salonima i privatnim majstorima koji žele razvijati segment profesionalne nadogradnje kose modernim metodama.  
**CTA:** `Saznaj više` → `/franchiza`

### Отзывы учениц (3 карточки)

1. **Natalija Tuškan (`<h4>`)**  
   Nakon obuke osjećam se puno sigurnije u svom radu i imam više samopouzdanja kada pristupam klijentici i njezinoj kosi. Naučila sam stvari koje su mi prije bile potpuno nove i shvatila koliko znanja, preciznosti i ljubavi stoji iza lijepo napravljene nadogradnje.

2. **Anastasia Zhovtalyuk (`<h4>`)**  
   Edukacija je prošla odlično! Sve je bilo detaljno i jasno objašnjeno, svaki korak je bio prikazan, a bilo je puno praktičnog rada i korisnih savjeta. Mogla sam pokušavati, pogriješiti i ponovno pokušati. Uz takvu podršku bilo je lako i ugodno učiti. Hvala na znanju i prekrasnoj edukaciji!

3. **Svetlana Simonenko (`<h4>`)**  
   Zahvaljujem Olgi Kovtunec na izvrsnoj edukaciji kapsuliranja kose te izrade tresseva i repova. Odlična je edukatorica, sve objašnjava jasno i razumljivo. Hvala od srca! ❤️

### FAQ (`<h2>`: `FAQ`, 6 раскрывающихся пунктов)

1. **Hoću li nakon 2 dana edukacije moći raditi samostalno?**  
   Da, moguće je. Ako bude potrebna dodatna praksa, možete pohađati dodatne sate u salonu.

2. **Koji alati su potrebni za početak edukacije i gdje ih mogu nabaviti?**  
   Za tečaj će vam trebati:
   - Lemilica za keratin
   - Kliješta za nadogradnju kose
   - Kliješta za skidanje kose
   - Kliješta za izradu kapsula
   - Zaštitni prstenovi
   - Keratin
   - Špangice za kosu
   - Češalj sa jednom linijom

   Sve alate možete kupiti kod nas ili doći sa svojim.

3. **Mogu li kod vas kupiti kosu za edukaciju i rad?**  
   Da, kosu možete kupiti kod nas. Dostupan je start paket od 400 g prirodne kose po veleprodajnoj cijeni. Nakon toga moguće je zamijeniti grame za bilo koje boje i dužine po potrebi.

4. **Mogu li platiti tečaj na rate?**  
   Da, imamo mogućnost plaćanja na rate od 2 do 4 mjeseca.

5. **Koliko brzo se tečaj isplati i koliko se može zaraditi nadogradnjom kose?**  
   Mnogi majstori već s prvim klijentima ostvaruju prihod od 1000 € mjesečno i više. Sve ovisi o vašoj aktivnosti i regiji.

6. **Pomažete li u promociji i marketinškoj podršci?**  
   Edukacija uključuje marketinški teorijski dio. Podrška u promociji i reklamna podrška na društvenim mrežama pruža se samo partnerima koji sklope Empire franšizu.

### О мастере / основателе (`<h2>`: `OLGA KOVTUNETS`)

Međunarodna sam majstorica za nadogradnju prirodne kose s 9 godina iskustva. Usavršavala sam se kod tehnologa vodećih europskih tvrtki u Varšavi i Kijevu.

Moj put u industriji ljepote započeo je osnovnim tečajem nadogradnje kose. Nakon edukacije u Varšavi zaposlila sam se u jednom od najboljih salona u gradu. Započela sam kao asistentica i prošla sve faze – od kapsuliranja kose do izrade premium proizvoda.

Kasnije sam radila u Kijevu, gdje sam učila proizvodnju tresseva i clip-in nastavaka, kao i koloristiku – kako bih mogla odabrati savršene nijanse i teksture za svaku vrstu kose.

Nakon preseljenja u Hrvatsku primijetila sam da većina majstora i dalje radi po starim metodama. Danas mi na nadogradnju dolaze klijentice ne samo iz cijele Hrvatske, već i iz drugih europskih zemalja (Švedske, Njemačke, Švicarske), a gotove proizvode od prirodne kose naručuju iz raznih dijelova Europe.

Tako je nastala ideja da podijelim svoje iskustvo i suvremeni pristup s majstorima koji žele raditi prema europskim standardima kvalitete.

Zahvaljujući iskustvu stečenom u najboljim salonima i tvornicama, razvila sam vlastiti sustav rada — Empire Extension. Temelji se na preciznosti, pažnji prema detaljima i nježnom pristupu kosi, zbog čega rezultat izgleda prirodno i traje dugo.

„Ne poučavam samo — vodim svoje učenike do savršenstva.“ — Olga Kovtunec

### Цифры (3 карточки)
- `9+` — `godina iskustva u beauty industriji`
- `200+` — `zadovoljnih klijentica diljem Europe`
- `3` — `autorske metode edukacije`

### Галерея работ (`<h2>`: `MOJI RADOVI`)
- Заголовок `MOJI RADOVI` и 8 карточек с фотографиями работ в формате CSS `background-image` (`work-01` .. `work-08`), без подписей и без `alt`.

### Миссия и позиционирование
- **`<h3>`:** `MISIJA OSNIVAČICE EMPIRE`  
  „Ne poučavam samo — vodim svoje učenike do savršenstva.“ Olga Kovtunec
- **`<h3>`:** `ZAŠTO BAŠ MOJA TEHNIKA?`  
  Moja najveća vrijednost je očuvanje zdravlja i kvalitete kose klijentica. Zato osobno educiram svakog majstora — pokazujem sve nijanse i detalje struke koji tvoju izvedbu čine profesionalnom i sigurnom.

### Финальный баннер и Контакты (Footer)
- **`<h3>`:** `Ne odgađaj — tvoja karijera u beauty industriji počinje ovdje!` *(кнопки/формы внутри блока нет)*
- **`<h2>`:** `KONTAKTI`
- **EMPIRE BEAUTY j.d.o.o. za usluge i trgovinu**  
  OIB: 32289196525 | MBS: 030298718 | Trgovački sud u Osijeku | Temeljni kapital: 10,00 EUR (uplaćen u cijelosti) | Uprava: Olha Kovtunets | Nismo u sustavu PDV-a (PDV nije obračunat temeljem čl. 90. st. 2. Zakona o PDV-u).
- **OBJAVA CJENIKA (NN 101/2026):** Cjenik usluga u strojno čitljivom obliku; prethodne verzije dostupne su 30 dana. 👉 `Preuzmi aktualni cjenik (CSV)`
- Адрес (обычный текст без ссылки): `Ul. Josipa Jurja Strossmayera 39, 31000 Osijek`
- Email (обычный текст без `mailto:`, разбит на 2 `<span>`): `empire.beauty.hr@gmail.com`
- Иконки соцсетей и мессенджеров: Instagram, Facebook, TikTok, Telegram, Viber, WhatsApp
- Кнопка телефона: `+385 99 5467 466` (`tel:+385995467466`)

---

## 3. Полные тексты всех 5 внутренних страниц

### `/osnovna`
**`<h2>`:** `OSNOVNA EDUKACIJA ZA KAPSULATORE I ASISTENTE U EKSTENZIJAMA KOSE`  
Ova obuka je za one koji žele savladati praktične osnove rada s ekstenzijama kose i postati kvalificirani asistenti ili kapsulatori. Također idealno za početnike koji žele razumjeti proces pripreme kose za nadogradnju.

Što uključuje edukacija:
- Učenje različitih metoda kapsuliranja kose
- Priprema i kapsuliranje kose (keratinski spojevi)
- Rad s kartom boja i odabir idealnih nijansi za klijenta
- Asistiranje majstoru pri nadogradnji kose
- Potvrda (certifikat) po završetku

Ova edukacija daje temelje za samostalan rad kao kapsulator ili asistent.

Trajanje: 1 dan (teorija + praksa)

**Cijena: 700,00 €** / Dodatna cijena na dan 10.09.2026.: 700,00 €

*Nismo u sustavu PDV-a (PDV nije obračunat temeljem čl. 90. st. 2. Zakona o PDV-u). | Objava cjenika u strojno čitljivom obliku (NN 101/2026)*

**CTA:** `Prijavi se na tečaj` (`tel:+385995467466`)  
*(Ниже дублируется блок `Ne odgađaj...` и футер `KONTAKTI`.)*

---

### `/napredna`
**`<h2>`:** `NAPREDNA OBUKA ZA STRUČNJAKE U NADOGRADNJI KOSE`  
Ovaj kurs je namijenjen iskusnim frizerima i majstorima koji već rade s ekstenzijama. Obuka je usmjerena na usavršavanje tehnike, korekciju i preciznost.

Što uključuje edukacija:
- Analiza i korekcija tvoje trenutne tehnike
- Vježbe pravilne postave ruku
- Povećanje brzine i preciznosti rada
- Odabir tekstura, boja i dužina po mjeri klijenta
- Uvod u koloristiku pri nadogradnji
- Tajne idealnih spojeva za dugotrajnost
- Podrška nakon obuke (1 mjesec)
- Certifikat po završetku

Ovaj tečaj je investicija u postojeću praksu — osiguraj kvalitetu i sigurnost rada.

Trajanje: 1 dan (teorija + praksa)

**Cijena: 1.000,00 €** / Dodatna cijena na dan 10.09.2026.: 1.000,00 €

*Nismo u sustavu PDV-a (PDV nije obračunat temeljem čl. 90. st. 2. Zakona o PDV-u). | Objava cjenika u strojno čitljivom obliku (NN 101/2026)*

**CTA:** `Prijavi se na tečaj` (`tel:+385995467466`)

---

### `/profesionalna`
**`<h2>` (обёрнут в `<a href=".../profesionalna">`, из-за чего сливается с фоном!):** `PROFESIONALNA OBUKA OD NULE DO STRUČNJAKA U NADOGRADNJI KOSE`  
Ova edukacija je investicija u novu, traženu profesiju koja donosi stabilan prihod i prepoznatljivost. Mi te učimo od osnova do samostalnog rada s klijentima.

Što uključuje edukacija:
- Osnove rada s prirodnom kosom
- Priprema i kapsuliranje (keratinski spojevi)
- Različite tehnike kapsuliranja
- Korekcija nadogradnji
- Pravilna postava ruku
- Individualni odabir tekstura, boja i dužine za svakog klijenta
- Osnove koloristike za nadogradnju
- Tajne neprimjetnih i čvrstih spojeva za dugotrajnost
- Podrška 3 mjeseca
- Certifikat po završetku

Nakon tečaja možeš samostalno pružati usluge i postići novi nivo prihoda.

Trajanje: 2 dana (1 dan teorija, 2. dan praksa)

**Cijena: 1.500,00 €** / Dodatna cijena na dan 10.09.2026.: 1.500,00 €

*Nismo u sustavu PDV-a (PDV nije obračunat temeljem čl. 90. st. 2. Zakona o PDV-u). | Objava cjenika u strojno čitljivom obliku (NN 101/2026)*

**CTA:** `Prijavi se na tečaj` (`tel:+385995467466`)

---

### `/izrada`
**`<h2>`:** `INDIVIDUALNA EDUKACIJA ZA IZRADU PROIZVODA OD KOSE`  
Ova edukacija namijenjena je frizerima, stručnjacima za nadogradnju kose, asistentima frizera, kao i stručnjacima i tvrtkama koje se bave prodajom kose, perika i drugih proizvoda od kose.

Naučit ćeš samostalno izrađivati tresseve i repove prema individualnim potrebama klijenta. To će ti omogućiti proširiti ponudu, povećati vrijednost usluge, prodavati ili iznajmljivati gotove proizvode te ih koristiti u izradi frizura i lookova za klijente, izvođače, kazalište, film i TV.

Što edukacija uključuje:
- Odabir kose prema boji i duljini
- Individualni odabir veličine i konstrukcije proizvoda prema potrebama klijenta
- Pripremu kose za rad
- Rad sa strojem za izradu tresseva
- Upoznavanje sa shemama pletenja
- Izradu tresseva
- Izradu i šivanje repova
- Praktičnu primjenu naučenih vještina
- Podršku nakon edukacije tijekom 3 mjeseca
- Certifikat nakon završetka edukacije

Nakon edukacije moći ćeš samostalno izrađivati tresseve i repove prema zahtjevima klijenta te ovu vještinu koristiti kao dodatno područje rada i izvor prihoda.

Trajanje edukacije: 3 dana (1 dan teorija, 2 dana praksa)

U cijenu edukacije uključeni su materijali za rad. Nova kosa za izradu vlastitog proizvoda kupuje se zasebno.

**Cijena: 1.000,00 €** / Dodatna cijena na dan 10.09.2026.: 1.000,00 €

*Nismo u sustavu PDV-a (PDV nije obračunat temeljem čl. 90. st. 2. Zakona o PDV-u). | Objava cjenika u strojno čitljivom obliku (NN 101/2026)*

**CTA:** `Prijavi se na tečaj` (`tel:+385995467466`)

---

### `/franchiza`
**`<h2>`:** `FRANCHIZA EMPIRE HAIR EXTENSIONS`  
Franchiza Empire namijenjena je salonima i privatnim majstorima koji žele razvijati segment profesionalne nadogradnje kose modernim metodama.

Što daje franchiza:
- Obuka i podrška certificiranog trenera
- Pristup vrhunskoj prirodnoj kosi i profesionalnim alatima
- Podrška brenda i promocija na društvenim mrežama
- Mogućnost postati Ambassador Empire i doseći viši status u beauty industriji

Suradnja se sklapa ugovorom na najmanje 1 godinu. Partner (salon ili majstor) obvezuje se kupovati kosu i/ili alate u iznosu od najmanje 5.000 € godišnje.

Što je uključeno u franchizu:
- Besplatna edukacija jedne od metoda (talijanska metoda, hladna metoda, izrada dodataka – trese, repovi, ukosnice i slično)
- Konzultacije za odabir kose i tehnička podrška
- Mogućnost zamjene nijansi koje nisu tražene
- Podrška tijekom cijele godine
- Promocija partnera na društvenim mrežama brenda (objave, preporuke, spominjanja)
- Diplomu “Ambassador Empire” kao potvrdu razine i statusa partnera
- Bonusi po isteku ugovora

Prilikom potpisivanja ugovora primjenjuje se veleprodajni sustav popusta. Franchise ugovor na 1 godinu – 10%, na 2 godine – 20%. Prilikom produženja ugovora dostupni su dodatni bonusi i privilegije.

Empire nije samo franšiza – to je partnerstvo, razvoj i podrška koji pomažu majstorima širom svijeta da izgrade uspješan posao u beauty industriji.

**CTA:** `Prijavi se` (`tel:+385995467466`)

---

## 4. Официальный CSV-прайс-лист (`audit/cjenik.csv`, NN 101/2026)

```csv
Naziv usluge,Maloprodajna cijena,Poseban oblik prodaje,Naziv posebnog oblika prodaje,Dodatna cijena
OSNOVNA EDUKACIJA ZA KAPSULATORE I ASISTENTE U EKSTENZIJAMA KOSE (1 dan),"700,00",Ne,,"700,00"
NAPREDNA OBUKA ZA STRUČNJAKE U NADOGRADNJI KOSE (1 dan),"1000,00",Ne,,"1000,00"
PROFESIONALNA OBUKA OD NULE DO STRUČNJAKA U NADOGRADNJI KOSE (2 dana),"1500,00",Ne,,"1500,00"
INDIVIDUALNA EDUKACIJA ZA IZRADU PROIZVODA OD KOSE (3 dana),"1000,00",Ne,,"1000,00"
```

*(Примечание: салонные услуги для конечных клиентов — наращивание/коррекция волос — в этом CSV не представлены; домен и прайс-лист сфокусированы исключительно на обучении и франшизе.)*

---

## 5. Аудит всех ссылок, кнопок, форм и контактов

**Форм, полей ввода и виджетов записи на сайте: `0`** (`<form>`: 0, `<input>`: 0, `<button>`: 0, `<iframe>`: 0).

| Элемент | Куда ведёт (`href`) | Статус и замечания |
|---|---|---|
| Логотип в шапке | `https://empireedukacije.send-pulse.com` | Работает (главная) |
| Меню: `EDUKACIJE` | `#a81438aa` (на подстраницах `/<slug>#a81438aa`) | **БИТЫЙ ЯКОРЬ** — элемента `#a81438aa` нет в DOM (`scroll = 0px`). На десктопе открывает hover-дропдаун, на мобильном без попадания в стрелку никуда не ведёт. |
| Подменю (4 пункта) | `/osnovna`, `/napredna`, `/profesionalna`, `/izrada` | Работают (`200 OK`) |
| Меню: `FRANCHIZA` | `https://empireedukacije.send-pulse.com/franchiza` | Работает (`200 OK`) |
| Меню: `O MENI` | `#5b3a3e62` (на подстраницах `/<slug>#5b3a3e62`) | **БИТЫЙ ЯКОРЬ** — элемента `#5b3a3e62` нет в DOM (`scroll = 0px`). |
| Меню: `KONTAKTI` | `#9ea3b015` (на подстраницах `/<slug>#9ea3b015`) | Работает на главной и на подстраницах (ведёт к блоку `#block-9ea3b015-...` внизу страницы). |
| 12 скрытых `<a>` в шапке | `href=""` | Технический мусор конструктора SendPulse |
| Все кнопки записи (`+385 99 5467 466`, `Prijavi se na tečaj`, `Prijavi se`) | `tel:+385995467466` | Открывает только звонок; у кнопок телефона лишний `target="_blank"`. Онлайн-заявки/формы нет. |
| `Saznaj više` (5 карточек) | `/osnovna`, `/napredna`, `/profesionalna`, `/izrada`, `/franchiza` | Работают (`200 OK`) |
| 6 вопросов FAQ | JS-аккордеон (`div`) | Раскрываются корректно, но на мобильном перекрытия нет |
| `Preuzmi aktualni cjenik (CSV)` | `https://docs.google.com/spreadsheets/d/e/2PACX-1vSvQBvwcU7Dyui7VO0KomXjJbXuiNdDAv_vIq1uluw61P5zlWvEW6hzNR9BMkgZFG34DiywwdgRVJ72/pub?output=csv` | Работает (`200 OK`, 458 B), но визуально не оформлено как ссылка/кнопка |
| Instagram | `https://www.instagram.com/empire_hair.hr?igsh=c3B2ODQzemc3cGh2&utm_source=qr` | Внешняя ссылка (`28×28` px) |
| Facebook | `https://www.facebook.com/share/1AAq3sX8Wa/` | Внешняя ссылка (`28×28` px) |
| TikTok | `https://www.tiktok.com/@empire_beauty_?_t=ZN-90oqhRQlE5W&_r=1` | Внешняя ссылка (`28×28` px) |
| Telegram | `https://t.me/empire_hair` | Внешняя ссылка (`28×28` px) |
| Viber | `viber://chat?number=%2B385995467466` | Deep link (`28×28` px) |
| WhatsApp | `https://wa.me/385995467466?` | Внешняя ссылка (`28×28` px, лишний `?` в конце) |
| Email `empire.beauty.hr@gmail.com` | *нет ссылки* | Просто текст, разбит на два `<span>` |
| Адрес `Ul. Josipa Jurja Strossmayera 39, 31000 Osijek` | *нет ссылки* | Просто текст без ссылки на Google Maps |

---

## 6. Полная инвентаризация скачанных медиа (`assets/original/`)

Все 19 оригинальных файлов бренда/сайта скачаны в максимальном доступном качестве с `cdn.wdgtsrc.com` (оригинальная папка `/Moya/`, без даунскейла SendPulse `resize_landing/`) и `userimages-sendpulse.s3.eu-central-1.amazonaws.com`.

| Локальный файл | Формат | Разрешение (px) | Размер | Исходный URL / имя | Оценка пригодности |
|---|---|---|---|---|---|
| `logo.png` | PNG | `50 × 50` | 3.3 KB | `.../Moya/eB, копия ... (50 x 50 пикс.).png` | **Непригоден** как логотип/OG: 50px растр мылится на Retina, нужно перерисовать в векторный SVG. |
| `og-image.png` | PNG | `50 × 50` | 1.8 KB | S3 `.../RmsogbaOeAE2zLrzxoyGVPpcHYQyT3zuV85UnZm2.png` | **Непригоден** для OpenGraph (норма `1200×630`). |
| `course-01-osnovna.jpg` | JPEG | `2688 × 4032` | 4.7 MB | `.../Moya/IMG_2170.JPG` | **Отлично** для Hero или карточки курса (студийный портрет в работе, требует WebP-сжатия). |
| `course-02-napredna.jpg` | JPEG | `2688 × 4032` | 5.3 MB | `.../Moya/IMG_2169.JPG` | **Отлично** для карточки/описания курса (нужно сжатие до WebP/AVIF). |
| `course-03-profesionalna.jpg` | JPEG | `2688 × 4032` | 3.9 MB | `.../Moya/IMG_2172.JPG` | **Отлично** для Hero или портрета эксперта (чистый светлый студийный кадр с расчёской). |
| `course-04-izrada.jpg` | JPEG | `2714 × 4032` | 5.7 MB | `.../Moya/IMG_2194.JPG` | **Отлично** для карточки курса (работа с волосами крупным планом). |
| `course-05-franchiza.jpg` | JPEG | `2688 × 4032` | 1.7 MB | `.../Moya/IMG_2164.jpeg` | **Высокое разрешение, но неудачный сюжет для B2B-франшизы** (игривая поза с собакой подрывает серьёзность контракта от €5.000/год; лучше использовать в разделе «О нас» / лайфстайл). |
| `founder-olga.jpg` | JPEG | `2688 × 4032` | 1.2 MB | `.../Moya/IMG_2163.jpeg` | **Отлично** для Hero или блока основателя (Ольга на фоне дипломов и сертификатов). |
| `testimonial-01-natalija.jpg` | JPEG | `3024 × 4032` | 6.6 MB | `.../Moya/20260429_173946.jpg` | **Хорошее разрешение**, живое фото с сертификатом (требует WebP-оптимизации: сейчас весит 6.6 МБ!). |
| `testimonial-02-anastasia.jpg` | JPEG | `3024 × 4032` | 2.5 MB | `.../Moya/IMG_9261.jpeg` | **Хорошее разрешение**, живое фото ученицы с сертификатом. |
| `testimonial-03-svetlana.jpg` | JPEG | `3024 × 4032` | 2.6 MB | `.../Moya/IMG_9260.jpeg` | **Хорошее разрешение**, живое фото ученицы с сертификатом. |
| `work-01.png` | PNG | `768 × 1024` | 856.5 KB | `.../Moya/Без названия ... (768 x 1024 пикс.).png` | **Только для галереи / карточек до ~400px ширины** (экспорт Canva в PNG; не для Hero). |
| `work-02.png` | PNG | `768 × 1024` | 817.2 KB | `.../Moya/Без названия ... (2).png` | **Только для галереи / карточек до ~400px** (перекодировать в WebP). |
| `work-03.png` | PNG | `768 × 1024` | 942.9 KB | `.../Moya/Без названия ... (1).png` | **Только для галереи / карточек до ~400px**. |
| `work-04.png` | PNG | `768 × 1024` | 827.2 KB | `.../Moya/Без названия ... (4).png` | **Только для галереи / карточек до ~400px**. |
| `work-05.jpg` | JPEG | `736 × 981` | 217.4 KB | `.../Moya/IMG_6291.JPG` | **Только для галереи / карточек до ~380px**. |
| `work-06.png` | PNG | `768 × 1024` | 1002.3 KB | `.../Moya/Без названия ... (3).png` | **Только для галереи / карточек до ~400px** (1 МБ PNG нужно сжать). |
| `work-07.jpg` | JPEG (MPO) | `2266 × 3021` | 2.4 MB | `.../Moya/IMG_8547 (1).JPG` | **Отлично** для Hero-детали или крупного Proof-блока (макро-съёмка микрокапсул — главный визуальный аргумент качества техники!). |
| `work-08.jpg` | JPEG | `1200 × 1600` | 239.5 KB | `.../Moya/IMG_6244 (1).JPG` | **Хорошо** для крупных карточек портфолио и галереи. |

*(Шаблонные ассеты SendPulse `sp-template-quote-icon.png` и `Livin/160225.png` сознательно исключены из `assets/original/`, так как не принадлежат бренду Empire Beauty.)*

---

## 7. Противоречия в копирайтинге и нейминге

1. **Название бренда:** на 5 страницах используется `Empire Beauty`, но в `<title>` страницы `/izrada` указано `Empire Education`, а в тексте о методике — `Empire Extension`.
2. **Фамилия основателя:** 3 разных написания на одной странице — `OLGA KOVTUNETS` (заголовок блока «О себе»), `Olga Kovtunec` (в отзыве и миссии), `Olha Kovtunets` (в юридическом блоке `Uprava`).
3. **Смешение языков и терминологии:** `html[lang="sh-RS"]`, хорватский `tečaj` смешан с сербским `kurs` (`/napredna`), английское `Franchiza` / `Franchise` вместо хорватского `Franšiza` (при этом в `<title>` `/franchiza` уже написано `Franšiza`).
4. **Артефакты прайса:** фраза `Dodatna cijena na dan 10.09.2026.: 700,00 €` напечатана крупным жирным текстом прямо рядом с ценой, создавая впечатление ошибки шаблона или непонятной «доплаты».
5. **Имена файлов в `alt`:** русские технические названия из Canva (`eB, копия (297 x 210 мм)...`) и номера камеры (`IMG_2170`, `20260429_173946`).
