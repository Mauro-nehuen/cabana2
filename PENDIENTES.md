# PENDIENTES — Cabañas del Horizonte
Lista de todos los placeholders que el cliente debe completar antes de publicar el sitio.
Buscá `[COMPLETAR` en cualquier archivo HTML para localizarlos rápidamente.

---

## 1. DATOS DE CONTACTO (presentes en las 4 páginas)

| Placeholder | Descripción | Dónde aparece |
|---|---|---|
| `[COMPLETAR: teléfono]` | Número de teléfono fijo o celular del local | Header topbar + contacto.html |
| `[COMPLETAR-TELEFONO]` | Mismo número para el atributo `href="tel:..."` | Header topbar + contacto.html |
| `[COMPLETAR: email]` | Dirección de email comercial | Header topbar + contacto.html |
| `[COMPLETAR-EMAIL]` | Mismo email para el atributo `href="mailto:..."` | Header topbar + contacto.html |
| `[COMPLETAR-NUMERO-WA]` | Número de WhatsApp en formato internacional sin `+` ni espacios (ej: `5491158223344`) | Todos los botones de WhatsApp + botón flotante |
| `[COMPLETAR: URL Instagram]` | URL completa del perfil de Instagram | Header topbar + footer (4 páginas) |
| `[COMPLETAR: URL Facebook]` | URL completa del perfil de Facebook | Header topbar + footer (4 páginas) |
| `[COMPLETAR: URL WhatsApp]` | URL de WhatsApp (`https://wa.me/NUMERO`) para íconos sociales | Header topbar + footer (4 páginas) |

---

## 2. PRECIOS Y CONDICIONES COMERCIALES

| Placeholder | Descripción | Dónde aparece |
|---|---|---|
| `[COMPLETAR: precio]` | Precio de cada lote/cabaña (9 tarjetas de producto) | catalogo.html + index.html |
| `[COMPLETAR: N]` (cuotas) | Cantidad máxima de cuotas del plan propio | nosotros.html — sección Propuesta comercial |
| `[COMPLETAR: monto o porcentaje]` | Monto o % de la reserva | index.html — FAQ "¿Cuánto es el monto de reserva?" |

---

## 3. DATOS ESTADÍSTICOS / INSTITUCIONALES

| Placeholder | Descripción | Dónde aparece |
|---|---|---|
| `[N]` — Lotes entregados | Cantidad de lotes ya escriturados | nosotros.html — tarjetas de estadísticas |
| `[N]` — Familias | Cantidad de familias con cabaña entregada | nosotros.html — tarjetas de estadísticas |
| `[COMPLETAR: cantidad]` — lotes | Total de lotes lotificados en el predio | nosotros.html — sección Historia |
| `[COMPLETAR: cantidad]` — entregados | Total de lotes entregados con escritura | nosotros.html — sección Historia |

---

## 4. IMÁGENES (carpeta `/assets/img/`)
Todas las imágenes deben ser fotos reales del predio, cabañas y entorno.
Resolución mínima recomendada: **1200 × 800 px** para cards, **1920 × 1080 px** para hero y fondos.

### Home (index.html)
| Archivo | Descripción |
|---|---|
| `assets/img/lote-bosque-norte.jpg` | Lote Bosque Norte — terreno con árboles nativos, amplitud visual |
| `assets/img/cabana-premium-horizonte.jpg` | Cabaña Premium Horizonte — exterior con deck y jardín |
| `assets/img/lote-laguna-este.jpg` | Lote Laguna Este — vista al espejo de agua desde el frente del lote |
| `assets/img/nosotros-predio.jpg` | Vista panorámica del predio, evocar amplitud y naturaleza |
| `assets/img/cabana-interior-living.jpg` | Interior de cabaña — living con ventanal al bosque |
| `assets/img/entrega-bosque-norte.jpg` | Cabaña Bosque Norte entregada — exterior del proyecto terminado |
| `assets/img/entrega-laguna-este.jpg` | Cabaña Laguna Este entregada — deck con vista al agua |
| `assets/img/entrega-premium-vista.jpg` | Cabaña Premium Vista entregada — exterior con deck amplio |

### Nosotros (nosotros.html)
| Archivo | Descripción |
|---|---|
| `assets/img/galeria-ingreso.jpg` | Ingreso al predio / portal de entrada |
| `assets/img/galeria-camino.jpg` | Camino interno arbolado del predio |
| `assets/img/galeria-cabana-verano.jpg` | Cabaña en verano rodeada de vegetación |
| `assets/img/galeria-laguna.jpg` | Espejo de agua o laguna natural dentro del predio |
| `assets/img/galeria-atardecer.jpg` | Atardecer sobre el predio, colores cálidos |
| `assets/img/galeria-familia.jpg` | Familia disfrutando una cabaña, exterior |
| `assets/img/nosotros-construccion.jpg` | Proceso de construcción de una cabaña, estructura de madera |

### Catálogo (catalogo.html)
| Archivo | Descripción |
|---|---|
| `assets/img/lote-bosque-norte.jpg` | (compartida con Home) |
| `assets/img/lote-bosque-sur.jpg` | Lote Bosque Sur — terreno más grande con sendero interno |
| `assets/img/lote-bosque-centenario.jpg` | Lote Bosque Centenario — árboles grandes, terreno amplio |
| `assets/img/lote-laguna-este.jpg` | (compartida con Home) |
| `assets/img/lote-laguna-privilegiado.jpg` | Lote Laguna Privilegiado — frente amplio a la laguna |
| `assets/img/cabana-classic-a.jpg` | Cabaña Classic A — exterior sencillo y cálido, madera natural |
| `assets/img/cabana-classic-b.jpg` | Cabaña Classic B — con deck exterior, 3 ambientes |
| `assets/img/cabana-premium-horizonte.jpg` | (compartida con Home) |
| `assets/img/cabana-premium-vista.jpg` | Cabaña Premium Vista — deck amplio y vistas abiertas |

---

## 5. MAPA (contacto.html)
El iframe de Google Maps apunta a una búsqueda genérica de la dirección. Para mayor precisión:
1. Abrí Google Maps y buscá la ubicación exacta del predio.
2. Hacé clic en "Compartir" → "Insertar un mapa" y copiá el `src` del iframe.
3. Reemplazá el atributo `src` del `<iframe>` en `contacto.html` (línea ~130).

---

## 6. CONTENIDO LEGAL
| Placeholder | Descripción | Dónde aparece |
|---|---|---|
| `#` (link Términos y condiciones) | URL de la página o PDF con términos | Footer de las 4 páginas |
| `#` (link Política de privacidad) | URL de la página o PDF con política | Footer de las 4 páginas |

---

## 7. LOGO (opcional)
El sitio actualmente usa el nombre "Cabañas del Horizonte" como logotipo tipográfico.
Si se desea incorporar un imagotipo (símbolo + texto), reemplazar el bloque `.site-logo` en el header
de las 4 páginas con una etiqueta `<img>` y ajustar el CSS correspondiente.

---

## 8. VERIFICACIÓN FINAL ANTES DE PUBLICAR
- [ ] Reemplazar todos los `[COMPLETAR...]` con datos reales
- [ ] Subir todas las imágenes a `/assets/img/` con los nombres exactos listados arriba
- [ ] Actualizar el `src` del mapa en `contacto.html` con el embed exacto del predio
- [ ] Agregar el número de WhatsApp real en `[COMPLETAR-NUMERO-WA]` (formato: `5491158223344`)
- [ ] Conectar el formulario de contacto a un backend o servicio externo (Formspree, Netlify Forms, etc.)
- [ ] Agregar Google Analytics o similar si se desea medir tráfico
- [ ] Crear y subir `favicon.ico` y los meta tags Open Graph para redes sociales
- [ ] Revisar el mapa de Google Maps y confirmar que el pin cae sobre el predio real
- [ ] Crear páginas de Términos y Condiciones y Política de Privacidad

---

*Generado automáticamente — Cabañas del Horizonte, 2025.*
