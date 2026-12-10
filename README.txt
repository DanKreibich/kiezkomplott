KIEZKOMPLOTT – Website-Ordner
==============================
Inhalt: index.html, impressum.html, datenschutz.html, fonts/

1) Formular per E-Mail empfangen (Web3Forms, kostenlos):
   - web3forms.com öffnen, E-Mail-Adresse eingeben, der Access Key kommt per Mail.
   - In index.html im Block CONFIG bei web3formsKey den Key eintragen.
   - Ohne Key öffnet sich beim Absenden die Mail-App (Fallback).

2) Echte Daten in index.html (Block CONFIG): WhatsApp-Nummer, optional Buchungslink.
3) impressum.html: Telefonnummer und USt-IdNr. ergänzen (gelb markiert) oder Zeile löschen.
4) Hochladen: Cloudflare -> Workers & Pages -> Create -> Pages -> Upload assets -> diesen Ordner.
   Danach unter Custom domains kiezkomplott.de verbinden.
