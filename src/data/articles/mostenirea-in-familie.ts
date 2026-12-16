import type { Article } from "../articles";

export const MOSTENIREA_IN_FAMILIE_ARTICLE: Article = {
  slug: "mostenirea-in-familie-drepturi-termene-conflicte",
  title: "Cum se împarte moștenirea când frații nu se înțeleg?",
  category: "Drept civil",
  status: "published",
  date: "2026-10-12",
  updated: "2026-12-16",
  authorSlug: "avocat-roxana-chiperi",
  summary: "Unul dintre frați vrea să păstreze casa părintească, iar ceilalți vor să o vândă. Ce se poate stabili la notar și când se ajunge în instanță?",
  tags: ["Moștenire", "Succesiune", "Partaj", "Rezervă succesorală", "Testament"],
  sections: [
    {
      id: "mostenire-si-dispute-intre-frati",
      title: "Cât îi revine fiecăruia din casa părintească?",
      paragraphs: [
        "Să presupunem că tatăl tău a murit și că locuința îi aparținea în întregime. Singurii moștenitori sunt mama ta, tu și fratele tău. Toți trei ați acceptat moștenirea și nu există testament sau donații. Mama primește un sfert, iar voi împărțiți egal celelalte trei sferturi. Fiecărui copil îi revin **3/8 din casă**.",
        "Dacă părinții dețineau deja câte jumătate din casă, calculul se schimbă. Se împarte doar jumătatea tatălui. Mama își păstrează jumătatea și mai moștenește 1/8 din casă. Ea va avea în total 5/8, iar fiecare copil câte 3/16.",
        "Aceste cote arată cât deține fiecare din întreaga casă. Cine păstrează locuința și cum sunt despăgubiți ceilalți se poate stabili la partaj.",
      ],
    },
    {
      id: "cine-mosteneste-fara-testament",
      title: "Cine moștenește când nu există testament?",
      paragraphs: [
        "În exemplul de mai sus, tu și fratele tău sunteți copiii persoanei decedate. Dacă ar fi vorba despre moștenirea lăsată de fratele tău, ai fi în altă clasă de moștenitori. Contează gradul de rudenie cu persoana care a murit.",
        "De regulă, rudele din prima clasă care vine la moștenire le înlătură pe cele din clasele următoare. Soțul supraviețuitor poate moșteni alături de oricare dintre clase.",
      ],
      table: {
        head: ["Clasa", "Rudele care vin la moștenire", "Cota soțului supraviețuitor"],
        rows: [
          ["I", "Descendenții, de exemplu copiii sau nepoții de copil", "1/4"],
          ["II", "Părinții împreună cu frații, surorile sau descendenții acestora până la gradul IV inclusiv", "1/3"],
          ["II", "Doar părinții sau doar grupul fraților, surorilor și descendenților acestora cu vocație la moștenire", "1/2"],
          ["III", "Bunicii, străbunicii și ceilalți ascendenți ordinari", "3/4"],
          ["IV", "Alte rude colaterale până la gradul IV inclusiv, de exemplu unchi, mătuși sau veri primari", "3/4"],
        ],
      },
      after: ["Cotele din tabel presupun că soțul supraviețuitor acceptă moștenirea. Dacă nicio rudă cu drept de moștenire nu vine la succesiune, soțul supraviețuitor care acceptă culege întreaga moștenire legală."],
      sources: [
        { label: "Codul civil, art. 964", url: "https://www.codulcivil.ro/art-964-Principiile-generale-ale-devolutiunii-legale-a-mostenirii/" },
        { label: "Art. 972", url: "https://www.codulcivil.ro/art-972-cota-succesorala-a-sotului-supravietuitor/" },
      ],
    },
    {
      id: "termene-care-nu-trebuie-ratate",
      title: "Cât timp ai pentru a accepta moștenirea sau a renunța la ea?",
      paragraphs: [
        "Moștenirea se deschide la deces. Pentru decesele survenite începând cu 1 octombrie 2011 se aplică actualul Cod civil. Pentru cele anterioare se verifică legea în vigoare la data decesului, chiar dacă familia merge la notar abia acum.",
        "Potrivit actualului Cod civil, termenul general de opțiune succesorală este de **un an de la deschiderea moștenirii**. În acest interval alegi dacă accepți sau renunți. Procedura succesorală la notar se poate încheia și mai târziu.",
        "În anumite situații, termenul începe să curgă mai târziu. De exemplu, pentru un legatar, dacă testamentul este descoperit după deces, contează când a aflat sau trebuia să afle despre legat. Există și reguli privind suspendarea termenului și repunerea în termen.",
      ],
      items: [
        "**Acceptarea expresă** se poate face printr-un înscris autentic sau sub semnătură privată în care îți asumi explicit calitatea de moștenitor.",
        "**Acceptarea tacită** poate rezulta dintr-un act pe care l-ai putea face numai ca moștenitor. Simplul fapt că ai luat măsuri pentru a conserva un bun nu dovedește, de regulă, acceptarea.",
        "**Renunțarea** se face, de regulă, prin declarație autentică la notar. Dacă ai făcut deja acte care ar putea însemna acceptare, discută-le cu notarul înainte de a da declarația.",
      ],
      sources: [
        { label: "Legea nr. 71/2011, art. 91", url: "https://legislatie.juridice.ro/act/e2b5a8a29779" },
        { label: "Codul civil, art. 1103", url: "https://www.codulcivil.ro/art-1103-termenul-de-optiune-succesorala/" },
        { label: "Art. 1108", url: "https://www.codulcivil.ro/art-1108-felurile-acceptarii/" },
        { label: "Art. 1110", url: "https://www.codulcivil.ro/art-1110-actele-cu-valoare-de-acceptare-tacita/" },
        { label: "Art. 1120", url: "https://www.codulcivil.ro/art-1120-forma-renuntarii/" },
      ],
    },
    {
      id: "testament-si-rezerva-succesorala",
      title: "Ce se întâmplă dacă un părinte lasă totul unui singur copil?",
      paragraphs: [
        "Un testament prin care un singur copil primește toată averea nu este automat nul. Ceilalți copii pot cere protejarea rezervei lor succesorale.",
        "Soțul supraviețuitor, descendenții și părinții defunctului pot fi moștenitori rezervatari, dacă sunt chemați efectiv la moștenire potrivit legii. Rezerva fiecăruia reprezintă jumătate din cota legală pe care ar fi primit-o în lipsa donațiilor, legatelor și dezmoștenirilor. Frații și surorile defunctului nu au rezervă.",
        "De exemplu, dacă sunt doar doi copii care acceptă moștenirea, fără soț supraviețuitor și fără donații, cota legală a fiecăruia este 1/2. Rezerva fiecăruia este 1/4. Copilul omis din testament poate cere această pătrime.",
      ],
      subsections: [{
        title: "În cât timp poți cere reducțiunea?",
        paragraphs: [
          "Dacă o donație sau un legat depășește partea de care părintele putea dispune și îți afectează rezerva, poți cere reducerea lui în măsura necesară. Părțile pot ajunge la o înțelegere. În lipsa acordului, reducțiunea se poate invoca în instanță.",
          "Termenul de prescripție pentru **acțiunea în reducțiune este de 3 ani**. Curge de la deschiderea moștenirii sau, după caz, de când moștenitorii rezervatari au pierdut posesia bunurilor care fac obiectul donației ori al legatului.",
          "Dacă moștenitorii rezervatari nu știau de donație sau de legat, termenul curge de când au aflat atât de existența lui, cât și de faptul că le încalcă rezerva. Reducțiunea invocată ca apărare, pe cale de excepție, este imprescriptibilă.",
        ],
      }],
      sources: [
        { label: "Codul civil, art. 1087–1088", url: "https://starecivila.mai.gov.ro/documents/39578/0/LEGE%2Bnr.%2B287%2Bdin%2B2009%2Bprivind%2BCodul%2BCivil.pdf/c761e95b-6f4c-386d-2db3-4f8cb59a67d8#page=130" },
        { label: "Art. 1094", url: "https://www.codulcivil.ro/art-1094-Caile-de-realizare-a-reductiunii/" },
        { label: "Art. 1095", url: "https://www.codulcivil.ro/art-1095-Termenul-de-prescriptie/" },
      ],
    },
    {
      id: "de-ce-se-cearta-fratii",
      title: "Cum se iau în calcul donațiile și cheltuielile familiei?",
      paragraphs: [
        "Dacă fratele tău a primit un teren de la părinți, caută actul de donație. Verifică cine a făcut donația și dacă a prevăzut o scutire de raport.",
        "Raportul donațiilor privește, în condițiile legii, soțul supraviețuitor și descendenții care vin împreună la moștenirea legală. Prin raport se ține cont la împărțire de donațiile primite fără scutire. Chiar și o donație scutită de raport poate fi analizată separat dacă încalcă rezerva succesorală.",
        "Faptul că unul dintre copii a îngrijit părintele nu îi mărește automat cota legală. Dacă a suportat cheltuieli și cere restituirea lor, contează ce a plătit, în ce temei și ce dovezi are.",
      ],
      sources: [{ label: "Codul civil, art. 1146", url: "https://www.codulcivil.ro/art-1146-notiunea/" }],
    },
    {
      id: "cum-se-imparte-mostenirea",
      title: "Ce puteți stabili la notar și când e nevoie de instanță?",
      paragraphs: [
        "Mai întâi stabiliți cine moștenește, ce bunuri și datorii există și ce cotă are fiecare. Certificatul de moștenitor poate consemna cotele chiar dacă încă nu ați decis cine păstrează casa.",
        "Dacă sunteți de acord, puteți face partajul imobilului la notar. Dacă nu vă înțelegeți, oricare dintre voi poate cere instanței partajul. În principiu, ieșirea din indiviziune poate fi cerută oricând.",
      ],
      items: [
        "**Împărțirea în natură.** Dacă imobilul poate fi împărțit, fiecare poate primi un lot corespunzător cotei sale.",
        "**Atribuirea casei.** Dacă împărțirea în natură nu este posibilă sau convenabilă, unul dintre frați poate cere casa și poate plăti celorlalți contravaloarea cotelor lor. Suma care compensează diferența se numește sultă.",
        "**Vânzarea.** O altă variantă este vânzarea bunului și împărțirea prețului potrivit cotelor fiecăruia.",
      ],
      sources: [
        { label: "Codul civil, art. 1143", url: "https://www.codulcivil.ro/art-1143-starea-de-indiviziune/" },
        { label: "Art. 676", url: "https://www.cnpsv.ro/legislatie/legis_cadru/Codul%20civil/Noul%20Cod%20Civil%20-%20republicat%20iulie%202011.pdf#page=73" },
      ],
    },
    {
      id: "greseli-frecvente",
      title: "Ce merită verificat înainte de a semna?",
      items: [
        "Dacă sunt mai multe decese în familie, verifică separat data fiecăruia și dovezile acceptării fiecărei moșteniri.",
        "Compară bunurile din proiectul de partaj cu actele de proprietate. Verifică și ce datorii au rămas.",
        "Dacă unul dintre frați păstrează casa, verificați valoarea folosită la calculul sultei, suma de plată și termenul stabilit.",
      ],
    },
    {
      id: "disputa-de-mostenire",
      title: "Ce acte sunt utile la prima discuție?",
      paragraphs: ["Adu certificatele de deces, actele de stare civilă care arată rudenia și documentele casei sau ale terenului. Dacă ai un testament, un act de donație ori un certificat de moștenitor mai vechi, ia-l și pe acesta."],
      note: "Acest articol are caracter informativ și nu reprezintă consultanță juridică.",
      links: [{ label: "Drept civil și succesiuni", url: "/civil" }],
    },
  ],
  faqs: [
    { question: "Trebuie să aștept ca frații mei să accepte partajul?", answer: "Dacă nu ajungeți la un acord, poți cere partajul în instanță. În principiu, acest drept poate fi exercitat oricând." },
    { question: "Pot cere o parte din moștenire dacă părintele a lăsat totul fratelui meu?", answer: "Ca descendent care a acceptat moștenirea, poți cere respectarea rezervei tale. Pentru calcul contează cine mai moștenește și ce donații s-au făcut." },
    { question: "Pot renunța la moștenire?", answer: "Dacă nu ai acceptat-o deja, poți renunța printr-o declarație autentică la notar. Sub actualul Cod civil, termenul general de opțiune este de un an de la deschiderea moștenirii, cu excepțiile prevăzute de lege." },
    { question: "Ce se întâmplă cu datoriile părintelui?", answer: "În regimul actualului Cod civil, moștenitorii legali răspund, de regulă, cu bunurile moștenite, proporțional cu cota fiecăruia." },
    { question: "Trebuie să terminăm succesiunea la notar în primul an?", answer: "Termenul de un an privește, de regulă, acceptarea sau renunțarea. Certificatul de moștenitor poate fi eliberat ulterior. Contează să poți dovedi că ai acceptat în termen." },
    { question: "Cât durează împărțirea bunurilor?", answer: "Depinde de actele disponibile, de acordul moștenitorilor și de necesitatea unei expertize pentru evaluarea sau împărțirea bunurilor." },
    { question: "Ce pot verifica împreună cu un avocat înainte de partaj?", answer: "Puteți verifica dacă toate bunurile sunt incluse, cum au fost calculate cotele și ce sumă ar trebui să primești sau să plătești dacă locuința rămâne unui singur moștenitor." },
  ],
};
