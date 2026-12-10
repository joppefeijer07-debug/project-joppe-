# Speler- en vraaginteractie 1.0

De twee speeltests zijn gebouwd op Lobby en Rad 18+ 2.0, versie `78e466a`. Beide gebruiken dezelfde kaartselectie, beurtvolgorde, timers, scores en Butterfly-regels. Ze hebben elk een eigen testpotje in de browser.

## Variant A en B

| Variant | Voor het rad | Op de kaart |
|---|---|---|
| A · Gaming HUD | Compacte spelersbalk met naam en telefoonhouder | Kleine rolchips en symbolen voor Solo Mission, All Play en Crew Challenge |
| B · Party Gameshow | Centrale spelersintro met grotere typografie | Grotere typeaanduiding, nadruk op de vraag en een korte onthulling |

De actieve speler staat vóór iedere draai in beeld. De kaart laat vervolgens zien wie antwoordt, wie meedoet en wie de telefoon bedient. Als een voorspelling overgaat in een persoonlijke keuze, veranderen de getoonde rollen mee. Hetzelfde gebeurt bij een steelpoging, een privé-stemming of een aangewezen duo.

De presentatie voegt namen toe vanuit vastgelegde rollen. ‘Deze speler’ verwijst bij **Ken je vrienden?** naar de echte medespeler van de ronde. Een stemkaart richt zich tot de groep. Persoonlijke opdrachten richten zich tot de antwoordgever of uitvoerder. De goedgekeurde tekst, nummers, antwoorden en regels blijven in de afzonderlijke vragenbanken bewaard. Bij fysieke aanwijzingen zoals ‘links van je’ blijft de oorspronkelijke aanwijzing op de kaart. Een geheime keuze verschijnt op het bedoelde spelmoment.

## Testen

- De gebruikelijke lobbystart is in beide varianten doorlopen met 2, 4, 8 en 12 spelers. De beurtvolgorde is gevolgd tot na de eerstvolgende volledige omloop.
- De mobiele portretformaten zijn 320 × 568, 375 × 667, 390 × 844 en 430 × 932. De naamvelden en rolweergave zijn getest met korte en lange namen en namen met diakritische tekens.
- Specifieke rondes controleren de genoemde medespeler, groepsstemming, Dilemma-voorspelling, steelpoging, gekozen duo, privé-stembiljet en een later onthulde Butterfly.
- De basiscontroles vergelijken de aparte Standard- en 18+-banken en de bestaande filters. Zonder de nieuwe weergave blijven de goedgekeurde schermteksten identiek.
- De browsers zijn Chromium en WebKit in mobiele emulatie. De bewegingsvoorkeur van de browser is gerespecteerd.

## Bestanden

| Bestand | Wijziging |
|---|---|
| `dist/player-interaction.js` | Vraagsoort, namen en rollen voor de actieve fase. |
| `dist/player-interaction.css` | Gedeelde mobiele styling, symbolen en beide ontwerpen. |
| `dist/index.html` | Intro vóór het rad en rolruimte op de kaart. |
| `dist/game.js` | Verbindt de presentatie met de echte beurt, de kaart en de telefoonoverdracht. |
| `dist/adult-interaction.js` en `dist/party-interactions.js` | Geven bevestigde rollen door tijdens de bestaande interacties. |
| `dist/sw.js` | Ververst de offlinecache met de presentatiebestanden. |
| `scripts/bundle-protected.py` | Bouwt een afgeschermde bundel met de gekozen presentatie. |
| `tests/player-interaction.test.cjs` en `tests/player-interaction-browser.cjs` | Testen de rollen, naamweergave, mobiele bediening en beurtwisseling. |

Lokaal zijn de varianten bereikbaar met `?speler=a` en `?speler=b`. Voor een afgeschermde versie selecteert `scripts/bundle-protected.py --player-interaction a` of `--player-interaction b` de presentatie in de build. De bestaande versleuteling wordt toegepast met `scripts/pack-protected.cjs`.
