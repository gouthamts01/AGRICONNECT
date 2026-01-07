
export type UserRole = 'FARMER' | 'CONSUMER' | 'GUEST';

export type FarmingType = 'ORGANIC' | 'INORGANIC';

export interface FarmerProfile {
  id: string;
  name: string;
  photo: string;
  location: {
    village: string;
    district: string;
    state: string;
  };
  farmingType: FarmingType;
  cropsGrown: string[];
  experience: number;
  certifications: string[];
  rating: number;
  reviewsCount: number;
}

export interface Product {
  id: string;
  farmerId: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  unit: string;
  quantity: number;
  qualityGrade: 'A' | 'B' | 'C';
  description: string;
  image: string;
  available: boolean;
  discountTag?: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Order {
  id: string;
  customerId: string;
  farmerId: string;
  items: {
    productId: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: 'PENDING' | 'PAID' | 'SHIPPED' | 'DELIVERED';
  paymentId?: string;
  date: string;
  earnedPoints: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  rewardPoints: number;
  walletBalance: number;
  location?: string;
}

export type Language = 'en' | 'hi' | 'ta' | 'te' | 'kn' | 'mr';

// Fix: Added missing translations for te, kn, and mr to satisfy the Record<Language, ...> requirement
export const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    welcome: "Welcome to AgriConnect",
    tagline: "Directly from Farm to Your Table",
    browse: "Browse Products",
    farmerLogin: "Farmer Login",
    consumerLogin: "Consumer Login",
    cart: "Cart",
    rewards: "Rewards",
    dashboard: "Dashboard",
    searchPlaceholder: "Search crops, farmers, or locations...",
    buyNow: "Buy Now",
    chatFarmer: "Chat with Farmer",
    applyOffer: "Apply Offer",
    organic: "Organic",
    inorganic: "Inorganic",
    location: "Location",
    experience: "Experience",
    quality: "Quality Grade"
  },
  hi: {
    welcome: "एग्रीकनेक्ट में आपका स्वागत है",
    tagline: "सीधे खेत से आपकी मेज तक",
    browse: "उत्पाद ब्राउज़ करें",
    farmerLogin: "किसान लॉगिन",
    consumerLogin: "उपभोक्ता लॉगिन",
    cart: "टोकरी",
    rewards: "पुरस्कार",
    dashboard: "डैशबोर्ड",
    searchPlaceholder: "फसलें, किसान या स्थान खोजें...",
    buyNow: "अभी खरीदें",
    chatFarmer: "किसान से बात करें",
    applyOffer: "ऑफर लागू करें",
    organic: "जैविक",
    inorganic: "अजैविक",
    location: "स्थान",
    experience: "अनुभव",
    quality: "गुणवत्ता ग्रेड"
  },
  ta: {
    welcome: "AgriConnect-க்கு வரவேற்கிறோம்",
    tagline: "நேரடியாக பண்ணையில் இருந்து உங்கள் மேசைக்கு",
    browse: "தயாரிப்புகளை உலாவுக",
    farmerLogin: "விவசாயி உள்நுழைவு",
    consumerLogin: "நுகர்வோர் உள்நுழைவு",
    cart: "கூடை",
    rewards: "வெகுமதிகள்",
    dashboard: "டாஷ்போர்டு",
    searchPlaceholder: "பயிர்கள், விவசாயிகள் அல்லது இடங்களைத் தேடுங்கள்...",
    buyNow: "இப்போதே வாங்குங்கள்",
    chatFarmer: "விவசாயியுடன் பேசுங்கள்",
    applyOffer: "சலுகையைப் பயன்படுத்துங்கள்",
    organic: "இயற்கை",
    inorganic: "செயற்கை",
    location: "இடம்",
    experience: "அனுபவம்",
    quality: "தரம்"
  },
  te: {
    welcome: "AgriConnect కి స్వాగతం",
    tagline: "నేరుగా పొలం నుండి మీ టేబుల్ వరకు",
    browse: "ఉత్పత్తులను బ్రౌజ్ చేయండి",
    farmerLogin: "రైతు లాగిన్",
    consumerLogin: "వినియోగదారు లాగిన్",
    cart: "కార్ట్",
    rewards: "బహుమతులు",
    dashboard: "డాష్‌బోర్డ్",
    searchPlaceholder: "పంటలు, రైతులు లేదా స్థానాల కోసం వెతకండి...",
    buyNow: "ఇప్పుడే కొనండి",
    chatFarmer: "రైతుతో మాట్లాడండి",
    applyOffer: "ఆఫర్‌ను వర్తింపజేయండి",
    organic: "సేంద్రియ",
    inorganic: "అసేంద్రియ",
    location: "ప్రాంతం",
    experience: "అనుభవం",
    quality: "నాణ్యత గ్రేడ్"
  },
  kn: {
    welcome: "AgriConnect ಗೆ ಸುಸ್ವಾಗತ",
    tagline: "ನೇರವಾಗಿ ಹೊಲದಿಂದ ನಿಮ್ಮ ಟೇಬಲ್‌ಗೆ",
    browse: "ಉತ್ಪನ್ನಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ",
    farmerLogin: "ರೈತ ಲಾಗಿನ್",
    consumerLogin: "ಗ್ರಾಹಕ ಲಾಗಿನ್",
    cart: "ಕಾರ್ಟ್",
    rewards: "ಪ್ರತಿಫಲಗಳು",
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    searchPlaceholder: "ಬೆಳೆಗಳು, ರೈತರು ಅಥವಾ ಸ್ಥಳಗಳನ್ನು ಹುಡುಕಿ...",
    buyNow: "ಈಗಲೇ ಖರೀದಿಸಿ",
    chatFarmer: "ರೈತರೊಂದಿಗೆ ಮಾತನಾಡಿ",
    applyOffer: "ಕೊಡುಗೆ ಅನ್ವಯಿಸಿ",
    organic: "ಸಾವಯವ",
    inorganic: "ಅಜೈವಿಕ",
    location: "ಸ್ಥಳ",
    experience: "ಅனுಭವ",
    quality: "ಗುಣಮಟ್ಟದ ಗ್ರೇಡ್"
  },
  mr: {
    welcome: "AgriConnect मध्ये आपले स्वागत आहे",
    tagline: "थेट शेतातून तुमच्या टेबलापर्यंत",
    browse: "उत्पादने पहा",
    farmerLogin: "शेतकरी लॉगिन",
    consumerLogin: "ग्राहक लॉगिन",
    cart: "कार्ट",
    rewards: "बक्षीस",
    dashboard: "डॅशबोर्ड",
    searchPlaceholder: "पिके, शेतकरी किंवा ठिकाणे शोधा...",
    buyNow: "आत्ता खरेदी करा",
    chatFarmer: "शेतकऱ्याशी बोला",
    applyOffer: "ऑफर लागू करा",
    organic: "सेंद्रिय",
    inorganic: "असेंद्रिय",
    location: "ठिकाण",
    experience: "अनुभव",
    quality: "गुणवत्ता श्रेणी"
  }
};
