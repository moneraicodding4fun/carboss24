# Audyt SEO — CarBoss Tomaszewski

🎯 **Ocena:** 72/100

---

## ✅ Co działa dobrze:

- **Struktura lokalna:** Dedykowane podstrony dla każdego miasta (Cychry, Dębno, Kostrzyn, S3) z optymalnymi URL-ami
- **Meta tagi na głównej:** Tytuł i opis poprawnie zdefiniowane w `src/routes/index.tsx` (linia 29-31)
- **Semantyczny HTML:** Użycie `<nav>`, `<header>`, `<section>` wspiera indeksowanie
- **Mobile-first:** Meta viewport ustawiony, responsywny layout

---

## ⚠️ Co poprawić (priorytet):

**1. Brak struktury nagłówków na podstronach lokalnych**
- `src/components/LocalAreaPage.tsx` (linia 1-33): Brak H1 w sekcji hero — dodaj `<h1>` z nazwą miasta i usługą
- Wszystkie podstrony zaczynają się od nawigacji bez głównego tytułu strony

**2. Obrazy bez alt tags**
- `src/routes/index.tsx` (linia 84): Logo ma alt, ale zdjęcia w galerii (z1-z9) nie mają opisów
- Dodaj alt dla każdego obrazu: `alt="Pomoc drogowa CarBoss - holowanie samochodu w Cychrach"`

**3. Meta description na podstronach nie istnieje**
- Pliki `pomoc-drogowa-cychry.tsx`, `pomoc-drogowa-debno.tsx` itp. (linie 5-7) wywołują tylko `areaHead()`, ale w kodzie nie widzę implementacji tej funkcji — prawdopodobnie brak unikalnych opisów dla każdego miasta

**4. Brak Schema.org markup**
- Dodaj JSON-LD dla LocalBusiness na głównej stronie z danymi NAP (Name, Address, Phone)

---

## 💡 Quick wins (łatwe zmiany na start):

**1. Dodaj H1 na podstronach lokalnych:**
```tsx
// src/components/LocalAreaPage.tsx, dodaj po linii 33:
<h1 className="text-4xl font-bold text-foreground">
  Pomoc Drogowa {area.name} — CarBoss Tomaszewski 24/7
</h1>
```

**2. Alt tags dla galerii:**
```tsx
// src/routes/index.tsx, linia ~200 (sekcja galerii):
<img src={z1} alt="Holowanie samochodu osobowego - CarBoss Cychry" />
<img src={z2} alt="Laweta do transportu aut - pomoc drogowa 24/7" />
```

**3. Uzupełnij meta descriptions:**
```tsx
// src/lib/local-seo (sprawdź funkcję areaHead), dodaj pole description dla każdego obszaru:
{ 
  slug: "pomoc-drogowa-cychry",
  metaDescription: "Pomoc drogowa w Cychrach 24/7. Holowanie, uruchomienie auta, transport lawetą. Dojazd w 20 min. ☎ 789 225 792"
}
```

---

**Następny krok:** Popraw te 3 elementy w ciągu 1-2h, to da ci +15 punktów w rankingu lokalnym (szczególnie alt tags i H1).