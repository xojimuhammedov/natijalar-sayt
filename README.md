# Natijalar sayti

Bitta sahifali statik sayt: o'quvchilar sertifikat natijalari (statistika, darajalar, muddat bo'yicha kartalar, filtrlanadigan ro'yxat).

## Tahrirlash

Faqat **`data.js`** ni o'zgartiring:

- `SITE` — nom, subtitle, logotip harflari, Telegram menejer/kanal havolalari, footer matni.
- `EXAMS` — imtihon turlari va maksimal ball.
- `LEVELS` — darajalar (yuqoridan pastga). `high: true` bo'lganlar "B2 va undan yuqori" foiziga kiradi.
- `DURATIONS` — muddat guruhlari.
- `RESULTS` — har bir natija (daraja, ism, imtihon, kurs, muddat, ball, post havolasi).

Barcha raqamlar (jami, foiz, eng yuqori ball, ball oraliqlari, filtr sonlari) avtomatik hisoblanadi.

## Ko'rish

`index.html` ni brauzerda oching yoki:

```bash
python3 -m http.server 5190
```

## Joylash

Fayllar statik — GitHub Pages, Netlify yoki istalgan hostingga shunchaki yuklang.
