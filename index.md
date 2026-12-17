---
layout: default
title: Stromfenster
wide: true
description: >-
  Stromfenster zeigt, wann heute oder morgen ein guter Zeitpunkt für Waschmaschine,
  Geschirrspüler oder E-Auto ist – nach CO₂, Börsenpreis und Netzentgelt.
---

<section class="hero">
  <div>
    <p class="chip">Zuerst für Android · iPhone-Version geplant</p>
    <h1>Jetzt einschalten oder besser warten?</h1>
    <p class="lead">Stromfenster zeigt, wann heute oder morgen ein guter Zeitpunkt für Waschmaschine, Geschirrspüler oder E-Auto ist: nach CO₂, Börsenpreis und Netzentgelt.</p>
    <div class="actions">
      {% if site.play_url == "" %}
      <a class="store" href="{{ site.tester_group_url }}"><span><small>Bald bei</small> Google Play</span></a>
      <a class="button" href="#test">Vorab testen</a>
      {% else %}
      <a class="store" href="{{ site.play_url }}"><span><small>Jetzt bei</small> Google Play</span></a>
      {% endif %}
    </div>
    {% if site.play_url == "" %}
    <p class="facts">Der Test läuft: <a href="#test">In drei Schritten bist du dabei.</a></p>
    {% endif %}
    <p class="facts">Kein Konto · Keine Werbung · Kein Tracking</p>
  </div>
  <figure class="phone">
    <img src="{{ "/assets/prognose.png" | relative_url }}" width="540" height="960" alt="Prognose in der App: Balken der nächsten 24 Stunden, das beste Fenster morgen 10 bis 12 Uhr und der Vergleichswert für jetzt">
  </figure>
</section>

<section>
  <h2>Warum Stromfenster?</h2>
  <p>Ziel ist es, Umwelt und Geldbeutel zu schonen und die Netzstabilität zu unterstützen, indem Geräte smarter laufen: dann, wenn viel Strom aus Wind und Sonne da ist.</p>
  <p>Waschmaschine, Geschirrspüler oder E-Auto verbrauchen viel Strom, können aber oft warten. Das kann CO₂ sparen, mit dynamischem Stromtarif auch Geld.</p>
  <p><a href="{{ "/demo.html" | relative_url }}">Probier es selbst aus: das Widget live im Browser</a></p>
</section>

<section>
  <h2>Drei Signale auf einen Blick</h2>
  <div class="cards">
    <div class="card">
      <h3>CO₂</h3>
      <p>Wie viel CO₂ beim Strom anfällt. Bewertet wird nach dem Durchschnitt des Strommix; den Grenzwert zeigt die App als Schätzung daneben. Der Grenzwert schätzt, welche Kraftwerke bei zusätzlichem Verbrauch um diese Uhrzeit typischerweise einspringen und wie viel CO₂ dabei anfällt.</p>
    </div>
    <div class="card">
      <h3>Börsenpreis</h3>
      <p>Strom ist an der Börse nicht jede Stunde gleich teuer, und die Preise für morgen stehen schon am Vortag fest. Mit dynamischem Tarif zeigt dir Stromfenster die günstigen Stunden.</p>
    </div>
    <div class="card">
      <h3>Netzentgelt</h3>
      <p>Deutschland ist zwar eine einzige Strompreiszone, die Netzentgelte legt aber jeder Netzbetreiber selbst fest. Berücksichtigt werden Niedrig-, Standard- und Hochtarif nach §14a EnWG (Modul 3) für hinterlegte Netzbetreiber oder aus deinen eigenen Angaben. Ohne beides zählen nur CO₂ und Börsenpreis.</p>
    </div>
  </div>
</section>

<section class="split card">
  <figure>
    <img src="{{ "/assets/widget.png" | relative_url }}" width="981" height="530" alt="Widget auf dem Startbildschirm: jetzt ungünstig, bestes Fenster Mittwoch 10 bis 12 Uhr, darunter Balken der nächsten 24 Stunden">
  </figure>
  <div>
    <h2>Ein Blick auf den Startbildschirm genügt</h2>
    <p>Das Widget zeigt, wie es jetzt aussieht und wann das beste Fenster liegt, ohne dass du die App öffnest. Wenn du magst, erinnert sie dich außerdem abends zu einer Uhrzeit deiner Wahl.</p>
    <p>Jeder Balken steht für 2 der nächsten 24 Stunden: je niedriger, desto weniger CO₂. Grün heißt guter Moment, orange oder rot lieber warten, ▲ markiert das beste Fenster.</p>
    <p><a href="{{ "/demo.html" | relative_url }}">Probier es selbst aus: das Widget live im Browser</a></p>
    <p class="example">Beispiel vom 8. Dezember 2026: Für den nächsten Tag von 10 bis 12 Uhr lag die Prognose bei 437 g CO₂ je kWh und 21,8 ct Börsenpreis, für den Moment der Abfrage bei 474 g und 31,9 ct.</p>
  </div>
</section>

<section>
  <h2>Bewusst schlank</h2>
  <div class="cards plain">
    <div>
      <h3>Kein Konto</h3>
      <p>Keine Registrierung; deine Einstellungen werden nur auf deinem Gerät gespeichert. Was der Server verarbeitet, steht in der <a href="{{ "/datenschutz.html" | relative_url }}">Datenschutzerklärung</a>.</p>
    </div>
    <div>
      <h3>Keine Gerätesteuerung</h3>
      <p>Stromfenster ist kein Energiemanagementsystem. Es empfiehlt einen Zeitpunkt, den du selbst umsetzt.</p>
    </div>
    <div>
      <h3>Kein Smart Meter</h3>
      <p>Die Empfehlung funktioniert ohne intelligentes Messsystem (iMSys).</p>
    </div>
  </div>
</section>

{% if site.play_url == "" %}
<section class="panel" id="test">
  <h2>Beim Test dabei sein</h2>
  <p>Die App ist noch nicht öffentlich verfügbar. Jetzt läuft der geschlossene Test unter Android, den Google vor der Veröffentlichung verlangt: mindestens 12 Personen, 14 Tage am Stück. Du brauchst ein Android-Handy ab Android 8.0. Nimm bei allen drei Schritten das Google-Konto, mit dem es im Play Store angemeldet ist.</p>
  <ol>
    <li><a href="{{ site.tester_group_url }}">Der Google-Gruppe „stromfenster-tester“ beitreten</a></li>
    <li><a href="https://play.google.com/apps/testing/app.stromfenster">Zum Test anmelden</a></li>
    <li><a href="https://play.google.com/store/apps/details?id=app.stromfenster">App bei Google Play herunterladen</a></li>
  </ol>
  <p>Zeigt ein Link noch nichts an, probier es etwas später noch einmal.</p>
  <p>Wichtig ist, dass du bis zum Ende des Tests eingetragen bleibst und die App nicht deinstallierst. Der Test läuft voraussichtlich bis Mitte Januar; wir sagen Bescheid. Wir nutzen deine Adresse nur dafür und löschen sie spätestens einen Monat nach dem Ende des Tests aus Gruppe und Liste, mehr dazu in der <a href="{{ "/datenschutz.html" | relative_url }}">Datenschutzerklärung</a>.</p>
  <p>Spar nicht mit Rückmeldungen, und leite die Seite gern an weitere Tester weiter. Klappt der Beitritt nicht? Dann schreib uns die E-Mail-Adresse des Google-Kontos, mit dem dein Handy im Play Store angemeldet ist, wir tragen dich ein.</p>
  <p><a class="button" href="mailto:{{ site.data.betreiber.email }}?subject=Stromfenster-Test">{{ site.data.betreiber.email }}</a></p>
</section>
{% endif %}

<section>
  <h2>Datenquellen</h2>
  <p>Die Zahlen basieren auf Daten von <a href="https://energy-charts.info/">Energy-Charts</a> (Fraunhofer ISE, CC BY 4.0), von <a href="https://www.smard.de/">Bundesnetzagentur | SMARD.de</a> (Börsenpreise und, wenn Energy-Charts ausfällt, Erzeugungsmix; CC BY 4.0) und der <a href="https://transparency.entsoe.eu/">ENTSO-E Transparency Platform</a>. Prognosen sind keine Messungen.</p>
</section>
