# Forma svetainė (v2)
Statinė daugiapuslapė svetainė. Puslapiai generuojami: `python3 _src/build.py` (turinys ir šablonai – `build.py`, stilius – `style.css`, logika – `site.js`).

## Prieš publikavimą (TODO)
- Pakeisti pavyzdinius duomenis: studijos pavadinimas, kontaktai, adresas, komandos nariai ir nuotraukos, projektai ir nuotraukos (dabar Unsplash).
- Patvirtinti kainų tarifus (`rates` JSON `kainos.html` / `data.json`).
- Formos: `site.js` → `CFG.formEndpoint` (Formspree). Kol tuščia, forma atidaro el. pašto programą.
- Pritaikyti privatumo politiką tikram duomenų valdytojui. Jei pridėsite analitiką – pridėkite ir slapukų sutikimą.
- `DOMAIN` (`build.py`) – pakeisti į tikrą domeną.
- Neįtraukta: EN versija, blogas, parduotuvė, klientų portalas, stiliaus testas, pokalbių asistentas.
