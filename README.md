# Personal website ni Ralp Aeron Alipio

Simple na static website (HTML, CSS, JavaScript). Walang `npm install`, walang build.
I-double-click lang ang `index.html` para makita sa computer mo.

## Laman ng folder

| File / folder | Para saan |
|---|---|
| `index.html` | Home page (hero, projects, services, process, about, contact) |
| `project.html` | Page ng bawat project (kusang napupuno mula sa `js/projects.js`) |
| `js/site.js` | **Contact info mo** (email, Facebook, phone, GitHub) |
| `js/projects.js` | **Listahan ng mga project mo** |
| `assets/` | Mga larawan at video |
| `css/style.css` | Itsura ng site |

## 1. Ilagay muna ang contact info mo (kailangan ito)

Buksan ang `js/site.js` at punan ang `email`, `facebook` at `phone`.
Ang iniwang `""` (blangko) ay hindi lalabas sa site.
Kapag blangko ang tatlo, may paalala kang makikita sa computer mo lang, hindi sa live site.

## 2. Ilagay sa internet (GitHub Pages, libre)

Ginamit ko ang GitHub Pages dahil nasa GitHub na ang mga project mo at puro HTML lang ang site na ito.

1. I-extract ang zip. Ang folder na lalabas (`ralpaeron.github.io`) ay may `index.html` sa loob. Dapat eksaktong tugma ang pangalan nito sa GitHub username mo, kaya palitan ito kung iba ang username mo.
2. Sa GitHub Desktop: **File > Add local repository**, piliin ang folder na iyon. Lalabas ang mensaheng hindi pa ito Git repository, kaya pindutin ang **create a repository**, tapos **Create repository**.
3. I-**Commit to main**, tapos **Publish repository**. Alisin ang check sa "Keep this code private", dahil kailangang public ang repo para sa libreng GitHub Pages.
4. Sa github.com, buksan ang repo > **Settings > Pages**.
   - **Source:** Deploy from a branch
   - **Branch:** `main`, folder `/ (root)` > **Save**
5. Maghintay ng 1 hanggang 3 minuto. Ang site mo ay nasa **https://ralpaeron.github.io**

Pwede ring iba ang pangalan ng repo (halimbawa `portfolio`), pero ang address ay magiging `https://ralpaeron.github.io/portfolio/`.

## 3. Magdagdag ng bagong project

1. Ilagay ang mga larawan (at video kung meron) sa folder na `assets/`.
2. Buksan ang `js/projects.js`.
3. Kopyahin ang buong `{ ... }` block ng unang project, idikit sa ilalim nito (lagyan ng kuwit `,` sa pagitan), at palitan ang laman: `slug` (walang space, halimbawa `"salon-booking"`), `title`, `summary`, `stack`, `cover`, `screens`, at iba pa.
4. Sa GitHub Desktop: **Commit**, tapos **Push origin**. Ilang minuto lang, updated na ang site.

Ang unang project sa listahan ang lalabas na pinakamalaki sa home page.
Kapag walang `video`, `forCustomers`, `forOwner` o `note` ang isang project, hindi lang lalabas ang bahaging iyon.

## 4. Mga paalala

- **Demo data lang ang ilagay.** Huwag maglagay ng totoong pangalan, numero o resibo ng customer sa mga screenshot.
- Huwag maglagay ng Supabase keys, `.env` o password sa site na ito. Public ang lahat ng nandito.
- Kung may sarili ka nang domain (halimbawa `ralpaeron.com`), sa **Settings > Pages > Custom domain** mo ito ilalagay. Bayad kada taon ang domain.
- **Link preview (Messenger / Facebook):** nasa `index.html` ang `og:image` na nakaturo sa `https://ralpaeron.github.io/assets/og.jpg`. Palitan lang ang address na iyon kung iba ang final URL mo.
- **Vercel:** puwede mo ring i-host dito sa Vercel, pero sinasabi ng Vercel na para sa personal at non-commercial na gamit lang ang Hobby plan. Dahil nag-aalok ka ng bayad na serbisyo sa portfolio na ito, GitHub Pages ang mas ligtas na pagpipilian. Tingnan ang https://vercel.com/docs/limits/fair-use-guidelines kung gusto mong i-check.
