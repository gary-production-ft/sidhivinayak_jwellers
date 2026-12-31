export type Locale = "en" | "mr" | "hi";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  mr: "मराठी",
  hi: "हिंदी",
};

/**
 * UI & Form translations.
 * NOTE: Marathi (mr) and Hindi (hi) strings are flagged for native speaker review.
 */
export const TRANSLATIONS: Record<
  Locale,
  {
    nav: {
      collections: string;
      shubhAarambh: string;
      ourStory: string;
      craftsmanship: string;
      showroom: string;
      contact: string;
      bookVisit: string;
    };
    form: {
      title: string;
      subtitle: string;
      storeVisit: string;
      videoCall: string;
      fullName: string;
      mobile: string;
      date: string;
      time: string;
      category: string;
      notes: string;
      submit: string;
      errName: string;
      errMobile: string;
      errDate: string;
      waOpened: string;
      waConfirm: string;
    };
  }
> = {
  en: {
    nav: {
      collections: "Collections",
      shubhAarambh: "Shubh Aarambh",
      ourStory: "Our Story",
      craftsmanship: "Craftsmanship",
      showroom: "Showroom",
      contact: "Contact",
      bookVisit: "Book Visit",
    },
    form: {
      title: "Schedule a Private Appointment",
      subtitle:
        "Choose a Store Visit or Video Call. Submitting opens WhatsApp; your appointment is confirmed only after our showroom team replies.",
      storeVisit: "Store Visit",
      videoCall: "Video Call",
      fullName: "Full Name *",
      mobile: "Indian Mobile Number *",
      date: "Preferred Date *",
      time: "Preferred Time",
      category: "Jewellery Category",
      notes: "Additional Notes (Optional)",
      submit: "Continue to WhatsApp",
      errName: "Please enter your name.",
      errMobile: "Please enter a valid 10-digit Indian mobile number.",
      errDate: "Please select today or a future date.",
      waOpened: "WhatsApp has been opened with your pre-filled request.",
      waConfirm: "Please press Send inside WhatsApp. The store will confirm your slot.",
    },
  },
  // TODO: Native speaker review for Marathi translations
  mr: {
    nav: {
      collections: "कलेक्शन्स",
      shubhAarambh: "शुभ आरंभ",
      ourStory: "आमची ओळख",
      craftsmanship: "कारागिरी",
      showroom: "शोरूम",
      contact: "संपर्क",
      bookVisit: "भेट निश्चित करा",
    },
    form: {
      title: "खाजगी भेटीची वेळ निश्चित करा",
      subtitle:
        "शोरूम भेट किंवा व्हिडिओ कॉल निवडा. सबमिट केल्यावर WhatsApp उघडेल; शोरूमच्या टीमने पुष्टी केल्यानंतरच वेळ निश्चित होईल.",
      storeVisit: "शोरूम भेट",
      videoCall: "व्हिडिओ कॉल",
      fullName: "पूर्ण नाव *",
      mobile: "मोबाईल नंबर *",
      date: "पसंतीची तारीख *",
      time: "पसंतीची वेळ",
      category: "दागिन्यांचा प्रकार",
      notes: "अतिरिक्त माहिती (ऐच्छिक)",
      submit: "WhatsApp वर पुढे जा",
      errName: "कृपया तुमचे नाव टाका.",
      errMobile: "कृपया वैध १०-अंकी भारतीय मोबाईल नंबर टाका.",
      errDate: "कृपया आजची किंवा पुढील तारीख निवडा.",
      waOpened: "तुमच्या माहितीसह WhatsApp उघडले आहे.",
      waConfirm: "कृपया WhatsApp मध्ये Send दाबा. दुकानदार वेळ निश्चित करतील.",
    },
  },
  // TODO: Native speaker review for Hindi translations
  hi: {
    nav: {
      collections: "कलेक्शन",
      shubhAarambh: "शुभ आरंभ",
      ourStory: "हमारी कहानी",
      craftsmanship: "कारीगरी",
      showroom: "शोरूम",
      contact: "संपर्क",
      bookVisit: "अपॉइंटमेंट बुक करें",
    },
    form: {
      title: "निजी अपॉइंटमेंट बुक करें",
      subtitle:
        "स्टोर विज़िट या वीडियो कॉल चुनें। सबमिट करने पर WhatsApp खुलेगा; शोरूम टीम की पुष्टि के बाद ही समय तय होगा।",
      storeVisit: "स्टोर विज़िट",
      videoCall: "वीडियो कॉल",
      fullName: "पूरा नाम *",
      mobile: "भारतीय मोबाइल नंबर *",
      date: "पसंदीदा तारीख *",
      time: "पसंदीदा समय",
      category: "ज्वेलरी श्रेणी",
      notes: "अतिरिक्त जानकारी (वैकल्पिक)",
      submit: "WhatsApp पर आगे बढ़ें",
      errName: "कृपया अपना नाम दर्ज करें।",
      errMobile: "कृपया मान्य 10-अंकीय भारतीय मोबाइल नंबर दर्ज करें।",
      errDate: "कृपया आज या भविष्य की तारीख चुनें।",
      waOpened: "आपकी जानकारी के साथ WhatsApp खुल गया है।",
      waConfirm: "कृपया WhatsApp में Send दबाएँ। स्टोर आपकी बुकिंग की पुष्टि करेगा।",
    },
  },
};
