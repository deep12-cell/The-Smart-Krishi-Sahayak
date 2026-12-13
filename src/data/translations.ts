import type { Language } from "./cropKnowledge";

export interface UIStrings {
  brand: string;
  tagline: string;
  nav: {
    home: string;
    detect: string;
    tools: string;
    guidance: string;
    about: string;
  };
  langToggle: string;
  hero: {
    kicker: string;
    headline: string;
    welcome: string;
    howItHelps: string;
    ctaPrimary: string;
    ctaSecondary: string;
    supportedLabel: string;
    statCrops: string;
    statClasses: string;
    statBilingual: string;
  };
  detect: {
    sectionTitle: string;
    sectionSubtitle: string;
    step1Title: string;
    step2Title: string;
    selectedCropLabel: string;
    uploadTitle: string;
    uploadHint: string;
    changeImage: string;
    removeImage: string;
    deepThinkingLabel: string;
    deepThinkingHint: string;
    analyzeButton: string;
    analyzingButton: string;
    supportedClassesLabel: string;
    resultTitle: string;
    selectedCropField: string;
    predictedClassField: string;
    confidenceField: string;
    severityField: string;
    clarityField: string;
    visualObsTitle: string;
    symptomsTitle: string;
    careTitle: string;
    preventionTitle: string;
    deepReasoningTitle: string;
    probabilitiesTitle: string;
    expertWarningTitle: string;
    expertWarningBody: string;
    invalidImageTitle: string;
    uncertainTitle: string;
    tryAgain: string;
    emptyStateTitle: string;
    emptyStateBody: string;
    healthyBadge: string;
    attentionBadge: string;
    errorPrefix: string;
  };
  tools: {
    sectionTitle: string;
    sectionSubtitle: string;
    tabs: {
      search: string;
      chat: string;
      translate: string;
      triage: string;
      layers: string;
    };
    search: {
      title: string;
      desc: string;
      placeholder: string;
      cropFilterAll: string;
      imageLabel: string;
      button: string;
      searching: string;
      similarityLabel: string;
      noResults: string;
    };
    chat: {
      title: string;
      desc: string;
      fastMode: string;
      deepMode: string;
      placeholder: string;
      send: string;
      clear: string;
      greeting: string;
      quickPrompts: string[];
    };
    translate: {
      title: string;
      desc: string;
      directionHiEn: string;
      directionEnHi: string;
      startBtn: string;
      stopBtn: string;
      statusIdle: string;
      statusConnecting: string;
      statusLive: string;
      inputLabel: string;
      outputLabel: string;
      micNote: string;
    };
    triage: {
      title: string;
      desc: string;
      notesLabel: string;
      notesPlaceholder: string;
      weatherLabel: string;
      weatherOptions: string[];
      irrigationLabel: string;
      irrigationOptions: string[];
      evaluateBtn: string;
      evaluatingBtn: string;
      riskScoreLabel: string;
      primaryCategoryLabel: string;
      checksTitle: string;
    };
    layers: {
      title: string;
      desc: string;
      cropLabel: string;
      topicLabel: string;
      focusLabel: string;
      focusPlaceholder: string;
      generateBtn: string;
      generatingBtn: string;
      layersPanelTitle: string;
      textEditorTitle: string;
      colorEditorTitle: string;
      exportSvgBtn: string;
      resetEditsBtn: string;
      emptyCanvas: string;
    };
  };
  guidance: {
    sectionTitle: string;
    sectionSubtitle: string;
    disclaimer: string;
    categories: {
      all: string;
      care: string;
      irrigation: string;
      tips: string;
      prevention: string;
      seasonal: string;
    };
  };
  about: {
    sectionTitle: string;
    sectionSubtitle: string;
    whatIsTitle: string;
    whatIsBody: string;
    howHelpsTitle: string;
    howHelpsBody: string;
    futureTitle: string;
    futurePoints: string[];
    testCasesTitle: string;
    testCasesSubtitle: string;
    contactTitle: string;
    contactSubtitle: string;
    contactForm: {
      name: string;
      phone: string;
      crop: string;
      message: string;
      submit: string;
      submittedMsg: string;
    };
    contactDetails: {
      helplineLabel: string;
      helplineValue: string;
      emailLabel: string;
      emailValue: string;
      centerLabel: string;
      centerValue: string;
      editHint: string;
    };
  };
  footer: {
    rights: string;
    educationalNote: string;
  };
}

export const TRANSLATIONS: Record<Language, UIStrings> = {
  en: {
    brand: "Smart Krishi Sahayak",
    tagline: "Smart Technology for Better Farming",
    nav: {
      home: "Home",
      detect: "Detect Disease",
      tools: "AI Tools",
      guidance: "Farming Guide",
      about: "About & Contact",
    },
    langToggle: "हिंदी में देखें",
    hero: {
      kicker: "Your Smart Farming Assistant",
      headline: "Identify crop leaf diseases early with calibrated AI diagnostics",
      welcome:
        "Welcome, farmers and agricultural learners. Smart Krishi Sahayak combines visual leaf screening, bilingual Hindi-English guidance, and practical field tools to support healthier harvests.",
      howItHelps:
        "Select your crop, upload a clear daylight photograph of a leaf, and receive calibrated disease class probabilities, observable symptoms, and safe educational crop-care steps.",
      ctaPrimary: "Get Started",
      ctaSecondary: "Explore Farming Guide",
      supportedLabel: "Validated Crops Supported",
      statCrops: "5 Major Crops",
      statClasses: "19 Validated Classes",
      statBilingual: "Hindi & English",
    },
    detect: {
      sectionTitle: "AI-Based Crop Disease Detection",
      sectionSubtitle:
        "Choose your crop and upload a crisp photograph of a single leaf. Our server-side calibrated AI checks leaf quality first and evaluates only validated classes for that crop.",
      step1Title: "01. Select Your Crop",
      step2Title: "02. Upload Clear Leaf Photograph",
      selectedCropLabel: "Selected Crop",
      uploadTitle: "Upload or drop a clear leaf photo",
      uploadHint: "JPG, PNG, or WebP · Natural daylight · Focus clearly on one leaf",
      changeImage: "Replace Photo",
      removeImage: "Clear",
      deepThinkingLabel: "Enable Deep Agronomy Thinking",
      deepThinkingHint:
        "Uses high-depth reasoning to analyze differential causes, weather risk, and field verification steps.",
      analyzeButton: "Analyze Leaf with AI",
      analyzingButton: "Analyzing Leaf Image...",
      supportedClassesLabel: "Trained & validated classes for this crop",
      resultTitle: "03. Calibrated Detection Result",
      selectedCropField: "Selected Crop",
      predictedClassField: "Predicted Class",
      confidenceField: "Model Confidence",
      severityField: "Visual Severity",
      clarityField: "Photo Clarity",
      visualObsTitle: "Observations on Uploaded Leaf",
      symptomsTitle: "Associated Visual Symptoms",
      careTitle: "Educational Crop-Care Guidance",
      preventionTitle: "Preventive Field Practices",
      deepReasoningTitle: "Deep Agronomy Reasoning Report",
      probabilitiesTitle: "Class Probability Distribution",
      expertWarningTitle: "Important Agricultural Advisory",
      expertWarningBody:
        "This result is an AI-assisted prediction for educational screening only. Always confirm diagnosis and any treatment or chemical dosage with a qualified agricultural expert or your nearest Krishi Vigyan Kendra (KVK).",
      invalidImageTitle: "Image Not Suitable for Leaf Disease Analysis",
      uncertainTitle: "Uncertain Prediction — Expert Review Recommended",
      tryAgain: "Upload Another Clear Photo",
      emptyStateTitle: "Ready for Leaf Analysis",
      emptyStateBody:
        "Select one of the five supported crops and upload a clear leaf image to view calibrated confidence scores, symptoms, and safe crop-care guidance.",
      healthyBadge: "Healthy Leaf",
      attentionBadge: "Disease Suspected",
      errorPrefix: "Analysis could not be completed:",
    },
    tools: {
      sectionTitle: "Smart Agronomy AI Suite",
      sectionSubtitle:
        "Additional AI-powered tools built for farmers, students, and extension workers — from semantic symptom search and deep-thinking Q&A to live Hindi-English voice translation and editable visual posters.",
      tabs: {
        search: "Symptom Search",
        chat: "Krishi Assistant",
        translate: "Live Translator",
        triage: "Field Triage",
        layers: "Poster Studio",
      },
      search: {
        title: "Smart Symptom & Visual Matcher",
        desc: "Describe leaf symptoms in English or Hindi—or upload a leaf photo—to find the closest validated crop diseases ranked by semantic cosine similarity.",
        placeholder: "e.g. orange powdery spots on wheat leaf, or yellow wavy edges on rice...",
        cropFilterAll: "All 5 Crops",
        imageLabel: "Optional leaf image for visual similarity",
        button: "Find Matching Diseases",
        searching: "Computing Similarity...",
        similarityLabel: "Cosine Similarity",
        noResults: "Enter a symptom description or attach a leaf photo to rank matching crop profiles.",
      },
      chat: {
        title: "Krishi Sahayak Agronomy Chatbot",
        desc: "Ask multi-turn questions about crop care, seasonal irrigation, organic prevention, or disease signs in English or Hindi.",
        fastMode: "Fast Advisory",
        deepMode: "High Thinking Mode",
        placeholder: "Ask about wheat rust prevention, tomato drip irrigation, or seasonal tips...",
        send: "Send",
        clear: "New Chat",
        greeting:
          "Namaste! I am Smart Krishi Sahayak. Ask me about Wheat, Rice, Maize, Potato, or Tomato care, irrigation awareness, or preventive disease management. I provide educational guidance and will always recommend confirming treatments with your local KVK expert.",
        quickPrompts: [
          "How can I distinguish Potato Early Blight from Late Blight?",
          "Best irrigation schedule for Rabi wheat crop",
          "गेहूँ में पीले रतुआ से बचाव के सामान्य तरीके क्या हैं?",
          "Why should I rotate maize with legumes?",
        ],
      },
      translate: {
        title: "Live Hindi – English Field Voice Translator",
        desc: "Speak naturally into your microphone for real-time speech-to-speech translation between farmers and agricultural experts, with live transcripts.",
        directionHiEn: "Hindi → English",
        directionEnHi: "English → Hindi",
        startBtn: "Start Live Translation",
        stopBtn: "Stop Session",
        statusIdle: "Ready",
        statusConnecting: "Connecting...",
        statusLive: "Live Audio Streaming",
        inputLabel: "Spoken Input Transcript",
        outputLabel: "Translated Speech Transcript",
        micNote: "Uses 16kHz microphone capture and 24kHz real-time voice playback.",
      },
      triage: {
        title: "Calibrated Field Risk & Triage Scorer",
        desc: "Run fast calibrated yes/no checks, primary stress categorization, and field urgency scoring based on your plot observations.",
        notesLabel: "Describe what you observe in your field",
        notesPlaceholder:
          "Example: Lower leaves on my potato crop turned dark brown at the edges after three days of cold fog and heavy morning dew...",
        weatherLabel: "Recent Weather",
        weatherOptions: [
          "Cool & Foggy",
          "Warm & Humid Monsoon",
          "Hot & Dry",
          "Normal / Mild",
        ],
        irrigationLabel: "Irrigation Method",
        irrigationOptions: [
          "Flood / Standing Water",
          "Furrow Irrigation",
          "Drip Irrigation",
          "Rainfed Only",
        ],
        evaluateBtn: "Run Calibrated Triage",
        evaluatingBtn: "Evaluating Signals...",
        riskScoreLabel: "Field Urgency Score",
        primaryCategoryLabel: "Primary Stress Category",
        checksTitle: "Calibrated Signal Checks",
      },
      layers: {
        title: "Editable Field Guide & Poster Layer Studio",
        desc: "Generate editable layered SVG agricultural diagrams and awareness posters. Toggle individual layers, reorder them, edit text labels in English or Hindi, customize colors, and export as .svg.",
        cropLabel: "Select Crop",
        topicLabel: "Poster / Diagram Topic",
        focusLabel: "Custom Focus or Title Note",
        focusPlaceholder: "e.g. Healthy vs Rust Leaf Identification Poster for Village Camp",
        generateBtn: "Generate Editable Layers",
        generatingBtn: "Creating Layered SVG...",
        layersPanelTitle: "Layers (<g>)",
        textEditorTitle: "Live Text Labels (<text>)",
        colorEditorTitle: "Accent Color Restyler",
        exportSvgBtn: "Export .SVG",
        resetEditsBtn: "Reset Edits",
        emptyCanvas:
          "Choose a crop and topic above, then click Generate Editable Layers to create a customizable vector field poster.",
      },
    },
    guidance: {
      sectionTitle: "Practical Farming Guidance",
      sectionSubtitle:
        "Clear, accessible agricultural knowledge covering everyday crop care, water-smart irrigation, disease prevention, and seasonal crop planning.",
      disclaimer:
        "Educational Guidance Only: Smart Krishi Sahayak does not prescribe specific chemical pesticide dosages. Always consult certified agricultural officers for chemical interventions.",
      categories: {
        all: "All Topics",
        care: "Crop Care",
        irrigation: "Irrigation",
        tips: "Farming Tips",
        prevention: "Prevention",
        seasonal: "Seasonal Calendar",
      },
    },
    about: {
      sectionTitle: "About Smart Krishi Sahayak",
      sectionSubtitle:
        "Built to bridge modern AI diagnostics and practical rural agriculture with transparency, safety, and bilingual accessibility.",
      whatIsTitle: "What is Smart Krishi Sahayak?",
      whatIsBody:
        "Smart Krishi Sahayak is a bilingual smart farming assistant designed to help farmers, students, and extension volunteers screen crop leaves for common diseases across Wheat, Rice, Maize, Potato, and Tomato while offering structured educational farming guidance.",
      howHelpsTitle: "How It Helps Farmers",
      howHelpsBody:
        "Early identification of leaf stress reduces crop loss and prevents unnecessary guesswork. By combining calibrated visual verification, semantic symptom search, live voice translation, and safe non-prescriptive crop-care guidance, farmers can prepare informed questions for their local agricultural experts.",
      futureTitle: "Purpose & Future Scope",
      futurePoints: [
        "Expansion to additional regional crops including cotton, sugarcane, pulses, and mustard.",
        "Support for more Indian regional languages alongside Hindi and English.",
        "Integration with hyper-local weather advisories, Soil Health Card analytics, and direct KVK appointment referrals.",
        "Lightweight offline-capable mobile screening for low-connectivity rural areas.",
      ],
      testCasesTitle: "Validated Classes & Demonstration Test Cases",
      testCasesSubtitle:
        "Structured verification scenarios across all five supported crops for transparent evaluation and innovation demonstrations.",
      contactTitle: "Contact & Farmer Support Desk",
      contactSubtitle:
        "Editable placeholder contact details for demonstration. Update these with your institution, student team, or local KVK coordinates.",
      contactForm: {
        name: "Your Name",
        phone: "Phone or Email",
        crop: "Primary Crop",
        message: "How can we help?",
        submit: "Send Inquiry",
        submittedMsg: "Thank you! Your inquiry has been recorded locally for demonstration.",
      },
      contactDetails: {
        helplineLabel: "Kisan Helpline (Editable Placeholder)",
        helplineValue: "1800-180-1551 (Kisan Call Centre)",
        emailLabel: "Project Contact Email (Editable)",
        emailValue: "support@smartkrishisahayak.example.org",
        centerLabel: "Regional Advisory Desk (Editable)",
        centerValue: "Krishi Vigyan Kendra Demo Hub, Block A, Agri-Innovation Campus",
        editHint: "Click any detail below to edit placeholder contact info for your demo.",
      },
    },
    footer: {
      rights: "Smart Krishi Sahayak — Smart Technology for Better Farming",
      educationalNote:
        "AI predictions are educational screening aids and must be verified by an agricultural expert.",
    },
  },
  hi: {
    brand: "स्मार्ट कृषि सहायक",
    tagline: "बेहतर खेती के लिए स्मार्ट तकनीक",
    nav: {
      home: "होम",
      detect: "रोग पहचान",
      tools: "AI उपकरण",
      guidance: "खेती मार्गदर्शन",
      about: "परिचय व संपर्क",
    },
    langToggle: "Switch to English",
    hero: {
      kicker: "आपका स्मार्ट खेती सहायक",
      headline: "कैलिब्रेटेड AI जाँच से फसल के पत्ती रोगों की समय पर पहचान करें",
      welcome:
        "किसान भाइयों और कृषि विद्यार्थियों का स्वागत है। स्मार्ट कृषि सहायक पत्ती की फोटो जाँच, हिंदी-अंग्रेज़ी मार्गदर्शन और व्यावहारिक कृषि उपकरणों के साथ बेहतर उपज में सहयोग करता है।",
      howItHelps:
        "अपनी फसल चुनें, दिन की साफ रोशनी में पत्ती की फोटो अपलोड करें, और रोग की संभाव्यता, प्रमुख लक्षण तथा सुरक्षित शैक्षणिक देखभाल मार्गदर्शन प्राप्त करें।",
      ctaPrimary: "शुरू करें",
      ctaSecondary: "खेती मार्गदर्शन देखें",
      supportedLabel: "प्रमाणित समर्थित फसलें",
      statCrops: "5 प्रमुख फसलें",
      statClasses: "19 प्रमाणित वर्ग",
      statBilingual: "हिंदी और अंग्रेज़ी",
    },
    detect: {
      sectionTitle: "AI आधारित फसल रोग पहचान",
      sectionSubtitle:
        "अपनी फसल चुनें और एक पत्ती की स्पष्ट फोटो अपलोड करें। हमारा सर्वर-आधारित AI पहले पत्ती की स्पष्टता जाँचता है और केवल उसी फसल के प्रमाणित रोग वर्गों का मूल्यांकन करता है।",
      step1Title: "01. अपनी फसल चुनें",
      step2Title: "02. पत्ती की स्पष्ट फोटो अपलोड करें",
      selectedCropLabel: "चयनित फसल",
      uploadTitle: "पत्ती की स्पष्ट फोटो चुनें या यहाँ छोड़ें",
      uploadHint: "JPG, PNG या WebP · दिन की प्राकृतिक रोशनी · एक पत्ती पर साफ फोकस",
      changeImage: "फोटो बदलें",
      removeImage: "हटाएँ",
      deepThinkingLabel: "गहन कृषि विश्लेषण (हाई थिंकिंग) चालू करें",
      deepThinkingHint:
        "मौसम, नमी, संभावित अन्य कारणों और खेत की सत्यापन प्रक्रिया पर गहन विश्लेषण प्रदान करता है।",
      analyzeButton: "AI से पत्ती की जाँच करें",
      analyzingButton: "पत्ती का विश्लेषण हो रहा है...",
      supportedClassesLabel: "इस फसल के लिए प्रशिक्षित एवं प्रमाणित वर्ग",
      resultTitle: "03. AI रोग पहचान परिणाम",
      selectedCropField: "चयनित फसल",
      predictedClassField: "अनुमानित रोग / स्थिति",
      confidenceField: "मॉडल विश्वास स्कोर",
      severityField: "दृश्य गंभीरता",
      clarityField: "फोटो की स्पष्टता",
      visualObsTitle: "अपलोड की गई पत्ती पर अवलोकन",
      symptomsTitle: "संबंधित मुख्य लक्षण",
      careTitle: "सामान्य शैक्षणिक फसल देखभाल",
      preventionTitle: "रोग रोकथाम के उपाय",
      deepReasoningTitle: "गहन कृषि विश्लेषण रिपोर्ट",
      probabilitiesTitle: "सभी वर्गों की संभाव्यता वितरण",
      expertWarningTitle: "महत्वपूर्ण कृषि चेतावनी",
      expertWarningBody:
        "यह परिणाम केवल शैक्षणिक जाँच हेतु एक AI अनुमान है। किसी भी उपचार या दवा की मात्रा का निर्णय लेने से पहले कृपया स्थानीय कृषि विशेषज्ञ या नजदीकी कृषि विज्ञान केंद्र (KVK) से पुष्टि अवश्य कराएँ।",
      invalidImageTitle: "फोटो पत्ती रोग जाँच के लिए उपयुक्त नहीं है",
      uncertainTitle: "अनिश्चित परिणाम — विशेषज्ञ की सलाह आवश्यक",
      tryAgain: "दूसरी स्पष्ट फोटो अपलोड करें",
      emptyStateTitle: "पत्ती विश्लेषण के लिए तैयार",
      emptyStateBody:
        "पाँच समर्थित फसलों में से एक चुनें और स्पष्ट पत्ती की फोटो अपलोड करें ताकि विश्वास स्कोर, लक्षण और सुरक्षित फसल-देखभाल सलाह मिल सके।",
      healthyBadge: "स्वस्थ पत्ती",
      attentionBadge: "रोग की संभावना",
      errorPrefix: "विश्लेषण पूरा नहीं हो सका:",
    },
    tools: {
      sectionTitle: "स्मार्ट कृषि AI टूल्स",
      sectionSubtitle:
        "किसानों, विद्यार्थियों और कृषि सलाहकारों के लिए आधुनिक AI उपकरण — लक्षण खोज, कृषि चैटबॉट, लाइव हिंदी-अंग्रेज़ी वॉयस अनुवादक, खेत जोखिम आकलन और संपादन योग्य पोस्टर स्टूडियो।",
      tabs: {
        search: "लक्षण खोज",
        chat: "कृषि सहायक चैट",
        translate: "लाइव अनुवादक",
        triage: "खेत जोखिम जाँच",
        layers: "पोस्टर स्टूडियो",
      },
      search: {
        title: "स्मार्ट लक्षण एवं दृश्य रोग मिलान",
        desc: "हिंदी या अंग्रेज़ी में पत्ती के लक्षण लिखें या पत्ती की फोटो अपलोड करें और कोसाइन समानता के आधार पर सबसे करीबी प्रमाणित रोग वर्ग खोजें।",
        placeholder: "जैसे: गेहूँ की पत्ती पर नारंगी पाउडर जैसे दाने, या धान की पत्ती पर आँख जैसे धब्बे...",
        cropFilterAll: "सभी 5 फसलें",
        imageLabel: "दृश्य मिलान के लिए वैकल्पिक पत्ती फोटो",
        button: "मिलते-जुलते रोग खोजें",
        searching: "समानता की गणना हो रही है...",
        similarityLabel: "समानता स्कोर",
        noResults: "मिलान परिणाम देखने के लिए लक्षण लिखें या पत्ती की फोटो जोड़ें।",
      },
      chat: {
        title: "कृषि सहायक AI चैटबॉट",
        desc: "फसल देखभाल, मौसमी सिंचाई, जैविक रोकथाम या रोग के लक्षणों पर हिंदी या अंग्रेज़ी में संवाद करें।",
        fastMode: "त्वरित सलाह",
        deepMode: "गहन चिंतन मोड",
        placeholder: "गेहूँ में रतुआ बचाव, टमाटर में ड्रिप सिंचाई या फसल चक्र के बारे में पूछें...",
        send: "भेजें",
        clear: "नई बातचीत",
        greeting:
          "नमस्ते! मैं स्मार्ट कृषि सहायक हूँ। आप मुझसे गेहूँ, धान, मक्का, आलू या टमाटर की देखभाल, सिंचाई जागरूकता और रोग रोकथाम के बारे में पूछ सकते हैं। मैं शैक्षणिक जानकारी देता हूँ और उपचार हेतु सदैव स्थानीय KVK विशेषज्ञ से पुष्टि की सलाह देता हूँ।",
        quickPrompts: [
          "आलू के अगेती और पछेती झुलसा में क्या अंतर है?",
          "रबी गेहूँ के लिए सिंचाई की प्रमुख अवस्थाएँ कौन-सी हैं?",
          "टमाटर में पत्ती रोग कम करने के लिए मल्चिंग कैसे मदद करती है?",
          "मक्का के साथ दलहन का फसल चक्र क्यों जरूरी है?",
        ],
      },
      translate: {
        title: "लाइव हिंदी – अंग्रेज़ी कृषि वॉयस अनुवादक",
        desc: "किसानों और कृषि विशेषज्ञों के बीच सहज संवाद हेतु माइक्रोफ़ोन पर बोलें और रीयल-टाइम आवाज़ व लिखित अनुवाद प्राप्त करें।",
        directionHiEn: "हिंदी → अंग्रेज़ी",
        directionEnHi: "अंग्रेज़ी → हिंदी",
        startBtn: "लाइव अनुवाद शुरू करें",
        stopBtn: "सत्र बंद करें",
        statusIdle: "तैयार",
        statusConnecting: "कनेक्ट हो रहा है...",
        statusLive: "लाइव ऑडियो सक्रिय",
        inputLabel: "बोला गया संदेश (ट्रांसक्रिप्ट)",
        outputLabel: "अनुवादित संदेश (ट्रांसक्रिप्ट)",
        micNote: "16kHz माइक्रोफ़ोन इनपुट और 24kHz रीयल-टाइम वॉयस प्लेबैक का उपयोग करता है।",
      },
      triage: {
        title: "कैलिब्रेटेड खेत जोखिम एवं प्राथमिकता जाँच",
        desc: "खेत के लक्षणों, मौसम और सिंचाई के आधार पर त्वरित हाँ/नहीं जाँच, मुख्य तनाव वर्ग और प्राथमिकता स्कोर प्राप्त करें।",
        notesLabel: "खेत में दिखाई देने वाले लक्षण लिखें",
        notesPlaceholder:
          "उदाहरण: लगातार तीन दिन के ठंडे कोहरे के बाद आलू की निचली पत्तियों के किनारे काले-भूरे पड़ने लगे हैं...",
        weatherLabel: "हालिया मौसम",
        weatherOptions: [
          "ठंडा और कोहरे वाला",
          "गर्म और नम मानसून",
          "गर्म और शुष्क",
          "सामान्य मौसम",
        ],
        irrigationLabel: "सिंचाई विधि",
        irrigationOptions: [
          "भराव / खड़ा पानी",
          "नाली सिंचाई",
          "ड्रिप सिंचाई",
          "केवल वर्षा आधारित",
        ],
        evaluateBtn: "खेत जोखिम का आकलन करें",
        evaluatingBtn: "संकेतों का आकलन जारी...",
        riskScoreLabel: "खेत तात्कालिकता स्कोर",
        primaryCategoryLabel: "मुख्य तनाव श्रेणी",
        checksTitle: "कैलिब्रेटेड संकेत जाँच",
      },
      layers: {
        title: "संपादन योग्य कृषि पोस्टर व लेयर स्टूडियो",
        desc: "संपादन योग्य लेयर्ड SVG कृषि आरेख और जागरूकता पोस्टर बनाएँ। अलग-अलग लेयर चालू/बंद करें, क्रम बदलें, टेक्स्ट को हिंदी या अंग्रेज़ी में संपादित करें, रंग बदलें और .svg डाउनलोड करें।",
        cropLabel: "फसल चुनें",
        topicLabel: "पोस्टर / आरेख विषय",
        focusLabel: "विशेष शीर्षक या फोकस",
        focusPlaceholder: "जैसे: ग्राम शिविर हेतु स्वस्थ बनाम रतुआ पत्ती पहचान पोस्टर",
        generateBtn: "संपादन योग्य लेयर बनाएँ",
        generatingBtn: "लेयर्ड SVG तैयार हो रहा है...",
        layersPanelTitle: "लेयर्स (<g>)",
        textEditorTitle: "लाइव टेक्स्ट संपादक (<text>)",
        colorEditorTitle: "रंग अनुकूलन",
        exportSvgBtn: ".SVG डाउनलोड करें",
        resetEditsBtn: "रीसेट करें",
        emptyCanvas:
          "ऊपर फसल और विषय चुनें, फिर अनुकूलन योग्य वेक्टर कृषि पोस्टर बनाने के लिए बटन दबाएँ।",
      },
    },
    guidance: {
      sectionTitle: "व्यावहारिक खेती मार्गदर्शन",
      sectionSubtitle:
        "दैनिक फसल देखभाल, स्मार्ट सिंचाई जागरूकता, रोग रोकथाम और मौसमी फसल नियोजन की सरल और उपयोगी जानकारी।",
      disclaimer:
        "केवल शैक्षणिक मार्गदर्शन: स्मार्ट कृषि सहायक किसी भी रासायनिक कीटनाशक की मात्रा की सिफारिश नहीं करता। रासायनिक उपचार हेतु सदैव प्रमाणित कृषि अधिकारी से संपर्क करें।",
      categories: {
        all: "सभी विषय",
        care: "फसल देखभाल",
        irrigation: "सिंचाई जागरूकता",
        tips: "खेती सुझाव",
        prevention: "रोग रोकथाम",
        seasonal: "मौसमी कैलेंडर",
      },
    },
    about: {
      sectionTitle: "स्मार्ट कृषि सहायक के बारे में",
      sectionSubtitle:
        "पारदर्शिता, सुरक्षा और द्विभाषी सुलभता के साथ आधुनिक AI तकनीक को भारतीय खेती से जोड़ने की पहल।",
      whatIsTitle: "स्मार्ट कृषि सहायक क्या है?",
      whatIsBody:
        "स्मार्ट कृषि सहायक एक द्विभाषी स्मार्ट खेती मंच है जो किसानों, विद्यार्थियों और कृषि स्वयंसेवकों को गेहूँ, धान, मक्का, आलू और टमाटर की पत्तियों में संभावित रोगों की प्रारंभिक जाँच करने तथा शैक्षणिक खेती मार्गदर्शन प्राप्त करने में सहायता करता है।",
      howHelpsTitle: "यह किसानों की मदद कैसे करता है?",
      howHelpsBody:
        "पत्ती पर रोग के शुरुआती संकेतों की पहचान से फसल नुकसान कम होता है और अनावश्यक अनुमान से बचाव होता है। कैलिब्रेटेड विजुअल जाँच, लक्षण खोज, लाइव वॉयस अनुवाद और सुरक्षित देखभाल सुझावों से किसान अपने स्थानीय कृषि विशेषज्ञों के साथ बेहतर संवाद कर सकते हैं।",
      futureTitle: "उद्देश्य और भविष्य की संभावनाएँ",
      futurePoints: [
        "कपास, गन्ना, दलहन और सरसों सहित अन्य क्षेत्रीय फसलों का विस्तार।",
        "हिंदी और अंग्रेज़ी के साथ अन्य भारतीय क्षेत्रीय भाषाओं का समावेश।",
        "स्थानीय मौसम सलाह, मृदा स्वास्थ्य कार्ड विश्लेषण और सीधे KVK संपर्क से जुड़ाव।",
        "कम इंटरनेट वाले ग्रामीण क्षेत्रों के लिए ऑफ़लाइन-सक्षम मोबाइल स्क्रीनिंग।",
      ],
      testCasesTitle: "प्रमाणित वर्ग एवं डेमो परीक्षण मामले",
      testCasesSubtitle:
        "छात्र नवाचार प्रदर्शनी और पारदर्शी मूल्यांकन हेतु सभी पाँच समर्थित फसलों के परीक्षण परिदृश्य।",
      contactTitle: "संपर्क और किसान सहायता डेस्क",
      contactSubtitle:
        "प्रदर्शनी हेतु संपादन योग्य संपर्क विवरण। आप इन्हें अपने संस्थान, टीम या स्थानीय KVK विवरण से बदल सकते हैं।",
      contactForm: {
        name: "आपका नाम",
        phone: "फ़ोन या ईमेल",
        crop: "मुख्य फसल",
        message: "हम आपकी क्या मदद कर सकते हैं?",
        submit: "संदेश भेजें",
        submittedMsg: "धन्यवाद! प्रदर्शनी हेतु आपका संदेश सफलतापूर्वक दर्ज किया गया।",
      },
      contactDetails: {
        helplineLabel: "किसान हेल्पलाइन (संपादन योग्य)",
        helplineValue: "1800-180-1551 (किसान कॉल सेंटर)",
        emailLabel: "प्रोजेक्ट ईमेल (संपादन योग्य)",
        emailValue: "support@smartkrishisahayak.example.org",
        centerLabel: "क्षेत्रीय सलाहकार केंद्र (संपादन योग्य)",
        centerValue: "कृषि विज्ञान केंद्र डेमो हब, ब्लॉक ए, कृषि नवाचार परिसर",
        editHint: "अपने डेमो के लिए नीचे किसी भी विवरण पर क्लिक कर उसे संपादित करें।",
      },
    },
    footer: {
      rights: "स्मार्ट कृषि सहायक — बेहतर खेती के लिए स्मार्ट तकनीक",
      educationalNote:
        "AI अनुमान केवल शैक्षणिक सहायता हैं; कृपया सदैव कृषि विशेषज्ञ से पुष्टि कराएँ।",
    },
  },
};
