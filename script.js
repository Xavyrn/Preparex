function icon(name) {
  return '<svg class="icon"><use href="#i-' + name + '"/></svg>';
}

function loadSaved(key, defaultValue) {
  try {
    const text = localStorage.getItem(key);
    if (text === null) return defaultValue;
    return JSON.parse(text);
  } catch (error) {
    return defaultValue;
  }
}

function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {

  }
}

function asString(value, fallback) {
  return typeof value === 'string' ? value : fallback;
}

function asStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value.filter(function (item) { return typeof item === 'string'; });
}

function asObject(value, fallback) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return fallback;
  return value;
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function smoothScrollTo(element, block) {
  if (!element) return;
  element.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: block || 'start'
  });
}

const words = {
  en: {
    tagline: 'Your safety guide for Taal, Batangas',
    alertLabel: 'Alert level',
    phivolcs: 'Check PHIVOLCS for current status',
    alertNote: 'Not a live warning. Selecting a number does not change the official alert.',
    eyebrow: 'TAAL, BATANGAS • SAFETY STARTS HERE',
    heroTitle: 'Know. Prepare.<br>Survive.',
    heroCopy: 'Clear steps for you, your family and your community around Taal Volcano.',
    caption: 'Click the image to open the Summary page.',
    sama: 'Together, let’s be ready.',
    planTitle: 'A small plan. A safer family.',
    startQuiz: 'Start quiz →',
    dangerBar: 'Volcano Island is a permanent danger zone. Do not enter. Follow official PHIVOLCS and LGU instructions.',

    levels: 'Levels',
    close: 'Close ×',
    question: 'QUESTION',
    quizChoose: 'Choose one answer.',
    quizCorrect: 'Correct.',
    quizWrong: 'Not quite. Correct answer: {l}.',
    source: 'Source: PHIVOLCS-DOST',
    prepHeading: 'What to prepare',
    prepNote: 'Not a live warning.',
    peLevelsH: 'Understand alert levels',
    peLeaveH: 'When told to leave',
    peBagH: 'Pack your go-bag',

    c1Title: 'What To Do',
    c1Text: 'Simple steps before, during and after an eruption.',
    c1Link: 'Learn the safety steps →',
    c2Title: 'Emergency Hotlines',
    c2Text: 'Find help fast. Know who to call and when.',
    c2Link: 'Find a number →',
    c3Title: 'Prepare & Evacuate',
    c3Text: 'Pack your bag. Make a plan. Leave when told.',
    c3Link: 'Make your safety plan →',

    crumbHome: 'Back to home',
    crumbHere: 'Safety guide',
    crumbSummary: 'Summary',
    summaryOpen: 'Open the summary page',
    sumTitle: 'Summary',
    sumSub: 'The most important things to know about Taal Volcano, all in one place.',
    sumLevels: 'Alert levels at a glance',
    sumSteps: 'Key safety steps',
    sumCall: 'Who to call',
    sumBag: 'Go-bag essentials',
    sumMore: 'Want the full details?',
    footTip: 'Tip: Click the Taal Volcano image on the home page to open the Summary page.',
    guideTitle: 'Your Taal safety guide',
    guideSub: 'Learn the steps. Find help. Get ready to leave safely.',
    intro: 'Take one step at a time. Tick a box when you understand it.',
    notice: 'N95 masks help with ash particles. They do not filter volcanic gases. Follow official health and evacuation advice.',
    step: 'STEP',
    mark: 'Mark as learned',
    learned: 'Learned ✓',

    hUrgent: 'Need urgent help? Call 911 first.',
    hIntro: 'Say your location and what happened. Monitoring trunklines provide information; they are not emergency rescue numbers.',
    hNational: 'National Emergency',
    hNationalName: 'National emergency hotline',
    hNationalDesc: 'For urgent rescue, police, fire or medical help.',
    hMonitor: 'Volcano & Weather Monitoring',
    hPhivolcsDesc: 'Agency trunkline. Volcano information, not rescue dispatch.',
    hPagasaDesc: 'Agency trunkline. Weather information, not rescue dispatch.',
    hResponse: 'Disaster Response',
    hPrcDesc: 'Contact the Operations Center for assistance.',
    hFire: 'Fire & Police',
    hBfpDesc: 'BFP contact numbers. For an urgent fire emergency, call 911.',
    hPoliceName: 'Police emergency',
    hPoliceDesc: 'For urgent police help, use the national emergency hotline.',
    hHealth: 'Health',
    hMedName: 'Medical emergency',
    hMedDesc: 'For urgent medical help or breathing trouble, call 911.',
    hRouting: 'National emergency routing',
    hLgu: 'Local LGU / MDRRMO',
    hLguTitle: 'Your municipal disaster office',
    hChoose: 'Choose your municipality',
    hPickText: 'Choose your municipality to see its hotline numbers. For urgent help, call 911.',
    hPrimary: 'Primary MDRRMO hotline',
    hMore: 'Additional / local landlines & hotlines',
    hNoMore: 'No additional numbers listed.',
    hEvac: 'Evacuation sites',
    hEvacNote: 'Evacuation sites can change. Follow your MDRRMO’s instructions on the day.',
    hEvacNone: 'No specific evacuation site is confirmed for this municipality yet. Ask your MDRRMO or barangay. In past eruptions, residents were sheltered in host towns such as {h}.',
    hCall: 'Call',
    hCall911: 'Call 911',
    hCopy: 'Copy',
    hCopied: 'Copied ✓',
    hSrc: 'Official source:',

    peNoteAlert: 'A reference, not today’s status. Check PHIVOLCS. Follow LGU evacuation orders at any alert level.',
    peDanger: 'Volcano Island is a permanent danger zone. Do not enter, even at a low alert level.',
    peBagIntro: 'Keep it easy to carry. Add what babies, older people and pets in your household need.',
    peDisclaimer: 'Use the official PHIVOLCS Taal Volcano alert-level guidance and your LGU’s evacuation instructions. Confirm local details before sharing this guide.',
    peCount: '{n} of {t} essentials packed',
    peEvacTitle: 'Your evacuation site',
    peEvacEmpty: 'Ask your LGU for the designated site.',
    peFamTitle: 'Your family contact',
    peFamEmpty: 'Add a name and phone number.',
    peAddSite: 'Add site',
    peAddContact: 'Add contact',
    peEdit: 'Edit',
    peSave: 'Save',
    peClear: 'Clear',
    peCancel: 'Cancel',
    peSiteLabel: 'Site name or address',
    peNameLabel: 'Name',
    pePhoneLabel: 'Phone number',
    peLocal: 'Saved only on this device.',

    footDir: 'Official government emergency directory',
    footDisclaimer: 'A community preparedness template, not a live warning service. Follow official PHIVOLCS and LGU instructions. Alert levels do not replace evacuation orders.',
    footBrand: 'Preparex / Always ready.',
  },

  tl: {
    tagline: 'Gabay sa kaligtasan para sa Taal, Batangas',
    alertLabel: 'Antas ng alerto',
    phivolcs: 'Tingnan ang PHIVOLCS para sa kasalukuyang status',
    alertNote: 'Hindi ito aktuwal na babala. Hindi nababago ng pagpili ng numero ang opisyal na alerto.',
    eyebrow: 'TAAL, BATANGAS • DITO NAGSISIMULA ANG KALIGTASAN',
    heroTitle: 'Alamin. Maghanda.<br>Mabuhay.',
    heroCopy: 'Malinaw na mga hakbang para sa iyo, sa iyong pamilya at sa komunidad sa paligid ng Bulkang Taal.',
    caption: 'I-click ang larawan para buksan ang Summary page.',
    sama: 'Sama-sama, maging handa.',
    planTitle: 'Maliit na plano. Mas ligtas na pamilya.',
    startQuiz: 'Simulan ang quiz →',
    dangerBar: 'Ang Volcano Island ay permanenteng danger zone. Huwag pumasok. Sundin ang opisyal na tagubilin ng PHIVOLCS at LGU.',

    levels: 'Antas',
    close: 'Isara ×',
    question: 'TANONG',
    quizChoose: 'Pumili ng isang sagot.',
    quizCorrect: 'Tama.',
    quizWrong: 'Hindi tama. Tamang sagot: {l}.',
    source: 'Pinagmulan: PHIVOLCS-DOST',
    prepHeading: 'Mga dapat ihanda',
    prepNote: 'Hindi ito aktuwal na babala.',
    peLevelsH: 'Unawain ang mga antas ng alerto',
    peLeaveH: 'Kapag pinapalikas',
    peBagH: 'Ihanda ang go-bag',

    c1Title: 'Ano ang Gagawin',
    c1Text: 'Mga simpleng hakbang bago, habang at pagkatapos ng pagsabog.',
    c1Link: 'Alamin ang mga hakbang →',
    c2Title: 'Mga Numerong Pang-emergency',
    c2Text: 'Humingi ng tulong agad. Alamin kung sino ang tatawagan at kailan.',
    c2Link: 'Maghanap ng numero →',
    c3Title: 'Maghanda at Lumikas',
    c3Text: 'Mag-empake ng bag. Gumawa ng plano. Lumikas kapag sinabihan.',
    c3Link: 'Gumawa ng plano →',

    crumbHome: 'Bumalik sa home',
    crumbHere: 'Gabay sa kaligtasan',
    crumbSummary: 'Buod',
    summaryOpen: 'Buksan ang summary page',
    sumTitle: 'Buod',
    sumSub: 'Ang pinakamahahalagang dapat malaman tungkol sa Bulkang Taal, nasa iisang lugar.',
    sumLevels: 'Mga antas ng alerto sa isang tingin',
    sumSteps: 'Mahahalagang hakbang sa kaligtasan',
    sumCall: 'Sino ang tatawagan',
    sumBag: 'Mga kailangan sa go-bag',
    sumMore: 'Gusto ng buong detalye?',
    footTip: 'Tip: I-click ang larawan ng Bulkang Taal sa home page para buksan ang Summary page.',
    guideTitle: 'Ang iyong gabay sa kaligtasan sa Taal',
    guideSub: 'Alamin ang mga hakbang. Humingi ng tulong. Maghandang lumikas nang ligtas.',
    intro: 'Isa-isahin ang mga hakbang. I-tick ang kahon kapag naintindihan mo na.',
    notice: 'Nakakatulong ang N95 mask laban sa abo, ngunit hindi nito sinasala ang mga gas ng bulkan. Sundin ang opisyal na payo pangkalusugan at paglikas.',
    step: 'HAKBANG',
    mark: 'Markahan bilang natutunan',
    learned: 'Natutunan ✓',

    hUrgent: 'Kailangan ng agarang tulong? Tumawag muna sa 911.',
    hIntro: 'Sabihin ang inyong lokasyon at ang nangyari. Impormasyon lamang ang ibinibigay ng mga monitoring trunkline; hindi ito mga numero para sa emergency rescue.',
    hNational: 'Pambansang Emergency',
    hNationalName: 'Pambansang emergency hotline',
    hNationalDesc: 'Para sa agarang rescue, pulis, bumbero o medikal na tulong.',
    hMonitor: 'Pagmamanman sa Bulkan at Panahon',
    hPhivolcsDesc: 'Trunkline ng ahensya. Impormasyon tungkol sa bulkan, hindi rescue dispatch.',
    hPagasaDesc: 'Trunkline ng ahensya. Impormasyon tungkol sa panahon, hindi rescue dispatch.',
    hResponse: 'Pagtugon sa Sakuna',
    hPrcDesc: 'Makipag-ugnayan sa Operations Center para sa tulong.',
    hFire: 'Bumbero at Pulis',
    hBfpDesc: 'Mga numero ng BFP. Para sa agarang sunog, tumawag sa 911.',
    hPoliceName: 'Emergency sa pulisya',
    hPoliceDesc: 'Para sa agarang tulong ng pulis, gamitin ang pambansang emergency hotline.',
    hHealth: 'Kalusugan',
    hMedName: 'Medikal na emergency',
    hMedDesc: 'Para sa agarang medikal na tulong o hirap sa paghinga, tumawag sa 911.',
    hRouting: 'Pambansang emergency routing',
    hLgu: 'Lokal na LGU / MDRRMO',
    hLguTitle: 'Ang tanggapan ng disaster sa inyong munisipyo',
    hChoose: 'Piliin ang inyong munisipyo',
    hPickText: 'Piliin ang inyong munisipyo para makita ang mga hotline nito. Para sa agarang tulong, tumawag sa 911.',
    hPrimary: 'Pangunahing hotline ng MDRRMO',
    hMore: 'Karagdagang lokal na landline at hotline',
    hNoMore: 'Walang karagdagang numerong nakalista.',
    hEvac: 'Mga evacuation site',
    hEvacNote: 'Maaaring magbago ang mga evacuation site. Sundin ang tagubilin ng inyong MDRRMO sa mismong araw.',
    hEvacNone: 'Wala pang kumpirmadong evacuation site para sa munisipyong ito. Itanong sa inyong MDRRMO o barangay. Sa mga nakaraang pagputok, kinupkop ang mga residente sa ibang bayan tulad ng {h}.',
    hCall: 'Tawag',
    hCall911: 'Tawag sa 911',
    hCopy: 'Kopyahin',
    hCopied: 'Nakopya ✓',
    hSrc: 'Opisyal na pinagmulan:',

    peNoteAlert: 'Sanggunian lamang, hindi ang kasalukuyang status. Tingnan ang PHIVOLCS. Sundin ang utos ng LGU sa paglikas sa anumang alert level.',
    peDanger: 'Ang Volcano Island ay permanenteng danger zone. Huwag pumasok, kahit mababa ang alert level.',
    peBagIntro: 'Gawing madaling dalhin. Idagdag ang kailangan ng mga sanggol, matatanda at alagang hayop sa inyong sambahayan.',
    peDisclaimer: 'Gamitin ang opisyal na gabay ng PHIVOLCS sa alert level ng Bulkang Taal at ang mga tagubilin ng inyong LGU sa paglikas. Kumpirmahin ang lokal na detalye bago ibahagi ang gabay na ito.',
    peCount: '{n} sa {t} na mahahalaga ang naihanda',
    peEvacTitle: 'Ang inyong evacuation site',
    peEvacEmpty: 'Itanong sa inyong LGU ang itinakdang lugar.',
    peFamTitle: 'Ang inyong family contact',
    peFamEmpty: 'Magdagdag ng pangalan at numero ng telepono.',
    peAddSite: 'Magdagdag',
    peAddContact: 'Magdagdag',
    peEdit: 'I-edit',
    peSave: 'I-save',
    peClear: 'Burahin',
    peCancel: 'Kanselahin',
    peSiteLabel: 'Pangalan o address ng lugar',
    peNameLabel: 'Pangalan',
    pePhoneLabel: 'Numero ng telepono',
    peLocal: 'Nase-save lamang sa device na ito.',

    footDir: 'Opisyal na direktoryo ng emergency ng pamahalaan',
    footDisclaimer: 'Isang community preparedness template ito, hindi live na serbisyo ng babala. Sundin ang opisyal na tagubilin ng PHIVOLCS at LGU. Hindi pumapalit ang alert level sa utos ng paglikas.',
    footBrand: 'Preparex / Laging handa.',
  },
};

const lessons = [
  {
    id: 'before',
    title: { en: 'Before an Eruption', tl: 'Bago ang pagputok' },
    steps: [
      { icon: 'radio', en: 'Monitor official PHIVOLCS and LGU updates.', tl: 'Subaybayan ang opisyal na update ng PHIVOLCS at LGU.' },
      { icon: 'bag', en: 'Keep a go-bag ready for each family member.', tl: 'Maghanda ng go-bag para sa bawat miyembro ng pamilya.' },
    ],
  },
  {
    id: 'during',
    title: { en: 'During an Eruption', tl: 'Sa panahon ng pagputok' },
    steps: [
      { icon: 'window', en: 'Stay indoors with windows closed and wear an N95 mask.', tl: 'Manatili sa loob, isara ang mga bintana at magsuot ng N95 mask.' },
      { icon: 'phone', en: 'Charge devices and keep a radio nearby for updates.', tl: 'I-charge ang mga device at maglagay ng radyo sa malapit para sa mga update.' },
    ],
  },
  {
    id: 'after',
    title: { en: 'After an Eruption', tl: 'Matapos ang pagputok' },
    steps: [
      { icon: 'shield', en: 'Wait for LGU clearance before returning home.', tl: 'Hintayin ang pahintulot ng LGU bago umuwi.' },
      { icon: 'home', en: 'Check your home for ash, leaks and fallen objects.', tl: 'Suriin ang bahay kung may abo, tagas at nahulog na gamit.' },
    ],
  },
  {
    id: 'ashfall',
    title: { en: 'Ashfall Safety', tl: 'Kaligtasan sa abo' },
    steps: [
      { icon: 'cloud', en: 'Keep roofs and gutters clear of heavy ash.', tl: 'Panatilihing malinis ang bubong at alulod mula sa makapal na abo.' },
      { icon: 'drop', en: 'Use clean water and avoid mixing ash into water sources.', tl: 'Gumamit ng malinis na tubig at iwasang mahalo ang abo sa mga pinagkukunan ng tubig.' },
    ],
  },
  {
    id: 'vog',
    title: { en: 'Volcanic Gas (vog) & Health', tl: 'Usok bulkaniko at Kalusugan' },
    steps: [
      { icon: 'heart', en: 'Stay indoors if vog advisories are issued for your area.', tl: 'Manatili sa loob kung may vog advisory sa inyong lugar.' },
      { icon: 'pill', en: 'Follow health guidance for people with breathing trouble.', tl: 'Sundin ang gabay pangkalusugan para sa mga may hirap sa paghinga.' },
    ],
  },
];

const alertLevels = [
  { en: ['Normal', 'Stay informed and keep a family plan.'], tl: ['Normal', 'Manatiling may alam at magkaroon ng plano ng pamilya.'] },
  { en: ['Low-level unrest', 'Review your go-bag and official updates.'], tl: ['Mababang unrest', 'Suriin ang go-bag at ang mga opisyal na update.'] },
  { en: ['Increasing unrest', 'Be ready to follow LGU instructions.'], tl: ['Tumataas na unrest', 'Maging handang sumunod sa mga tagubilin ng LGU.'] },
  { en: ['Magmatic unrest', 'A hazardous eruption is possible. Be ready to leave.'], tl: ['Magmatic unrest', 'Posible ang mapanganib na pagputok. Maging handang lumikas.'] },
  { en: ['Hazardous eruption imminent', 'Follow official evacuation orders immediately.'], tl: ['Nalalapit ang mapanganib na pagputok', 'Sundin agad ang opisyal na utos sa paglikas.'] },
  { en: ['Hazardous eruption ongoing', 'Stay away from danger zones. Follow authorities.'], tl: ['Kasalukuyang mapanganib na pagputok', 'Lumayo sa mga danger zone. Sundin ang mga awtoridad.'] },
];

const tiers = [
  {
    range: '0–1',
    title: ['Light Preparedness Quiz', 'Pagsusulit sa Paunang Paghahanda'],
    prepTitle: ['Light preparation', 'Paunang paghahanda'],
    prep: [
      ['Know where to find official PHIVOLCS and LGU updates.', 'Alamin kung saan makikita ang opisyal na mga abiso ng PHIVOLCS at ng LGU.'],
      ['Save your barangay and LGU emergency contacts.', 'I-save ang mga pang-emergency na kontak ng barangay at LGU.'],
      ['Ask your LGU which evacuation site serves your household.', 'Alamin sa LGU kung saang evacuation center dapat pumunta ang inyong pamilya.'],
      ['Stay out of Taal Volcano Island, a Permanent Danger Zone.', 'Huwag pumasok sa Pulo ng Bulkang Taal, isang Permanent Danger Zone.'],
    ],
    quiz: [
      {
        q: ['Where should you check Taal’s official alert status?', 'Saan dapat tingnan ang opisyal na alert status ng Taal?'],
        c: [['A forwarded message', 'Isang forwarded na mensahe'], ['A PHIVOLCS bulletin', 'Isang bulletin ng PHIVOLCS'], ['An undated screenshot', 'Isang screenshot na walang petsa']],
        a: 1,
        why: ['PHIVOLCS publishes official Taal bulletins, while your LGU provides local instructions.', 'Naglalabas ng opisyal na bulletin sa Taal ang PHIVOLCS, habang ang LGU ang nagbibigay ng lokal na tagubilin.'],
      },
      {
        q: ['What should you do about Taal Volcano Island?', 'Ano ang dapat mong gawin tungkol sa Pulo ng Bulkang Taal?'],
        c: [['Stay out of the entire island', 'Lumayo sa buong pulo'], ['Enter if the alert is low', 'Pumasok kung mababa ang alerto'], ['Avoid only the crater rim', 'Iwasan lamang ang gilid ng bunganga']],
        a: 0,
        why: ['The entire island is a Permanent Danger Zone, even at low alert levels.', 'Ang buong pulo ay Permanent Danger Zone, kahit mababa ang alert level.'],
      },
      {
        q: ['What should you find out before an evacuation?', 'Ano ang dapat alamin bago ang paglikas?'],
        c: [['Which shortcuts neighbors use', 'Anong shortcut ang ginagamit ng mga kapitbahay'], ['Where the best viewing spot is', 'Saan ang pinakamagandang tanawan'], ['Your LGU’s designated evacuation site', 'Ang itinakdang evacuation site ng inyong LGU']],
        a: 2,
        why: ['Your barangay or LGU can tell you where your household should go.', 'Masasabi ng inyong barangay o LGU kung saan dapat pumunta ang inyong sambahayan.'],
      },
    ],
  },
  {
    range: '2–3',
    title: ['Heightened Preparedness Quiz', 'Pagsusulit sa Mas Masusing Paghahanda'],
    prepTitle: ['Heightened preparation', 'Mas masusing paghahanda'],
    prep: [
      ['Complete your go-bag with water, ready-to-eat food, and essential medicines.', 'Kumpletuhin ang go-bag: tubig, pagkaing handa nang kainin, at mahahalagang gamot.'],
      ['Pack well-fitting N95 masks and protective goggles for ashfall.', 'Maghanda ng N95 mask na lapat sa mukha at salamin proteksiyon laban sa abo.'],
      ['Agree on a family meeting point outside the danger zone.', 'Magtakda ng tagpuan ng pamilya sa labas ng mapanganib na lugar.'],
      ['Confirm the evacuation route and destination with your LGU.', 'Kumpirmahin sa LGU ang ruta at lugar ng paglikas.'],
    ],
    quiz: [
      {
        q: ['What belongs in a ready-to-grab go-bag?', 'Ano ang dapat nasa nakahandang go-bag?'],
        c: [['Only cash and a charger', 'Pera at charger lamang'], ['Only clothes and toiletries', 'Damit at gamit sa banyo lamang'], ['Water, ready-to-eat food, and essential medicines', 'Tubig, pagkaing handa nang kainin, at mahahalagang gamot']],
        a: 2,
        why: ['A go-bag should cover basic needs and the essential medicines your household uses.', 'Dapat saklaw ng go-bag ang mga pangunahing pangangailangan at ang mahahalagang gamot ng inyong sambahayan.'],
      },
      {
        q: ['Which mask should you pack for ashfall?', 'Anong mask ang dapat ihanda para sa pag-ulan ng abo?'],
        c: [['A well-fitting N95', 'N95 na lapat sa mukha'], ['A wet handkerchief', 'Basang panyo'], ['A loose cloth mask', 'Maluwag na telang mask']],
        a: 0,
        why: ['A well-fitting N95 helps limit the inhalation of fine ash.', 'Nakakatulong ang N95 na lapat sa mukha na mabawasan ang paghinga ng pinong abo.'],
      },
      {
        q: ['What should your family do before leaving becomes urgent?', 'Ano ang dapat gawin ng pamilya bago maging madalian ang paglikas?'],
        c: [['Wait until you are separated to make a plan', 'Maghintay na magkahiwalay bago magplano'], ['Agree on a meeting point and confirm the LGU route', 'Magkasundo sa tagpuan at kumpirmahin ang ruta ng LGU'], ['Choose a shortcut without checking', 'Pumili ng shortcut nang hindi sinusuri']],
        a: 1,
        why: ['A meeting point and a confirmed evacuation route help the household act together.', 'Ang tagpuan at kumpirmadong ruta ng paglikas ay tumutulong sa sambahayan na kumilos nang sabay-sabay.'],
      },
    ],
  },
  {
    range: '4–5',
    title: ['Emergency Preparedness Quiz', 'Pagsusulit sa Paghahanda sa Emergency'],
    prepTitle: ['Full readiness', 'Ganap na kahandaan'],
    prep: [
      ['Follow LGU evacuation orders; this page is not an evacuation order.', 'Sumunod sa utos ng LGU na lumikas; hindi utos sa paglikas ang pahinang ito.'],
      ['Leave promptly when ordered and use only the official route.', 'Lumikas agad kapag inutusan at gamitin lamang ang opisyal na ruta.'],
      ['During ashfall, stay indoors if not ordered to leave; wear a well-fitting N95 and goggles if you must go outside.', 'Kapag umuulan ng abo, manatili sa loob kung walang utos na lumikas; magsuot ng N95 na lapat sa mukha at salamin proteksiyon kung kailangang lumabas.'],
      ['Return only after local authorities say it is safe.', 'Bumalik lamang kapag sinabi ng lokal na awtoridad na ligtas na.'],
    ],
    quiz: [
      {
        q: ['Your LGU orders an evacuation; what should you do?', 'Nag-utos ng paglikas ang LGU; ano ang dapat mong gawin?'],
        c: [['Wait until you can see ash', 'Maghintay hanggang makita mo ang abo'], ['Leave promptly on the official route', 'Lumikas agad gamit ang opisyal na ruta'], ['Take an unofficial shortcut', 'Gumamit ng shortcut na hindi opisyal']],
        a: 1,
        why: ['Follow the LGU’s evacuation order, route, and destination promptly.', 'Sundin agad ang utos, ruta, at destinasyon ng paglikas ng LGU.'],
      },
      {
        q: ['If you must go outside during ashfall, what should you wear?', 'Kung kailangan mong lumabas habang umuulan ng abo, ano ang isusuot mo?'],
        c: [['A hat and sunglasses only', 'Sombrero at salamin sa araw lamang'], ['A scarf and open sandals', 'Bandana at bukas na sandalyas'], ['A well-fitting N95 and protective goggles', 'N95 na lapat sa mukha at salamin proteksiyon']],
        a: 2,
        why: ['A well-fitting N95 and protective goggles help keep ash out of your airways and eyes.', 'Nakakatulong ang N95 na lapat sa mukha at salamin proteksiyon para hindi makapasok ang abo sa daanan ng hangin at sa mata.'],
      },
      {
        q: ['When should you return to an evacuated area?', 'Kailan ka dapat bumalik sa lugar na inilikas?'],
        c: [['When local authorities give clearance', 'Kapag nagbigay ng clearance ang lokal na awtoridad'], ['As soon as the sky looks clear', 'Sa sandaling maaliwalas ang langit'], ['When neighbors start returning', 'Kapag nagsimula nang bumalik ang mga kapitbahay']],
        a: 0,
        why: ['Only return when local authorities say it is safe.', 'Bumalik lamang kapag sinabi ng lokal na awtoridad na ligtas na.'],
      },
    ],
  },
];

const leaveSteps = [
  {
    icon: 'route',
    en: ['Leave when the LGU says.', 'Take your go-bag. Help children, older people and anyone who needs support.'],
    tl: ['Lumikas kapag sinabi ng LGU.', 'Dalhin ang go-bag. Tulungan ang mga bata, matatanda at sinumang nangangailangan ng suporta.'],
  },
  {
    icon: 'pin',
    en: ['Use official directions.', 'Go to the site assigned by your LGU. Do not use unofficial routes.'],
    tl: ['Sundin ang opisyal na direksyon.', 'Pumunta sa lugar na itinakda ng inyong LGU. Huwag gumamit ng mga rutang hindi opisyal.'],
  },
  {
    icon: 'users',
    en: ['Keep your family together.', 'Tell your family contact where you are. Return only when authorities say it is safe.'],
    tl: ['Manatiling magkakasama ang pamilya.', 'Sabihin sa inyong family contact kung nasaan kayo. Bumalik lamang kapag sinabi ng awtoridad na ligtas na.'],
  },
];

const bagItems = [
  { id: 'water', icon: 'drop', en: ['Drinking water', 'Pack safe drinking water.'], tl: ['Inuming tubig', 'Magdala ng ligtas na inuming tubig.'] },
  { id: 'food', icon: 'box', en: ['Ready-to-eat food', 'Choose food your family can eat.'], tl: ['Pagkaing handa nang kainin', 'Pumili ng pagkaing kaya ng pamilya ninyong kainin.'] },
  { id: 'meds', icon: 'pill', en: ['Personal medicines', 'Bring medicines you normally use.'], tl: ['Personal na gamot', 'Dalhin ang mga gamot na regular ninyong ginagamit.'] },
  { id: 'light', icon: 'flash', en: ['Light & communication', 'Pack a flashlight, radio and power bank.'], tl: ['Ilaw at komunikasyon', 'Magdala ng flashlight, radyo at power bank.'] },
  { id: 'docs', icon: 'folder', en: ['Important documents', 'Keep copies in a waterproof pouch.'], tl: ['Mahahalagang dokumento', 'Itago ang mga kopya sa waterproof na lalagyan.'] },
  { id: 'ash', icon: 'shield', en: ['Ash & personal protection', 'Pack N95 masks, goggles and hygiene items.'], tl: ['Proteksyon laban sa abo at personal', 'Magdala ng N95 mask, goggles at gamit sa kalinisan.'] },
];

const BALAI = ['Purpose-built DHSUD-BALAI facility', 'Pasilidad na itinayo ng DHSUD-BALAI'];
const HOST_CALACA = ['In Calaca, a host town for Lemery evacuees', 'Sa Calaca, bayang kumupkop sa mga evacuee ng Lemery'];

const evacSites = {
  Agoncillo: { sites: [
    ['Agoncillo Central School'],
    ['PAGCOR Socio Civic Center', ['Barangay Pansipit', 'Barangay Pansipit']],
    ['Coral na Munti Elementary School'],
    ['Pook Elementary School'],
    ['Plaza Elena (Sta. Elena Plaza)'],
  ] },
  Alitagtag: { sites: [
    ['Barangay San Juan Evacuation Center', BALAI],
    ['Alitagtag Covered Court'],
  ] },
  Balete: { sites: [
    ['Malabanan Elementary School', ['Barangay Malabanan', 'Barangay Malabanan']],
  ] },
  Cuenca: { sites: [
    ['Cuenca Central School'],
  ] },
  Laurel: { sites: [
    ['Ticub Elementary School', ['Barangay Ticub', 'Barangay Ticub']],
    ['As-Is Elementary School'],
    ['San Gregorio Integrated School', ['Barangay San Gregorio', 'Barangay San Gregorio']],
  ] },
  Lemery: { sites: [
    ['Lemery Municipal Covered Court'],
    ['Lumbang Calzada Elementary School', HOST_CALACA],
    ['Baclas Elementary School', HOST_CALACA],
    ['Bauan Technical High School', ['In Bauan, a host town for Lemery evacuees', 'Sa Bauan, bayang kumupkop sa mga evacuee ng Lemery']],
  ] },
  Malvar: { sites: [
    ['Malvar Cultural Gym'],
    ['Batangas State University (Malvar Campus)'],
    ['Luta Norte Gym & Luta Sur Gym'],
  ] },
  Mataasnakahoy: { sites: [
    ['Barangay Dos (Barangay II) Evacuation Center', BALAI],
    ['Mataas na Kahoy Central School'],
  ] },
  'San Jose': { sites: [
    ['San Jose Covered Court & Edgardo Umali Social Hall'],
    ['Banay-Banay Elementary School'],
    ['Palanca Covered Court & PILMES (Poblacion)'],
  ] },
  'San Nicolas': { sites: [], hosts: ['Nasugbu', 'Nasugbu'] },
  'Santa Teresita': { sites: [
    ['Barangay Calayaan Evacuation Center', BALAI],
  ] },
  Taal: { sites: [], hosts: ['Nasugbu and Batangas City', 'Nasugbu at Lungsod ng Batangas'] },
  Talisay: { sites: [], hosts: ['Santo Tomas City and Nasugbu', 'Lungsod ng Santo Tomas at Nasugbu'] },
};

const lgus = [
  { name: 'Agoncillo', primary: '0975-732-5274', more: [['(043) 773-6880 loc. 121', 'MDRRMO'], ['0915-261-9656', 'PNP'], ['0915-601-6791', 'BFP']] },
  { name: 'Alitagtag', primary: '0923-700-5947', more: [['0917-850-8183', ''], ['(043) 772-0005', 'MDRRMO'], ['(043) 774-0331', 'BFP']] },
  { name: 'Balete', primary: '0930-186-0770', more: [['0920-592-2480', ''], ['(043) 740-9638', '']] },
  { name: 'Cuenca', primary: '0917-834-2607', more: [['(043) 774-3376', '']] },
  { name: 'Laurel', primary: '0950-443-4219', more: [] },
  { name: 'Lemery', primary: '0908-364-8329', more: [['0915-676-1424', ''], ['0939-146-3726', ''], ['(043) 726-3223', '']] },
  { name: 'Malvar', primary: '0917-179-7408', more: [['0906-701-9540', ''], ['0921-546-8364', ''], ['(043) 406-3166', 'MDRRMO'], ['0998-598-5695', 'PNP'], ['0936-422-8755', 'BFP']] },
  { name: 'Mataasnakahoy', primary: '0977-682-5025', more: [['0999-796-3835', '']] },
  { name: 'San Jose', primary: '0916-512-1163', more: [] },
  { name: 'San Nicolas', primary: '0982-867-4563', more: [['0936-936-0250', '']] },
  { name: 'Santa Teresita', primary: '0917-520-1408', more: [] },
  { name: 'Taal', primary: '0908-930-4167', more: [['(043) 214-2167', 'PNP'], ['(043) 411-1550', 'BFP']] },
  { name: 'Talisay', primary: '0977-273-6033', more: [['0919-002-6621', ''], ['(043) 302-1690', 'MDRRMO']] },
];

const homeView = document.getElementById('view-home');
const guideView = document.getElementById('view-guide');
const heroTitle = document.getElementById('hero-title');

const langButtons = document.querySelectorAll('.lang-btn');
const tierButtons = document.querySelectorAll('.level-btn');
const sectionButtons = document.querySelectorAll('.section-btn');
const panels = document.querySelectorAll('.panel');

const quizCardsBox = document.getElementById('quiz-cards');
const summaryView = document.getElementById('view-summary');
const heroLink = document.getElementById('hero-link');
const modal = document.getElementById('modal');
const modalBox = document.getElementById('modal-box');

const lessonTabs = document.getElementById('lesson-tabs');
const lessonsBox = document.getElementById('lessons');

const lguSelect = document.getElementById('lgu-select');
const lguHint = document.getElementById('lgu-hint');
const lguResult = document.getElementById('lgu-result');

const levelsBox = document.getElementById('pe-levels');
const leaveBox = document.getElementById('pe-steps');
const bagBox = document.getElementById('pe-bag');
const bagCount = document.getElementById('pe-count');

const evacText = document.getElementById('evac-text');
const evacEdit = document.getElementById('evac-edit');
const evacForm = document.getElementById('evac-form');
const evacInput = document.getElementById('evac-input');

const famText = document.getElementById('fam-text');
const famEdit = document.getElementById('fam-edit');
const famForm = document.getElementById('fam-form');
const famName = document.getElementById('fam-name');
const famPhone = document.getElementById('fam-phone');

const savedLang = loadSaved('taal-lang', 'en');
let currentLang = (savedLang === 'tl' || savedLang === 'en') ? savedLang : 'en';
let activeTier = 1;
let activeLesson = lessons[0].id;
let learnedSteps = asStringArray(loadSaved('taal-learned', []));
let packedItems = asStringArray(loadSaved('taal-bag', ['water', 'food']));
let evacSite = asString(loadSaved('taal-evac', ''), '');
let family = (function () {
  const raw = asObject(loadSaved('taal-family', { name: '', phone: '' }), { name: '', phone: '' });
  return {
    name: asString(raw.name, ''),
    phone: asString(raw.phone, '')
  };
})();

function setLanguage(lang) {
  currentLang = (lang === 'tl') ? 'tl' : 'en';
  const t = words[currentLang];
  document.documentElement.lang = currentLang;

  const translatable = document.querySelectorAll('[data-i18n]');
  for (const element of translatable) {
    const key = element.dataset.i18n;
    if (typeof t[key] === 'string') element.textContent = t[key];
  }

  heroTitle.innerHTML = t.heroTitle;

  for (const button of langButtons) {
    const isActive = button.dataset.lang === currentLang;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  }

  evacInput.placeholder = t.peSiteLabel;
  famName.placeholder = t.peNameLabel;
  famPhone.placeholder = t.pePhoneLabel;
  heroLink.setAttribute('aria-label', t.summaryOpen);

  saveData('taal-lang', currentLang);

  buildQuizCards();
  buildLessons();
  buildLevels();
  buildLeaveSteps();
  buildBag();
  buildSummary();
  showPersonal();
  updateLgu(false);
  renderModal();
}

for (const button of langButtons) {
  button.addEventListener('click', function () {
    setLanguage(button.dataset.lang);
  });
}

const LETTERS = ['A', 'B', 'C'];
let modalState = null;
let modalTrigger = null;

function buildQuizCards() {
  const t = words[currentLang];
  let html = '';
  for (let i = 0; i < tiers.length; i++) {
    const tier = tiers[i];
    html += `
      <button class="card card-blue quiz-launch" type="button" data-quiz="${i}" aria-haspopup="dialog">
        <span class="card-top"><span>0${i + 1}</span><span aria-hidden="true">${icon('ext')}</span></span>
        <span class="card-title">${tier.title[currentLang === 'tl' ? 1 : 0]}</span>
        <span class="card-sub">${t.levels} ${tier.range}</span>
        <span class="card-link">${t.startQuiz}</span>
      </button>`;
  }
  quizCardsBox.innerHTML = html;
}

function openModal(type, tierIndex, trigger) {
  modalState = { type: type, tier: tierIndex, answers: [null, null, null] };
  modalTrigger = trigger || null;
  renderModal();
  if (!modal.open) modal.showModal();
  document.body.style.overflow = 'hidden';
}

function renderModal(focusSelector) {
  if (!modalState) return;
  const t = words[currentLang];
  const L = currentLang === 'tl' ? 1 : 0;
  const tier = tiers[modalState.tier];
  let html = '';

  if (modalState.type === 'prep') {
    modal.className = 'modal modal-prep';
    let items = '';
    for (const item of tier.prep) {
      items += '<li><strong>' + item[L] + '</strong></li>';
    }
    html = `
      <div class="modal-head">
        <div>
          <p class="modal-kicker">${t.levels} ${tier.range}</p>
          <h2 class="modal-title" id="modal-title">${t.prepHeading}</h2>
        </div>
        <button class="modal-close" type="button">${t.close}</button>
      </div>
      <p class="modal-sub">${tier.prepTitle[L]}</p>
      <ul class="prep-list">${items}</ul>
      <p class="modal-note">${t.prepNote}</p>
      <p class="modal-source">${t.source}</p>`;
  } else {
    modal.className = 'modal modal-quiz';
    let cards = '';
    for (let qi = 0; qi < tier.quiz.length; qi++) {
      const q = tier.quiz[qi];
      const picked = modalState.answers[qi];
      const answered = picked !== null;

      let choices = '';
      for (let ci = 0; ci < q.c.length; ci++) {
        let cls = 'qz-choice';
        if (answered && ci === q.a) cls += ' is-right';
        if (answered && ci === picked && picked !== q.a) cls += ' is-wrong';
        choices += `<button class="${cls}" type="button" data-q="${qi}" data-c="${ci}" aria-disabled="${answered ? 'true' : 'false'}">${LETTERS[ci]}. ${q.c[ci][L]}</button>`;
      }

      let feedback = t.quizChoose;
      let fbClass = 'qz-feedback';
      if (answered) {
        const ok = picked === q.a;
        feedback = (ok ? t.quizCorrect : t.quizWrong.replace('{l}', LETTERS[q.a])) + ' ' + q.why[L];
        fbClass += ok ? ' good' : ' bad';
      }

      cards += `
        <div class="qz-card">
          <p class="qz-no">${t.question} ${qi + 1}</p>
          <h3 class="qz-q" id="qz-q${qi}">${q.q[L]}</h3>
          <div class="qz-choices" role="group" aria-labelledby="qz-q${qi}">${choices}</div>
          <p class="${fbClass}" aria-live="polite">${feedback}</p>
        </div>`;
    }
    html = `
      <div class="modal-head">
        <div>
          <p class="modal-kicker">0${modalState.tier + 1} ${t.levels} ${tier.range}</p>
          <h2 class="modal-title" id="modal-title">${tier.title[L]}</h2>
        </div>
        <button class="modal-close" type="button">${t.close}</button>
      </div>
      <div class="qz-grid">${cards}</div>
      <p class="modal-source">${t.source}</p>`;
  }

  modalBox.innerHTML = html;

  if (focusSelector) {
    const target = modalBox.querySelector(focusSelector);
    if (target) target.focus();
  }
}

modalBox.addEventListener('click', function (event) {
  if (event.target.closest('.modal-close')) {
    modal.close();
    return;
  }
  const choice = event.target.closest('.qz-choice');
  if (choice && modalState && modalState.type === 'quiz') {
    const qi = Number(choice.dataset.q);
    if (modalState.answers[qi] !== null) return;
    modalState.answers[qi] = Number(choice.dataset.c);
    const sel = '.qz-choice[data-q="' + qi + '"][data-c="' + choice.dataset.c + '"]';
    renderModal(sel);
    const fresh = modalBox.querySelector(sel);
    if (fresh) {
      const wrong = fresh.classList.contains('is-wrong');
      addPressAnimation(fresh, wrong ? 'anim-wrong' : 'anim-correct', 700);
      playSound(wrong ? 'wrong' : 'correct');
    }
  }
});

modal.addEventListener('click', function (event) {
  if (event.target === modal) modal.close();
});

modal.addEventListener('close', function () {
  modalState = null;
  document.body.style.overflow = '';
  if (modalTrigger && document.contains(modalTrigger)) modalTrigger.focus();
  modalTrigger = null;
});

quizCardsBox.addEventListener('click', function (event) {
  const card = event.target.closest('.quiz-launch');
  if (!card) return;
  openModal('quiz', Number(card.dataset.quiz), card);
});

for (const button of tierButtons) {
  button.addEventListener('click', function () {
    activeTier = Number(button.dataset.tier);
    for (const b of tierButtons) {
      const isActive = b === button;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    }
    openModal('prep', activeTier, button);
  });
}

const panelNames = ['what-to-do', 'hotlines', 'evacuate'];

function clearPanelHash() {
  const cleanUrl = location.pathname + location.search;
  history.replaceState(null, '', cleanUrl);
}

function openPanel(name) {
  for (const panel of panels) {
    panel.hidden = (panel.id !== 'panel-' + name);
  }
  for (const button of sectionButtons) {
    const isOpen = button.dataset.panel === name;
    button.classList.toggle('open', isOpen);
    button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }
}

function showPage() {
  const name = location.hash.slice(1);

  homeView.hidden = true;
  guideView.hidden = true;
  summaryView.hidden = true;

  if (panelNames.includes(name)) {
    guideView.hidden = false;
    openPanel(name);
  } else if (name === 'summary') {
    summaryView.hidden = false;
    openPanel(null);
  } else {
    homeView.hidden = false;
    openPanel(null);
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', showPage);

for (const button of sectionButtons) {
  button.addEventListener('click', function () {
    const alreadyOpen = button.classList.contains('open');
    if (alreadyOpen) {
      openPanel(null);
      clearPanelHash();
    } else {
      openPanel(button.dataset.panel);
      history.replaceState(null, '', '#' + button.dataset.panel);
    }
  });
}

for (const button of document.querySelectorAll('.collapse-btn')) {
  button.addEventListener('click', function () {
    const panel = button.closest('.panel');
    openPanel(null);
    clearPanelHash();
    if (panel) {
      const trigger = document.querySelector('.section-btn[data-panel="' + panel.id.replace('panel-', '') + '"]');
      if (trigger) trigger.focus();
    }
  });
}

function buildLessons() {
  const t = words[currentLang];
  let tabsHtml = '';
  let lessonsHtml = '';

  for (const lesson of lessons) {
    const isActive = lesson.id === activeLesson;
    const tabClass = isActive ? 'lesson-tab active' : 'lesson-tab';
    tabsHtml += `<button class="${tabClass}" type="button" role="tab" aria-selected="${isActive ? 'true' : 'false'}" aria-controls="lesson-${lesson.id}" id="tab-${lesson.id}" data-id="${lesson.id}">${lesson.title[currentLang]}</button>`;

    let stepsHtml = '';
    for (let i = 0; i < lesson.steps.length; i++) {
      const step = lesson.steps[i];
      const stepId = lesson.id + '-' + (i + 1);
      const isLearned = learnedSteps.includes(stepId);

      stepsHtml += `
        <div class="step">
          <div class="step-top">
            <span class="step-icon" aria-hidden="true">${icon(step.icon)}</span>
            <span class="step-no">${t.step} ${i + 1}</span>
          </div>
          <p class="step-text">${step[currentLang]}</p>
          <label class="check">
            <input type="checkbox" data-step="${stepId}" ${isLearned ? 'checked' : ''}>
            <span class="check-label">${isLearned ? t.learned : t.mark}</span>
          </label>
        </div>`;
    }

    lessonsHtml += `
      <section class="lesson" id="lesson-${lesson.id}" role="tabpanel" aria-labelledby="tab-${lesson.id}">
        <h4>${lesson.title[currentLang]}</h4>
        <div class="steps">${stepsHtml}</div>
      </section>`;
  }

  lessonTabs.innerHTML = tabsHtml;
  lessonsBox.innerHTML = lessonsHtml;
}

lessonTabs.addEventListener('click', function (event) {
  const tab = event.target.closest('.lesson-tab');
  if (!tab) return;

  activeLesson = tab.dataset.id;
  for (const b of lessonTabs.querySelectorAll('.lesson-tab')) {
    const isActive = b === tab;
    b.classList.toggle('active', isActive);
    b.setAttribute('aria-selected', isActive ? 'true' : 'false');
  }
  const target = document.getElementById('lesson-' + activeLesson);
  smoothScrollTo(target, 'start');
});

lessonsBox.addEventListener('change', function (event) {
  const box = event.target;
  if (!box.dataset.step) return;

  const stepId = box.dataset.step;
  if (box.checked) {
    learnedSteps.push(stepId);
  } else {
    learnedSteps = learnedSteps.filter(function (id) { return id !== stepId; });
  }
  saveData('taal-learned', learnedSteps);
  playSound(box.checked ? 'check' : 'uncheck');

  const t = words[currentLang];
  box.nextElementSibling.textContent = box.checked ? t.learned : t.mark;
});

function fallbackCopyText(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'absolute';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (error) {
    ok = false;
  }
  document.body.removeChild(area);
  return ok;
}

document.addEventListener('click', function (event) {
  const button = event.target.closest('.copy-btn');
  if (!button || button.disabled) return;

  const textToCopy = button.dataset.copy || '';
  const label = button.querySelector('.copy-label');
  const originalText = label ? label.textContent : '';

  const showCopied = function () {
    button.classList.add('copied');
    if (label) label.textContent = words[currentLang].hCopied;
    setTimeout(function () {
      button.classList.remove('copied');
      if (label) label.textContent = words[currentLang].hCopy;
    }, 1600);
  };

  const showFailed = function () {
    if (label) label.textContent = currentLang === 'tl' ? 'Hindi nakopya' : 'Copy failed';
    setTimeout(function () {
      if (label) label.textContent = originalText || words[currentLang].hCopy;
    }, 1600);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(textToCopy).then(showCopied).catch(function () {
      if (fallbackCopyText(textToCopy)) {
        showCopied();
      } else {
        showFailed();
      }
    });
  } else if (fallbackCopyText(textToCopy)) {
    showCopied();
  } else {
    showFailed();
  }
});

function telNumber(text) {
  return text.split(' loc')[0].replace(/[^\d+]/g, '');
}

for (let i = 0; i < lgus.length; i++) {
  const option = document.createElement('option');
  option.value = i;
  option.textContent = lgus[i].name;
  lguSelect.append(option);
}

function updateLgu(scrollToCard) {
  const t = words[currentLang];

  if (lguSelect.value === '') {
    lguHint.hidden = false;
    lguResult.innerHTML = '';
    return;
  }

  const lgu = lgus[Number(lguSelect.value)];
  if (!lgu) {
    lguHint.hidden = false;
    lguResult.innerHTML = '';
    return;
  }
  lguHint.hidden = true;

  let moreHtml = '';
  if (lgu.more.length === 0) {
    moreHtml = `<p class="hl-desc">${t.hNoMore}</p>`;
  } else {
    moreHtml = '<ul class="hl-list">';
    for (const item of lgu.more) {
      const label = item[1] ? `<span>${item[1]}</span>` : '<span></span>';
      moreHtml += `<li><a href="tel:${telNumber(item[0])}">${item[0]}</a>${label}</li>`;
    }
    moreHtml += '</ul>';
  }

  const L = currentLang === 'tl' ? 1 : 0;
  const evac = evacSites[lgu.name] || { sites: [] };
  let evacHtml = '';
  if (evac.sites.length) {
    evacHtml = '<ul class="evac-list">';
    for (const site of evac.sites) {
      const detail = site[1] ? `<span>${site[1][L]}</span>` : '';
      evacHtml += `<li><strong>${site[0]}</strong>${detail}</li>`;
    }
    evacHtml += '</ul>';
  } else {
    const hosts = evac.hosts ? evac.hosts[L] : '';
    evacHtml = `<p class="hl-desc">${t.hEvacNone.replace('{h}', hosts)}</p>`;
  }

  lguResult.innerHTML = `
    <div class="hotline-card">
      <h5>${lgu.name} MDRRMO</h5>
      <p class="hl-label">${t.hPrimary}</p>
      <p class="hl-num"><a href="tel:${telNumber(lgu.primary)}">${lgu.primary}</a></p>
      <div class="hl-actions">
        <a class="call-btn" href="tel:${telNumber(lgu.primary)}">${icon('call')}<span>${t.hCall}</span></a>
        <button class="copy-btn" type="button" data-copy="${lgu.primary}">${icon('copy')}<span class="copy-label">${t.hCopy}</span></button>
      </div>
      <p class="hl-label">${t.hMore}</p>
      ${moreHtml}
      <p class="hl-label">${t.hEvac}</p>
      ${evacHtml}
      <p class="hl-src">${t.hEvacNote}</p>
    </div>`;

  if (scrollToCard) {
    smoothScrollTo(lguResult, 'nearest');
  }
}

lguSelect.addEventListener('change', function () {
  updateLgu(true);
});

function buildLevels() {
  let html = '';

  for (let n = 0; n < alertLevels.length; n++) {
    const level = alertLevels[n][currentLang];
    html += `
      <div class="box">
        <div class="level-top">
          <span class="level-badge">${n}</span>
        </div>
        <h5>${level[0]}</h5>
        <p>${level[1]}</p>
      </div>`;
  }
  levelsBox.innerHTML = html;
}

function buildLeaveSteps() {
  let html = '';

  for (let i = 0; i < leaveSteps.length; i++) {
    const step = leaveSteps[i];
    html += `
      <div class="box">
        <p class="step-big">${icon(step.icon)}</p>
        <h5>${i + 1}. ${step[currentLang][0]}</h5>
        <p>${step[currentLang][1]}</p>
      </div>`;
  }
  leaveBox.innerHTML = html;
}

function buildBag() {
  let html = '';

  for (const item of bagItems) {
    const packed = packedItems.includes(item.id);

    html += `
      <label class="box bag-item ${packed ? 'packed' : ''}">
        <span class="bag-top">
          <input type="checkbox" data-bag="${item.id}" ${packed ? 'checked' : ''}>
          ${icon(item.icon)}
          <span class="bag-title">${item[currentLang][0]}</span>
        </span>
        <span>${item[currentLang][1]}</span>
      </label>`;
  }
  bagBox.innerHTML = html;
  updateBagCount();
}

function updateBagCount() {
  const text = words[currentLang].peCount;
  bagCount.textContent = text.replace('{n}', packedItems.length).replace('{t}', bagItems.length);
}

bagBox.addEventListener('change', function (event) {
  const box = event.target;
  if (!box.dataset.bag) return;

  const itemId = box.dataset.bag;
  if (box.checked) {
    packedItems.push(itemId);
  } else {
    packedItems = packedItems.filter(function (id) { return id !== itemId; });
  }
  box.closest('.bag-item').classList.toggle('packed', box.checked);
  saveData('taal-bag', packedItems);
  updateBagCount();
  playSound(box.checked ? 'check' : 'uncheck');
});

function showPersonal() {
  const t = words[currentLang];

  evacText.textContent = evacSite || t.peEvacEmpty;
  evacEdit.textContent = evacSite ? t.peEdit : t.peAddSite;

  famText.textContent = '';
  if (family.name || family.phone) {
    if (family.name) famText.append(family.name + ' ');
    if (family.phone) {
      const link = document.createElement('a');
      link.href = 'tel:' + family.phone.replace(/[^\d+]/g, '');
      link.textContent = family.phone;
      famText.append(link);
    }
  } else {
    famText.textContent = t.peFamEmpty;
  }
  famEdit.textContent = (family.name || family.phone) ? t.peEdit : t.peAddContact;
}

function editEvac(editing) {
  evacForm.hidden = !editing;
  evacText.hidden = editing;
  evacEdit.hidden = editing;
  if (editing) {
    evacInput.value = evacSite;
    evacInput.focus();
  }
}

function editFamily(editing) {
  famForm.hidden = !editing;
  famText.hidden = editing;
  famEdit.hidden = editing;
  if (editing) {
    famName.value = family.name;
    famPhone.value = family.phone;
    famName.focus();
  }
}

evacEdit.addEventListener('click', function () { editEvac(true); });
document.getElementById('evac-cancel').addEventListener('click', function () { editEvac(false); });
document.getElementById('evac-clear').addEventListener('click', function () {
  evacSite = '';
  saveData('taal-evac', evacSite);
  showPersonal();
  editEvac(false);
});
evacForm.addEventListener('submit', function (event) {
  event.preventDefault();
  evacSite = evacInput.value.trim();
  saveData('taal-evac', evacSite);
  showPersonal();
  editEvac(false);
});

famEdit.addEventListener('click', function () { editFamily(true); });
document.getElementById('fam-cancel').addEventListener('click', function () { editFamily(false); });
document.getElementById('fam-clear').addEventListener('click', function () {
  family = { name: '', phone: '' };
  saveData('taal-family', family);
  showPersonal();
  editFamily(false);
});
famForm.addEventListener('submit', function (event) {
  event.preventDefault();
  family = { name: famName.value.trim(), phone: famPhone.value.trim() };
  saveData('taal-family', family);
  showPersonal();
  editFamily(false);
});

function addPressAnimation(element, className, duration) {
  if (!element) return;
  element.classList.remove(className);
  void element.offsetWidth;
  element.classList.add(className);
  window.setTimeout(function () {
    element.classList.remove(className);
  }, duration || 600);
}

const summaryCalls = [
  { num: '911', tel: '911', nameKey: 'hNationalName', descKey: 'hNationalDesc' },
  { num: '(02) 8426-1468', tel: '+63284261468', name: 'PHIVOLCS', descKey: 'hPhivolcsDesc' },
  { num: '(02) 8284-0800', tel: '+63282840800', name: 'PAGASA', descKey: 'hPagasaDesc' },
  { num: '143', tel: '143', name: 'Philippine Red Cross', descKey: 'hPrcDesc' },
  { num: '(02) 8426-0219', tel: '+63284260219', name: 'Bureau of Fire Protection', descKey: 'hBfpDesc' },
];

function buildSummary() {
  const t = words[currentLang];
  const box = document.getElementById('summary-body');
  if (!box) return;

  let html = `<p class="banner">${icon('triangle')}<span>${t.peDanger}</span></p>`;

  html += `<h4 class="pe-heading">${t.sumLevels}</h4><p class="pe-note">${t.peNoteAlert}</p><div class="grid3">`;
  for (let n = 0; n < alertLevels.length; n++) {
    const level = alertLevels[n][currentLang];
    html += `<div class="box"><div class="level-top"><span class="level-badge">${n}</span></div><h5>${level[0]}</h5><p>${level[1]}</p></div>`;
  }
  html += '</div>';

  html += `<h4 class="pe-heading">${t.sumSteps}</h4><div class="grid3">`;
  for (const lesson of lessons) {
    let items = '';
    for (const step of lesson.steps) items += `<li>${step[currentLang]}</li>`;
    html += `<div class="box"><div class="level-top"><span class="level-badge">${icon(lesson.steps[0].icon)}</span></div><h5>${lesson.title[currentLang]}</h5><ul class="sum-list">${items}</ul></div>`;
  }
  html += '</div>';

  html += `<h4 class="pe-heading">${t.sumCall}</h4><div class="grid3">`;
  for (const call of summaryCalls) {
    const name = call.name || t[call.nameKey];
    html += `<div class="box"><div class="level-top"><span class="level-badge">${icon('call')}</span></div><h5>${name}</h5><a class="sum-num" href="tel:${call.tel}">${call.num}</a><p>${t[call.descKey]}</p></div>`;
  }
  html += '</div>';

  html += `<h4 class="pe-heading">${t.peLeaveH}</h4><div class="grid3">`;
  for (let i = 0; i < leaveSteps.length; i++) {
    const step = leaveSteps[i][currentLang];
    html += `<div class="box"><div class="level-top"><span class="level-badge">${i + 1}</span></div><h5>${step[0]}</h5><p>${step[1]}</p></div>`;
  }
  html += '</div>';

  html += `<h4 class="pe-heading">${t.sumBag}</h4><div class="grid3">`;
  for (const item of bagItems) {
    html += `<div class="box"><div class="level-top"><span class="level-badge">${icon(item.icon)}</span></div><h5>${item[currentLang][0]}</h5><p>${item[currentLang][1]}</p></div>`;
  }
  html += '</div>';

  html += `<h4 class="pe-heading">${t.sumMore}</h4><div class="sum-links">
    <a class="sum-link sb-yellow" href="#what-to-do">${icon('hand')}<span>${t.c1Title}</span></a>
    <a class="sum-link sb-red" href="#hotlines">${icon('call')}<span>${t.c2Title}</span></a>
    <a class="sum-link sb-blue" href="#evacuate">${icon('bag')}<span>${t.c3Title}</span></a>
  </div>`;

  box.innerHTML = html;
}

let audioCtx = null;

function getAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      audioCtx = new Ctx();
    } catch (error) {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(ctx, freq, start, dur, type, vol, endFreq) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const t0 = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

const sounds = {
  level:   function (c) { tone(c, 420, 0, 0.12, 'sine', 0.18, 880); tone(c, 880, 0.09, 0.1, 'sine', 0.1); },
  lang:    function (c) { tone(c, 300, 0, 0.08, 'triangle', 0.15, 620); tone(c, 620, 0.07, 0.1, 'triangle', 0.15, 300); },
  section: function (c) { tone(c, 540, 0, 0.2, 'sawtooth', 0.05, 180); tone(c, 240, 0.16, 0.08, 'sine', 0.12); },
  copy:    function (c) { tone(c, 700, 0, 0.06, 'square', 0.05); tone(c, 1050, 0.08, 0.08, 'square', 0.05); },
  call:    function (c) { tone(c, 880, 0, 0.11, 'sine', 0.14); tone(c, 660, 0.13, 0.11, 'sine', 0.14); tone(c, 880, 0.27, 0.11, 'sine', 0.14); tone(c, 660, 0.4, 0.11, 'sine', 0.14); },
  correct: function (c) { tone(c, 523, 0, 0.12, 'sine', 0.16); tone(c, 659, 0.1, 0.12, 'sine', 0.16); tone(c, 784, 0.2, 0.2, 'sine', 0.16); },
  wrong:   function (c) { tone(c, 230, 0, 0.28, 'sawtooth', 0.09, 110); },
  soft:    function (c) { tone(c, 600, 0, 0.05, 'sine', 0.14, 400); },
  tab:     function (c) { tone(c, 350, 0, 0.1, 'triangle', 0.16, 700); },
  close:   function (c) { tone(c, 720, 0, 0.14, 'sine', 0.14, 240); },
  launch:  function (c) { tone(c, 330, 0, 0.08, 'sine', 0.17, 660); tone(c, 660, 0.07, 0.08, 'sine', 0.13, 990); tone(c, 990, 0.14, 0.1, 'sine', 0.1); },
  card:    function (c) { tone(c, 150, 0, 0.13, 'sine', 0.25, 70); tone(c, 620, 0.04, 0.08, 'triangle', 0.1); },
  back:    function (c) { tone(c, 720, 0, 0.09, 'triangle', 0.16, 520); tone(c, 520, 0.09, 0.12, 'triangle', 0.16, 320); },
  brand:   function (c) { tone(c, 988, 0, 0.4, 'sine', 0.15); tone(c, 1976, 0, 0.3, 'sine', 0.04); tone(c, 784, 0.2, 0.55, 'sine', 0.15); tone(c, 1568, 0.2, 0.4, 'sine', 0.04); },
  joy: function (c) {
    tone(c, 784, 0,    0.12, 'sine', 0.13);
    tone(c, 988, 0.08, 0.12, 'sine', 0.13);
    tone(c, 1175, 0.16, 0.2, 'sine', 0.12);
  },
  link: function (c) { tone(c, 520, 0, 0.05, 'sine', 0.12, 760); tone(c, 760, 0.04, 0.07, 'sine', 0.08); },
  check:   function (c) { tone(c, 880, 0, 0.09, 'sine', 0.16); tone(c, 1319, 0.08, 0.16, 'sine', 0.16); tone(c, 1760, 0.08, 0.1, 'sine', 0.04); },
  uncheck: function (c) { tone(c, 660, 0, 0.08, 'sine', 0.12, 440); }
};

function playSound(name) {
  const ctx = getAudio();
  if (!ctx || !sounds[name]) return;
  try {
    sounds[name](ctx);
  } catch (error) {
    return;
  }
}

const pressTypes = [
  ['.level-btn',    'anim-level-pop',      650, 'level'],
  ['.lang-btn',     'anim-lang-flip',      650, 'lang'],
  ['.section-btn',  'anim-section-slide',  650, 'joy'],
  ['.copy-btn',     'anim-copy-bounce',    650, 'copy'],
  ['.btn-call',     'anim-call-ring',      700, 'call'],
  ['.call-btn',     'anim-call-ring',      700, 'call'],
  ['.qz-choice',    'anim-quiz-pick',      500, 'soft'],
  ['.small-btn',    'anim-soft-press',     550, 'soft'],
  ['.lesson-tab',   'anim-tab-lift',       600, 'tab'],
  ['.collapse-btn', 'anim-close-spin',     550, 'close'],
  ['.modal-close',  'anim-close-spin',     550, 'close'],
  ['.quiz-launch',  'anim-launch-press',   650, 'launch'],
  ['.back-btn',     'anim-back-press',     500, 'back'],
  ['.brand',        'anim-brand-press',    650, 'brand'],
  ['.hero-link',    'anim-card-press',     650, 'launch'],
  ['.sum-link',     'anim-section-slide',  650, 'joy'],
  ['.card',         'anim-card-press',     650, 'joy'],
  ['.alert-link',   'anim-soft-press',     450, 'link'],
  ['.footer-links a','anim-soft-press',    450, 'link'],
];

document.addEventListener('click', function (event) {
  const btn = event.target.closest('button, .btn-call, .call-btn, .card, .plan-link, .alert-link, .back-btn, .brand, .hero-link, .sum-link, .footer-links a');
  if (!btn || !btn.isConnected) return;
  if (btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;

  for (const type of pressTypes) {
    if (btn.matches(type[0])) {
      addPressAnimation(btn, type[1], type[2]);
      playSound(type[3]);
      return;
    }
  }
  addPressAnimation(btn, 'anim-soft-press', 550);
  playSound('soft');
});


setLanguage(currentLang);
showPage();

