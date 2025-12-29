const baseAdvisory = {
  en: {
    treatment:
      "Consult your local agriculture officer or Krushi Seva Kendra for exact chemical dosage.",
    prevention:
      "Maintain field hygiene, use certified seeds, and follow crop rotation.",
    govt: "https://farmer.gov.in"
  },
  hi: {
    treatment:
      "सटीक दवा और मात्रा के लिए कृषि अधिकारी से संपर्क करें।",
    prevention:
      "खेत की स्वच्छता बनाए रखें और प्रमाणित बीजों का उपयोग करें।",
    govt: "https://farmer.gov.in"
  },
  mr: {
    treatment:
      "योग्य औषध आणि मात्रा जाणून घेण्यासाठी कृषी अधिकाऱ्यांचा सल्ला घ्या.",
    prevention:
      "शेत स्वच्छ ठेवा व प्रमाणित बियाणे वापरा.",
    govt: "https://farmer.gov.in"
  }
};

const diseaseDB = {
  healthy: {
    image: "/diseases/healthy.jpg",
    en: {
      name: "Healthy Leaf",
      description:
        "The plant leaf is healthy with no visible disease symptoms.",
      ...baseAdvisory.en
    },
    hi: {
      name: "स्वस्थ पत्ता",
      description:
        "पत्ता पूरी तरह स्वस्थ है, कोई रोग नहीं पाया गया।",
      ...baseAdvisory.hi
    },
    mr: {
      name: "निरोगी पान",
      description:
        "पिक निरोगी आहे, कोणताही रोग आढळलेला नाही.",
      ...baseAdvisory.mr
    }
  },

  Tomato___Late_blight: {
    image: "/diseases/tomato_late_blight.jpg",
    en: {
      name: "Tomato Late Blight",
      description:
        "A serious fungal disease causing dark lesions on leaves and rapid crop loss.",
      treatment:
        "Remove infected plants immediately. Spray Mancozeb or Chlorothalonil as recommended.",
      prevention:
        "Avoid overhead irrigation and ensure proper air circulation.",
      govt:
        "https://farmer.gov.in/DiseaseAdvisory.aspx"
    },
    hi: {
      name: "टमाटर का झुलसा रोग",
      description:
        "यह रोग पत्तों पर काले धब्बे बनाता है और तेजी से फैलता है।",
      treatment:
        "संक्रमित पौधों को हटाएं और अनुशंसित फफूंदनाशक का छिड़काव करें।",
      prevention:
        "पत्तों पर पानी न डालें और खेत साफ रखें।",
      govt:
        "https://farmer.gov.in"
    },
    mr: {
      name: "टोमॅटो उशीरा करपा",
      description:
        "हा बुरशीजन्य रोग पानांवर काळे डाग निर्माण करतो.",
      treatment:
        "रोगट झाडे काढून टाका आणि योग्य औषध फवारणी करा.",
      prevention:
        "हवेशीर लागवड ठेवा.",
      govt:
        "https://farmer.gov.in"
    }
  },

  unknown: {
    image: "/diseases/unknown.jpg",
    en: {
      name: "Disease Detected",
      description:
        "Disease symptoms detected but exact disease could not be identified.",
      ...baseAdvisory.en
    },
    hi: {
      name: "रोग पाया गया",
      description:
        "रोग के लक्षण पाए गए हैं लेकिन पहचान स्पष्ट नहीं है।",
      ...baseAdvisory.hi
    },
    mr: {
      name: "रोग आढळला",
      description:
        "रोगाची लक्षणे आढळली आहेत पण अचूक माहिती उपलब्ध नाही.",
      ...baseAdvisory.mr
    }
  },

  uncertain: {
    image: "/diseases/uncertain.jpg",
    en: {
      name: "Uncertain Result",
      description:
        "The image quality or confidence is low. Please upload a clearer image.",
      ...baseAdvisory.en
    },
    hi: {
      name: "अनिश्चित परिणाम",
      description:
        "छवि स्पष्ट नहीं है। कृपया साफ तस्वीर अपलोड करें।",
      ...baseAdvisory.hi
    },
    mr: {
      name: "अनिश्चित निकाल",
      description:
        "चित्र स्पष्ट नाही. कृपया स्पष्ट फोटो अपलोड करा.",
      ...baseAdvisory.mr
    }
  }
};

export default diseaseDB;
