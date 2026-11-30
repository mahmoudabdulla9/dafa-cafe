# دفا — Dafa Café ☕

موقع كافيه **دفا**: صفحة واحدة بالعربي وصفحة بالإنجليزي، بألوان القهوة الدافية.

🔗 **الموقع:** https://mahmoudabdulla9.github.io/dafa-cafe/
🔗 **English:** https://mahmoudabdulla9.github.io/dafa-cafe/en.html

---

## اللي في الموقع

- **هيدر كبسولة** بيستخبى وانت نازل ويرجع وانت طالع، وفيه علامة **مفتوح / مقفول** بتوقيت القاهرة.
- **طريقتنا:** خطوات تحضير القهوة.
- **معرض صور** بعرض الشاشة (على الموبايل بيتقلب بالسحب).
- **مشروبات بتوقيعنا** و**منيو بالصور** فيه مقاسات وأسعار، وجنب كل صنف زرار **اطلب على واتساب** بيبعت اسم الصنف والمقاس.
- **بن دفا** و**زورنا** (العنوان والمواعيد والخريطة).
- شغال على الموبايل والكمبيوتر، ومظبوط لجوجل (SEO) ولمعاينة اللينك على واتساب وفيسبوك.

## الملفات

| الملف | فيه إيه |
|---|---|
| `index.html` | الصفحة العربي |
| `en.html` | الصفحة الإنجليزي |
| `styles.css` | الألوان والتصميم والحركات |
| `script.js` | الإعدادات والحاجات التفاعلية |
| `og-image.jpg` | الصورة اللي بتظهر مع اللينك |
| `favicon.svg` | أيقونة التاب |
| `robots.txt` · `sitemap.xml` | لجوجل |

## إزاي أعدّل؟

### رقم الواتساب، الخريطة، المواعيد
كلهم في **أول ملف `script.js`**:

```js
const DAFA = {
  whatsapp: '',                              // رقم الواتساب بكود الدولة، أرقام بس: '201001234567'
  maps: '',                                  // لينك جوجل ماب
  hours: { open: '08:00', close: '24:00' },  // المواعيد بنظام 24 ساعة
};
```

لما تغيّر المواعيد، غيّرها كمان في `openingHoursSpecification` جوه `index.html` (البيانات اللي جوجل بيقراها).

### الأسعار والمقاسات
كل صنف في المنيو شكله كده في `index.html` و `en.html`:

```html
<li class="dish" data-name="لاتيه" data-prices="80|90|105" data-sizes="صغير|وسط|كبير" data-default="1">
```

- `data-prices`: الأسعار بنفس ترتيب المقاسات.
- `data-default`: المقاس اللي بيظهر الأول (0 = الأول).
- صنف بسعر واحد: اكتب السعر بس وشيل `data-sizes`.
- غيّر كمان الرقم اللي جوه `<b>…</b>` عشان يطابق المقاس الافتراضي.

### الصور
صور المنيو والمعرض حالياً **تجريبية من Unsplash**. لما تيجي صور الكافيه الحقيقية:
1. ارفع الصور في فولدر `images/` (الأحسن WebP، أقل من 300KB للصورة).
2. غيّر `src` لكل صورة، مثلاً `images/latte.webp`.
3. شيل علامة "صور توضيحية" من قسم المعرض (`<span class="g-demo">`).

### بعد أي تعديل في `styles.css` أو `script.js`
زوّد رقم النسخة في الصفحتين (`styles.css?v=8` ← `?v=9`) عشان المتصفحات تجيب النسخة الجديدة.

## لسه ناقص

- [ ] العنوان ورقم التليفون
- [ ] رقم الواتساب ولينك الخريطة
- [ ] روابط إنستجرام وفيسبوك وتيك توك
- [ ] المواعيد والأسعار الحقيقية
- [ ] صور حقيقية من الكافيه

---

<details>
<summary><b>English</b></summary>

One-page website for **Dafa Café**, in Arabic (`index.html`) and English (`en.html`). Plain HTML, CSS and JavaScript, no build step, served by GitHub Pages from `main`.

- **Settings** (WhatsApp number, Google Maps link, opening hours) live at the top of `script.js` in the `DAFA` object.
- **Menu prices and sizes** are `data-prices` / `data-sizes` / `data-default` attributes on each `.dish` item.
- **Photos** in the menu and gallery are Unsplash samples; replace them with the café's own and remove the `g-demo` label.
- After changing `styles.css` or `script.js`, bump the `?v=` number in both pages so browsers fetch the new file.

</details>
