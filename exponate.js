// Inhalte des KI-Museums. Diese Datei kann die Lehrkraft bearbeiten.
// 8 Räume = die 8 Module des KI-Führerscheins. Raum 2 öffnet sich, wenn Raum 1 gelöst ist, usw.
// Nach Raum 8 kommt die Führerscheinprüfung (PRUEFUNG) und danach das Zertifikat der Schule.
// Pro Exponat: id (nur a-z, 0-9, -, überall einmalig), titel, farbe, motiv, text, merke,
// frage, antworten (genau 3), richtig (0, 1 oder 2), erklaerung,
// kiro (ein Satz, den Roboter Kiro beim Plakat sagt),
// spiel (optional: 'trainieren', 'echt-oder-ki', 'prompt-detektiv' oder 'prompt-werkstatt'),
// filme (optional: [{ titel, quelle, url, bis, zusatz }]: nur geprüfte deutsche Filme, "bis" = online bis, zusatz: true = langer Film),
//   Pro Film optional ein freiwilliges Film-Quiz (sperrt nichts):
//   quiz: { achte: 'Worauf die Kinder beim Schauen achten sollen', fragen: [{ frage, antworten: [...], richtig, erklaerung }] }
//   Fragen nur zu Dingen, die wirklich im Film vorkommen. Läuft der Film ab, Quiz mit entfernen.
// links (optional: [{ titel, url }]).
// Pro Raum: ziele = 2–4 Sätze "Ich kann …" (werden am Raumanfang und im Raum-Dialog gezeigt).
// Jeder Raum braucht mindestens 3 Exponate.
// Motive: netz, lernen, alltag, chat, bild, schule, prompt, check, waage, schloss, quelle, mensch,
//         herz, stimme, sprache, gesicht, karte, controller, arzt, blitz

export const MUSEUM = {
  titel: 'KI-Museum',
  schule: 'MS Absberggasse',
  // Urheber, wird im Museum angezeigt. Bei Nutzung oder Weitergabe bitte nennen (Lizenz CC BY 4.0).
  autor: 'Kamal Alyouzbashi',
  // Impressum (Offenlegung) und Kontakt. ENTWURF: vor dem Einsatz mit der Schulleitung abstimmen.
  // ort = Wohnort oder Sitz des Medieninhabers (leer lassen = wird nicht angezeigt), kontakt = Link oder E-Mail.
  impressum: {
    ort: '',
    kontakt: 'https://github.com/muhamedkamalalyouzbashi-stack/ki-museum/issues'
  },
  hinweis: 'Beispielinhalte für den Unterricht. Vor dem Einsatz von der Lehrkraft prüfen.',
  pruefwort: 'absberg-c6505d914638'
};

export const RAEUME = [
  {
    titel: 'Was ist KI?',
    untertitel: 'Raum 1 · Modul 1 des KI-Führerscheins',
    frage: 'Was ist künstliche Intelligenz?',
    lead: 'Lies, spiel und rätsle an jedem Plakat. Beantworte die Quizfrage richtig, dann geht das Licht an. Beim ersten Versuch gibt es drei Sterne.',
    // Lernziele: Was die Kinder nach diesem Raum können (Ich-Form, 2–4 Sätze)
    ziele: [
      'Ich kann erklären, was KI ist: ein Werkzeug, das aus Beispielen Muster erkennt.',
      'Ich kann Beispiele für KI in meinem Alltag nennen.',
      'Ich kann sagen, warum mir eine App bestimmte Videos vorschlägt.'
    ],
    plakat: 'Raum 1',
    wand: '#f3efe8',
    himmel: '#d9d2c6',
    exponate: [
      {
        id: 'was-ist-ki',
        kiro: 'Spoiler: Auch ich denke nicht wirklich. Ich rechne nur!',
        titel: 'Was ist KI?',
        farbe: '#ff6a3d',
        motiv: 'netz',
        text: 'Künstliche Intelligenz (KI) sind Computerprogramme, die Aufgaben lösen, für die Menschen normalerweise nachdenken müssen: Sprache verstehen, Bilder erkennen, Texte schreiben. Eine KI hat aber kein Bewusstsein und keine Gefühle. Sie erkennt Muster in sehr vielen Daten und rechnet aus, was am wahrscheinlichsten passt.',
        merke: 'KI ist ein Werkzeug, das Muster erkennt. Sie denkt und fühlt nicht wie ein Mensch.',
        frage: 'Welche Aussage über KI stimmt?',
        antworten: [
          'KI hat Gefühle wie ein Mensch.',
          'KI erkennt Muster in großen Datenmengen.',
          'KI weiß immer, was wahr ist.'
        ],
        richtig: 1,
        erklaerung: 'KI rechnet mit Mustern aus Daten. Gefühle und sicheres Wissen hat sie nicht.',
        filme: [
          {
            titel: 'Dennis und die KI: Was ist Künstliche Intelligenz?',
            quelle: 'Planet Schule (WDR)',
            url: 'https://www.planet-schule.de/thema/dennis-und-die-ki-was-ist-ki-100.html',
            bis: '1.5.2028'
          }
        ]
      },
      {
        id: 'ki-im-alltag',
        kiro: 'Wetten, du hast heute schon KI benutzt? Schau mal aufs Plakat.',
        titel: 'KI im Alltag',
        farbe: '#f4b400',
        motiv: 'alltag',
        text: 'KI steckt in vielen Dingen, die du jeden Tag nutzt: Videovorschläge auf YouTube oder TikTok, Gesichtserkennung beim Entsperren des Handys, Spamfilter im E-Mail-Postfach, Übersetzungs-Apps, Navigations-Apps und Sprachassistenten. Oft merkt man gar nicht, dass KI im Hintergrund arbeitet.',
        merke: 'Du nutzt KI wahrscheinlich schon jeden Tag, oft ohne es zu merken.',
        frage: 'Wo arbeitet KI oft im Hintergrund?',
        antworten: [
          'In einem Radiergummi.',
          'Bei Videovorschlägen in Apps.',
          'In einer Taschenlampe ohne Strom.'
        ],
        richtig: 1,
        erklaerung: 'Apps schlagen Videos mit KI vor: Sie lernen aus dem, was du anschaust.',
        filme: [
          {
            titel: 'PUR+: Was kann künstliche Intelligenz? (24 Min.)',
            zusatz: true,
            quelle: 'ZDFtivi',
            url: 'https://www.zdf.de/kinder/purplus/ki-was-kann-kuenstliche-intelligenz-100.html',
            bis: '25.1.2031'
          }
        ]
      },
      {
        id: 'empfehlungen',
        kiro: 'Jeder Like ist ein Trainingsbeispiel. Auch deiner!',
        titel: 'Warum sehe ich das?',
        farbe: '#e5487f',
        motiv: 'herz',
        text: 'Apps wie TikTok, YouTube oder Instagram zeigen dir Videos nicht zufällig. Eine KI merkt sich, was du anschaust, likest und wie lange du dranbleibst. Daraus berechnet sie, was dich wahrscheinlich noch länger in der App hält. So siehst du immer mehr vom Gleichen. Das nennt man Filterblase.',
        merke: 'Die Empfehlungs-KI lernt aus jedem Klick. Ihr Ziel ist deine Zeit in der App.',
        frage: 'Warum zeigt dir eine App immer mehr ähnliche Videos?',
        antworten: [
          'Weil es keine anderen Videos gibt.',
          'Weil die KI aus deinen Klicks lernt, was dich in der App hält.',
          'Weil deine Freunde das so eingestellt haben.'
        ],
        richtig: 1,
        erklaerung: 'Die KI lernt aus deinem Verhalten und zeigt dir mehr vom Gleichen.'
      },
      {
        id: 'gesichter',
        kiro: 'Ein Passwort kann man ändern. Ein Gesicht nicht!',
        titel: 'Gesichtserkennung',
        farbe: '#334155',
        motiv: 'gesicht',
        text: 'Viele Handys entsperren sich, wenn sie dein Gesicht sehen. Eine KI vergleicht dabei dein Gesicht mit gespeicherten Daten. Gesichtserkennung kann aber auch Menschen auf der Straße erkennen, ohne dass sie es merken. Darum sind Gesichtsdaten besonders schützenswert. In der EU schränkt das KI-Gesetz Gesichtserkennung im öffentlichen Raum stark ein.',
        merke: 'Dein Gesicht gehört zu deinen wertvollsten Daten. Überleg gut, wo du es verwendest.',
        frage: 'Warum sind Gesichtsdaten besonders heikel?',
        antworten: [
          'Weil man damit Menschen auch ohne ihr Wissen erkennen kann.',
          'Weil sich Gesichter jeden Tag komplett ändern.',
          'Weil Fotos immer unscharf sind.'
        ],
        richtig: 0,
        erklaerung: 'Ein Passwort kannst du ändern, dein Gesicht nicht. Darum ist es besonders schützenswert.'
      }
    ]
  },
  {
    titel: 'So funktioniert KI',
    untertitel: 'Raum 2 · Modul 2 des KI-Führerscheins',
    frage: 'Wie lernt eine KI?',
    lead: 'Lies, spiel und rätsle an jedem Plakat. Beantworte die Quizfrage richtig, dann geht das Licht an. Beim ersten Versuch gibt es drei Sterne.',
    // Lernziele: Was die Kinder nach diesem Raum können (Ich-Form, 2–4 Sätze)
    ziele: [
      'Ich kann beschreiben, wie eine KI aus Beispielen lernt.',
      'Ich kann erklären, warum ein Chatbot sicher klingt, auch wenn er sich irrt.',
      'Ich kann erklären, warum gute Daten für eine KI so wichtig sind.'
    ],
    plakat: 'Raum 2',
    wand: '#edf2f5',
    himmel: '#c9d6dd',
    exponate: [
      {
        id: 'wie-lernt-ki',
        kiro: 'Hier darfst du mich trainieren! Zeig mir Beispiele, dann rate ich.',
        spiel: 'trainieren',
        titel: 'Wie lernt eine KI?',
        farbe: '#2a9d8f',
        motiv: 'lernen',
        text: 'Eine KI lernt aus Beispielen, den Trainingsdaten. Zeigt man ihr tausende Fotos mit der Beschriftung „Katze“ oder „Hund“, passt sie ihre Rechenregeln so lange an, bis sie neue Fotos meistens richtig zuordnet. Sind die Beispiele schlecht oder einseitig, lernt die KI auch Fehler.',
        merke: 'Eine KI ist nur so gut wie die Daten, aus denen sie gelernt hat.',
        frage: 'Was braucht eine KI, um Katzen auf Fotos zu erkennen?',
        antworten: [
          'Viele Beispielfotos von Katzen und anderen Tieren.',
          'Eine Katze, die neben dem Computer sitzt.',
          'Nur ein einziges sehr scharfes Foto.'
        ],
        richtig: 0,
        erklaerung: 'KI lernt aus vielen Beispielen. Ein einzelnes Foto reicht nicht.'
      },
      {
        id: 'chatbots',
        kiro: 'Chatbots klingen schlau, aber manchmal erfinden sie Sachen.',
        titel: 'Wie Chatbots schreiben',
        farbe: '#7b61ff',
        motiv: 'chat',
        text: 'Chatbots wie ChatGPT, Gemini oder Claude sind Sprachmodelle. Sie haben aus riesigen Textmengen gelernt, welches Wort wahrscheinlich als nächstes kommt. So entstehen Antworten, die klug klingen. Manchmal erfinden sie aber Fakten, Zahlen oder Quellen und klingen dabei trotzdem sehr sicher. Das nennt man „Halluzinieren“.',
        merke: 'Ein Chatbot klingt sicher, auch wenn er sich irrt.',
        frage: 'Was bedeutet es, wenn ein Chatbot „halluziniert“?',
        antworten: [
          'Er stürzt ab und startet neu.',
          'Er erfindet Dinge, die nicht stimmen.',
          'Er zeigt bunte Bilder an.'
        ],
        richtig: 1,
        erklaerung: 'Halluzinieren heißt: Die KI erfindet Inhalte, die falsch sind, aber echt klingen.',
        filme: [
          {
            titel: 'Künstliche Intelligenz?! Manchmal echt dumm! (1 Min.)',
            quelle: 'logo! bei KiKA',
            url: 'https://www.kika.de/logo/extras/kuenstliche-intelligenz-manchmal-echt-dumm-100',
            bis: '20.5.2030'
          },
          {
            titel: 'Dennis und die KI: Was kann KI – jetzt und in Zukunft?',
            quelle: 'Planet Schule (WDR) · ab Klasse 7',
            url: 'https://www.planet-schule.de/thema/dennis-und-die-kuenstliche-intelligenz-was-kann-ki-104.html',
            bis: '24.4.2028'
          }
        ]
      },
      {
        id: 'navi',
        kiro: 'Wenn viele Handys im Schneckentempo fahren, weiß ich: Stau!',
        titel: 'Navi und Stau',
        farbe: '#f4b400',
        motiv: 'karte',
        text: 'Navigations-Apps wissen oft, wo Stau ist, bevor du ihn siehst. Viele Handys melden dafür, meist ohne Namen, wie schnell sie sich gerade bewegen. Eine KI wertet diese Daten aus und berechnet die schnellste Route. Sie lernt auch aus früheren Fahrten, wann es meistens voll ist. Trotzdem gilt: Schilder, Ampeln und Verkehrsregeln haben immer Vorrang.',
        merke: 'Navi-KI rechnet mit den Daten vieler Handys. Verkehrsregeln haben trotzdem Vorrang.',
        frage: 'Woher weiß eine Navi-App, wo Stau ist?',
        antworten: [
          'Sie rät einfach.',
          'Aus den Bewegungsdaten vieler Handys.',
          'Ein Mensch schaut auf jede Straße.'
        ],
        richtig: 1,
        erklaerung: 'Wenn viele Handys auf einer Straße langsam sind, erkennt die KI einen Stau.'
      }
    ]
  },
  {
    titel: 'Prompten',
    untertitel: 'Raum 3 · Modul 3 des KI-Führerscheins',
    frage: 'Wie schreibe ich gute Anweisungen?',
    lead: 'Lies, spiel und rätsle an jedem Plakat. Beantworte die Quizfrage richtig, dann geht das Licht an. Beim ersten Versuch gibt es drei Sterne.',
    // Lernziele: Was die Kinder nach diesem Raum können (Ich-Form, 2–4 Sätze)
    ziele: [
      'Ich kann einen Prompt mit den 4 W schreiben: Wer, Was, Wie, Für wen.',
      'Ich kann der KI eine passende Rolle geben.',
      'Ich kann eine Antwort durch Nachfragen verbessern.'
    ],
    plakat: 'Raum 3',
    wand: '#eff0fa',
    himmel: '#cfd2e8',
    exponate: [
      {
        id: 'gute-prompts',
        kiro: 'Je genauer du fragst, desto besser wird die Antwort. Werde Prompt-Detektiv!',
        spiel: 'prompt-detektiv',
        titel: 'Gute Fragen stellen',
        farbe: '#0f6fff',
        motiv: 'prompt',
        text: 'Was man einer KI schreibt, heißt Prompt. Je klarer der Prompt, desto besser die Antwort. Sag, was du willst, für wen und wie: „Erkläre mir Photosynthese in fünf Sätzen für die 2. Klasse Mittelschule, mit einem Beispiel.“ Passt die Antwort nicht, frag nach oder präzisiere.',
        merke: 'Ein guter Prompt sagt: Was? Für wen? Wie lang? In welcher Form?',
        frage: 'Welcher Prompt ist am besten?',
        antworten: [
          '„Photosynthese“',
          '„Erkläre Photosynthese in 5 Sätzen für 12-Jährige mit einem Beispiel.“',
          '„Mach was über Pflanzen.“'
        ],
        richtig: 1,
        erklaerung: 'Ziel, Zielgruppe, Länge und Beispiel machen den Prompt klar.',
        filme: [
          {
            titel: 'Team Timster: Wie funktioniert KI? Prompt erklärt (15 Min.)',
            zusatz: true,
            quelle: 'KiKA',
            url: 'https://www.kika.de/team-timster/videos/zweihundertsiebzehn-wie-funktioniert-ki-prompt-erklaert-100',
            bis: '13.9.2028'
          }
        ]
      },
      {
        id: 'rolle-geben',
        kiro: 'Sag mir, wer ich sein soll. Dann weiß ich, wie ich antworten soll!',
        titel: 'Die 4-W-Formel',
        spiel: 'prompt-werkstatt',
        farbe: '#7b61ff',
        motiv: 'mensch',
        text: 'Ein starker Prompt hat 4 W: Wer, Was, Wie und Für wen. Beim „Wer“ gibst du der KI eine Rolle: „Du bist ein geduldiger Mathe-Nachhilfelehrer.“ Beim „Was“ sagst du die Aufgabe, beim „Wie“ Länge und Form. Beim „Für wen“ sagst du, wer den Text liest: „Ich bin in der 2. Klasse und schreibe morgen eine Schularbeit.“',
        merke: 'Die 4 W eines guten Prompts: Wer? Was? Wie? Für wen?',
        frage: 'Welches W fehlt in diesem Prompt? „Erkläre Brüche in 5 Schritten für die 2. Klasse.“',
        antworten: [ 'Wer (die Rolle der KI)', 'Was (die Aufgabe)', 'Für wen (wer es liest)' ],
        richtig: 0,
        erklaerung: 'Was, Wie und Für wen sind drin. Es fehlt die Rolle, zum Beispiel „Du bist ein geduldiger Nachhilfelehrer.“'
      },
      {
        id: 'nachbessern',
        kiro: 'Meine erste Antwort ist nur ein Entwurf. Frag ruhig nach!',
        titel: 'Nachfragen erlaubt',
        farbe: '#2a9d8f',
        motiv: 'chat',
        text: 'Passt die Antwort nicht, gib nicht auf. Du kannst nachfragen: „Mach es kürzer.“ – „Erkläre es mit einem Beispiel aus dem Fußball.“ – „Schritt 3 habe ich nicht verstanden, erkläre ihn anders.“ So wird die Antwort Schritt für Schritt besser.',
        merke: 'Die erste Antwort ist ein Entwurf. Frag nach, bis sie passt.',
        frage: 'Die Erklärung der KI ist dir zu schwierig. Was machst du?',
        antworten: [
          'Aufgeben, KI funktioniert eben nicht.',
          'Nachfragen: „Erkläre es einfacher, mit einem Beispiel.“',
          'Die schwierige Antwort trotzdem abschreiben.'
        ],
        richtig: 1,
        erklaerung: 'Nachfragen ist erlaubt und erwünscht. So bekommst du eine Antwort, die zu dir passt.'
      }
    ]
  },
  {
    titel: 'KI als Helfer',
    untertitel: 'Raum 4 · Modul 4 des KI-Führerscheins',
    frage: 'Wie hilft mir KI beim Lernen?',
    lead: 'Lies, spiel und rätsle an jedem Plakat. Beantworte die Quizfrage richtig, dann geht das Licht an. Beim ersten Versuch gibt es drei Sterne.',
    // Lernziele: Was die Kinder nach diesem Raum können (Ich-Form, 2–4 Sätze)
    ziele: [
      'Ich kann KI zum Lernen nutzen: erst selbst denken, dann fragen, dann eigene Worte.',
      'Ich kann sagen, wann ich eine Übersetzung prüfen muss.',
      'Ich kann erklären, warum bei KI in der Medizin der Mensch entscheidet.'
    ],
    plakat: 'Raum 4',
    wand: '#eef6ef',
    himmel: '#cbdccd',
    exponate: [
      {
        id: 'lernen-mit-ki',
        kiro: 'Erst selbst denken, dann fragen. So lernst du wirklich was.',
        titel: 'Mit KI lernen',
        farbe: '#1f7a4d',
        motiv: 'schule',
        text: 'KI kann beim Lernen helfen: ein Thema einfacher erklären, Übungsfragen stellen oder Feedback zu deinem Text geben. Lass sie aber nicht deine Arbeit machen. Wer eine Hausübung nur kopiert, lernt nichts. Gute Regel: Zuerst selbst nachdenken, dann die KI fragen, dann das Ergebnis mit eigenen Worten aufschreiben.',
        merke: 'Erst selbst denken, dann KI fragen, dann eigene Worte.',
        frage: 'Welche Nutzung hilft dir beim Lernen am meisten?',
        antworten: [
          'Die KI schreibt die ganze Hausübung.',
          'Die KI stellt dir Übungsfragen zu deinem Thema.',
          'Du kopierst die Antwort, ohne sie zu lesen.'
        ],
        richtig: 1,
        erklaerung: 'Übungsfragen trainieren dein eigenes Wissen. Kopieren trainiert nichts.',
        filme: [
          {
            titel: 'KI bei Hausaufgaben: Nutzt oder schadet es? (2 Min.)',
            quelle: 'logo! bei KiKA',
            url: 'https://www.kika.de/logo/extras/ki-bei-hausaufgaben-nutzt-oder-schadet-es-100',
            bis: '21.1.2031'
          }
        ]
      },
      {
        id: 'uebersetzen',
        kiro: 'Ich verstehe nur Bahnhof? Wörtlich übersetzt klingt das komisch!',
        titel: 'Übersetzungs-Apps',
        farbe: '#2a9d8f',
        motiv: 'sprache',
        text: 'Übersetzungs-Apps haben aus Millionen übersetzten Texten gelernt. Sie helfen im Urlaub oder beim Verstehen fremder Texte. Schwierig sind Redewendungen, Witze, Dialekt und Fachwörter: „Ich verstehe nur Bahnhof“ heißt auf Englisch nicht „I only understand train station“. Gute Apps kennen viele solche Ausdrücke, irren sich aber trotzdem. Wichtige Texte sollte ein Mensch prüfen.',
        merke: 'Übersetzungs-KI ist praktisch. Bei Redewendungen und wichtigen Texten trotzdem prüfen.',
        frage: 'Wann macht eine Übersetzungs-App besonders oft Fehler?',
        antworten: [
          'Bei einfachen Wörtern wie „Hund“.',
          'Bei Redewendungen, Witzen und Dialekt.',
          'Nie, sie ist immer perfekt.'
        ],
        richtig: 1,
        erklaerung: 'Redewendungen kann man nicht Wort für Wort übersetzen. Das fällt KI schwer.'
      },
      {
        id: 'sprachassistent',
        kiro: 'Ich höre gut zu. Aber wohin geht eigentlich deine Stimme?',
        titel: 'Hey, Sprachassistent!',
        farbe: '#7b61ff',
        motiv: 'stimme',
        text: 'Sprachassistenten wie Siri, Alexa oder Google Assistant warten auf ein Startwort. Danach wird deine Stimme meistens an einen Server im Internet geschickt. Dort macht eine KI daraus Text, versteht die Frage und antwortet. Manchmal hört der Assistent ein Startwort, das gar keines war, und nimmt kurz auf. Mikrofon und gespeicherte Aufnahmen kann man in den Einstellungen verwalten.',
        merke: 'Sprachassistenten schicken deine Stimme oft ins Internet. Mikrofon und Aufnahmen kann man verwalten.',
        frage: 'Was passiert oft, nachdem du das Startwort gesagt hast?',
        antworten: [
          'Deine Stimme wird an einen Server geschickt und dort ausgewertet.',
          'Der Lautsprecher denkt selbst nach wie ein Mensch.',
          'Gar nichts, er speichert nie etwas.'
        ],
        richtig: 0,
        erklaerung: 'Die Auswertung passiert meistens auf Servern im Internet.'
      },
      {
        id: 'medizin',
        kiro: 'Ich kann Bilder vergleichen. Gesund machen kann ich dich nicht.',
        titel: 'KI in der Medizin',
        farbe: '#0e7490',
        motiv: 'arzt',
        text: 'In Spitälern hilft KI, Röntgenbilder und andere Aufnahmen auszuwerten. Sie hat an vielen Tausend Bildern gelernt, wie zum Beispiel ein Knochenbruch aussieht, und weist Ärztinnen und Ärzte auf Auffälligkeiten hin. Die Diagnose stellt aber ein Mensch. Und bei Gesundheitsfragen gilt: Ein Chatbot ersetzt keinen Arztbesuch.',
        merke: 'KI hilft Ärztinnen und Ärzten. Die Entscheidung trifft der Mensch.',
        frage: 'Du hast Bauchweh. Ein Chatbot nennt dir eine Krankheit. Was tust du?',
        antworten: [
          'Ich glaube dem Chatbot und nehme irgendein Medikament.',
          'Ich rede mit meinen Eltern und gehe wenn nötig zum Arzt.',
          'Ich frage noch drei andere Chatbots.'
        ],
        richtig: 1,
        erklaerung: 'Bei Gesundheit entscheidet eine Ärztin oder ein Arzt, nicht der Chatbot.',
        filme: [
          {
            titel: 'Dennis und die KI: Künstliche Intelligenz in der Medizin',
            quelle: 'Planet Schule (WDR) · ab Klasse 7',
            url: 'https://www.planet-schule.de/thema/dennis-und-die-kuenstliche-intelligenz-ki-und-medizin-102.html',
            bis: '24.4.2028'
          }
        ]
      }
    ]
  },
  {
    titel: 'Gefahren und Grenzen',
    untertitel: 'Raum 5 · Modul 5 des KI-Führerscheins',
    frage: 'Wo macht KI Fehler?',
    lead: 'Lies, spiel und rätsle an jedem Plakat. Beantworte die Quizfrage richtig, dann geht das Licht an. Beim ersten Versuch gibt es drei Sterne.',
    // Lernziele: Was die Kinder nach diesem Raum können (Ich-Form, 2–4 Sätze)
    ziele: [
      'Ich kann prüfen, ob ein Bild oder Video echt sein könnte, bevor ich es teile.',
      'Ich kann wichtige Fakten mit einer zweiten Quelle prüfen.',
      'Ich kann erklären, wie einseitige Daten zu unfairen Ergebnissen führen.',
      'Ich weiß, welche Daten ich nie in eine KI-App eingebe.'
    ],
    plakat: 'Raum 5',
    wand: '#f8efee',
    himmel: '#dfcdcb',
    exponate: [
      {
        id: 'ki-bilder',
        kiro: 'Erkennst du KI-Bilder? Probier das Spiel!',
        spiel: 'echt-oder-ki',
        titel: 'Bilder und Deepfakes',
        farbe: '#e5487f',
        motiv: 'bild',
        text: 'KI kann Bilder, Stimmen und Videos erzeugen, die echt aussehen. Gefälschte Videos von echten Menschen heißen Deepfakes. Prüfe deshalb: Wer hat das veröffentlicht? Stimmen Details wie Hände, Schrift oder Schatten? Berichten seriöse Medien darüber? Eine Bilder-Rückwärtssuche hilft, die Herkunft zu finden.',
        merke: 'Nicht alles, was echt aussieht, ist echt. Erst prüfen, dann teilen.',
        frage: 'Du siehst ein schockierendes Video eines Promis. Was machst du zuerst?',
        antworten: [
          'Sofort in alle Gruppen schicken.',
          'Quelle prüfen und nachsehen, ob seriöse Medien berichten.',
          'Einen wütenden Kommentar schreiben.'
        ],
        richtig: 1,
        erklaerung: 'Erst prüfen, dann teilen. So verbreitest du keine Fälschungen.',
        filme: [
          {
            titel: 'Was sind Deepfakes? (2 Min.)',
            quelle: 'logo! bei KiKA',
            url: 'https://www.kika.de/logo/extras/was-sind-deepfakes-112',
            bis: '7.1.2029'
          }
        ]
      },
      {
        id: 'fakten-pruefen',
        kiro: 'Vertrau mir nicht blind! Prüf wichtige Sachen nach.',
        titel: 'Fakten prüfen',
        farbe: '#d94f2b',
        motiv: 'check',
        text: 'Antworten einer KI können falsch, veraltet oder unvollständig sein. Prüfe wichtige Aussagen mit mindestens einer zweiten, verlässlichen Quelle: Schulbuch, Lexikon, seriöse Nachrichtenseite. Vorsicht bei Quellenangaben der KI: Manchmal gibt es die genannten Bücher oder Links gar nicht.',
        merke: 'Wichtige Fakten immer mit einer zweiten Quelle prüfen.',
        frage: 'Die KI nennt dir eine Quelle für dein Referat. Was tust du?',
        antworten: [
          'Die Quelle selbst öffnen und prüfen, ob es sie gibt.',
          'Einfach übernehmen, die KI wird es wissen.',
          'Die Quelle weglassen.'
        ],
        richtig: 0,
        erklaerung: 'KI erfindet manchmal Quellen. Prüf selbst, ob es sie gibt.'
      },
      {
        id: 'vorurteile',
        kiro: 'Wenn meine Beispiele einseitig sind, werde ich auch einseitig.',
        titel: 'Vorurteile in der KI',
        farbe: '#8a5a2b',
        motiv: 'waage',
        text: 'KI lernt aus Daten, die Menschen erstellt haben, und damit auch aus deren Vorurteilen. Zeigen Trainingsbilder zum Beispiel fast nur Männer als Ärzte, erzeugt die KI eher Bilder von Ärzten als von Ärztinnen. Das nennt man Bias (Verzerrung). Darum muss man Ergebnisse kritisch anschauen.',
        merke: 'Einseitige Daten führen zu einseitigen, manchmal unfairen Ergebnissen.',
        frage: 'Woher kommen Vorurteile (Bias) in einer KI?',
        antworten: [
          'Aus einseitigen Trainingsdaten.',
          'Die KI denkt sich absichtlich Vorurteile aus.',
          'Vom Bildschirm des Computers.'
        ],
        richtig: 0,
        erklaerung: 'Die KI übernimmt Muster aus ihren Daten, auch unfaire.'
      },
      {
        id: 'datenschutz',
        kiro: 'Psst! Adresse und Passwort gehören nicht in einen Chatbot.',
        titel: 'Deine Daten schützen',
        farbe: '#334155',
        motiv: 'schloss',
        text: 'Was du in eine KI eingibst, kann gespeichert und weiterverwendet werden. Gib deshalb keine persönlichen Daten ein: keine Adresse, keine Telefonnummer, keine Passwörter, keine Fotos von anderen Personen ohne deren Erlaubnis. Viele KI-Apps haben außerdem Altersgrenzen. Frag im Zweifel eine erwachsene Person.',
        merke: 'Keine persönlichen Daten und keine Fotos anderer in KI-Apps eingeben.',
        frage: 'Was darfst du ohne Bedenken in einen Chatbot eingeben?',
        antworten: [
          'Deine Adresse und Telefonnummer.',
          'Ein Foto deiner Freundin ohne zu fragen.',
          'Eine Frage zu einem Schulthema.'
        ],
        richtig: 2,
        erklaerung: 'Fragen zum Lernstoff sind in Ordnung. Persönliche Daten gehören nicht hinein.',
        filme: [
          {
            titel: '3 Tipps für sichere Chats mit KI (2 Min.)',
            quelle: 'logo! bei KiKA',
            url: 'https://www.kika.de/logo/extras/drei-tipps-fuer-sichere-chats-mit-ki-100',
            bis: '29.7.2031'
          }
        ]
      }
    ]
  },
  {
    titel: 'Urheberrecht',
    untertitel: 'Raum 6 · Modul 6 des KI-Führerscheins',
    frage: 'Wer hat das gemacht?',
    lead: 'Lies, spiel und rätsle an jedem Plakat. Beantworte die Quizfrage richtig, dann geht das Licht an. Beim ersten Versuch gibt es drei Sterne.',
    // Lernziele: Was die Kinder nach diesem Raum können (Ich-Form, 2–4 Sätze)
    ziele: [
      'Ich kann erklären, wem ein Bild oder Text gehört.',
      'Ich kann freie Bilder finden und die Quelle richtig angeben.',
      'Ich kann ein KI-Bild richtig kennzeichnen.'
    ],
    plakat: 'Raum 6',
    wand: '#f6f1e4',
    himmel: '#ddd3bb',
    exponate: [
      {
        id: 'urheberrecht',
        kiro: 'Wer etwas erschafft, dem gehört es. Auch dir!',
        titel: 'Wem gehört ein Werk?',
        farbe: '#e5487f',
        motiv: 'schule',
        text: 'Wer etwas Eigenes erschafft, ein Foto, ein Lied, einen Text oder eine Zeichnung, ist Urheberin oder Urheber. Das gilt automatisch. Andere dürfen das Werk nicht einfach kopieren oder als ihres ausgeben. In der Schule darfst du kurze Stellen verwenden, wenn du die Quelle angibst. Ob ein KI-Bild jemandem gehört, ist rechtlich noch nicht ganz geklärt. Klar ist: Es als eigene Arbeit auszugeben, ist unehrlich.',
        merke: 'Werke gehören ihren Urhebern. Quelle angeben und nichts Fremdes als eigenes ausgeben.',
        frage: 'Mia kopiert ein Foto aus dem Internet auf ihr Plakat und schreibt nichts dazu. Was fehlt?',
        antworten: [
          'Nichts, Fotos im Internet gehören allen.',
          'Die Quelle und die Erlaubnis (Lizenz).',
          'Ein lustiger Filter.'
        ],
        richtig: 1,
        erklaerung: 'Ohne Quelle und Lizenz darf man fremde Fotos nicht verwenden.'
      },
      {
        id: 'freie-bilder',
        kiro: 'CC0 heißt frei. CC BY heißt frei, aber mit Namen!',
        titel: 'Bilder, die du verwenden darfst',
        farbe: '#0f6fff',
        motiv: 'bild',
        text: 'Auf Seiten wie Wikimedia Commons gibt es Bilder mit freien Lizenzen. „CC0“ heißt: frei verwendbar. „CC BY“ heißt: frei verwendbar, wenn du den Namen der Urheberin oder des Urhebers angibst. So schreibst du es richtig: „Foto: Max Muster, Wikimedia Commons, Lizenz CC BY 4.0“. KI-Bilder kennzeichnest du so: „Bild erstellt mit Copilot. Prompt: …“',
        merke: 'CC0 = frei. CC BY = frei mit Namen. KI-Bilder immer kennzeichnen.',
        frage: 'Ein Foto hat die Lizenz „CC BY“. Was musst du tun?',
        antworten: [
          'Den Namen der Urheberin oder des Urhebers angeben.',
          'Gar nichts.',
          'Das Foto mit KI verändern, dann gehört es mir.'
        ],
        richtig: 0,
        erklaerung: 'BY heißt „von“: Du nennst, von wem das Bild ist.',
        filme: [
          {
            titel: 'KI-Kennzeichnungspflicht: Für wen sie gilt (1 Min.)',
            quelle: 'logo! bei KiKA',
            url: 'https://www.kika.de/logo/extras/ki-kennzeichnungspflicht-fuer-wen-sie-gilt-100',
            bis: '3.8.2031'
          }
        ],
        links: [ { titel: 'Wikimedia Commons: freie Bilder suchen', url: 'https://commons.wikimedia.org' } ]
      },
      {
        id: 'eigenes-bild',
        kiro: 'Erst fragen, dann posten. Das gilt für jedes Foto!',
        titel: 'Das Recht am eigenen Bild',
        farbe: '#334155',
        motiv: 'gesicht',
        text: 'Fotos von anderen Menschen veröffentlichst du nur mit deren Erlaubnis. Mit KI kann man Gesichter und Stimmen nachmachen. Gefälschte Bilder oder Stimmen von Mitschülerinnen und Mitschülern verletzen andere und können sogar strafbar sein.',
        merke: 'Fotos von anderen nur mit Erlaubnis. Keine Fakes von echten Menschen.',
        frage: 'Sara fotografiert ihre Freundin beim Turnen. Darf sie das Foto einfach posten?',
        antworten: [
          'Ja, wenn es ein schönes Foto ist.',
          'Nein, nur wenn die Freundin es erlaubt.',
          'Ja, wenn sie es vorher mit KI verändert.'
        ],
        richtig: 1,
        erklaerung: 'Jeder Mensch entscheidet selbst, ob ein Foto von ihm veröffentlicht wird.'
      },
      {
        id: 'ehrlich-bleiben',
        kiro: 'Ehrlich sein ist cool: Sag, wobei dir KI geholfen hat.',
        titel: 'Ehrlich mit KI arbeiten',
        farbe: '#b8860b',
        motiv: 'quelle',
        text: 'Wenn eine KI dir bei einer Arbeit geholfen hat, sag es offen, zum Beispiel: „Die Gliederung habe ich mit einem Chatbot erstellt und dann überarbeitet.“ Halte dich an die Regeln deiner Schule und Lehrkraft. Eine fremde oder KI-Arbeit als eigene abzugeben, ist unfair gegenüber allen anderen.',
        merke: 'KI-Hilfe angeben, Schulregeln beachten.',
        frage: 'Die KI hat dir beim Referat geholfen. Was ist fair?',
        antworten: [
          'Nichts sagen, merkt eh keiner.',
          'Angeben, wobei die KI geholfen hat.',
          'Behaupten, alles komplett allein gemacht zu haben.'
        ],
        richtig: 1,
        erklaerung: 'Ehrlich angeben, wobei die KI geholfen hat. So bleibt es fair.'
      }
    ]
  },
  {
    titel: 'Fair und ethisch',
    untertitel: 'Raum 7 · Modul 7 des KI-Führerscheins',
    frage: 'Was ist okay und was nicht?',
    lead: 'Lies, spiel und rätsle an jedem Plakat. Beantworte die Quizfrage richtig, dann geht das Licht an. Beim ersten Versuch gibt es drei Sterne.',
    // Lernziele: Was die Kinder nach diesem Raum können (Ich-Form, 2–4 Sätze)
    ziele: [
      'Ich weiß, was ich tue, wenn jemand mit KI gemobbt wird.',
      'Ich kann erklären, warum der Mensch entscheidet und nicht die KI.',
      'Ich kann erkennen, wenn ein Spiel mich zum Weiterspielen oder Kaufen bringen will.'
    ],
    plakat: 'Raum 7',
    wand: '#eef5f6',
    himmel: '#c7dadd',
    exponate: [
      {
        id: 'cybermobbing',
        kiro: 'Nicht teilen, Bescheid sagen, beistehen. So bist du stark!',
        titel: 'Cybermobbing mit KI',
        farbe: '#d94f2b',
        motiv: 'herz',
        text: 'Mit KI kann man peinliche Fake-Bilder machen, Nachrichten im Namen anderer schreiben oder Stimmen nachmachen. Das ist Cybermobbing. Es verletzt Menschen sehr und kann strafbar sein. Wenn du so etwas siehst: nicht weiterleiten und nicht liken. Mach einen Screenshot als Beweis, sag einem Erwachsenen Bescheid und melde den Inhalt. Und zeig der betroffenen Person, dass sie nicht allein ist.',
        merke: 'Nicht teilen, Bescheid sagen, melden, beistehen.',
        frage: 'In deiner Klassengruppe taucht ein peinliches KI-Bild von einem Mitschüler auf. Was ist richtig?',
        antworten: [
          'Weiterleiten, ist ja nur Spaß.',
          'Nicht teilen, einem Erwachsenen Bescheid sagen und melden.',
          'Ignorieren und niemandem etwas sagen.'
        ],
        richtig: 1,
        erklaerung: 'Wer nicht teilt und Hilfe holt, stoppt das Mobbing.'
      },
      {
        id: 'mensch-entscheidet',
        kiro: 'Ich mache Vorschläge. Entscheiden musst du!',
        titel: 'Der Mensch entscheidet',
        farbe: '#0e7490',
        motiv: 'mensch',
        text: 'KI kann Vorschläge machen, aber Verantwortung übernimmt sie nicht. Bei wichtigen Entscheidungen über Gesundheit, Noten, Geld oder Menschen muss ein Mensch prüfen und entscheiden. In der EU regelt seit 2024 ein eigenes KI-Gesetz (AI Act), wie KI eingesetzt werden darf. Viele Berufe verändern sich durch KI. Wer sie klug nutzen kann, ist im Vorteil.',
        merke: 'KI schlägt vor, der Mensch entscheidet und trägt die Verantwortung.',
        frage: 'Wer trägt die Verantwortung, wenn KI bei einer Entscheidung hilft?',
        antworten: [ 'Die KI selbst.', 'Niemand.', 'Der Mensch, der die KI nutzt und entscheidet.' ],
        richtig: 2,
        erklaerung: 'Die KI ist ein Werkzeug. Verantwortlich bleibt immer der Mensch.',
        filme: [
          {
            titel: 'Dennis und die KI: Darf Künstliche Intelligenz alles?',
            quelle: 'Planet Schule (WDR) · ab Klasse 7',
            url: 'https://www.planet-schule.de/thema/dennis-und-die-ki-ethik-100.html',
            bis: '23.4.2028'
          }
        ]
      },
      {
        id: 'games',
        kiro: 'Ich spiele gern mit! Aber manchmal will das Spiel dein Taschengeld.',
        titel: 'KI in Videospielen',
        farbe: '#ff6a3d',
        motiv: 'controller',
        text: 'In Videospielen steuert KI oft die Gegner und alle Figuren, die nicht von Menschen gespielt werden. Manche Spiele machen es leichter, wenn du oft verlierst. Viele Spiele werten auch aus, wie lange du spielst und was du kaufst. Dann tauchen Angebote genau dann auf, wenn du am ehesten etwas kaufst. Behalte deine Spielzeit und dein Geld im Blick.',
        merke: 'Spiele-KI macht Spiele spannend, kann aber auch zum Weiterspielen und Kaufen verleiten.',
        frage: 'Was kann eine KI in einem Spiel auch tun?',
        antworten: [
          'Dir genau dann ein Angebot zeigen, wenn du wahrscheinlich kaufst.',
          'Dein Zimmer aufräumen.',
          'Das Spiel für immer gratis machen.'
        ],
        richtig: 0,
        erklaerung: 'Spiele werten dein Verhalten aus. Darum: Spielzeit und Ausgaben im Blick behalten.'
      },
      {
        id: 'umwelt',
        kiro: 'Ich brauche Strom zum Rechnen. Ganz schön viel sogar!',
        titel: 'KI und Umwelt',
        farbe: '#1f7a4d',
        motiv: 'blitz',
        text: 'KI läuft auf riesigen Computern in Rechenzentren. Die brauchen viel Strom und oft auch Wasser zum Kühlen. Weil immer mehr Menschen KI nutzen, werden immer mehr Rechenzentren gebaut. KI kann der Umwelt aber auch helfen, zum Beispiel bei Wettervorhersagen oder beim Stromsparen. Gute Regel: KI nutzen, wenn sie dir wirklich hilft.',
        merke: 'KI braucht Strom und Wasser. Nutze sie, wenn sie dir wirklich hilft.',
        frage: 'Warum hat KI etwas mit der Umwelt zu tun?',
        antworten: [
          'Gar nicht, KI braucht keinen Strom.',
          'Rechenzentren für KI brauchen viel Strom und Wasser zum Kühlen.',
          'Weil KI im Wald wohnt.'
        ],
        richtig: 1,
        erklaerung: 'Rechenzentren brauchen viel Energie. Darum KI bewusst einsetzen.'
      }
    ]
  },
  {
    titel: 'Mein Führerschein-Code',
    untertitel: 'Raum 8 · Modul 8 des KI-Führerscheins',
    frage: 'Welche Regeln gelten für mich?',
    lead: 'Lies, spiel und rätsle an jedem Plakat. Beantworte die Quizfrage richtig, dann geht das Licht an. Beim ersten Versuch gibt es drei Sterne.',
    // Lernziele: Was die Kinder nach diesem Raum können (Ich-Form, 2–4 Sätze)
    ziele: [
      'Ich kann eigene KI-Regeln in Ich-Form schreiben: konkret und machbar.',
      'Ich weiß, wo ich Hilfe bekomme, wenn mich etwas belastet.'
    ],
    plakat: 'Raum 8',
    wand: '#fbf3dc',
    himmel: '#e3d6b0',
    exponate: [
      {
        id: 'gute-regeln',
        kiro: 'Deine Regeln, dein Führerschein. Schreib sie in der Ich-Form!',
        titel: 'So schreibst du eine gute Regel',
        farbe: '#1f7a4d',
        motiv: 'check',
        text: 'Dein Führerschein-Code sind deine eigenen Regeln für den Umgang mit KI. Eine gute Regel ist in der Ich-Form („Ich prüfe …“ statt „Man sollte …“), konkret (Was genau tust du?) und machbar (Kannst du sie wirklich einhalten?).',
        merke: 'Gute Regeln sind: Ich-Form, konkret, machbar.',
        frage: 'Welche Regel ist am besten?',
        antworten: [
          '„KI ist gefährlich.“',
          '„Man sollte vorsichtig sein.“',
          '„Ich prüfe wichtige Infos mit einer zweiten Quelle.“'
        ],
        richtig: 2,
        erklaerung: 'Diese Regel ist in der Ich-Form, konkret und machbar.'
      },
      {
        id: 'mein-code',
        kiro: 'Such dir die Regeln aus, die zu dir passen!',
        titel: 'Regeln zur Inspiration',
        farbe: '#b8860b',
        motiv: 'quelle',
        text: 'Ein paar Ideen für deinen Code: Ich denke zuerst selbst nach, dann frage ich die KI. Ich prüfe wichtige Infos mit einer zweiten Quelle. Meine privaten Daten und die von anderen bleiben privat. Ich sage ehrlich, wenn mir KI geholfen hat. Ich mache keine Fakes von echten Personen. Ich teile nichts, was ich nicht geprüft habe. Ich halte mich an Altersgrenzen und Schulregeln.',
        merke: 'Nimm die Regeln, die zu dir passen, und schreib sie in deinen eigenen Worten.',
        frage: 'Welche Regel passt zu einem guten KI-Führerschein?',
        antworten: [
          '„Ich teile nichts, was ich nicht geprüft habe.“',
          '„Ich gebe meine Adresse ein, damit die KI mich besser kennt.“',
          '„Ich lasse die KI meine Hausübung schreiben.“'
        ],
        richtig: 0,
        erklaerung: 'Erst prüfen, dann teilen: eine starke Regel für deinen Code.'
      },
      {
        id: 'hilfe-holen',
        kiro: 'Ich bin ein Roboter. Wenn dich etwas belastet, sprich mit einem Menschen!',
        titel: 'Hier bekommst du Hilfe',
        farbe: '#0e7490',
        motiv: 'stimme',
        text: 'Chatbots können sehr freundlich klingen. Sie sind aber keine echten Freundinnen oder Freunde. Wenn dich etwas beunruhigt, sprich mit einer Person, der du vertraust: Eltern, Lehrkraft oder Schulsozialarbeit. Kostenlos und rund um die Uhr erreichbar ist auch Rat auf Draht unter der Nummer 147.',
        merke: 'Wenn dich etwas belastet: mit einem Menschen reden. Rat auf Draht: 147.',
        frage: 'Dich beunruhigt etwas, das du online gesehen hast. Was hilft am meisten?',
        antworten: [
          'Nur mit einem Chatbot darüber reden.',
          'Mit einer Person reden, der ich vertraue, oder 147 anrufen.',
          'Es für mich behalten.'
        ],
        richtig: 1,
        erklaerung: 'Menschen, denen du vertraust, und Rat auf Draht (147) helfen dir wirklich.',
        filme: [
          {
            titel: 'KI als Freund? Teresa probiert’s aus (2 Min.)',
            quelle: 'logo! bei KiKA',
            url: 'https://www.kika.de/logo/extras/ki-als-freund-teresa-probierts-aus-100',
            bis: '2.7.2030'
          }
        ],
        links: [
          {
            titel: 'Rat auf Draht: Hilfe für Kinder und Jugendliche',
            url: 'https://www.rataufdraht.at'
          }
        ]
      }
    ]
  }
];

export const PRUEFUNG = {
  mindestens: 11,
  fragen: [
    {
      frage: 'Was ist KI?',
      antworten: [
        'Ein Programm, das aus sehr vielen Beispielen gelernt hat',
        'Ein Programm, das wirklich versteht und denkt wie ein Mensch',
        'Ein Programm, in das Menschen jede Antwort vorher eingetippt haben'
      ],
      richtig: 0
    },
    {
      frage: 'Welches Beispiel ist KI?',
      antworten: [ 'Ein Taschenrechner, der Wurzeln zieht', 'Eine Ampel, die jede Minute umschaltet', 'Die Gesichtserkennung am Handy' ],
      richtig: 2
    },
    {
      frage: 'Wie schreibt ein Chatbot seine Antworten?',
      antworten: [
        'Er kopiert immer eine fertige Antwort aus dem Internet',
        'Er sagt immer das nächste passende Wort voraus',
        'Er kennt die Wahrheit, weil alle Fakten in ihm gespeichert sind'
      ],
      richtig: 1
    },
    {
      frage: '„Müll rein, Müll raus“ bedeutet:',
      antworten: [
        'Unhöfliche Fragen führen zu unhöflichen Antworten',
        'Schlechte Trainingsdaten führen zu schlechten Ergebnissen',
        'Alte Computer liefern schlechtere KI-Antworten'
      ],
      richtig: 1
    },
    {
      frage: 'Was gehört NICHT zu den 4 W eines guten Prompts?',
      antworten: [ 'Für wen', 'Wie', 'Wann' ],
      richtig: 2
    },
    {
      frage: 'Welcher Prompt ist am besten?',
      antworten: [
        '„Du bist Nachhilfelehrerin. Erkläre mir in 5 Schritten mit Beispiel, wie man Brüche kürzt. Ich bin in der 2. Klasse.“',
        '„Du bist ein Mathe-Profi. Schreib mir alles, was es über Brüche gibt, so lang wie möglich.“',
        '„Brüche kürzen 2. Klasse schnell bitte“'
      ],
      richtig: 0
    },
    {
      frage: 'Die erste Antwort der KI passt nicht. Was tust du?',
      antworten: [
        'Genau dieselbe Frage noch einmal stellen',
        'Eine andere KI fragen und deren Antwort ungeprüft nehmen',
        'Nachfragen und genauer beschreiben, was ich brauche'
      ],
      richtig: 2
    },
    {
      frage: 'Welche KI-Nutzung bei einer Hausübung ist „rot“?',
      antworten: [
        'Mir eine Matheregel noch einmal anders erklären lassen',
        'Feedback auf meinen selbst geschriebenen Text holen',
        'Den Aufsatz von der KI schreiben lassen und ein paar Wörter ändern'
      ],
      richtig: 2
    },
    {
      frage: 'Was ist eine „Halluzination“ bei KI?',
      antworten: [
        'Die KI versteht eine Frage wegen eines Tippfehlers falsch',
        'Die KI erfindet Fakten und klingt dabei ganz sicher',
        'Die KI lügt absichtlich, weil sie dich täuschen will'
      ],
      richtig: 1
    },
    {
      frage: 'Welche Information gibst du niemals in einen Prompt ein?',
      antworten: [ 'Meine Adresse und Telefonnummer', 'Das Thema meiner Hausübung', 'In welche Klasse ich gehe' ],
      richtig: 0
    },
    {
      frage: 'Du siehst ein unglaubliches Video. Was ist die wichtigste Frage?',
      antworten: [
        'Woher kommt es, und berichten seriöse Medien darüber?',
        'Wie viele Leute haben es schon geteilt?',
        'Ist das Bild scharf und sieht es echt aus?'
      ],
      richtig: 0
    },
    {
      frage: 'Eine KI zeigt bei „Zeichne eine Chefin oder einen Chef“ fast immer Männer im Anzug. Das nennt man:',
      antworten: [ 'Halluzination', 'Deepfake', 'Bias' ],
      richtig: 2
    },
    {
      frage: 'Wie kennzeichnest du ein KI-Bild richtig?',
      antworten: [
        'Nur mein Name darunter, weil ich den Prompt geschrieben habe',
        '„Bild erstellt mit Copilot“ und den Prompt dazu',
        'Gar nicht, wenn ich es danach selbst bearbeitet habe'
      ],
      richtig: 1
    },
    {
      frage: 'Darfst du ein Foto deiner Freundin posten, ohne sie zu fragen?',
      antworten: [
        'Ja, wenn mein Profil privat ist',
        'Ja, wenn ich ihr Gesicht vorher mit KI verändere',
        'Nein, nur mit ihrer Erlaubnis'
      ],
      richtig: 2
    },
    {
      frage: 'Jemand teilt ein peinliches KI-Bild von einem Mitschüler. Was ist richtig?',
      antworten: [
        'Nicht teilen, einem Erwachsenen Bescheid sagen und melden',
        'Nicht teilen, aber niemandem etwas sagen, um keinen Ärger zu bekommen',
        'Es dem Mitschüler weiterschicken, damit er Bescheid weiß'
      ],
      richtig: 0
    }
  ],
  // Teil 2: Praxis. Bestanden mit mindestens "mindestens" richtigen Aufgaben UND einer eigenen Regel in Ich-Form.
  // Pro Aufgabe: frage, antworten (Liste von { text, rueckmeldung }), richtig (Nummer ab 0).
  praxis: {
    mindestens: 2,
    aufgaben: [
      {
        titel: 'Prompt verbessern',
        frage: 'Lena (12) braucht für ihr Referat eine einfache Erklärung, wie ein Vulkan ausbricht. Ihr Prompt lautet: „Schreib was über Vulkane.“ Welche Verbesserung ist am besten?',
        antworten: [
          { text: '„Schreib mir mein Referat über Vulkane, mit Einleitung und Schluss.“', rueckmeldung: 'Jetzt macht die KI Lenas Arbeit. Das ist bei der Ampel rot.' },
          { text: '„Erkläre ganz genau und ausführlich alles über Vulkane.“', rueckmeldung: 'Es fehlt „Für wen“ und „Wie lang“. Die Antwort wird lang und schwierig.' },
          { text: '„Du bist Erdkunde-Lehrerin. Erkläre in 5 kurzen Sätzen für eine 12-Jährige, wie ein Vulkan ausbricht, mit einem Beispiel.“', rueckmeldung: 'Alle 4 W sind drin: Wer, Was, Wie, Für wen.' },
          { text: '„Ich heiße Lena Huber, wohne in der Hauptstraße 5 und brauche was über Vulkane.“', rueckmeldung: 'Private Daten gehören nie in einen Prompt, und die Aufgabe ist immer noch unklar.' }
        ],
        richtig: 2
      },
      {
        titel: 'Quelle prüfen',
        frage: 'Ein Chatbot schreibt dir: „Laut einer Studie aus dem Jahr 2025 schauen 9 von 10 Kindern jeden Tag 5 Stunden Videos.“ Du willst das in deinem Referat verwenden. Was ist der beste nächste Schritt?',
        antworten: [
          { text: 'Übernehmen, denn eine Studie wird genannt.', rueckmeldung: 'KI erfindet manchmal Studien und Zahlen, die echt klingen (Halluzination).' },
          { text: 'Den Chatbot fragen: „Stimmt das wirklich?“', rueckmeldung: 'Die KI kann sich selbst nicht zuverlässig prüfen. Sie sagt oft einfach „Ja“.' },
          { text: 'Die Studie selbst suchen (seriöse Webseite, Schulbuch, Lehrkraft). Findest du sie nicht, lässt du die Zahl weg.', rueckmeldung: 'Wichtige Fakten mit einer zweiten, echten Quelle prüfen.' },
          { text: 'Die Zahl ein bisschen abrunden, dann stimmt sie eher.', rueckmeldung: 'Eine erfundene Zahl wird durch Runden nicht richtig.' }
        ],
        richtig: 2
      },
      {
        titel: 'Fair handeln',
        frage: 'Deine Freundin will mit einer KI-App ein lustiges Video machen, in dem euer Lehrer ein Lied singt, mit seinem Gesicht und seiner Stimme. Sie will es in die Klassengruppe schicken. Was ist richtig?',
        antworten: [
          { text: 'Das ist okay, wenn sie „mit KI gemacht“ darunterschreibt.', rueckmeldung: 'Kennzeichnen reicht nicht. Gesicht und Stimme einer echten Person nachmachen braucht ihre Erlaubnis.' },
          { text: 'Nicht ohne Erlaubnis des Lehrers. Gesicht und Stimme nachzumachen kann ihn verletzen und ist ohne Erlaubnis nicht erlaubt.', rueckmeldung: 'Recht am eigenen Bild und Fairness-Check: Respekt.' },
          { text: 'Das ist okay, wenn sie es nach einem Tag wieder löscht.', rueckmeldung: 'Was einmal geteilt ist, kann weitergeleitet werden. Löschen hilft dann nicht mehr.' },
          { text: 'Das ist okay, solange der Lehrer es nicht sieht.', rueckmeldung: 'Heimlich macht es nicht fair. Es bleibt ein Fake von einer echten Person.' }
        ],
        richtig: 1
      }
    ]
  }
};

// KI-Wörterbuch: schwere Wörter einfach erklärt (Knopf „📖 Wörter“ beim Plakat und in der Raumübersicht).
// Pro Eintrag: wort, erklaerung (1–2 kurze Sätze). Die Reihenfolge im Museum ist alphabetisch.
export const WOERTERBUCH = [
  { wort: 'Künstliche Intelligenz (KI)', erklaerung: 'Computerprogramme, die aus sehr vielen Beispielen Muster lernen. Sie denken und fühlen nicht wie ein Mensch.' },
  { wort: 'Trainingsdaten', erklaerung: 'Die Beispiele, aus denen eine KI lernt. Sind sie schlecht oder einseitig, macht die KI Fehler.' },
  { wort: 'Algorithmus', erklaerung: 'Eine genaue Schritt-für-Schritt-Anleitung, die ein Computer befolgt. Wie ein Kochrezept.' },
  { wort: 'Empfehlungs-KI', erklaerung: 'KI, die dir Videos, Lieder oder Produkte vorschlägt. Sie lernt aus jedem Klick und will, dass du lange in der App bleibst.' },
  { wort: 'Chatbot', erklaerung: 'Ein Programm, mit dem man schreiben kann wie mit einem Menschen. Es sagt immer das nächste passende Wort voraus.' },
  { wort: 'Prompt', erklaerung: 'Deine Anweisung oder Frage an die KI. Ein guter Prompt sagt: Wer, Was, Wie und Für wen.' },
  { wort: 'Halluzination', erklaerung: 'Die KI erfindet etwas und klingt dabei ganz sicher. Darum wichtige Fakten immer prüfen.' },
  { wort: 'Deepfake', erklaerung: 'Ein mit KI gefälschtes Bild, Video oder eine gefälschte Stimme, die echt wirkt.' },
  { wort: 'Bias', erklaerung: 'Eine Verzerrung, ein Vorurteil. Die KI übernimmt es aus einseitigen Daten und behandelt dann manche Menschen unfair.' },
  { wort: 'Persönliche Daten', erklaerung: 'Alles, was zeigt, wer du bist: Name, Adresse, Telefonnummer, Passwort, Fotos. Sie gehören nicht in eine KI-App.' },
  { wort: 'Quelle', erklaerung: 'Woher eine Information stammt. Eine gute Quelle zeigt, wer etwas geschrieben hat und wann.' },
  { wort: 'Urheberrecht', erklaerung: 'Wer ein Bild, ein Lied oder einen Text macht, dem gehört das Werk. Andere dürfen es nur mit Erlaubnis nutzen.' },
  { wort: 'Creative Commons (CC)', erklaerung: 'Freigaben, mit denen Urheber ihre Werke teilen. CC0 heißt: frei nutzbar. CC BY heißt: frei, aber den Namen nennen.' },
  { wort: 'Cybermobbing', erklaerung: 'Wenn jemand im Internet oder am Handy immer wieder fertiggemacht wird, zum Beispiel mit peinlichen Bildern.' },
  { wort: 'Sprachassistent', erklaerung: 'Ein Programm, das auf deine Stimme hört und antwortet. Oft schickt es deine Aufnahme ins Internet.' }
];
