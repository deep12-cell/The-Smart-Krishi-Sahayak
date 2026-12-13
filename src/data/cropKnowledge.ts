export type Language = "en" | "hi";

export type CropId = "wheat" | "rice" | "maize" | "potato" | "tomato";

export interface BilingualText {
  en: string;
  hi: string;
}

export interface CropInfo {
  id: CropId;
  name: BilingualText;
  scientificName: string;
  season: BilingualText;
  shortDesc: BilingualText;
  supported: boolean;
  optimalTemp: string;
  waterNeed: BilingualText;
}

export interface DiseaseClassInfo {
  id: string;
  cropId: CropId;
  isHealthy: boolean;
  name: BilingualText;
  pathogenType: BilingualText;
  shortCriteria: string;
  embeddingSummary: string;
  symptoms: {
    en: string[];
    hi: string[];
  };
  educationalCare: {
    en: string[];
    hi: string[];
  };
  prevention: {
    en: string[];
    hi: string[];
  };
  favorableSeason: BilingualText;
}

export const SUPPORTED_CROPS: CropInfo[] = [
  {
    id: "wheat",
    name: { en: "Wheat", hi: "गेहूँ" },
    scientificName: "Triticum aestivum",
    season: { en: "Rabi (Nov – Apr)", hi: "रबी (नवंबर – अप्रैल)" },
    shortDesc: {
      en: "Winter cereal crop monitored for leaf rust, yellow stripe rust, and powdery mildew.",
      hi: "शीतकालीन अनाज फसल, पत्ती रतुआ, पीला धारीदार रतुआ और चूर्णिल आसिता की निगरानी हेतु।",
    },
    supported: true,
    optimalTemp: "15°C – 25°C",
    waterNeed: { en: "4–6 critical irrigations", hi: "4–6 मुख्य सिंचाई अवस्थाएँ" },
  },
  {
    id: "rice",
    name: { en: "Rice", hi: "धान (चावल)" },
    scientificName: "Oryza sativa",
    season: { en: "Kharif (Jun – Nov)", hi: "खरीफ (जून – नवंबर)" },
    shortDesc: {
      en: "Monsoon staple monitored for leaf blast, brown spot, and bacterial leaf blight.",
      hi: "मानसून की प्रमुख फसल, झोंका रोग (ब्लास्ट), भूरा धब्बा और जीवाणु झुलसा की जाँच हेतु।",
    },
    supported: true,
    optimalTemp: "22°C – 32°C",
    waterNeed: { en: "Shallow standing water / AWD", hi: "उथला पानी / वैकल्पिक सिंचाई" },
  },
  {
    id: "maize",
    name: { en: "Maize", hi: "मक्का" },
    scientificName: "Zea mays",
    season: { en: "Kharif & Rabi", hi: "खरीफ एवं रबी" },
    shortDesc: {
      en: "Versatile cereal monitored for northern leaf blight, common rust, and gray leaf spot.",
      hi: "बहुउपयोगी फसल, उत्तरी पत्ती झुलसा, सामान्य रतुआ और भूरा पत्ती धब्बा की पहचान हेतु।",
    },
    supported: true,
    optimalTemp: "20°C – 30°C",
    waterNeed: { en: "Well-drained moderate moisture", hi: "अच्छी जल निकासी व संतुलित नमी" },
  },
  {
    id: "potato",
    name: { en: "Potato", hi: "आलू" },
    scientificName: "Solanum tuberosum",
    season: { en: "Rabi (Oct – Mar)", hi: "रबी (अक्टूबर – मार्च)" },
    shortDesc: {
      en: "Tuber crop sensitive to humidity, monitored for early blight and late blight.",
      hi: "कंद फसल जो नमी के प्रति संवेदनशील है, अगेती और पछेती झुलसा की जाँच हेतु।",
    },
    supported: true,
    optimalTemp: "15°C – 22°C",
    waterNeed: { en: "Light frequent furrow/drip irrigation", hi: "हल्की नियमित नाली या ड्रिप सिंचाई" },
  },
  {
    id: "tomato",
    name: { en: "Tomato", hi: "टमाटर" },
    scientificName: "Solanum lycopersicum",
    season: { en: "Year-round (Peak Oct – May)", hi: "वर्षभर (मुख्यतः अक्टूबर – मई)" },
    shortDesc: {
      en: "High-value vegetable monitored for early blight, late blight, leaf mold, and septoria spot.",
      hi: "उच्च मूल्य सब्जी फसल, अगेती/पछेती झुलसा, पत्ती फफूँद और सेप्टोरिया धब्बा की जाँच हेतु।",
    },
    supported: true,
    optimalTemp: "18°C – 28°C",
    waterNeed: { en: "Root-zone drip irrigation preferred", hi: "जड़ क्षेत्र में ड्रिप सिंचाई सर्वोत्तम" },
  },
];

export const CROP_DISEASES: DiseaseClassInfo[] = [
  // WHEAT
  {
    id: "wheat_healthy",
    cropId: "wheat",
    isHealthy: true,
    name: { en: "Healthy Wheat Leaf", hi: "स्वस्थ गेहूँ की पत्ती" },
    pathogenType: { en: "No Disease Detected", hi: "कोई रोग नहीं पाया गया" },
    shortCriteria:
      "Uniform vibrant green wheat leaf blade with smooth parallel veins and no orange/yellow rust pustules, white powdery coating, or necrotic spots.",
    embeddingSummary:
      "Healthy wheat leaf Triticum aestivum uniform green parallel veins clean blade vigorous foliage no rust pustules no mildew no yellowing.",
    symptoms: {
      en: [
        "Even green coloration from leaf base to tip without chlorotic streaks.",
        "Smooth leaf surface free of powdery deposits or raised orange-brown spores.",
        "Firm upright structure with intact margins.",
      ],
      hi: [
        "पत्ती के आधार से सिरे तक एकसमान हरा रंग और पीली धारियाँ नहीं।",
        "पत्ती की सतह साफ है, कोई सफेद पाउडर या नारंगी-भूरे दाने नहीं।",
        "स्वस्थ और मजबूत बनावट तथा किनारे सुरक्षित हैं।",
      ],
    },
    educationalCare: {
      en: [
        "Continue scheduled irrigation at critical stages such as Crown Root Initiation (CRI), tillering, flowering, and grain filling.",
        "Inspect fields weekly during cool, humid mornings when rust diseases commonly initiate.",
        "Maintain balanced soil nutrition based on a local Soil Health Card.",
      ],
      hi: [
        "शीर्ष जड़ अवस्था (CRI), कल्ले फूटने, फूल आने और दाना भरने पर समयबद्ध सिंचाई जारी रखें।",
        "ठंडी और नमी वाली सुबह में सप्ताह में एक बार खेत की नियमित निगरानी करें।",
        "मृदा स्वास्थ्य कार्ड के अनुसार संतुलित पोषक तत्व प्रबंधन बनाए रखें।",
      ],
    },
    prevention: {
      en: [
        "Use certified rust-resistant wheat varieties recommended for your agro-climatic zone.",
        "Avoid excessive nitrogen application, which promotes overly lush, disease-prone foliage.",
      ],
      hi: [
        "अपने क्षेत्र के लिए अनुशंसित रतुआ-रोधी प्रमाणित गेहूँ किस्मों का उपयोग करें।",
        "अत्यधिक नाइट्रोजन उर्वरक से बचें, क्योंकि इससे पत्तियाँ रोग के प्रति संवेदनशील हो जाती हैं।",
      ],
    },
    favorableSeason: { en: "Rabi Season", hi: "रबी मौसम" },
  },
  {
    id: "wheat_leaf_rust",
    cropId: "wheat",
    isHealthy: false,
    name: { en: "Wheat Leaf Rust (Brown Rust)", hi: "गेहूँ का पत्ती रतुआ (भूरा रतुआ)" },
    pathogenType: { en: "Fungal (Puccinia triticina)", hi: "फफूँद जनित (Puccinia triticina)" },
    shortCriteria:
      "Small, round-to-oval reddish-brown or orange-brown powdery pustules scattered irregularly mainly on the upper surface of the wheat leaf.",
    embeddingSummary:
      "Wheat leaf rust brown rust Puccinia triticina scattered small round orange brown reddish powdery pustules uredinia on upper wheat blade surface.",
    symptoms: {
      en: [
        "Scattered, small circular to oval orange-brown powdery pustules mostly on the upper leaf surface.",
        "Pustules rub off as rusty powder when gently touched.",
        "Surrounding leaf tissue may develop pale yellow halos as infection spreads.",
      ],
      hi: [
        "पत्ती की ऊपरी सतह पर बिखरे हुए छोटे गोल या अंडाकार नारंगी-भूरे फफोले (पस्ट्यूल)।",
        "हल्के से छूने पर जंग जैसा भूरा-नारंगी पाउडर उंगली पर लग सकता है।",
        "संक्रमण बढ़ने पर फफोलों के चारों ओर हल्का पीला घेरा बन जाता है।",
      ],
    },
    educationalCare: {
      en: [
        "Confirm infection severity across multiple spots in the field before making any management decisions.",
        "Contact your nearest Krishi Vigyan Kendra (KVK) or State Agriculture Officer for verified crop-stage advice.",
        "Avoid overhead watering during humid evenings and ensure good field airflow.",
      ],
      hi: [
        "किसी भी उपचार से पहले खेत के कई हिस्सों में रोग की गंभीरता की जाँच करें।",
        "प्रमाणित और फसल-अवस्था आधारित सलाह के लिए नजदीकी कृषि विज्ञान केंद्र (KVK) या कृषि अधिकारी से संपर्क करें।",
        "नमी भरी शाम में ऊपर से छिड़काव न करें और खेत में हवा का संचार बेहतर रखें।",
      ],
    },
    prevention: {
      en: [
        "Select rust-resistant certified wheat seed varieties in upcoming Rabi seasons.",
        "Remove volunteer wheat plants between crop cycles to reduce fungal carryover.",
      ],
      hi: [
        "आगामी रबी सीजन में रतुआ-रोधी प्रमाणित बीज किस्मों का चयन करें।",
        "फसल चक्र के बीच स्वतः उगे गेहूँ के पौधों को हटा दें ताकि फफूँद न फैले।",
      ],
    },
    favorableSeason: { en: "Late Winter – Early Spring (15–22°C)", hi: "देर सर्दी – प्रारंभिक वसंत (15–22°C)" },
  },
  {
    id: "wheat_yellow_rust",
    cropId: "wheat",
    isHealthy: false,
    name: { en: "Wheat Yellow Stripe Rust", hi: "गेहूँ का पीला धारीदार रतुआ" },
    pathogenType: { en: "Fungal (Puccinia striiformis)", hi: "फफूँद जनित (Puccinia striiformis)" },
    shortCriteria:
      "Bright yellow to orange-yellow pustules arranged neatly in narrow parallel linear stripes along the wheat leaf veins.",
    embeddingSummary:
      "Wheat yellow stripe rust Puccinia striiformis bright yellow linear stripes parallel rows of pustules between leaf veins cool humid winter.",
    symptoms: {
      en: [
        "Bright yellow powdery pustules lined up in distinct parallel rows/stripes between leaf veins.",
        "Yellow powder easily dusts onto hands or clothing when brushing past leaves.",
        "Severe patches cause leaves to dry prematurely from tips downward.",
      ],
      hi: [
        "पत्ती की नसों के बीच सीधी समानांतर धारियों में चमकीले पीले पाउडर जैसे दाने।",
        "पत्तियों को छूने पर हल्दी जैसा पीला चूर्ण हाथों या कपड़ों पर लग जाता है।",
        "गंभीर अवस्था में पत्तियाँ सिरों से नीचे की ओर समय से पहले सूखने लगती हैं।",
      ],
    },
    educationalCare: {
      en: [
        "Scout cool, shaded pockets of the field early, as yellow rust starts in small focal patches.",
        "Consult a certified agronomist or KVK immediately when linear yellow stripes appear.",
        "Document the infected patch size and growth stage before seeking local expert treatment guidance.",
      ],
      hi: [
        "खेत के ठंडे व छायादार हिस्सों की नियमित जाँच करें क्योंकि पीला रतुआ छोटे धब्बों से शुरू होता है।",
        "पीली धारियाँ दिखते ही तुरंत कृषि विज्ञान केंद्र (KVK) या प्रमाणित कृषि विशेषज्ञ से परामर्श लें।",
        "विशेषज्ञ सलाह लेने से पहले प्रभावित क्षेत्र और फसल की अवस्था का विवरण नोट करें।",
      ],
    },
    prevention: {
      en: [
        "Grow regionally recommended yellow-rust tolerant wheat cultivars.",
        "Sow at the recommended regional planting window to avoid prolonged cool wet exposure.",
      ],
      hi: [
        "क्षेत्रीय स्तर पर अनुशंसित पीला-रतुआ सहनशील गेहूँ किस्में लगाएँ।",
        "उचित समय पर बुवाई करें ताकि फसल लंबे समय तक अधिक ठंडी व नम परिस्थितियों में न रहे।",
      ],
    },
    favorableSeason: { en: "Cool Humid Winter (10–16°C)", hi: "ठंडी व नम सर्दी (10–16°C)" },
  },
  {
    id: "wheat_powdery_mildew",
    cropId: "wheat",
    isHealthy: false,
    name: { en: "Wheat Powdery Mildew", hi: "गेहूँ का चूर्णिल आसिता (पाउडरी मिल्ड्यू)" },
    pathogenType: { en: "Fungal (Blumeria graminis)", hi: "फफूँद जनित (Blumeria graminis)" },
    shortCriteria:
      "White to light-gray fluffy, flour-like powdery fungal patches on the surface of lower or upper wheat leaves, turning dull gray with tiny dark specks.",
    embeddingSummary:
      "Wheat powdery mildew Blumeria graminis white gray fluffy powdery patches flour like coating on wheat leaves dense canopy humid shade.",
    symptoms: {
      en: [
        "White to pale-gray powdery, cottony patches on the upper leaf surface and sheaths.",
        "Patches gradually darken to gray-brown and may show tiny pinhead-sized black dots.",
        "Affected lower leaves often turn yellow and wither under dense crop canopies.",
      ],
      hi: [
        "पत्ती की ऊपरी सतह पर सफेद से हल्के भूरे आटे जैसे पाउडर के धब्बे।",
        "धब्बे धीरे-धीरे मटमैले भूरे हो जाते हैं और उनमें सूक्ष्म काले बिंदु दिख सकते हैं।",
        "घनी फसल में निचली पत्तियाँ पीली पड़कर सूखने लगती हैं।",
      ],
    },
    educationalCare: {
      en: [
        "Check canopy density and avoid excessive top-dressing of nitrogen fertilizers.",
        "Improve airflow by managing weeds along field bunds and within rows.",
        "Verify diagnosis with a local agricultural specialist before any intervention.",
      ],
      hi: [
        "फसल के घनत्व की जाँच करें और नाइट्रोजन की अधिक मात्रा डालने से बचें।",
        "मेड़ों और खेत के अंदर खरपतवार नियंत्रित कर हवा का संचार सुधारें।",
        "किसी भी उपचार से पहले स्थानीय कृषि विशेषज्ञ से पुष्टि अवश्य कराएँ।",
      ],
    },
    prevention: {
      en: [
        "Follow recommended seed rates and row spacing to avoid overly dense shade.",
        "Rotate wheat with non-cereal crops where feasible and plow down infected residue.",
      ],
      hi: [
        "अत्यधिक घनेपन से बचने के लिए अनुशंसित बीज दर और पंक्ति दूरी अपनाएँ।",
        "संभव हो तो गैर-अनाज फसलों के साथ फसल चक्र अपनाएँ और संक्रमित अवशेष नष्ट करें।",
      ],
    },
    favorableSeason: { en: "Cool Cloudy Weather (15–22°C)", hi: "ठंडा व बादल वाला मौसम (15–22°C)" },
  },

  // RICE
  {
    id: "rice_healthy",
    cropId: "rice",
    isHealthy: true,
    name: { en: "Healthy Rice Leaf", hi: "स्वस्थ धान की पत्ती" },
    pathogenType: { en: "No Disease Detected", hi: "कोई रोग नहीं पाया गया" },
    shortCriteria:
      "Clean, vibrant green rice paddy blade with intact margins and no diamond-shaped blast lesions, circular brown spots, or yellow-white wavy edge blight.",
    embeddingSummary:
      "Healthy rice leaf Oryza sativa vibrant green clean blade no diamond blast lesions no brown oval spots no bacterial blight yellowing.",
    symptoms: {
      en: [
        "Rich green leaf blades with smooth edges and steady upright growth.",
        "No spindle/diamond lesions, brown necrotic spots, or water-soaked tip drying.",
      ],
      hi: [
        "चमकदार हरी पत्तियाँ, साफ किनारे और सीधी स्वस्थ बढ़वार।",
        "पत्ती पर आँख जैसे धब्बे, भूरे निशान या किनारों से झुलसने के कोई संकेत नहीं।",
      ],
    },
    educationalCare: {
      en: [
        "Practice Alternate Wetting and Drying (AWD) where suitable to strengthen roots and conserve water.",
        "Keep bunds clean of grassy weeds that can host rice pathogens.",
      ],
      hi: [
        "पानी बचाने और जड़ों को मजबूत बनाने के लिए उपयुक्त क्षेत्रों में वैकल्पिक गीला-सूखा (AWD) सिंचाई अपनाएँ।",
        "खेत की मेड़ों से घास व खरपतवार हटाते रहें जो रोगों को आश्रय दे सकते हैं।",
      ],
    },
    prevention: {
      en: [
        "Use certified disease-free seed and balanced split nitrogen application.",
        "Monitor fields closely after prolonged cloudy monsoon spells.",
      ],
      hi: [
        "प्रमाणित रोगमुक्त बीज और संतुलित विभाजित नाइट्रोजन खाद का उपयोग करें।",
        "लगातार बादल और बारिश के बाद खेत की नियमित निगरानी करें।",
      ],
    },
    favorableSeason: { en: "Kharif Season", hi: "खरीफ मौसम" },
  },
  {
    id: "rice_leaf_blast",
    cropId: "rice",
    isHealthy: false,
    name: { en: "Rice Leaf Blast", hi: "धान का झोंका रोग (पत्ती ब्लास्ट)" },
    pathogenType: { en: "Fungal (Magnaporthe oryzae)", hi: "फफूँद जनित (Magnaporthe oryzae)" },
    shortCriteria:
      "Spindle-shaped or diamond-shaped eye-like lesions on rice leaves with grayish-white centers and dark brown to reddish-brown pointed borders.",
    embeddingSummary:
      "Rice leaf blast Magnaporthe oryzae diamond shaped spindle eye lesions gray white center dark brown border pointed ends paddy leaf.",
    symptoms: {
      en: [
        "Distinct diamond- or spindle-shaped spots pointed at both ends.",
        "Lesion centers look gray or whitish while outer borders are dark brown.",
        "Multiple spots can merge, causing large portions of the leaf to dry and look scorched.",
      ],
      hi: [
        "पत्ती पर नाव या आँख के आकार के दोनों सिरों से नुकीले धब्बे।",
        "धब्बों का मध्य भाग स्लेटी-सफेद और बाहरी किनारा गहरा भूरा होता है।",
        "अधिक धब्बे आपस में मिलकर पत्ती को झुलसा हुआ दिखाते हैं।",
      ],
    },
    educationalCare: {
      en: [
        "Avoid draining the field completely during active vegetative blast; maintain steady shallow water where advised.",
        "Hold back extra urea top-dressing until an agricultural specialist inspects the crop.",
        "Seek immediate KVK or local extension officer guidance to prevent spread to the panicle neck.",
      ],
      hi: [
        "रोग की सक्रिय अवस्था में खेत को पूरी तरह सूखा न छोड़ें; विशेषज्ञ सलाह अनुसार हल्की नमी बनाए रखें।",
        "कृषि विशेषज्ञ की जाँच होने तक अतिरिक्त यूरिया का छिड़काव रोक दें।",
        "बाली की गर्दन तक रोग फैलने से रोकने हेतु नजदीकी KVK या कृषि अधिकारी से तुरंत सलाह लें।",
      ],
    },
    prevention: {
      en: [
        "Adopt blast-resistant rice varieties suited to your district.",
        "Apply nitrogen in recommended split doses and avoid overly dense transplanting.",
      ],
      hi: [
        "अपने जिले के लिए उपयुक्त झोंका-रोधी धान किस्में अपनाएँ।",
        "नाइट्रोजन की मात्रा किस्तों में दें और बहुत घनी रोपाई से बचें।",
      ],
    },
    favorableSeason: { en: "Humid Monsoon with Cool Nights", hi: "नमी वाला मानसून व ठंडी रातें" },
  },
  {
    id: "rice_brown_spot",
    cropId: "rice",
    isHealthy: false,
    name: { en: "Rice Brown Spot", hi: "धान का भूरा धब्बा रोग" },
    pathogenType: { en: "Fungal (Bipolaris oryzae)", hi: "फफूँद जनित (Bipolaris oryzae)" },
    shortCriteria:
      "Numerous small oval or circular dark brown to sesame-seed-like spots evenly scattered over the rice leaf, often surrounded by a thin yellow halo.",
    embeddingSummary:
      "Rice brown spot Bipolaris oryzae small circular oval sesame seed dark brown spots yellow halo nutrient deficient stressed paddy leaf.",
    symptoms: {
      en: [
        "Many round to oval dark brown spots resembling sesame seeds distributed across the blade.",
        "Older spots develop light brown or gray centers with a faint yellow halo.",
        "Often linked with soil nutrient imbalance or moisture stress.",
      ],
      hi: [
        "पत्ती पर तिल के दाने जैसे कई गोल या अंडाकार गहरे भूरे धब्बे।",
        "पुराने धब्बों का केंद्र हल्का भूरा-स्लेटी और चारों ओर हल्का पीला घेरा हो सकता है।",
        "यह रोग अक्सर मिट्टी में पोषक तत्वों की कमी या नमी के तनाव से जुड़ा होता है।",
      ],
    },
    educationalCare: {
      en: [
        "Test soil potassium, silicon, and zinc status via a Soil Health Card, as nutrient-stressed crops are most vulnerable.",
        "Ensure consistent irrigation without prolonged dry cracks in the paddy bed.",
        "Consult an agronomist to confirm brown spot versus early blast before taking action.",
      ],
      hi: [
        "मृदा स्वास्थ्य कार्ड द्वारा पोटाश, जिंक व अन्य पोषक तत्वों की जाँच कराएँ क्योंकि कमजोर फसल में यह अधिक दिखता है।",
        "खेत में दरारें पड़ने जैसी सूखी स्थिति न बनने दें और नियमित सिंचाई बनाए रखें।",
        "किसी भी उपचार से पहले विशेषज्ञ से भूरा धब्बा और झोंका रोग का अंतर स्पष्ट कराएँ।",
      ],
    },
    prevention: {
      en: [
        "Use healthy certified seed and practice balanced basal soil fertilization.",
        "Manage crop residues cleanly after harvest.",
      ],
      hi: [
        "स्वस्थ प्रमाणित बीज का उपयोग करें और बुवाई के समय संतुलित खाद दें।",
        "कटाई के बाद संक्रमित फसल अवशेषों का उचित प्रबंधन करें।",
      ],
    },
    favorableSeason: { en: "Warm Humid Spells & Nutrient-Poor Soils", hi: "गर्म-नम मौसम व पोषक तत्व कमजोर मिट्टी" },
  },
  {
    id: "rice_bacterial_blight",
    cropId: "rice",
    isHealthy: false,
    name: { en: "Rice Bacterial Leaf Blight", hi: "धान का जीवाणु पत्ती झुलसा रोग" },
    pathogenType: { en: "Bacterial (Xanthomonas oryzae)", hi: "जीवाणु जनित (Xanthomonas oryzae)" },
    shortCriteria:
      "Water-soaked yellowish-white stripes starting along the leaf tips and margins with a wavy margin that dries into pale straw-colored dead tissue.",
    embeddingSummary:
      "Rice bacterial leaf blight Xanthomonas oryzae yellowing wavy margin stripes from leaf tips pale straw drying milky bacterial ooze paddy.",
    symptoms: {
      en: [
        "Yellow to pale-white water-soaked stripes beginning at leaf tips and along outer edges.",
        "Lesions advance downward with a characteristic wavy border between yellow and green tissue.",
        "Affected margins dry into straw-colored curls in warm, windy wet weather.",
      ],
      hi: [
        "पत्ती के सिरों और किनारों से शुरू होने वाली पीली-सफेद पानी भरी धारियाँ।",
        "संक्रमित और हरे हिस्से के बीच लहरदार सीमा बनती है जो नीचे की ओर बढ़ती है।",
        "गर्म व नम हवा में प्रभावित किनारे पुआल के रंग जैसे सूखकर मुड़ने लगते हैं।",
      ],
    },
    educationalCare: {
      en: [
        "Drain excess stagnant water gently and avoid moving irrigation water from infected plots into healthy ones.",
        "Avoid clipping seedling tips during transplanting and keep tools clean.",
        "Consult a local agricultural extension expert for verified field-level containment steps.",
      ],
      hi: [
        "अतिरिक्त रुका हुआ पानी निकालें और संक्रमित खेत का पानी स्वस्थ खेत में न जाने दें।",
        "रोपाई के समय पौध के सिरे काटने से बचें और कृषि उपकरण साफ रखें।",
        "रोग को फैलने से रोकने के लिए स्थानीय कृषि विस्तार अधिकारी से प्रमाणित सलाह लें।",
      ],
    },
    prevention: {
      en: [
        "Plant bacterial-blight resistant paddy varieties and maintain balanced potassium nutrition.",
        "Keep irrigation channels weed-free and ensure proper field drainage.",
      ],
      hi: [
        "जीवाणु झुलसा प्रतिरोधी धान किस्में लगाएँ और पोटाश का संतुलित उपयोग करें।",
        "सिंचाई नालियों को साफ रखें और खेत में जल निकासी की उचित व्यवस्था करें।",
      ],
    },
    favorableSeason: { en: "Warm Monsoon Winds (25–34°C)", hi: "गर्म मानसूनी हवाएँ (25–34°C)" },
  },

  // MAIZE
  {
    id: "maize_healthy",
    cropId: "maize",
    isHealthy: true,
    name: { en: "Healthy Maize Leaf", hi: "स्वस्थ मक्का की पत्ती" },
    pathogenType: { en: "No Disease Detected", hi: "कोई रोग नहीं पाया गया" },
    shortCriteria:
      "Broad, rich green maize leaf with strong white midrib and clean surface free of cigar-shaped gray-tan lesions, rectangular gray spots, or rusty brown pustules.",
    embeddingSummary:
      "Healthy maize corn leaf Zea mays broad deep green blade clean white midrib no cigar blight lesions no rust pustules no gray spots.",
    symptoms: {
      en: [
        "Broad deep-green blade with a prominent clean central midrib.",
        "Free from elongated tan lesions, dusty rust pustules, or rectangular gray streaks.",
      ],
      hi: [
        "चौड़ी गहरी हरी पत्ती और साफ मजबूत मध्य शिरा।",
        "लंबे भूरे धब्बे, जंग जैसे दाने या आयताकार स्लेटी निशान मौजूद नहीं हैं।",
      ],
    },
    educationalCare: {
      en: [
        "Ensure good drainage because maize roots are sensitive to waterlogging.",
        "Irrigate attentively during knee-high, tasseling, and silking stages.",
      ],
      hi: [
        "खेत में उचित जल निकासी रखें क्योंकि मक्का की जड़ें जलभराव के प्रति संवेदनशील होती हैं।",
        "घुटने तक ऊँचाई, मंजरी (टैसलिंग) और सिल्किंग अवस्था में सिंचाई का विशेष ध्यान रखें।",
      ],
    },
    prevention: {
      en: [
        "Practice crop rotation with legumes and keep rows properly spaced for sunlight.",
      ],
      hi: [
        "दलहनी फसलों के साथ फसल चक्र अपनाएँ और धूप व हवा हेतु पंक्ति दूरी उचित रखें।",
      ],
    },
    favorableSeason: { en: "Kharif & Rabi", hi: "खरीफ एवं रबी" },
  },
  {
    id: "maize_northern_leaf_blight",
    cropId: "maize",
    isHealthy: false,
    name: { en: "Northern Corn Leaf Blight", hi: "उत्तरी मक्का पत्ती झुलसा रोग" },
    pathogenType: { en: "Fungal (Exserohilum turcicum)", hi: "फफूँद जनित (Exserohilum turcicum)" },
    shortCriteria:
      "Long, cigar-shaped or elliptical grayish-green to tan necrotic lesions running parallel to the maize leaf margins, often 2.5–15 cm long.",
    embeddingSummary:
      "Maize northern corn leaf blight Exserohilum turcicum long cigar shaped elliptical gray green tan necrotic lesions parallel to corn veins.",
    symptoms: {
      en: [
        "Elongated, cigar-shaped grayish-green to tan dead patches running parallel to leaf veins.",
        "Usually begins on lower leaves and progresses upward under heavy dew.",
        "Dark sooty spore growth may appear on lesions during prolonged humidity.",
      ],
      hi: [
        "पत्ती की नसों के समानांतर सिगार के आकार के लंबे स्लेटी-हरे से हल्के भूरे सूखे धब्बे।",
        "आमतौर पर निचली पत्तियों से शुरू होकर अधिक ओस में ऊपर की पत्तियों तक फैलता है।",
        "अधिक नमी में धब्बों पर हल्की काली-स्लेटी फफूँद दिख सकती है।",
      ],
    },
    educationalCare: {
      en: [
        "Assess whether lesions have reached the ear leaf during tasseling, as that impacts grain fill most.",
        "Consult your local KVK or agricultural officer before deciding on any field intervention.",
        "Avoid overhead irrigation late in the afternoon to reduce overnight leaf wetness.",
      ],
      hi: [
        "जाँच करें कि क्या धब्बे भुट्टे वाली पत्ती तक पहुँच गए हैं, क्योंकि इससे दाना भरने पर असर पड़ता है।",
        "किसी भी उपचार से पहले नजदीकी KVK या कृषि अधिकारी से सलाह अवश्य लें।",
        "रात भर पत्तियों को गीला होने से बचाने हेतु शाम को ऊपर से सिंचाई न करें।",
      ],
    },
    prevention: {
      en: [
        "Select resistant maize hybrids and rotate with non-host crops for 1–2 seasons.",
        "Incorporate or compost heavily infected maize stalks after harvest.",
      ],
      hi: [
        "रोग-प्रतिरोधी संकर मक्का किस्मों का चयन करें और 1–2 सीजन गैर-मेजबान फसल चक्र अपनाएँ।",
        "कटाई के बाद संक्रमित मक्का के डंठलों का उचित निपटान या खाद प्रबंधन करें।",
      ],
    },
    favorableSeason: { en: "Moderate Temps with Heavy Dew (18–27°C)", hi: "मध्यम तापमान व अधिक ओस (18–27°C)" },
  },
  {
    id: "maize_common_rust",
    cropId: "maize",
    isHealthy: false,
    name: { en: "Maize Common Rust", hi: "मक्का का सामान्य रतुआ रोग" },
    pathogenType: { en: "Fungal (Puccinia sorghi)", hi: "फफूँद जनित (Puccinia sorghi)" },
    shortCriteria:
      "Elongated cinnamon-brown to brick-red raised powdery pustules scattered across both upper and lower surfaces of the maize leaf.",
    embeddingSummary:
      "Maize common rust Puccinia sorghi cinnamon brown brick red raised oval powdery pustules on both upper and lower corn leaf surfaces.",
    symptoms: {
      en: [
        "Small, elongated cinnamon-brown to reddish-brown raised pustules on both leaf surfaces.",
        "Pustules rupture the epidermis and release powdery brown spores.",
        "Heavy infection causes yellowing and premature drying of foliage.",
      ],
      hi: [
        "पत्ती की ऊपरी और निचली दोनों सतहों पर दालचीनी जैसे भूरे-लाल उभरे हुए दाने।",
        "दाने फटने पर भूरे रंग का पाउडर जैसा चूर्ण निकलता है।",
        "अधिक संक्रमण से पत्तियाँ पीली पड़कर समय से पहले सूखने लगती हैं।",
      ],
    },
    educationalCare: {
      en: [
        "Monitor the progression across upper leaves; mild late-season rust often needs only monitoring.",
        "Verify severity with a qualified agricultural specialist if infection appears before tasseling.",
      ],
      hi: [
        "ऊपरी पत्तियों पर रोग की गति देखें; देर की अवस्था में हल्के रतुआ के लिए केवल निगरानी पर्याप्त हो सकती है।",
        "यदि मंजरी आने से पहले संक्रमण दिखे तो प्रमाणित कृषि विशेषज्ञ से जाँच कराएँ।",
      ],
    },
    prevention: {
      en: [
        "Grow rust-tolerant maize varieties recommended by state agricultural universities.",
        "Plant timely so vulnerable juvenile stages avoid cool, persistently humid windows.",
      ],
      hi: [
        "राज्य कृषि विश्वविद्यालय द्वारा अनुशंसित रतुआ-सहनशील किस्में उगाएँ।",
        "समय पर बुवाई करें ताकि शुरुआती अवस्था अधिक ठंडी व नम अवधि से बच सके।",
      ],
    },
    favorableSeason: { en: "Cool Humid Mornings (16–23°C)", hi: "ठंडी व नम सुबह (16–23°C)" },
  },
  {
    id: "maize_gray_leaf_spot",
    cropId: "maize",
    isHealthy: false,
    name: { en: "Maize Gray Leaf Spot", hi: "मक्का का भूरा पत्ती धब्बा रोग" },
    pathogenType: { en: "Fungal (Cercospora zeae-maydis)", hi: "फफूँद जनित (Cercospora zeae-maydis)" },
    shortCriteria:
      "Narrow, sharply rectangular tan-to-gray blocky lesions strictly bounded by parallel maize leaf veins.",
    embeddingSummary:
      "Maize gray leaf spot Cercospora zeae-maydis narrow blocky rectangular tan gray lesions straight edges restricted by parallel corn leaf veins.",
    symptoms: {
      en: [
        "Small tan pinpoint spots expanding into long, narrow, sharply rectangular gray-brown blocks.",
        "Straight parallel sides strictly limited by the leaf veins.",
        "Lower leaves blight first under prolonged high humidity and fog.",
      ],
      hi: [
        "शुरुआत में छोटे हल्के भूरे बिंदु जो बाद में नसों के बीच सीधे आयताकार स्लेटी-भूरे धब्बों में बदल जाते हैं।",
        "धब्बों के किनारे बिल्कुल सीधी रेखा में पत्ती की नसों तक सीमित रहते हैं।",
        "अधिक नमी और कोहरे में निचली पत्तियाँ पहले प्रभावित होती हैं।",
      ],
    },
    educationalCare: {
      en: [
        "Inspect lower canopy leaves regularly in continuous-maize fields.",
        "Consult a local agronomy advisor if lesions spread rapidly up toward the ear leaf.",
      ],
      hi: [
        "लगातार मक्का बोए जाने वाले खेतों में निचली पत्तियों की नियमित जाँच करें।",
        "यदि धब्बे तेजी से भुट्टे वाली पत्ती की ओर बढ़ें तो कृषि सलाहकार से संपर्क करें।",
      ],
    },
    prevention: {
      en: [
        "Rotate away from maize for at least one full season to break residue inoculum.",
        "Choose tolerant hybrids and manage post-harvest debris.",
      ],
      hi: [
        "संक्रमण चक्र तोड़ने हेतु कम से कम एक सीजन दूसरी फसल के साथ फसल चक्र अपनाएँ।",
        "सहनशील संकर किस्में चुनें और फसल अवशेषों का प्रबंधन करें।",
      ],
    },
    favorableSeason: { en: "Warm Humid Prolonged Fog/Dew", hi: "गर्म, नम और लंबे कोहरे वाला मौसम" },
  },

  // POTATO
  {
    id: "potato_healthy",
    cropId: "potato",
    isHealthy: true,
    name: { en: "Healthy Potato Leaf", hi: "स्वस्थ आलू की पत्ती" },
    pathogenType: { en: "No Disease Detected", hi: "कोई रोग नहीं पाया गया" },
    shortCriteria:
      "Rich dark-green compound potato leaflets with crisp texture and no concentric bullseye brown spots or dark water-soaked late blight blotches.",
    embeddingSummary:
      "Healthy potato leaf Solanum tuberosum lush green compound leaflets clean foliage no concentric early blight rings no dark wet late blight blotches.",
    symptoms: {
      en: [
        "Full, vibrant green leaflets with uniform leaf venation and sturdy petioles.",
        "No concentric ring spots, dark water-soaked margins, or white underside fuzz.",
      ],
      hi: [
        "गहरे हरे स्वस्थ पत्रक, स्पष्ट शिराएँ और मजबूत डंठल।",
        "गोल छल्लेदार धब्बे, काले पानी जैसे किनारे या निचली सतह पर सफेद फफूँद नहीं।",
      ],
    },
    educationalCare: {
      en: [
        "Maintain proper earthing-up (hilling) so developing tubers stay protected from sunlight and spores.",
        "Irrigate gently along furrows without wetting the upper foliage unnecessarily.",
      ],
      hi: [
        "समय पर मिट्टी चढ़ाने (अर्थिंग-अप) का कार्य करें ताकि कंद धूप और रोग बीजाणुओं से सुरक्षित रहें।",
        "पत्तियों को अनावश्यक गीला किए बिना नालियों में हल्की सिंचाई करें।",
      ],
    },
    prevention: {
      en: [
        "Always plant certified disease-free seed tubers and follow a 2–3 year crop rotation.",
      ],
      hi: [
        "सदैव प्रमाणित रोगमुक्त बीज आलू का उपयोग करें और 2–3 वर्ष का फसल चक्र अपनाएँ।",
      ],
    },
    favorableSeason: { en: "Rabi Season", hi: "रबी मौसम" },
  },
  {
    id: "potato_early_blight",
    cropId: "potato",
    isHealthy: false,
    name: { en: "Potato Early Blight", hi: "आलू का अगेती झुलसा रोग" },
    pathogenType: { en: "Fungal (Alternaria solani)", hi: "फफूँद जनित (Alternaria solani)" },
    shortCriteria:
      "Dark brown to black circular spots featuring distinct concentric target-board or bullseye rings on older potato leaves, often edged with yellow chlorosis.",
    embeddingSummary:
      "Potato early blight Alternaria solani dark brown concentric rings target board bullseye lesions yellow halo older lower potato leaves.",
    symptoms: {
      en: [
        "Dark brown circular-to-angular spots containing concentric 'target-board' rings.",
        "Typically appears first on older lower leaves and is often bordered by yellowing.",
        "Spots enlarge and merge, leading to premature leaf drop if unchecked.",
      ],
      hi: [
        "गहरे भूरे गोल या कोणीय धब्बे जिनके भीतर लक्ष्य (टारगेट) जैसे गोल छल्ले दिखते हैं।",
        "आमतौर पर पहले निचली पुरानी पत्तियों पर दिखता है और किनारों पर पीलापन आता है।",
        "धब्बे बढ़कर आपस में मिल सकते हैं जिससे पत्तियाँ समय से पहले गिरने लगती हैं।",
      ],
    },
    educationalCare: {
      en: [
        "Remove severely withered lower leaflets carefully and keep them out of compost piles.",
        "Avoid moisture stress and maintain balanced soil nutrition to keep foliage vigorous.",
        "Consult an agricultural officer or KVK for verified crop-protection recommendations.",
      ],
      hi: [
        "अधिक सूख चुकी निचली पत्तियों को सावधानी से हटाकर खेत से दूर नष्ट करें।",
        "नमी के तनाव से बचें और फसल की ताकत बनाए रखने हेतु संतुलित पोषण दें।",
        "प्रमाणित फसल संरक्षण सलाह हेतु कृषि अधिकारी या KVK से संपर्क करें।",
      ],
    },
    prevention: {
      en: [
        "Rotate potatoes away from tomato and brinjal (Solanaceae family) for 2–3 years.",
        "Use furrow or drip irrigation in the morning so foliage stays dry.",
      ],
      hi: [
        "आलू को टमाटर व बैंगन (सोलनेसी कुल) के साथ लगातार न बोएँ; 2–3 वर्ष का फसल चक्र रखें।",
        "सुबह के समय नाली या ड्रिप सिंचाई करें ताकि पत्तियाँ सूखी रहें।",
      ],
    },
    favorableSeason: { en: "Alternating Warm Dry & Humid Spells", hi: "गर्म-शुष्क और नमी के बदलते दौर" },
  },
  {
    id: "potato_late_blight",
    cropId: "potato",
    isHealthy: false,
    name: { en: "Potato Late Blight", hi: "आलू का पछेती झुलसा रोग" },
    pathogenType: { en: "Oomycete (Phytophthora infestans)", hi: "ओमाइसीट फफूँद (Phytophthora infestans)" },
    shortCriteria:
      "Large irregular dark green-to-black water-soaked blotches starting at leaf tips or margins, often with a pale green halo and whitish cottony growth on the damp underside.",
    embeddingSummary:
      "Potato late blight Phytophthora infestans irregular dark brown black water soaked blotches wet edges pale halo white downy mold underside cool foggy.",
    symptoms: {
      en: [
        "Irregular dark brown-to-black water-soaked blotches rapidly expanding from leaf tips or edges.",
        "Pale yellow-green border around active dark patches.",
        "Fine white velvety growth may appear on the leaf underside during humid foggy mornings.",
      ],
      hi: [
        "पत्ती के सिरों या किनारों से तेजी से फैलने वाले अनियमित काले-भूरे पानी भरे धब्बे।",
        "सक्रिय गहरे धब्बों के चारों ओर हल्की पीली-हरी किनारी दिखती है।",
        "कोहरे और अधिक नमी वाली सुबह में पत्ती की निचली सतह पर सफेद रुई जैसी फफूँद दिख सकती है।",
      ],
    },
    educationalCare: {
      en: [
        "Treat late blight sightings as urgent because it spreads rapidly in cool, foggy weather.",
        "Contact your local Krishi Vigyan Kendra (KVK) immediately for timely, verified management advice.",
        "Avoid irrigating during foggy spells and ensure tubers are well covered with soil.",
      ],
      hi: [
        "पछेती झुलसा के संकेतों को गंभीरता से लें क्योंकि ठंडे व कोहरे वाले मौसम में यह बहुत तेजी से फैलता है।",
        "तुरंत प्रमाणित प्रबंधन सलाह हेतु अपने नजदीकी कृषि विज्ञान केंद्र (KVK) से संपर्क करें।",
        "कोहरे के दिनों में सिंचाई रोक दें और सुनिश्चित करें कि आलू के कंद मिट्टी से अच्छे से ढके हों।",
      ],
    },
    prevention: {
      en: [
        "Plant certified blight-free seed tubers and destroy volunteer potato shoots.",
        "Ensure good field drainage and monitor local weather blight advisories.",
      ],
      hi: [
        "प्रमाणित झुलसा-मुक्त बीज आलू लगाएँ और पुराने अवशेषों से उगे पौधों को हटा दें।",
        "खेत में उचित जल निकासी रखें और स्थानीय मौसम-आधारित झुलसा चेतावनी पर ध्यान दें।",
      ],
    },
    favorableSeason: { en: "Cool Foggy & Humid Winter (10–20°C)", hi: "ठंडा, कोहरे व नमी वाला मौसम (10–20°C)" },
  },

  // TOMATO
  {
    id: "tomato_healthy",
    cropId: "tomato",
    isHealthy: true,
    name: { en: "Healthy Tomato Leaf", hi: "स्वस्थ टमाटर की पत्ती" },
    pathogenType: { en: "No Disease Detected", hi: "कोई रोग नहीं पाया गया" },
    shortCriteria:
      "Vibrant serrated green tomato leaflets with clean leaf blades and no concentric brown rings, water-soaked blight blotches, olive-green velvety mold, or tiny gray-centered spots.",
    embeddingSummary:
      "Healthy tomato leaf Solanum lycopersicum vibrant green serrated leaflets clean blade no blight spots no leaf mold no septoria speckles.",
    symptoms: {
      en: [
        "Even green serrated leaflets with healthy turgor and clean margins.",
        "No spotting, curling, yellowing patches, or fuzzy underside growth.",
      ],
      hi: [
        "एकसमान हरी कटी-फटी किनारे वाली स्वस्थ पत्तियाँ।",
        "कोई धब्बा, पीलापन, मुड़ना या निचली सतह पर फफूँद नहीं।",
      ],
    },
    educationalCare: {
      en: [
        "Stake tomato plants to keep lower foliage off damp soil and improve ventilation.",
        "Water at the root zone using drip or furrow methods rather than splashing leaves.",
      ],
      hi: [
        "निचली पत्तियों को गीली मिट्टी से दूर रखने और हवा के संचार के लिए पौधों को सहारा (स्टेकिंग) दें।",
        "पत्तियों पर पानी छिटकने के बजाय ड्रिप या जड़ क्षेत्र में सिंचाई करें।",
      ],
    },
    prevention: {
      en: [
        "Mulch soil around plants to prevent soil-borne spores from splashing onto leaves.",
      ],
      hi: [
        "मिट्टी से रोग बीजाणुओं को पत्तियों पर उछलने से रोकने के लिए मल्चिंग का उपयोग करें।",
      ],
    },
    favorableSeason: { en: "Moderate Dry Sunny Weather", hi: "मध्यम धूप व संतुलित मौसम" },
  },
  {
    id: "tomato_early_blight",
    cropId: "tomato",
    isHealthy: false,
    name: { en: "Tomato Early Blight", hi: "टमाटर का अगेती झुलसा रोग" },
    pathogenType: { en: "Fungal (Alternaria solani)", hi: "फफूँद जनित (Alternaria solani)" },
    shortCriteria:
      "Dark brown lesions with distinctive concentric target-like rings and surrounding yellowing primarily on lower older tomato leaves.",
    embeddingSummary:
      "Tomato early blight Alternaria solani brown circular concentric target rings bullseye spots yellow halo lower older tomato leaves.",
    symptoms: {
      en: [
        "Dark brown spots with concentric ring patterns resembling a bullseye target.",
        "Yellowing develops around lesions on older lower leaves before leaves drop.",
        "Can slowly progress upward along stems if humidity stays high.",
      ],
      hi: [
        "गहरे भूरे गोल धब्बे जिनमें छल्लेदार (टारगेट जैसे) घेरे दिखाई देते हैं।",
        "पुरानी निचली पत्तियों पर धब्बों के चारों ओर पीलापन आता है और पत्तियाँ गिरने लगती हैं।",
        "अधिक नमी रहने पर यह धीरे-धीरे ऊपर की पत्तियों तक फैल सकता है।",
      ],
    },
    educationalCare: {
      en: [
        "Prune heavily spotted bottom leaves touching the soil with clean tools and dispose of them safely.",
        "Apply clean organic mulch to reduce soil splash during watering or rain.",
        "Confirm with a local horticultural officer or KVK before choosing any treatment.",
      ],
      hi: [
        "मिट्टी को छूने वाली अधिक संक्रमित निचली पत्तियों को साफ औजार से काटकर दूर नष्ट करें।",
        "पानी या बारिश के छींटे रोकने हेतु पौधों के चारों ओर मल्चिंग करें।",
        "किसी भी उपचार का चयन करने से पहले स्थानीय उद्यान अधिकारी या KVK से पुष्टि कराएँ।",
      ],
    },
    prevention: {
      en: [
        "Rotate out of tomato/potato crops for at least 2–3 years and stake plants for airflow.",
      ],
      hi: [
        "टमाटर/आलू परिवार की फसलों में 2–3 वर्ष का फसल चक्र रखें और पौधों को सहारा दें।",
      ],
    },
    favorableSeason: { en: "Warm Humid Weather (24–29°C)", hi: "गर्म व नम मौसम (24–29°C)" },
  },
  {
    id: "tomato_late_blight",
    cropId: "tomato",
    isHealthy: false,
    name: { en: "Tomato Late Blight", hi: "टमाटर का पछेती झुलसा रोग" },
    pathogenType: { en: "Oomycete (Phytophthora infestans)", hi: "ओमाइसीट फफूँद (Phytophthora infestans)" },
    shortCriteria:
      "Large, irregular greasy dark green-brown to purplish-black water-soaked blotches across tomato leaflets and stems with pale borders.",
    embeddingSummary:
      "Tomato late blight Phytophthora infestans large irregular greasy dark brown black water soaked blotches pale edge white fuzz cool wet weather.",
    symptoms: {
      en: [
        "Large irregular dark brown or grayish-green water-soaked patches on leaves and stems.",
        "Rapid tissue collapse turning papery brown in dry air or soft dark rot in wet weather.",
        "Delicate white downy growth visible on leaf undersides under high humidity.",
      ],
      hi: [
        "पत्तियों और तनों पर बड़े अनियमित गहरे भूरे या स्लेटी-हरे पानी भरे धब्बे।",
        "तेजी से पत्तियाँ झुलसकर सूखने या नम मौसम में सड़ने लगती हैं।",
        "अधिक नमी में पत्ती की निचली सतह पर हल्की सफेद फफूँद दिख सकती है।",
      ],
    },
    educationalCare: {
      en: [
        "Inspect nearby plants immediately because late blight spreads swiftly in cool damp air.",
        "Remove badly affected plant parts away from the plot and wash hands/tools afterward.",
        "Reach out to your nearest KVK or horticultural specialist promptly for verified local guidance.",
      ],
      hi: [
        "आसपास के पौधों की तुरंत जाँच करें क्योंकि ठंडी व नम हवा में यह बहुत तेजी से फैलता है।",
        "अधिक प्रभावित हिस्से खेत से बाहर हटाएँ और बाद में हाथ व औजार साफ करें।",
        "तुरंत प्रमाणित क्षेत्रीय सलाह के लिए नजदीकी KVK या उद्यान विशेषज्ञ से संपर्क करें।",
      ],
    },
    prevention: {
      en: [
        "Avoid overhead watering, space plants generously, and avoid planting right beside potatoes.",
      ],
      hi: [
        "ऊपर से छिड़काव न करें, पौधों के बीच पर्याप्त दूरी रखें और आलू के बिल्कुल पास बुवाई से बचें।",
      ],
    },
    favorableSeason: { en: "Cool Wet & Foggy Conditions (12–22°C)", hi: "ठंडा, गीला व कोहरे वाला मौसम (12–22°C)" },
  },
  {
    id: "tomato_leaf_mold",
    cropId: "tomato",
    isHealthy: false,
    name: { en: "Tomato Leaf Mold", hi: "टमाटर का पत्ती फफूँद रोग (लीफ मोल्ड)" },
    pathogenType: { en: "Fungal (Passalora fulva)", hi: "फफूँद जनित (Passalora fulva)" },
    shortCriteria:
      "Pale greenish-yellow blotches on the upper surface of tomato leaves paired with olive-green to grayish-purple velvety mold patches on the underside.",
    embeddingSummary:
      "Tomato leaf mold Passalora fulva pale yellow green upper blotches olive green velvety fuzzy mold underside high humidity greenhouse dense canopy.",
    symptoms: {
      en: [
        "Pale green to bright yellow irregular blotches on the upper leaf surface.",
        "Olive-green to brownish-purple velvety mold directly beneath those spots on the underside.",
        "Common in high-humidity polyhouses or dense, poorly ventilated fields.",
      ],
      hi: [
        "पत्ती की ऊपरी सतह पर हल्के हरे से चमकीले पीले अनियमित धब्बे।",
        "उन्हीं धब्बों के ठीक नीचे पत्ती की निचली सतह पर जैतूनी-हरे या भूरे मखमली फफूँद के निशान।",
        "अधिक नमी वाले पॉलीहाउस या घने, कम हवादार खेतों में अधिक पाया जाता है।",
      ],
    },
    educationalCare: {
      en: [
        "Increase ventilation immediately (especially in protected cultivation / polyhouses) to lower humidity below 85%.",
        "Water early in the morning at root level so moisture evaporates rapidly.",
        "Seek verification from a local agricultural specialist before taking chemical measures.",
      ],
      hi: [
        "नमी कम करने के लिए खेत या पॉलीहाउस में हवा का संचार तुरंत बढ़ाएँ।",
        "सुबह के समय केवल जड़ों में पानी दें ताकि अतिरिक्त नमी जल्दी सूख जाए।",
        "किसी भी रासायनिक उपाय से पहले स्थानीय कृषि विशेषज्ञ से पुष्टि कराएँ।",
      ],
    },
    prevention: {
      en: [
        "Use leaf-mold resistant tomato varieties, proper spacing, and clean pruning habits.",
      ],
      hi: [
        "लीफ मोल्ड प्रतिरोधी किस्में चुनें, उचित दूरी रखें और नियमित सफाई छँटाई करें।",
      ],
    },
    favorableSeason: { en: "High Relative Humidity (>85%)", hi: "अधिक सापेक्ष आर्द्रता (>85%)" },
  },
  {
    id: "tomato_septoria_spot",
    cropId: "tomato",
    isHealthy: false,
    name: { en: "Tomato Septoria Leaf Spot", hi: "टमाटर का सेप्टोरिया पत्ती धब्बा" },
    pathogenType: { en: "Fungal (Septoria lycopersici)", hi: "फफूँद जनित (Septoria lycopersici)" },
    shortCriteria:
      "Numerous tiny circular spots (1–3 mm) with dark brown edges and pale gray or tan centers speckled heavily across lower tomato leaves, without large concentric rings.",
    embeddingSummary:
      "Tomato septoria leaf spot Septoria lycopersici many small circular speckles dark brown margin light gray tan center tiny black specks lower leaves.",
    symptoms: {
      en: [
        "Dozens of small circular spots (1–3 mm) with dark brown borders and pale tan/gray centers.",
        "Tiny dark pepper-like dots may be seen in the center of mature spots.",
        "Starts on lowest leaves after fruit set and causes progressive yellowing and defoliation.",
      ],
      hi: [
        "गहरे भूरे किनारों और हल्के स्लेटी-भूरे केंद्र वाले अनेक छोटे गोल धब्बे (1–3 मिमी)।",
        "परिपक्व धब्बों के बीच सूक्ष्म काले बिंदु दिखाई दे सकते हैं।",
        "फल लगने के बाद निचली पत्तियों से शुरू होकर पत्तियों को पीला कर गिरा देता है।",
      ],
    },
    educationalCare: {
      en: [
        "Remove affected lower leaves gently when foliage is completely dry to avoid spreading spores.",
        "Mulch soil and avoid overhead sprinklers to minimize rain/water splash.",
        "Consult your KVK or local horticulture advisor for verified seasonal management.",
      ],
      hi: [
        "पत्तियाँ पूरी तरह सूखी होने पर ही संक्रमित निचली पत्तियों को सावधानी से हटाएँ।",
        "पानी के छींटों से बचाव के लिए मल्चिंग करें और ऊपर से छिड़काव से बचें।",
        "प्रमाणित मौसमी प्रबंधन हेतु अपने KVK या उद्यान सलाहकार से परामर्श लें।",
      ],
    },
    prevention: {
      en: [
        "Clean all crop debris after harvest, control solanaceous weeds, and rotate crops.",
      ],
      hi: [
        "कटाई के बाद फसल अवशेष पूरी तरह साफ करें, खरपतवार हटाएँ और फसल चक्र अपनाएँ।",
      ],
    },
    favorableSeason: { en: "Warm Wet Rainy Weather (20–25°C)", hi: "गर्म व बारिश वाला मौसम (20–25°C)" },
  },
];

export function getDiseasesForCrop(cropId: CropId): DiseaseClassInfo[] {
  return CROP_DISEASES.filter((d) => d.cropId === cropId);
}

export function getCropById(cropId: string): CropInfo | undefined {
  return SUPPORTED_CROPS.find((c) => c.id === cropId);
}

export interface GuidanceTopic {
  id: string;
  category: "care" | "irrigation" | "tips" | "prevention" | "seasonal";
  title: BilingualText;
  summary: BilingualText;
  points: {
    en: string[];
    hi: string[];
  };
}

export const FARMING_GUIDANCE: GuidanceTopic[] = [
  {
    id: "soil-and-seed-care",
    category: "care",
    title: {
      en: "Soil Health & Certified Seed Selection",
      hi: "मृदा स्वास्थ्य और प्रमाणित बीज चयन",
    },
    summary: {
      en: "Healthy crops begin with tested soil nutrition and regionally adapted certified seeds.",
      hi: "स्वस्थ फसल की शुरुआत मिट्टी की जाँच और क्षेत्रीय प्रमाणित बीजों के चयन से होती है।",
    },
    points: {
      en: [
        "Test soil every 2 years through a Soil Health Card center to balance N-P-K and micronutrients.",
        "Choose certified, disease-tolerant seed varieties recommended by your State Agriculture University or KVK.",
        "Prepare a fine, well-leveled seedbed so roots establish uniformly without water pooling.",
      ],
      hi: [
        "एन-पी-के और सूक्ष्म पोषक तत्वों के संतुलन हेतु हर 2 वर्ष में मृदा स्वास्थ्य कार्ड द्वारा मिट्टी की जाँच कराएँ।",
        "राज्य कृषि विश्वविद्यालय या KVK द्वारा अनुशंसित प्रमाणित एवं रोग-सहनशील किस्में चुनें।",
        "खेत को अच्छी तरह समतल करें ताकि जड़ों का विकास समान हो और पानी न भरे।",
      ],
    },
  },
  {
    id: "canopy-hygiene",
    category: "care",
    title: {
      en: "Spacing, Staking & Field Hygiene",
      hi: "उचित दूरी, सहारा और खेत की स्वच्छता",
    },
    summary: {
      en: "Good sunlight penetration and airflow naturally slow down fungal and bacterial infections.",
      hi: "पर्याप्त धूप और हवा का संचार फफूँद व जीवाणु रोगों की गति को प्राकृतिक रूप से कम करता है।",
    },
    points: {
      en: [
        "Follow recommended row-to-row and plant-to-plant spacing for Wheat, Rice, Maize, Potato, and Tomato.",
        "Stake tomato plants and earth-up potato ridges to keep leaves and tubers shielded from wet soil.",
        "Clean field bunds of host weeds and sanitize pruning tools between plots.",
      ],
      hi: [
        "गेहूँ, धान, मक्का, आलू और टमाटर के लिए अनुशंसित पंक्ति व पौध दूरी का पालन करें।",
        "टमाटर को सहारा दें और आलू की मेड़ों पर मिट्टी चढ़ाएँ ताकि पत्तियाँ व कंद गीली मिट्टी से बचें।",
        "मेड़ों से खरपतवार हटाएँ और एक खेत से दूसरे खेत में औजार साफ करके उपयोग करें।",
      ],
    },
  },
  {
    id: "irrigation-timing",
    category: "irrigation",
    title: {
      en: "Smart Irrigation Timing & Root-Zone Watering",
      hi: "सही सिंचाई समय और जड़ क्षेत्र प्रबंधन",
    },
    summary: {
      en: "Watering at the right growth stage and time of day saves water while preventing leaf wetness.",
      hi: "सही अवस्था और समय पर सिंचाई करने से पानी की बचत होती है और पत्तियों के रोग घटते हैं।",
    },
    points: {
      en: [
        "Irrigate early in the morning so any accidental moisture on leaves dries quickly in sunlight.",
        "Prefer drip or furrow irrigation for Tomato and Potato to keep leaves dry and reduce blight.",
        "Avoid over-irrigation in Maize and Wheat; ensure drainage outlets work during unexpected rain.",
      ],
      hi: [
        "सुबह के समय सिंचाई करें ताकि पत्तियों पर गिरी नमी धूप में जल्दी सूख जाए।",
        "टमाटर और आलू में झुलसा कम करने हेतु ड्रिप या नाली सिंचाई को प्राथमिकता दें।",
        "मक्का और गेहूँ में अधिक पानी भरने से बचें और आकस्मिक बारिश हेतु निकासी व्यवस्था रखें।",
      ],
    },
  },
  {
    id: "water-conservation",
    category: "irrigation",
    title: {
      en: "Mulching & Moisture Conservation",
      hi: "मल्चिंग और नमी संरक्षण",
    },
    summary: {
      en: "Organic mulch retains soil moisture, cools roots, and blocks soil-borne fungal splash.",
      hi: "जैविक मल्च मिट्टी की नमी बचाता है, जड़ों को ठंडा रखता है और मिट्टी से रोग के छींटे रोकता है।",
    },
    points: {
      en: [
        "Use clean dry straw or organic mulch around vegetable rows to conserve 25–35% soil moisture.",
        "In Rice paddies, adopt Alternate Wetting and Drying (AWD) during non-critical phases where recommended.",
        "Check soil moisture 5–8 cm below the surface before scheduling the next irrigation.",
      ],
      hi: [
        "सब्जी की पंक्तियों के चारों ओर साफ सूखे पुआल की मल्चिंग से 25–35% नमी बचाई जा सकती है।",
        "धान में अनुशंसित अवस्थाओं पर वैकल्पिक गीला-सूखा (AWD) तरीका अपनाएँ।",
        "अगली सिंचाई तय करने से पहले मिट्टी में 5–8 सेमी नीचे नमी की जाँच अवश्य करें।",
      ],
    },
  },
  {
    id: "weekly-scouting",
    category: "tips",
    title: {
      en: "Weekly Field Scouting & Photo Documentation",
      hi: "साप्ताहिक खेत निरीक्षण और फोटो रिकॉर्ड",
    },
    summary: {
      en: "Catching early symptoms on 2–3 plants is far easier to manage than a full-field outbreak.",
      hi: "शुरुआती 2–3 पौधों पर लक्षण पहचान लेना पूरे खेत में रोग फैलने से रोकने का सबसे आसान तरीका है।",
    },
    points: {
      en: [
        "Walk the field in a 'W' pattern once a week, checking both upper and lower surfaces of leaves.",
        "Capture sharp, daylight photographs of suspicious leaves against a plain background for AI screening.",
        "Keep a simple notebook of sowing date, rainfall, and first symptom date to share with KVK experts.",
      ],
      hi: [
        "सप्ताह में एक बार खेत में 'W' आकार में चलकर पत्तियों की ऊपरी व निचली दोनों सतहों की जाँच करें।",
        "AI जाँच के लिए दिन की साफ रोशनी में संदिग्ध पत्ती की स्पष्ट फोटो लें।",
        "बुवाई की तारीख, बारिश और पहले लक्षण की तिथि नोट करें ताकि KVK विशेषज्ञ सटीक सलाह दे सकें।",
      ],
    },
  },
  {
    id: "safe-expert-action",
    category: "prevention",
    title: {
      en: "Integrated Disease Prevention (IPM) & Expert Verification",
      hi: "एकीकृत रोग प्रबंधन (IPM) और विशेषज्ञ पुष्टि",
    },
    summary: {
      en: "Prioritize cultural prevention first and always verify chemical decisions with licensed experts.",
      hi: "पहले सांस्कृतिक व निवारक उपाय अपनाएँ और किसी भी रासायनिक निर्णय से पहले विशेषज्ञ से पुष्टि करें।",
    },
    points: {
      en: [
        "Rotate cereal crops (Wheat, Rice, Maize) with pulses or oilseeds to interrupt pathogen life cycles.",
        "Never apply unverified chemical mixes or guesswork pesticide doses based solely on an automated prediction.",
        "Always consult your nearest Krishi Vigyan Kendra (KVK), State Agriculture Officer, or Kisan Call Centre (1800-180-1551).",
      ],
      hi: [
        "रोग चक्र तोड़ने के लिए अनाज फसलों (गेहूँ, धान, मक्का) के साथ दलहन या तिलहन का फसल चक्र अपनाएँ।",
        "केवल स्वचालित AI अनुमान के आधार पर कभी भी बिना जाँची कीटनाशक मात्रा या रसायन न डालें।",
        "हमेशा नजदीकी कृषि विज्ञान केंद्र (KVK), कृषि अधिकारी या किसान कॉल सेंटर (1800-180-1551) से पुष्टि करें।",
      ],
    },
  },
  {
    id: "seasonal-calendar",
    category: "seasonal",
    title: {
      en: "Seasonal Crop Calendar (Rabi · Kharif · Zaid)",
      hi: "मौसमी फसल कैलेंडर (रबी · खरीफ · जायद)",
    },
    summary: {
      en: "Align sowing windows and disease scouting with India's major agricultural seasons.",
      hi: "भारत के प्रमुख कृषि मौसमों के अनुसार बुवाई और रोग निगरानी की योजना बनाएँ।",
    },
    points: {
      en: [
        "Rabi (Oct – Apr): Wheat & Potato peak season — watch for Yellow/Leaf Rust in cool winter and Late Blight during dense fog.",
        "Kharif (Jun – Nov): Rice & Maize peak season — monitor Rice Blast, Bacterial Blight, and Northern Corn Leaf Blight during monsoon humidity.",
        "Zaid / Transitional (Mar – Jun): Short-duration vegetables & Tomato — protect against heat stress, water scarcity, and early blight.",
      ],
      hi: [
        "रबी (अक्टूबर – अप्रैल): गेहूँ और आलू का मुख्य समय — ठंड में पीला/पत्ती रतुआ और घने कोहरे में पछेती झुलसा की निगरानी रखें।",
        "खरीफ (जून – नवंबर): धान और मक्का का मुख्य समय — मानसूनी नमी में धान झोंका रोग, जीवाणु झुलसा व मक्का पत्ती झुलसा पर नजर रखें।",
        "जायद / मध्यवर्ती (मार्च – जून): कम अवधि की सब्जियाँ व टमाटर — गर्मी के तनाव, नमी की कमी और अगेती झुलसा से बचाव करें।",
      ],
    },
  },
];

export interface SampleTestCase {
  id: string;
  cropId: CropId;
  scenario: BilingualText;
  expectedClass: BilingualText;
  validationCheck: BilingualText;
}

export const SAMPLE_TEST_CASES: SampleTestCase[] = [
  {
    id: "TC-01",
    cropId: "wheat",
    scenario: {
      en: "Clear daylight photo of wheat leaf showing parallel bright yellow stripes between veins",
      hi: "दिन की रोशनी में गेहूँ की पत्ती की फोटो जिसमें नसों के बीच चमकीली पीली धारियाँ हों",
    },
    expectedClass: { en: "Wheat Yellow Stripe Rust", hi: "गेहूँ का पीला धारीदार रतुआ" },
    validationCheck: {
      en: "Leaf validity > 85%, calibrated confidence score, bilingual symptoms & KVK warning displayed",
      hi: "पत्ती वैधता > 85%, कैलिब्रेटेड विश्वास स्कोर, द्विभाषी लक्षण व KVK चेतावनी प्रदर्शित",
    },
  },
  {
    id: "TC-02",
    cropId: "rice",
    scenario: {
      en: "Close-up of rice paddy leaf with diamond-shaped gray-centered lesions and brown borders",
      hi: "धान की पत्ती की क्लोज़-अप फोटो जिसमें स्लेटी केंद्र व भूरे किनारों वाले आँख जैसे धब्बे हों",
    },
    expectedClass: { en: "Rice Leaf Blast", hi: "धान का झोंका रोग (पत्ती ब्लास्ट)" },
    validationCheck: {
      en: "Distinguishes Blast from Brown Spot & Bacterial Blight with probability breakdown",
      hi: "संभाव्यता वितरण के साथ झोंका रोग को भूरा धब्बा व जीवाणु झुलसा से अलग पहचानता है",
    },
  },
  {
    id: "TC-03",
    cropId: "maize",
    scenario: {
      en: "Maize leaf photo showing long cigar-shaped tan necrotic patches along veins",
      hi: "मक्का की पत्ती की फोटो जिसमें नसों के समानांतर सिगार जैसे लंबे भूरे धब्बे हों",
    },
    expectedClass: { en: "Northern Corn Leaf Blight", hi: "उत्तरी मक्का पत्ती झुलसा रोग" },
    validationCheck: {
      en: "Returns calibrated severity score and cultural rotation prevention without unverified pesticides",
      hi: "कैलिब्रेटेड गंभीरता स्कोर और बिना अपुष्ट कीटनाशक के सांस्कृतिक बचाव सलाह दिखाता है",
    },
  },
  {
    id: "TC-04",
    cropId: "potato",
    scenario: {
      en: "Potato leaflet displaying concentric bullseye dark brown rings with yellow halo",
      hi: "आलू की पत्ती जिसमें पीले घेरे के साथ छल्लेदार गहरे भूरे धब्बे दिखाई दें",
    },
    expectedClass: { en: "Potato Early Blight", hi: "आलू का अगेती झुलसा रोग" },
    validationCheck: {
      en: "Correctly separates Early Blight from Late Blight water-soaked blotches",
      hi: "अगेती झुलसा को पछेती झुलसा के पानी भरे धब्बों से सटीक अलग करता है",
    },
  },
  {
    id: "TC-05",
    cropId: "tomato",
    scenario: {
      en: "Clean healthy serrated green tomato leaf OR non-leaf object (e.g., tractor / blurry floor)",
      hi: "स्वस्थ हरी टमाटर की पत्ती या गैर-पत्ती वस्तु (जैसे ट्रैक्टर या धुंधली जमीन)",
    },
    expectedClass: {
      en: "Healthy Tomato Leaf (for leaf) / Rejects non-leaf with clear guidance (for non-leaf)",
      hi: "स्वस्थ टमाटर की पत्ती (पत्ती हेतु) / गैर-पत्ती फोटो पर स्पष्ट अस्वीकृति संदेश",
    },
    validationCheck: {
      en: "Never forces a fake disease prediction on invalid, dark, or non-leaf photographs",
      hi: "अस्पष्ट या गैर-पत्ती फोटो पर कभी भी जबरन रोग का अनुमान नहीं दिखाता",
    },
  },
];
