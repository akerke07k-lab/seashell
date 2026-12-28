# My life — Strawberries & Cream

Мақсат, әдет, тапсырма, күнтізбе және арман бір жерде. Таза HTML/CSS/JavaScript, интерфейс — қазақ тілінде.

## Жылдам іске қосу (Firebase-сіз)
PWA және модульдер `file://` арқылы жұмыс істемейді, сондықтан жергілікті сервер қажет:

```bash
cd my-life
python3 -m http.server 8080
# http://localhost:8080
```
Firebase бапталмаса, қосымша **қонақ режимінде** жұмыс істейді: деректер браузердің localStorage-ында сақталады.

## Firebase баптау (аккаунт + синхрондау)
1. https://console.firebase.google.com — жаңа жоба құрыңыз.
2. **Authentication → Sign-in method → Email/Password** қосыңыз.
3. **Firestore Database** құрыңыз (production mode).
4. **Project settings → Your apps → Web (</>)** — қосымша тіркеп, `firebaseConfig` мәндерін `firebase-config.js` ішіне көшіріңіз.
5. **Authentication → Settings → Authorized domains** ішіне өз доменіңізді қосыңыз.
6. Ережелер мен хостингті жариялаңыз:
```bash
npm i -g firebase-tools
firebase login
firebase init   # Firestore + Hosting таңдап, бар файлдарды қайта жазбаңыз
firebase deploy
```

### Деректер моделі
`users/{uid}` → `{ data: "<JSON жолы>", rev: <сан>, updatedAt: <timestamp> }`.
Сақтау транзакциямен жүреді: егер бұлттағы `rev` құрылғыдағы `baseRev`-ке тең болмаса, қосымша қайсы нұсқаны қалдыруды сұрайды — жаңа деректер байқаусызда өшпейді. Firestore-дың өз офлайн кэші қосылған; байланыс қайтқанда өзгерістер автоматты жіберіледі.

## PWA
- iPhone (Safari): «Бөлісу» → «Басты экранға қосу».
- Android / Huawei браузері: мәзір → «Басты экранға қосу» / «Орнату».
- `sw.js` ішіндегі `VERSION` мәнін әр жаңартуда өзгертіңіз — ескі кэш өшіріледі.

## Құрылым
```
index.html  firebase-config.js  manifest.webmanifest  sw.js
icons/icon-180.png icon-192.png icon-512.png
firestore.rules  firebase.json  README.md
```

## Қауіпсіздік
Барлық пайдаланушы мәтіні HTML-ге шығар алдында экрандалады (`esc`), енгізулер тексеріледі, `firebaseConfig` құпия емес, ал қолжетімділікті `firestore.rules` шектейді (тек иесі өз құжатын оқи/жаза алады).
Суреттер сығылып (≈720px JPEG) құжат ішінде сақталады; Firestore құжат лимиті 1 МБ, сондықтан «Болашақ үйім» тақтасына 10–15 сурет шамасына дейін қосқан жөн.
