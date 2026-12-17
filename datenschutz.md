---
layout: default
title: Datenschutzerklärung
description: >-
  Datenschutzerklärung für die App Stromfenster, ihren Server api.stromfenster.app und die
  Website stromfenster.app.
stand: "17. Dezember 2026"
---

{% comment %} Facts checked against the code, last on 7.12.2026. Statements about providers are taken
     from their own pages, checked 5.12.2026 (address service: 13.12.2026). {% endcomment %}

{% assign b = site.data.betreiber %}

# Datenschutzerklärung

Stand: {{ page.stand }}

Diese Datenschutzerklärung gilt für

- die App **Stromfenster**,
- den Server `api.stromfenster.app`, von dem die App ihre Empfehlungen abruft, und
- diese Website `stromfenster.app`.

## Kurz gesagt

- Stromfenster braucht kein Konto und keine Registrierung.
- Die App enthält keine Analyse-, Tracking-, Werbe- oder Absturzberichts-Dienste.
- Ihre Einstellungen werden nur auf Ihrem Gerät gespeichert. Für jeden Abruf schickt die App einige
  davon mit (Netzbetreiber-Region oder eigenes Netzentgelt).
- Der Server erhält bei jedem Abruf Ihre IP-Adresse, wie jeder Server im Internet. Er kürzt sie,
  bevor er etwas protokolliert, und löscht die Protokolle nach 14 Tagen, technisch bedingt
  spätestens nach 15.
- Wir verkaufen keine Daten und geben keine Daten für Werbung weiter.

## 1. Verantwortlicher

<p>
  {{ b.name }}<br>
  {{ b.zusatz }}<br>
  {{ b.strasse }}<br>
  {{ b.ort }}<br>
  {{ b.land }}
</p>

E-Mail: <a href="mailto:{{ b.email }}">{{ b.email }}</a> – auch für alle Fragen zum Datenschutz.

## 2. Die App

### Was die App auf Ihrem Gerät speichert

Die App speichert nur auf Ihrem Gerät:

- Ihre Einstellungen: die Netzbetreiber-Region, die Erinnerung (an oder
  aus, Uhrzeit), die ausgewählten Geräte und deren Verbrauchswerte, ob Sie einen dynamischen
  Stromtarif haben, eigene Netzentgelte samt der Namen, die Sie ihnen geben, und welcher
  Tageshinweis zuletzt angezeigt wurde;
- für die Widgets die zuletzt abgerufenen Zeitfenster und den Zeitpunkt des Abrufs.

Diese Daten verlassen Ihr Gerät nur so, wie unter „Was die App an den Server sendet“ beschrieben. Die
Sicherung der App-Daten in die Cloud (Android-Backup) ist abgeschaltet. Beim Umzug auf ein neues Gerät
können manche Hersteller App-Daten direkt von Gerät zu Gerät übertragen; das geschieht ohne uns. Alle
diese Daten löschen Sie, indem Sie in den Android-Einstellungen den Speicher der App leeren oder die
App deinstallieren.

Das Speichern dieser Einstellungen auf Ihrem Gerät ist nach § 25 Abs. 2 Nr. 2 TDDDG ohne Einwilligung
zulässig, weil die App ohne sie die Funktionen, die Sie nutzen, nicht bereitstellen kann.

### Berechtigungen

- **Internet** – um die Empfehlungen abzurufen.
- **Benachrichtigungen** – nur, wenn Sie die Erinnerung einschalten. Die Erinnerung wird auf Ihrem
  Gerät geplant; es gibt keinen Push-Dienst. Zur eingestellten Uhrzeit ruft die App die Empfehlung
  für die nächsten Tage ab (siehe „Was die App an den Server sendet“).

Die App fragt keine weiteren Berechtigungen an, also keinen Zugriff auf Standort, Kontakte, Dateien,
Telefon oder Konten. Die Android-Bibliothek für Hintergrundaufgaben (WorkManager), mit der die App
Widgets und Erinnerung plant, bringt einige technische Berechtigungen mit, die nicht abgefragt werden
und die Google Play im Store-Eintrag anzeigt: Netzwerkstatus abrufen, Aufgaben nach einem Neustart
fortsetzen, den Ruhezustand kurz verhindern und einen Vordergrunddienst ausführen.

### Was die App an den Server sendet

Die App verbindet sich nur mit `api.stromfenster.app`, verschlüsselt per HTTPS. Sie ruft dort ab:

- die Liste der hinterlegten Netzbetreiber, ohne dabei Angaben von Ihnen zu senden;
- die Empfehlung. Dafür sendet sie den Vorhersagezeitraum und die Länge
  des Zeitfensters, außerdem entweder die gewählte Netzbetreiber-Region oder Ihr eigenes
  Netzentgelt (Zeitfenster, Tarifstufen und Nettopreise, nicht den Namen, den Sie ihm gegeben haben).

Die Widgets rufen die Empfehlung regelmäßig im Hintergrund ab, solange sie auf Ihrem Startbildschirm
liegen. Ist die Erinnerung eingeschaltet, ruft die App außerdem einmal täglich zur eingestellten
Uhrzeit die Empfehlung (Vorhersagezeitraum 72 Stunden) und die Liste der Netzbetreiber ab; am
Zeitpunkt dieses Abrufs ist im Server-Protokoll erkennbar, dass und wann die Erinnerung eingestellt
ist. Keine Anfrage enthält einen Namen, ein Konto oder eine Geräte- oder Installationskennung. Wie
bei jeder Verbindung im Internet erhält der Server dabei Ihre IP-Adresse; was er damit tut, steht in
Abschnitt 3.

Die Netzbetreiber-Region wählen Sie selbst; die App ermittelt keinen Standort. Bei Google Play führen
wir die Region dennoch als ungefähren Standort, ein eigenes Netzentgelt als nutzergenerierten Inhalt
und die gekürzte IP-Adresse als Geräte- oder andere ID. Eine eigene Kennung vergibt die App nicht.

Links auf diese Website öffnet die App in Ihrem Browser. Für diese Aufrufe gilt Abschnitt 4.

### Google Play

Die App wird über Google Play vertrieben. Für Download, Installation und Aktualisierung verarbeitet
Google (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland) Daten in eigener
Verantwortung, nach der [Datenschutzerklärung von Google](https://policies.google.com/privacy).
Google stellt uns in der Play Console zusammengefasste Statistiken bereit, etwa Installationszahlen,
und – abhängig von Ihren Android-Einstellungen – Berichte über Abstürze der App. Bewertungen, die Sie
im Play Store schreiben, sehen wir mit dem Namen, den Google dazu anzeigt. Rechtsgrundlage für
unsere Auswertung dieser Statistiken und Berichte und für Antworten auf Bewertungen ist Art. 6 Abs. 1
lit. f DSGVO: unser berechtigtes Interesse, Fehler zu beheben und auf Rückmeldungen einzugehen.

**Geschlossener Test:** Wer am geschlossenen Test teilnimmt, wird dafür über eine Google-Gruppe oder
eine Testerliste in der Play Console freigeschaltet. Dadurch kennen wir die E-Mail-Adresse des
Google-Kontos. Wir nutzen sie nur, um den Test zu organisieren, den Google vor der Veröffentlichung
verlangt, und löschen sie spätestens einen Monat nach dem Ende des Tests aus Gruppe und Liste.
Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: unser berechtigtes Interesse, den Test durchzuführen.

## 3. Der Server api.stromfenster.app

### Hosting

Der Server steht bei der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, im Rechenzentrum
Nürnberg. Mit Hetzner besteht ein Vertrag über die Auftragsverarbeitung nach Art. 28 DSGVO.

Rechtsgrundlage für alle in diesem Abschnitt beschriebenen Verarbeitungen ist Art. 6 Abs. 1 lit. f
DSGVO: unser berechtigtes Interesse, die angefragte Empfehlung auszuliefern, den Dienst sicher zu
betreiben und die Genauigkeit der Vorhersagen zu messen.

### IP-Adresse und Protokolle

Bei jedem Abruf erhält der Server Ihre IP-Adresse; ohne sie kann er nicht antworten. Bevor er etwas
protokolliert, kürzt er sie: Bei IPv4 setzt er die letzten beiden der vier Blöcke auf 0, bei IPv6
behält er nur die ersten 32 Bit. Eine gekürzte Adresse kann unter Umständen noch auf einen Internetanschluss
oder eine kleine Gruppe von Anschlüssen hinweisen. Wir behandeln sie deshalb weiter als
personenbezogenes Datum und nennen sie „gekürzt“, nicht „anonymisiert“.

Ein Protokolleintrag enthält: den Zeitpunkt, die gekürzte IP-Adresse, die aufgerufene Adresse mit den
oben genannten Angaben (ein eigenes Netzentgelt ist darin durch einen Platzhalter ersetzt), den
Antwortstatus sowie Größe und Dauer der Antwort. Angaben zu Browser, Gerät oder App aus den
Kopfzeilen der Anfrage werden nicht protokolliert.

Wir nutzen die Protokolle, um den Betrieb zu sichern, Fehler zu finden und Missbrauch zu erkennen.
Sie werden nach 14 Tagen gelöscht; technisch bedingt kann ein Eintrag bis zu einen Tag länger
bestehen.

### Schutz vor Überlastung

Um den Dienst vor Überlastung zu schützen, zählt der Server die Abrufe der letzten Minute und wie
viele verschiedene Anfragen darunter waren, getrennt je Adressbereich (bei IPv4 die ersten drei der
vier Blöcke, bei IPv6 die ersten 48 Bit). Den Adressbereich und die Anfragen merkt er sich dafür nur
als Prüfsumme, nicht im Klartext; Region und eigenes Netzentgelt stehen also nicht neben der
Adresse. Diese Zählung liegt nur im Arbeitsspeicher, wird nicht auf einen Datenträger geschrieben
und etwa zwei Minuten nach Ihrem letzten Abruf verworfen.

### Eigenes Netzentgelt

Ihr eigenes Netzentgelt verwendet der Server nur, um die Antwort zu berechnen. Er speichert es in
keiner Datenbank und nicht im Protokoll. Ein Zwischenspeicher im Arbeitsspeicher, ohne Bezug zu Ihrer
IP-Adresse, beschleunigt gleiche Anfragen und geht spätestens beim nächsten Neustart des Dienstes
verloren.

### Prognose-Protokoll

Um zu messen, wie genau die Vorhersagen sind, speichert der Server für jedes vorhergesagte
Zeitfenster einmal die Vorhersage (CO₂-Intensität, Börsenpreis, Netzentgelt-Stufe) und später die
tatsächlich eingetretenen Werte, zusammen mit dem Zeitpunkt und der Region. Diese Einträge enthalten keine
IP-Adresse und keine Nutzer-, Geräte- oder Installationskennung; in der Summe lassen sie erkennen,
wann Abrufe stattfanden. Nach unserer Einschätzung lassen sie sich keiner Person zuordnen. Die
Datenbank betreibt Supabase (Supabase Pte. Ltd., 65 Chulia Street #38-02/03, OCBC Centre, Singapur
049513) in einem Rechenzentrum in der EU; für Zugriffe von Supabase aus Drittländern gelten
Standardvertragsklauseln der EU-Kommission. Eine Sicherungskopie liegt 14 Tage auf dem Server bei Hetzner. Die Einträge
selbst bewahren wir ohne Frist auf, weil sie die Grundlage der Genauigkeitsmessung sind.

### Datenquellen

Der Server bezieht Daten zum Strommix und zu Börsenpreisen von
[Energy-Charts](https://energy-charts.info/) (Fraunhofer ISE), von [SMARD.de](https://www.smard.de/)
(Bundesnetzagentur) und der [ENTSO-E Transparency Platform](https://transparency.entsoe.eu/). Dabei
übermittelt er keine Daten über Sie.

## 4. Diese Website

Diese Website wird über GitHub Pages bereitgestellt, einen Dienst der GitHub B.V. (Prins
Bernhardplein 200, 1097 JB Amsterdam, Niederlande) und der GitHub, Inc. (88 Colin P. Kelly Jr. St.,
San Francisco, CA 94107, USA). Beim Aufruf einer Seite verarbeitet GitHub Ihre IP-Adresse, um die
Seite auszuliefern; nach eigenen Angaben speichert GitHub sie zu Sicherheitszwecken. Eine
Speicherdauer nennt GitHub dafür nicht. Daten können dabei in die USA übermittelt werden; GitHub
stützt sich dafür auf das EU-U.S. Data Privacy Framework und auf Standardvertragsklauseln der
EU-Kommission. Einzelheiten:
[GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: unser berechtigtes Interesse an einer sicheren und
funktionsfähigen Website.

Die Website setzt keine Cookies, nutzt keine Analyse- oder Tracking-Werkzeuge und lädt keine
externen Schriften, Skripte oder Bilder. Es gibt kein Kontaktformular.

**Live-Demo:** Beim Öffnen der Seite „Demo“ ruft Ihr Browser die aktuellen Prognosewerte direkt von
unserem Server api.stromfenster.app ab. Keine andere Seite lädt etwas von diesem Server. Der Server
erhält dabei wie bei jedem Abruf Ihre IP-Adresse und behandelt sie, wie in Abschnitt 3 beschrieben
(gekürzt protokolliert, Löschung nach 14 Tagen). Es geht eine feste Anfrage ohne Netzbetreiber hin;
was Sie am Regler einstellen, bleibt in Ihrem Browser. Die Demo setzt keine Cookies und speichert
nichts in Ihrem Browser. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: unser berechtigtes
Interesse, die von Ihnen angeforderte Vorschau auszuliefern.

Die Website verlinkt auf externe Quellen (Energy-Charts, SMARD, ENTSO-E, Umweltbundesamt,
Electricity Maps). Für deren Seiten gelten deren eigene Datenschutzbestimmungen.

## 5. Kontakt per E-Mail oder Post

Wenn Sie an <a href="mailto:{{ b.email }}">{{ b.email }}</a> schreiben, verarbeiten wir Ihre
E-Mail-Adresse, Ihre Nachricht und die Angaben darin, um Ihnen zu antworten.

Die Nachricht landet in einem Postfach bei Google (Gmail; Google Ireland Limited, Gordon House,
Barrow Street, Dublin 4, Irland). Google verarbeitet die Nachrichten dabei nach eigenen Bedingungen
und kann sie auch in den USA verarbeiten; die Google LLC ist nach dem EU-U.S. Data Privacy Framework
zertifiziert.

Post an die in Abschnitt 1 genannte Anschrift nimmt für uns der Impressumservice Dein-Impressum
entgegen (Cremer u. Walther GbR, Lothringer Straße 17, 63450 Hanau), als unser Auftragsverarbeiter
nach Art. 28 DSGVO. Er darf die Sendungen öffnen und digitalisieren und leitet sie als Scan oder per
Post an uns weiter; danach archiviert oder vernichtet er sie.

Wir löschen Ihre Nachricht, sobald Ihr Anliegen erledigt ist, soweit keine gesetzliche
Aufbewahrungspflicht entgegensteht. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO: unser
berechtigtes Interesse, Anfragen zu beantworten.

## 6. Weitergabe

Daten erhalten nur die in dieser Erklärung genannten Dienstleister, und nur in dem dort beschriebenen
Umfang. Darüber hinaus geben wir Daten nur weiter, wenn wir gesetzlich dazu verpflichtet sind. Wir
verkaufen keine Daten und nutzen sie nicht für Werbung.

## 7. Sicherheit

Alle Verbindungen der App und dieser Website sind per HTTPS verschlüsselt. Den Server administriert
nur der Betreiber; die Anmeldung per SSH ist nur mit kryptografischem Schlüssel möglich.

## 8. Speicherdauer im Überblick

| Daten | Ort | Speicherdauer |
|---|---|---|
| Einstellungen der App | Ihr Gerät | bis Sie den App-Speicher leeren oder die App deinstallieren |
| Server-Protokolle (gekürzte IP-Adresse), auch bei der Live-Demo | Hetzner, Nürnberg | 14 Tage, technisch bedingt höchstens 15 |
| Zählung zum Schutz vor Überlastung | Arbeits&shy;speicher des Servers | etwa zwei Minuten nach dem letzten Abruf |
| Eigenes Netzentgelt (ohne IP-Adresse) | Arbeits&shy;speicher des Servers | spätestens bis zum nächsten Neustart des Dienstes |
| Prognose-Protokoll (ohne IP-Adresse und Kennung) | Supabase, EU | ohne Frist; Sicherungskopie 14 Tage |
| E-Mails | Postfach bei Google | bis Ihr Anliegen erledigt ist |
| Briefe | Impressum&shy;service, danach bei uns | bei uns bis Ihr Anliegen erledigt ist |
| Aufrufe dieser Website | GitHub | nach Angaben von GitHub, ohne genannte Frist |

## 9. Ihre Rechte

Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17),
Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Schreiben Sie dazu an
<a href="mailto:{{ b.email }}">{{ b.email }}</a>.

**Widerspruchsrecht (Art. 21 DSGVO):** Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f
DSGVO verarbeiten, können Sie dem jederzeit aus Gründen, die sich aus Ihrer besonderen Situation
ergeben, widersprechen. Schreiben Sie dazu an <a href="mailto:{{ b.email }}">{{ b.email }}</a>. Wir
verarbeiten die Daten dann nicht mehr, es sei denn, wir können zwingende schutzwürdige Gründe
nachweisen, die Ihre Interessen überwiegen, oder die Verarbeitung dient der Geltendmachung,
Ausübung oder Verteidigung von Rechtsansprüchen.

Weil der Server IP-Adressen nur gekürzt und ohne weitere Kennung protokolliert, können wir
Protokolleinträge in der Regel keiner bestimmten Person zuordnen (Art. 11 DSGVO). Nennen Sie uns
zusätzliche Angaben, etwa Ihre IP-Adresse und die Zeitpunkte Ihrer Abrufe, prüfen wir, ob wir
Einträge zuordnen können.

Sie haben außerdem das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77
DSGVO), insbesondere in dem Mitgliedstaat Ihres Aufenthaltsorts oder Arbeitsplatzes. Für uns
zuständig ist die [Landesbeauftragte für Datenschutz und Informationsfreiheit
Nordrhein-Westfalen](https://www.ldi.nrw.de/).

## 10. Freiwilligkeit, keine automatisierten Entscheidungen

Die Nutzung der App und der Website ist freiwillig. Ohne die Übermittlung Ihrer IP-Adresse kann die
App keine Empfehlung abrufen. Eine automatisierte Entscheidung im Sinne von Art. 22 DSGVO und
Profiling finden nicht statt.

## 11. Änderungen

Wir passen diese Erklärung an, wenn sich die App, der Server oder die Rechtslage ändern. Es gilt die
jeweils auf dieser Seite veröffentlichte Fassung.
