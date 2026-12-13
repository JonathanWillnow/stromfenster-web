---
layout: default
title: Impressum
description: "Impressum nach § 5 Digitale-Dienste-Gesetz (DDG)."
---

{% assign b = site.data.betreiber %}
{% if b.name contains "PLATZHALTER" or b.strasse contains "PLATZHALTER" or b.ort contains "PLATZHALTER" %}
> **Platzhalter – noch nicht vollständig.** Diese Seite enthält Platzhalter-Felder und darf nicht
> veröffentlicht werden, bevor sie durch echte Angaben ersetzt wurde.
{% endif %}

# Impressum

Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) für die Website `stromfenster.app`, die App
Stromfenster und den Server `api.stromfenster.app`.

<p>
  <strong>{{ b.name }}</strong><br>
  {{ b.zusatz }}<br>
  {{ b.strasse }}<br>
  {{ b.ort }}<br>
  {{ b.land }}
</p>

## Kontakt

E-Mail: <a href="mailto:{{ b.email }}">{{ b.email }}</a>

## Urheberrecht

Seiteninhalt dieser Website lizenziert unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
(siehe Fußzeile jeder Seite). Verlinkte externe Quellen (Energy-Charts, SMARD, ENTSO-E,
Umweltbundesamt, Electricity Maps) unterliegen dem Urheberrecht der jeweiligen Anbieter.

## Haftung für externe Links

Diese Website verlinkt auf externe Quellen. Für deren Inhalte ist der jeweilige Anbieter
verantwortlich; auf verlinkte Inhalte hat Stromfenster keinen Einfluss.

## Weitere Seiten

- [Datenschutzerklärung](datenschutz.html)
