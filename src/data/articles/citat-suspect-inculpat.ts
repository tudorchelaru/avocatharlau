import type { Article } from "../articles";

export const CITAT_SUSPECT_ARTICLE: Article = {
  slug: "ce-faci-daca-esti-citat-ca-suspect-sau-inculpat",
  title: "Ai primit o citație ca suspect sau inculpat?",
  category: "Drept penal",
  status: "published",
  date: "2026-10-12",
  updated: "2026-12-16",
  authorSlug: "avocat-razvan-botezatu",
  summary: "Pe citație găsești numărul dosarului, data audierii și instituția care te cheamă. Ce înseamnă calitatea în care ești citat și cum te pregătești pentru audiere?",
  tags: ["Citație", "Suspect", "Inculpat", "Audiere", "Drept penal"],
  sections: [
    {
      id: "ai-primit-o-citatie",
      title: "Ce verifici pe citație?",
      paragraphs: [
        "O citație ca suspect sau inculpat nu înseamnă că ești vinovat, dar deschide o etapă în care ce spui și ce semnezi poate conta mult mai târziu în dosar.",
        "Verifică întâi în ce calitate ești chemat. Dacă ai mai fost audiat în același dosar, uită-te dacă pe noua citație apare aceeași calitate.",
      ],
    },
    {
      id: "martor-suspect-inculpat",
      title: "Care este diferența dintre martor, suspect și inculpat?",
      paragraphs: ["Calitatea scrisă în citație îți spune în ce situație te afli și ce drepturi și obligații ai."],
      table: {
        head: ["Calitate", "Ce înseamnă", "Poți refuza să dai declarație?"],
        rows: [
          ["Martor", "Se presupune că ai cunoștință despre fapte sau împrejurări din dosar", "În cazurile prevăzute de lege poți refuza să dai declarații. Ai și dreptul să nu te incriminezi (art. 117–118 din Codul de procedură penală)."],
          ["Suspect", "Există bănuială rezonabilă că ai săvârșit fapta, dar acțiunea penală nu a fost încă pusă în mișcare", "Da, fără consecințe defavorabile"],
          ["Inculpat", "S-a pus în mișcare acțiunea penală împotriva ta", "Da, fără consecințe defavorabile"],
        ],
      },
      after: [
        "Calitatea se poate schimba pe parcurs: poți fi chemat ca martor și deveni ulterior suspect. De aceea, dacă nu ești sigur de ce ești audiat, întreabă-ți avocatul înainte să răspunzi la orice întrebare.",
        "Urmărirea penală începe cu privire la faptă. Dacă probele susțin o bănuială rezonabilă împotriva unei persoane și nu există un impediment legal, se dispune continuarea urmăririi față de ea. Din acel moment persoana are calitatea de suspect.",
      ],
    },
    {
      id: "primii-pasi",
      title: "Primii pași după ce ai primit citația",
      ordered: true,
      items: [
        "**Citește citația cu atenție.** Notează organul care te cheamă (poliție sau parchet), numărul dosarului, calitatea indicată, data, ora și adresa. Păstrează originalul și dovada primirii.",
        "**Discută cu avocatul înainte de audiere.** Dacă ai nevoie de timp pentru a-ți angaja un avocat, poți cere amânarea. Cererea nu schimbă automat data audierii.",
        "**Nu ignora citația.** Dacă nu te prezinți fără motiv justificat, organele judiciare pot dispune aducerea ta cu mandat.",
        "**Strânge documentele relevante.** Mesaje, contracte, facturi, extrase, fotografii. Nu șterge și nu modifica nimic.",
        "**Respectă eventualele interdicții de contact.** Nu încerca să convingi pe cineva să își schimbe declarația.",
        "**Nu posta nimic pe rețelele sociale despre caz.** Postările pot fi folosite ulterior.",
      ],
    },
    {
      id: "drepturile-tale",
      title: "Drepturile tale ca suspect sau inculpat",
      paragraphs: ["Legea procesual penală îți recunoaște drepturi clare, pe care ai interesul să le folosești din prima audiere."],
      items: [
        "**Dreptul de a tăcea.** Poți refuza să dai declarații, iar tăcerea ta nu poate avea consecințe defavorabile. Ce declari poate fi folosit ca probă împotriva ta.",
        "**Dreptul de a fi informat** despre fapta pentru care ești cercetat și despre încadrarea ei juridică.",
        "**Dreptul la avocat** inclusiv în timpul audierii. Desemnarea unui avocat din oficiu se face în cazurile prevăzute de lege.",
        "**Dreptul de a consulta dosarul,** în condițiile legii.",
        "**Dreptul de a propune probe** și de a formula cereri și excepții.",
        "**Dreptul la interpret,** dacă nu vorbești sau nu înțelegi limba română.",
      ],
    },
    {
      id: "la-audiere",
      title: "La audiere: ce faci și ce eviți",
      subsections: [
        {
          title: "Ce faci",
          items: [
            "Vino cu avocatul și cu actul de identitate.",
            "Cere timp să te consulți cu avocatul înainte de orice răspuns care te îngrijorează.",
            "Dacă alegi să răspunzi, limitează-te la întrebarea pe care ai primit-o.",
            "Citește declarația consemnată înainte de semnare și cere corectarea oricărei greșeli sau omisiuni.",
            "Cere o copie a declarației.",
          ],
        },
        {
          title: "Ce eviți",
          items: [
            "Să încerci să „lămurești lucrurile” fără avocat.",
            "Să faci presupuneri sau să răspunzi la întrebări despre care nu ești sigur.",
            "Să minți. Minciuna îți poate afecta credibilitatea în tot dosarul.",
            "Să semnezi ceva ce nu ai citit sau nu ai înțeles.",
            "Să discuți informal cu organele de urmărire penală, înainte sau după audiere.",
          ],
        },
      ],
    },
    {
      id: "greseli-frecvente",
      title: "Ce poate complica dosarul?",
      items: [
        "**„Dacă n-am făcut nimic, nu am nevoie de avocat.”** Nevinovăția nu ține loc de apărare. Un avocat te ajută să eviți formulări care pot fi interpretate greșit.",
        "**Mergi singur să explici.** Declarațiile date fără pregătire sunt greu de retras ulterior.",
        "**Ignori citația** sau o amâni până în ultima zi.",
        "**Ștergi mesaje, apeluri sau conturi.** Poate fi privit ca distrugere de probe și te poate pune într-o situație mai grea.",
        "**Încalci o interdicție de a lua legătura** cu anumite persoane din dosar.",
        "**Confunzi calitatea de martor cu cea de suspect** și răspunzi fără să știi ce riști.",
      ],
    },
    {
      id: "asistenta-juridica-obligatorie",
      title: "Când asistența juridică este obligatorie",
      paragraphs: ["Ai dreptul să îți alegi un avocat. Dacă asistența este obligatorie și nu ai ales unul, organul judiciar ia măsuri pentru desemnarea unui avocat din oficiu. Lipsa banilor nu determină singură desemnarea automată a unui avocat în orice dosar."],
      items: [
        "**Pentru suspect sau inculpat**, asistența este obligatorie, de exemplu, dacă este minor, reținut sau arestat chiar în alt dosar, internat într-un centru educativ ori de detenție sau supus măsurii de siguranță a internării medicale, chiar în altă cauză.",
        "**Dacă organul judiciar apreciază că persoana nu se poate apăra singură**, asistența este obligatorie. Există și alte cazuri stabilite prin lege.",
        "**În camera preliminară și în cursul judecății**, asistența este obligatorie și când legea prevede pentru infracțiune detențiunea pe viață sau închisoarea mai mare de 5 ani. Contează pedeapsa prevăzută de lege, nu o estimare a pedepsei pe care ai putea să o primești.",
      ],
      sources: [{ label: "Codul de procedură penală, art. 78, 83, 89–91 și 94", url: "https://legislatie.juridice.ro/act/d46e90ef8433" }],
    },
    {
      id: "dupa-audiere",
      title: "Ce urmează după audiere",
      paragraphs: ["Nu toate dosarele ajung în instanță. În procedura obișnuită, etapele depind de soluția procurorului."],
      ordered: true,
      items: [
        "**Urmărirea penală.** Procurorul efectuează urmărirea penală sau supraveghează activitatea organelor de cercetare penală.",
        "**Soluția procurorului.** În funcție de condițiile legale, procurorul poate dispune clasarea, renunțarea la urmărirea penală sau trimiterea în judecată prin rechizitoriu. Renunțarea este supusă confirmării judecătorului de cameră preliminară.",
        "**Camera preliminară.** După trimiterea în judecată, judecătorul verifică competența și legalitatea sesizării instanței, precum și legalitatea administrării probelor și a actelor de urmărire penală.",
        "**Judecata** în fața instanței.",
        "**Căile de atac**, în condițiile și termenele prevăzute de lege pentru hotărârea respectivă.",
      ],
      subsections: [
        {
          title: "Măsuri preventive",
          paragraphs: ["O măsură preventivă trebuie să fie necesară și proporțională. Reținerea poate privi suspectul sau inculpatul. Celelalte măsuri din listă se pot dispune numai față de inculpat."],
          items: [
            "**Reținerea** pentru cel mult 24 de ore, după audiere în prezența avocatului.",
            "**Controlul judiciar**, cu obligații stabilite în dosar. Poate include o limită teritorială care poate fi depășită doar cu încuviințare prealabilă.",
            "**Controlul judiciar pe cauțiune.**",
            "**Arestul la domiciliu.**",
            "**Arestarea preventivă.**",
          ],
          after: ["În funcție de măsură și de etapa dosarului, avocatul poate verifica ce plângere, contestație sau cerere de revocare ori înlocuire este disponibilă și în ce termen."],
        },
      ],
      sources: [{ label: "Codul de procedură penală, art. 202–203, 209, 215, 242, 318, 327 și 342", url: "https://legislatie.juridice.ro/act/d46e90ef8433" }],
    },
    {
      id: "nu-astepta-ziua-audierii",
      title: "Ce pregătești pentru discuția cu avocatul?",
      paragraphs: ["Ia citația și actele primite anterior în dosar. Notează data audierii și întrebările pe care le ai despre acuzație sau despre declarațiile date anterior."],
      note: "Acest articol are caracter informativ și nu reprezintă consultanță juridică.",
      links: [
        { label: "Asistență și apărare în drept penal", url: "/penal" },
      ],
    },
  ],
  faqs: [
    { question: "Pot refuza să mă prezint la audiere?", answer: "Dreptul la tăcere nu te scutește de obligația de prezentare. Dacă nu poți ajunge, anunță imediat organul judiciar, explică motivul și transmite dovezi. Solicită confirmarea reprogramării. Absența nejustificată poate duce la emiterea unui mandat de aducere." },
    { question: "Pot tăcea dacă sunt suspect sau inculpat?", answer: "Da. Poți alege să nu dai declarații fără ca refuzul să aibă, prin el însuși, consecințe defavorabile. Te poți consulta cu avocatul înainte de a decide." },
    { question: "Dacă sunt nevinovat, mai am nevoie de avocat?", answer: "Obligativitatea asistenței depinde de condițiile legale. Chiar dacă prezența avocatului este facultativă, îi poți cere să verifice acuzația și probele." },
    { question: "Pot consulta dosarul?", answer: "Da. Ca suspect sau inculpat poți cere să consulți dosarul personal sau prin avocat. În cursul urmăririi penale pot exista restricții motivate, în condițiile art. 94 din Codul de procedură penală." },
    { question: "Pot fi chemat ca martor și apoi să devin suspect?", answer: "Da, calitatea se poate schimba pe parcursul dosarului. Spune-i avocatului dacă ai fost audiat ca martor." },
    { question: "Cât costă un avocat penal?", answer: "Onorariul se stabilește prin contract și depinde de complexitatea dosarului și de etapa procesului." },
  ],
};
