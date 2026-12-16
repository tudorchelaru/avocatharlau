import type { Article } from "../articles";

export const PLECAREA_CU_COPILUL_ARTICLE: Article = {
  slug: "plecarea-cu-copilul-in-strainatate-fara-acordul-celuilalt-parinte",
  title: "Plecarea cu copilul în străinătate fără acordul celuilalt părinte",
  category: "Dreptul familiei",
  status: "published",
  date: "2026-10-12",
  updated: "2026-12-16",
  authorSlug: "avocat-andreea-chelaru",
  summary: "Ce se întâmplă dacă pleci în vacanță, vrei să te muți sau copilul nu se întoarce la data stabilită?",
  tags: ["Minori", "Acordul părinților", "Răpire internațională", "Convenția de la Haga", "Dreptul familiei"],
  sections: [
    {
      id: "poti-pleca-fara-acord",
      title: "Ce au convenit părinții înainte de plecare?",
      paragraphs: [
        "Un părinte își poate da acordul pentru două săptămâni de vacanță, deși nu este de acord ca fiul sau fiica lui să locuiască în altă țară.",
        "Problemele apar când un părinte pleacă cu copilul „pentru o vacanță” și nu se mai întoarce, sau când își mută reședința în altă țară fără să întrebe pe nimeni. În astfel de cazuri, situația poate fi tratată ca răpire internațională de copii, cu consecințe civile și, în anumite condiții, penale.",
      ],
    },
    {
      id: "vacanta-mutare-nereintoarcere",
      title: "Ce diferență există între o vacanță și o mutare?",
      table: {
        head: ["Situație", "Ce trebuie verificat", "Ce probleme pot apărea"],
        rows: [
          ["Vacanță scurtă cu un părinte", "De regulă, declarația autentificată a celuilalt părinte și documentul de călătorie al copilului", "Probleme la frontieră sau cu transportatorul, conflict între părinți"],
          ["Mutare definitivă în străinătate", "Dacă mutarea afectează drepturile celuilalt părinte, acordul lui prealabil sau o hotărâre a instanței", "Mutare ilicită, cerere de întoarcere a copilului"],
          ["Nereîntoarcere după vacanță", "Acord pentru prelungirea șederii sau o hotărâre judecătorească", "Posibilă reținere ilicită în sensul Convenției de la Haga"],
        ],
      },
      after: ["Dacă schimbarea locuinței copilului afectează exercitarea autorității părintești sau a altor drepturi părintești, este necesar acordul prealabil al celuilalt părinte. În caz de neînțelegere decide instanța de tutelă, în interesul superior al copilului."],
      sources: [{ label: "Codul civil, art. 497", url: "https://www.codulcivil.ro/art-497-schimbarea-locuintei-copilului/" }],
    },
    {
      id: "iesirea-minorului-din-tara",
      title: "Ieșirea minorului din țară și acordul celuilalt părinte",
      paragraphs: ["Pentru un minor cetățean român care pleacă din România cu un singur părinte, regula este să aibă un document de călătorie valabil, iar părintele însoțitor să prezinte declarația autentificată a celuilalt părinte. Condițiile legale se aplică și pentru călătoriile în spațiul Schengen."],
      items: [
        "**Declarația** poate acoperi mai multe călătorii, pe o perioadă de cel mult 3 ani de la întocmire. În România, declarația se autentifică la notar. Pentru actele întocmite în străinătate verifică formalitățile consulare, de apostilare sau de supralegalizare aplicabile.",
        "**Există excepții.** De exemplu, părintele care exercită singur autoritatea părintească în baza unei hotărâri definitive prezintă hotărârea, iar părintele supraviețuitor dovedește decesul celuilalt. Verifică exact ce scrie în hotărâre despre autoritatea părintească, separat de locuința copilului.",
        "**Dacă minorul merge în țara unde are domiciliul sau reședința**, declarația nu este necesară în condițiile art. 30 alin. (6¹). Pregătește dovada domiciliului ori a reședinței și a destinației călătoriei.",
        "**Pașaportul și călătoria** sunt chestiuni distincte. Dacă părinții nu se înțeleg, se poate cere instanței să soluționeze neînțelegerea. Verifică dacă hotărârea acoperă eliberarea pașaportului, plecarea din țară sau ambele.",
      ],
      sources: [
        { label: "Legea nr. 248/2005, art. 17, 30 și 31", url: "https://legislatie.juridice.ro/act/fd45ffa04ca5" },
        { label: "Poliția de Frontieră – condiții de călătorie", url: "https://www.politiadefrontiera.ro/ro/main/i-conditii-de-calatorie-pentru-cetatenii-romani-minori-36578.html" },
        { label: "Forma declarației", url: "https://www.politiadefrontiera.ro/ro/main/pg-continutul-si-forma-declaratiei-168.html" },
      ],
    },
    {
      id: "rapire-internationala-de-copii",
      title: "Când devine răpire internațională de copii",
      paragraphs: [
        "Convenția de la Haga din 1980 privește înapoierea copiilor sub 16 ani. Trebuie verificat dacă se aplică între statul reședinței obișnuite a copilului și statul în care se află acum. În relațiile dintre statele UE participante se aplică și Regulamentul (UE) 2019/1111. Danemarca nu participă la acest regulament.",
        "Pentru a stabili dacă deplasarea sau reținerea este ilicită, se verifică drepturile privind încredințarea potrivit legii statului în care copilul avea reședința obișnuită imediat înainte. Aceste drepturi trebuie să fi fost încălcate și să fi fost exercitate efectiv sau să fi fost exercitate dacă nu intervenea deplasarea ori reținerea.",
      ],
      items: [
        "**Vacanța se poate transforma într-o reținere ilicită.** Dacă plecarea a fost acceptată, dar copilul nu se mai întoarce, data reținerii ilicite poate fi diferită de data plecării.",
        "**Cum se calculează anul din art. 12?** Contează cât timp a trecut între deplasarea sau reținerea ilicită și începerea procedurii în fața autorității judiciare ori administrative competente din statul unde se află copilul. Simplul contact cu un avocat nu pornește procedura.",
        "**Dacă a trecut mai puțin de un an**, regula este înapoierea imediată, sub rezerva excepțiilor din Convenție. Și după un an regula rămâne înapoierea, însă se poate dovedi că minorul s-a integrat în noul mediu. Împlinirea unui an nu închide automat procedura.",
        "**Alte excepții** pot privi acordul sau acceptarea ulterioară, riscul grav de pericol fizic ori psihic sau de a pune copilul într-o situație intolerabilă și opoziția unui copil suficient de matur. Instanța apreciază probele. Hotărârea de înapoiere nu decide fondul încredințării.",
      ],
      sources: [
        { label: "Convenția de la Haga, art. 3–4, 12–13 și 19", url: "https://www.hcch.net/en/instruments/conventions/full-text/?cid=24" },
        { label: "Legea nr. 369/2004", url: "https://legeaz.net/monitorul-oficial-145-2023/lege-369-2004" },
        { label: "Regulamentul (UE) 2019/1111", url: "https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX%3A32019R1111" },
        { label: "Codul penal, art. 379", url: "https://penal.ro/codul-penal/articolul/379" },
      ],
    },
    {
      id: "parintele-ramas-fara-copil",
      title: "Ce poți face dacă celălalt părinte nu aduce copilul înapoi?",
      paragraphs: ["Timpul contează mult, așa că acționează în primele zile."],
      ordered: true,
      items: [
        "**Documentează situația.** Păstrează mesaje, bilete de avion, capturi de ecran și orice dovadă că nu ai fost de acord cu plecarea sau cu nereîntoarcerea.",
        "**Adună actele relevante.** Certificatul de naștere al copilului, hotărârea de divorț sau de stabilire a custodiei (dacă există), dovada reședinței obișnuite.",
        "**Contactează un avocat** specializat în dreptul familiei, de preferat cu experiență în cazuri internaționale.",
        "**Poți sesiza Ministerul Justiției**, autoritatea centrală din România pentru aplicarea Convenției de la Haga. Ministerul poate transmite cererea de întoarcere către autoritatea din țara unde se află copilul.",
        "**Verifică sesizarea autorității competente din statul unde se află copilul.** Poți sesiza și direct autoritățile competente, potrivit art. 29 din Convenție.",
        "**Nu recurge la măsuri de forță.** Nu încerca să iei copilul singur din altă țară. Poate agrava situația și te poate afecta în proces.",
      ],
    },
    {
      id: "cum-pleci-legal-cu-copilul",
      title: "Dacă vrei să pleci cu copilul: cum faci legal",
      paragraphs: ["Verifică dacă acordul celuilalt părinte acoperă scopul și durata șederii pe care o planifici."],
      ordered: true,
      items: [
        "**Discută cu celălalt părinte** și încearcă să obții acordul pentru mutare, cu detalii despre locuință, școală și program de vizită.",
        "**Documentează acordul pentru mutare** și verifică separat ce formalități sunt necesare pentru călătorie și pentru stabilirea locuinței.",
        "**Dacă refuză,** cere instanței să se pronunțe asupra mutării sau asupra locuinței copilului.",
        "**Propune un program de vizită realist,** inclusiv comunicare video și vacanțe petrecute în România.",
        "**Nu pleca pe ascuns** și nu amâna întoarcerea fără acord. Ar putea fi tratat ca răpire internațională și ți-ar putea slăbi poziția în instanță.",
      ],
    },
    {
      id: "greseli-frecvente",
      title: "Greșeli frecvente",
      items: [
        "**Pleci „doar pentru vacanță”** și decizi apoi să rămâi, fără acord.",
        "**Crezi că „sunt mama/tata, am dreptul”** să decizi singur. Autoritatea părintească se exercită, în general, de ambii părinți.",
        "**Aștepți luni întregi** înainte de a face o cerere. Timpul scurs poate fi folosit împotriva ta.",
        "**Nu păstrezi dovezi** ale acordului sau ale refuzului.",
        "**Depui cereri în mai multe țări** în același timp, fără o strategie coordonată cu un avocat.",
      ],
    },
    {
      id: "ajutor-situatie-urgenta",
      title: "Ce informații să ai la îndemână?",
      paragraphs: ["Notează unde locuia copilul înainte de plecare, când a plecat, ce ați convenit despre întoarcere și când ai aflat că planurile s-au schimbat. Păstrează mesajele în care ați discutat aceste lucruri."],
      note: "Acest articol are caracter informativ și nu reprezintă consultanță juridică.",
      links: [
        { label: "Asistență în dreptul familiei", url: "/familie" },
      ],
    },
  ],
  faqs: [
    { question: "Pot călători cu copilul în vacanță fără acordul celuilalt părinte?", answer: "Pentru un minor român care iese din România cu un singur părinte, regula este declarația autentificată a celuilalt. Excepțiile depind de situație și se dovedesc cu documente." },
    { question: "Ce se întâmplă dacă celălalt părinte a plecat cu copilul fără acordul meu?", answer: "Verifică dacă sunt îndeplinite condițiile pentru o cerere de înapoiere în temeiul Convenției de la Haga. Contactează cât mai repede un avocat și Autoritatea Centrală." },
    { question: "Contează dacă suntem căsătoriți sau divorțați?", answer: "Ambii părinți au, în principiu, drepturi și obligații față de copil, indiferent de starea civilă. Hotărârea de divorț sau de stabilire a locuinței copilului poate stabili reguli mai precise." },
    { question: "În cât timp trebuie să acționez?", answer: "Acționează cât mai repede. După un an de la deplasarea sau reținerea ilicită, se poate invoca și integrarea copilului în noul mediu. Procedura de înapoiere poate fi inițiată și atunci." },
    { question: "Poate copilul să decidă unde vrea să locuiască?", answer: "Instanța ascultă copilul, în funcție de vârsta și maturitatea lui, dar decizia finală rămâne la instanță, în interesul superior al copilului." },
    { question: "Pot fi acuzat penal?", answer: "Art. 379 din Codul penal privește inclusiv reținerea copilului de către un părinte fără consimțământul celuilalt părinte sau al persoanei căreia i-a fost încredințat potrivit legii. Răspunderea penală se analizează separat de procedura civilă de înapoiere." },
  ],
};
