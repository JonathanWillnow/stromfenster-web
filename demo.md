---
layout: default
title: Live-Demo
demo: true
description: >-
  Probier das Stromfenster-Widget im Browser aus: Balken für die nächsten 24 Stunden mit echten
  Daten, dazu der Regler „Was zählt für dich?“.
---

<div class="demo-intro">
  <h1>Probier das Widget aus</h1>
  <p class="lead">So sieht das Widget auf dem Homescreen aus, mit den aktuellen Werten. Mit dem Regler stellst du ein, was für dich zählt: CO₂, Preis oder beides.</p>
  <p class="facts">Beispiel: dynamischer Stromtarif, ohne Netzentgelt. Netzentgelte kannst Du in der App individuell wählen oder selber konfigurieren.</p>
  <p class="facts">Beim Öffnen dieser Seite lädt dein Browser die aktuellen Werte von unserem Server <code>api.stromfenster.app</code>. Dabei erhält der Server deine IP-Adresse, er protokolliert sie nur gekürzt (<a href="{{ "/datenschutz.html" | relative_url }}">Datenschutzerklärung</a>).</p>
</div>

<div class="demo" id="demo" data-api="{{ site.api_url }}">
  <div class="demo-start">
    <img src="{{ "/assets/widget.png" | relative_url }}" width="981" height="530" alt="Das Widget auf dem Homescreen: Balken für die nächsten 24 Stunden, das beste Fenster ist mit einem Pfeil markiert">
    <noscript><p>Die Live-Demo braucht JavaScript. Das Bild zeigt, wie das Widget aussieht.</p></noscript>
    <button type="button" hidden>Nochmal versuchen</button>
  </div>
  <p class="demo-status" role="status"></p>
</div>

<ul class="demo-legend">
  <li>Jeder Balken ist ein Zeitfenster von zwei Stunden, der erste ist das laufende. Die Höhe zeigt den CO₂-Ausstoß des Stroms, die Farbe die Bewertung nach deiner Einstellung, von grün (gut) bis rot.</li>
  <li>Das ▲ markiert das beste Fenster. Graue Stummel sind Zeiten, für die noch keine Daten vorliegen. Die Börsenpreise für morgen erscheinen am Vortag gegen 13 Uhr.</li>
  <li>Alle Werte sind Prognosen auf Basis von Energy-Charts (Fraunhofer ISE, CC BY 4.0) und Bundesnetzagentur | SMARD.de (Börsenpreise und, wenn Energy-Charts ausfällt, Erzeugungsmix; CC BY 4.0), keine Messungen.</li>
</ul>

<script type="module" src="{{ "/assets/demo.js" | relative_url }}"></script>
