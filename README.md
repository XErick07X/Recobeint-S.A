# Recobeint – sitio web

Sitio estático (HTML/CSS/JS) publicado en Netlify (`www.recobeint.com.ec`).

## Estructura
- `html/` — páginas reales (`index.html`, `about.html`, `contact.html`, …)
- Raíz — stubs que redirigen a `html/` (máxima compatibilidad con GitHub Pages) + `_redirects` y `netlify.toml`
- `css/`, `js/`, `imagenes/` — referencias relativas `../` desde `html/`

## ⚠️ Créditos de Netlify (plan Free) — leer antes de publicar
- Plan Free: **300 créditos/mes**, y **cada deploy de producción cuesta 15 créditos** = máximo ~20 deploys publicados al mes.
- Si se agotan, Netlify muestra los builds como **`Skipped`** ("Skipped due to account credit usage exceeded") y el sitio queda en la versión anterior (o en 404 si nunca hubo un deploy bueno en el ciclo).
- **Agrupa los cambios en un solo commit/push** antes de subirlos; evita publicar commit por commit.
- Antes de culpar al código, revisa en Netlify: *Uso y facturación* (créditos y fechas del ciclo) y haz clic en un build `Skipped` para ver el motivo exacto en el log. Al empezar un ciclo nuevo basta con **un** push o *Trigger deploy*.

## URLs limpias (Netlify)
En producción se usan URLs cortas: `/`, `/about`, `/services`, `/contact`, `/careers`.
`netlify.toml` + `_redirects` reescriben (200 forzado) a `html/<pagina>.html`, así la
barra nunca muestra `/html/`. Los enlaces internos ya apuntan a esas URLs cortas.
Canonical de cada página = su URL corta con `www`. `sitemap.xml` lista esas 5 URLs.
Nota: en GitHub Pages (espejo) los enlaces absolutos `/about` no aplican; ahí se entra por `/html/`.

## Verificación de Google Search Console
Los archivos `google*.html` de la raíz son la prueba de propiedad en Search Console.
**No borrarlos nunca**, aunque la verificación ya esté hecha, o se pierde el acceso.

## Espejo
GitHub Pages (mismo repo, rama `main`): https://xerick07x.github.io/Recobeint-S.A/
