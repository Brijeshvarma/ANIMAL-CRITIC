import { Language } from '../types/wildlife';

export interface TranslationBundle {
  brandName: string;
  tagline: string;
  nav: {
    home: string;
    explore: string;
    archive: string;
    conservation: string;
    takeAction: string;
    about: string;
  };
  controls: {
    soundOn: string;
    soundOff: string;
    speciesDiscovered: string;
    language: string;
  };
  hero: {
    heading: string;
    subtitle: string;
    startExploring: string;
    discoverMission: string;
    scrollDown: string;
  };
  journey: {
    kicker: string;
    title: string;
    instruction: string;
    prevBiome: string;
    nextBiome: string;
    clickAnimalHint: string;
    discoveredBtn: string;
    alreadyDiscovered: string;
    listenCall: string;
    viewFullProfile: string;
    habitat: string;
    diet: string;
    location: string;
    facts: string;
    whyThreatened: string;
    solutions: string;
  };
  animationStage: {
    kicker: string;
    title: string;
    subtitle: string;
    play: string;
    pause: string;
    reset: string;
    restoreMode: string;
    crisisMode: string;
  };
  archive: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allRegions: string;
    allStatuses: string;
    allThreats: string;
    sortAlphaAsc: string;
    sortAlphaDesc: string;
    sortMostThreatened: string;
    sortLeastThreatened: string;
    resetFilters: string;
    viewDetails: string;
    showingCount: string;
    noResults: string;
  };
  threats: {
    kicker: string;
    title: string;
    subtitle: string;
    realExamples: string;
    solutionsTitle: string;
    affectedSpecies: string;
  };
  iucn: {
    kicker: string;
    title: string;
    subtitle: string;
    criteriaTitle: string;
    officialLinkText: string;
    exampleLabel: string;
  };
  takeAction: {
    kicker: string;
    title: string;
    subtitle: string;
    impactLabel: string;
    actionsCompleted: string;
    resetProgress: string;
    resetConfirm: string;
    cancel: string;
    confirmReset: string;
  };
  progress: {
    kicker: string;
    title: string;
    discovered: string;
    remaining: string;
    actionsDone: string;
    discoveryRate: string;
    badgesTitle: string;
    unlocked: string;
    locked: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    whyBiodiversityTitle: string;
    whyBiodiversityBody: string;
    whyConservationTitle: string;
    whyConservationBody: string;
    missionTitle: string;
    missionBody: string;
    educationTitle: string;
    educationBody: string;
  };
  footer: {
    mission: string;
    quickLinks: string;
    contact: string;
    legal: string;
    privacy: string;
    terms: string;
    madeWithLove: string;
    copyright: string;
  };
  news: {
    label: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  en: {
    brandName: 'WILD EARTH',
    tagline: 'Every species has a story. Every action makes a difference.',
    nav: {
      home: 'Home',
      explore: 'Explore',
      archive: 'Animal Archive',
      conservation: 'Conservation',
      takeAction: 'Take Action',
      about: 'About',
    },
    controls: {
      soundOn: 'Sound ON',
      soundOff: 'Sound OFF',
      speciesDiscovered: 'SPECIES DISCOVERED',
      language: 'Language',
    },
    hero: {
      heading: 'THE WILD IS CALLING',
      subtitle:
        'Journey across our planet. Discover the incredible creatures sharing our world, and the species fighting for their future.',
      startExploring: 'START EXPLORING',
      discoverMission: 'DISCOVER THE MISSION',
      scrollDown: 'Scroll to enter the biomes',
    },
    journey: {
      kicker: 'Interactive Biosphere Exhibition',
      title: 'Six Worlds on the Edge',
      instruction: 'Scroll vertically or use biome controls to travel horizontally across Earth’s habitats.',
      prevBiome: 'Previous Habitat',
      nextBiome: 'Next Habitat',
      clickAnimalHint: 'Select any creature to inspect its field plate and hear its natural call',
      discoveredBtn: 'MARK AS DISCOVERED',
      alreadyDiscovered: 'SPECIES DISCOVERED',
      listenCall: 'Listen to Species Call',
      viewFullProfile: 'Open Complete Museum Profile',
      habitat: 'Natural Habitat',
      diet: 'Diet',
      location: 'Geographical Location',
      facts: 'Key Field Observations',
      whyThreatened: 'Why It Is Threatened',
      solutions: 'Conservation Solutions',
    },
    animationStage: {
      kicker: 'Interactive Ecological Simulation',
      title: 'The Living Spectrum: Understanding Extinction Risk',
      subtitle:
        'Watch how biodiversity responds across the IUCN Red List thresholds—and witness how habitat restoration reverses decline.',
      play: 'Play Simulation',
      pause: 'Pause',
      reset: 'Restart',
      restoreMode: 'Simulate Conservation Action',
      crisisMode: 'Simulate Unchecked Pressures',
    },
    archive: {
      kicker: 'Global Natural History Catalog',
      title: 'The Living Archive',
      subtitle:
        'Explore 52 scientifically documented species with verified IUCN Red List assessments, ecological profiles, and conservation pathways.',
      searchPlaceholder: 'Search by common or scientific name...',
      allRegions: 'All Regions',
      allStatuses: 'All Statuses',
      allThreats: 'All Threats',
      sortAlphaAsc: 'Name (A–Z)',
      sortAlphaDesc: 'Name (Z–A)',
      sortMostThreatened: 'Most Threatened First',
      sortLeastThreatened: 'Least Threatened First',
      resetFilters: 'Reset Filters',
      viewDetails: 'View Details',
      showingCount: 'species shown',
      noResults: 'No species match your current filter selection. Try resetting filters.',
    },
    threats: {
      kicker: 'Drivers of Biodiversity Loss',
      title: 'WHY ARE THEY DISAPPEARING?',
      subtitle:
        'Select any ecological pressure below to examine real-world drivers, conservation solutions, and the species directly impacted.',
      realExamples: 'Real-World Evidence',
      solutionsTitle: 'Conservation Solutions',
      affectedSpecies: 'Affected Species in Archive',
    },
    iucn: {
      kicker: 'Scientific Extinction Risk Framework',
      title: 'IUCN Red List Explorer',
      subtitle:
        'Developed by the International Union for Conservation of Nature, the Red List evaluates species across nine categories and five quantitative criteria.',
      criteriaTitle: 'The Five IUCN Assessment Criteria (A–E)',
      officialLinkText: 'Visit Official IUCN Red List Database',
      exampleLabel: 'Representative Species',
    },
    takeAction: {
      kicker: 'Personal Stewardship',
      title: 'SMALL ACTIONS. BIG IMPACT.',
      subtitle:
        'Every completed commitment nurtures the sanctuary beside you. Progress is saved automatically in your browser.',
      impactLabel: 'YOUR IMPACT',
      actionsCompleted: 'ACTIONS COMPLETED',
      resetProgress: 'Reset Progress',
      resetConfirm: 'Clear all discovered species, completed actions, and unlocked badges?',
      cancel: 'Cancel',
      confirmReset: 'Yes, Reset All',
    },
    progress: {
      kicker: 'Field Explorer Record',
      title: 'Your Conservation Journey',
      discovered: 'Species Discovered',
      remaining: 'Species Remaining',
      actionsDone: 'Actions Completed',
      discoveryRate: 'Journey Progress',
      badgesTitle: 'Earned Conservation Badges',
      unlocked: 'Unlocked',
      locked: 'Locked',
    },
    about: {
      kicker: 'Curatorial Manifesto',
      title: 'ONE PLANET. MILLIONS OF STORIES.',
      lead: 'WILD EARTH unites natural history scholarship, acoustic ecology, and interactive storytelling to illuminate the fragility and resilience of life on Earth.',
      whyBiodiversityTitle: 'Why Biodiversity Matters',
      whyBiodiversityBody:
        'Every species is an irreplaceable thread in Earth’s living tapestry—pollinating forests, cycling ocean carbon, stabilizing soils, and sustaining clean water for billions of people.',
      whyConservationTitle: 'Why Endangered Species Need Protection',
      whyConservationBody:
        'Current extinction rates run tens to hundreds of times above natural background levels. When an apex predator, pollinator, or keystone herbivore disappears, entire ecosystems unravel.',
      missionTitle: 'The Mission of WILD EARTH',
      missionBody:
        'Inspired by interactive conservation storytelling, WILD EARTH transforms verified scientific assessments from the IUCN Red List and global field researchers into an accessible digital sanctuary.',
      educationTitle: 'How Education Sparks Action',
      educationBody:
        'People protect what they come to know and love. By pairing each animal’s voice, habitat, and human story with concrete daily choices, curiosity grows into lifelong stewardship.',
    },
    footer: {
      mission:
        'An interactive wildlife documentary and conservation museum dedicated to safeguarding Earth’s endangered species through storytelling, verified science, and everyday stewardship.',
      quickLinks: 'Exhibition',
      contact: 'Curatorial Desk',
      legal: 'Governance',
      privacy: 'Privacy Policy',
      terms: 'Terms and Conditions',
      madeWithLove: 'Made with love for our planet.',
      copyright: '© 2026 WILD EARTH Conservation Initiative. Educational & Documentary Resource.',
    },
    news: {
      label: 'CONSERVATION DISPATCH',
    },
  },
  te: {
    brandName: 'WILD EARTH',
    tagline: 'ప్రతి జాతికి ఒక కథ ఉంది. ప్రతి చర్య ఒక మార్పును తెస్తుంది.',
    nav: {
      home: 'హోమ్',
      explore: 'అన్వేషించండి',
      archive: 'జంతువుల ఆర్కైవ్',
      conservation: 'సంరక్షణ',
      takeAction: 'చర్య తీసుకోండి',
      about: 'గురించి',
    },
    controls: {
      soundOn: 'ధ్వని ఆన్',
      soundOff: 'ధ్వని ఆఫ్',
      speciesDiscovered: 'జాతులు కనుగొనబడ్డాయి',
      language: 'భాష',
    },
    hero: {
      heading: 'ప్రకృతి పిలుస్తోంది',
      subtitle:
        'మన గ్రహం అంతటా ప్రయాణించండి. మన ప్రపంచాన్ని పంచుకుంటున్న అద్భుతమైన జీవులను మరియు వాటి భవిష్యత్తు కోసం పోరాడుతున్న జాతులను తెలుసుకోండి.',
      startExploring: 'అన్వేషణ ప్రారంభించండి',
      discoverMission: 'లక్ష్యాన్ని తెలుసుకోండి',
      scrollDown: 'ఆవాసాలలోకి ప్రవేశించడానికి స్క్రోల్ చేయండి',
    },
    journey: {
      kicker: 'ఇంటరాక్టివ్ వన్యప్రాణి ప్రదర్శన',
      title: 'అంచున ఉన్న ఆరు ప్రపంచాలు',
      instruction: 'భూమి యొక్క ఆవాసాల గుండా అడ్డంగా ప్రయాణించడానికి నిలువుగా స్క్రోల్ చేయండి లేదా బటన్లను ఉపయోగించండి.',
      prevBiome: 'మునుపటి ఆవాసం',
      nextBiome: 'తదుపరి ఆవాసం',
      clickAnimalHint: 'దాని వివరాలు చూడటానికి మరియు ధ్వనిని వినడానికి ఏదైనా జీవిపై క్లిక్ చేయండి',
      discoveredBtn: 'కనుగొనబడినదిగా గుర్తించండి',
      alreadyDiscovered: 'జాతి కనుగొనబడింది',
      listenCall: 'జంతువు ధ్వని వినండి',
      viewFullProfile: 'పూర్తి మ్యూజియం ప్రొఫైల్ తెరవండి',
      habitat: 'సహజ ఆవాసం',
      diet: 'ఆహారం',
      location: 'భౌగోళిక ప్రాంతం',
      facts: 'ముఖ్యమైన వాస్తవాలు',
      whyThreatened: 'ఎందుకు ప్రమాదంలో ఉంది',
      solutions: 'సంరక్షణ పరిష్కారాలు',
    },
    animationStage: {
      kicker: 'జీవవైవిధ్య అనుకరణ',
      title: 'జీవ స్పెక్ట్రమ్: అంతరించిపోయే ప్రమాదాన్ని అర్థం చేసుకోవడం',
      subtitle:
        'IUCN రెడ్ లిస్ట్ స్థాయిలలో జీవవైవిధ్యం ఎలా స్పందిస్తుందో మరియు సంరక్షణ చర్యలు ప్రకృతిని ఎలా పునరుద్ధరిస్తాయో చూడండి.',
      play: 'అనుకరణ ప్రారంభించండి',
      pause: 'పాజ్',
      reset: 'మళ్ళీ ప్రారంభించండి',
      restoreMode: 'సంరక్షణ పునరుద్ధరణ చూడండి',
      crisisMode: 'ప్రమాద స్థితిని చూడండి',
    },
    archive: {
      kicker: 'ప్రపంచ వన్యప్రాణి కేటలాగ్',
      title: 'సజీవ ఆర్కైవ్',
      subtitle:
        'ధృవీకరించబడిన IUCN రెడ్ లిస్ట్ అంచనాలు మరియు పర్యావరణ వివరాలతో 52 జాతులను అన్వేషించండి.',
      searchPlaceholder: 'పేరు లేదా శాస్త్రీయ నామంతో వెతకండి...',
      allRegions: 'అన్ని ప్రాంతాలు',
      allStatuses: 'అన్ని స్థితులు',
      allThreats: 'అన్ని ముప్పులు',
      sortAlphaAsc: 'పేరు (A–Z)',
      sortAlphaDesc: 'పేరు (Z–A)',
      sortMostThreatened: 'అత్యధిక ప్రమాదంలో ఉన్నవి ముందు',
      sortLeastThreatened: 'తక్కువ ప్రమాదంలో ఉన్నవి ముందు',
      resetFilters: 'ఫిల్టర్లను రీసెట్ చేయండి',
      viewDetails: 'వివరాలు చూడండి',
      showingCount: 'జాతులు చూపబడుతున్నాయి',
      noResults: 'మీ ఫిల్టర్లకు సరిపోయే జాతులు లేవు. దయచేసి ఫిల్టర్లను రీసెట్ చేయండి.',
    },
    threats: {
      kicker: 'జీవవైవిధ్య నష్టానికి కారణాలు',
      title: 'అవి ఎందుకు అంతరించిపోతున్నాయి?',
      subtitle:
        'వాస్తవ ఉదాహరణలు, పరిష్కారాలు మరియు ప్రభావితమైన జంతువులను చూడటానికి ఏదైనా ముప్పు వర్గాన్ని ఎంచుకోండి.',
      realExamples: 'వాస్తవ ఉదాహరణలు',
      solutionsTitle: 'సంరక్షణ పరిష్కారాలు',
      affectedSpecies: 'ప్రభావితమైన జాతులు',
    },
    iucn: {
      kicker: 'శాస్త్రీయ ప్రమాద మదింపు',
      title: 'IUCN రెడ్ లిస్ట్ ఎక్స్‌ప్లోరర్',
      subtitle:
        'తొమ్మిది సంరక్షణ వర్గాలు మరియు ఐదు శాస్త్రీయ ప్రమాణాల ద్వారా జాతుల స్థితిని అర్థం చేసుకోండి.',
      criteriaTitle: 'ఐదు IUCN మదింపు ప్రమాణాలు (A–E)',
      officialLinkText: 'అధికారిక IUCN రెడ్ లిస్ట్ వెబ్‌సైట్ సందర్శించండి',
      exampleLabel: 'ఉదాహరణ జాతి',
    },
    takeAction: {
      kicker: 'వ్యక్తిగత బాధ్యత',
      title: 'చిన్న చర్యలు. పెద్ద మార్పు.',
      subtitle:
        'ప్రతి పూర్తి చేసిన చర్య మన ప్రకృతి ఉద్యానవనాన్ని మరింత సజీవంగా మారుస్తుంది.',
      impactLabel: 'మీ ప్రభావం',
      actionsCompleted: 'చర్యలు పూర్తయ్యాయి',
      resetProgress: 'పురోగతిని రీసెట్ చేయండి',
      resetConfirm: 'కనుగొన్న జాతులు, పూర్తయిన చర్యలు మరియు బ్యాడ్జ్‌లను క్లియర్ చేయాలా?',
      cancel: 'రద్దు చేయండి',
      confirmReset: 'అవును, రీసెట్ చేయండి',
    },
    progress: {
      kicker: 'అన్వేషకుడి నివేదిక',
      title: 'మీ సంరక్షణ ప్రయాణం',
      discovered: 'కనుగొన్న జాతులు',
      remaining: 'మిగిలిన జాతులు',
      actionsDone: 'పూర్తయిన చర్యలు',
      discoveryRate: 'ప్రయాణ పురోగతి',
      badgesTitle: 'సంపాదించిన బ్యాడ్జ్‌లు',
      unlocked: 'అన్‌లాక్ చేయబడింది',
      locked: 'లాక్ చేయబడింది',
    },
    about: {
      kicker: 'మా లక్ష్యం',
      title: 'ఒకే గ్రహం. కోట్లాది కథలు.',
      lead: 'WILD EARTH ప్రకృతి చరిత్ర, ధ్వని శాస్త్రం మరియు కథనాన్ని కలిపి భూమిపై జీవవైవిధ్య ప్రాముఖ్యతను వివరిస్తుంది.',
      whyBiodiversityTitle: 'జీవవైవిధ్యం ఎందుకు ముఖ్యం',
      whyBiodiversityBody:
        'ప్రతి జీవి భూమి యొక్క జీవ వలయంలో విడదీయరాని భాగం—అడవులను పెంచుతూ, సముద్రాలను సమతుల్యం చేస్తూ మానవాళికి ప్రాణవాయువును అందిస్తుంది.',
      whyConservationTitle: 'వన్యప్రాణి సంరక్షణ ఎందుకు అవసరం',
      whyConservationBody:
        'సహజ ఆవాసాల నాశనం మరియు వాతావరణ మార్పుల వల్ల జాతులు వేగంగా తగ్గిపోతున్నాయి. ఒక జాతి అంతరిస్తే మొత్తం పర్యావరణ వ్యవస్థ దెబ్బతింటుంది.',
      missionTitle: 'WILD EARTH లక్ష్యం',
      missionBody:
        'ధృవీకరించబడిన శాస్త్రీయ సమాచారాన్ని అందరికీ అర్థమయ్యేలా, ఆకర్షణీయమైన డిజిటల్ మ్యూజియం రూపంలో అందించడం మా ఉద్దేశ్యం.',
      educationTitle: 'విద్య ద్వారా మార్పు',
      educationBody:
        'మనం దేనిని ప్రేమిస్తామో దానినే రక్షిస్తాము. ప్రతి జంతువు కథను తెలుసుకోవడం ద్వారా బాధ్యతాయుతమైన చర్యలు ప్రారంభమవుతాయి.',
    },
    footer: {
      mission:
        'కథనం, శాస్త్రీయ జ్ఞానం మరియు రోజువారీ చర్యల ద్వారా భూమి యొక్క అంతరించిపోతున్న వన్యప్రాణులను రక్షించడానికి అంకితమైన ఇంటరాక్టివ్ డిజిటల్ మ్యూజియం.',
      quickLinks: 'విభాగాలు',
      contact: 'సంప్రదించండి',
      legal: 'నిబంధనలు',
      privacy: 'గోప్యతా విధానం',
      terms: 'నియమ నిబంధనలు',
      madeWithLove: 'మన గ్రహం పట్ల ప్రేమతో రూపొందించబడింది.',
      copyright: '© 2026 WILD EARTH సంరక్షణ వేదిక. విద్యా మరియు అవగాహన వనరు.',
    },
    news: {
      label: 'తాజా సంరక్షణ వార్తలు',
    },
  },
  hi: {
    brandName: 'WILD EARTH',
    tagline: 'हर प्रजाति की एक कहानी है। हर कदम एक बदलाव लाता है।',
    nav: {
      home: 'होम',
      explore: 'यात्रा करें',
      archive: 'प्रजाति संग्रह',
      conservation: 'संरक्षण',
      takeAction: 'कदम उठाएं',
      about: 'परिचय',
    },
    controls: {
      soundOn: 'ध्वनि चालू',
      soundOff: 'ध्वनि बंद',
      speciesDiscovered: 'प्रजातियाँ खोजी गईं',
      language: 'भाषा',
    },
    hero: {
      heading: 'प्रकृति पुकार रही है',
      subtitle:
        'हमारी पृथ्वी की यात्रा करें। उन अद्भुत जीवों को जानें जो हमारे साथ यह दुनिया साझा करते हैं, और अपने भविष्य के लिए संघर्ष कर रहे हैं।',
      startExploring: 'यात्रा शुरू करें',
      discoverMission: 'मिशन जानें',
      scrollDown: 'प्राकृतिक आवासों में जाने के लिए स्क्रॉल करें',
    },
    journey: {
      kicker: 'इंटरैक्टिव वन्यजीव प्रदर्शनी',
      title: 'संकट के कगार पर छह संसार',
      instruction: 'पृथ्वी के आवासों में क्षैतिज रूप से यात्रा करने के लिए नीचे स्क्रॉल करें या बटन का उपयोग करें।',
      prevBiome: 'पिछला आवास',
      nextBiome: 'अगला आवास',
      clickAnimalHint: 'विवरण देखने और प्राकृतिक आवाज़ सुनने के लिए किसी भी जीव पर क्लिक करें',
      discoveredBtn: 'खोजा गया चिह्नित करें',
      alreadyDiscovered: 'प्रजाति खोजी गई',
      listenCall: 'प्रजाति की आवाज़ सुनें',
      viewFullProfile: 'संपूर्ण संग्रहालय प्रोफ़ाइल खोलें',
      habitat: 'प्राकृतिक आवास',
      diet: 'आहार',
      location: 'भौगोलिक क्षेत्र',
      facts: 'मुख्य तथ्य',
      whyThreatened: 'खतरे के कारण',
      solutions: 'संरक्षण समाधान',
    },
    animationStage: {
      kicker: 'पारिस्थितिकी सिमुलेशन',
      title: 'जीवित स्पेक्ट्रम: विलुप्ति के खतरे को समझना',
      subtitle:
        'देखें कि IUCN रेड लिस्ट की श्रेणियों में जैव विविधता कैसे प्रभावित होती है और संरक्षण प्रयासों से प्रकृति कैसे लौटती है।',
      play: 'सिमुलेशन चलाएं',
      pause: 'रोकें',
      reset: 'पुनः आरंभ करें',
      restoreMode: 'संरक्षण प्रभाव देखें',
      crisisMode: 'संकट की स्थिति देखें',
    },
    archive: {
      kicker: 'वैश्विक प्राकृतिक इतिहास सूची',
      title: 'जीवित संग्रह',
      subtitle:
        'सत्यापित IUCN रेड लिस्ट आकलन और पारिस्थितिकी विवरण के साथ 52 प्रजातियों का अन्वेषण करें।',
      searchPlaceholder: 'सामान्य या वैज्ञानिक नाम से खोजें...',
      allRegions: 'सभी क्षेत्र',
      allStatuses: 'सभी श्रेणियाँ',
      allThreats: 'सभी खतरे',
      sortAlphaAsc: 'नाम (A–Z)',
      sortAlphaDesc: 'नाम (Z–A)',
      sortMostThreatened: 'सबसे अधिक संकटग्रस्त पहले',
      sortLeastThreatened: 'कम संकटग्रस्त पहले',
      resetFilters: 'फ़िल्टर रीसेट करें',
      viewDetails: 'विवरण देखें',
      showingCount: 'प्रजातियाँ दिखाई जा रही हैं',
      noResults: 'आपके फ़िल्टर से कोई प्रजाति मेल नहीं खाती। कृपया फ़िल्टर रीसेट करें।',
    },
    threats: {
      kicker: 'जैव विविधता ह्रास के कारण',
      title: 'वे क्यों गायब हो रहे हैं?',
      subtitle:
        'वास्तविक उदाहरण, समाधान और प्रभावित प्रजातियों को देखने के लिए किसी भी संकट श्रेणी को चुनें।',
      realExamples: 'वास्तविक उदाहरण',
      solutionsTitle: 'संरक्षण समाधान',
      affectedSpecies: 'प्रभावित प्रजातियाँ',
    },
    iucn: {
      kicker: 'वैज्ञानिक जोखिम मूल्यांकन',
      title: 'IUCN रेड लिस्ट एक्सप्लोरर',
      subtitle:
        'नौ संरक्षण श्रेणियों और पांच वैज्ञानिक मानदंडों के माध्यम से प्रजातियों की स्थिति को समझें।',
      criteriaTitle: 'पांच IUCN मूल्यांकन मानदंड (A–E)',
      officialLinkText: 'आधिकारिक IUCN रेड लिस्ट वेबसाइट देखें',
      exampleLabel: 'उदाहरण प्रजाति',
    },
    takeAction: {
      kicker: 'व्यक्तिगत योगदान',
      title: 'छोटे कदम। बड़ा प्रभाव।',
      subtitle:
        'प्रत्येक पूर्ण कार्य आपके डिजिटल अभयारण्य को फिर से हरा-भरा बनाता है। आपकी प्रगति ब्राउज़र में सहेजी जाती है।',
      impactLabel: 'आपका प्रभाव',
      actionsCompleted: 'कार्य पूरे हुए',
      resetProgress: 'प्रगति रीसेट करें',
      resetConfirm: 'क्या आप खोजी गई सभी प्रजातियाँ, कार्य और बैज रीसेट करना चाहते हैं?',
      cancel: 'रद्द करें',
      confirmReset: 'हाँ, रीसेट करें',
    },
    progress: {
      kicker: 'अन्वेषक रिकॉर्ड',
      title: 'आपकी संरक्षण यात्रा',
      discovered: 'खोजी गई प्रजातियाँ',
      remaining: 'शेष प्रजातियाँ',
      actionsDone: 'पूर्ण किए गए कार्य',
      discoveryRate: 'यात्रा प्रगति',
      badgesTitle: 'अर्जित संरक्षण बैज',
      unlocked: 'अनलॉक',
      locked: 'लॉक',
    },
    about: {
      kicker: 'हमारा उद्देश्य',
      title: 'एक ग्रह। लाखों कहानियाँ।',
      lead: 'WILD EARTH प्राकृतिक इतिहास, ध्वनि पारिस्थितिकी और इंटरैक्टिव कहानी को जोड़कर पृथ्वी के जीवन की रक्षा की प्रेरणा देता है।',
      whyBiodiversityTitle: 'जैव विविधता क्यों महत्वपूर्ण है',
      whyBiodiversityBody:
        'प्रत्येक प्रजाति पृथ्वी के जीवन तंत्र का एक अनिवार्य हिस्सा है—जो वनों, महासागरों और स्वच्छ जल के संतुलन को बनाए रखती है।',
      whyConservationTitle: 'संरक्षण क्यों आवश्यक है',
      whyConservationBody:
        'आवास विनाश और जलवायु परिवर्तन के कारण विलुप्ति की दर चिंताजनक रूप से बढ़ गई है। एक प्रजाति के लुप्त होने से पूरा पारिस्थितिकी तंत्र प्रभावित होता है।',
      missionTitle: 'WILD EARTH का मिशन',
      missionBody:
        'सत्यापित वैज्ञानिक डेटा को एक सुंदर, सुलभ और संवादात्मक डिजिटल संग्रहालय के रूप में प्रस्तुत करना हमारा लक्ष्य है।',
      educationTitle: 'शिक्षा से संरक्षण की ओर',
      educationBody:
        'जिसे हम समझते हैं और प्रेम करते हैं, उसकी रक्षा करते हैं। प्रत्येक जीव की कहानी हमें दैनिक जीवन में सकारात्मक कदम उठाने के लिए प्रेरित करती है।',
    },
    footer: {
      mission:
        'कहानी, सत्यापित विज्ञान और दैनिक संरक्षण कार्यों के माध्यम से पृथ्वी की संकटग्रस्त प्रजातियों की रक्षा के लिए समर्पित एक इंटरैक्टिव डिजिटल संग्रहालय।',
      quickLinks: 'प्रदर्शनी',
      contact: 'संपर्क',
      legal: 'कानूनी',
      privacy: 'गोपनीयता नीति',
      terms: 'नियम एवं शर्तें',
      madeWithLove: 'हमारी पृथ्वी के लिए प्रेम से निर्मित।',
      copyright: '© 2026 WILD EARTH संरक्षण पहल। शैक्षिक एवं वृत्तचित्र संसाधन।',
    },
    news: {
      label: 'ताज़ा संरक्षण समाचार',
    },
  },
};
