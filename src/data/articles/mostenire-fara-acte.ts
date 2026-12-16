import type { Article } from "../articles";

export const MOSTENIRE_FARA_ACTE_ARTICLE: Article = {
  slug: "mostenire-teren-casa-fara-acte-neintabulat",
  title: "Ce faci dacă ai moștenit o casă sau un teren fără acte?",
  category: "Drept civil",
  status: "published",
  date: "2026-10-12",
  updated: "2026-12-16",
  authorSlug: "avocat-andreea-chelaru",
  summary: "Terenul figurează încă pe numele bunicului, părinții nu au făcut succesiunea, iar tu ai doar chitanțele de impozit. De unde începi verificările?",
  tags: ["Moștenire", "Teren fără acte", "Intabulare", "Carte funciară", "Succesiune"],
  sections: [
    {
      id: "mostenire-fara-acte-se-poate-rezolva",
      title: "Pe numele cui apare terenul?",
      paragraphs: [
        "Caută în actele familiei un contract, un titlu de proprietate sau un certificat de moștenitor. Notează numele din document, anul și datele de identificare ale terenului. Cu aceste informații poți începe verificările la primărie și la biroul de cadastru.",
      ],
    },
    {
      id: "trei-situatii-frecvente",
      title: "Trei situații frecvente și ce faci în fiecare",
      paragraphs: ["Soluția depinde de ce acte există, dacă există, și pe numele cui sunt."],
      table: {
        head: ["Situație", "Ce înseamnă", "Soluția de bază"],
        rows: [
          ["Există acte, dar imobilul nu e intabulat", "Ai contract, titlu sau alt act, dar dreptul nu e înscris în cartea funciară", "Dezbaterea succesiunii, apoi înscrierea în cartea funciară"],
          ["Titlul e pe numele bunicilor, iar succesiunile nu au fost dezbătute", "După decesul bunicilor a murit și unul dintre părinți, iar actele nu au fost actualizate", "Dezbaterea succesiunilor în lanț, apoi înscrierea în cartea funciară"],
          ["Nu există niciun act", "Folosești terenul sau casa, dar nu ai documente", "Strângerea probelor, verificări la primărie și la OCPI, uzucapiune sau acțiune în instanță"],
        ],
      },
    },
    {
      id: "proprietar-de-la-deces",
      title: "Ce dovedește certificatul de moștenitor?",
      paragraphs: [
        "Acceptarea moștenirii consolidează transmiterea drepturilor de la data decesului. Certificatul dovedește cine sunt moștenitorii și ce drept de proprietate are fiecare asupra bunurilor cuprinse în succesiune.",
        "Un imobil poate fi dobândit prin moștenire chiar dacă dreptul moștenitorului nu este încă înscris în cartea funciară. Dacă vrei să vinzi sau să ipotechezi imobilul, verifică împreună cu notarul ce înscrieri trebuie făcute înainte de tranzacție.",
      ],
      sources: [
        { label: "Codul civil, art. 887", url: "https://www.codulcivil.ro/art-887-dobandirea-unor-drepturi-reale-fara-inscriere/" },
        { label: "Art. 1114", url: "https://www.codulcivil.ro/art-1114-Efectele-acceptarii/" },
        { label: "Art. 1133", url: "https://www.codulcivil.ro/art-1133-efectele/" },
      ],
    },
    {
      id: "pasii-de-la-acte-la-cartea-funciara",
      title: "Pașii pe care îi urmezi, de la acte la cartea funciară",
      ordered: true,
      items: [
        "**Află ce acte există.** Caută titlul de proprietate, contractele, certificatele de moștenitor mai vechi și orice document care arată cine a fost proprietarul.",
        "**Verifică cartea funciară.** Poți cere un extras de carte funciară la OCPI sau prin portalul ANCPI, ca să vezi dacă imobilul este înscris și pe numele cui.",
        "**Verifică fiecare succesiune.** Dacă terenul era al bunicului și între timp a murit și părintele tău, contează ce drepturi s-au transmis la fiecare deces și dacă moștenirea a fost acceptată în termen.",
        "**Verifică ce notar este competent.** Pentru o succesiune internă, regula este să alegi un notar din circumscripția tribunalului în care persoana decedată a avut ultimul domiciliu. În cazul moștenirilor succesive, poți alege un notar din circumscripția tribunalului ultimului domiciliu al persoanei care a decedat cea din urmă. Dacă există un dosar deja deschis sau un element internațional, verifică mai întâi competența.",
        "**Discută cu notarul despre certificat.** Un imobil fără acte suficiente poate necesita verificări suplimentare sau o hotărâre judecătorească înainte de a fi inclus în masa succesorală.",
        "**Dacă e nevoie de măsurători, pregătește documentația cadastrală.** Un specialist autorizat măsoară imobilul și întocmește planul și documentația necesare pentru înscriere.",
        "**Verifică înscrierea în cartea funciară.** Întreabă notarul dacă a transmis cererea de înscriere și ce mai trebuie depus la biroul de cadastru.",
        "**Dacă sunt mai mulți moștenitori,** hotărâți dacă rămâneți în coproprietate sau faceți partajul, ca fiecare să aibă imobilul sau partea lui bine delimitată.",
      ],
      sources: [
        { label: "Legea nr. 36/1995, art. 15", url: "https://legislatie.juridice.ro/act/0172fd7c6239" },
        { label: "Procedura succesorală, Uniunea Națională a Notarilor Publici", url: "https://uniuneanotarilor.ro/procedura-succesorala/" },
      ],
    },
    {
      id: "acte-necesare-la-notar",
      title: "Ce acte aduci la notar",
      items: [
        "**Certificatul de deces** al fiecărei persoane din lanțul succesoral.",
        "**Actele de stare civilă** care dovedesc rudenia: certificate de naștere și de căsătorie.",
        "**Actele de identitate** ale tuturor moștenitorilor.",
        "**Actele imobilului,** dacă există: titlu de proprietate, contract de vânzare, act de donație, extras de carte funciară.",
        "**Certificatul fiscal** sau adeverințe de la primărie, care arată bunurile impozitate pe numele defunctului. Atenție: înscrierea în registrul agricol sau în evidențele fiscale nu dovedește, singură, dreptul de proprietate.",
        "**Testamentul,** dacă există.",
      ],
      after: ["Dacă unii moștenitori sunt în străinătate, pot da o procură autentică pentru a fi reprezentați la notar. Verifică din timp cerințele de legalizare și de apostilare."],
    },
    {
      id: "succesiune-nedezbatuta",
      title: "Dacă bunicul sau părintele a murit și succesiunea nu a fost dezbătută",
      paragraphs: ["Cel mai des, imobilul a rămas pe numele unei persoane decedate de ani buni, iar între timp au murit și alți moștenitori."],
      items: [
        "**Succesiunile în lanț.** Dacă bunicul a murit înaintea părintelui tău, verifică cine a acceptat moștenirea bunicului și ce bunuri au intrat în patrimoniul părintelui.",
        "**Data fiecărui deces contează.** Pentru moștenirile deschise înainte de 1 octombrie 2011 se aplică legea în vigoare la momentul deschiderii lor.",
        "**Dacă ai plătit impozite sau ai făcut lucrări la casă, păstrează dovezile.** Ele se analizează împreună cu celelalte acte pentru a vedea dacă a existat o acceptare tacită.",
        "**Dacă moștenitorii nu se înțeleg** sau unii nu pot fi găsiți, pot fi necesari pași în instanță.",
        "**Terenurile din fond funciar,** cu titlu emis pe numele bunicului în baza legilor de reconstituire, se moștenesc ca orice alt bun, dar cer în plus verificarea actelor la comisia locală.",
      ],
      after: ["Un avocat sau un notar poate stabili ce succesiuni trebuie dezbătute și în ce ordine."],
    },
    {
      id: "fara-niciun-act",
      title: "Când nu ai niciun act: probe, uzucapiune, acțiune în instanță",
      paragraphs: ["Lipsa actelor nu înseamnă că ai pierdut imobilul, dar îți va trebui o probă solidă că tu sau familia ta sunteți proprietari sau posesori."],
      items: [
        "**Strânge probele.** Plata impozitelor, facturi de utilități, martori, fotografii vechi, înscrieri în registrul agricol, adeverințe de la primărie.",
        "**Verifică la comisia locală de fond funciar și la primărie** dacă pentru terenul respectiv s-a emis sau s-a cerut vreun titlu.",
        "**Uzucapiunea** poate fi o variantă în anumite cazuri. Contează când a început posesia, cine a folosit terenul și ce apare în cartea funciară.",
        "**Verifică dacă există o procedură cadastrală specială.** Pentru anumite terenuri aferente casei, curții și grădinii, art. 41 alin. (10) din Legea nr. 7/1996 permite înscrierea în condiții speciale, pe baza certificatului cerut de lege și a documentației cadastrale. Regula nu se aplică oricărui teren fără acte.",
        "**Construcțiile fără autorizație** pot necesita pași suplimentari pentru înscriere, deci cere sfatul unui specialist.",
      ],
      sources: [{ label: "Legea nr. 7/1996, art. 41", url: "https://legislatie.juridice.ro/act/62290b4e21e0" }],
      links: [{ label: "Citește ghidul despre uzucapiune", url: "/articole/uzucapiunea-si-dreptul-de-proprietate" }],
    },
    {
      id: "greseli-frecvente",
      title: "Greșeli frecvente",
      paragraphs: ["Multe probleme apar din soluții făcute „pe încredere” sau amânate prea mult."],
      items: [
        "**Încerci să vinzi terenul printr-o simplă chitanță.** Pentru vânzarea obișnuită a terenului este necesar un contract în formă autentică. Lipsa acestei forme atrage nulitatea absolută a vânzării. O eventuală promisiune de vânzare se analizează separat.",
        "**Confunzi acceptarea moștenirii cu obținerea certificatului.** Pentru moștenirile guvernate de actualul Cod civil, termenul general de opțiune este de un an de la deschiderea moștenirii, cu excepțiile legale. Certificatul poate fi eliberat ulterior.",
        "**Te bazezi doar pe registrul agricol** sau pe impozitele plătite ca dovadă a proprietății.",
        "**Faci construcții noi sau modificări** pe un teren neînscris, fără să clarifici proprietatea.",
        "**Semnezi cu alți moștenitori acte pe care nu le înțelegi,** de exemplu cesiuni sau renunțări.",
        "**Nu verifici cartea funciară** și afli târziu că imobilul e înscris pe altcineva sau are sarcini.",
      ],
      sources: [
        { label: "Codul civil, art. 1244", url: "https://starecivila.mai.gov.ro/documents/39578/0/LEGE%2Bnr.%2B287%2Bdin%2B2009%2Bprivind%2BCodul%2BCivil.pdf/c761e95b-6f4c-386d-2db3-4f8cb59a67d8#page=147" },
        { label: "Art. 1103", url: "https://www.codulcivil.ro/art-1103-termenul-de-optiune-succesorala/" },
      ],
    },
    {
      id: "de-unde-sa-incepi",
      title: "Ce poți pregăti dacă lipsesc actele?",
      paragraphs: ["Notează în ordine cine a locuit în casă sau a lucrat terenul. Adună copiile pe care le au rudele, chitanțele și răspunsurile primite de la primărie."],
      note: "Acest articol are caracter informativ și nu reprezintă consultanță juridică.",
      links: [
        { label: "Asistență în drept civil, succesiuni și proprietate", url: "/civil" },
      ],
    },
  ],
  faqs: [
    { question: "Pot vinde un teren moștenit dacă nu e intabulat?", answer: "Înainte de vânzare, verifică împreună cu notarul actele imobilului și înscrierile necesare în cartea funciară." },
    { question: "Pot dezbate succesiunea dacă bunicul a murit de zeci de ani?", answer: "Da, dar analiza depinde de data decesului și de actele existente. Pentru decesele anterioare datei de 1 octombrie 2011 se verifică legea în vigoare la data fiecărui deces." },
    { question: "Trebuie să fim toți moștenitorii prezenți la notar?", answer: "Nu neapărat. Cei plecați în străinătate pot fi reprezentați prin procură autentică, iar în caz de refuz sau dispută se poate merge în instanță." },
    { question: "Registrul agricol dovedește că sunt proprietar?", answer: "Nu. Registrul agricol are caracter evidențial și nu dovedește singur dreptul de proprietate, dar poate fi folosit ca probă alături de alte acte." },
    { question: "Ce fac dacă terenul e pe numele bunicului, iar eu locuiesc în altă țară?", answer: "Cere notarului care se ocupă de succesiune să îți precizeze ce trebuie să cuprindă procura și dacă sunt necesare traducerea, apostila sau supralegalizarea, în funcție de locul emiterii și de convențiile aplicabile." },
    { question: "Cât durează până ajung în cartea funciară?", answer: "De la câteva luni la peste un an, în funcție de numărul succesiunilor, de actele disponibile, de măsurători și de eventualele dispute." },
    { question: "Cât costă?", answer: "Costurile includ onorariul notarial, taxele de la OCPI și munca specialistului în cadastru, iar suma depinde de dosar." },
  ],
};
