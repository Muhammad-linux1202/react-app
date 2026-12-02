# 16-dars — React loyihasi

Oʻzingiz tanlagan mavzuda kichik, lekin toʻliq ishlaydigan React ilovasi yarating va internetga joylang (deploy qiling).

> **Muhim:** Katta loyiha emas, kichikroq gʻoya tanlang va uni oxirigacha yetkazing. 3–5 ta sahifa yetarli; server (backend) talab qiladigan mavzu olmang.

---

## 1. Loyihani ishga tushiring va GitHub’ga ulang

```bash
npm install
npm run dev
```

Brauzerda **http://localhost:5173** manzilini oching.

GitHub’da yangi **boʻsh** repozitoriy oching (README qoʻshmasdan), soʻng terminalda quyidagi buyruqlarni kiriting:

```bash
git init
git add .
git commit -m "Initial commit: project starter"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

*(Yuqoridagi `USERNAME` va `REPO` oʻrniga oʻz GitHub profilingiz va repozitoriy nomini yozing.)*

---

## 2. Papka tuzilmasi (nima tayyor)

```
src/
  types.ts          ← oʻz interfeysingizni shu yerga yozing
  data/items.ts     ← namuna maʼlumotlar (oʻzingizniki bilan almashtiring)
  components/       ← tayyor Button, Badge, Card, Input, Modal
  hooks/            ← tayyor useFetch, useLocalStorage
  layout/           ← Layout, Header, Footer
  pages/            ← Home, ItemList, ItemDetail, NotFound
  styles/tokens.css ← ranglar va oʻlchamlar (barcha ranglar shu yerdan olinadi)
```

`Item` nomini oʻz mavzungizga moslab oʻzgartiring (`Recipe`, `Book`, `Product`...). **Context tayyor emas** — uni oʻzingiz yozasiz (masalan, sevimlilar yoki savat uchun).

---

## 3. Talablar va baholash (100 ball)

| Boʻlim | Ball | Nima boʻlishi kerak |
|---|---:|---|
| **Komponentlar** | 20 | Kamida 6 ta komponent (har biri alohida faylda), kamida 2 tasi `props` orqali qayta ishlatiladigan; hamma kod `App.tsx` ichiga yigʻilib qolmagan |
| **State va Context** | 20 | State kerakli komponentda saqlangan (bir nechta komponentga kerak boʻlsa, yuqoridagi umumiy komponentga koʻtarilgan); state toʻgʻridan-toʻgʻri emas, faqat `set...` orqali yangilangan; hisoblab chiqsa boʻladigan qiymatlar alohida state’da saqlanmagan; 1 ta Context bir nechta komponentda ishlatilgan; 1 ta custom hook (`useFetch`, `useLocalStorage` yoki oʻzingizniki) |
| **TypeScript** | 20 | `props`, `state` va maʼlumotlarning turlari aniq koʻrsatilgan; `any` ishlatilmagan; kamida 1 ta interfeys bir nechta faylda ishlatilgan; `npx tsc --noEmit` buyrugʻi xatosiz oʻtadi |
| **Marshrutlar** | 15 | Kamida 3 ta sahifa + 404 sahifasi; URL parametriga ega batafsil sahifa (masalan, `/items/:id`) va “topilmadi” holati; umumiy layout; maʼlumotlar uchun yuklanish (loading), xatolik va boʻsh holatlar koʻrsatilgan |
| **Stillar** | 10 | Komponentga tegishli (scoped) stillar; ranglar `tokens.css` dagi oʻzgaruvchilar (`var(--...)`) orqali berilgan, toʻgʻridan-toʻgʻri `#fff` yoki `red` yozilmagan; telefon ekranida (375px) koʻrinishi buzilmaydi |
| **Git** | 15 | Kamida 3 ta alohida branch va Pull Request (PR) orqali `main` ga qoʻshilgan (merge); commit xabarlari tushunarli yozilgan; `node_modules` va `dist` Git’ga yuklanmagan |

---

## 4. Ishlash tartibi

1. `src/types.ts` faylida maʼlumot turlarini yozing.
2. Maʼlumotlarni ulang (API yoki `src/data/items.ts`) hamda **yuklanish, xatolik va boʻsh** holatlarni koʻrsating.
3. Marshrutlar va umumiy layout’ni sozlang.
4. Roʻyxat va batafsil sahifalarni yarating.
5. Qidiruv yoki filtr qoʻshing.
6. Context va custom hook’ni ulang.
7. Eng oxirida `tokens.css` yordamida dizayn (stillar) bering.

### Bepul API’lar (kalit shart emas)

- DummyJSON: `https://dummyjson.com/products`
- TheMealDB: `https://www.themealdb.com/api/json/v1/1/search.php?s=chicken`
- Rick and Morty: `https://rickandmortyapi.com/api/character`

API ishlamasa yoki sekin boʻlsa, `src/data/items.ts` dagidek tayyor maʼlumotlardan foydalaning. `useFetch` namunasi:

```tsx
const { data, loading, error } = useFetch<ProductsResponse>("https://dummyjson.com/products");

if (loading) return <p>Yuklanmoqda…</p>;
if (error) return <p>Xatolik: {error}</p>;
if (!data || data.products.length === 0) return <p>Hech narsa topilmadi.</p>;
```

---

## 5. Git: har bir yangi qism uchun alohida branch

Toʻgʻridan-toʻgʻri `main` branch’da ishlamang. Kamida 3 ta alohida branch oching (masalan: `feature/routes`, `feature/list-detail`, `feature/context`):

```bash
git checkout -b feature/routes
# oʻzgarishlaringizni qiling
git add .
git commit -m "Add routes and layout"
git push -u origin feature/routes
```

GitHub’da **Pull Request (PR)** oching, guruhdoshingizga tekshirtiring va `main` ga qoʻshing (merge qiling). Keyin:

```bash
git checkout main
git pull
```

---

## 6. Tekshirish va Deploy

Avval loyihada xatolik yoʻqligini va build muvaffaqiyatli oʻtishini tekshiring:

```bash
npx tsc --noEmit
npm run build
npm run preview
```

Soʻng loyihani **Vercel** yoki **Netlify**’ga joylang:
1. GitHub akkauntingiz bilan kiring.
2. **Import / Add new project** orqali repozitoriyingizni tanlang.
3. Sozlamalarni oʻzgartirmasdan **Deploy** ni bosing.
4. Sayt ochilgach, batafsil sahifaga (masalan, `/items/1`) oʻting va sahifani yangilang (`F5` / `Cmd+R`) — 404 xatosi chiqmasligi kerak (`public/_redirects` va `vercel.json` fayllarini oʻchirmang).
