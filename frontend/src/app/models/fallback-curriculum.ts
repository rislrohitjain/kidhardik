import { DayItem, SubjectDetail } from './learning.models';

export const FALLBACK_SUBJECTS: SubjectDetail[] = [
  {
    "id": "drawing",
    "title": "Drawing & 3D Colors",
    "hindi_title": "चित्रकला और 3D रंग",
    "subtitle": "Tap-to-fill colors, trace letters & spin 3D toys!",
    "icon": "🎨",
    "color": "#FF5E7E",
    "gradient": "linear-gradient(135deg, #FF5E7E 0%, #FF9966 100%)",
    "badge": "3D + Fill",
    "items": [
      {
        "id": "sun",
        "label": "Smiling Sun",
        "hindi": "मुस्कुराता सूरज",
        "emoji": "🌞",
        "color": "#FFD166",
        "speak": "Color the bright smiling sun yellow and orange!"
      },
      {
        "id": "apple-art",
        "label": "Juicy Apple",
        "hindi": "रसीला सेब",
        "emoji": "🍎",
        "color": "#FF4D6D",
        "speak": "Fill the crunchy apple with bright red color!"
      },
      {
        "id": "rocket",
        "label": "Space Rocket",
        "hindi": "रॉकेट",
        "emoji": "🚀",
        "color": "#4EA8DE",
        "speak": "Paint the super rocket ready for space!"
      },
      {
        "id": "butterfly",
        "label": "Happy Butterfly",
        "hindi": "तितली",
        "emoji": "🦋",
        "color": "#9B5DE5",
        "speak": "Make the butterfly wings colorful like a rainbow!"
      },
      {
        "id": "house",
        "label": "Sweet Home",
        "hindi": "प्यारा घर",
        "emoji": "🏠",
        "color": "#06D6A0",
        "speak": "Color the cozy little house and roof!"
      },
      {
        "id": "cat-art",
        "label": "Cute Kitty",
        "hindi": "प्यारी बिल्ली",
        "emoji": "🐱",
        "color": "#F77F00",
        "speak": "Color the smiling kitty cat! Meow!"
      },
      {
        "id": "mango-art",
        "label": "Sweet Mango",
        "hindi": "मीठा आम",
        "emoji": "🥭",
        "color": "#FFB703",
        "speak": "Color the king of fruits, golden mango!"
      },
      {
        "id": "carrot-art",
        "label": "Crunchy Carrot",
        "hindi": "गाजर",
        "emoji": "🥕",
        "color": "#FB5607",
        "speak": "Paint the orange carrot with green leaves!"
      }
    ],
    "item_count": 8
  },
  {
    "id": "english",
    "title": "English ABC",
    "hindi_title": "अंग्रेज़ी वर्णमाला",
    "subtitle": "Phonics, tracing & smiling word cards A to Z",
    "icon": "🔤",
    "color": "#4361EE",
    "gradient": "linear-gradient(135deg, #4361EE 0%, #4CC9F0 100%)",
    "badge": "A - Z",
    "items": [
      {
        "id": "A",
        "label": "A",
        "word": "Apple",
        "hindi": "सेब",
        "emoji": "🍎",
        "phonics": "A says Ah!",
        "color": "#FF4D6D",
        "speak": "A for Apple! A says ah, ah, Apple!"
      },
      {
        "id": "B",
        "label": "B",
        "word": "Ball",
        "hindi": "गेंद",
        "emoji": "⚽",
        "phonics": "B says Buh!",
        "color": "#4361EE",
        "speak": "B for Ball! B says buh, buh, Ball!"
      },
      {
        "id": "C",
        "label": "C",
        "word": "Cat",
        "hindi": "बिल्ली",
        "emoji": "🐱",
        "phonics": "C says Kuh!",
        "color": "#F77F00",
        "speak": "C for Cat! Meow!"
      },
      {
        "id": "D",
        "label": "D",
        "word": "Dog",
        "hindi": "कुत्ता",
        "emoji": "🐶",
        "phonics": "D says Duh!",
        "color": "#8D5524",
        "speak": "D for Dog! Woof woof!"
      },
      {
        "id": "E",
        "label": "E",
        "word": "Elephant",
        "hindi": "हाथी",
        "emoji": "🐘",
        "phonics": "E says Eh!",
        "color": "#6C757D",
        "speak": "E for Elephant! Big friendly trunk!"
      },
      {
        "id": "F",
        "label": "F",
        "word": "Fish",
        "hindi": "मछली",
        "emoji": "🐠",
        "phonics": "F says Fuh!",
        "color": "#00BBF9",
        "speak": "F for Fish! Splash splash in water!"
      },
      {
        "id": "G",
        "label": "G",
        "word": "Grapes",
        "hindi": "अंगूर",
        "emoji": "🍇",
        "phonics": "G says Guh!",
        "color": "#9B5DE5",
        "speak": "G for Grapes! Sweet purple grapes!"
      },
      {
        "id": "H",
        "label": "H",
        "word": "House",
        "hindi": "घर",
        "emoji": "🏠",
        "phonics": "H says Huh!",
        "color": "#06D6A0",
        "speak": "H for House! Home sweet home!"
      },
      {
        "id": "I",
        "label": "I",
        "word": "Ice Cream",
        "hindi": "आइसक्रीम",
        "emoji": "🍦",
        "phonics": "I says Ih!",
        "color": "#FF85A1",
        "speak": "I for Ice Cream! Yummy cold treat!"
      },
      {
        "id": "J",
        "label": "J",
        "word": "Joker",
        "hindi": "जोकर",
        "emoji": "🃏",
        "phonics": "J says Juh!",
        "color": "#FFB703",
        "speak": "J for Juice and Joy!"
      },
      {
        "id": "K",
        "label": "K",
        "word": "Kite",
        "hindi": "पतंग",
        "emoji": "🪁",
        "phonics": "K says Kuh!",
        "color": "#FB5607",
        "speak": "K for Kite! Flying high in the sky!"
      },
      {
        "id": "L",
        "label": "L",
        "word": "Lion",
        "hindi": "शेर",
        "emoji": "🦁",
        "phonics": "L says Luh!",
        "color": "#F59E0B",
        "speak": "L for Lion! Roar like a friendly lion!"
      },
      {
        "id": "M",
        "label": "M",
        "word": "Mango",
        "hindi": "आम",
        "emoji": "🥭",
        "phonics": "M says Muh!",
        "color": "#FFBE0B",
        "speak": "M for Mango! Sweet yellow mango!"
      },
      {
        "id": "N",
        "label": "N",
        "word": "Nest",
        "hindi": "घोंसला",
        "emoji": "🪺",
        "phonics": "N says Nuh!",
        "color": "#A98467",
        "speak": "N for Nest! Little birdies sleep here!"
      },
      {
        "id": "O",
        "label": "O",
        "word": "Orange",
        "hindi": "संतरा",
        "emoji": "🍊",
        "phonics": "O says Oh!",
        "color": "#FB5607",
        "speak": "O for Orange! Juicy and round!"
      },
      {
        "id": "P",
        "label": "P",
        "word": "Parrot",
        "hindi": "तोता",
        "emoji": "🦜",
        "phonics": "P says Puh!",
        "color": "#2EC4B6",
        "speak": "P for Parrot! Green talking bird!"
      },
      {
        "id": "Q",
        "label": "Q",
        "word": "Queen",
        "hindi": "रानी",
        "emoji": "👑",
        "phonics": "Q says Kwuh!",
        "color": "#FFD166",
        "speak": "Q for Queen! Shiny golden crown!"
      },
      {
        "id": "R",
        "label": "R",
        "word": "Rainbow",
        "hindi": "इंद्रधनुष",
        "emoji": "🌈",
        "phonics": "R says Ruh!",
        "color": "#FF5E7E",
        "speak": "R for Rainbow! Seven bright colors!"
      },
      {
        "id": "S",
        "label": "S",
        "word": "Sun",
        "hindi": "सूरज",
        "emoji": "☀️",
        "phonics": "S says Suh!",
        "color": "#FFB703",
        "speak": "S for Sun! Good morning sunshine!"
      },
      {
        "id": "T",
        "label": "T",
        "word": "Tiger",
        "hindi": "बाघ",
        "emoji": "🐯",
        "phonics": "T says Tuh!",
        "color": "#F77F00",
        "speak": "T for Tiger! Orange with black stripes!"
      },
      {
        "id": "U",
        "label": "U",
        "word": "Umbrella",
        "hindi": "छाता",
        "emoji": "☂️",
        "phonics": "U says Uh!",
        "color": "#8338EC",
        "speak": "U for Umbrella! Keeps us dry in rain!"
      },
      {
        "id": "V",
        "label": "V",
        "word": "Van",
        "hindi": "वैन",
        "emoji": "🚐",
        "phonics": "V says Vuh!",
        "color": "#3A86FF",
        "speak": "V for Van! Beep beep on the road!"
      },
      {
        "id": "W",
        "label": "W",
        "word": "Watermelon",
        "hindi": "तरबूज़",
        "emoji": "🍉",
        "phonics": "W says Wuh!",
        "color": "#06D6A0",
        "speak": "W for Watermelon! Green outside, red inside!"
      },
      {
        "id": "X",
        "label": "X",
        "word": "Xylophone",
        "hindi": "ज़ाइलोफ़ोन",
        "emoji": "🎶",
        "phonics": "X says Ks!",
        "color": "#FF006E",
        "speak": "X for Xylophone! Ding dong musical notes!"
      },
      {
        "id": "Y",
        "label": "Y",
        "word": "Yak",
        "hindi": "याक",
        "emoji": "🦬",
        "phonics": "Y says Yuh!",
        "color": "#6D597A",
        "speak": "Y for Yellow Yak!"
      },
      {
        "id": "Z",
        "label": "Z",
        "word": "Zebra",
        "hindi": "ज़ेबरा",
        "emoji": "🦓",
        "phonics": "Z says Zuh!",
        "color": "#2B2D42",
        "speak": "Z for Zebra! Black and white stripes!"
      }
    ],
    "item_count": 26
  },
  {
    "id": "hindi",
    "title": "Hindi (हिन्दी)",
    "hindi_title": "हिन्दी स्वर और व्यंजन",
    "subtitle": "अ से अनार, आ से आम - बोलें और सीखें!",
    "icon": "🪷",
    "color": "#FB5607",
    "gradient": "linear-gradient(135deg, #FB5607 0%, #FFB703 100%)",
    "badge": "अ - ह",
    "items": [
      {
        "id": "अ",
        "label": "अ",
        "word": "अनार (Anaar)",
        "english": "Pomegranate",
        "emoji": "🫐",
        "color": "#E63946",
        "speak": "अ से अनार! लाल दाने वाला मीठा अनार!"
      },
      {
        "id": "आ",
        "label": "आ",
        "word": "आम (Aam)",
        "english": "Mango",
        "emoji": "🥭",
        "color": "#FFB703",
        "speak": "आ से आम! फलों का राजा मीठा आम!"
      },
      {
        "id": "इ",
        "label": "इ",
        "word": "इमली (Imli)",
        "english": "Tamarind",
        "emoji": "🫛",
        "color": "#8D5524",
        "speak": "इ से इमली! खट्टी मीठी इमली!"
      },
      {
        "id": "ई",
        "label": "ई",
        "word": "ईख (Eekh)",
        "english": "Sugarcane",
        "emoji": "🎋",
        "color": "#06D6A0",
        "speak": "ई से ईख! मीठा गन्ना!"
      },
      {
        "id": "उ",
        "label": "उ",
        "word": "उल्लू (Ullu)",
        "english": "Owl",
        "emoji": "🦉",
        "color": "#A98467",
        "speak": "उ से उल्लू! रात में जागने वाला प्यारा उल्लू!"
      },
      {
        "id": "ऊ",
        "label": "ऊ",
        "word": "ऊन (Oon)",
        "english": "Wool",
        "emoji": "🧶",
        "color": "#FF5E7E",
        "speak": "ऊ से ऊन! गरम स्वेटर वाला ऊन!"
      },
      {
        "id": "ए",
        "label": "ए",
        "word": "एड़ी (Edi)",
        "english": "Heel",
        "emoji": "🦶",
        "color": "#F4A261",
        "speak": "ए से एड़ी! पैर की एड़ी!"
      },
      {
        "id": "ऐ",
        "label": "ऐ",
        "word": "ऐनक (Ainak)",
        "english": "Glasses",
        "emoji": "👓",
        "color": "#4361EE",
        "speak": "ऐ से ऐनक! प्यारा चश्मा!"
      },
      {
        "id": "ओ",
        "label": "ओ",
        "word": "ओखली (Okhli)",
        "english": "Mortar",
        "emoji": "🥣",
        "color": "#9B5DE5",
        "speak": "ओ से ओखली!"
      },
      {
        "id": "औ",
        "label": "औ",
        "word": "औरत (Aurat)",
        "english": "Woman",
        "emoji": "👩",
        "color": "#FF006E",
        "speak": "औ से औरत!"
      },
      {
        "id": "क",
        "label": "क",
        "word": "कबूतर (Kabootar)",
        "english": "Pigeon",
        "emoji": "🕊️",
        "color": "#4EA8DE",
        "speak": "क से कबूतर! गुटर गूं करता कबूतर!"
      },
      {
        "id": "ख",
        "label": "ख",
        "word": "खरगोश (Khargosh)",
        "english": "Rabbit",
        "emoji": "🐰",
        "color": "#FF85A1",
        "speak": "ख से खरगोश! फुदकने वाला प्यारा खरगोश!"
      },
      {
        "id": "ग",
        "label": "ग",
        "word": "गमला (Gamla)",
        "english": "Flower Pot",
        "emoji": "🪴",
        "color": "#2EC4B6",
        "speak": "ग से गमला! फूलों से सजा गमला!"
      },
      {
        "id": "घ",
        "label": "घ",
        "word": "घर (Ghar)",
        "english": "Home",
        "emoji": "🏡",
        "color": "#F77F00",
        "speak": "घ से घर! हमारा प्यारा घर!"
      },
      {
        "id": "च",
        "label": "च",
        "word": "चम्मच (Chammach)",
        "english": "Spoon",
        "emoji": "🥄",
        "color": "#6C757D",
        "speak": "च से चम्मच!"
      },
      {
        "id": "त",
        "label": "त",
        "word": "तरबूज़ (Tarbooj)",
        "english": "Watermelon",
        "emoji": "🍉",
        "color": "#06D6A0",
        "speak": "त से तरबूज़! ठंडा मीठा तरबूज़!"
      },
      {
        "id": "म",
        "label": "म",
        "word": "मछली (Machhli)",
        "english": "Fish",
        "emoji": "🐟",
        "color": "#00BBF9",
        "speak": "म से मछली! जल की रानी मछली!"
      },
      {
        "id": "स",
        "label": "स",
        "word": "सेब (Seb)",
        "english": "Apple",
        "emoji": "🍎",
        "color": "#FF4D6D",
        "speak": "स से सेब! रोज़ खाओ लाल सेब!"
      }
    ],
    "item_count": 18
  },
  {
    "id": "maths",
    "title": "Maths & Shapes",
    "hindi_title": "गणित और आकार",
    "subtitle": "Count 1 to 10, shapes & visual sums",
    "icon": "🔢",
    "color": "#8338EC",
    "gradient": "linear-gradient(135deg, #8338EC 0%, #FF006E 100%)",
    "badge": "1 - 10 + 3D",
    "items": [
      {
        "id": "1",
        "label": "1",
        "word": "One",
        "hindi": "एक",
        "emoji": "🌟",
        "count": 1,
        "color": "#FF5E7E",
        "speak": "Number One! Count one shining star!"
      },
      {
        "id": "2",
        "label": "2",
        "word": "Two",
        "hindi": "दो",
        "emoji": "🍎🍎",
        "count": 2,
        "color": "#FF9F1C",
        "speak": "Number Two! One, two red apples!"
      },
      {
        "id": "3",
        "label": "3",
        "word": "Three",
        "hindi": "तीन",
        "emoji": "🎈🎈🎈",
        "count": 3,
        "color": "#2EC4B6",
        "speak": "Number Three! One, two, three balloons!"
      },
      {
        "id": "4",
        "label": "4",
        "word": "Four",
        "hindi": "चार",
        "emoji": "🐥🐥🐥🐥",
        "count": 4,
        "color": "#FFB703",
        "speak": "Number Four! Four cute little chicks!"
      },
      {
        "id": "5",
        "label": "5",
        "word": "Five",
        "hindi": "पाँच",
        "emoji": "🖐️",
        "count": 5,
        "color": "#4361EE",
        "speak": "Number Five! Five fingers on your hand! High five!"
      },
      {
        "id": "6",
        "label": "6",
        "word": "Six",
        "hindi": "छह",
        "emoji": "🍓🍓🍓🍓🍓🍓",
        "count": 6,
        "color": "#E63946",
        "speak": "Number Six! Six sweet strawberries!"
      },
      {
        "id": "7",
        "label": "7",
        "word": "Seven",
        "hindi": "सात",
        "emoji": "🌈",
        "count": 7,
        "color": "#9B5DE5",
        "speak": "Number Seven! Seven colors in a rainbow!"
      },
      {
        "id": "8",
        "label": "8",
        "word": "Eight",
        "hindi": "आठ",
        "emoji": "🐙",
        "count": 8,
        "color": "#FF006E",
        "speak": "Number Eight! Octopus has eight arms!"
      },
      {
        "id": "9",
        "label": "9",
        "word": "Nine",
        "hindi": "नौ",
        "emoji": "🌼",
        "count": 9,
        "color": "#06D6A0",
        "speak": "Number Nine! Nine happy flowers!"
      },
      {
        "id": "10",
        "label": "10",
        "word": "Ten",
        "hindi": "दस",
        "emoji": "🙌",
        "count": 10,
        "color": "#FB5607",
        "speak": "Number Ten! Ten fingers altogether! Yay!"
      },
      {
        "id": "circle",
        "label": "Circle",
        "word": "Round Circle",
        "hindi": "गोला",
        "emoji": "⭕",
        "count": 0,
        "color": "#4CC9F0",
        "speak": "Circle is round like a ball and the sun!"
      },
      {
        "id": "square",
        "label": "Square",
        "word": "4 Equal Sides",
        "hindi": "चौकोर",
        "emoji": "🟦",
        "count": 4,
        "color": "#4361EE",
        "speak": "Square has four equal sides like a toy block!"
      },
      {
        "id": "triangle",
        "label": "Triangle",
        "word": "3 Corners",
        "hindi": "तिकोन",
        "emoji": "🔺",
        "count": 3,
        "color": "#FF5E7E",
        "speak": "Triangle has three sides like a pizza slice!"
      },
      {
        "id": "star",
        "label": "Star",
        "word": "Twinkle Star",
        "hindi": "तारा",
        "emoji": "⭐",
        "count": 5,
        "color": "#FFB703",
        "speak": "Star shines bright in the night sky!"
      }
    ],
    "item_count": 14
  },
  {
    "id": "fruits",
    "title": "Fruits",
    "hindi_title": "फलों के नाम",
    "subtitle": "50 sweet & healthy fruits with motion & sound!",
    "icon": "🍓",
    "color": "#FF4D6D",
    "gradient": "linear-gradient(135deg, #FF4D6D 0%, #FFB703 100%)",
    "badge": "50 Fruits",
    "items": [
      {
        "id": "apple",
        "label": "Apple",
        "emoji": "🍎",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Yum! Look at this fresh fruit, Apple! Crunchy and sweet! (सेब) Have you tasted sweet Apple before?",
        "fact": "Crunchy and sweet! (सेब)"
      },
      {
        "id": "banana",
        "label": "Banana",
        "emoji": "🍌",
        "color": "#FFD166",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Banana! Soft yellow energy fruit! (केला) Do you like eating juicy Banana?",
        "fact": "Soft yellow energy fruit! (केला)"
      },
      {
        "id": "mango",
        "label": "Mango",
        "emoji": "🥭",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Yum! Look at this fresh fruit, Mango! King of fruits! (आम) What colour is this Mango, can you tell me?",
        "fact": "King of fruits! (आम)"
      },
      {
        "id": "orange",
        "label": "Orange",
        "emoji": "🍊",
        "color": "#FB5607",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Orange! Round and juicy! (संतरा) Have you tasted sweet Orange before?",
        "fact": "Round and juicy! (संतरा)"
      },
      {
        "id": "grapes",
        "label": "Grapes",
        "emoji": "🍇",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Grapes! Sweet purple bunches! (अंगूर) Do you like eating juicy Grapes?",
        "fact": "Sweet purple bunches! (अंगूर)"
      },
      {
        "id": "watermelon",
        "label": "Watermelon",
        "emoji": "🍉",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Yum! Look at this fresh fruit, Watermelon! Cool summer fruit! (तरबूज़) What colour is this Watermelon, can you tell me?",
        "fact": "Cool summer fruit! (तरबूज़)"
      },
      {
        "id": "papaya",
        "label": "Papaya",
        "emoji": "🥭",
        "color": "#FF9F1C",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Papaya! Soft orange fruit! (पपीता) Have you tasted sweet Papaya before?",
        "fact": "Soft orange fruit! (पपीता)"
      },
      {
        "id": "pineapple",
        "label": "Pineapple",
        "emoji": "🍍",
        "color": "#F59E0B",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Yum! Look at this fresh fruit, Pineapple! Wears a leafy green crown! Do you like eating juicy Pineapple?",
        "fact": "Wears a leafy green crown!"
      },
      {
        "id": "pomegranate",
        "label": "Pomegranate",
        "emoji": "🫐",
        "color": "#D90429",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Pomegranate! Full of ruby red pearls! (अनार) What colour is this Pomegranate, can you tell me?",
        "fact": "Full of ruby red pearls! (अनार)"
      },
      {
        "id": "guava",
        "label": "Guava",
        "emoji": "🍐",
        "color": "#80ED99",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Guava! Crunchy green fruit! (अमरूद) Have you tasted sweet Guava before?",
        "fact": "Crunchy green fruit! (अमरूद)"
      },
      {
        "id": "strawberry",
        "label": "Strawberry",
        "emoji": "🍓",
        "color": "#FF006E",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Yum! Look at this fresh fruit, Strawberry! Bright red heart berry! Do you like eating juicy Strawberry?",
        "fact": "Bright red heart berry!"
      },
      {
        "id": "blueberry",
        "label": "Blueberry",
        "emoji": "🫐",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Blueberry! Tiny blue super berry! What colour is this Blueberry, can you tell me?",
        "fact": "Tiny blue super berry!"
      },
      {
        "id": "raspberry",
        "label": "Raspberry",
        "emoji": "🍓",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Raspberry! Sweet pink-red berry! Have you tasted sweet Raspberry before?",
        "fact": "Sweet pink-red berry!"
      },
      {
        "id": "blackberry",
        "label": "Blackberry",
        "emoji": "🫐",
        "color": "#3F37C9",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Blackberry! Juicy dark berry! Do you like eating juicy Blackberry?",
        "fact": "Juicy dark berry!"
      },
      {
        "id": "kiwi",
        "label": "Kiwi",
        "emoji": "🥝",
        "color": "#38B000",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Kiwi! Fuzzy outside, green inside! What colour is this Kiwi, can you tell me?",
        "fact": "Fuzzy outside, green inside!"
      },
      {
        "id": "pear",
        "label": "Pear",
        "emoji": "🍐",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Pear! Bell-shaped juicy fruit! Have you tasted sweet Pear before?",
        "fact": "Bell-shaped juicy fruit!"
      },
      {
        "id": "peach",
        "label": "Peach",
        "emoji": "🍑",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Yum! Look at this fresh fruit, Peach! Soft fuzzy pink-orange fruit! Do you like eating juicy Peach?",
        "fact": "Soft fuzzy pink-orange fruit!"
      },
      {
        "id": "plum",
        "label": "Plum",
        "emoji": "🫐",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Plum! Sweet purple stone fruit! What colour is this Plum, can you tell me?",
        "fact": "Sweet purple stone fruit!"
      },
      {
        "id": "cherry",
        "label": "Cherry",
        "emoji": "🍒",
        "color": "#E63946",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Yum! Look at this fresh fruit, Cherry! Twin shiny red cherries! Have you tasted sweet Cherry before?",
        "fact": "Twin shiny red cherries!"
      },
      {
        "id": "apricot",
        "label": "Apricot",
        "emoji": "🍑",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Apricot! Golden sunny fruit! Do you like eating juicy Apricot?",
        "fact": "Golden sunny fruit!"
      },
      {
        "id": "lychee",
        "label": "Lychee",
        "emoji": "🍒",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Lychee! Sweet juicy white fruit inside! What colour is this Lychee, can you tell me?",
        "fact": "Sweet juicy white fruit inside!"
      },
      {
        "id": "jackfruit",
        "label": "Jackfruit",
        "emoji": "🍈",
        "color": "#38B000",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Jackfruit! Big spiky tropical fruit! Have you tasted sweet Jackfruit before?",
        "fact": "Big spiky tropical fruit!"
      },
      {
        "id": "custard-apple",
        "label": "Custard Apple",
        "emoji": "🍏",
        "color": "#52B788",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Custard Apple! Creamy sweet sitaphal! Do you like eating juicy Custard Apple?",
        "fact": "Creamy sweet sitaphal!"
      },
      {
        "id": "sapodilla--chikoo",
        "label": "Sapodilla (Chikoo)",
        "emoji": "🥔",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Sapodilla (Chikoo)! Sweet brown chikoo! What colour is this Sapodilla (Chikoo), can you tell me?",
        "fact": "Sweet brown chikoo!"
      },
      {
        "id": "fig",
        "label": "Fig",
        "emoji": "🫐",
        "color": "#9B5DE5",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Fig! Sweet soft anjeer! Have you tasted sweet Fig before?",
        "fact": "Sweet soft anjeer!"
      },
      {
        "id": "date",
        "label": "Date",
        "emoji": "🌴",
        "color": "#6F4E37",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Date! Sweet energy khajoor! Do you like eating juicy Date?",
        "fact": "Sweet energy khajoor!"
      },
      {
        "id": "coconut",
        "label": "Coconut",
        "emoji": "🥥",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Yum! Look at this fresh fruit, Coconut! Cool coconut water inside! What colour is this Coconut, can you tell me?",
        "fact": "Cool coconut water inside!"
      },
      {
        "id": "lemon",
        "label": "Lemon",
        "emoji": "🍋",
        "color": "#FFEE32",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Lemon! Tangy yellow nimbu! Have you tasted sweet Lemon before?",
        "fact": "Tangy yellow nimbu!"
      },
      {
        "id": "sweet-lime--mosambi",
        "label": "Sweet Lime (Mosambi)",
        "emoji": "🍋",
        "color": "#80ED99",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Yum! Look at this fresh fruit, Sweet Lime (Mosambi)! Refreshing mosambi juice! Do you like eating juicy Sweet Lime (Mosambi)?",
        "fact": "Refreshing mosambi juice!"
      },
      {
        "id": "grapefruit",
        "label": "Grapefruit",
        "emoji": "🍊",
        "color": "#FF6B6B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Grapefruit! Big tangy pink citrus! What colour is this Grapefruit, can you tell me?",
        "fact": "Big tangy pink citrus!"
      },
      {
        "id": "muskmelon",
        "label": "Muskmelon",
        "emoji": "🍈",
        "color": "#FFD166",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Muskmelon! Sweet kharbuja melon! Have you tasted sweet Muskmelon before?",
        "fact": "Sweet kharbuja melon!"
      },
      {
        "id": "dragon-fruit",
        "label": "Dragon Fruit",
        "emoji": "🌺",
        "color": "#FF006E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Yum! Look at this fresh fruit, Dragon Fruit! Bright pink spiky wonder! Do you like eating juicy Dragon Fruit?",
        "fact": "Bright pink spiky wonder!"
      },
      {
        "id": "passion-fruit",
        "label": "Passion Fruit",
        "emoji": "🟣",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Passion Fruit! Fragrant tropical fruit! What colour is this Passion Fruit, can you tell me?",
        "fact": "Fragrant tropical fruit!"
      },
      {
        "id": "starfruit",
        "label": "Starfruit",
        "emoji": "⭐",
        "color": "#FFEE32",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Yum! Look at this fresh fruit, Starfruit! Shaped like a shiny star! Have you tasted sweet Starfruit before?",
        "fact": "Shaped like a shiny star!"
      },
      {
        "id": "avocado",
        "label": "Avocado",
        "emoji": "🥑",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Avocado! Creamy green fruit! Do you like eating juicy Avocado?",
        "fact": "Creamy green fruit!"
      },
      {
        "id": "persimmon",
        "label": "Persimmon",
        "emoji": "🍅",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Persimmon! Sweet orange autumn fruit! What colour is this Persimmon, can you tell me?",
        "fact": "Sweet orange autumn fruit!"
      },
      {
        "id": "cranberries",
        "label": "Cranberries",
        "emoji": "🍒",
        "color": "#D90429",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Cranberries! Tart little red berries! Have you tasted sweet Cranberries before?",
        "fact": "Tart little red berries!"
      },
      {
        "id": "gooseberry--amla",
        "label": "Gooseberry (Amla)",
        "emoji": "🍏",
        "color": "#80ED99",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Gooseberry (Amla)! Vitamin-C rich amla! Do you like eating juicy Gooseberry (Amla)?",
        "fact": "Vitamin-C rich amla!"
      },
      {
        "id": "tamarind",
        "label": "Tamarind",
        "emoji": "🫛",
        "color": "#8D5524",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Tamarind! Tangy imli pods! What colour is this Tamarind, can you tell me?",
        "fact": "Tangy imli pods!"
      },
      {
        "id": "mulberry",
        "label": "Mulberry",
        "emoji": "🍇",
        "color": "#7209B7",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Mulberry! Long sweet shahtoot berries! Have you tasted sweet Mulberry before?",
        "fact": "Long sweet shahtoot berries!"
      },
      {
        "id": "jamun--black-plum",
        "label": "Jamun (Black Plum)",
        "emoji": "🫐",
        "color": "#3F37C9",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Jamun (Black Plum)! Purple summer jamun! Do you like eating juicy Jamun (Black Plum)?",
        "fact": "Purple summer jamun!"
      },
      {
        "id": "wood-apple--bael",
        "label": "Wood Apple (Bael)",
        "emoji": "🥥",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Wood Apple (Bael)! Cool summer bael fruit! What colour is this Wood Apple (Bael), can you tell me?",
        "fact": "Cool summer bael fruit!"
      },
      {
        "id": "rambutan",
        "label": "Rambutan",
        "emoji": "🍓",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Yum! Look at this fresh fruit, Rambutan! Hairy red sweet fruit! Have you tasted sweet Rambutan before?",
        "fact": "Hairy red sweet fruit!"
      },
      {
        "id": "mangosteen",
        "label": "Mangosteen",
        "emoji": "🟣",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Mangosteen! Purple queen of tropical fruits! Do you like eating juicy Mangosteen?",
        "fact": "Purple queen of tropical fruits!"
      },
      {
        "id": "durian",
        "label": "Durian",
        "emoji": "🍈",
        "color": "#80ED99",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Durian! Spiky tropical king fruit! What colour is this Durian, can you tell me?",
        "fact": "Spiky tropical king fruit!"
      },
      {
        "id": "pomelo",
        "label": "Pomelo",
        "emoji": "🍊",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Pomelo! Giant sweet citrus fruit! Have you tasted sweet Pomelo before?",
        "fact": "Giant sweet citrus fruit!"
      },
      {
        "id": "mandarin",
        "label": "Mandarin",
        "emoji": "🍊",
        "color": "#FF9F1C",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Mandarin! Easy-to-peel sweet orange! Do you like eating juicy Mandarin?",
        "fact": "Easy-to-peel sweet orange!"
      },
      {
        "id": "nectarine",
        "label": "Nectarine",
        "emoji": "🍑",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Nectarine! Smooth-skinned sweet peach! What colour is this Nectarine, can you tell me?",
        "fact": "Smooth-skinned sweet peach!"
      },
      {
        "id": "cantaloupe",
        "label": "Cantaloupe",
        "emoji": "🍈",
        "color": "#FF9F1C",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Cantaloupe! Sweet orange melon! Have you tasted sweet Cantaloupe before?",
        "fact": "Sweet orange melon!"
      },
      {
        "id": "olive",
        "label": "Olive",
        "emoji": "🫒",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Yum! Look at this fresh fruit, Olive! Little green or black olive! Do you like eating juicy Olive?",
        "fact": "Little green or black olive!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "vegetables",
    "title": "Vegetables",
    "hindi_title": "सब्ज़ियों के नाम",
    "subtitle": "50 yummy veggies that make us strong!",
    "icon": "🥕",
    "color": "#06D6A0",
    "gradient": "linear-gradient(135deg, #06D6A0 0%, #118AB2 100%)",
    "badge": "50 Veggies",
    "items": [
      {
        "id": "potato",
        "label": "Potato",
        "emoji": "🥔",
        "color": "#DDA15E",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Potato! Everyone's favorite aloo! Have you seen Potato in the kitchen?",
        "fact": "Everyone's favorite aloo!"
      },
      {
        "id": "tomato",
        "label": "Tomato",
        "emoji": "🍅",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Tomato! Red juicy tamatar! Do you eat Tomato to grow strong?",
        "fact": "Red juicy tamatar!"
      },
      {
        "id": "onion",
        "label": "Onion",
        "emoji": "🧅",
        "color": "#B56576",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Onion! Has yummy crunchy layers! Can you tell me what colour Onion is?",
        "fact": "Has yummy crunchy layers!"
      },
      {
        "id": "garlic",
        "label": "Garlic",
        "emoji": "🧄",
        "color": "#CBD5E1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Garlic! Little white flavor cloves! Have you seen Garlic in the kitchen?",
        "fact": "Little white flavor cloves!"
      },
      {
        "id": "ginger",
        "label": "Ginger",
        "emoji": "🫚",
        "color": "#DDA15E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Ginger! Warm spicy adrak root! Do you eat Ginger to grow strong?",
        "fact": "Warm spicy adrak root!"
      },
      {
        "id": "carrot",
        "label": "Carrot",
        "emoji": "🥕",
        "color": "#FB5607",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Look! That is a healthy vegetable, Carrot! Good for bright eyes! Can you tell me what colour Carrot is?",
        "fact": "Good for bright eyes!"
      },
      {
        "id": "radish",
        "label": "Radish",
        "emoji": "🥬",
        "color": "#FFFFFF",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Radish! Crunchy white mooli! Have you seen Radish in the kitchen?",
        "fact": "Crunchy white mooli!"
      },
      {
        "id": "beetroot",
        "label": "Beetroot",
        "emoji": "🫐",
        "color": "#D90429",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Beetroot! Deep red healthy chukandar! Do you eat Beetroot to grow strong?",
        "fact": "Deep red healthy chukandar!"
      },
      {
        "id": "cabbage",
        "label": "Cabbage",
        "emoji": "🥬",
        "color": "#38B000",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Cabbage! Round leafy patta gobhi! Can you tell me what colour Cabbage is?",
        "fact": "Round leafy patta gobhi!"
      },
      {
        "id": "cauliflower",
        "label": "Cauliflower",
        "emoji": "🥦",
        "color": "#CBD5E1",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Cauliflower! White flower phool gobhi! Have you seen Cauliflower in the kitchen?",
        "fact": "White flower phool gobhi!"
      },
      {
        "id": "broccoli",
        "label": "Broccoli",
        "emoji": "🥦",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look! That is a healthy vegetable, Broccoli! Looks like a tiny green tree! Do you eat Broccoli to grow strong?",
        "fact": "Looks like a tiny green tree!"
      },
      {
        "id": "spinach",
        "label": "Spinach",
        "emoji": "🥬",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look! That is a healthy vegetable, Spinach! Makes muscles strong like palak! Can you tell me what colour Spinach is?",
        "fact": "Makes muscles strong like palak!"
      },
      {
        "id": "fenugreek--methi",
        "label": "Fenugreek (Methi)",
        "emoji": "🌿",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Fenugreek (Methi)! Healthy green methi leaves! Have you seen Fenugreek (Methi) in the kitchen?",
        "fact": "Healthy green methi leaves!"
      },
      {
        "id": "coriander",
        "label": "Coriander",
        "emoji": "🌿",
        "color": "#52B788",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look! That is a healthy vegetable, Coriander! Fresh smelling dhaniya! Do you eat Coriander to grow strong?",
        "fact": "Fresh smelling dhaniya!"
      },
      {
        "id": "mint",
        "label": "Mint",
        "emoji": "🌿",
        "color": "#06D6A0",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Look! That is a healthy vegetable, Mint! Cool fresh pudina leaves! Can you tell me what colour Mint is?",
        "fact": "Cool fresh pudina leaves!"
      },
      {
        "id": "peas",
        "label": "Peas",
        "emoji": "🫛",
        "color": "#52B788",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Peas! Little green matar pearls! Have you seen Peas in the kitchen?",
        "fact": "Little green matar pearls!"
      },
      {
        "id": "french-beans",
        "label": "French Beans",
        "emoji": "🫛",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, French Beans! Long crunchy green beans! Do you eat French Beans to grow strong?",
        "fact": "Long crunchy green beans!"
      },
      {
        "id": "ladyfinger--okra",
        "label": "Ladyfinger (Okra)",
        "emoji": "🫛",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Ladyfinger (Okra)! Green bhindi pods! Can you tell me what colour Ladyfinger (Okra) is?",
        "fact": "Green bhindi pods!"
      },
      {
        "id": "brinjal--eggplant",
        "label": "Brinjal (Eggplant)",
        "emoji": "🍆",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Brinjal (Eggplant)! Purple baingan with a green cap! Have you seen Brinjal (Eggplant) in the kitchen?",
        "fact": "Purple baingan with a green cap!"
      },
      {
        "id": "capsicum--bell-pepper",
        "label": "Capsicum (Bell Pepper)",
        "emoji": "🫑",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Capsicum (Bell Pepper)! Crunchy green shimla mirch! Do you eat Capsicum (Bell Pepper) to grow strong?",
        "fact": "Crunchy green shimla mirch!"
      },
      {
        "id": "chilli",
        "label": "Chilli",
        "emoji": "🌶️",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Chilli! Spicy little mirchi! Can you tell me what colour Chilli is?",
        "fact": "Spicy little mirchi!"
      },
      {
        "id": "cucumber",
        "label": "Cucumber",
        "emoji": "🥒",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Look! That is a healthy vegetable, Cucumber! Cool crunchy kheera! Have you seen Cucumber in the kitchen?",
        "fact": "Cool crunchy kheera!"
      },
      {
        "id": "pumpkin",
        "label": "Pumpkin",
        "emoji": "🎃",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Pumpkin! Big round orange kaddu! Do you eat Pumpkin to grow strong?",
        "fact": "Big round orange kaddu!"
      },
      {
        "id": "bottle-gourd--lauki",
        "label": "Bottle Gourd (Lauki)",
        "emoji": "🥒",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Bottle Gourd (Lauki)! Healthy green lauki! Can you tell me what colour Bottle Gourd (Lauki) is?",
        "fact": "Healthy green lauki!"
      },
      {
        "id": "bitter-gourd--karela",
        "label": "Bitter Gourd (Karela)",
        "emoji": "🥒",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Bitter Gourd (Karela)! Bumpy healthy karela! Have you seen Bitter Gourd (Karela) in the kitchen?",
        "fact": "Bumpy healthy karela!"
      },
      {
        "id": "ridge-gourd",
        "label": "Ridge Gourd",
        "emoji": "🥒",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Ridge Gourd! Ridged green turai! Do you eat Ridge Gourd to grow strong?",
        "fact": "Ridged green turai!"
      },
      {
        "id": "snake-gourd",
        "label": "Snake Gourd",
        "emoji": "🥒",
        "color": "#52B788",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Snake Gourd! Long curly chichinda! Can you tell me what colour Snake Gourd is?",
        "fact": "Long curly chichinda!"
      },
      {
        "id": "pointed-gourd--parwal",
        "label": "Pointed Gourd (Parwal)",
        "emoji": "🥒",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Pointed Gourd (Parwal)! Little green parwal! Have you seen Pointed Gourd (Parwal) in the kitchen?",
        "fact": "Little green parwal!"
      },
      {
        "id": "drumstick",
        "label": "Drumstick",
        "emoji": "🫛",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "drum",
        "speak": "Look! That is a healthy vegetable, Drumstick! Long healthy sahjan sticks! Do you eat Drumstick to grow strong?",
        "fact": "Long healthy sahjan sticks!"
      },
      {
        "id": "sweet-potato",
        "label": "Sweet Potato",
        "emoji": "🍠",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Sweet Potato! Sweet roasted shakarkandi! Can you tell me what colour Sweet Potato is?",
        "fact": "Sweet roasted shakarkandi!"
      },
      {
        "id": "yam",
        "label": "Yam",
        "emoji": "🥔",
        "color": "#A98467",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Yam! Earthy jimikand root! Have you seen Yam in the kitchen?",
        "fact": "Earthy jimikand root!"
      },
      {
        "id": "taro-root--arbi",
        "label": "Taro Root (Arbi)",
        "emoji": "🥔",
        "color": "#6F4E37",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Taro Root (Arbi)! Little brown arbi! Do you eat Taro Root (Arbi) to grow strong?",
        "fact": "Little brown arbi!"
      },
      {
        "id": "turnip",
        "label": "Turnip",
        "emoji": "🥬",
        "color": "#C77DFF",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Turnip! Purple and white shalgam! Can you tell me what colour Turnip is?",
        "fact": "Purple and white shalgam!"
      },
      {
        "id": "mushroom",
        "label": "Mushroom",
        "emoji": "🍄",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "boing",
        "speak": "Look! That is a healthy vegetable, Mushroom! Looks like a tiny umbrella! Have you seen Mushroom in the kitchen?",
        "fact": "Looks like a tiny umbrella!"
      },
      {
        "id": "corn",
        "label": "Corn",
        "emoji": "🌽",
        "color": "#FFB703",
        "motion": "jump",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Corn! Golden kernels make popcorn! Do you eat Corn to grow strong?",
        "fact": "Golden kernels make popcorn!"
      },
      {
        "id": "lettuce",
        "label": "Lettuce",
        "emoji": "🥬",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look! That is a healthy vegetable, Lettuce! Crisp green salad leaves! Can you tell me what colour Lettuce is?",
        "fact": "Crisp green salad leaves!"
      },
      {
        "id": "celery",
        "label": "Celery",
        "emoji": "🥬",
        "color": "#52B788",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Celery! Crunchy green stalks! Have you seen Celery in the kitchen?",
        "fact": "Crunchy green stalks!"
      },
      {
        "id": "zucchini",
        "label": "Zucchini",
        "emoji": "🥒",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Zucchini! Soft green summer squash! Do you eat Zucchini to grow strong?",
        "fact": "Soft green summer squash!"
      },
      {
        "id": "asparagus",
        "label": "Asparagus",
        "emoji": "🌿",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Asparagus! Tall green veggie spears! Can you tell me what colour Asparagus is?",
        "fact": "Tall green veggie spears!"
      },
      {
        "id": "artichoke",
        "label": "Artichoke",
        "emoji": "🥬",
        "color": "#52B788",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Artichoke! Layered green flower bud! Have you seen Artichoke in the kitchen?",
        "fact": "Layered green flower bud!"
      },
      {
        "id": "leek",
        "label": "Leek",
        "emoji": "🧅",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Leek! Tall mild onion relative! Do you eat Leek to grow strong?",
        "fact": "Tall mild onion relative!"
      },
      {
        "id": "spring-onion",
        "label": "Spring Onion",
        "emoji": "🧅",
        "color": "#06D6A0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Spring Onion! Green leafy hara pyaaz! Can you tell me what colour Spring Onion is?",
        "fact": "Green leafy hara pyaaz!"
      },
      {
        "id": "brussels-sprouts",
        "label": "Brussels Sprouts",
        "emoji": "🥬",
        "color": "#38B000",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Brussels Sprouts! Cute mini green cabbages! Have you seen Brussels Sprouts in the kitchen?",
        "fact": "Cute mini green cabbages!"
      },
      {
        "id": "kale",
        "label": "Kale",
        "emoji": "🥬",
        "color": "#2A9D8F",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look! That is a healthy vegetable, Kale! Curly superfood greens! Do you eat Kale to grow strong?",
        "fact": "Curly superfood greens!"
      },
      {
        "id": "bok-choy",
        "label": "Bok Choy",
        "emoji": "🥬",
        "color": "#80ED99",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Bok Choy! Crisp Asian cabbage! Can you tell me what colour Bok Choy is?",
        "fact": "Crisp Asian cabbage!"
      },
      {
        "id": "lotus-stem",
        "label": "Lotus Stem",
        "emoji": "🪷",
        "color": "#DDA15E",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Look! That is a healthy vegetable, Lotus Stem! Crunchy kamal kakdi! Have you seen Lotus Stem in the kitchen?",
        "fact": "Crunchy kamal kakdi!"
      },
      {
        "id": "raw-banana",
        "label": "Raw Banana",
        "emoji": "🍌",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Raw Banana! Green cooking kachcha kela! Do you eat Raw Banana to grow strong?",
        "fact": "Green cooking kachcha kela!"
      },
      {
        "id": "cluster-beans--gavar",
        "label": "Cluster Beans (Gavar)",
        "emoji": "🫛",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Cluster Beans (Gavar)! Tiny green gavar phali! Can you tell me what colour Cluster Beans (Gavar) is?",
        "fact": "Tiny green gavar phali!"
      },
      {
        "id": "broad-beans",
        "label": "Broad Beans",
        "emoji": "🫛",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! That is a healthy vegetable, Broad Beans! Flat green sem beans! Have you seen Broad Beans in the kitchen?",
        "fact": "Flat green sem beans!"
      },
      {
        "id": "curry-leaves",
        "label": "Curry Leaves",
        "emoji": "🌿",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look! That is a healthy vegetable, Curry Leaves! Fragrant kadi patta leaves! Do you eat Curry Leaves to grow strong?",
        "fact": "Fragrant kadi patta leaves!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "body",
    "title": "Body Parts",
    "hindi_title": "शरीर के अंग",
    "subtitle": "50 body parts — tap, wiggle & hear!",
    "icon": "🧒",
    "color": "#00BBF9",
    "gradient": "linear-gradient(135deg, #00BBF9 0%, #4361EE 100%)",
    "badge": "50 Parts",
    "items": [
      {
        "id": "head",
        "label": "Head",
        "emoji": "🧒",
        "color": "#4EA8DE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Touch gently near your Head! Nod your head yes yes! Can you point to your Head right now?",
        "fact": "Nod your head yes yes!"
      },
      {
        "id": "hair",
        "label": "Hair",
        "emoji": "💇",
        "color": "#1E1B4B",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Touch gently near your Hair! Comb your neat hair! Can you wiggle or move your Hair with me?",
        "fact": "Comb your neat hair!"
      },
      {
        "id": "forehead",
        "label": "Forehead",
        "emoji": "😊",
        "color": "#FFD6A5",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Forehead! Above your eyebrows! Do you know how helpful your Forehead is?",
        "fact": "Above your eyebrows!"
      },
      {
        "id": "eyebrow",
        "label": "Eyebrow",
        "emoji": "🤨",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Eyebrow! Curved hair above your eye! Can you point to your Eyebrow right now?",
        "fact": "Curved hair above your eye!"
      },
      {
        "id": "eyelash",
        "label": "Eyelash",
        "emoji": "👁️",
        "color": "#9B5DE5",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Eyelash! Protects your eyes from dust! Can you wiggle or move your Eyelash with me?",
        "fact": "Protects your eyes from dust!"
      },
      {
        "id": "eye",
        "label": "Eye",
        "emoji": "👀",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Touch gently near your Eye! Blink your eyes to see! Do you know how helpful your Eye is?",
        "fact": "Blink your eyes to see!"
      },
      {
        "id": "ear",
        "label": "Ear",
        "emoji": "👂",
        "color": "#F77F00",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Touch gently near your Ear! Listen to sweet music! Can you point to your Ear right now?",
        "fact": "Listen to sweet music!"
      },
      {
        "id": "nose",
        "label": "Nose",
        "emoji": "👃",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Nose! Smell yummy flowers! Can you wiggle or move your Nose with me?",
        "fact": "Smell yummy flowers!"
      },
      {
        "id": "cheek",
        "label": "Cheek",
        "emoji": "☺️",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Cheek! Soft rosy smiling cheeks! Do you know how helpful your Cheek is?",
        "fact": "Soft rosy smiling cheeks!"
      },
      {
        "id": "mouth",
        "label": "Mouth",
        "emoji": "👄",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Touch gently near your Mouth! Smile, talk, and eat! Can you point to your Mouth right now?",
        "fact": "Smile, talk, and eat!"
      },
      {
        "id": "lips",
        "label": "Lips",
        "emoji": "💋",
        "color": "#FF3B5C",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Lips! Helps speak and smile! Can you wiggle or move your Lips with me?",
        "fact": "Helps speak and smile!"
      },
      {
        "id": "teeth",
        "label": "Teeth",
        "emoji": "🦷",
        "color": "#FFFFFF",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Touch gently near your Teeth! Brush your shiny teeth! Do you know how helpful your Teeth is?",
        "fact": "Brush your shiny teeth!"
      },
      {
        "id": "tongue",
        "label": "Tongue",
        "emoji": "😛",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Tongue! Tastes sweet and sour food! Can you point to your Tongue right now?",
        "fact": "Tastes sweet and sour food!"
      },
      {
        "id": "chin",
        "label": "Chin",
        "emoji": "🙂",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Touch gently near your Chin! Right below your mouth! Can you wiggle or move your Chin with me?",
        "fact": "Right below your mouth!"
      },
      {
        "id": "jaw",
        "label": "Jaw",
        "emoji": "😬",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Jaw! Helps chew crunchy apples! Do you know how helpful your Jaw is?",
        "fact": "Helps chew crunchy apples!"
      },
      {
        "id": "neck",
        "label": "Neck",
        "emoji": "🦒",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Touch gently near your Neck! Turns your head left and right! Can you point to your Neck right now?",
        "fact": "Turns your head left and right!"
      },
      {
        "id": "throat",
        "label": "Throat",
        "emoji": "🗣️",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Throat! Carries your singing voice! Can you wiggle or move your Throat with me?",
        "fact": "Carries your singing voice!"
      },
      {
        "id": "shoulder",
        "label": "Shoulder",
        "emoji": "🤷",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "boing",
        "speak": "Touch gently near your Shoulder! Shrug your shoulders up and down! Do you know how helpful your Shoulder is?",
        "fact": "Shrug your shoulders up and down!"
      },
      {
        "id": "arm",
        "label": "Arm",
        "emoji": "💪",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "boing",
        "speak": "Touch gently near your Arm! Strong arms for hugs! Can you point to your Arm right now?",
        "fact": "Strong arms for hugs!"
      },
      {
        "id": "elbow",
        "label": "Elbow",
        "emoji": "🦾",
        "color": "#FF9F1C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Elbow! Bends in the middle of your arm! Can you wiggle or move your Elbow with me?",
        "fact": "Bends in the middle of your arm!"
      },
      {
        "id": "forearm",
        "label": "Forearm",
        "emoji": "💪",
        "color": "#2EC4B6",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Forearm! Between elbow and wrist! Do you know how helpful your Forearm is?",
        "fact": "Between elbow and wrist!"
      },
      {
        "id": "wrist",
        "label": "Wrist",
        "emoji": "⌚",
        "color": "#9B5DE5",
        "motion": "spin",
        "sfx": "clock",
        "speak": "Touch gently near your Wrist! Turns your hand around! Can you point to your Wrist right now?",
        "fact": "Turns your hand around!"
      },
      {
        "id": "hand",
        "label": "Hand",
        "emoji": "🙌",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Touch gently near your Hand! Clap your happy hands! Can you wiggle or move your Hand with me?",
        "fact": "Clap your happy hands!"
      },
      {
        "id": "palm",
        "label": "Palm",
        "emoji": "🖐️",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Palm! High five with your palm! Do you know how helpful your Palm is?",
        "fact": "High five with your palm!"
      },
      {
        "id": "finger",
        "label": "Finger",
        "emoji": "☝️",
        "color": "#3A86FF",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Finger! Point and count with fingers! Can you point to your Finger right now?",
        "fact": "Point and count with fingers!"
      },
      {
        "id": "thumb",
        "label": "Thumb",
        "emoji": "👍",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Touch gently near your Thumb! Thumbs up! Great job! Can you wiggle or move your Thumb with me?",
        "fact": "Thumbs up! Great job!"
      },
      {
        "id": "index-finger",
        "label": "Index Finger",
        "emoji": "👆",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Index Finger! Pointer finger! Do you know how helpful your Index Finger is?",
        "fact": "Pointer finger!"
      },
      {
        "id": "middle-finger",
        "label": "Middle Finger",
        "emoji": "🖐️",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Middle Finger! Tallest finger on your hand! Can you point to your Middle Finger right now?",
        "fact": "Tallest finger on your hand!"
      },
      {
        "id": "ring-finger",
        "label": "Ring Finger",
        "emoji": "💍",
        "color": "#EC4899",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Touch gently near your Ring Finger! Next to the little finger! Can you wiggle or move your Ring Finger with me?",
        "fact": "Next to the little finger!"
      },
      {
        "id": "little-finger",
        "label": "Little Finger",
        "emoji": "🤙",
        "color": "#06D6A0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Little Finger! Cute pinky finger! Do you know how helpful your Little Finger is?",
        "fact": "Cute pinky finger!"
      },
      {
        "id": "fingernail",
        "label": "Fingernail",
        "emoji": "💅",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Fingernail! Keep nails clean and trim! Can you point to your Fingernail right now?",
        "fact": "Keep nails clean and trim!"
      },
      {
        "id": "chest",
        "label": "Chest",
        "emoji": "🫁",
        "color": "#4EA8DE",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Chest! Protects heart and lungs! Can you wiggle or move your Chest with me?",
        "fact": "Protects heart and lungs!"
      },
      {
        "id": "back",
        "label": "Back",
        "emoji": "🧍",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Touch gently near your Back! Stand tall and straight! Do you know how helpful your Back is?",
        "fact": "Stand tall and straight!"
      },
      {
        "id": "waist",
        "label": "Waist",
        "emoji": "💃",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "boing",
        "speak": "Touch gently near your Waist! Twist your waist left and right! Can you point to your Waist right now?",
        "fact": "Twist your waist left and right!"
      },
      {
        "id": "stomach",
        "label": "Stomach",
        "emoji": "🍽️",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Stomach! Digests yummy healthy food! Can you wiggle or move your Stomach with me?",
        "fact": "Digests yummy healthy food!"
      },
      {
        "id": "belly-button",
        "label": "Belly Button",
        "emoji": "⭕",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Belly Button! Cute button on your tummy! Do you know how helpful your Belly Button is?",
        "fact": "Cute button on your tummy!"
      },
      {
        "id": "hip",
        "label": "Hip",
        "emoji": "🕺",
        "color": "#FB5607",
        "motion": "swing",
        "sfx": "boing",
        "speak": "Touch gently near your Hip! Helps you dance and jump! Can you point to your Hip right now?",
        "fact": "Helps you dance and jump!"
      },
      {
        "id": "leg",
        "label": "Leg",
        "emoji": "🦵",
        "color": "#4361EE",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Touch gently near your Leg! Run, hop, and jump high! Can you wiggle or move your Leg with me?",
        "fact": "Run, hop, and jump high!"
      },
      {
        "id": "thigh",
        "label": "Thigh",
        "emoji": "🦵",
        "color": "#3A86FF",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Thigh! Strong upper leg! Do you know how helpful your Thigh is?",
        "fact": "Strong upper leg!"
      },
      {
        "id": "knee",
        "label": "Knee",
        "emoji": "🦵",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "boing",
        "speak": "Touch gently near your Knee! Bends when you sit and jump! Can you point to your Knee right now?",
        "fact": "Bends when you sit and jump!"
      },
      {
        "id": "shin",
        "label": "Shin",
        "emoji": "🦵",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Shin! Front part of your lower leg! Can you wiggle or move your Shin with me?",
        "fact": "Front part of your lower leg!"
      },
      {
        "id": "calf",
        "label": "Calf",
        "emoji": "🦵",
        "color": "#2EC4B6",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touch gently near your Calf! Back muscle of your lower leg! Do you know how helpful your Calf is?",
        "fact": "Back muscle of your lower leg!"
      },
      {
        "id": "ankle",
        "label": "Ankle",
        "emoji": "🦶",
        "color": "#9B5DE5",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Touch gently near your Ankle! Connects leg to your foot! Can you point to your Ankle right now?",
        "fact": "Connects leg to your foot!"
      },
      {
        "id": "foot",
        "label": "Foot",
        "emoji": "🦶",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "drum",
        "speak": "Touch gently near your Foot! Tap tap tap your happy feet! Can you wiggle or move your Foot with me?",
        "fact": "Tap tap tap your happy feet!"
      },
      {
        "id": "heel",
        "label": "Heel",
        "emoji": "🦶",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Touch gently near your Heel! Back part of your foot! Do you know how helpful your Heel is?",
        "fact": "Back part of your foot!"
      },
      {
        "id": "sole",
        "label": "Sole",
        "emoji": "👣",
        "color": "#06D6A0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Sole! Bottom of your foot — ticklish! Can you point to your Sole right now?",
        "fact": "Bottom of your foot — ticklish!"
      },
      {
        "id": "toe",
        "label": "Toe",
        "emoji": "🦶",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Touch gently near your Toe! Wiggle all ten little toes! Can you wiggle or move your Toe with me?",
        "fact": "Wiggle all ten little toes!"
      },
      {
        "id": "brain",
        "label": "Brain",
        "emoji": "🧠",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Touch gently near your Brain! Helps you think, learn, and dream! Do you know how helpful your Brain is?",
        "fact": "Helps you think, learn, and dream!"
      },
      {
        "id": "heart",
        "label": "Heart",
        "emoji": "❤️",
        "color": "#FF006E",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Touch gently near your Heart! Lub dub! Pumps love and blood! Can you point to your Heart right now?",
        "fact": "Lub dub! Pumps love and blood!"
      },
      {
        "id": "lungs",
        "label": "Lungs",
        "emoji": "🫁",
        "color": "#00BBF9",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Touch gently near your Lungs! Breathe deep fresh air! Can you wiggle or move your Lungs with me?",
        "fact": "Breathe deep fresh air!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "months",
    "title": "Months & Days",
    "hindi_title": "महीने और दिन",
    "subtitle": "12 Months of the year & 7 happy days!",
    "icon": "📅",
    "color": "#FF9F1C",
    "gradient": "linear-gradient(135deg, #FF9F1C 0%, #FF5E7E 100%)",
    "badge": "12 Months",
    "items": [
      {
        "id": "jan",
        "label": "January",
        "hindi": "जनवरी",
        "emoji": "☃️",
        "season": "Winter",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "wind",
        "speak": "January! First month of the year! Brrr, cozy winter!"
      },
      {
        "id": "feb",
        "label": "February",
        "hindi": "फ़रवरी",
        "emoji": "💝",
        "season": "Spring Start",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "February! Second month of the year!"
      },
      {
        "id": "mar",
        "label": "March",
        "hindi": "मार्च",
        "emoji": "🎨",
        "season": "Spring",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "March! Colorful spring flowers bloom!"
      },
      {
        "id": "apr",
        "label": "April",
        "hindi": "अप्रैल",
        "emoji": "🌸",
        "season": "Spring",
        "color": "#FF85A1",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "April! Sunny mornings and blooming trees!"
      },
      {
        "id": "may",
        "label": "May",
        "hindi": "मई",
        "emoji": "🥭",
        "season": "Summer",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "May! Sweet mangoes and bright sunshine!"
      },
      {
        "id": "jun",
        "label": "June",
        "hindi": "जून",
        "emoji": "☀️",
        "season": "Summer",
        "color": "#FB5607",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "June! Summer holidays and ice cream!"
      },
      {
        "id": "jul",
        "label": "July",
        "hindi": "जुलाई",
        "emoji": "🌧️",
        "season": "Monsoon",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "rain",
        "speak": "July! Pitter patter monsoon rain drops!"
      },
      {
        "id": "aug",
        "label": "August",
        "hindi": "अगस्त",
        "emoji": "🌈",
        "season": "Monsoon",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "rain",
        "speak": "August! Rainbows and paper boats in rain!"
      },
      {
        "id": "sep",
        "label": "September",
        "hindi": "सितंबर",
        "emoji": "🍂",
        "season": "Autumn",
        "color": "#F77F00",
        "motion": "swing",
        "sfx": "wind",
        "speak": "September! Cool breeze and pretty skies!"
      },
      {
        "id": "oct",
        "label": "October",
        "hindi": "अक्टूबर",
        "emoji": "🪔",
        "season": "Festive",
        "color": "#F59E0B",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "October! Sparkling lamps and happy festivals!"
      },
      {
        "id": "nov",
        "label": "November",
        "hindi": "नवंबर",
        "emoji": "🧥",
        "season": "Cool",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "November! Time for cozy sweaters!"
      },
      {
        "id": "dec",
        "label": "December",
        "hindi": "दिसंबर",
        "emoji": "🎄",
        "season": "Winter",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "bell",
        "speak": "December! Last month of the year! Happy winter!"
      }
    ],
    "item_count": 12
  },
  {
    "id": "animals",
    "title": "Animals",
    "hindi_title": "पशु और जानवर",
    "subtitle": "50 animals with motions & realistic sounds!",
    "icon": "🦁",
    "color": "#F59E0B",
    "gradient": "linear-gradient(135deg, #F59E0B 0%, #10B981 100%)",
    "badge": "50 Animals",
    "items": [
      {
        "id": "dog",
        "label": "Dog",
        "emoji": "🐶",
        "color": "#DDA15E",
        "motion": "jump",
        "sfx": "bark",
        "speak": "Meet the Dog! Woof woof! Friendly puppy! Can you copy the sound of a Dog?",
        "fact": "Woof woof! Friendly puppy!"
      },
      {
        "id": "cat",
        "label": "Cat",
        "emoji": "🐱",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "meow",
        "speak": "Meet the Cat! Meow meow! Cute kitty! Have you ever seen a Cat in a zoo or story?",
        "fact": "Meow meow! Cute kitty!"
      },
      {
        "id": "cow",
        "label": "Cow",
        "emoji": "🐄",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "moo",
        "speak": "Meet the Cow! Moo! Gives us healthy milk! Do you think the Cow looks friendly?",
        "fact": "Moo! Gives us healthy milk!"
      },
      {
        "id": "buffalo",
        "label": "Buffalo",
        "emoji": "🐃",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "moo",
        "speak": "Meet the Buffalo! Strong gentle water buffalo! Can you copy the sound of a Buffalo?",
        "fact": "Strong gentle water buffalo!"
      },
      {
        "id": "goat",
        "label": "Goat",
        "emoji": "🐐",
        "color": "#A98467",
        "motion": "jump",
        "sfx": "bleat",
        "speak": "Meet the Goat! Maa! Bouncy mountain goat! Have you ever seen a Goat in a zoo or story?",
        "fact": "Maa! Bouncy mountain goat!"
      },
      {
        "id": "sheep",
        "label": "Sheep",
        "emoji": "🐑",
        "color": "#CBD5E1",
        "motion": "bounce",
        "sfx": "bleat",
        "speak": "Meet the Sheep! Baa baa! Soft fluffy wool! Do you think the Sheep looks friendly?",
        "fact": "Baa baa! Soft fluffy wool!"
      },
      {
        "id": "horse",
        "label": "Horse",
        "emoji": "🐴",
        "color": "#6F4E37",
        "motion": "zoom",
        "sfx": "neigh",
        "speak": "Meet the Horse! Neigh! Fast running horse! Can you copy the sound of a Horse?",
        "fact": "Neigh! Fast running horse!"
      },
      {
        "id": "donkey",
        "label": "Donkey",
        "emoji": "🫏",
        "color": "#6C757D",
        "motion": "wiggle",
        "sfx": "bray",
        "speak": "Meet the Donkey! Hee haw! Hardworking donkey! Have you ever seen a Donkey in a zoo or story?",
        "fact": "Hee haw! Hardworking donkey!"
      },
      {
        "id": "pig",
        "label": "Pig",
        "emoji": "🐷",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "oink",
        "speak": "Meet the Pig! Oink oink! Pink piggy! Do you think the Pig looks friendly?",
        "fact": "Oink oink! Pink piggy!"
      },
      {
        "id": "rabbit",
        "label": "Rabbit",
        "emoji": "🐰",
        "color": "#FF85A1",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Meet the Rabbit! Hop hop! Loves carrots! Can you copy the sound of a Rabbit?",
        "fact": "Hop hop! Loves carrots!"
      },
      {
        "id": "lion",
        "label": "Lion",
        "emoji": "🦁",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "roar",
        "speak": "Meet the Lion! ROAR! King of the jungle! Have you ever seen a Lion in a zoo or story?",
        "fact": "ROAR! King of the jungle!"
      },
      {
        "id": "tiger",
        "label": "Tiger",
        "emoji": "🐯",
        "color": "#FB5607",
        "motion": "zoom",
        "sfx": "roar",
        "speak": "Meet the Tiger! Orange fur with black stripes! Do you think the Tiger looks friendly?",
        "fact": "Orange fur with black stripes!"
      },
      {
        "id": "elephant",
        "label": "Elephant",
        "emoji": "🐘",
        "color": "#6C757D",
        "motion": "swing",
        "sfx": "trumpet",
        "speak": "Meet the Elephant! Pawoo! Long friendly trunk! Can you copy the sound of a Elephant?",
        "fact": "Pawoo! Long friendly trunk!"
      },
      {
        "id": "leopard",
        "label": "Leopard",
        "emoji": "🐆",
        "color": "#FFB703",
        "motion": "zoom",
        "sfx": "roar",
        "speak": "Meet the Leopard! Fast spotted big cat! Have you ever seen a Leopard in a zoo or story?",
        "fact": "Fast spotted big cat!"
      },
      {
        "id": "cheetah",
        "label": "Cheetah",
        "emoji": "🐆",
        "color": "#F59E0B",
        "motion": "zoom",
        "sfx": "roar",
        "speak": "Meet the Cheetah! Fastest runner on land! Do you think the Cheetah looks friendly?",
        "fact": "Fastest runner on land!"
      },
      {
        "id": "bear",
        "label": "Bear",
        "emoji": "🐻",
        "color": "#6F4E37",
        "motion": "bounce",
        "sfx": "roar",
        "speak": "Meet the Bear! Big cuddly teddy bear! Can you copy the sound of a Bear?",
        "fact": "Big cuddly teddy bear!"
      },
      {
        "id": "monkey",
        "label": "Monkey",
        "emoji": "🐒",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "chatter",
        "speak": "Meet the Monkey! Ooh aah! Swings on trees! Have you ever seen a Monkey in a zoo or story?",
        "fact": "Ooh aah! Swings on trees!"
      },
      {
        "id": "gorilla",
        "label": "Gorilla",
        "emoji": "🦍",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Meet the Gorilla! Gentle strong forest giant! Do you think the Gorilla looks friendly?",
        "fact": "Gentle strong forest giant!"
      },
      {
        "id": "chimpanzee",
        "label": "Chimpanzee",
        "emoji": "🐵",
        "color": "#8D5524",
        "motion": "jump",
        "sfx": "chatter",
        "speak": "Meet the Chimpanzee! Smart playful chimp! Can you copy the sound of a Chimpanzee?",
        "fact": "Smart playful chimp!"
      },
      {
        "id": "giraffe",
        "label": "Giraffe",
        "emoji": "🦒",
        "color": "#FFB703",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Meet the Giraffe! Tallest neck in the jungle! Have you ever seen a Giraffe in a zoo or story?",
        "fact": "Tallest neck in the jungle!"
      },
      {
        "id": "zebra",
        "label": "Zebra",
        "emoji": "🦓",
        "color": "#1E1B4B",
        "motion": "zoom",
        "sfx": "neigh",
        "speak": "Meet the Zebra! Black and white stripes! Do you think the Zebra looks friendly?",
        "fact": "Black and white stripes!"
      },
      {
        "id": "hippopotamus",
        "label": "Hippopotamus",
        "emoji": "🦛",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Meet the Hippopotamus! Big splashy river hippo! Can you copy the sound of a Hippopotamus?",
        "fact": "Big splashy river hippo!"
      },
      {
        "id": "rhinoceros",
        "label": "Rhinoceros",
        "emoji": "🦏",
        "color": "#6C757D",
        "motion": "zoom",
        "sfx": "roar",
        "speak": "Meet the Rhinoceros! Has a horn on its nose! Have you ever seen a Rhinoceros in a zoo or story?",
        "fact": "Has a horn on its nose!"
      },
      {
        "id": "deer",
        "label": "Deer",
        "emoji": "🦌",
        "color": "#DDA15E",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Meet the Deer! Graceful fast forest deer! Do you think the Deer looks friendly?",
        "fact": "Graceful fast forest deer!"
      },
      {
        "id": "fox",
        "label": "Fox",
        "emoji": "🦊",
        "color": "#FB5607",
        "motion": "wiggle",
        "sfx": "bark",
        "speak": "Meet the Fox! Clever orange fluffy tail! Can you copy the sound of a Fox?",
        "fact": "Clever orange fluffy tail!"
      },
      {
        "id": "wolf",
        "label": "Wolf",
        "emoji": "🐺",
        "color": "#64748B",
        "motion": "pulse",
        "sfx": "howl",
        "speak": "Meet the Wolf! Awooo! Howls at the moon! Have you ever seen a Wolf in a zoo or story?",
        "fact": "Awooo! Howls at the moon!"
      },
      {
        "id": "hyena",
        "label": "Hyena",
        "emoji": "🐕",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "chatter",
        "speak": "Meet the Hyena! Laughing wild runner! Do you think the Hyena looks friendly?",
        "fact": "Laughing wild runner!"
      },
      {
        "id": "kangaroo",
        "label": "Kangaroo",
        "emoji": "🦘",
        "color": "#DDA15E",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Meet the Kangaroo! Hops with baby in its pouch! Can you copy the sound of a Kangaroo?",
        "fact": "Hops with baby in its pouch!"
      },
      {
        "id": "koala",
        "label": "Koala",
        "emoji": "🐨",
        "color": "#94A3B8",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Meet the Koala! Sleepy eucalyptus tree buddy! Have you ever seen a Koala in a zoo or story?",
        "fact": "Sleepy eucalyptus tree buddy!"
      },
      {
        "id": "panda",
        "label": "Panda",
        "emoji": "🐼",
        "color": "#1E1B4B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Meet the Panda! Cute black and white bamboo eater! Do you think the Panda looks friendly?",
        "fact": "Cute black and white bamboo eater!"
      },
      {
        "id": "squirrel",
        "label": "Squirrel",
        "emoji": "🐿️",
        "color": "#A98467",
        "motion": "jump",
        "sfx": "chirp",
        "speak": "Meet the Squirrel! Tiny bushy tail loves nuts! Can you copy the sound of a Squirrel?",
        "fact": "Tiny bushy tail loves nuts!"
      },
      {
        "id": "mouse",
        "label": "Mouse",
        "emoji": "🐭",
        "color": "#CBD5E1",
        "motion": "wiggle",
        "sfx": "squeak",
        "speak": "Meet the Mouse! Squeak squeak! Tiny mouse! Have you ever seen a Mouse in a zoo or story?",
        "fact": "Squeak squeak! Tiny mouse!"
      },
      {
        "id": "rat",
        "label": "Rat",
        "emoji": "🐀",
        "color": "#6C757D",
        "motion": "zoom",
        "sfx": "squeak",
        "speak": "Meet the Rat! Quick little whisker runner! Do you think the Rat looks friendly?",
        "fact": "Quick little whisker runner!"
      },
      {
        "id": "bat",
        "label": "Bat",
        "emoji": "🦇",
        "color": "#3F37C9",
        "motion": "flap",
        "sfx": "wind",
        "speak": "Meet the Bat! Flies at night with wings! Can you copy the sound of a Bat?",
        "fact": "Flies at night with wings!"
      },
      {
        "id": "camel",
        "label": "Camel",
        "emoji": "🐪",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Meet the Camel! Ship of the desert! Have you ever seen a Camel in a zoo or story?",
        "fact": "Ship of the desert!"
      },
      {
        "id": "crocodile",
        "label": "Crocodile",
        "emoji": "🐊",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Meet the Crocodile! Snappy green river swimmer! Do you think the Crocodile looks friendly?",
        "fact": "Snappy green river swimmer!"
      },
      {
        "id": "alligator",
        "label": "Alligator",
        "emoji": "🐊",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Meet the Alligator! Swims quietly in ponds! Can you copy the sound of a Alligator?",
        "fact": "Swims quietly in ponds!"
      },
      {
        "id": "tortoise",
        "label": "Tortoise",
        "emoji": "🐢",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Meet the Tortoise! Walks slowly with strong shell! Have you ever seen a Tortoise in a zoo or story?",
        "fact": "Walks slowly with strong shell!"
      },
      {
        "id": "turtle",
        "label": "Turtle",
        "emoji": "🐢",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "splash",
        "speak": "Meet the Turtle! Swims happily in the sea! Do you think the Turtle looks friendly?",
        "fact": "Swims happily in the sea!"
      },
      {
        "id": "snake",
        "label": "Snake",
        "emoji": "🐍",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "hiss",
        "speak": "Meet the Snake! Sss! Slithers silently! Can you copy the sound of a Snake?",
        "fact": "Sss! Slithers silently!"
      },
      {
        "id": "frog",
        "label": "Frog",
        "emoji": "🐸",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "frog",
        "speak": "Meet the Frog! Ribbit ribbit! Hops in rain! Have you ever seen a Frog in a zoo or story?",
        "fact": "Ribbit ribbit! Hops in rain!"
      },
      {
        "id": "lizard",
        "label": "Lizard",
        "emoji": "🦎",
        "color": "#80ED99",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Meet the Lizard! Quick little wall climber! Do you think the Lizard looks friendly?",
        "fact": "Quick little wall climber!"
      },
      {
        "id": "chameleon",
        "label": "Chameleon",
        "emoji": "🦎",
        "color": "#9B5DE5",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Meet the Chameleon! Changes colors like magic! Can you copy the sound of a Chameleon?",
        "fact": "Changes colors like magic!"
      },
      {
        "id": "whale",
        "label": "Whale",
        "emoji": "🐳",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "splash",
        "speak": "Meet the Whale! Biggest ocean giant! Have you ever seen a Whale in a zoo or story?",
        "fact": "Biggest ocean giant!"
      },
      {
        "id": "dolphin",
        "label": "Dolphin",
        "emoji": "🐬",
        "color": "#00BBF9",
        "motion": "jump",
        "sfx": "splash",
        "speak": "Meet the Dolphin! Friendly jumping sea friend! Do you think the Dolphin looks friendly?",
        "fact": "Friendly jumping sea friend!"
      },
      {
        "id": "shark",
        "label": "Shark",
        "emoji": "🦈",
        "color": "#4361EE",
        "motion": "zoom",
        "sfx": "splash",
        "speak": "Meet the Shark! Fast swimmer in deep ocean! Can you copy the sound of a Shark?",
        "fact": "Fast swimmer in deep ocean!"
      },
      {
        "id": "octopus",
        "label": "Octopus",
        "emoji": "🐙",
        "color": "#FF006E",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Meet the Octopus! Has eight wiggly arms! Have you ever seen a Octopus in a zoo or story?",
        "fact": "Has eight wiggly arms!"
      },
      {
        "id": "crab",
        "label": "Crab",
        "emoji": "🦀",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Meet the Crab! Walks sideways with pinchers! Do you think the Crab looks friendly?",
        "fact": "Walks sideways with pinchers!"
      },
      {
        "id": "seal",
        "label": "Seal",
        "emoji": "🦭",
        "color": "#4CC9F0",
        "motion": "bounce",
        "sfx": "bark",
        "speak": "Meet the Seal! Claps flippers on the beach! Can you copy the sound of a Seal?",
        "fact": "Claps flippers on the beach!"
      },
      {
        "id": "penguin",
        "label": "Penguin",
        "emoji": "🐧",
        "color": "#1E1B4B",
        "motion": "wiggle",
        "sfx": "chirp",
        "speak": "Meet the Penguin! Waddles in icy snow! Have you ever seen a Penguin in a zoo or story?",
        "fact": "Waddles in icy snow!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "colors",
    "title": "Colours & Shades",
    "hindi_title": "रंगों की दुनिया",
    "subtitle": "50 bright colours & shades with animations!",
    "icon": "🌈",
    "color": "#EC4899",
    "gradient": "linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)",
    "badge": "50 Shades",
    "items": [
      {
        "id": "red",
        "label": "Red",
        "emoji": "🍓",
        "color": "#FF3B5C",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at this lovely Red colour! Bright red like an apple! Can you spot something Red around you right now?",
        "fact": "Bright red like an apple!"
      },
      {
        "id": "blue",
        "label": "Blue",
        "emoji": "🐳",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look at this lovely Blue colour! Cool blue like the ocean! Would you like to paint with Blue?",
        "fact": "Cool blue like the ocean!"
      },
      {
        "id": "yellow",
        "label": "Yellow",
        "emoji": "🌟",
        "color": "#FFD166",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look at this lovely Yellow colour! Sunny yellow like a star! Isn't Yellow such a pretty shade?",
        "fact": "Sunny yellow like a star!"
      },
      {
        "id": "green",
        "label": "Green",
        "emoji": "🐸",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "frog",
        "speak": "Look at this lovely Green colour! Fresh green like leaves! Can you spot something Green around you right now?",
        "fact": "Fresh green like leaves!"
      },
      {
        "id": "orange",
        "label": "Orange",
        "emoji": "🍊",
        "color": "#FB5607",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Look at this lovely Orange colour! Juicy orange like a carrot! Would you like to paint with Orange?",
        "fact": "Juicy orange like a carrot!"
      },
      {
        "id": "purple",
        "label": "Purple",
        "emoji": "🍇",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look at this lovely Purple colour! Royal purple like grapes! Isn't Purple such a pretty shade?",
        "fact": "Royal purple like grapes!"
      },
      {
        "id": "pink",
        "label": "Pink",
        "emoji": "🪷",
        "color": "#FF85A1",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at this lovely Pink colour! Pretty pink like a lotus! Can you spot something Pink around you right now?",
        "fact": "Pretty pink like a lotus!"
      },
      {
        "id": "brown",
        "label": "Brown",
        "emoji": "🧸",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look at this lovely Brown colour! Warm brown like a teddy! Would you like to paint with Brown?",
        "fact": "Warm brown like a teddy!"
      },
      {
        "id": "black",
        "label": "Black",
        "emoji": "🖤",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look at this lovely Black colour! Deep dark night color! Isn't Black such a pretty shade?",
        "fact": "Deep dark night color!"
      },
      {
        "id": "white",
        "label": "White",
        "emoji": "☁️",
        "color": "#FFFFFF",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look at this lovely White colour! Pure white like fluffy clouds! Can you spot something White around you right now?",
        "fact": "Pure white like fluffy clouds!"
      },
      {
        "id": "grey",
        "label": "Grey",
        "emoji": "🐘",
        "color": "#94A3B8",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look at this lovely Grey colour! Soft grey like an elephant! Would you like to paint with Grey?",
        "fact": "Soft grey like an elephant!"
      },
      {
        "id": "gold",
        "label": "Gold",
        "emoji": "🥇",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at this lovely Gold colour! Shiny golden trophy color! Isn't Gold such a pretty shade?",
        "fact": "Shiny golden trophy color!"
      },
      {
        "id": "silver",
        "label": "Silver",
        "emoji": "🥈",
        "color": "#CBD5E1",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at this lovely Silver colour! Sparkling silver moon color! Can you spot something Silver around you right now?",
        "fact": "Sparkling silver moon color!"
      },
      {
        "id": "violet",
        "label": "Violet",
        "emoji": "🪻",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look at this lovely Violet colour! Deep purple flower shade! Would you like to paint with Violet?",
        "fact": "Deep purple flower shade!"
      },
      {
        "id": "indigo",
        "label": "Indigo",
        "emoji": "🌌",
        "color": "#3F37C9",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at this lovely Indigo colour! Night sky rainbow shade! Isn't Indigo such a pretty shade?",
        "fact": "Night sky rainbow shade!"
      },
      {
        "id": "maroon",
        "label": "Maroon",
        "emoji": "🍒",
        "color": "#800F2F",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look at this lovely Maroon colour! Deep rich dark red! Can you spot something Maroon around you right now?",
        "fact": "Deep rich dark red!"
      },
      {
        "id": "crimson",
        "label": "Crimson",
        "emoji": "🌹",
        "color": "#DC2F02",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at this lovely Crimson colour! Bright rose crimson red! Would you like to paint with Crimson?",
        "fact": "Bright rose crimson red!"
      },
      {
        "id": "scarlet",
        "label": "Scarlet",
        "emoji": "🌶️",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look at this lovely Scarlet colour! Fiery bright red-orange! Isn't Scarlet such a pretty shade?",
        "fact": "Fiery bright red-orange!"
      },
      {
        "id": "ruby",
        "label": "Ruby",
        "emoji": "♦️",
        "color": "#D90429",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at this lovely Ruby colour! Sparkling ruby gemstone red! Can you spot something Ruby around you right now?",
        "fact": "Sparkling ruby gemstone red!"
      },
      {
        "id": "coral",
        "label": "Coral",
        "emoji": "🪸",
        "color": "#FF6B6B",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look at this lovely Coral colour! Warm ocean coral pink! Would you like to paint with Coral?",
        "fact": "Warm ocean coral pink!"
      },
      {
        "id": "peach",
        "label": "Peach",
        "emoji": "🍑",
        "color": "#FFADAD",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look at this lovely Peach colour! Soft sweet peach tint! Isn't Peach such a pretty shade?",
        "fact": "Soft sweet peach tint!"
      },
      {
        "id": "salmon",
        "label": "Salmon",
        "emoji": "🐟",
        "color": "#FF758F",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Look at this lovely Salmon colour! Warm rosy pink-orange! Can you spot something Salmon around you right now?",
        "fact": "Warm rosy pink-orange!"
      },
      {
        "id": "magenta",
        "label": "Magenta",
        "emoji": "🌺",
        "color": "#FF006E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at this lovely Magenta colour! Bright vivid pink-purple! Would you like to paint with Magenta?",
        "fact": "Bright vivid pink-purple!"
      },
      {
        "id": "fuchsia",
        "label": "Fuchsia",
        "emoji": "🌸",
        "color": "#E01E5A",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look at this lovely Fuchsia colour! Vibrant flower pink! Isn't Fuchsia such a pretty shade?",
        "fact": "Vibrant flower pink!"
      },
      {
        "id": "rose",
        "label": "Rose",
        "emoji": "🌹",
        "color": "#FB6F92",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at this lovely Rose colour! Soft sweet rose petal pink! Can you spot something Rose around you right now?",
        "fact": "Soft sweet rose petal pink!"
      },
      {
        "id": "lavender",
        "label": "Lavender",
        "emoji": "💐",
        "color": "#C77DFF",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at this lovely Lavender colour! Gentle pastel purple! Would you like to paint with Lavender?",
        "fact": "Gentle pastel purple!"
      },
      {
        "id": "lilac",
        "label": "Lilac",
        "emoji": "🪻",
        "color": "#E0AAFF",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look at this lovely Lilac colour! Light dreamy purple shade! Isn't Lilac such a pretty shade?",
        "fact": "Light dreamy purple shade!"
      },
      {
        "id": "plum",
        "label": "Plum",
        "emoji": "🟣",
        "color": "#5A189A",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look at this lovely Plum colour! Rich juicy plum purple! Can you spot something Plum around you right now?",
        "fact": "Rich juicy plum purple!"
      },
      {
        "id": "navy-blue",
        "label": "Navy Blue",
        "emoji": "⚓",
        "color": "#1D3557",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Look at this lovely Navy Blue colour! Deep sailor uniform blue! Would you like to paint with Navy Blue?",
        "fact": "Deep sailor uniform blue!"
      },
      {
        "id": "sky-blue",
        "label": "Sky Blue",
        "emoji": "🌤️",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look at this lovely Sky Blue colour! Clear daytime sky blue! Isn't Sky Blue such a pretty shade?",
        "fact": "Clear daytime sky blue!"
      },
      {
        "id": "royal-blue",
        "label": "Royal Blue",
        "emoji": "👑",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look at this lovely Royal Blue colour! Bright regal blue! Can you spot something Royal Blue around you right now?",
        "fact": "Bright regal blue!"
      },
      {
        "id": "cyan",
        "label": "Cyan",
        "emoji": "💎",
        "color": "#00F5D4",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at this lovely Cyan colour! Glowing bright blue-green! Would you like to paint with Cyan?",
        "fact": "Glowing bright blue-green!"
      },
      {
        "id": "turquoise",
        "label": "Turquoise",
        "emoji": "🧿",
        "color": "#2EC4B6",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Look at this lovely Turquoise colour! Tropical sea water shade! Isn't Turquoise such a pretty shade?",
        "fact": "Tropical sea water shade!"
      },
      {
        "id": "teal",
        "label": "Teal",
        "emoji": "🦚",
        "color": "#008080",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at this lovely Teal colour! Deep peacock feather blue-green! Can you spot something Teal around you right now?",
        "fact": "Deep peacock feather blue-green!"
      },
      {
        "id": "aqua",
        "label": "Aqua",
        "emoji": "💧",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Look at this lovely Aqua colour! Fresh sparkling water blue! Would you like to paint with Aqua?",
        "fact": "Fresh sparkling water blue!"
      },
      {
        "id": "mint-green",
        "label": "Mint Green",
        "emoji": "🌿",
        "color": "#80ED99",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Look at this lovely Mint Green colour! Cool pastel mint leaf green! Isn't Mint Green such a pretty shade?",
        "fact": "Cool pastel mint leaf green!"
      },
      {
        "id": "lime-green",
        "label": "Lime Green",
        "emoji": "🍋",
        "color": "#9EF01A",
        "motion": "jump",
        "sfx": "pop",
        "speak": "Look at this lovely Lime Green colour! Zesty bright citrus green! Can you spot something Lime Green around you right now?",
        "fact": "Zesty bright citrus green!"
      },
      {
        "id": "olive-green",
        "label": "Olive Green",
        "emoji": "🫒",
        "color": "#709775",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look at this lovely Olive Green colour! Earthy natural olive shade! Would you like to paint with Olive Green?",
        "fact": "Earthy natural olive shade!"
      },
      {
        "id": "emerald",
        "label": "Emerald",
        "emoji": "❇️",
        "color": "#10B981",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at this lovely Emerald colour! Rich green gemstone color! Isn't Emerald such a pretty shade?",
        "fact": "Rich green gemstone color!"
      },
      {
        "id": "forest-green",
        "label": "Forest Green",
        "emoji": "🌲",
        "color": "#2D6A4F",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look at this lovely Forest Green colour! Deep shady tree green! Can you spot something Forest Green around you right now?",
        "fact": "Deep shady tree green!"
      },
      {
        "id": "mustard",
        "label": "Mustard",
        "emoji": "🌼",
        "color": "#E9C46A",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look at this lovely Mustard colour! Warm golden yellow-brown! Would you like to paint with Mustard?",
        "fact": "Warm golden yellow-brown!"
      },
      {
        "id": "lemon-yellow",
        "label": "Lemon Yellow",
        "emoji": "🍋",
        "color": "#FFEE32",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look at this lovely Lemon Yellow colour! Zingy bright yellow! Isn't Lemon Yellow such a pretty shade?",
        "fact": "Zingy bright yellow!"
      },
      {
        "id": "amber",
        "label": "Amber",
        "emoji": "🍯",
        "color": "#F59E0B",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at this lovely Amber colour! Warm golden honey shade! Can you spot something Amber around you right now?",
        "fact": "Warm golden honey shade!"
      },
      {
        "id": "cream",
        "label": "Cream",
        "emoji": "🍦",
        "color": "#FFF3B0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look at this lovely Cream colour! Soft yummy vanilla cream! Would you like to paint with Cream?",
        "fact": "Soft yummy vanilla cream!"
      },
      {
        "id": "beige",
        "label": "Beige",
        "emoji": "🏜️",
        "color": "#E6CCB2",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look at this lovely Beige colour! Warm sandy beach shade! Isn't Beige such a pretty shade?",
        "fact": "Warm sandy beach shade!"
      },
      {
        "id": "ivory",
        "label": "Ivory",
        "emoji": "🐚",
        "color": "#F8F9FA",
        "motion": "float",
        "sfx": "pop",
        "speak": "Look at this lovely Ivory colour! Soft pearl white shade! Can you spot something Ivory around you right now?",
        "fact": "Soft pearl white shade!"
      },
      {
        "id": "tan",
        "label": "Tan",
        "emoji": "🥜",
        "color": "#DDB892",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look at this lovely Tan colour! Light toasted brown! Would you like to paint with Tan?",
        "fact": "Light toasted brown!"
      },
      {
        "id": "chocolate",
        "label": "Chocolate",
        "emoji": "🍫",
        "color": "#6F4E37",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Look at this lovely Chocolate colour! Rich sweet cocoa brown! Isn't Chocolate such a pretty shade?",
        "fact": "Rich sweet cocoa brown!"
      },
      {
        "id": "charcoal",
        "label": "Charcoal",
        "emoji": "🪨",
        "color": "#343A40",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look at this lovely Charcoal colour! Dark smoky stone grey! Can you spot something Charcoal around you right now?",
        "fact": "Dark smoky stone grey!"
      },
      {
        "id": "bronze",
        "label": "Bronze",
        "emoji": "🥉",
        "color": "#CD7F32",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Look at this lovely Bronze colour! Shiny warm medal brown! Would you like to paint with Bronze?",
        "fact": "Shiny warm medal brown!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "school",
    "title": "School",
    "hindi_title": "स्कूल की चीज़ें",
    "subtitle": "50 classroom & study items with motion & sound!",
    "icon": "🎒",
    "color": "#3A86FF",
    "gradient": "linear-gradient(135deg, #3A86FF 0%, #06D6A0 100%)",
    "badge": "50 Items",
    "items": [
      {
        "id": "pencil",
        "label": "Pencil",
        "emoji": "✏️",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! This is Pencil. Write and draw neat lines! Do you use Pencil in your school?",
        "fact": "Write and draw neat lines!"
      },
      {
        "id": "pen",
        "label": "Pen",
        "emoji": "🖊️",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! This is Pen. Smooth ink pen for writing! Can you find a Pen in your bag or room?",
        "fact": "Smooth ink pen for writing!"
      },
      {
        "id": "eraser",
        "label": "Eraser",
        "emoji": "🧽",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! This is Eraser. Rubs away pencil mistakes! Would you like to draw a Eraser today?",
        "fact": "Rubs away pencil mistakes!"
      },
      {
        "id": "sharpener",
        "label": "Sharpener",
        "emoji": "🪚",
        "color": "#FB5607",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Look! This is Sharpener. Makes your pencil sharp! Do you use Sharpener in your school?",
        "fact": "Makes your pencil sharp!"
      },
      {
        "id": "ruler",
        "label": "Ruler",
        "emoji": "📏",
        "color": "#FFD166",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! This is Ruler. Measures straight lines! Can you find a Ruler in your bag or room?",
        "fact": "Measures straight lines!"
      },
      {
        "id": "notebook",
        "label": "Notebook",
        "emoji": "📓",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! This is Notebook. Pages for writing and notes! Would you like to draw a Notebook today?",
        "fact": "Pages for writing and notes!"
      },
      {
        "id": "textbook",
        "label": "Textbook",
        "emoji": "📘",
        "color": "#3A86FF",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! This is Textbook. Full of stories and lessons! Do you use Textbook in your school?",
        "fact": "Full of stories and lessons!"
      },
      {
        "id": "school-bag",
        "label": "School Bag",
        "emoji": "🎒",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! This is School Bag. Carry your books to school! Can you find a School Bag in your bag or room?",
        "fact": "Carry your books to school!"
      },
      {
        "id": "lunch-box",
        "label": "Lunch Box",
        "emoji": "🍱",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look! This is Lunch Box. Keeps yummy tiffin fresh! Would you like to draw a Lunch Box today?",
        "fact": "Keeps yummy tiffin fresh!"
      },
      {
        "id": "water-bottle",
        "label": "Water Bottle",
        "emoji": "🧴",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Look! This is Water Bottle. Drink water to stay fresh! Do you use Water Bottle in your school?",
        "fact": "Drink water to stay fresh!"
      },
      {
        "id": "blackboard",
        "label": "Blackboard",
        "emoji": "⬛",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look! This is Blackboard. Teacher writes with chalk here! Can you find a Blackboard in your bag or room?",
        "fact": "Teacher writes with chalk here!"
      },
      {
        "id": "chalk",
        "label": "Chalk",
        "emoji": "🖍️",
        "color": "#CBD5E1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! This is Chalk. White and colorful chalk sticks! Would you like to draw a Chalk today?",
        "fact": "White and colorful chalk sticks!"
      },
      {
        "id": "whiteboard",
        "label": "Whiteboard",
        "emoji": "⬜",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look! This is Whiteboard. Smooth board for markers! Do you use Whiteboard in your school?",
        "fact": "Smooth board for markers!"
      },
      {
        "id": "marker",
        "label": "Marker",
        "emoji": "🖍️",
        "color": "#FF006E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! This is Marker. Bright colorful drawing marker! Can you find a Marker in your bag or room?",
        "fact": "Bright colorful drawing marker!"
      },
      {
        "id": "duster",
        "label": "Duster",
        "emoji": "🧹",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Look! This is Duster. Wipes the board clean! Would you like to draw a Duster today?",
        "fact": "Wipes the board clean!"
      },
      {
        "id": "desk",
        "label": "Desk",
        "emoji": "🪑",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look! This is Desk. Your neat study table! Do you use Desk in your school?",
        "fact": "Your neat study table!"
      },
      {
        "id": "chair",
        "label": "Chair",
        "emoji": "🪑",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! This is Chair. Sit comfortably in class! Can you find a Chair in your bag or room?",
        "fact": "Sit comfortably in class!"
      },
      {
        "id": "teacher",
        "label": "Teacher",
        "emoji": "👩‍🏫",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look! This is Teacher. Helps us learn new things! Would you like to draw a Teacher today?",
        "fact": "Helps us learn new things!"
      },
      {
        "id": "student",
        "label": "Student",
        "emoji": "🧑‍🎓",
        "color": "#3A86FF",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Look! This is Student. Happy curious learner! Do you use Student in your school?",
        "fact": "Happy curious learner!"
      },
      {
        "id": "classroom",
        "label": "Classroom",
        "emoji": "🏫",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Look! This is Classroom. Where friends learn together! Can you find a Classroom in your bag or room?",
        "fact": "Where friends learn together!"
      },
      {
        "id": "library",
        "label": "Library",
        "emoji": "📚",
        "color": "#7209B7",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look! This is Library. Quiet room full of books! Would you like to draw a Library today?",
        "fact": "Quiet room full of books!"
      },
      {
        "id": "playground",
        "label": "Playground",
        "emoji": "🛝",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Look! This is Playground. Swings, slides, and playtime! Do you use Playground in your school?",
        "fact": "Swings, slides, and playtime!"
      },
      {
        "id": "school-bus",
        "label": "School Bus",
        "emoji": "🚌",
        "color": "#FFB703",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! This is School Bus. Beep beep! Ride to school! Can you find a School Bus in your bag or room?",
        "fact": "Beep beep! Ride to school!"
      },
      {
        "id": "bell",
        "label": "Bell",
        "emoji": "🔔",
        "color": "#FFD166",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Look! This is Bell. Ding dong! School bell rings! Would you like to draw a Bell today?",
        "fact": "Ding dong! School bell rings!"
      },
      {
        "id": "globe",
        "label": "Globe",
        "emoji": "🌍",
        "color": "#00BBF9",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Look! This is Globe. Round model of our Earth! Do you use Globe in your school?",
        "fact": "Round model of our Earth!"
      },
      {
        "id": "map",
        "label": "Map",
        "emoji": "🗺️",
        "color": "#2EC4B6",
        "motion": "float",
        "sfx": "pop",
        "speak": "Look! This is Map. Shows countries and oceans! Can you find a Map in your bag or room?",
        "fact": "Shows countries and oceans!"
      },
      {
        "id": "scissors",
        "label": "Scissors",
        "emoji": "✂️",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! This is Scissors. Snip snip craft paper! Would you like to draw a Scissors today?",
        "fact": "Snip snip craft paper!"
      },
      {
        "id": "glue-stick",
        "label": "Glue Stick",
        "emoji": "🧴",
        "color": "#4CC9F0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! This is Glue Stick. Sticks craft pictures together! Do you use Glue Stick in your school?",
        "fact": "Sticks craft pictures together!"
      },
      {
        "id": "crayons",
        "label": "Crayons",
        "emoji": "🖍️",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Look! This is Crayons. Colorful wax crayons! Can you find a Crayons in your bag or room?",
        "fact": "Colorful wax crayons!"
      },
      {
        "id": "paintbrush",
        "label": "Paintbrush",
        "emoji": "🖌️",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Look! This is Paintbrush. Dips in paint for art! Would you like to draw a Paintbrush today?",
        "fact": "Dips in paint for art!"
      },
      {
        "id": "watercolours",
        "label": "Watercolours",
        "emoji": "🎨",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "splash",
        "speak": "Look! This is Watercolours. Mix colors with water! Do you use Watercolours in your school?",
        "fact": "Mix colors with water!"
      },
      {
        "id": "stapler",
        "label": "Stapler",
        "emoji": "📎",
        "color": "#6C757D",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! This is Stapler. Clips pages neatly together! Can you find a Stapler in your bag or room?",
        "fact": "Clips pages neatly together!"
      },
      {
        "id": "paper-clip",
        "label": "Paper Clip",
        "emoji": "📎",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! This is Paper Clip. Holds loose sheets together! Would you like to draw a Paper Clip today?",
        "fact": "Holds loose sheets together!"
      },
      {
        "id": "folder",
        "label": "Folder",
        "emoji": "📁",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! This is Folder. Keeps worksheets organized! Do you use Folder in your school?",
        "fact": "Keeps worksheets organized!"
      },
      {
        "id": "calculator",
        "label": "Calculator",
        "emoji": "🧮",
        "color": "#2A9D8F",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look! This is Calculator. Helps count big numbers! Can you find a Calculator in your bag or room?",
        "fact": "Helps count big numbers!"
      },
      {
        "id": "computer",
        "label": "Computer",
        "emoji": "💻",
        "color": "#3A86FF",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look! This is Computer. Smart screen for learning! Would you like to draw a Computer today?",
        "fact": "Smart screen for learning!"
      },
      {
        "id": "projector",
        "label": "Projector",
        "emoji": "📽️",
        "color": "#7209B7",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look! This is Projector. Shows big pictures on screen! Do you use Projector in your school?",
        "fact": "Shows big pictures on screen!"
      },
      {
        "id": "microscope",
        "label": "Microscope",
        "emoji": "🔬",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look! This is Microscope. Sees tiny invisible things! Can you find a Microscope in your bag or room?",
        "fact": "Sees tiny invisible things!"
      },
      {
        "id": "test-tube",
        "label": "Test Tube",
        "emoji": "🧪",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Look! This is Test Tube. Glass tube for science fun! Would you like to draw a Test Tube today?",
        "fact": "Glass tube for science fun!"
      },
      {
        "id": "magnet",
        "label": "Magnet",
        "emoji": "🧲",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Look! This is Magnet. Pulls metal things like magic! Do you use Magnet in your school?",
        "fact": "Pulls metal things like magic!"
      },
      {
        "id": "compass",
        "label": "Compass",
        "emoji": "🧭",
        "color": "#FB5607",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Look! This is Compass. Points North, South, East, West! Can you find a Compass in your bag or room?",
        "fact": "Points North, South, East, West!"
      },
      {
        "id": "protractor",
        "label": "Protractor",
        "emoji": "📐",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! This is Protractor. Measures angles in geometry! Would you like to draw a Protractor today?",
        "fact": "Measures angles in geometry!"
      },
      {
        "id": "uniform",
        "label": "Uniform",
        "emoji": "👕",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! This is Uniform. Neat school outfit! Do you use Uniform in your school?",
        "fact": "Neat school outfit!"
      },
      {
        "id": "tie",
        "label": "Tie",
        "emoji": "👔",
        "color": "#FF3B5C",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! This is Tie. Smart school necktie! Can you find a Tie in your bag or room?",
        "fact": "Smart school necktie!"
      },
      {
        "id": "id-card",
        "label": "ID Card",
        "emoji": "🪪",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look! This is ID Card. Shows your name and class! Would you like to draw a ID Card today?",
        "fact": "Shows your name and class!"
      },
      {
        "id": "report-card",
        "label": "Report Card",
        "emoji": "📄",
        "color": "#FFD166",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look! This is Report Card. Shows your shiny stars! Do you use Report Card in your school?",
        "fact": "Shows your shiny stars!"
      },
      {
        "id": "trophy",
        "label": "Trophy",
        "emoji": "🏆",
        "color": "#FFB703",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Look! This is Trophy. Winner prize cup! Can you find a Trophy in your bag or room?",
        "fact": "Winner prize cup!"
      },
      {
        "id": "medal",
        "label": "Medal",
        "emoji": "🥇",
        "color": "#F59E0B",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Look! This is Medal. Gold medal for great effort! Would you like to draw a Medal today?",
        "fact": "Gold medal for great effort!"
      },
      {
        "id": "dustbin",
        "label": "Dustbin",
        "emoji": "🗑️",
        "color": "#2EC4B6",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look! This is Dustbin. Keeps our classroom clean! Do you use Dustbin in your school?",
        "fact": "Keeps our classroom clean!"
      },
      {
        "id": "clock",
        "label": "Clock",
        "emoji": "🕒",
        "color": "#FF5E7E",
        "motion": "spin",
        "sfx": "clock",
        "speak": "Look! This is Clock. Tick tock! Tells the time! Can you find a Clock in your bag or room?",
        "fact": "Tick tock! Tells the time!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "family",
    "title": "Family & People",
    "hindi_title": "परिवार और लोग",
    "subtitle": "50 family members & community helpers!",
    "icon": "👨‍👩‍👧‍👦",
    "color": "#FF5E7E",
    "gradient": "linear-gradient(135deg, #FF5E7E 0%, #9B5DE5 100%)",
    "badge": "50 People",
    "items": [
      {
        "id": "mother",
        "label": "Mother",
        "emoji": "👩",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Say hello to Mother! Loving mom who cares for us! Can you give your Mother a big happy smile?",
        "fact": "Loving mom who cares for us!"
      },
      {
        "id": "father",
        "label": "Father",
        "emoji": "👨",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Say hello to Father! Caring dad who guides us! How do you greet Father with namaste?",
        "fact": "Caring dad who guides us!"
      },
      {
        "id": "brother",
        "label": "Brother",
        "emoji": "👦",
        "color": "#00BBF9",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Say hello to Brother! Fun buddy to play with! Do you love spending time with Brother?",
        "fact": "Fun buddy to play with!"
      },
      {
        "id": "sister",
        "label": "Sister",
        "emoji": "👧",
        "color": "#EC4899",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Say hello to Sister! Sweet sister and best friend! Can you give your Sister a big happy smile?",
        "fact": "Sweet sister and best friend!"
      },
      {
        "id": "baby",
        "label": "Baby",
        "emoji": "👶",
        "color": "#FFD166",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Say hello to Baby! Cute little smiling baby! How do you greet Baby with namaste?",
        "fact": "Cute little smiling baby!"
      },
      {
        "id": "grandfather",
        "label": "Grandfather",
        "emoji": "👴",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Say hello to Grandfather! Kind dada or nana telling stories! Do you love spending time with Grandfather?",
        "fact": "Kind dada or nana telling stories!"
      },
      {
        "id": "grandmother",
        "label": "Grandmother",
        "emoji": "👵",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Say hello to Grandmother! Sweet dadi or nani with warm hugs! Can you give your Grandmother a big happy smile?",
        "fact": "Sweet dadi or nani with warm hugs!"
      },
      {
        "id": "uncle",
        "label": "Uncle",
        "emoji": "🧔",
        "color": "#3A86FF",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Say hello to Uncle! Chacha or mama who brings treats! How do you greet Uncle with namaste?",
        "fact": "Chacha or mama who brings treats!"
      },
      {
        "id": "aunt",
        "label": "Aunt",
        "emoji": "👩‍🦱",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Say hello to Aunt! Chachi, bua, or mausi! Do you love spending time with Aunt?",
        "fact": "Chachi, bua, or mausi!"
      },
      {
        "id": "cousin",
        "label": "Cousin",
        "emoji": "🧒",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Say hello to Cousin! Playful cousin friend! Can you give your Cousin a big happy smile?",
        "fact": "Playful cousin friend!"
      },
      {
        "id": "son",
        "label": "Son",
        "emoji": "👦",
        "color": "#4CC9F0",
        "motion": "jump",
        "sfx": "pop",
        "speak": "Say hello to Son! Loving boy in the family! How do you greet Son with namaste?",
        "fact": "Loving boy in the family!"
      },
      {
        "id": "daughter",
        "label": "Daughter",
        "emoji": "👧",
        "color": "#FF5E7E",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Say hello to Daughter! Bright girl in the family! Do you love spending time with Daughter?",
        "fact": "Bright girl in the family!"
      },
      {
        "id": "husband",
        "label": "Husband",
        "emoji": "🤵",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Say hello to Husband! Caring partner! Can you give your Husband a big happy smile?",
        "fact": "Caring partner!"
      },
      {
        "id": "wife",
        "label": "Wife",
        "emoji": "👰",
        "color": "#EC4899",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Say hello to Wife! Loving partner! How do you greet Wife with namaste?",
        "fact": "Loving partner!"
      },
      {
        "id": "twins",
        "label": "Twins",
        "emoji": "👯",
        "color": "#FFB703",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Say hello to Twins! Two siblings born together! Do you love spending time with Twins?",
        "fact": "Two siblings born together!"
      },
      {
        "id": "nephew",
        "label": "Nephew",
        "emoji": "🧒",
        "color": "#2EC4B6",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Say hello to Nephew! Brother or sister's son! Can you give your Nephew a big happy smile?",
        "fact": "Brother or sister's son!"
      },
      {
        "id": "niece",
        "label": "Niece",
        "emoji": "👧",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Say hello to Niece! Brother or sister's daughter! How do you greet Niece with namaste?",
        "fact": "Brother or sister's daughter!"
      },
      {
        "id": "parents",
        "label": "Parents",
        "emoji": "👨‍👩‍👧",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Say hello to Parents! Mom and Dad together! Do you love spending time with Parents?",
        "fact": "Mom and Dad together!"
      },
      {
        "id": "grandparents",
        "label": "Grandparents",
        "emoji": "👴👵",
        "color": "#F59E0B",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Say hello to Grandparents! Loving elders of the family! Can you give your Grandparents a big happy smile?",
        "fact": "Loving elders of the family!"
      },
      {
        "id": "family",
        "label": "Family",
        "emoji": "👨‍👩‍👧‍👦",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Say hello to Family! Everyone living with love! How do you greet Family with namaste?",
        "fact": "Everyone living with love!"
      },
      {
        "id": "friend",
        "label": "Friend",
        "emoji": "🧑‍🤝‍🧑",
        "color": "#4CC9F0",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Say hello to Friend! Buddy who shares and laughs! Do you love spending time with Friend?",
        "fact": "Buddy who shares and laughs!"
      },
      {
        "id": "neighbour",
        "label": "Neighbour",
        "emoji": "🏘️",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "doorbell",
        "speak": "Say hello to Neighbour! Friendly people next door! Can you give your Neighbour a big happy smile?",
        "fact": "Friendly people next door!"
      },
      {
        "id": "boy",
        "label": "Boy",
        "emoji": "👦",
        "color": "#3A86FF",
        "motion": "jump",
        "sfx": "pop",
        "speak": "Say hello to Boy! Cheerful young boy! How do you greet Boy with namaste?",
        "fact": "Cheerful young boy!"
      },
      {
        "id": "girl",
        "label": "Girl",
        "emoji": "👧",
        "color": "#EC4899",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Say hello to Girl! Cheerful young girl! Do you love spending time with Girl?",
        "fact": "Cheerful young girl!"
      },
      {
        "id": "man",
        "label": "Man",
        "emoji": "👨",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Say hello to Man! Grown-up gentleman! Can you give your Man a big happy smile?",
        "fact": "Grown-up gentleman!"
      },
      {
        "id": "woman",
        "label": "Woman",
        "emoji": "👩",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Say hello to Woman! Grown-up lady! How do you greet Woman with namaste?",
        "fact": "Grown-up lady!"
      },
      {
        "id": "toddler",
        "label": "Toddler",
        "emoji": "🧒",
        "color": "#FFD166",
        "motion": "wiggle",
        "sfx": "boing",
        "speak": "Say hello to Toddler! Little one learning to walk! Do you love spending time with Toddler?",
        "fact": "Little one learning to walk!"
      },
      {
        "id": "teenager",
        "label": "Teenager",
        "emoji": "🧑",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Say hello to Teenager! Growing school student! Can you give your Teenager a big happy smile?",
        "fact": "Growing school student!"
      },
      {
        "id": "elder",
        "label": "Elder",
        "emoji": "🧓",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Say hello to Elder! Wise senior family member! How do you greet Elder with namaste?",
        "fact": "Wise senior family member!"
      },
      {
        "id": "guest",
        "label": "Guest",
        "emoji": "🙋",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "doorbell",
        "speak": "Say hello to Guest! Welcome visitor at home! Do you love spending time with Guest?",
        "fact": "Welcome visitor at home!"
      },
      {
        "id": "doctor",
        "label": "Doctor",
        "emoji": "👨‍⚕️",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Say hello to Doctor! Helps us stay healthy! Can you give your Doctor a big happy smile?",
        "fact": "Helps us stay healthy!"
      },
      {
        "id": "nurse",
        "label": "Nurse",
        "emoji": "👩‍⚕️",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Say hello to Nurse! Cares kindly for patients! How do you greet Nurse with namaste?",
        "fact": "Cares kindly for patients!"
      },
      {
        "id": "police-officer",
        "label": "Police Officer",
        "emoji": "👮",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "siren",
        "speak": "Say hello to Police Officer! Keeps our neighborhood safe! Do you love spending time with Police Officer?",
        "fact": "Keeps our neighborhood safe!"
      },
      {
        "id": "firefighter",
        "label": "Firefighter",
        "emoji": "👨‍🚒",
        "color": "#E63946",
        "motion": "zoom",
        "sfx": "siren",
        "speak": "Say hello to Firefighter! Puts out fires bravely! Can you give your Firefighter a big happy smile?",
        "fact": "Puts out fires bravely!"
      },
      {
        "id": "postman",
        "label": "Postman",
        "emoji": "📬",
        "color": "#FB5607",
        "motion": "zoom",
        "sfx": "doorbell",
        "speak": "Say hello to Postman! Delivers letters and parcels! How do you greet Postman with namaste?",
        "fact": "Delivers letters and parcels!"
      },
      {
        "id": "chef",
        "label": "Chef",
        "emoji": "👨‍🍳",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Say hello to Chef! Cooks tasty healthy food! Do you love spending time with Chef?",
        "fact": "Cooks tasty healthy food!"
      },
      {
        "id": "farmer",
        "label": "Farmer",
        "emoji": "👩‍🌾",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "moo",
        "speak": "Say hello to Farmer! Grows fresh fruits and veggies! Can you give your Farmer a big happy smile?",
        "fact": "Grows fresh fruits and veggies!"
      },
      {
        "id": "driver",
        "label": "Driver",
        "emoji": "🚕",
        "color": "#F59E0B",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Say hello to Driver! Drives vehicles safely! How do you greet Driver with namaste?",
        "fact": "Drives vehicles safely!"
      },
      {
        "id": "pilot",
        "label": "Pilot",
        "emoji": "👨‍✈️",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "plane",
        "speak": "Say hello to Pilot! Flies aeroplanes in the sky! Do you love spending time with Pilot?",
        "fact": "Flies aeroplanes in the sky!"
      },
      {
        "id": "astronaut",
        "label": "Astronaut",
        "emoji": "👩‍🚀",
        "color": "#7209B7",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Say hello to Astronaut! Travels to space and moon! Can you give your Astronaut a big happy smile?",
        "fact": "Travels to space and moon!"
      },
      {
        "id": "singer",
        "label": "Singer",
        "emoji": "🎤",
        "color": "#EC4899",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Say hello to Singer! Sings sweet melodies! How do you greet Singer with namaste?",
        "fact": "Sings sweet melodies!"
      },
      {
        "id": "dancer",
        "label": "Dancer",
        "emoji": "💃",
        "color": "#FF006E",
        "motion": "swing",
        "sfx": "drum",
        "speak": "Say hello to Dancer! Dances joyfully to music! Do you love spending time with Dancer?",
        "fact": "Dances joyfully to music!"
      },
      {
        "id": "artist",
        "label": "Artist",
        "emoji": "👩‍🎨",
        "color": "#9B5DE5",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Say hello to Artist! Paints colorful pictures! Can you give your Artist a big happy smile?",
        "fact": "Paints colorful pictures!"
      },
      {
        "id": "judge",
        "label": "Judge",
        "emoji": "👩‍⚖️",
        "color": "#6C757D",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Say hello to Judge! Makes fair decisions! How do you greet Judge with namaste?",
        "fact": "Makes fair decisions!"
      },
      {
        "id": "soldier",
        "label": "Soldier",
        "emoji": "🪖",
        "color": "#2A9D8F",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Say hello to Soldier! Protects our nation bravely! Do you love spending time with Soldier?",
        "fact": "Protects our nation bravely!"
      },
      {
        "id": "barber",
        "label": "Barber",
        "emoji": "💈",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Say hello to Barber! Gives neat haircuts! Can you give your Barber a big happy smile?",
        "fact": "Gives neat haircuts!"
      },
      {
        "id": "tailor",
        "label": "Tailor",
        "emoji": "🧵",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Say hello to Tailor! Stitches pretty clothes! How do you greet Tailor with namaste?",
        "fact": "Stitches pretty clothes!"
      },
      {
        "id": "carpenter",
        "label": "Carpenter",
        "emoji": "🪚",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "drum",
        "speak": "Say hello to Carpenter! Makes wooden tables and chairs! Do you love spending time with Carpenter?",
        "fact": "Makes wooden tables and chairs!"
      },
      {
        "id": "plumber",
        "label": "Plumber",
        "emoji": "🔧",
        "color": "#00BBF9",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Say hello to Plumber! Fixes water taps and pipes! Can you give your Plumber a big happy smile?",
        "fact": "Fixes water taps and pipes!"
      },
      {
        "id": "electrician",
        "label": "Electrician",
        "emoji": "💡",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Say hello to Electrician! Fixes lights and switches! How do you greet Electrician with namaste?",
        "fact": "Fixes lights and switches!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "places",
    "title": "Famous Places",
    "hindi_title": "प्रसिद्ध स्थान",
    "subtitle": "50 famous Indian & world landmarks!",
    "icon": "🕌",
    "color": "#FB5607",
    "gradient": "linear-gradient(135deg, #FB5607 0%, #EC4899 100%)",
    "badge": "50 Places",
    "items": [
      {
        "id": "taj-mahal",
        "label": "Taj Mahal",
        "emoji": "🕌",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Taj Mahal! White marble wonder in Agra, India! Would you love to visit Taj Mahal with your family?",
        "fact": "White marble wonder in Agra, India!"
      },
      {
        "id": "red-fort",
        "label": "Red Fort",
        "emoji": "🏰",
        "color": "#E63946",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Look how grand! This famous place is Red Fort! Historic red sandstone fort in Delhi! Have you seen pictures of Red Fort before?",
        "fact": "Historic red sandstone fort in Delhi!"
      },
      {
        "id": "india-gate",
        "label": "India Gate",
        "emoji": "🏛️",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is India Gate! Famous monument in New Delhi! Doesn't India Gate look amazing?",
        "fact": "Famous monument in New Delhi!"
      },
      {
        "id": "qutub-minar",
        "label": "Qutub Minar",
        "emoji": "🗼",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Qutub Minar! Tall historic tower in Delhi! Would you love to visit Qutub Minar with your family?",
        "fact": "Tall historic tower in Delhi!"
      },
      {
        "id": "hawa-mahal",
        "label": "Hawa Mahal",
        "emoji": "🏯",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look how grand! This famous place is Hawa Mahal! Palace of Winds in Jaipur! Have you seen pictures of Hawa Mahal before?",
        "fact": "Palace of Winds in Jaipur!"
      },
      {
        "id": "gateway-of-india",
        "label": "Gateway of India",
        "emoji": "🏛️",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "splash",
        "speak": "Look how grand! This famous place is Gateway of India! Famous seafront arch in Mumbai! Doesn't Gateway of India look amazing?",
        "fact": "Famous seafront arch in Mumbai!"
      },
      {
        "id": "golden-temple",
        "label": "Golden Temple",
        "emoji": "✨",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Look how grand! This famous place is Golden Temple! Peaceful shiny temple in Amritsar! Would you love to visit Golden Temple with your family?",
        "fact": "Peaceful shiny temple in Amritsar!"
      },
      {
        "id": "charminar",
        "label": "Charminar",
        "emoji": "🕌",
        "color": "#2EC4B6",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Charminar! Four-minaret landmark in Hyderabad! Have you seen pictures of Charminar before?",
        "fact": "Four-minaret landmark in Hyderabad!"
      },
      {
        "id": "mysore-palace",
        "label": "Mysore Palace",
        "emoji": "👑",
        "color": "#9B5DE5",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Mysore Palace! Grand illuminated royal palace! Doesn't Mysore Palace look amazing?",
        "fact": "Grand illuminated royal palace!"
      },
      {
        "id": "victoria-memorial",
        "label": "Victoria Memorial",
        "emoji": "🏛️",
        "color": "#CBD5E1",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Victoria Memorial! White marble landmark in Kolkata! Would you love to visit Victoria Memorial with your family?",
        "fact": "White marble landmark in Kolkata!"
      },
      {
        "id": "ajanta-caves",
        "label": "Ajanta Caves",
        "emoji": "🪨",
        "color": "#A98467",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look how grand! This famous place is Ajanta Caves! Ancient painted rock caves! Have you seen pictures of Ajanta Caves before?",
        "fact": "Ancient painted rock caves!"
      },
      {
        "id": "ellora-caves",
        "label": "Ellora Caves",
        "emoji": "⛰️",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look how grand! This famous place is Ellora Caves! Amazing carved stone temples! Doesn't Ellora Caves look amazing?",
        "fact": "Amazing carved stone temples!"
      },
      {
        "id": "sun-temple--konark",
        "label": "Sun Temple (Konark)",
        "emoji": "☀️",
        "color": "#F59E0B",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Sun Temple (Konark)! Shaped like a giant chariot! Would you love to visit Sun Temple (Konark) with your family?",
        "fact": "Shaped like a giant chariot!"
      },
      {
        "id": "hampi",
        "label": "Hampi",
        "emoji": "🏛️",
        "color": "#FF9F1C",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look how grand! This famous place is Hampi! Ancient stone chariot city! Have you seen pictures of Hampi before?",
        "fact": "Ancient stone chariot city!"
      },
      {
        "id": "statue-of-unity",
        "label": "Statue of Unity",
        "emoji": "🗽",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Statue of Unity! World's tallest statue in Gujarat! Doesn't Statue of Unity look amazing?",
        "fact": "World's tallest statue in Gujarat!"
      },
      {
        "id": "lotus-temple",
        "label": "Lotus Temple",
        "emoji": "🪷",
        "color": "#FF85A1",
        "motion": "float",
        "sfx": "bell",
        "speak": "Look how grand! This famous place is Lotus Temple! Shaped like a blooming white lotus! Would you love to visit Lotus Temple with your family?",
        "fact": "Shaped like a blooming white lotus!"
      },
      {
        "id": "amber-fort",
        "label": "Amber Fort",
        "emoji": "🏰",
        "color": "#F4A261",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Look how grand! This famous place is Amber Fort! Hilltop royal fort in Jaipur! Have you seen pictures of Amber Fort before?",
        "fact": "Hilltop royal fort in Jaipur!"
      },
      {
        "id": "meenakshi-temple",
        "label": "Meenakshi Temple",
        "emoji": "🛕",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Look how grand! This famous place is Meenakshi Temple! Colorful tall temple towers in Madurai! Doesn't Meenakshi Temple look amazing?",
        "fact": "Colorful tall temple towers in Madurai!"
      },
      {
        "id": "dal-lake",
        "label": "Dal Lake",
        "emoji": "🚣",
        "color": "#00BBF9",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look how grand! This famous place is Dal Lake! Pretty floating shikara boats in Kashmir! Would you love to visit Dal Lake with your family?",
        "fact": "Pretty floating shikara boats in Kashmir!"
      },
      {
        "id": "varanasi-ghats",
        "label": "Varanasi Ghats",
        "emoji": "🪔",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Look how grand! This famous place is Varanasi Ghats! Glowing evening lamps by the river! Have you seen pictures of Varanasi Ghats before?",
        "fact": "Glowing evening lamps by the river!"
      },
      {
        "id": "eiffel-tower",
        "label": "Eiffel Tower",
        "emoji": "🗼",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Eiffel Tower! Famous iron tower in Paris! Doesn't Eiffel Tower look amazing?",
        "fact": "Famous iron tower in Paris!"
      },
      {
        "id": "statue-of-liberty",
        "label": "Statue of Liberty",
        "emoji": "🗽",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Statue of Liberty! Holding a bright torch in New York! Would you love to visit Statue of Liberty with your family?",
        "fact": "Holding a bright torch in New York!"
      },
      {
        "id": "great-wall-of-china",
        "label": "Great Wall of China",
        "emoji": "🧱",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "drum",
        "speak": "Look how grand! This famous place is Great Wall of China! Longest stone wall across hills! Have you seen pictures of Great Wall of China before?",
        "fact": "Longest stone wall across hills!"
      },
      {
        "id": "pyramids-of-giza",
        "label": "Pyramids of Giza",
        "emoji": "🔺",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look how grand! This famous place is Pyramids of Giza! Ancient triangle wonders in Egypt! Doesn't Pyramids of Giza look amazing?",
        "fact": "Ancient triangle wonders in Egypt!"
      },
      {
        "id": "colosseum",
        "label": "Colosseum",
        "emoji": "🏟️",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Look how grand! This famous place is Colosseum! Ancient oval arena in Rome! Would you love to visit Colosseum with your family?",
        "fact": "Ancient oval arena in Rome!"
      },
      {
        "id": "big-ben",
        "label": "Big Ben",
        "emoji": "🕰️",
        "color": "#F59E0B",
        "motion": "swing",
        "sfx": "clock",
        "speak": "Look how grand! This famous place is Big Ben! Famous giant clock tower in London! Have you seen pictures of Big Ben before?",
        "fact": "Famous giant clock tower in London!"
      },
      {
        "id": "leaning-tower-of-pisa",
        "label": "Leaning Tower of Pisa",
        "emoji": "🗼",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "boing",
        "speak": "Look how grand! This famous place is Leaning Tower of Pisa! Fun tilted white tower in Italy! Doesn't Leaning Tower of Pisa look amazing?",
        "fact": "Fun tilted white tower in Italy!"
      },
      {
        "id": "sydney-opera-house",
        "label": "Sydney Opera House",
        "emoji": "🎭",
        "color": "#FFFFFF",
        "motion": "float",
        "sfx": "piano",
        "speak": "Look how grand! This famous place is Sydney Opera House! Shaped like giant white sails! Would you love to visit Sydney Opera House with your family?",
        "fact": "Shaped like giant white sails!"
      },
      {
        "id": "burj-khalifa",
        "label": "Burj Khalifa",
        "emoji": "🏙️",
        "color": "#00BBF9",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Burj Khalifa! Tallest skyscraper in Dubai! Have you seen pictures of Burj Khalifa before?",
        "fact": "Tallest skyscraper in Dubai!"
      },
      {
        "id": "mount-fuji",
        "label": "Mount Fuji",
        "emoji": "🗻",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look how grand! This famous place is Mount Fuji! Snow-capped cone volcano in Japan! Doesn't Mount Fuji look amazing?",
        "fact": "Snow-capped cone volcano in Japan!"
      },
      {
        "id": "mount-everest",
        "label": "Mount Everest",
        "emoji": "🏔️",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look how grand! This famous place is Mount Everest! Highest snowy mountain on Earth! Would you love to visit Mount Everest with your family?",
        "fact": "Highest snowy mountain on Earth!"
      },
      {
        "id": "niagara-falls",
        "label": "Niagara Falls",
        "emoji": "🌊",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Look how grand! This famous place is Niagara Falls! Roaring giant waterfalls! Have you seen pictures of Niagara Falls before?",
        "fact": "Roaring giant waterfalls!"
      },
      {
        "id": "grand-canyon",
        "label": "Grand Canyon",
        "emoji": "🏜️",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look how grand! This famous place is Grand Canyon! Deep colorful red rock valley! Doesn't Grand Canyon look amazing?",
        "fact": "Deep colorful red rock valley!"
      },
      {
        "id": "machu-picchu",
        "label": "Machu Picchu",
        "emoji": "⛰️",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look how grand! This famous place is Machu Picchu! Mountain sky city in Peru! Would you love to visit Machu Picchu with your family?",
        "fact": "Mountain sky city in Peru!"
      },
      {
        "id": "christ-the-redeemer",
        "label": "Christ the Redeemer",
        "emoji": "⛰️",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Christ the Redeemer! Hilltop statue in Rio! Have you seen pictures of Christ the Redeemer before?",
        "fact": "Hilltop statue in Rio!"
      },
      {
        "id": "petra",
        "label": "Petra",
        "emoji": "🪨",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look how grand! This famous place is Petra! Rose-red city carved into rock! Doesn't Petra look amazing?",
        "fact": "Rose-red city carved into rock!"
      },
      {
        "id": "stonehenge",
        "label": "Stonehenge",
        "emoji": "🪨",
        "color": "#6C757D",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look how grand! This famous place is Stonehenge! Ancient giant stone circle! Would you love to visit Stonehenge with your family?",
        "fact": "Ancient giant stone circle!"
      },
      {
        "id": "acropolis",
        "label": "Acropolis",
        "emoji": "🏛️",
        "color": "#CBD5E1",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Acropolis! Ancient hilltop temples in Athens! Have you seen pictures of Acropolis before?",
        "fact": "Ancient hilltop temples in Athens!"
      },
      {
        "id": "louvre-museum",
        "label": "Louvre Museum",
        "emoji": "🖼️",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look how grand! This famous place is Louvre Museum! Glass pyramid art museum in Paris! Doesn't Louvre Museum look amazing?",
        "fact": "Glass pyramid art museum in Paris!"
      },
      {
        "id": "buckingham-palace",
        "label": "Buckingham Palace",
        "emoji": "👑",
        "color": "#E63946",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Look how grand! This famous place is Buckingham Palace! Royal palace in London! Would you love to visit Buckingham Palace with your family?",
        "fact": "Royal palace in London!"
      },
      {
        "id": "white-house",
        "label": "White House",
        "emoji": "🏛️",
        "color": "#FFFFFF",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look how grand! This famous place is White House! Famous white mansion in Washington! Have you seen pictures of White House before?",
        "fact": "Famous white mansion in Washington!"
      },
      {
        "id": "golden-gate-bridge",
        "label": "Golden Gate Bridge",
        "emoji": "🌉",
        "color": "#E63946",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Look how grand! This famous place is Golden Gate Bridge! Giant red suspension bridge! Doesn't Golden Gate Bridge look amazing?",
        "fact": "Giant red suspension bridge!"
      },
      {
        "id": "mount-rushmore",
        "label": "Mount Rushmore",
        "emoji": "⛰️",
        "color": "#94A3B8",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look how grand! This famous place is Mount Rushmore! Four faces carved on a mountain! Would you love to visit Mount Rushmore with your family?",
        "fact": "Four faces carved on a mountain!"
      },
      {
        "id": "great-barrier-reef",
        "label": "Great Barrier Reef",
        "emoji": "🐠",
        "color": "#00BBF9",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look how grand! This famous place is Great Barrier Reef! Colorful coral sea underwater! Have you seen pictures of Great Barrier Reef before?",
        "fact": "Colorful coral sea underwater!"
      },
      {
        "id": "amazon-rainforest",
        "label": "Amazon Rainforest",
        "emoji": "🌳",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Look how grand! This famous place is Amazon Rainforest! Giant green jungle full of birds! Doesn't Amazon Rainforest look amazing?",
        "fact": "Giant green jungle full of birds!"
      },
      {
        "id": "sahara-desert",
        "label": "Sahara Desert",
        "emoji": "🐪",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look how grand! This famous place is Sahara Desert! Vast golden sand dunes! Would you love to visit Sahara Desert with your family?",
        "fact": "Vast golden sand dunes!"
      },
      {
        "id": "victoria-falls",
        "label": "Victoria Falls",
        "emoji": "🌊",
        "color": "#4CC9F0",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Look how grand! This famous place is Victoria Falls! Thundering misty waterfall! Have you seen pictures of Victoria Falls before?",
        "fact": "Thundering misty waterfall!"
      },
      {
        "id": "angkor-wat",
        "label": "Angkor Wat",
        "emoji": "🛕",
        "color": "#A98467",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Look how grand! This famous place is Angkor Wat! Giant ancient temple complex! Doesn't Angkor Wat look amazing?",
        "fact": "Giant ancient temple complex!"
      },
      {
        "id": "kremlin",
        "label": "Kremlin",
        "emoji": "🏰",
        "color": "#FF3B5C",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Look how grand! This famous place is Kremlin! Colorful domes in Moscow! Would you love to visit Kremlin with your family?",
        "fact": "Colorful domes in Moscow!"
      },
      {
        "id": "sagrada-familia",
        "label": "Sagrada Familia",
        "emoji": "⛪",
        "color": "#9B5DE5",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Look how grand! This famous place is Sagrada Familia! Artistic soaring towers in Barcelona! Have you seen pictures of Sagrada Familia before?",
        "fact": "Artistic soaring towers in Barcelona!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "birds",
    "title": "Birds & Insects",
    "hindi_title": "पक्षी और कीड़े",
    "subtitle": "50 flapping birds & buzzing bugs!",
    "icon": "🦚",
    "color": "#06D6A0",
    "gradient": "linear-gradient(135deg, #06D6A0 0%, #3A86FF 100%)",
    "badge": "50 Creatures",
    "items": [
      {
        "id": "peacock",
        "label": "Peacock",
        "emoji": "🦚",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Look up! That is a Peacock! Dances in the rain! (मोर) Can you flap or buzz gently like a Peacock?",
        "fact": "Dances in the rain! (मोर)"
      },
      {
        "id": "crow",
        "label": "Crow",
        "emoji": "🐦‍⬛",
        "color": "#1E1B4B",
        "motion": "flap",
        "sfx": "crow",
        "speak": "Look up! That is a Crow! Caw caw! Clever black bird! Have you seen a Crow in your garden or park?",
        "fact": "Caw caw! Clever black bird!"
      },
      {
        "id": "butterfly",
        "label": "Butterfly",
        "emoji": "🦋",
        "color": "#EC4899",
        "motion": "flap",
        "sfx": "sparkle",
        "speak": "Look up! That is a Butterfly! Flutters with colorful wings! Can you hear the sweet sound of a Butterfly?",
        "fact": "Flutters with colorful wings!"
      },
      {
        "id": "honeybee",
        "label": "Honeybee",
        "emoji": "🐝",
        "color": "#FFB703",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Look up! That is a Honeybee! Bzzz! Makes sweet golden honey! Can you flap or buzz gently like a Honeybee?",
        "fact": "Bzzz! Makes sweet golden honey!"
      },
      {
        "id": "parrot",
        "label": "Parrot",
        "emoji": "🦜",
        "color": "#06D6A0",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Look up! That is a Parrot! Green talking bird loves chillies! Have you seen a Parrot in your garden or park?",
        "fact": "Green talking bird loves chillies!"
      },
      {
        "id": "sparrow",
        "label": "Sparrow",
        "emoji": "🐦",
        "color": "#A98467",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Look up! That is a Sparrow! Chirp chirp! Tiny cute bird! Can you hear the sweet sound of a Sparrow?",
        "fact": "Chirp chirp! Tiny cute bird!"
      },
      {
        "id": "pigeon",
        "label": "Pigeon",
        "emoji": "🕊️",
        "color": "#94A3B8",
        "motion": "flap",
        "sfx": "coo",
        "speak": "Look up! That is a Pigeon! Coo coo! Gentle messenger bird! Can you flap or buzz gently like a Pigeon?",
        "fact": "Coo coo! Gentle messenger bird!"
      },
      {
        "id": "owl",
        "label": "Owl",
        "emoji": "🦉",
        "color": "#8D5524",
        "motion": "wiggle",
        "sfx": "hoot",
        "speak": "Look up! That is a Owl! Hoot hoot! Awake at night! Have you seen a Owl in your garden or park?",
        "fact": "Hoot hoot! Awake at night!"
      },
      {
        "id": "eagle",
        "label": "Eagle",
        "emoji": "🦅",
        "color": "#6F4E37",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Look up! That is a Eagle! Soars high in the sky! Can you hear the sweet sound of a Eagle?",
        "fact": "Soars high in the sky!"
      },
      {
        "id": "duck",
        "label": "Duck",
        "emoji": "🦆",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "quack",
        "speak": "Look up! That is a Duck! Quack quack! Swims in ponds! Can you flap or buzz gently like a Duck?",
        "fact": "Quack quack! Swims in ponds!"
      },
      {
        "id": "swan",
        "label": "Swan",
        "emoji": "🦢",
        "color": "#FFFFFF",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look up! That is a Swan! Graceful white lake bird! Have you seen a Swan in your garden or park?",
        "fact": "Graceful white lake bird!"
      },
      {
        "id": "flamingo",
        "label": "Flamingo",
        "emoji": "🦩",
        "color": "#FF85A1",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Look up! That is a Flamingo! Tall pink bird stands on one leg! Can you hear the sweet sound of a Flamingo?",
        "fact": "Tall pink bird stands on one leg!"
      },
      {
        "id": "rooster",
        "label": "Rooster",
        "emoji": "🐓",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "crow",
        "speak": "Look up! That is a Rooster! Cock-a-doodle-doo! Good morning! Can you flap or buzz gently like a Rooster?",
        "fact": "Cock-a-doodle-doo! Good morning!"
      },
      {
        "id": "hen",
        "label": "Hen",
        "emoji": "🐔",
        "color": "#FB5607",
        "motion": "wiggle",
        "sfx": "cluck",
        "speak": "Look up! That is a Hen! Cluck cluck! Lays fresh eggs! Have you seen a Hen in your garden or park?",
        "fact": "Cluck cluck! Lays fresh eggs!"
      },
      {
        "id": "chick",
        "label": "Chick",
        "emoji": "🐥",
        "color": "#FFEE32",
        "motion": "jump",
        "sfx": "chirp",
        "speak": "Look up! That is a Chick! Cheep cheep! Fluffy yellow baby! Can you hear the sweet sound of a Chick?",
        "fact": "Cheep cheep! Fluffy yellow baby!"
      },
      {
        "id": "turkey",
        "label": "Turkey",
        "emoji": "🦃",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "cluck",
        "speak": "Look up! That is a Turkey! Gobble gobble! Big fan tail! Can you flap or buzz gently like a Turkey?",
        "fact": "Gobble gobble! Big fan tail!"
      },
      {
        "id": "ostrich",
        "label": "Ostrich",
        "emoji": "🦤",
        "color": "#6C757D",
        "motion": "zoom",
        "sfx": "boing",
        "speak": "Look up! That is a Ostrich! Biggest fast running bird! Have you seen a Ostrich in your garden or park?",
        "fact": "Biggest fast running bird!"
      },
      {
        "id": "kingfisher",
        "label": "Kingfisher",
        "emoji": "🐦",
        "color": "#00BBF9",
        "motion": "flap",
        "sfx": "splash",
        "speak": "Look up! That is a Kingfisher! Dives swiftly to catch fish! Can you hear the sweet sound of a Kingfisher?",
        "fact": "Dives swiftly to catch fish!"
      },
      {
        "id": "woodpecker",
        "label": "Woodpecker",
        "emoji": "🐦",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "drum",
        "speak": "Look up! That is a Woodpecker! Tap tap tap on tree trunks! Can you flap or buzz gently like a Woodpecker?",
        "fact": "Tap tap tap on tree trunks!"
      },
      {
        "id": "hummingbird",
        "label": "Hummingbird",
        "emoji": "🐦",
        "color": "#06D6A0",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Look up! That is a Hummingbird! Tiny bird flaps super fast! Have you seen a Hummingbird in your garden or park?",
        "fact": "Tiny bird flaps super fast!"
      },
      {
        "id": "crane",
        "label": "Crane",
        "emoji": "🦢",
        "color": "#CBD5E1",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Look up! That is a Crane! Long legs wading in water! Can you hear the sweet sound of a Crane?",
        "fact": "Long legs wading in water!"
      },
      {
        "id": "pelican",
        "label": "Pelican",
        "emoji": "🦢",
        "color": "#FFFFFF",
        "motion": "flap",
        "sfx": "splash",
        "speak": "Look up! That is a Pelican! Big beak pouch scoops fish! Can you flap or buzz gently like a Pelican?",
        "fact": "Big beak pouch scoops fish!"
      },
      {
        "id": "seagull",
        "label": "Seagull",
        "emoji": "🕊️",
        "color": "#4CC9F0",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Look up! That is a Seagull! Flies over sandy ocean beaches! Have you seen a Seagull in your garden or park?",
        "fact": "Flies over sandy ocean beaches!"
      },
      {
        "id": "hawk",
        "label": "Hawk",
        "emoji": "🦅",
        "color": "#A98467",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Look up! That is a Hawk! Sharp eyes spot from high up! Can you hear the sweet sound of a Hawk?",
        "fact": "Sharp eyes spot from high up!"
      },
      {
        "id": "falcon",
        "label": "Falcon",
        "emoji": "🦅",
        "color": "#64748B",
        "motion": "zoom",
        "sfx": "wind",
        "speak": "Look up! That is a Falcon! Fastest flying bird! Can you flap or buzz gently like a Falcon?",
        "fact": "Fastest flying bird!"
      },
      {
        "id": "cuckoo",
        "label": "Cuckoo",
        "emoji": "🐦",
        "color": "#1E1B4B",
        "motion": "flap",
        "sfx": "coo",
        "speak": "Look up! That is a Cuckoo! Koo-hoo! Sings in mango trees! Have you seen a Cuckoo in your garden or park?",
        "fact": "Koo-hoo! Sings in mango trees!"
      },
      {
        "id": "myna",
        "label": "Myna",
        "emoji": "🐦",
        "color": "#6F4E37",
        "motion": "bounce",
        "sfx": "chirp",
        "speak": "Look up! That is a Myna! Chatty brown singing bird! Can you hear the sweet sound of a Myna?",
        "fact": "Chatty brown singing bird!"
      },
      {
        "id": "stork",
        "label": "Stork",
        "emoji": "🦢",
        "color": "#FFFFFF",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Look up! That is a Stork! Tall white bird with long beak! Can you flap or buzz gently like a Stork?",
        "fact": "Tall white bird with long beak!"
      },
      {
        "id": "vulture",
        "label": "Vulture",
        "emoji": "🦅",
        "color": "#6C757D",
        "motion": "flap",
        "sfx": "wind",
        "speak": "Look up! That is a Vulture! Glides high in warm air! Have you seen a Vulture in your garden or park?",
        "fact": "Glides high in warm air!"
      },
      {
        "id": "robin",
        "label": "Robin",
        "emoji": "🐦",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "chirp",
        "speak": "Look up! That is a Robin! Cute little red-breasted bird! Can you hear the sweet sound of a Robin?",
        "fact": "Cute little red-breasted bird!"
      },
      {
        "id": "ladybug",
        "label": "Ladybug",
        "emoji": "🐞",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "buzz",
        "speak": "Look up! That is a Ladybug! Red shell with cute black spots! Can you flap or buzz gently like a Ladybug?",
        "fact": "Red shell with cute black spots!"
      },
      {
        "id": "ant",
        "label": "Ant",
        "emoji": "🐜",
        "color": "#1E1B4B",
        "motion": "zoom",
        "sfx": "pop",
        "speak": "Look up! That is a Ant! Tiny strong team worker! Have you seen a Ant in your garden or park?",
        "fact": "Tiny strong team worker!"
      },
      {
        "id": "grasshopper",
        "label": "Grasshopper",
        "emoji": "🦗",
        "color": "#38B000",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Look up! That is a Grasshopper! Leaps high across green grass! Can you hear the sweet sound of a Grasshopper?",
        "fact": "Leaps high across green grass!"
      },
      {
        "id": "cricket",
        "label": "Cricket",
        "emoji": "🦗",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "chirp",
        "speak": "Look up! That is a Cricket! Chirps sweet night songs! Can you flap or buzz gently like a Cricket?",
        "fact": "Chirps sweet night songs!"
      },
      {
        "id": "dragonfly",
        "label": "Dragonfly",
        "emoji": "🪰",
        "color": "#00BBF9",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Look up! That is a Dragonfly! Four shimmering clear wings! Have you seen a Dragonfly in your garden or park?",
        "fact": "Four shimmering clear wings!"
      },
      {
        "id": "firefly",
        "label": "Firefly",
        "emoji": "✨",
        "color": "#FFEE32",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look up! That is a Firefly! Glows like a tiny night lantern! Can you hear the sweet sound of a Firefly?",
        "fact": "Glows like a tiny night lantern!"
      },
      {
        "id": "caterpillar",
        "label": "Caterpillar",
        "emoji": "🐛",
        "color": "#80ED99",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look up! That is a Caterpillar! Munches leaves to become butterfly! Can you flap or buzz gently like a Caterpillar?",
        "fact": "Munches leaves to become butterfly!"
      },
      {
        "id": "beetle",
        "label": "Beetle",
        "emoji": "🪲",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "buzz",
        "speak": "Look up! That is a Beetle! Shiny hard-shelled little bug! Have you seen a Beetle in your garden or park?",
        "fact": "Shiny hard-shelled little bug!"
      },
      {
        "id": "mosquito",
        "label": "Mosquito",
        "emoji": "🦟",
        "color": "#6C757D",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Look up! That is a Mosquito! Tiny buzzing night flyer! Can you hear the sweet sound of a Mosquito?",
        "fact": "Tiny buzzing night flyer!"
      },
      {
        "id": "housefly",
        "label": "Housefly",
        "emoji": "🪰",
        "color": "#343A40",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Look up! That is a Housefly! Zips fast around rooms! Can you flap or buzz gently like a Housefly?",
        "fact": "Zips fast around rooms!"
      },
      {
        "id": "spider",
        "label": "Spider",
        "emoji": "🕷️",
        "color": "#1E1B4B",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look up! That is a Spider! Spins silky webs with 8 legs! Have you seen a Spider in your garden or park?",
        "fact": "Spins silky webs with 8 legs!"
      },
      {
        "id": "snail",
        "label": "Snail",
        "emoji": "🐌",
        "color": "#DDA15E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look up! That is a Snail! Carries its cozy spiral home! Can you hear the sweet sound of a Snail?",
        "fact": "Carries its cozy spiral home!"
      },
      {
        "id": "worm",
        "label": "Worm",
        "emoji": "🪱",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look up! That is a Worm! Helps garden soil stay healthy! Can you flap or buzz gently like a Worm?",
        "fact": "Helps garden soil stay healthy!"
      },
      {
        "id": "moth",
        "label": "Moth",
        "emoji": "🦋",
        "color": "#A98467",
        "motion": "flap",
        "sfx": "wind",
        "speak": "Look up! That is a Moth! Soft wings visit porch lights! Have you seen a Moth in your garden or park?",
        "fact": "Soft wings visit porch lights!"
      },
      {
        "id": "wasp",
        "label": "Wasp",
        "emoji": "🐝",
        "color": "#F59E0B",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Look up! That is a Wasp! Yellow and black striped flyer! Can you hear the sweet sound of a Wasp?",
        "fact": "Yellow and black striped flyer!"
      },
      {
        "id": "bumblebee",
        "label": "Bumblebee",
        "emoji": "🐝",
        "color": "#FFD166",
        "motion": "bounce",
        "sfx": "buzz",
        "speak": "Look up! That is a Bumblebee! Fuzzy round pollen helper! Can you flap or buzz gently like a Bumblebee?",
        "fact": "Fuzzy round pollen helper!"
      },
      {
        "id": "cicada",
        "label": "Cicada",
        "emoji": "🦗",
        "color": "#52B788",
        "motion": "wiggle",
        "sfx": "chirp",
        "speak": "Look up! That is a Cicada! Sings loudly on sunny summer trees! Have you seen a Cicada in your garden or park?",
        "fact": "Sings loudly on sunny summer trees!"
      },
      {
        "id": "praying-mantis",
        "label": "Praying Mantis",
        "emoji": "🦗",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look up! That is a Praying Mantis! Green camouflaged leaf hunter! Can you hear the sweet sound of a Praying Mantis?",
        "fact": "Green camouflaged leaf hunter!"
      },
      {
        "id": "cockroach",
        "label": "Cockroach",
        "emoji": "🪳",
        "color": "#6F4E37",
        "motion": "zoom",
        "sfx": "pop",
        "speak": "Look up! That is a Cockroach! Quick night kitchen crawler! Can you flap or buzz gently like a Cockroach?",
        "fact": "Quick night kitchen crawler!"
      },
      {
        "id": "silkworm",
        "label": "Silkworm",
        "emoji": "🐛",
        "color": "#FFFFFF",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Look up! That is a Silkworm! Spins soft shiny silk threads! Have you seen a Silkworm in your garden or park?",
        "fact": "Spins soft shiny silk threads!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "vehicles",
    "title": "Vehicles & Transport",
    "hindi_title": "वाहन और यातायात",
    "subtitle": "50 zooming vehicles with horns & sirens!",
    "icon": "🚂",
    "color": "#E63946",
    "gradient": "linear-gradient(135deg, #E63946 0%, #FFB703 100%)",
    "badge": "50 Rides",
    "items": [
      {
        "id": "train",
        "label": "Train",
        "emoji": "🚂",
        "color": "#E63946",
        "motion": "zoom",
        "sfx": "train",
        "speak": "Look! Here comes a Train! Choo choo! Rides on iron tracks! Have you ever ridden in a Train?",
        "fact": "Choo choo! Rides on iron tracks!"
      },
      {
        "id": "aeroplane",
        "label": "Aeroplane",
        "emoji": "✈️",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "plane",
        "speak": "Look! Here comes a Aeroplane! Zooms high above the clouds! Can you make the sound of a Aeroplane?",
        "fact": "Zooms high above the clouds!"
      },
      {
        "id": "ambulance",
        "label": "Ambulance",
        "emoji": "🚑",
        "color": "#FF3B5C",
        "motion": "zoom",
        "sfx": "siren",
        "speak": "Look! Here comes a Ambulance! Wee-ooo! Helps sick people fast! Where would you travel in this Ambulance?",
        "fact": "Wee-ooo! Helps sick people fast!"
      },
      {
        "id": "fire-truck",
        "label": "Fire Truck",
        "emoji": "🚒",
        "color": "#D90429",
        "motion": "zoom",
        "sfx": "siren",
        "speak": "Look! Here comes a Fire Truck! Wee-ooo! Brings water and ladders! Have you ever ridden in a Fire Truck?",
        "fact": "Wee-ooo! Brings water and ladders!"
      },
      {
        "id": "police-car",
        "label": "Police Car",
        "emoji": "🚓",
        "color": "#4361EE",
        "motion": "zoom",
        "sfx": "siren",
        "speak": "Look! Here comes a Police Car! Beep wee-ooo! Patrols safely! Can you make the sound of a Police Car?",
        "fact": "Beep wee-ooo! Patrols safely!"
      },
      {
        "id": "car",
        "label": "Car",
        "emoji": "🚗",
        "color": "#FF5E7E",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! Here comes a Car! Beep beep! Family road car! Where would you travel in this Car?",
        "fact": "Beep beep! Family road car!"
      },
      {
        "id": "school-bus",
        "label": "School Bus",
        "emoji": "🚌",
        "color": "#FFB703",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! Here comes a School Bus! Big yellow bus for kids! Have you ever ridden in a School Bus?",
        "fact": "Big yellow bus for kids!"
      },
      {
        "id": "truck",
        "label": "Truck",
        "emoji": "🚚",
        "color": "#2A9D8F",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! Here comes a Truck! Honk honk! Carries heavy goods! Can you make the sound of a Truck?",
        "fact": "Honk honk! Carries heavy goods!"
      },
      {
        "id": "bicycle",
        "label": "Bicycle",
        "emoji": "🚲",
        "color": "#06D6A0",
        "motion": "zoom",
        "sfx": "bell",
        "speak": "Look! Here comes a Bicycle! Tring tring! Pedal with your legs! Where would you travel in this Bicycle?",
        "fact": "Tring tring! Pedal with your legs!"
      },
      {
        "id": "motorcycle",
        "label": "Motorcycle",
        "emoji": "🏍️",
        "color": "#FB5607",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! Here comes a Motorcycle! Vroom vroom! Fast two-wheeler! Have you ever ridden in a Motorcycle?",
        "fact": "Vroom vroom! Fast two-wheeler!"
      },
      {
        "id": "scooter",
        "label": "Scooter",
        "emoji": "🛵",
        "color": "#00BBF9",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! Here comes a Scooter! Beep beep! Fun city ride! Can you make the sound of a Scooter?",
        "fact": "Beep beep! Fun city ride!"
      },
      {
        "id": "auto-rickshaw",
        "label": "Auto Rickshaw",
        "emoji": "🛺",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Look! Here comes a Auto Rickshaw! Three-wheeler city tuk-tuk! Where would you travel in this Auto Rickshaw?",
        "fact": "Three-wheeler city tuk-tuk!"
      },
      {
        "id": "tractor",
        "label": "Tractor",
        "emoji": "🚜",
        "color": "#38B000",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Look! Here comes a Tractor! Helps farmers plow fields! Have you ever ridden in a Tractor?",
        "fact": "Helps farmers plow fields!"
      },
      {
        "id": "helicopter",
        "label": "Helicopter",
        "emoji": "🚁",
        "color": "#9B5DE5",
        "motion": "float",
        "sfx": "plane",
        "speak": "Look! Here comes a Helicopter! Whirring blades lift straight up! Can you make the sound of a Helicopter?",
        "fact": "Whirring blades lift straight up!"
      },
      {
        "id": "rocket",
        "label": "Rocket",
        "emoji": "🚀",
        "color": "#FF3B5C",
        "motion": "jump",
        "sfx": "plane",
        "speak": "Look! Here comes a Rocket! 3, 2, 1 blast off to space! Where would you travel in this Rocket?",
        "fact": "3, 2, 1 blast off to space!"
      },
      {
        "id": "ship",
        "label": "Ship",
        "emoji": "🚢",
        "color": "#4361EE",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Look! Here comes a Ship! Sails across big deep oceans! Have you ever ridden in a Ship?",
        "fact": "Sails across big deep oceans!"
      },
      {
        "id": "boat",
        "label": "Boat",
        "emoji": "⛵",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look! Here comes a Boat! Floats gently on lakes and rivers! Can you make the sound of a Boat?",
        "fact": "Floats gently on lakes and rivers!"
      },
      {
        "id": "submarine",
        "label": "Submarine",
        "emoji": "🚤",
        "color": "#2A9D8F",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look! Here comes a Submarine! Dives deep underwater! Where would you travel in this Submarine?",
        "fact": "Dives deep underwater!"
      },
      {
        "id": "metro-train",
        "label": "Metro Train",
        "emoji": "🚇",
        "color": "#7209B7",
        "motion": "zoom",
        "sfx": "train",
        "speak": "Look! Here comes a Metro Train! Fast electric city train! Have you ever ridden in a Metro Train?",
        "fact": "Fast electric city train!"
      },
      {
        "id": "tram",
        "label": "Tram",
        "emoji": "🚋",
        "color": "#FF9F1C",
        "motion": "zoom",
        "sfx": "bell",
        "speak": "Look! Here comes a Tram! Ding ding! Street rail car! Can you make the sound of a Tram?",
        "fact": "Ding ding! Street rail car!"
      },
      {
        "id": "taxi",
        "label": "Taxi",
        "emoji": "🚕",
        "color": "#FFEE32",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! Here comes a Taxi! Yellow cab takes passengers! Where would you travel in this Taxi?",
        "fact": "Yellow cab takes passengers!"
      },
      {
        "id": "van",
        "label": "Van",
        "emoji": "🚐",
        "color": "#3A86FF",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! Here comes a Van! Spacious family travel van! Have you ever ridden in a Van?",
        "fact": "Spacious family travel van!"
      },
      {
        "id": "jeep",
        "label": "Jeep",
        "emoji": "🚙",
        "color": "#2D6A4F",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Look! Here comes a Jeep! Climbs bumpy mountain roads! Can you make the sound of a Jeep?",
        "fact": "Climbs bumpy mountain roads!"
      },
      {
        "id": "crane",
        "label": "Crane",
        "emoji": "🏗️",
        "color": "#FFB703",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Look! Here comes a Crane! Lifts heavy beams high up! Where would you travel in this Crane?",
        "fact": "Lifts heavy beams high up!"
      },
      {
        "id": "bulldozer",
        "label": "Bulldozer",
        "emoji": "🚜",
        "color": "#F59E0B",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! Here comes a Bulldozer! Pushes dirt and clears roads! Have you ever ridden in a Bulldozer?",
        "fact": "Pushes dirt and clears roads!"
      },
      {
        "id": "excavator",
        "label": "Excavator",
        "emoji": "🚧",
        "color": "#FB5607",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Look! Here comes a Excavator! Digs deep with a giant bucket! Can you make the sound of a Excavator?",
        "fact": "Digs deep with a giant bucket!"
      },
      {
        "id": "dump-truck",
        "label": "Dump Truck",
        "emoji": "🚛",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Look! Here comes a Dump Truck! Tips sand and stones out! Where would you travel in this Dump Truck?",
        "fact": "Tips sand and stones out!"
      },
      {
        "id": "garbage-truck",
        "label": "Garbage Truck",
        "emoji": "🚛",
        "color": "#06D6A0",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Look! Here comes a Garbage Truck! Keeps our city streets clean! Have you ever ridden in a Garbage Truck?",
        "fact": "Keeps our city streets clean!"
      },
      {
        "id": "cement-mixer",
        "label": "Cement Mixer",
        "emoji": "🚚",
        "color": "#94A3B8",
        "motion": "spin",
        "sfx": "horn",
        "speak": "Look! Here comes a Cement Mixer! Spins drum to mix concrete! Can you make the sound of a Cement Mixer?",
        "fact": "Spins drum to mix concrete!"
      },
      {
        "id": "forklift",
        "label": "Forklift",
        "emoji": "🏗️",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Look! Here comes a Forklift! Lifts boxes in warehouses! Where would you travel in this Forklift?",
        "fact": "Lifts boxes in warehouses!"
      },
      {
        "id": "hot-air-balloon",
        "label": "Hot Air Balloon",
        "emoji": "🎈",
        "color": "#EC4899",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look! Here comes a Hot Air Balloon! Floats gently with colorful basket! Have you ever ridden in a Hot Air Balloon?",
        "fact": "Floats gently with colorful basket!"
      },
      {
        "id": "glider",
        "label": "Glider",
        "emoji": "🛩️",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look! Here comes a Glider! Soars silently on wind currents! Can you make the sound of a Glider?",
        "fact": "Soars silently on wind currents!"
      },
      {
        "id": "jet",
        "label": "Jet",
        "emoji": "🛩️",
        "color": "#4361EE",
        "motion": "zoom",
        "sfx": "plane",
        "speak": "Look! Here comes a Jet! Super fast supersonic flyer! Where would you travel in this Jet?",
        "fact": "Super fast supersonic flyer!"
      },
      {
        "id": "space-shuttle",
        "label": "Space Shuttle",
        "emoji": "🛸",
        "color": "#8338EC",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look! Here comes a Space Shuttle! Visits stars and space stations! Have you ever ridden in a Space Shuttle?",
        "fact": "Visits stars and space stations!"
      },
      {
        "id": "speedboat",
        "label": "Speedboat",
        "emoji": "🚤",
        "color": "#00BBF9",
        "motion": "zoom",
        "sfx": "splash",
        "speak": "Look! Here comes a Speedboat! Zips fast across waves! Can you make the sound of a Speedboat?",
        "fact": "Zips fast across waves!"
      },
      {
        "id": "canoe",
        "label": "Canoe",
        "emoji": "🛶",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Look! Here comes a Canoe! Paddle smoothly down a stream! Where would you travel in this Canoe?",
        "fact": "Paddle smoothly down a stream!"
      },
      {
        "id": "kayak",
        "label": "Kayak",
        "emoji": "🛶",
        "color": "#FF9F1C",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Look! Here comes a Kayak! Sleek river paddle boat! Have you ever ridden in a Kayak?",
        "fact": "Sleek river paddle boat!"
      },
      {
        "id": "ferry",
        "label": "Ferry",
        "emoji": "⛴️",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "horn",
        "speak": "Look! Here comes a Ferry! Carries people and cars over water! Can you make the sound of a Ferry?",
        "fact": "Carries people and cars over water!"
      },
      {
        "id": "yacht",
        "label": "Yacht",
        "emoji": "🛥️",
        "color": "#FFFFFF",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look! Here comes a Yacht! Sleek sailing pleasure boat! Where would you travel in this Yacht?",
        "fact": "Sleek sailing pleasure boat!"
      },
      {
        "id": "skateboard",
        "label": "Skateboard",
        "emoji": "🛹",
        "color": "#FF006E",
        "motion": "zoom",
        "sfx": "boing",
        "speak": "Look! Here comes a Skateboard! Roll and glide on four wheels! Have you ever ridden in a Skateboard?",
        "fact": "Roll and glide on four wheels!"
      },
      {
        "id": "roller-skates",
        "label": "Roller Skates",
        "emoji": "🛼",
        "color": "#EC4899",
        "motion": "zoom",
        "sfx": "sparkle",
        "speak": "Look! Here comes a Roller Skates! Spin and skate smoothly! Can you make the sound of a Roller Skates?",
        "fact": "Spin and skate smoothly!"
      },
      {
        "id": "cart",
        "label": "Cart",
        "emoji": "🛒",
        "color": "#4CC9F0",
        "motion": "zoom",
        "sfx": "pop",
        "speak": "Look! Here comes a Cart! Push along grocery aisles! Where would you travel in this Cart?",
        "fact": "Push along grocery aisles!"
      },
      {
        "id": "wheelbarrow",
        "label": "Wheelbarrow",
        "emoji": "🛠️",
        "color": "#38B000",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look! Here comes a Wheelbarrow! Carries garden soil and plants! Have you ever ridden in a Wheelbarrow?",
        "fact": "Carries garden soil and plants!"
      },
      {
        "id": "caravan",
        "label": "Caravan",
        "emoji": "🚐",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Look! Here comes a Caravan! Cozy home on wheels for trips! Can you make the sound of a Caravan?",
        "fact": "Cozy home on wheels for trips!"
      },
      {
        "id": "camper",
        "label": "Camper",
        "emoji": "🏕️",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Look! Here comes a Camper! Adventure camping van! Where would you travel in this Camper?",
        "fact": "Adventure camping van!"
      },
      {
        "id": "cable-car",
        "label": "Cable Car",
        "emoji": "🚡",
        "color": "#FF5E7E",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Look! Here comes a Cable Car! Glides up high mountain ropes! Have you ever ridden in a Cable Car?",
        "fact": "Glides up high mountain ropes!"
      },
      {
        "id": "snowmobile",
        "label": "Snowmobile",
        "emoji": "🛷",
        "color": "#00BBF9",
        "motion": "zoom",
        "sfx": "wind",
        "speak": "Look! Here comes a Snowmobile! Zips fast over snowy hills! Can you make the sound of a Snowmobile?",
        "fact": "Zips fast over snowy hills!"
      },
      {
        "id": "sled",
        "label": "Sled",
        "emoji": "🛷",
        "color": "#E63946",
        "motion": "zoom",
        "sfx": "wind",
        "speak": "Look! Here comes a Sled! Slides down white snow slopes! Where would you travel in this Sled?",
        "fact": "Slides down white snow slopes!"
      },
      {
        "id": "rickshaw",
        "label": "Rickshaw",
        "emoji": "🛺",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "bell",
        "speak": "Look! Here comes a Rickshaw! Pedal cycle rickshaw ride! Have you ever ridden in a Rickshaw?",
        "fact": "Pedal cycle rickshaw ride!"
      },
      {
        "id": "tonga",
        "label": "Tonga",
        "emoji": "🐎",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "neigh",
        "speak": "Look! Here comes a Tonga! Traditional horse-pulled cart! Can you make the sound of a Tonga?",
        "fact": "Traditional horse-pulled cart!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "actions",
    "title": "Action Verbs",
    "hindi_title": "क्रिया और हरकतें",
    "subtitle": "50 character motion actions to act & learn!",
    "icon": "🏃",
    "color": "#8338EC",
    "gradient": "linear-gradient(135deg, #8338EC 0%, #00BBF9 100%)",
    "badge": "50 Actions",
    "items": [
      {
        "id": "jumping",
        "label": "Jumping",
        "emoji": "🦘",
        "color": "#FF5E7E",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Let's learn the action: Jumping! Jump up high to the sky! Can you try Jumping with me right now?",
        "fact": "Jump up high to the sky!"
      },
      {
        "id": "clapping",
        "label": "Clapping",
        "emoji": "👏",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Clapping! Clap clap clap your hands! Do you enjoy Clapping when you play?",
        "fact": "Clap clap clap your hands!"
      },
      {
        "id": "sleeping",
        "label": "Sleeping",
        "emoji": "😴",
        "color": "#4361EE",
        "motion": "float",
        "sfx": "wind",
        "speak": "Let's learn the action: Sleeping! Shh! Close eyes and dream! Show me your happiest Sleeping move!",
        "fact": "Shh! Close eyes and dream!"
      },
      {
        "id": "eating",
        "label": "Eating",
        "emoji": "🍽️",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Let's learn the action: Eating! Chew yummy healthy food! Can you try Eating with me right now?",
        "fact": "Chew yummy healthy food!"
      },
      {
        "id": "drinking",
        "label": "Drinking",
        "emoji": "🥤",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Let's learn the action: Drinking! Sip fresh cool water! Do you enjoy Drinking when you play?",
        "fact": "Sip fresh cool water!"
      },
      {
        "id": "running",
        "label": "Running",
        "emoji": "🏃",
        "color": "#FB5607",
        "motion": "zoom",
        "sfx": "boing",
        "speak": "Let's learn the action: Running! Run fast on the playground! Show me your happiest Running move!",
        "fact": "Run fast on the playground!"
      },
      {
        "id": "walking",
        "label": "Walking",
        "emoji": "🚶",
        "color": "#3A86FF",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Let's learn the action: Walking! Step step step forward! Can you try Walking with me right now?",
        "fact": "Step step step forward!"
      },
      {
        "id": "dancing",
        "label": "Dancing",
        "emoji": "💃",
        "color": "#EC4899",
        "motion": "swing",
        "sfx": "drum",
        "speak": "Let's learn the action: Dancing! Dance happily to the beat! Do you enjoy Dancing when you play?",
        "fact": "Dance happily to the beat!"
      },
      {
        "id": "singing",
        "label": "Singing",
        "emoji": "🎤",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Let's learn the action: Singing! La la la! Sing a happy song! Show me your happiest Singing move!",
        "fact": "La la la! Sing a happy song!"
      },
      {
        "id": "laughing",
        "label": "Laughing",
        "emoji": "😄",
        "color": "#FFD166",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Laughing! Ha ha ha! Big happy laugh! Can you try Laughing with me right now?",
        "fact": "Ha ha ha! Big happy laugh!"
      },
      {
        "id": "smiling",
        "label": "Smiling",
        "emoji": "😊",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Smiling! Show your bright shiny smile! Do you enjoy Smiling when you play?",
        "fact": "Show your bright shiny smile!"
      },
      {
        "id": "crying",
        "label": "Crying",
        "emoji": "😢",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Let's learn the action: Crying! Gentle hugs dry tears! Show me your happiest Crying move!",
        "fact": "Gentle hugs dry tears!"
      },
      {
        "id": "reading",
        "label": "Reading",
        "emoji": "📖",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Reading! Read colorful story books! Can you try Reading with me right now?",
        "fact": "Read colorful story books!"
      },
      {
        "id": "writing",
        "label": "Writing",
        "emoji": "✍️",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Let's learn the action: Writing! Write neat ABCs and words! Do you enjoy Writing when you play?",
        "fact": "Write neat ABCs and words!"
      },
      {
        "id": "drawing",
        "label": "Drawing",
        "emoji": "🎨",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Drawing! Color and paint pretty art! Show me your happiest Drawing move!",
        "fact": "Color and paint pretty art!"
      },
      {
        "id": "painting",
        "label": "Painting",
        "emoji": "🖌️",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Painting! Brush bright colors on paper! Can you try Painting with me right now?",
        "fact": "Brush bright colors on paper!"
      },
      {
        "id": "swimming",
        "label": "Swimming",
        "emoji": "🏊",
        "color": "#00BBF9",
        "motion": "float",
        "sfx": "splash",
        "speak": "Let's learn the action: Swimming! Splash splash in the pool! Do you enjoy Swimming when you play?",
        "fact": "Splash splash in the pool!"
      },
      {
        "id": "flying",
        "label": "Flying",
        "emoji": "🕊️",
        "color": "#4CC9F0",
        "motion": "flap",
        "sfx": "wind",
        "speak": "Let's learn the action: Flying! Spread arms like a bird! Show me your happiest Flying move!",
        "fact": "Spread arms like a bird!"
      },
      {
        "id": "climbing",
        "label": "Climbing",
        "emoji": "🧗",
        "color": "#FB5607",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Let's learn the action: Climbing! Climb carefully up ladders! Can you try Climbing with me right now?",
        "fact": "Climb carefully up ladders!"
      },
      {
        "id": "sliding",
        "label": "Sliding",
        "emoji": "🛝",
        "color": "#06D6A0",
        "motion": "zoom",
        "sfx": "boing",
        "speak": "Let's learn the action: Sliding! Wheee! Zoom down the slide! Do you enjoy Sliding when you play?",
        "fact": "Wheee! Zoom down the slide!"
      },
      {
        "id": "swinging",
        "label": "Swinging",
        "emoji": "🎠",
        "color": "#EC4899",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Let's learn the action: Swinging! Swing high back and forth! Show me your happiest Swinging move!",
        "fact": "Swing high back and forth!"
      },
      {
        "id": "kicking",
        "label": "Kicking",
        "emoji": "⚽",
        "color": "#38B000",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Let's learn the action: Kicking! Kick the football into goal! Can you try Kicking with me right now?",
        "fact": "Kick the football into goal!"
      },
      {
        "id": "throwing",
        "label": "Throwing",
        "emoji": "🏀",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "boing",
        "speak": "Let's learn the action: Throwing! Toss the ball to your friend! Do you enjoy Throwing when you play?",
        "fact": "Toss the ball to your friend!"
      },
      {
        "id": "catching",
        "label": "Catching",
        "emoji": "⚾",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Let's learn the action: Catching! Catch with both hands! Show me your happiest Catching move!",
        "fact": "Catch with both hands!"
      },
      {
        "id": "bouncing",
        "label": "Bouncing",
        "emoji": "🏀",
        "color": "#FB5607",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Let's learn the action: Bouncing! Boing boing like a bouncy ball! Can you try Bouncing with me right now?",
        "fact": "Boing boing like a bouncy ball!"
      },
      {
        "id": "spinning",
        "label": "Spinning",
        "emoji": "🌀",
        "color": "#9B5DE5",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Let's learn the action: Spinning! Twirl gently round and round! Do you enjoy Spinning when you play?",
        "fact": "Twirl gently round and round!"
      },
      {
        "id": "stretching",
        "label": "Stretching",
        "emoji": "🙆",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Stretching! Reach tall up to the clouds! Show me your happiest Stretching move!",
        "fact": "Reach tall up to the clouds!"
      },
      {
        "id": "bending",
        "label": "Bending",
        "emoji": "🙇",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Let's learn the action: Bending! Bend down and touch your toes! Can you try Bending with me right now?",
        "fact": "Bend down and touch your toes!"
      },
      {
        "id": "waving",
        "label": "Waving",
        "emoji": "👋",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Waving! Wave hello to everyone! Do you enjoy Waving when you play?",
        "fact": "Wave hello to everyone!"
      },
      {
        "id": "hugging",
        "label": "Hugging",
        "emoji": "🤗",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Hugging! Warm big friendly hug! Show me your happiest Hugging move!",
        "fact": "Warm big friendly hug!"
      },
      {
        "id": "kissing",
        "label": "Kissing",
        "emoji": "😘",
        "color": "#FF006E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Kissing! Sweet flying kiss! Can you try Kissing with me right now?",
        "fact": "Sweet flying kiss!"
      },
      {
        "id": "winking",
        "label": "Winking",
        "emoji": "😉",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Let's learn the action: Winking! Blink one cheerful eye! Do you enjoy Winking when you play?",
        "fact": "Blink one cheerful eye!"
      },
      {
        "id": "blinking",
        "label": "Blinking",
        "emoji": "👀",
        "color": "#3A86FF",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Let's learn the action: Blinking! Blink blink both eyes! Show me your happiest Blinking move!",
        "fact": "Blink blink both eyes!"
      },
      {
        "id": "listening",
        "label": "Listening",
        "emoji": "👂",
        "color": "#F77F00",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Let's learn the action: Listening! Listen carefully to sounds! Can you try Listening with me right now?",
        "fact": "Listen carefully to sounds!"
      },
      {
        "id": "looking",
        "label": "Looking",
        "emoji": "🔭",
        "color": "#4361EE",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Looking! Look around and explore! Do you enjoy Looking when you play?",
        "fact": "Look around and explore!"
      },
      {
        "id": "smelling",
        "label": "Smelling",
        "emoji": "🌸",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Let's learn the action: Smelling! Smell a sweet garden flower! Show me your happiest Smelling move!",
        "fact": "Smell a sweet garden flower!"
      },
      {
        "id": "tasting",
        "label": "Tasting",
        "emoji": "🍦",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Let's learn the action: Tasting! Yum! Taste sweet ice cream! Can you try Tasting with me right now?",
        "fact": "Yum! Taste sweet ice cream!"
      },
      {
        "id": "touching",
        "label": "Touching",
        "emoji": "🤚",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Let's learn the action: Touching! Feel soft fur and smooth wood! Do you enjoy Touching when you play?",
        "fact": "Feel soft fur and smooth wood!"
      },
      {
        "id": "cooking",
        "label": "Cooking",
        "emoji": "🍳",
        "color": "#FB5607",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Let's learn the action: Cooking! Stir yummy soup in a pot! Show me your happiest Cooking move!",
        "fact": "Stir yummy soup in a pot!"
      },
      {
        "id": "baking",
        "label": "Baking",
        "emoji": "🧁",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "bell",
        "speak": "Let's learn the action: Baking! Bake sweet cupcakes! Can you try Baking with me right now?",
        "fact": "Bake sweet cupcakes!"
      },
      {
        "id": "cleaning",
        "label": "Cleaning",
        "emoji": "🧹",
        "color": "#2EC4B6",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Let's learn the action: Cleaning! Sweep and keep toys tidy! Do you enjoy Cleaning when you play?",
        "fact": "Sweep and keep toys tidy!"
      },
      {
        "id": "washing",
        "label": "Washing",
        "emoji": "🧼",
        "color": "#00BBF9",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Let's learn the action: Washing! Wash hands with bubbly soap! Show me your happiest Washing move!",
        "fact": "Wash hands with bubbly soap!"
      },
      {
        "id": "brushing",
        "label": "Brushing",
        "emoji": "🪥",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Brushing! Brush teeth morning and night! Can you try Brushing with me right now?",
        "fact": "Brush teeth morning and night!"
      },
      {
        "id": "combing",
        "label": "Combing",
        "emoji": "💇",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Let's learn the action: Combing! Comb hair neat and shiny! Do you enjoy Combing when you play?",
        "fact": "Comb hair neat and shiny!"
      },
      {
        "id": "sitting",
        "label": "Sitting",
        "emoji": "🪑",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Let's learn the action: Sitting! Sit neatly on your chair! Show me your happiest Sitting move!",
        "fact": "Sit neatly on your chair!"
      },
      {
        "id": "standing",
        "label": "Standing",
        "emoji": "🧍",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Let's learn the action: Standing! Stand straight and tall! Can you try Standing with me right now?",
        "fact": "Stand straight and tall!"
      },
      {
        "id": "marching",
        "label": "Marching",
        "emoji": "🥁",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "drum",
        "speak": "Let's learn the action: Marching! Left, right, left! March in line! Do you enjoy Marching when you play?",
        "fact": "Left, right, left! March in line!"
      },
      {
        "id": "hopping",
        "label": "Hopping",
        "emoji": "🐸",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "frog",
        "speak": "Let's learn the action: Hopping! Hop on one foot like a frog! Show me your happiest Hopping move!",
        "fact": "Hop on one foot like a frog!"
      },
      {
        "id": "skipping",
        "label": "Skipping",
        "emoji": "🪢",
        "color": "#FF5E7E",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Let's learn the action: Skipping! Jump over the spinning rope! Can you try Skipping with me right now?",
        "fact": "Jump over the spinning rope!"
      },
      {
        "id": "cheering",
        "label": "Cheering",
        "emoji": "🎉",
        "color": "#FFB703",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Let's learn the action: Cheering! Hooray! Shout and celebrate! Do you enjoy Cheering when you play?",
        "fact": "Hooray! Shout and celebrate!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "music",
    "title": "Musical Instruments",
    "hindi_title": "संगीत वाद्ययंत्र",
    "subtitle": "50 instruments with live musical notes!",
    "icon": "🎸",
    "color": "#F59E0B",
    "gradient": "linear-gradient(135deg, #F59E0B 0%, #FF006E 100%)",
    "badge": "50 Sounds",
    "items": [
      {
        "id": "tabla",
        "label": "Tabla",
        "emoji": "🥁",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "tabla",
        "speak": "Listen to the Tabla! Dha dhin dhin dha! Classical Indian drums! Do you like the musical sound of the Tabla?",
        "fact": "Dha dhin dhin dha! Classical Indian drums!"
      },
      {
        "id": "guitar",
        "label": "Guitar",
        "emoji": "🎸",
        "color": "#E63946",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Listen to the Guitar! Strum strum! Six musical strings! Can you pretend to play the Guitar with your hands?",
        "fact": "Strum strum! Six musical strings!"
      },
      {
        "id": "piano",
        "label": "Piano",
        "emoji": "🎹",
        "color": "#1E1B4B",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Listen to the Piano! Press black and white keys! Should we dance to the Piano?",
        "fact": "Press black and white keys!"
      },
      {
        "id": "drum",
        "label": "Drum",
        "emoji": "🥁",
        "color": "#FF5E7E",
        "motion": "jump",
        "sfx": "drum",
        "speak": "Listen to the Drum! Boom boom! Keeps the rhythm! Do you like the musical sound of the Drum?",
        "fact": "Boom boom! Keeps the rhythm!"
      },
      {
        "id": "flute",
        "label": "Flute",
        "emoji": "🪈",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "flute",
        "speak": "Listen to the Flute! Sweet bamboo bansuri melody! Can you pretend to play the Flute with your hands?",
        "fact": "Sweet bamboo bansuri melody!"
      },
      {
        "id": "violin",
        "label": "Violin",
        "emoji": "🎻",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Listen to the Violin! Bow plays sweet singing strings! Should we dance to the Violin?",
        "fact": "Bow plays sweet singing strings!"
      },
      {
        "id": "trumpet",
        "label": "Trumpet",
        "emoji": "🎺",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "trumpet",
        "speak": "Listen to the Trumpet! Ta-da! Shiny brass horn! Do you like the musical sound of the Trumpet?",
        "fact": "Ta-da! Shiny brass horn!"
      },
      {
        "id": "saxophone",
        "label": "Saxophone",
        "emoji": "🎷",
        "color": "#F59E0B",
        "motion": "swing",
        "sfx": "trumpet",
        "speak": "Listen to the Saxophone! Smooth jazzy curved horn! Can you pretend to play the Saxophone with your hands?",
        "fact": "Smooth jazzy curved horn!"
      },
      {
        "id": "harmonium",
        "label": "Harmonium",
        "emoji": "🎹",
        "color": "#DDA15E",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Listen to the Harmonium! Pump and play sweet Indian notes! Should we dance to the Harmonium?",
        "fact": "Pump and play sweet Indian notes!"
      },
      {
        "id": "sitar",
        "label": "Sitar",
        "emoji": "🪕",
        "color": "#FF9F1C",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Listen to the Sitar! Rich shimmering classical strings! Do you like the musical sound of the Sitar?",
        "fact": "Rich shimmering classical strings!"
      },
      {
        "id": "tambourine",
        "label": "Tambourine",
        "emoji": "🪘",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Listen to the Tambourine! Jingle jingle shake in your hand! Can you pretend to play the Tambourine with your hands?",
        "fact": "Jingle jingle shake in your hand!"
      },
      {
        "id": "maracas",
        "label": "Maracas",
        "emoji": "🪇",
        "color": "#FFD166",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Listen to the Maracas! Cha cha cha! Shake colorful shakers! Should we dance to the Maracas?",
        "fact": "Cha cha cha! Shake colorful shakers!"
      },
      {
        "id": "xylophone",
        "label": "Xylophone",
        "emoji": "🎶",
        "color": "#EC4899",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Listen to the Xylophone! Ding dong! Rainbow wooden bars! Do you like the musical sound of the Xylophone?",
        "fact": "Ding dong! Rainbow wooden bars!"
      },
      {
        "id": "bell",
        "label": "Bell",
        "emoji": "🔔",
        "color": "#FFB703",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Listen to the Bell! Ting-a-ling! Clear ringing chime! Can you pretend to play the Bell with your hands?",
        "fact": "Ting-a-ling! Clear ringing chime!"
      },
      {
        "id": "cymbals",
        "label": "Cymbals",
        "emoji": "🥁",
        "color": "#CBD5E1",
        "motion": "jump",
        "sfx": "bell",
        "speak": "Listen to the Cymbals! Crash! Two shiny metal plates! Should we dance to the Cymbals?",
        "fact": "Crash! Two shiny metal plates!"
      },
      {
        "id": "harp",
        "label": "Harp",
        "emoji": "🪕",
        "color": "#9B5DE5",
        "motion": "float",
        "sfx": "guitar",
        "speak": "Listen to the Harp! Pluck gentle angel strings! Do you like the musical sound of the Harp?",
        "fact": "Pluck gentle angel strings!"
      },
      {
        "id": "accordion",
        "label": "Accordion",
        "emoji": "🪗",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "piano",
        "speak": "Listen to the Accordion! Squeeze in and out to play! Can you pretend to play the Accordion with your hands?",
        "fact": "Squeeze in and out to play!"
      },
      {
        "id": "banjo",
        "label": "Banjo",
        "emoji": "🪕",
        "color": "#F59E0B",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Listen to the Banjo! Happy twangy round strings! Should we dance to the Banjo?",
        "fact": "Happy twangy round strings!"
      },
      {
        "id": "ukulele",
        "label": "Ukulele",
        "emoji": "🎸",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "guitar",
        "speak": "Listen to the Ukulele! Cute mini four-string guitar! Do you like the musical sound of the Ukulele?",
        "fact": "Cute mini four-string guitar!"
      },
      {
        "id": "keyboard",
        "label": "Keyboard",
        "emoji": "🎹",
        "color": "#3A86FF",
        "motion": "pulse",
        "sfx": "piano",
        "speak": "Listen to the Keyboard! Electronic music keys! Can you pretend to play the Keyboard with your hands?",
        "fact": "Electronic music keys!"
      },
      {
        "id": "clarinet",
        "label": "Clarinet",
        "emoji": "🪈",
        "color": "#1E1B4B",
        "motion": "swing",
        "sfx": "flute",
        "speak": "Listen to the Clarinet! Smooth woodwind pipe! Should we dance to the Clarinet?",
        "fact": "Smooth woodwind pipe!"
      },
      {
        "id": "oboe",
        "label": "Oboe",
        "emoji": "🪈",
        "color": "#6F4E37",
        "motion": "swing",
        "sfx": "flute",
        "speak": "Listen to the Oboe! Sweet double-reed pipe! Do you like the musical sound of the Oboe?",
        "fact": "Sweet double-reed pipe!"
      },
      {
        "id": "tuba",
        "label": "Tuba",
        "emoji": "🎺",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "horn",
        "speak": "Listen to the Tuba! Deep big low brass horn! Can you pretend to play the Tuba with your hands?",
        "fact": "Deep big low brass horn!"
      },
      {
        "id": "trombone",
        "label": "Trombone",
        "emoji": "🎺",
        "color": "#FB5607",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Listen to the Trombone! Sliding brass horn! Should we dance to the Trombone?",
        "fact": "Sliding brass horn!"
      },
      {
        "id": "french-horn",
        "label": "French Horn",
        "emoji": "📯",
        "color": "#F59E0B",
        "motion": "spin",
        "sfx": "trumpet",
        "speak": "Listen to the French Horn! Coiled golden brass horn! Do you like the musical sound of the French Horn?",
        "fact": "Coiled golden brass horn!"
      },
      {
        "id": "cello",
        "label": "Cello",
        "emoji": "🎻",
        "color": "#8D5524",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Listen to the Cello! Big warm singing string instrument! Can you pretend to play the Cello with your hands?",
        "fact": "Big warm singing string instrument!"
      },
      {
        "id": "double-bass",
        "label": "Double Bass",
        "emoji": "🎻",
        "color": "#6F4E37",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Listen to the Double Bass! Giant deep string instrument! Should we dance to the Double Bass?",
        "fact": "Giant deep string instrument!"
      },
      {
        "id": "mandolin",
        "label": "Mandolin",
        "emoji": "🪕",
        "color": "#FF9F1C",
        "motion": "wiggle",
        "sfx": "guitar",
        "speak": "Listen to the Mandolin! Little pear-shaped string instrument! Do you like the musical sound of the Mandolin?",
        "fact": "Little pear-shaped string instrument!"
      },
      {
        "id": "veena",
        "label": "Veena",
        "emoji": "🪕",
        "color": "#FFB703",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Listen to the Veena! Ancient Indian goddess instrument! Can you pretend to play the Veena with your hands?",
        "fact": "Ancient Indian goddess instrument!"
      },
      {
        "id": "sarangi",
        "label": "Sarangi",
        "emoji": "🎻",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Listen to the Sarangi! Expressive bowed Indian strings! Should we dance to the Sarangi?",
        "fact": "Expressive bowed Indian strings!"
      },
      {
        "id": "dholak",
        "label": "Dholak",
        "emoji": "🪘",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "tabla",
        "speak": "Listen to the Dholak! Festive two-sided folk drum! Do you like the musical sound of the Dholak?",
        "fact": "Festive two-sided folk drum!"
      },
      {
        "id": "dhol",
        "label": "Dhol",
        "emoji": "🥁",
        "color": "#E63946",
        "motion": "jump",
        "sfx": "drum",
        "speak": "Listen to the Dhol! Loud joyful festival drum! Can you pretend to play the Dhol with your hands?",
        "fact": "Loud joyful festival drum!"
      },
      {
        "id": "mridangam",
        "label": "Mridangam",
        "emoji": "🪘",
        "color": "#DDA15E",
        "motion": "bounce",
        "sfx": "tabla",
        "speak": "Listen to the Mridangam! South Indian classical drum! Should we dance to the Mridangam?",
        "fact": "South Indian classical drum!"
      },
      {
        "id": "damru",
        "label": "Damru",
        "emoji": "⏳",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "tabla",
        "speak": "Listen to the Damru! Little spin-shake hand drum! Do you like the musical sound of the Damru?",
        "fact": "Little spin-shake hand drum!"
      },
      {
        "id": "shehnai",
        "label": "Shehnai",
        "emoji": "🎺",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "flute",
        "speak": "Listen to the Shehnai! Joyful Indian wedding pipe! Can you pretend to play the Shehnai with your hands?",
        "fact": "Joyful Indian wedding pipe!"
      },
      {
        "id": "santoor",
        "label": "Santoor",
        "emoji": "🎹",
        "color": "#9B5DE5",
        "motion": "wiggle",
        "sfx": "piano",
        "speak": "Listen to the Santoor! Hammered shimmering strings! Should we dance to the Santoor?",
        "fact": "Hammered shimmering strings!"
      },
      {
        "id": "bongo",
        "label": "Bongo",
        "emoji": "🪘",
        "color": "#2EC4B6",
        "motion": "bounce",
        "sfx": "tabla",
        "speak": "Listen to the Bongo! Twin small hand drums! Do you like the musical sound of the Bongo?",
        "fact": "Twin small hand drums!"
      },
      {
        "id": "conga",
        "label": "Conga",
        "emoji": "🪘",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "drum",
        "speak": "Listen to the Conga! Tall rhythmic hand drum! Can you pretend to play the Conga with your hands?",
        "fact": "Tall rhythmic hand drum!"
      },
      {
        "id": "triangle",
        "label": "Triangle",
        "emoji": "🔺",
        "color": "#CBD5E1",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Listen to the Triangle! Ting! Three-sided metal chime! Should we dance to the Triangle?",
        "fact": "Ting! Three-sided metal chime!"
      },
      {
        "id": "gong",
        "label": "Gong",
        "emoji": "🟡",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Listen to the Gong! Deep echoing golden disc! Do you like the musical sound of the Gong?",
        "fact": "Deep echoing golden disc!"
      },
      {
        "id": "chimes",
        "label": "Chimes",
        "emoji": "🎐",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Listen to the Chimes! Sparkling hanging wind bells! Can you pretend to play the Chimes with your hands?",
        "fact": "Sparkling hanging wind bells!"
      },
      {
        "id": "bagpipes",
        "label": "Bagpipes",
        "emoji": "🎶",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "flute",
        "speak": "Listen to the Bagpipes! Scottish puffing music pipes! Should we dance to the Bagpipes?",
        "fact": "Scottish puffing music pipes!"
      },
      {
        "id": "harmonica",
        "label": "Harmonica",
        "emoji": "🎶",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "flute",
        "speak": "Listen to the Harmonica! Pocket mouth organ! Do you like the musical sound of the Harmonica?",
        "fact": "Pocket mouth organ!"
      },
      {
        "id": "recorder",
        "label": "Recorder",
        "emoji": "🪈",
        "color": "#FF85A1",
        "motion": "swing",
        "sfx": "flute",
        "speak": "Listen to the Recorder! Easy school wind flute! Can you pretend to play the Recorder with your hands?",
        "fact": "Easy school wind flute!"
      },
      {
        "id": "kazoo",
        "label": "Kazoo",
        "emoji": "🎶",
        "color": "#FFEE32",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Listen to the Kazoo! Hum a funny buzzing tune! Should we dance to the Kazoo?",
        "fact": "Hum a funny buzzing tune!"
      },
      {
        "id": "castanets",
        "label": "Castanets",
        "emoji": "🐚",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Listen to the Castanets! Click clack wooden clappers! Do you like the musical sound of the Castanets?",
        "fact": "Click clack wooden clappers!"
      },
      {
        "id": "whistle",
        "label": "Whistle",
        "emoji": "😙",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "chirp",
        "speak": "Listen to the Whistle! Tweet! Referee sports whistle! Can you pretend to play the Whistle with your hands?",
        "fact": "Tweet! Referee sports whistle!"
      },
      {
        "id": "metronome",
        "label": "Metronome",
        "emoji": "⏱️",
        "color": "#6F4E37",
        "motion": "swing",
        "sfx": "clock",
        "speak": "Listen to the Metronome! Tick tock! Keeps steady tempo! Should we dance to the Metronome?",
        "fact": "Tick tock! Keeps steady tempo!"
      },
      {
        "id": "microphone",
        "label": "Microphone",
        "emoji": "🎤",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Listen to the Microphone! Amplifies your singing voice! Do you like the musical sound of the Microphone?",
        "fact": "Amplifies your singing voice!"
      },
      {
        "id": "gramophone",
        "label": "Gramophone",
        "emoji": "📻",
        "color": "#A98467",
        "motion": "spin",
        "sfx": "piano",
        "speak": "Listen to the Gramophone! Classic spinning music horn! Can you pretend to play the Gramophone with your hands?",
        "fact": "Classic spinning music horn!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "weather",
    "title": "Weather & Nature",
    "hindi_title": "मौसम और प्रकृति",
    "subtitle": "50 natural wonders with rain, wind & thunder!",
    "icon": "⛈️",
    "color": "#00BBF9",
    "gradient": "linear-gradient(135deg, #00BBF9 0%, #4361EE 100%)",
    "badge": "50 Nature",
    "items": [
      {
        "id": "rain",
        "label": "Rain",
        "emoji": "🌧️",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "rain",
        "speak": "Look at nature's wonder: Rain! Pitter patter rain drops! Have you ever seen Rain outside your window?",
        "fact": "Pitter patter rain drops!"
      },
      {
        "id": "thunder",
        "label": "Thunder",
        "emoji": "⛈️",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "thunder",
        "speak": "Look at nature's wonder: Thunder! Boom rumble in storm clouds! How does Thunder make you feel?",
        "fact": "Boom rumble in storm clouds!"
      },
      {
        "id": "wind",
        "label": "Wind",
        "emoji": "💨",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Wind! Whoosh! Cool blowing breeze! Isn't Wind magical in nature?",
        "fact": "Whoosh! Cool blowing breeze!"
      },
      {
        "id": "ocean-waves",
        "label": "Ocean Waves",
        "emoji": "🌊",
        "color": "#00BBF9",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look at nature's wonder: Ocean Waves! Splash! Rolling blue sea waves! Have you ever seen Ocean Waves outside your window?",
        "fact": "Splash! Rolling blue sea waves!"
      },
      {
        "id": "sunshine",
        "label": "Sunshine",
        "emoji": "☀️",
        "color": "#FFB703",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Sunshine! Bright warm sunny day! How does Sunshine make you feel?",
        "fact": "Bright warm sunny day!"
      },
      {
        "id": "rainbow",
        "label": "Rainbow",
        "emoji": "🌈",
        "color": "#FF5E7E",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Rainbow! Seven bright colors in the sky! Isn't Rainbow magical in nature?",
        "fact": "Seven bright colors in the sky!"
      },
      {
        "id": "cloud",
        "label": "Cloud",
        "emoji": "☁️",
        "color": "#CBD5E1",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Cloud! Soft white cotton clouds! Have you ever seen Cloud outside your window?",
        "fact": "Soft white cotton clouds!"
      },
      {
        "id": "lightning",
        "label": "Lightning",
        "emoji": "⚡",
        "color": "#FFEE32",
        "motion": "pulse",
        "sfx": "thunder",
        "speak": "Look at nature's wonder: Lightning! Bright zigzag flash in sky! How does Lightning make you feel?",
        "fact": "Bright zigzag flash in sky!"
      },
      {
        "id": "snow",
        "label": "Snow",
        "emoji": "❄️",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Snow! Soft chilly white snowflakes! Isn't Snow magical in nature?",
        "fact": "Soft chilly white snowflakes!"
      },
      {
        "id": "snowman",
        "label": "Snowman",
        "emoji": "☃️",
        "color": "#FFFFFF",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Snowman! Frosty carrot-nose friend! Have you ever seen Snowman outside your window?",
        "fact": "Frosty carrot-nose friend!"
      },
      {
        "id": "hail",
        "label": "Hail",
        "emoji": "🧊",
        "color": "#4CC9F0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look at nature's wonder: Hail! Tiny bouncing ice balls! How does Hail make you feel?",
        "fact": "Tiny bouncing ice balls!"
      },
      {
        "id": "fog",
        "label": "Fog",
        "emoji": "🌫️",
        "color": "#94A3B8",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Fog! Misty cloud blanket near ground! Isn't Fog magical in nature?",
        "fact": "Misty cloud blanket near ground!"
      },
      {
        "id": "mist",
        "label": "Mist",
        "emoji": "🌫️",
        "color": "#CBD5E1",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Mist! Light cool morning haze! Have you ever seen Mist outside your window?",
        "fact": "Light cool morning haze!"
      },
      {
        "id": "storm",
        "label": "Storm",
        "emoji": "🌩️",
        "color": "#3F37C9",
        "motion": "wiggle",
        "sfx": "thunder",
        "speak": "Look at nature's wonder: Storm! Wind, rain, and thunder together! How does Storm make you feel?",
        "fact": "Wind, rain, and thunder together!"
      },
      {
        "id": "tornado",
        "label": "Tornado",
        "emoji": "🌪️",
        "color": "#64748B",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Tornado! Fast spinning funnel wind! Isn't Tornado magical in nature?",
        "fact": "Fast spinning funnel wind!"
      },
      {
        "id": "cyclone",
        "label": "Cyclone",
        "emoji": "🌀",
        "color": "#4361EE",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Cyclone! Giant swirling sea storm! Have you ever seen Cyclone outside your window?",
        "fact": "Giant swirling sea storm!"
      },
      {
        "id": "breeze",
        "label": "Breeze",
        "emoji": "🍃",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Breeze! Gentle cooling leaf wind! How does Breeze make you feel?",
        "fact": "Gentle cooling leaf wind!"
      },
      {
        "id": "dew",
        "label": "Dew",
        "emoji": "💧",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "splash",
        "speak": "Look at nature's wonder: Dew! Tiny morning drops on grass! Isn't Dew magical in nature?",
        "fact": "Tiny morning drops on grass!"
      },
      {
        "id": "frost",
        "label": "Frost",
        "emoji": "❄️",
        "color": "#E0F2FE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Frost! Sparkling icy morning coat! Have you ever seen Frost outside your window?",
        "fact": "Sparkling icy morning coat!"
      },
      {
        "id": "icicle",
        "label": "Icicle",
        "emoji": "🧊",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Icicle! Hanging pointy ice crystal! How does Icicle make you feel?",
        "fact": "Hanging pointy ice crystal!"
      },
      {
        "id": "sunrise",
        "label": "Sunrise",
        "emoji": "🌅",
        "color": "#FB5607",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Sunrise! Golden morning sun wakes up! Isn't Sunrise magical in nature?",
        "fact": "Golden morning sun wakes up!"
      },
      {
        "id": "sunset",
        "label": "Sunset",
        "emoji": "🌇",
        "color": "#FF5E7E",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Sunset! Orange pink evening sky! Have you ever seen Sunset outside your window?",
        "fact": "Orange pink evening sky!"
      },
      {
        "id": "moonlight",
        "label": "Moonlight",
        "emoji": "🌕",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Moonlight! Soft glowing full moon night! How does Moonlight make you feel?",
        "fact": "Soft glowing full moon night!"
      },
      {
        "id": "starry-sky",
        "label": "Starry Sky",
        "emoji": "🌌",
        "color": "#3F37C9",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Starry Sky! Twinkling stars at night! Isn't Starry Sky magical in nature?",
        "fact": "Twinkling stars at night!"
      },
      {
        "id": "eclipse",
        "label": "Eclipse",
        "emoji": "🌑",
        "color": "#1E1B4B",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Eclipse! Sun and moon play hide-and-seek! Have you ever seen Eclipse outside your window?",
        "fact": "Sun and moon play hide-and-seek!"
      },
      {
        "id": "meteor",
        "label": "Meteor",
        "emoji": "☄️",
        "color": "#FFB703",
        "motion": "zoom",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Meteor! Shooting star across night sky! How does Meteor make you feel?",
        "fact": "Shooting star across night sky!"
      },
      {
        "id": "waterfall",
        "label": "Waterfall",
        "emoji": "🌊",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Look at nature's wonder: Waterfall! Water tumbling down tall rocks! Isn't Waterfall magical in nature?",
        "fact": "Water tumbling down tall rocks!"
      },
      {
        "id": "river",
        "label": "River",
        "emoji": "🏞️",
        "color": "#3A86FF",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Look at nature's wonder: River! Flowing fresh water stream! Have you ever seen River outside your window?",
        "fact": "Flowing fresh water stream!"
      },
      {
        "id": "lake",
        "label": "Lake",
        "emoji": "🏞️",
        "color": "#2EC4B6",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look at nature's wonder: Lake! Calm blue water surrounded by land! How does Lake make you feel?",
        "fact": "Calm blue water surrounded by land!"
      },
      {
        "id": "pond",
        "label": "Pond",
        "emoji": "🪷",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "frog",
        "speak": "Look at nature's wonder: Pond! Little home for frogs and lilies! Isn't Pond magical in nature?",
        "fact": "Little home for frogs and lilies!"
      },
      {
        "id": "mountain",
        "label": "Mountain",
        "emoji": "🏔️",
        "color": "#64748B",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Mountain! Tall rocky peak touching clouds! Have you ever seen Mountain outside your window?",
        "fact": "Tall rocky peak touching clouds!"
      },
      {
        "id": "hill",
        "label": "Hill",
        "emoji": "⛰️",
        "color": "#38B000",
        "motion": "bounce",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Hill! Green grassy little mountain! How does Hill make you feel?",
        "fact": "Green grassy little mountain!"
      },
      {
        "id": "valley",
        "label": "Valley",
        "emoji": "🏞️",
        "color": "#52B788",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Valley! Green land between two hills! Isn't Valley magical in nature?",
        "fact": "Green land between two hills!"
      },
      {
        "id": "volcano",
        "label": "Volcano",
        "emoji": "🌋",
        "color": "#E63946",
        "motion": "jump",
        "sfx": "thunder",
        "speak": "Look at nature's wonder: Volcano! Fiery mountain with warm lava! Have you ever seen Volcano outside your window?",
        "fact": "Fiery mountain with warm lava!"
      },
      {
        "id": "island",
        "label": "Island",
        "emoji": "🏝️",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "splash",
        "speak": "Look at nature's wonder: Island! Sunny land surrounded by ocean! How does Island make you feel?",
        "fact": "Sunny land surrounded by ocean!"
      },
      {
        "id": "beach",
        "label": "Beach",
        "emoji": "🏖️",
        "color": "#FFD166",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Look at nature's wonder: Beach! Golden sand meets sea waves! Isn't Beach magical in nature?",
        "fact": "Golden sand meets sea waves!"
      },
      {
        "id": "desert",
        "label": "Desert",
        "emoji": "🏜️",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Desert! Warm sunny sand dunes! Have you ever seen Desert outside your window?",
        "fact": "Warm sunny sand dunes!"
      },
      {
        "id": "forest",
        "label": "Forest",
        "emoji": "🌲",
        "color": "#2D6A4F",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Look at nature's wonder: Forest! Many tall trees and animals! How does Forest make you feel?",
        "fact": "Many tall trees and animals!"
      },
      {
        "id": "jungle",
        "label": "Jungle",
        "emoji": "🌴",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "roar",
        "speak": "Look at nature's wonder: Jungle! Lush wild tropical woods! Isn't Jungle magical in nature?",
        "fact": "Lush wild tropical woods!"
      },
      {
        "id": "meadow",
        "label": "Meadow",
        "emoji": "🌼",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "buzz",
        "speak": "Look at nature's wonder: Meadow! Open green field with flowers! Have you ever seen Meadow outside your window?",
        "fact": "Open green field with flowers!"
      },
      {
        "id": "glacier",
        "label": "Glacier",
        "emoji": "🧊",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Glacier! Giant slow-moving river of ice! How does Glacier make you feel?",
        "fact": "Giant slow-moving river of ice!"
      },
      {
        "id": "geyser",
        "label": "Geyser",
        "emoji": "⛲",
        "color": "#00BBF9",
        "motion": "jump",
        "sfx": "splash",
        "speak": "Look at nature's wonder: Geyser! Hot water spraying high up! Isn't Geyser magical in nature?",
        "fact": "Hot water spraying high up!"
      },
      {
        "id": "flood",
        "label": "Flood",
        "emoji": "🌊",
        "color": "#3A86FF",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Look at nature's wonder: Flood! Lots of overflowing rain water! Have you ever seen Flood outside your window?",
        "fact": "Lots of overflowing rain water!"
      },
      {
        "id": "drought",
        "label": "Drought",
        "emoji": "🌵",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Drought! Very dry sunny weather! How does Drought make you feel?",
        "fact": "Very dry sunny weather!"
      },
      {
        "id": "spring",
        "label": "Spring",
        "emoji": "🌸",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "chirp",
        "speak": "Look at nature's wonder: Spring! Flowers bloom and birds sing! Isn't Spring magical in nature?",
        "fact": "Flowers bloom and birds sing!"
      },
      {
        "id": "summer",
        "label": "Summer",
        "emoji": "☀️",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Summer! Sunny warm mango & ice cream time! Have you ever seen Summer outside your window?",
        "fact": "Sunny warm mango & ice cream time!"
      },
      {
        "id": "monsoon",
        "label": "Monsoon",
        "emoji": "☔",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "rain",
        "speak": "Look at nature's wonder: Monsoon! Happy rainy paper-boat season! How does Monsoon make you feel?",
        "fact": "Happy rainy paper-boat season!"
      },
      {
        "id": "autumn",
        "label": "Autumn",
        "emoji": "🍂",
        "color": "#FB5607",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Autumn! Golden leaves gently fall down! Isn't Autumn magical in nature?",
        "fact": "Golden leaves gently fall down!"
      },
      {
        "id": "winter",
        "label": "Winter",
        "emoji": "🧣",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Look at nature's wonder: Winter! Cozy sweaters and hot soup time! Have you ever seen Winter outside your window?",
        "fact": "Cozy sweaters and hot soup time!"
      },
      {
        "id": "aurora",
        "label": "Aurora",
        "emoji": "🌌",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Look at nature's wonder: Aurora! Dancing green lights in polar sky! How does Aurora make you feel?",
        "fact": "Dancing green lights in polar sky!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "household",
    "title": "Household Objects",
    "hindi_title": "घर की वस्तुएँ",
    "subtitle": "50 everyday home items with real sounds!",
    "icon": "⏰",
    "color": "#2EC4B6",
    "gradient": "linear-gradient(135deg, #2EC4B6 0%, #9B5DE5 100%)",
    "badge": "50 Home",
    "items": [
      {
        "id": "clock",
        "label": "Clock",
        "emoji": "⏰",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "clock",
        "speak": "Look around your home, this is a Clock! Tick tock! Wakes us up on time! Can you spot a Clock in your house right now?",
        "fact": "Tick tock! Wakes us up on time!"
      },
      {
        "id": "fan",
        "label": "Fan",
        "emoji": "🌀",
        "color": "#00BBF9",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Look around your home, this is a Fan! Whirrr! Keeps the room cool! Do you know how we use a Fan?",
        "fact": "Whirrr! Keeps the room cool!"
      },
      {
        "id": "telephone",
        "label": "Telephone",
        "emoji": "☎️",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Look around your home, this is a Telephone! Ring ring! Talk to Grandma! Can you show me where the Telephone is kept?",
        "fact": "Ring ring! Talk to Grandma!"
      },
      {
        "id": "doorbell",
        "label": "Doorbell",
        "emoji": "🔔",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "doorbell",
        "speak": "Look around your home, this is a Doorbell! Ding dong! Someone is at the door! Can you spot a Doorbell in your house right now?",
        "fact": "Ding dong! Someone is at the door!"
      },
      {
        "id": "sofa",
        "label": "Sofa",
        "emoji": "🛋️",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look around your home, this is a Sofa! Soft cozy couch for the family! Do you know how we use a Sofa?",
        "fact": "Soft cozy couch for the family!"
      },
      {
        "id": "bed",
        "label": "Bed",
        "emoji": "🛏️",
        "color": "#9B5DE5",
        "motion": "float",
        "sfx": "pop",
        "speak": "Look around your home, this is a Bed! Warm comfy place to sleep! Can you show me where the Bed is kept?",
        "fact": "Warm comfy place to sleep!"
      },
      {
        "id": "pillow",
        "label": "Pillow",
        "emoji": "🛏️",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look around your home, this is a Pillow! Fluffy cloud for your head! Can you spot a Pillow in your house right now?",
        "fact": "Fluffy cloud for your head!"
      },
      {
        "id": "blanket",
        "label": "Blanket",
        "emoji": "🧶",
        "color": "#EC4899",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look around your home, this is a Blanket! Keeps you warm at night! Do you know how we use a Blanket?",
        "fact": "Keeps you warm at night!"
      },
      {
        "id": "table",
        "label": "Table",
        "emoji": "🪑",
        "color": "#A98467",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look around your home, this is a Table! Flat wooden top for meals! Can you show me where the Table is kept?",
        "fact": "Flat wooden top for meals!"
      },
      {
        "id": "lamp",
        "label": "Lamp",
        "emoji": "💡",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look around your home, this is a Lamp! Lights up your reading corner! Can you spot a Lamp in your house right now?",
        "fact": "Lights up your reading corner!"
      },
      {
        "id": "bulb",
        "label": "Bulb",
        "emoji": "💡",
        "color": "#FFEE32",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look around your home, this is a Bulb! Bright glowing electric bulb! Do you know how we use a Bulb?",
        "fact": "Bright glowing electric bulb!"
      },
      {
        "id": "television",
        "label": "Television",
        "emoji": "📺",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look around your home, this is a Television! Big screen for cartoons and learning! Can you show me where the Television is kept?",
        "fact": "Big screen for cartoons and learning!"
      },
      {
        "id": "remote",
        "label": "Remote",
        "emoji": "📱",
        "color": "#64748B",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look around your home, this is a Remote! Click to change channels! Can you spot a Remote in your house right now?",
        "fact": "Click to change channels!"
      },
      {
        "id": "refrigerator",
        "label": "Refrigerator",
        "emoji": "🧊",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Look around your home, this is a Refrigerator! Keeps milk, fruits, and ice cool! Do you know how we use a Refrigerator?",
        "fact": "Keeps milk, fruits, and ice cool!"
      },
      {
        "id": "washing-machine",
        "label": "Washing Machine",
        "emoji": "🫧",
        "color": "#00BBF9",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Look around your home, this is a Washing Machine! Swish swish! Washes dirty clothes! Can you show me where the Washing Machine is kept?",
        "fact": "Swish swish! Washes dirty clothes!"
      },
      {
        "id": "microwave",
        "label": "Microwave",
        "emoji": "♨️",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Look around your home, this is a Microwave! Ding! Warms food quickly! Can you spot a Microwave in your house right now?",
        "fact": "Ding! Warms food quickly!"
      },
      {
        "id": "toaster",
        "label": "Toaster",
        "emoji": "🍞",
        "color": "#DDA15E",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Look around your home, this is a Toaster! Pop! Makes crispy golden toast! Do you know how we use a Toaster?",
        "fact": "Pop! Makes crispy golden toast!"
      },
      {
        "id": "kettle",
        "label": "Kettle",
        "emoji": "🫖",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Look around your home, this is a Kettle! Whistles when water boils! Can you show me where the Kettle is kept?",
        "fact": "Whistles when water boils!"
      },
      {
        "id": "mixer",
        "label": "Mixer",
        "emoji": "🥤",
        "color": "#06D6A0",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Look around your home, this is a Mixer! Blends yummy fruit milkshakes! Can you spot a Mixer in your house right now?",
        "fact": "Blends yummy fruit milkshakes!"
      },
      {
        "id": "iron",
        "label": "Iron",
        "emoji": "💨",
        "color": "#4361EE",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look around your home, this is a Iron! Makes wrinkled clothes neat! Do you know how we use a Iron?",
        "fact": "Makes wrinkled clothes neat!"
      },
      {
        "id": "vacuum-cleaner",
        "label": "Vacuum Cleaner",
        "emoji": "🧹",
        "color": "#9B5DE5",
        "motion": "zoom",
        "sfx": "wind",
        "speak": "Look around your home, this is a Vacuum Cleaner! Whoosh! Picks up floor dust! Can you show me where the Vacuum Cleaner is kept?",
        "fact": "Whoosh! Picks up floor dust!"
      },
      {
        "id": "broom",
        "label": "Broom",
        "emoji": "🧹",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look around your home, this is a Broom! Sweeps the floor spotless! Can you spot a Broom in your house right now?",
        "fact": "Sweeps the floor spotless!"
      },
      {
        "id": "mop",
        "label": "Mop",
        "emoji": "🪣",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Look around your home, this is a Mop! Wipes floors shiny clean! Do you know how we use a Mop?",
        "fact": "Wipes floors shiny clean!"
      },
      {
        "id": "bucket",
        "label": "Bucket",
        "emoji": "🪣",
        "color": "#3A86FF",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Look around your home, this is a Bucket! Holds water for bathing and cleaning! Can you show me where the Bucket is kept?",
        "fact": "Holds water for bathing and cleaning!"
      },
      {
        "id": "mug",
        "label": "Mug",
        "emoji": "☕",
        "color": "#FF9F1C",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look around your home, this is a Mug! Pour warm milk or cocoa! Can you spot a Mug in your house right now?",
        "fact": "Pour warm milk or cocoa!"
      },
      {
        "id": "cup",
        "label": "Cup",
        "emoji": "🍵",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look around your home, this is a Cup! Tea or juice cup with handle! Do you know how we use a Cup?",
        "fact": "Tea or juice cup with handle!"
      },
      {
        "id": "plate",
        "label": "Plate",
        "emoji": "🍽️",
        "color": "#CBD5E1",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Look around your home, this is a Plate! Serves hot yummy dinner! Can you show me where the Plate is kept?",
        "fact": "Serves hot yummy dinner!"
      },
      {
        "id": "spoon",
        "label": "Spoon",
        "emoji": "🥄",
        "color": "#94A3B8",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look around your home, this is a Spoon! Scoops soup and ice cream! Can you spot a Spoon in your house right now?",
        "fact": "Scoops soup and ice cream!"
      },
      {
        "id": "fork",
        "label": "Fork",
        "emoji": "🍴",
        "color": "#64748B",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look around your home, this is a Fork! Picks up pasta and fruit pieces! Do you know how we use a Fork?",
        "fact": "Picks up pasta and fruit pieces!"
      },
      {
        "id": "knife",
        "label": "Knife",
        "emoji": "🔪",
        "color": "#CBD5E1",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Look around your home, this is a Knife! Grown-ups slice veggies carefully! Can you show me where the Knife is kept?",
        "fact": "Grown-ups slice veggies carefully!"
      },
      {
        "id": "bowl",
        "label": "Bowl",
        "emoji": "🥣",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look around your home, this is a Bowl! Holds cereal, soup, or dal! Can you spot a Bowl in your house right now?",
        "fact": "Holds cereal, soup, or dal!"
      },
      {
        "id": "pan",
        "label": "Pan",
        "emoji": "🍳",
        "color": "#343A40",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look around your home, this is a Pan! Cooks tasty pancakes and eggs! Do you know how we use a Pan?",
        "fact": "Cooks tasty pancakes and eggs!"
      },
      {
        "id": "pot",
        "label": "Pot",
        "emoji": "🍲",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Look around your home, this is a Pot! Simmers warm curry and rice! Can you show me where the Pot is kept?",
        "fact": "Simmers warm curry and rice!"
      },
      {
        "id": "curtain",
        "label": "Curtain",
        "emoji": "🪟",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look around your home, this is a Curtain! Covers sunny windows neatly! Can you spot a Curtain in your house right now?",
        "fact": "Covers sunny windows neatly!"
      },
      {
        "id": "carpet",
        "label": "Carpet",
        "emoji": "🧶",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look around your home, this is a Carpet! Soft colorful floor rug! Do you know how we use a Carpet?",
        "fact": "Soft colorful floor rug!"
      },
      {
        "id": "mirror",
        "label": "Mirror",
        "emoji": "🪞",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look around your home, this is a Mirror! Smile and see yourself inside! Can you show me where the Mirror is kept?",
        "fact": "Smile and see yourself inside!"
      },
      {
        "id": "almirah",
        "label": "Almirah",
        "emoji": "🚪",
        "color": "#8D5524",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Look around your home, this is a Almirah! Cupboard for neat folded clothes! Can you spot a Almirah in your house right now?",
        "fact": "Cupboard for neat folded clothes!"
      },
      {
        "id": "drawer",
        "label": "Drawer",
        "emoji": "🗄️",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look around your home, this is a Drawer! Slide open to keep small toys! Do you know how we use a Drawer?",
        "fact": "Slide open to keep small toys!"
      },
      {
        "id": "key",
        "label": "Key",
        "emoji": "🔑",
        "color": "#FFB703",
        "motion": "spin",
        "sfx": "bell",
        "speak": "Look around your home, this is a Key! Jingle! Unlocks doors safely! Can you show me where the Key is kept?",
        "fact": "Jingle! Unlocks doors safely!"
      },
      {
        "id": "lock",
        "label": "Lock",
        "emoji": "🔒",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look around your home, this is a Lock! Clicks shut to keep home safe! Can you spot a Lock in your house right now?",
        "fact": "Clicks shut to keep home safe!"
      },
      {
        "id": "candle",
        "label": "Candle",
        "emoji": "🕯️",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look around your home, this is a Candle! Warm glowing little flame! Do you know how we use a Candle?",
        "fact": "Warm glowing little flame!"
      },
      {
        "id": "torch",
        "label": "Torch",
        "emoji": "🔦",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look around your home, this is a Torch! Shines bright beam in the dark! Can you show me where the Torch is kept?",
        "fact": "Shines bright beam in the dark!"
      },
      {
        "id": "battery",
        "label": "Battery",
        "emoji": "🔋",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Look around your home, this is a Battery! Gives power to toys and remotes! Can you spot a Battery in your house right now?",
        "fact": "Gives power to toys and remotes!"
      },
      {
        "id": "scissors",
        "label": "Scissors",
        "emoji": "✂️",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look around your home, this is a Scissors! Cuts paper and ribbon! Do you know how we use a Scissors?",
        "fact": "Cuts paper and ribbon!"
      },
      {
        "id": "umbrella",
        "label": "Umbrella",
        "emoji": "☂️",
        "color": "#8338EC",
        "motion": "bounce",
        "sfx": "rain",
        "speak": "Look around your home, this is a Umbrella! Keeps you dry in the rain! Can you show me where the Umbrella is kept?",
        "fact": "Keeps you dry in the rain!"
      },
      {
        "id": "toothbrush",
        "label": "Toothbrush",
        "emoji": "🪥",
        "color": "#00BBF9",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Look around your home, this is a Toothbrush! Scrub scrub clean white teeth! Can you spot a Toothbrush in your house right now?",
        "fact": "Scrub scrub clean white teeth!"
      },
      {
        "id": "soap",
        "label": "Soap",
        "emoji": "🧼",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Look around your home, this is a Soap! Bubbly clean hand wash! Do you know how we use a Soap?",
        "fact": "Bubbly clean hand wash!"
      },
      {
        "id": "towel",
        "label": "Towel",
        "emoji": "🧻",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Look around your home, this is a Towel! Dries face and hands softly! Can you show me where the Towel is kept?",
        "fact": "Dries face and hands softly!"
      },
      {
        "id": "comb",
        "label": "Comb",
        "emoji": "🪮",
        "color": "#9B5DE5",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Look around your home, this is a Comb! Keeps hair smooth and tidy! Can you spot a Comb in your house right now?",
        "fact": "Keeps hair smooth and tidy!"
      },
      {
        "id": "calendar",
        "label": "Calendar",
        "emoji": "📅",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Look around your home, this is a Calendar! Shows today's day and month! Do you know how we use a Calendar?",
        "fact": "Shows today's day and month!"
      }
    ],
    "item_count": 50
  },
  {
    "id": "poems",
    "title": "Top 10 Poems",
    "hindi_title": "बाल कविताएँ (English & Hindi)",
    "subtitle": "Sing Johny Johny, Twinkle, Machhli Jal Ki Rani & more!",
    "icon": "🎵",
    "color": "#7C3AED",
    "gradient": "linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)",
    "badge": "Top 10 Rhymes",
    "items": [
      {
        "id": "twinkle",
        "label": "Twinkle, Twinkle, Little Star",
        "hindi": "ट्विंकल ट्विंकल लिटिल स्टार",
        "emoji": "⭐",
        "color": "#FFB703",
        "speak": "Twinkle, twinkle, little star, How I wonder what you are! Up above the world so high, Like a diamond in the sky!"
      },
      {
        "id": "johny",
        "label": "Johny, Johny, Yes Papa!",
        "hindi": "जॉनी जॉनी यस पापा",
        "emoji": "🍬",
        "color": "#FF5E7E",
        "speak": "Johny, Johny! Yes, Papa? Eating sugar? No, Papa! Telling lies? No, Papa! Open your mouth! Ha, ha, ha!"
      },
      {
        "id": "baa",
        "label": "Baa, Baa, Black Sheep",
        "hindi": "बा बा ब्लैक शीप",
        "emoji": "🐑",
        "color": "#4361EE",
        "speak": "Baa, baa, black sheep, have you any wool? Yes sir, yes sir, three bags full!"
      },
      {
        "id": "humpty",
        "label": "Humpty Dumpty",
        "hindi": "हम्प्टी डम्प्टी",
        "emoji": "🥚",
        "color": "#FB5607",
        "speak": "Humpty Dumpty sat on a wall, Humpty Dumpty had a great fall!"
      },
      {
        "id": "rain",
        "label": "Rain, Rain, Go Away",
        "hindi": "रेन रेन गो अवे",
        "emoji": "🌧️",
        "color": "#00BBF9",
        "speak": "Rain, rain, go away, Come again another day! Little Hardik wants to play!"
      },
      {
        "id": "machhli",
        "label": "मछली जल की रानी है",
        "hindi": "Machhli Jal Ki Rani Hai",
        "emoji": "🐟",
        "color": "#06D6A0",
        "speak": "मछली जल की रानी है, जीवन उसका पानी है! हाथ लगाओ तो डर जाएगी, बाहर निकालो तो मर जाएगी!"
      },
      {
        "id": "chanda",
        "label": "चंदा मामा दूर के",
        "hindi": "Chanda Mama Door Ke",
        "emoji": "🌙",
        "color": "#8338EC",
        "speak": "चंदा मामा दूर के, पुए पकाएं बूर के! आप खाएं थाली में, मुन्ने को दें प्याली में!"
      },
      {
        "id": "titli",
        "label": "तितली उड़ी बस में चढ़ी",
        "hindi": "Titli Udi Bus Mein Chadhi",
        "emoji": "🦋",
        "color": "#EC4899",
        "speak": "तितली उड़ी उड़ ना सकी, बस में चढ़ी सीट ना मिली! सीट ना मिली तो रोने लगी, ड्राइवर ने बोला आजा मेरे पास!"
      },
      {
        "id": "lalaji",
        "label": "लाला जी ने केला खाया",
        "hindi": "Lala Ji Ne Kela Khaya",
        "emoji": "🍌",
        "color": "#F59E0B",
        "speak": "लाला जी ने केला खाया, केला खाकर मुँह पिचकाया! मुँह पिचका कर तोंद फुलाई, छिलका देख के आँख चुराई!"
      },
      {
        "id": "morni",
        "label": "नानी तेरी मोरनी को मोर ले गए",
        "hindi": "Nani Teri Morni Ko",
        "emoji": "🦚",
        "color": "#2EC4B6",
        "speak": "नानी तेरी मोरनी को मोर ले गए, बाकी जो बचा था काले चोर ले गए!"
      }
    ],
    "item_count": 10
  }
];

export const FALLBACK_DAYS: DayItem[] = [
  {
    "id": "sun",
    "label": "Sunday",
    "hindi": "रविवार",
    "emoji": "☀️",
    "color": "#FFB703"
  },
  {
    "id": "mon",
    "label": "Monday",
    "hindi": "सोमवार",
    "emoji": "🌙",
    "color": "#4CC9F0"
  },
  {
    "id": "tue",
    "label": "Tuesday",
    "hindi": "मंगलवार",
    "emoji": "🚀",
    "color": "#FF5E7E"
  },
  {
    "id": "wed",
    "label": "Wednesday",
    "hindi": "बुधवार",
    "emoji": "🌱",
    "color": "#06D6A0"
  },
  {
    "id": "thu",
    "label": "Thursday",
    "hindi": "गुरुवार",
    "emoji": "⭐",
    "color": "#9B5DE5"
  },
  {
    "id": "fri",
    "label": "Friday",
    "hindi": "शुक्रवार",
    "emoji": "🎨",
    "color": "#FF006E"
  },
  {
    "id": "sat",
    "label": "Saturday",
    "hindi": "शनिवार",
    "emoji": "🎈",
    "color": "#4361EE"
  }
];
