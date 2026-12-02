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
        "speak": "Apple! Crunchy and sweet! (सेब)",
        "fact": "Crunchy and sweet! (सेब)"
      },
      {
        "id": "banana",
        "label": "Banana",
        "emoji": "🍌",
        "color": "#FFD166",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Banana! Soft yellow energy fruit! (केला)",
        "fact": "Soft yellow energy fruit! (केला)"
      },
      {
        "id": "mango",
        "label": "Mango",
        "emoji": "🥭",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Mango! King of fruits! (आम)",
        "fact": "King of fruits! (आम)"
      },
      {
        "id": "orange",
        "label": "Orange",
        "emoji": "🍊",
        "color": "#FB5607",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Orange! Round and juicy! (संतरा)",
        "fact": "Round and juicy! (संतरा)"
      },
      {
        "id": "grapes",
        "label": "Grapes",
        "emoji": "🍇",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Grapes! Sweet purple bunches! (अंगूर)",
        "fact": "Sweet purple bunches! (अंगूर)"
      },
      {
        "id": "watermelon",
        "label": "Watermelon",
        "emoji": "🍉",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Watermelon! Cool summer fruit! (तरबूज़)",
        "fact": "Cool summer fruit! (तरबूज़)"
      },
      {
        "id": "papaya",
        "label": "Papaya",
        "emoji": "🥭",
        "color": "#FF9F1C",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Papaya! Soft orange fruit! (पपीता)",
        "fact": "Soft orange fruit! (पपीता)"
      },
      {
        "id": "pineapple",
        "label": "Pineapple",
        "emoji": "🍍",
        "color": "#F59E0B",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Pineapple! Wears a leafy green crown!",
        "fact": "Wears a leafy green crown!"
      },
      {
        "id": "pomegranate",
        "label": "Pomegranate",
        "emoji": "🫐",
        "color": "#D90429",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Pomegranate! Full of ruby red pearls! (अनार)",
        "fact": "Full of ruby red pearls! (अनार)"
      },
      {
        "id": "guava",
        "label": "Guava",
        "emoji": "🍐",
        "color": "#80ED99",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Guava! Crunchy green fruit! (अमरूद)",
        "fact": "Crunchy green fruit! (अमरूद)"
      },
      {
        "id": "strawberry",
        "label": "Strawberry",
        "emoji": "🍓",
        "color": "#FF006E",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Strawberry! Bright red heart berry!",
        "fact": "Bright red heart berry!"
      },
      {
        "id": "blueberry",
        "label": "Blueberry",
        "emoji": "🫐",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Blueberry! Tiny blue super berry!",
        "fact": "Tiny blue super berry!"
      },
      {
        "id": "raspberry",
        "label": "Raspberry",
        "emoji": "🍓",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Raspberry! Sweet pink-red berry!",
        "fact": "Sweet pink-red berry!"
      },
      {
        "id": "blackberry",
        "label": "Blackberry",
        "emoji": "🫐",
        "color": "#3F37C9",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Blackberry! Juicy dark berry!",
        "fact": "Juicy dark berry!"
      },
      {
        "id": "kiwi",
        "label": "Kiwi",
        "emoji": "🥝",
        "color": "#38B000",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Kiwi! Fuzzy outside, green inside!",
        "fact": "Fuzzy outside, green inside!"
      },
      {
        "id": "pear",
        "label": "Pear",
        "emoji": "🍐",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Pear! Bell-shaped juicy fruit!",
        "fact": "Bell-shaped juicy fruit!"
      },
      {
        "id": "peach",
        "label": "Peach",
        "emoji": "🍑",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Peach! Soft fuzzy pink-orange fruit!",
        "fact": "Soft fuzzy pink-orange fruit!"
      },
      {
        "id": "plum",
        "label": "Plum",
        "emoji": "🫐",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Plum! Sweet purple stone fruit!",
        "fact": "Sweet purple stone fruit!"
      },
      {
        "id": "cherry",
        "label": "Cherry",
        "emoji": "🍒",
        "color": "#E63946",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Cherry! Twin shiny red cherries!",
        "fact": "Twin shiny red cherries!"
      },
      {
        "id": "apricot",
        "label": "Apricot",
        "emoji": "🍑",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Apricot! Golden sunny fruit!",
        "fact": "Golden sunny fruit!"
      },
      {
        "id": "lychee",
        "label": "Lychee",
        "emoji": "🍒",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Lychee! Sweet juicy white fruit inside!",
        "fact": "Sweet juicy white fruit inside!"
      },
      {
        "id": "jackfruit",
        "label": "Jackfruit",
        "emoji": "🍈",
        "color": "#38B000",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Jackfruit! Big spiky tropical fruit!",
        "fact": "Big spiky tropical fruit!"
      },
      {
        "id": "custard-apple",
        "label": "Custard Apple",
        "emoji": "🍏",
        "color": "#52B788",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Custard Apple! Creamy sweet sitaphal!",
        "fact": "Creamy sweet sitaphal!"
      },
      {
        "id": "sapodilla--chikoo",
        "label": "Sapodilla (Chikoo)",
        "emoji": "🥔",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Sapodilla (Chikoo)! Sweet brown chikoo!",
        "fact": "Sweet brown chikoo!"
      },
      {
        "id": "fig",
        "label": "Fig",
        "emoji": "🫐",
        "color": "#9B5DE5",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Fig! Sweet soft anjeer!",
        "fact": "Sweet soft anjeer!"
      },
      {
        "id": "date",
        "label": "Date",
        "emoji": "🌴",
        "color": "#6F4E37",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Date! Sweet energy khajoor!",
        "fact": "Sweet energy khajoor!"
      },
      {
        "id": "coconut",
        "label": "Coconut",
        "emoji": "🥥",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Coconut! Cool coconut water inside!",
        "fact": "Cool coconut water inside!"
      },
      {
        "id": "lemon",
        "label": "Lemon",
        "emoji": "🍋",
        "color": "#FFEE32",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Lemon! Tangy yellow nimbu!",
        "fact": "Tangy yellow nimbu!"
      },
      {
        "id": "sweet-lime--mosambi",
        "label": "Sweet Lime (Mosambi)",
        "emoji": "🍋",
        "color": "#80ED99",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Sweet Lime (Mosambi)! Refreshing mosambi juice!",
        "fact": "Refreshing mosambi juice!"
      },
      {
        "id": "grapefruit",
        "label": "Grapefruit",
        "emoji": "🍊",
        "color": "#FF6B6B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Grapefruit! Big tangy pink citrus!",
        "fact": "Big tangy pink citrus!"
      },
      {
        "id": "muskmelon",
        "label": "Muskmelon",
        "emoji": "🍈",
        "color": "#FFD166",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Muskmelon! Sweet kharbuja melon!",
        "fact": "Sweet kharbuja melon!"
      },
      {
        "id": "dragon-fruit",
        "label": "Dragon Fruit",
        "emoji": "🌺",
        "color": "#FF006E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Dragon Fruit! Bright pink spiky wonder!",
        "fact": "Bright pink spiky wonder!"
      },
      {
        "id": "passion-fruit",
        "label": "Passion Fruit",
        "emoji": "🟣",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Passion Fruit! Fragrant tropical fruit!",
        "fact": "Fragrant tropical fruit!"
      },
      {
        "id": "starfruit",
        "label": "Starfruit",
        "emoji": "⭐",
        "color": "#FFEE32",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Starfruit! Shaped like a shiny star!",
        "fact": "Shaped like a shiny star!"
      },
      {
        "id": "avocado",
        "label": "Avocado",
        "emoji": "🥑",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Avocado! Creamy green fruit!",
        "fact": "Creamy green fruit!"
      },
      {
        "id": "persimmon",
        "label": "Persimmon",
        "emoji": "🍅",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Persimmon! Sweet orange autumn fruit!",
        "fact": "Sweet orange autumn fruit!"
      },
      {
        "id": "cranberries",
        "label": "Cranberries",
        "emoji": "🍒",
        "color": "#D90429",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Cranberries! Tart little red berries!",
        "fact": "Tart little red berries!"
      },
      {
        "id": "gooseberry--amla",
        "label": "Gooseberry (Amla)",
        "emoji": "🍏",
        "color": "#80ED99",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Gooseberry (Amla)! Vitamin-C rich amla!",
        "fact": "Vitamin-C rich amla!"
      },
      {
        "id": "tamarind",
        "label": "Tamarind",
        "emoji": "🫛",
        "color": "#8D5524",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Tamarind! Tangy imli pods!",
        "fact": "Tangy imli pods!"
      },
      {
        "id": "mulberry",
        "label": "Mulberry",
        "emoji": "🍇",
        "color": "#7209B7",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Mulberry! Long sweet shahtoot berries!",
        "fact": "Long sweet shahtoot berries!"
      },
      {
        "id": "jamun--black-plum",
        "label": "Jamun (Black Plum)",
        "emoji": "🫐",
        "color": "#3F37C9",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Jamun (Black Plum)! Purple summer jamun!",
        "fact": "Purple summer jamun!"
      },
      {
        "id": "wood-apple--bael",
        "label": "Wood Apple (Bael)",
        "emoji": "🥥",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Wood Apple (Bael)! Cool summer bael fruit!",
        "fact": "Cool summer bael fruit!"
      },
      {
        "id": "rambutan",
        "label": "Rambutan",
        "emoji": "🍓",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Rambutan! Hairy red sweet fruit!",
        "fact": "Hairy red sweet fruit!"
      },
      {
        "id": "mangosteen",
        "label": "Mangosteen",
        "emoji": "🟣",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Mangosteen! Purple queen of tropical fruits!",
        "fact": "Purple queen of tropical fruits!"
      },
      {
        "id": "durian",
        "label": "Durian",
        "emoji": "🍈",
        "color": "#80ED99",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Durian! Spiky tropical king fruit!",
        "fact": "Spiky tropical king fruit!"
      },
      {
        "id": "pomelo",
        "label": "Pomelo",
        "emoji": "🍊",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Pomelo! Giant sweet citrus fruit!",
        "fact": "Giant sweet citrus fruit!"
      },
      {
        "id": "mandarin",
        "label": "Mandarin",
        "emoji": "🍊",
        "color": "#FF9F1C",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Mandarin! Easy-to-peel sweet orange!",
        "fact": "Easy-to-peel sweet orange!"
      },
      {
        "id": "nectarine",
        "label": "Nectarine",
        "emoji": "🍑",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Nectarine! Smooth-skinned sweet peach!",
        "fact": "Smooth-skinned sweet peach!"
      },
      {
        "id": "cantaloupe",
        "label": "Cantaloupe",
        "emoji": "🍈",
        "color": "#FF9F1C",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Cantaloupe! Sweet orange melon!",
        "fact": "Sweet orange melon!"
      },
      {
        "id": "olive",
        "label": "Olive",
        "emoji": "🫒",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Olive! Little green or black olive!",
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
        "speak": "Potato! Everyone's favorite aloo!",
        "fact": "Everyone's favorite aloo!"
      },
      {
        "id": "tomato",
        "label": "Tomato",
        "emoji": "🍅",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Tomato! Red juicy tamatar!",
        "fact": "Red juicy tamatar!"
      },
      {
        "id": "onion",
        "label": "Onion",
        "emoji": "🧅",
        "color": "#B56576",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Onion! Has yummy crunchy layers!",
        "fact": "Has yummy crunchy layers!"
      },
      {
        "id": "garlic",
        "label": "Garlic",
        "emoji": "🧄",
        "color": "#CBD5E1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Garlic! Little white flavor cloves!",
        "fact": "Little white flavor cloves!"
      },
      {
        "id": "ginger",
        "label": "Ginger",
        "emoji": "🫚",
        "color": "#DDA15E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Ginger! Warm spicy adrak root!",
        "fact": "Warm spicy adrak root!"
      },
      {
        "id": "carrot",
        "label": "Carrot",
        "emoji": "🥕",
        "color": "#FB5607",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Carrot! Good for bright eyes!",
        "fact": "Good for bright eyes!"
      },
      {
        "id": "radish",
        "label": "Radish",
        "emoji": "🥬",
        "color": "#FFFFFF",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Radish! Crunchy white mooli!",
        "fact": "Crunchy white mooli!"
      },
      {
        "id": "beetroot",
        "label": "Beetroot",
        "emoji": "🫐",
        "color": "#D90429",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Beetroot! Deep red healthy chukandar!",
        "fact": "Deep red healthy chukandar!"
      },
      {
        "id": "cabbage",
        "label": "Cabbage",
        "emoji": "🥬",
        "color": "#38B000",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Cabbage! Round leafy patta gobhi!",
        "fact": "Round leafy patta gobhi!"
      },
      {
        "id": "cauliflower",
        "label": "Cauliflower",
        "emoji": "🥦",
        "color": "#CBD5E1",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Cauliflower! White flower phool gobhi!",
        "fact": "White flower phool gobhi!"
      },
      {
        "id": "broccoli",
        "label": "Broccoli",
        "emoji": "🥦",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Broccoli! Looks like a tiny green tree!",
        "fact": "Looks like a tiny green tree!"
      },
      {
        "id": "spinach",
        "label": "Spinach",
        "emoji": "🥬",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Spinach! Makes muscles strong like palak!",
        "fact": "Makes muscles strong like palak!"
      },
      {
        "id": "fenugreek--methi",
        "label": "Fenugreek (Methi)",
        "emoji": "🌿",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Fenugreek (Methi)! Healthy green methi leaves!",
        "fact": "Healthy green methi leaves!"
      },
      {
        "id": "coriander",
        "label": "Coriander",
        "emoji": "🌿",
        "color": "#52B788",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Coriander! Fresh smelling dhaniya!",
        "fact": "Fresh smelling dhaniya!"
      },
      {
        "id": "mint",
        "label": "Mint",
        "emoji": "🌿",
        "color": "#06D6A0",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Mint! Cool fresh pudina leaves!",
        "fact": "Cool fresh pudina leaves!"
      },
      {
        "id": "peas",
        "label": "Peas",
        "emoji": "🫛",
        "color": "#52B788",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Peas! Little green matar pearls!",
        "fact": "Little green matar pearls!"
      },
      {
        "id": "french-beans",
        "label": "French Beans",
        "emoji": "🫛",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "pop",
        "speak": "French Beans! Long crunchy green beans!",
        "fact": "Long crunchy green beans!"
      },
      {
        "id": "ladyfinger--okra",
        "label": "Ladyfinger (Okra)",
        "emoji": "🫛",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Ladyfinger (Okra)! Green bhindi pods!",
        "fact": "Green bhindi pods!"
      },
      {
        "id": "brinjal--eggplant",
        "label": "Brinjal (Eggplant)",
        "emoji": "🍆",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Brinjal (Eggplant)! Purple baingan with a green cap!",
        "fact": "Purple baingan with a green cap!"
      },
      {
        "id": "capsicum--bell-pepper",
        "label": "Capsicum (Bell Pepper)",
        "emoji": "🫑",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Capsicum (Bell Pepper)! Crunchy green shimla mirch!",
        "fact": "Crunchy green shimla mirch!"
      },
      {
        "id": "chilli",
        "label": "Chilli",
        "emoji": "🌶️",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Chilli! Spicy little mirchi!",
        "fact": "Spicy little mirchi!"
      },
      {
        "id": "cucumber",
        "label": "Cucumber",
        "emoji": "🥒",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Cucumber! Cool crunchy kheera!",
        "fact": "Cool crunchy kheera!"
      },
      {
        "id": "pumpkin",
        "label": "Pumpkin",
        "emoji": "🎃",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Pumpkin! Big round orange kaddu!",
        "fact": "Big round orange kaddu!"
      },
      {
        "id": "bottle-gourd--lauki",
        "label": "Bottle Gourd (Lauki)",
        "emoji": "🥒",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Bottle Gourd (Lauki)! Healthy green lauki!",
        "fact": "Healthy green lauki!"
      },
      {
        "id": "bitter-gourd--karela",
        "label": "Bitter Gourd (Karela)",
        "emoji": "🥒",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Bitter Gourd (Karela)! Bumpy healthy karela!",
        "fact": "Bumpy healthy karela!"
      },
      {
        "id": "ridge-gourd",
        "label": "Ridge Gourd",
        "emoji": "🥒",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Ridge Gourd! Ridged green turai!",
        "fact": "Ridged green turai!"
      },
      {
        "id": "snake-gourd",
        "label": "Snake Gourd",
        "emoji": "🥒",
        "color": "#52B788",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Snake Gourd! Long curly chichinda!",
        "fact": "Long curly chichinda!"
      },
      {
        "id": "pointed-gourd--parwal",
        "label": "Pointed Gourd (Parwal)",
        "emoji": "🥒",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Pointed Gourd (Parwal)! Little green parwal!",
        "fact": "Little green parwal!"
      },
      {
        "id": "drumstick",
        "label": "Drumstick",
        "emoji": "🫛",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "drum",
        "speak": "Drumstick! Long healthy sahjan sticks!",
        "fact": "Long healthy sahjan sticks!"
      },
      {
        "id": "sweet-potato",
        "label": "Sweet Potato",
        "emoji": "🍠",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Sweet Potato! Sweet roasted shakarkandi!",
        "fact": "Sweet roasted shakarkandi!"
      },
      {
        "id": "yam",
        "label": "Yam",
        "emoji": "🥔",
        "color": "#A98467",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Yam! Earthy jimikand root!",
        "fact": "Earthy jimikand root!"
      },
      {
        "id": "taro-root--arbi",
        "label": "Taro Root (Arbi)",
        "emoji": "🥔",
        "color": "#6F4E37",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Taro Root (Arbi)! Little brown arbi!",
        "fact": "Little brown arbi!"
      },
      {
        "id": "turnip",
        "label": "Turnip",
        "emoji": "🥬",
        "color": "#C77DFF",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Turnip! Purple and white shalgam!",
        "fact": "Purple and white shalgam!"
      },
      {
        "id": "mushroom",
        "label": "Mushroom",
        "emoji": "🍄",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "boing",
        "speak": "Mushroom! Looks like a tiny umbrella!",
        "fact": "Looks like a tiny umbrella!"
      },
      {
        "id": "corn",
        "label": "Corn",
        "emoji": "🌽",
        "color": "#FFB703",
        "motion": "jump",
        "sfx": "pop",
        "speak": "Corn! Golden kernels make popcorn!",
        "fact": "Golden kernels make popcorn!"
      },
      {
        "id": "lettuce",
        "label": "Lettuce",
        "emoji": "🥬",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Lettuce! Crisp green salad leaves!",
        "fact": "Crisp green salad leaves!"
      },
      {
        "id": "celery",
        "label": "Celery",
        "emoji": "🥬",
        "color": "#52B788",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Celery! Crunchy green stalks!",
        "fact": "Crunchy green stalks!"
      },
      {
        "id": "zucchini",
        "label": "Zucchini",
        "emoji": "🥒",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Zucchini! Soft green summer squash!",
        "fact": "Soft green summer squash!"
      },
      {
        "id": "asparagus",
        "label": "Asparagus",
        "emoji": "🌿",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Asparagus! Tall green veggie spears!",
        "fact": "Tall green veggie spears!"
      },
      {
        "id": "artichoke",
        "label": "Artichoke",
        "emoji": "🥬",
        "color": "#52B788",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Artichoke! Layered green flower bud!",
        "fact": "Layered green flower bud!"
      },
      {
        "id": "leek",
        "label": "Leek",
        "emoji": "🧅",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Leek! Tall mild onion relative!",
        "fact": "Tall mild onion relative!"
      },
      {
        "id": "spring-onion",
        "label": "Spring Onion",
        "emoji": "🧅",
        "color": "#06D6A0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Spring Onion! Green leafy hara pyaaz!",
        "fact": "Green leafy hara pyaaz!"
      },
      {
        "id": "brussels-sprouts",
        "label": "Brussels Sprouts",
        "emoji": "🥬",
        "color": "#38B000",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Brussels Sprouts! Cute mini green cabbages!",
        "fact": "Cute mini green cabbages!"
      },
      {
        "id": "kale",
        "label": "Kale",
        "emoji": "🥬",
        "color": "#2A9D8F",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Kale! Curly superfood greens!",
        "fact": "Curly superfood greens!"
      },
      {
        "id": "bok-choy",
        "label": "Bok Choy",
        "emoji": "🥬",
        "color": "#80ED99",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Bok Choy! Crisp Asian cabbage!",
        "fact": "Crisp Asian cabbage!"
      },
      {
        "id": "lotus-stem",
        "label": "Lotus Stem",
        "emoji": "🪷",
        "color": "#DDA15E",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Lotus Stem! Crunchy kamal kakdi!",
        "fact": "Crunchy kamal kakdi!"
      },
      {
        "id": "raw-banana",
        "label": "Raw Banana",
        "emoji": "🍌",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Raw Banana! Green cooking kachcha kela!",
        "fact": "Green cooking kachcha kela!"
      },
      {
        "id": "cluster-beans--gavar",
        "label": "Cluster Beans (Gavar)",
        "emoji": "🫛",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Cluster Beans (Gavar)! Tiny green gavar phali!",
        "fact": "Tiny green gavar phali!"
      },
      {
        "id": "broad-beans",
        "label": "Broad Beans",
        "emoji": "🫛",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Broad Beans! Flat green sem beans!",
        "fact": "Flat green sem beans!"
      },
      {
        "id": "curry-leaves",
        "label": "Curry Leaves",
        "emoji": "🌿",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Curry Leaves! Fragrant kadi patta leaves!",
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
        "speak": "Head! Nod your head yes yes!",
        "fact": "Nod your head yes yes!"
      },
      {
        "id": "hair",
        "label": "Hair",
        "emoji": "💇",
        "color": "#1E1B4B",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Hair! Comb your neat hair!",
        "fact": "Comb your neat hair!"
      },
      {
        "id": "forehead",
        "label": "Forehead",
        "emoji": "😊",
        "color": "#FFD6A5",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Forehead! Above your eyebrows!",
        "fact": "Above your eyebrows!"
      },
      {
        "id": "eyebrow",
        "label": "Eyebrow",
        "emoji": "🤨",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Eyebrow! Curved hair above your eye!",
        "fact": "Curved hair above your eye!"
      },
      {
        "id": "eyelash",
        "label": "Eyelash",
        "emoji": "👁️",
        "color": "#9B5DE5",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Eyelash! Protects your eyes from dust!",
        "fact": "Protects your eyes from dust!"
      },
      {
        "id": "eye",
        "label": "Eye",
        "emoji": "👀",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Eye! Blink your eyes to see!",
        "fact": "Blink your eyes to see!"
      },
      {
        "id": "ear",
        "label": "Ear",
        "emoji": "👂",
        "color": "#F77F00",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Ear! Listen to sweet music!",
        "fact": "Listen to sweet music!"
      },
      {
        "id": "nose",
        "label": "Nose",
        "emoji": "👃",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Nose! Smell yummy flowers!",
        "fact": "Smell yummy flowers!"
      },
      {
        "id": "cheek",
        "label": "Cheek",
        "emoji": "☺️",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Cheek! Soft rosy smiling cheeks!",
        "fact": "Soft rosy smiling cheeks!"
      },
      {
        "id": "mouth",
        "label": "Mouth",
        "emoji": "👄",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Mouth! Smile, talk, and eat!",
        "fact": "Smile, talk, and eat!"
      },
      {
        "id": "lips",
        "label": "Lips",
        "emoji": "💋",
        "color": "#FF3B5C",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Lips! Helps speak and smile!",
        "fact": "Helps speak and smile!"
      },
      {
        "id": "teeth",
        "label": "Teeth",
        "emoji": "🦷",
        "color": "#FFFFFF",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Teeth! Brush your shiny teeth!",
        "fact": "Brush your shiny teeth!"
      },
      {
        "id": "tongue",
        "label": "Tongue",
        "emoji": "😛",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Tongue! Tastes sweet and sour food!",
        "fact": "Tastes sweet and sour food!"
      },
      {
        "id": "chin",
        "label": "Chin",
        "emoji": "🙂",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Chin! Right below your mouth!",
        "fact": "Right below your mouth!"
      },
      {
        "id": "jaw",
        "label": "Jaw",
        "emoji": "😬",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Jaw! Helps chew crunchy apples!",
        "fact": "Helps chew crunchy apples!"
      },
      {
        "id": "neck",
        "label": "Neck",
        "emoji": "🦒",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Neck! Turns your head left and right!",
        "fact": "Turns your head left and right!"
      },
      {
        "id": "throat",
        "label": "Throat",
        "emoji": "🗣️",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Throat! Carries your singing voice!",
        "fact": "Carries your singing voice!"
      },
      {
        "id": "shoulder",
        "label": "Shoulder",
        "emoji": "🤷",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "boing",
        "speak": "Shoulder! Shrug your shoulders up and down!",
        "fact": "Shrug your shoulders up and down!"
      },
      {
        "id": "arm",
        "label": "Arm",
        "emoji": "💪",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "boing",
        "speak": "Arm! Strong arms for hugs!",
        "fact": "Strong arms for hugs!"
      },
      {
        "id": "elbow",
        "label": "Elbow",
        "emoji": "🦾",
        "color": "#FF9F1C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Elbow! Bends in the middle of your arm!",
        "fact": "Bends in the middle of your arm!"
      },
      {
        "id": "forearm",
        "label": "Forearm",
        "emoji": "💪",
        "color": "#2EC4B6",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Forearm! Between elbow and wrist!",
        "fact": "Between elbow and wrist!"
      },
      {
        "id": "wrist",
        "label": "Wrist",
        "emoji": "⌚",
        "color": "#9B5DE5",
        "motion": "spin",
        "sfx": "clock",
        "speak": "Wrist! Turns your hand around!",
        "fact": "Turns your hand around!"
      },
      {
        "id": "hand",
        "label": "Hand",
        "emoji": "🙌",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Hand! Clap your happy hands!",
        "fact": "Clap your happy hands!"
      },
      {
        "id": "palm",
        "label": "Palm",
        "emoji": "🖐️",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Palm! High five with your palm!",
        "fact": "High five with your palm!"
      },
      {
        "id": "finger",
        "label": "Finger",
        "emoji": "☝️",
        "color": "#3A86FF",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Finger! Point and count with fingers!",
        "fact": "Point and count with fingers!"
      },
      {
        "id": "thumb",
        "label": "Thumb",
        "emoji": "👍",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Thumb! Thumbs up! Great job!",
        "fact": "Thumbs up! Great job!"
      },
      {
        "id": "index-finger",
        "label": "Index Finger",
        "emoji": "👆",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Index Finger! Pointer finger!",
        "fact": "Pointer finger!"
      },
      {
        "id": "middle-finger",
        "label": "Middle Finger",
        "emoji": "🖐️",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Middle Finger! Tallest finger on your hand!",
        "fact": "Tallest finger on your hand!"
      },
      {
        "id": "ring-finger",
        "label": "Ring Finger",
        "emoji": "💍",
        "color": "#EC4899",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Ring Finger! Next to the little finger!",
        "fact": "Next to the little finger!"
      },
      {
        "id": "little-finger",
        "label": "Little Finger",
        "emoji": "🤙",
        "color": "#06D6A0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Little Finger! Cute pinky finger!",
        "fact": "Cute pinky finger!"
      },
      {
        "id": "fingernail",
        "label": "Fingernail",
        "emoji": "💅",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Fingernail! Keep nails clean and trim!",
        "fact": "Keep nails clean and trim!"
      },
      {
        "id": "chest",
        "label": "Chest",
        "emoji": "🫁",
        "color": "#4EA8DE",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Chest! Protects heart and lungs!",
        "fact": "Protects heart and lungs!"
      },
      {
        "id": "back",
        "label": "Back",
        "emoji": "🧍",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Back! Stand tall and straight!",
        "fact": "Stand tall and straight!"
      },
      {
        "id": "waist",
        "label": "Waist",
        "emoji": "💃",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "boing",
        "speak": "Waist! Twist your waist left and right!",
        "fact": "Twist your waist left and right!"
      },
      {
        "id": "stomach",
        "label": "Stomach",
        "emoji": "🍽️",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Stomach! Digests yummy healthy food!",
        "fact": "Digests yummy healthy food!"
      },
      {
        "id": "belly-button",
        "label": "Belly Button",
        "emoji": "⭕",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Belly Button! Cute button on your tummy!",
        "fact": "Cute button on your tummy!"
      },
      {
        "id": "hip",
        "label": "Hip",
        "emoji": "🕺",
        "color": "#FB5607",
        "motion": "swing",
        "sfx": "boing",
        "speak": "Hip! Helps you dance and jump!",
        "fact": "Helps you dance and jump!"
      },
      {
        "id": "leg",
        "label": "Leg",
        "emoji": "🦵",
        "color": "#4361EE",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Leg! Run, hop, and jump high!",
        "fact": "Run, hop, and jump high!"
      },
      {
        "id": "thigh",
        "label": "Thigh",
        "emoji": "🦵",
        "color": "#3A86FF",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Thigh! Strong upper leg!",
        "fact": "Strong upper leg!"
      },
      {
        "id": "knee",
        "label": "Knee",
        "emoji": "🦵",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "boing",
        "speak": "Knee! Bends when you sit and jump!",
        "fact": "Bends when you sit and jump!"
      },
      {
        "id": "shin",
        "label": "Shin",
        "emoji": "🦵",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Shin! Front part of your lower leg!",
        "fact": "Front part of your lower leg!"
      },
      {
        "id": "calf",
        "label": "Calf",
        "emoji": "🦵",
        "color": "#2EC4B6",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Calf! Back muscle of your lower leg!",
        "fact": "Back muscle of your lower leg!"
      },
      {
        "id": "ankle",
        "label": "Ankle",
        "emoji": "🦶",
        "color": "#9B5DE5",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Ankle! Connects leg to your foot!",
        "fact": "Connects leg to your foot!"
      },
      {
        "id": "foot",
        "label": "Foot",
        "emoji": "🦶",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "drum",
        "speak": "Foot! Tap tap tap your happy feet!",
        "fact": "Tap tap tap your happy feet!"
      },
      {
        "id": "heel",
        "label": "Heel",
        "emoji": "🦶",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Heel! Back part of your foot!",
        "fact": "Back part of your foot!"
      },
      {
        "id": "sole",
        "label": "Sole",
        "emoji": "👣",
        "color": "#06D6A0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Sole! Bottom of your foot — ticklish!",
        "fact": "Bottom of your foot — ticklish!"
      },
      {
        "id": "toe",
        "label": "Toe",
        "emoji": "🦶",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Toe! Wiggle all ten little toes!",
        "fact": "Wiggle all ten little toes!"
      },
      {
        "id": "brain",
        "label": "Brain",
        "emoji": "🧠",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Brain! Helps you think, learn, and dream!",
        "fact": "Helps you think, learn, and dream!"
      },
      {
        "id": "heart",
        "label": "Heart",
        "emoji": "❤️",
        "color": "#FF006E",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Heart! Lub dub! Pumps love and blood!",
        "fact": "Lub dub! Pumps love and blood!"
      },
      {
        "id": "lungs",
        "label": "Lungs",
        "emoji": "🫁",
        "color": "#00BBF9",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Lungs! Breathe deep fresh air!",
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
        "speak": "Dog! Woof woof! Friendly puppy!",
        "fact": "Woof woof! Friendly puppy!"
      },
      {
        "id": "cat",
        "label": "Cat",
        "emoji": "🐱",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "meow",
        "speak": "Cat! Meow meow! Cute kitty!",
        "fact": "Meow meow! Cute kitty!"
      },
      {
        "id": "cow",
        "label": "Cow",
        "emoji": "🐄",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "moo",
        "speak": "Cow! Moo! Gives us healthy milk!",
        "fact": "Moo! Gives us healthy milk!"
      },
      {
        "id": "buffalo",
        "label": "Buffalo",
        "emoji": "🐃",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "moo",
        "speak": "Buffalo! Strong gentle water buffalo!",
        "fact": "Strong gentle water buffalo!"
      },
      {
        "id": "goat",
        "label": "Goat",
        "emoji": "🐐",
        "color": "#A98467",
        "motion": "jump",
        "sfx": "bleat",
        "speak": "Goat! Maa! Bouncy mountain goat!",
        "fact": "Maa! Bouncy mountain goat!"
      },
      {
        "id": "sheep",
        "label": "Sheep",
        "emoji": "🐑",
        "color": "#CBD5E1",
        "motion": "bounce",
        "sfx": "bleat",
        "speak": "Sheep! Baa baa! Soft fluffy wool!",
        "fact": "Baa baa! Soft fluffy wool!"
      },
      {
        "id": "horse",
        "label": "Horse",
        "emoji": "🐴",
        "color": "#6F4E37",
        "motion": "zoom",
        "sfx": "neigh",
        "speak": "Horse! Neigh! Fast running horse!",
        "fact": "Neigh! Fast running horse!"
      },
      {
        "id": "donkey",
        "label": "Donkey",
        "emoji": "🫏",
        "color": "#6C757D",
        "motion": "wiggle",
        "sfx": "bray",
        "speak": "Donkey! Hee haw! Hardworking donkey!",
        "fact": "Hee haw! Hardworking donkey!"
      },
      {
        "id": "pig",
        "label": "Pig",
        "emoji": "🐷",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "oink",
        "speak": "Pig! Oink oink! Pink piggy!",
        "fact": "Oink oink! Pink piggy!"
      },
      {
        "id": "rabbit",
        "label": "Rabbit",
        "emoji": "🐰",
        "color": "#FF85A1",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Rabbit! Hop hop! Loves carrots!",
        "fact": "Hop hop! Loves carrots!"
      },
      {
        "id": "lion",
        "label": "Lion",
        "emoji": "🦁",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "roar",
        "speak": "Lion! ROAR! King of the jungle!",
        "fact": "ROAR! King of the jungle!"
      },
      {
        "id": "tiger",
        "label": "Tiger",
        "emoji": "🐯",
        "color": "#FB5607",
        "motion": "zoom",
        "sfx": "roar",
        "speak": "Tiger! Orange fur with black stripes!",
        "fact": "Orange fur with black stripes!"
      },
      {
        "id": "elephant",
        "label": "Elephant",
        "emoji": "🐘",
        "color": "#6C757D",
        "motion": "swing",
        "sfx": "trumpet",
        "speak": "Elephant! Pawoo! Long friendly trunk!",
        "fact": "Pawoo! Long friendly trunk!"
      },
      {
        "id": "leopard",
        "label": "Leopard",
        "emoji": "🐆",
        "color": "#FFB703",
        "motion": "zoom",
        "sfx": "roar",
        "speak": "Leopard! Fast spotted big cat!",
        "fact": "Fast spotted big cat!"
      },
      {
        "id": "cheetah",
        "label": "Cheetah",
        "emoji": "🐆",
        "color": "#F59E0B",
        "motion": "zoom",
        "sfx": "roar",
        "speak": "Cheetah! Fastest runner on land!",
        "fact": "Fastest runner on land!"
      },
      {
        "id": "bear",
        "label": "Bear",
        "emoji": "🐻",
        "color": "#6F4E37",
        "motion": "bounce",
        "sfx": "roar",
        "speak": "Bear! Big cuddly teddy bear!",
        "fact": "Big cuddly teddy bear!"
      },
      {
        "id": "monkey",
        "label": "Monkey",
        "emoji": "🐒",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "chatter",
        "speak": "Monkey! Ooh aah! Swings on trees!",
        "fact": "Ooh aah! Swings on trees!"
      },
      {
        "id": "gorilla",
        "label": "Gorilla",
        "emoji": "🦍",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Gorilla! Gentle strong forest giant!",
        "fact": "Gentle strong forest giant!"
      },
      {
        "id": "chimpanzee",
        "label": "Chimpanzee",
        "emoji": "🐵",
        "color": "#8D5524",
        "motion": "jump",
        "sfx": "chatter",
        "speak": "Chimpanzee! Smart playful chimp!",
        "fact": "Smart playful chimp!"
      },
      {
        "id": "giraffe",
        "label": "Giraffe",
        "emoji": "🦒",
        "color": "#FFB703",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Giraffe! Tallest neck in the jungle!",
        "fact": "Tallest neck in the jungle!"
      },
      {
        "id": "zebra",
        "label": "Zebra",
        "emoji": "🦓",
        "color": "#1E1B4B",
        "motion": "zoom",
        "sfx": "neigh",
        "speak": "Zebra! Black and white stripes!",
        "fact": "Black and white stripes!"
      },
      {
        "id": "hippopotamus",
        "label": "Hippopotamus",
        "emoji": "🦛",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Hippopotamus! Big splashy river hippo!",
        "fact": "Big splashy river hippo!"
      },
      {
        "id": "rhinoceros",
        "label": "Rhinoceros",
        "emoji": "🦏",
        "color": "#6C757D",
        "motion": "zoom",
        "sfx": "roar",
        "speak": "Rhinoceros! Has a horn on its nose!",
        "fact": "Has a horn on its nose!"
      },
      {
        "id": "deer",
        "label": "Deer",
        "emoji": "🦌",
        "color": "#DDA15E",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Deer! Graceful fast forest deer!",
        "fact": "Graceful fast forest deer!"
      },
      {
        "id": "fox",
        "label": "Fox",
        "emoji": "🦊",
        "color": "#FB5607",
        "motion": "wiggle",
        "sfx": "bark",
        "speak": "Fox! Clever orange fluffy tail!",
        "fact": "Clever orange fluffy tail!"
      },
      {
        "id": "wolf",
        "label": "Wolf",
        "emoji": "🐺",
        "color": "#64748B",
        "motion": "pulse",
        "sfx": "howl",
        "speak": "Wolf! Awooo! Howls at the moon!",
        "fact": "Awooo! Howls at the moon!"
      },
      {
        "id": "hyena",
        "label": "Hyena",
        "emoji": "🐕",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "chatter",
        "speak": "Hyena! Laughing wild runner!",
        "fact": "Laughing wild runner!"
      },
      {
        "id": "kangaroo",
        "label": "Kangaroo",
        "emoji": "🦘",
        "color": "#DDA15E",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Kangaroo! Hops with baby in its pouch!",
        "fact": "Hops with baby in its pouch!"
      },
      {
        "id": "koala",
        "label": "Koala",
        "emoji": "🐨",
        "color": "#94A3B8",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Koala! Sleepy eucalyptus tree buddy!",
        "fact": "Sleepy eucalyptus tree buddy!"
      },
      {
        "id": "panda",
        "label": "Panda",
        "emoji": "🐼",
        "color": "#1E1B4B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Panda! Cute black and white bamboo eater!",
        "fact": "Cute black and white bamboo eater!"
      },
      {
        "id": "squirrel",
        "label": "Squirrel",
        "emoji": "🐿️",
        "color": "#A98467",
        "motion": "jump",
        "sfx": "chirp",
        "speak": "Squirrel! Tiny bushy tail loves nuts!",
        "fact": "Tiny bushy tail loves nuts!"
      },
      {
        "id": "mouse",
        "label": "Mouse",
        "emoji": "🐭",
        "color": "#CBD5E1",
        "motion": "wiggle",
        "sfx": "squeak",
        "speak": "Mouse! Squeak squeak! Tiny mouse!",
        "fact": "Squeak squeak! Tiny mouse!"
      },
      {
        "id": "rat",
        "label": "Rat",
        "emoji": "🐀",
        "color": "#6C757D",
        "motion": "zoom",
        "sfx": "squeak",
        "speak": "Rat! Quick little whisker runner!",
        "fact": "Quick little whisker runner!"
      },
      {
        "id": "bat",
        "label": "Bat",
        "emoji": "🦇",
        "color": "#3F37C9",
        "motion": "flap",
        "sfx": "wind",
        "speak": "Bat! Flies at night with wings!",
        "fact": "Flies at night with wings!"
      },
      {
        "id": "camel",
        "label": "Camel",
        "emoji": "🐪",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Camel! Ship of the desert!",
        "fact": "Ship of the desert!"
      },
      {
        "id": "crocodile",
        "label": "Crocodile",
        "emoji": "🐊",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Crocodile! Snappy green river swimmer!",
        "fact": "Snappy green river swimmer!"
      },
      {
        "id": "alligator",
        "label": "Alligator",
        "emoji": "🐊",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Alligator! Swims quietly in ponds!",
        "fact": "Swims quietly in ponds!"
      },
      {
        "id": "tortoise",
        "label": "Tortoise",
        "emoji": "🐢",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Tortoise! Walks slowly with strong shell!",
        "fact": "Walks slowly with strong shell!"
      },
      {
        "id": "turtle",
        "label": "Turtle",
        "emoji": "🐢",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "splash",
        "speak": "Turtle! Swims happily in the sea!",
        "fact": "Swims happily in the sea!"
      },
      {
        "id": "snake",
        "label": "Snake",
        "emoji": "🐍",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "hiss",
        "speak": "Snake! Sss! Slithers silently!",
        "fact": "Sss! Slithers silently!"
      },
      {
        "id": "frog",
        "label": "Frog",
        "emoji": "🐸",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "frog",
        "speak": "Frog! Ribbit ribbit! Hops in rain!",
        "fact": "Ribbit ribbit! Hops in rain!"
      },
      {
        "id": "lizard",
        "label": "Lizard",
        "emoji": "🦎",
        "color": "#80ED99",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Lizard! Quick little wall climber!",
        "fact": "Quick little wall climber!"
      },
      {
        "id": "chameleon",
        "label": "Chameleon",
        "emoji": "🦎",
        "color": "#9B5DE5",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Chameleon! Changes colors like magic!",
        "fact": "Changes colors like magic!"
      },
      {
        "id": "whale",
        "label": "Whale",
        "emoji": "🐳",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "splash",
        "speak": "Whale! Biggest ocean giant!",
        "fact": "Biggest ocean giant!"
      },
      {
        "id": "dolphin",
        "label": "Dolphin",
        "emoji": "🐬",
        "color": "#00BBF9",
        "motion": "jump",
        "sfx": "splash",
        "speak": "Dolphin! Friendly jumping sea friend!",
        "fact": "Friendly jumping sea friend!"
      },
      {
        "id": "shark",
        "label": "Shark",
        "emoji": "🦈",
        "color": "#4361EE",
        "motion": "zoom",
        "sfx": "splash",
        "speak": "Shark! Fast swimmer in deep ocean!",
        "fact": "Fast swimmer in deep ocean!"
      },
      {
        "id": "octopus",
        "label": "Octopus",
        "emoji": "🐙",
        "color": "#FF006E",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Octopus! Has eight wiggly arms!",
        "fact": "Has eight wiggly arms!"
      },
      {
        "id": "crab",
        "label": "Crab",
        "emoji": "🦀",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Crab! Walks sideways with pinchers!",
        "fact": "Walks sideways with pinchers!"
      },
      {
        "id": "seal",
        "label": "Seal",
        "emoji": "🦭",
        "color": "#4CC9F0",
        "motion": "bounce",
        "sfx": "bark",
        "speak": "Seal! Claps flippers on the beach!",
        "fact": "Claps flippers on the beach!"
      },
      {
        "id": "penguin",
        "label": "Penguin",
        "emoji": "🐧",
        "color": "#1E1B4B",
        "motion": "wiggle",
        "sfx": "chirp",
        "speak": "Penguin! Waddles in icy snow!",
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
        "speak": "Red! Bright red like an apple!",
        "fact": "Bright red like an apple!"
      },
      {
        "id": "blue",
        "label": "Blue",
        "emoji": "🐳",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "splash",
        "speak": "Blue! Cool blue like the ocean!",
        "fact": "Cool blue like the ocean!"
      },
      {
        "id": "yellow",
        "label": "Yellow",
        "emoji": "🌟",
        "color": "#FFD166",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Yellow! Sunny yellow like a star!",
        "fact": "Sunny yellow like a star!"
      },
      {
        "id": "green",
        "label": "Green",
        "emoji": "🐸",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "frog",
        "speak": "Green! Fresh green like leaves!",
        "fact": "Fresh green like leaves!"
      },
      {
        "id": "orange",
        "label": "Orange",
        "emoji": "🍊",
        "color": "#FB5607",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Orange! Juicy orange like a carrot!",
        "fact": "Juicy orange like a carrot!"
      },
      {
        "id": "purple",
        "label": "Purple",
        "emoji": "🍇",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Purple! Royal purple like grapes!",
        "fact": "Royal purple like grapes!"
      },
      {
        "id": "pink",
        "label": "Pink",
        "emoji": "🪷",
        "color": "#FF85A1",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Pink! Pretty pink like a lotus!",
        "fact": "Pretty pink like a lotus!"
      },
      {
        "id": "brown",
        "label": "Brown",
        "emoji": "🧸",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Brown! Warm brown like a teddy!",
        "fact": "Warm brown like a teddy!"
      },
      {
        "id": "black",
        "label": "Black",
        "emoji": "🖤",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Black! Deep dark night color!",
        "fact": "Deep dark night color!"
      },
      {
        "id": "white",
        "label": "White",
        "emoji": "☁️",
        "color": "#FFFFFF",
        "motion": "float",
        "sfx": "wind",
        "speak": "White! Pure white like fluffy clouds!",
        "fact": "Pure white like fluffy clouds!"
      },
      {
        "id": "grey",
        "label": "Grey",
        "emoji": "🐘",
        "color": "#94A3B8",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Grey! Soft grey like an elephant!",
        "fact": "Soft grey like an elephant!"
      },
      {
        "id": "gold",
        "label": "Gold",
        "emoji": "🥇",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Gold! Shiny golden trophy color!",
        "fact": "Shiny golden trophy color!"
      },
      {
        "id": "silver",
        "label": "Silver",
        "emoji": "🥈",
        "color": "#CBD5E1",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Silver! Sparkling silver moon color!",
        "fact": "Sparkling silver moon color!"
      },
      {
        "id": "violet",
        "label": "Violet",
        "emoji": "🪻",
        "color": "#7209B7",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Violet! Deep purple flower shade!",
        "fact": "Deep purple flower shade!"
      },
      {
        "id": "indigo",
        "label": "Indigo",
        "emoji": "🌌",
        "color": "#3F37C9",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Indigo! Night sky rainbow shade!",
        "fact": "Night sky rainbow shade!"
      },
      {
        "id": "maroon",
        "label": "Maroon",
        "emoji": "🍒",
        "color": "#800F2F",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Maroon! Deep rich dark red!",
        "fact": "Deep rich dark red!"
      },
      {
        "id": "crimson",
        "label": "Crimson",
        "emoji": "🌹",
        "color": "#DC2F02",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Crimson! Bright rose crimson red!",
        "fact": "Bright rose crimson red!"
      },
      {
        "id": "scarlet",
        "label": "Scarlet",
        "emoji": "🌶️",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Scarlet! Fiery bright red-orange!",
        "fact": "Fiery bright red-orange!"
      },
      {
        "id": "ruby",
        "label": "Ruby",
        "emoji": "♦️",
        "color": "#D90429",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Ruby! Sparkling ruby gemstone red!",
        "fact": "Sparkling ruby gemstone red!"
      },
      {
        "id": "coral",
        "label": "Coral",
        "emoji": "🪸",
        "color": "#FF6B6B",
        "motion": "float",
        "sfx": "splash",
        "speak": "Coral! Warm ocean coral pink!",
        "fact": "Warm ocean coral pink!"
      },
      {
        "id": "peach",
        "label": "Peach",
        "emoji": "🍑",
        "color": "#FFADAD",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Peach! Soft sweet peach tint!",
        "fact": "Soft sweet peach tint!"
      },
      {
        "id": "salmon",
        "label": "Salmon",
        "emoji": "🐟",
        "color": "#FF758F",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Salmon! Warm rosy pink-orange!",
        "fact": "Warm rosy pink-orange!"
      },
      {
        "id": "magenta",
        "label": "Magenta",
        "emoji": "🌺",
        "color": "#FF006E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Magenta! Bright vivid pink-purple!",
        "fact": "Bright vivid pink-purple!"
      },
      {
        "id": "fuchsia",
        "label": "Fuchsia",
        "emoji": "🌸",
        "color": "#E01E5A",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Fuchsia! Vibrant flower pink!",
        "fact": "Vibrant flower pink!"
      },
      {
        "id": "rose",
        "label": "Rose",
        "emoji": "🌹",
        "color": "#FB6F92",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Rose! Soft sweet rose petal pink!",
        "fact": "Soft sweet rose petal pink!"
      },
      {
        "id": "lavender",
        "label": "Lavender",
        "emoji": "💐",
        "color": "#C77DFF",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Lavender! Gentle pastel purple!",
        "fact": "Gentle pastel purple!"
      },
      {
        "id": "lilac",
        "label": "Lilac",
        "emoji": "🪻",
        "color": "#E0AAFF",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Lilac! Light dreamy purple shade!",
        "fact": "Light dreamy purple shade!"
      },
      {
        "id": "plum",
        "label": "Plum",
        "emoji": "🟣",
        "color": "#5A189A",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Plum! Rich juicy plum purple!",
        "fact": "Rich juicy plum purple!"
      },
      {
        "id": "navy-blue",
        "label": "Navy Blue",
        "emoji": "⚓",
        "color": "#1D3557",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Navy Blue! Deep sailor uniform blue!",
        "fact": "Deep sailor uniform blue!"
      },
      {
        "id": "sky-blue",
        "label": "Sky Blue",
        "emoji": "🌤️",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "wind",
        "speak": "Sky Blue! Clear daytime sky blue!",
        "fact": "Clear daytime sky blue!"
      },
      {
        "id": "royal-blue",
        "label": "Royal Blue",
        "emoji": "👑",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Royal Blue! Bright regal blue!",
        "fact": "Bright regal blue!"
      },
      {
        "id": "cyan",
        "label": "Cyan",
        "emoji": "💎",
        "color": "#00F5D4",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Cyan! Glowing bright blue-green!",
        "fact": "Glowing bright blue-green!"
      },
      {
        "id": "turquoise",
        "label": "Turquoise",
        "emoji": "🧿",
        "color": "#2EC4B6",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Turquoise! Tropical sea water shade!",
        "fact": "Tropical sea water shade!"
      },
      {
        "id": "teal",
        "label": "Teal",
        "emoji": "🦚",
        "color": "#008080",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Teal! Deep peacock feather blue-green!",
        "fact": "Deep peacock feather blue-green!"
      },
      {
        "id": "aqua",
        "label": "Aqua",
        "emoji": "💧",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Aqua! Fresh sparkling water blue!",
        "fact": "Fresh sparkling water blue!"
      },
      {
        "id": "mint-green",
        "label": "Mint Green",
        "emoji": "🌿",
        "color": "#80ED99",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Mint Green! Cool pastel mint leaf green!",
        "fact": "Cool pastel mint leaf green!"
      },
      {
        "id": "lime-green",
        "label": "Lime Green",
        "emoji": "🍋",
        "color": "#9EF01A",
        "motion": "jump",
        "sfx": "pop",
        "speak": "Lime Green! Zesty bright citrus green!",
        "fact": "Zesty bright citrus green!"
      },
      {
        "id": "olive-green",
        "label": "Olive Green",
        "emoji": "🫒",
        "color": "#709775",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Olive Green! Earthy natural olive shade!",
        "fact": "Earthy natural olive shade!"
      },
      {
        "id": "emerald",
        "label": "Emerald",
        "emoji": "❇️",
        "color": "#10B981",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Emerald! Rich green gemstone color!",
        "fact": "Rich green gemstone color!"
      },
      {
        "id": "forest-green",
        "label": "Forest Green",
        "emoji": "🌲",
        "color": "#2D6A4F",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Forest Green! Deep shady tree green!",
        "fact": "Deep shady tree green!"
      },
      {
        "id": "mustard",
        "label": "Mustard",
        "emoji": "🌼",
        "color": "#E9C46A",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Mustard! Warm golden yellow-brown!",
        "fact": "Warm golden yellow-brown!"
      },
      {
        "id": "lemon-yellow",
        "label": "Lemon Yellow",
        "emoji": "🍋",
        "color": "#FFEE32",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Lemon Yellow! Zingy bright yellow!",
        "fact": "Zingy bright yellow!"
      },
      {
        "id": "amber",
        "label": "Amber",
        "emoji": "🍯",
        "color": "#F59E0B",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Amber! Warm golden honey shade!",
        "fact": "Warm golden honey shade!"
      },
      {
        "id": "cream",
        "label": "Cream",
        "emoji": "🍦",
        "color": "#FFF3B0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Cream! Soft yummy vanilla cream!",
        "fact": "Soft yummy vanilla cream!"
      },
      {
        "id": "beige",
        "label": "Beige",
        "emoji": "🏜️",
        "color": "#E6CCB2",
        "motion": "float",
        "sfx": "wind",
        "speak": "Beige! Warm sandy beach shade!",
        "fact": "Warm sandy beach shade!"
      },
      {
        "id": "ivory",
        "label": "Ivory",
        "emoji": "🐚",
        "color": "#F8F9FA",
        "motion": "float",
        "sfx": "pop",
        "speak": "Ivory! Soft pearl white shade!",
        "fact": "Soft pearl white shade!"
      },
      {
        "id": "tan",
        "label": "Tan",
        "emoji": "🥜",
        "color": "#DDB892",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Tan! Light toasted brown!",
        "fact": "Light toasted brown!"
      },
      {
        "id": "chocolate",
        "label": "Chocolate",
        "emoji": "🍫",
        "color": "#6F4E37",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Chocolate! Rich sweet cocoa brown!",
        "fact": "Rich sweet cocoa brown!"
      },
      {
        "id": "charcoal",
        "label": "Charcoal",
        "emoji": "🪨",
        "color": "#343A40",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Charcoal! Dark smoky stone grey!",
        "fact": "Dark smoky stone grey!"
      },
      {
        "id": "bronze",
        "label": "Bronze",
        "emoji": "🥉",
        "color": "#CD7F32",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Bronze! Shiny warm medal brown!",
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
        "speak": "Pencil! Write and draw neat lines!",
        "fact": "Write and draw neat lines!"
      },
      {
        "id": "pen",
        "label": "Pen",
        "emoji": "🖊️",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Pen! Smooth ink pen for writing!",
        "fact": "Smooth ink pen for writing!"
      },
      {
        "id": "eraser",
        "label": "Eraser",
        "emoji": "🧽",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Eraser! Rubs away pencil mistakes!",
        "fact": "Rubs away pencil mistakes!"
      },
      {
        "id": "sharpener",
        "label": "Sharpener",
        "emoji": "🪚",
        "color": "#FB5607",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Sharpener! Makes your pencil sharp!",
        "fact": "Makes your pencil sharp!"
      },
      {
        "id": "ruler",
        "label": "Ruler",
        "emoji": "📏",
        "color": "#FFD166",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Ruler! Measures straight lines!",
        "fact": "Measures straight lines!"
      },
      {
        "id": "notebook",
        "label": "Notebook",
        "emoji": "📓",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Notebook! Pages for writing and notes!",
        "fact": "Pages for writing and notes!"
      },
      {
        "id": "textbook",
        "label": "Textbook",
        "emoji": "📘",
        "color": "#3A86FF",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Textbook! Full of stories and lessons!",
        "fact": "Full of stories and lessons!"
      },
      {
        "id": "school-bag",
        "label": "School Bag",
        "emoji": "🎒",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "School Bag! Carry your books to school!",
        "fact": "Carry your books to school!"
      },
      {
        "id": "lunch-box",
        "label": "Lunch Box",
        "emoji": "🍱",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Lunch Box! Keeps yummy tiffin fresh!",
        "fact": "Keeps yummy tiffin fresh!"
      },
      {
        "id": "water-bottle",
        "label": "Water Bottle",
        "emoji": "🧴",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Water Bottle! Drink water to stay fresh!",
        "fact": "Drink water to stay fresh!"
      },
      {
        "id": "blackboard",
        "label": "Blackboard",
        "emoji": "⬛",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Blackboard! Teacher writes with chalk here!",
        "fact": "Teacher writes with chalk here!"
      },
      {
        "id": "chalk",
        "label": "Chalk",
        "emoji": "🖍️",
        "color": "#CBD5E1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Chalk! White and colorful chalk sticks!",
        "fact": "White and colorful chalk sticks!"
      },
      {
        "id": "whiteboard",
        "label": "Whiteboard",
        "emoji": "⬜",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Whiteboard! Smooth board for markers!",
        "fact": "Smooth board for markers!"
      },
      {
        "id": "marker",
        "label": "Marker",
        "emoji": "🖍️",
        "color": "#FF006E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Marker! Bright colorful drawing marker!",
        "fact": "Bright colorful drawing marker!"
      },
      {
        "id": "duster",
        "label": "Duster",
        "emoji": "🧹",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Duster! Wipes the board clean!",
        "fact": "Wipes the board clean!"
      },
      {
        "id": "desk",
        "label": "Desk",
        "emoji": "🪑",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Desk! Your neat study table!",
        "fact": "Your neat study table!"
      },
      {
        "id": "chair",
        "label": "Chair",
        "emoji": "🪑",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Chair! Sit comfortably in class!",
        "fact": "Sit comfortably in class!"
      },
      {
        "id": "teacher",
        "label": "Teacher",
        "emoji": "👩‍🏫",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Teacher! Helps us learn new things!",
        "fact": "Helps us learn new things!"
      },
      {
        "id": "student",
        "label": "Student",
        "emoji": "🧑‍🎓",
        "color": "#3A86FF",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Student! Happy curious learner!",
        "fact": "Happy curious learner!"
      },
      {
        "id": "classroom",
        "label": "Classroom",
        "emoji": "🏫",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Classroom! Where friends learn together!",
        "fact": "Where friends learn together!"
      },
      {
        "id": "library",
        "label": "Library",
        "emoji": "📚",
        "color": "#7209B7",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Library! Quiet room full of books!",
        "fact": "Quiet room full of books!"
      },
      {
        "id": "playground",
        "label": "Playground",
        "emoji": "🛝",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Playground! Swings, slides, and playtime!",
        "fact": "Swings, slides, and playtime!"
      },
      {
        "id": "school-bus",
        "label": "School Bus",
        "emoji": "🚌",
        "color": "#FFB703",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "School Bus! Beep beep! Ride to school!",
        "fact": "Beep beep! Ride to school!"
      },
      {
        "id": "bell",
        "label": "Bell",
        "emoji": "🔔",
        "color": "#FFD166",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Bell! Ding dong! School bell rings!",
        "fact": "Ding dong! School bell rings!"
      },
      {
        "id": "globe",
        "label": "Globe",
        "emoji": "🌍",
        "color": "#00BBF9",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Globe! Round model of our Earth!",
        "fact": "Round model of our Earth!"
      },
      {
        "id": "map",
        "label": "Map",
        "emoji": "🗺️",
        "color": "#2EC4B6",
        "motion": "float",
        "sfx": "pop",
        "speak": "Map! Shows countries and oceans!",
        "fact": "Shows countries and oceans!"
      },
      {
        "id": "scissors",
        "label": "Scissors",
        "emoji": "✂️",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Scissors! Snip snip craft paper!",
        "fact": "Snip snip craft paper!"
      },
      {
        "id": "glue-stick",
        "label": "Glue Stick",
        "emoji": "🧴",
        "color": "#4CC9F0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Glue Stick! Sticks craft pictures together!",
        "fact": "Sticks craft pictures together!"
      },
      {
        "id": "crayons",
        "label": "Crayons",
        "emoji": "🖍️",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Crayons! Colorful wax crayons!",
        "fact": "Colorful wax crayons!"
      },
      {
        "id": "paintbrush",
        "label": "Paintbrush",
        "emoji": "🖌️",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Paintbrush! Dips in paint for art!",
        "fact": "Dips in paint for art!"
      },
      {
        "id": "watercolours",
        "label": "Watercolours",
        "emoji": "🎨",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "splash",
        "speak": "Watercolours! Mix colors with water!",
        "fact": "Mix colors with water!"
      },
      {
        "id": "stapler",
        "label": "Stapler",
        "emoji": "📎",
        "color": "#6C757D",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Stapler! Clips pages neatly together!",
        "fact": "Clips pages neatly together!"
      },
      {
        "id": "paper-clip",
        "label": "Paper Clip",
        "emoji": "📎",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Paper Clip! Holds loose sheets together!",
        "fact": "Holds loose sheets together!"
      },
      {
        "id": "folder",
        "label": "Folder",
        "emoji": "📁",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Folder! Keeps worksheets organized!",
        "fact": "Keeps worksheets organized!"
      },
      {
        "id": "calculator",
        "label": "Calculator",
        "emoji": "🧮",
        "color": "#2A9D8F",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Calculator! Helps count big numbers!",
        "fact": "Helps count big numbers!"
      },
      {
        "id": "computer",
        "label": "Computer",
        "emoji": "💻",
        "color": "#3A86FF",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Computer! Smart screen for learning!",
        "fact": "Smart screen for learning!"
      },
      {
        "id": "projector",
        "label": "Projector",
        "emoji": "📽️",
        "color": "#7209B7",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Projector! Shows big pictures on screen!",
        "fact": "Shows big pictures on screen!"
      },
      {
        "id": "microscope",
        "label": "Microscope",
        "emoji": "🔬",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Microscope! Sees tiny invisible things!",
        "fact": "Sees tiny invisible things!"
      },
      {
        "id": "test-tube",
        "label": "Test Tube",
        "emoji": "🧪",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Test Tube! Glass tube for science fun!",
        "fact": "Glass tube for science fun!"
      },
      {
        "id": "magnet",
        "label": "Magnet",
        "emoji": "🧲",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Magnet! Pulls metal things like magic!",
        "fact": "Pulls metal things like magic!"
      },
      {
        "id": "compass",
        "label": "Compass",
        "emoji": "🧭",
        "color": "#FB5607",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Compass! Points North, South, East, West!",
        "fact": "Points North, South, East, West!"
      },
      {
        "id": "protractor",
        "label": "Protractor",
        "emoji": "📐",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Protractor! Measures angles in geometry!",
        "fact": "Measures angles in geometry!"
      },
      {
        "id": "uniform",
        "label": "Uniform",
        "emoji": "👕",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Uniform! Neat school outfit!",
        "fact": "Neat school outfit!"
      },
      {
        "id": "tie",
        "label": "Tie",
        "emoji": "👔",
        "color": "#FF3B5C",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Tie! Smart school necktie!",
        "fact": "Smart school necktie!"
      },
      {
        "id": "id-card",
        "label": "ID Card",
        "emoji": "🪪",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "ID Card! Shows your name and class!",
        "fact": "Shows your name and class!"
      },
      {
        "id": "report-card",
        "label": "Report Card",
        "emoji": "📄",
        "color": "#FFD166",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Report Card! Shows your shiny stars!",
        "fact": "Shows your shiny stars!"
      },
      {
        "id": "trophy",
        "label": "Trophy",
        "emoji": "🏆",
        "color": "#FFB703",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Trophy! Winner prize cup!",
        "fact": "Winner prize cup!"
      },
      {
        "id": "medal",
        "label": "Medal",
        "emoji": "🥇",
        "color": "#F59E0B",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Medal! Gold medal for great effort!",
        "fact": "Gold medal for great effort!"
      },
      {
        "id": "dustbin",
        "label": "Dustbin",
        "emoji": "🗑️",
        "color": "#2EC4B6",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Dustbin! Keeps our classroom clean!",
        "fact": "Keeps our classroom clean!"
      },
      {
        "id": "clock",
        "label": "Clock",
        "emoji": "🕒",
        "color": "#FF5E7E",
        "motion": "spin",
        "sfx": "clock",
        "speak": "Clock! Tick tock! Tells the time!",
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
        "speak": "Mother! Loving mom who cares for us!",
        "fact": "Loving mom who cares for us!"
      },
      {
        "id": "father",
        "label": "Father",
        "emoji": "👨",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Father! Caring dad who guides us!",
        "fact": "Caring dad who guides us!"
      },
      {
        "id": "brother",
        "label": "Brother",
        "emoji": "👦",
        "color": "#00BBF9",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Brother! Fun buddy to play with!",
        "fact": "Fun buddy to play with!"
      },
      {
        "id": "sister",
        "label": "Sister",
        "emoji": "👧",
        "color": "#EC4899",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Sister! Sweet sister and best friend!",
        "fact": "Sweet sister and best friend!"
      },
      {
        "id": "baby",
        "label": "Baby",
        "emoji": "👶",
        "color": "#FFD166",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Baby! Cute little smiling baby!",
        "fact": "Cute little smiling baby!"
      },
      {
        "id": "grandfather",
        "label": "Grandfather",
        "emoji": "👴",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Grandfather! Kind dada or nana telling stories!",
        "fact": "Kind dada or nana telling stories!"
      },
      {
        "id": "grandmother",
        "label": "Grandmother",
        "emoji": "👵",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Grandmother! Sweet dadi or nani with warm hugs!",
        "fact": "Sweet dadi or nani with warm hugs!"
      },
      {
        "id": "uncle",
        "label": "Uncle",
        "emoji": "🧔",
        "color": "#3A86FF",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Uncle! Chacha or mama who brings treats!",
        "fact": "Chacha or mama who brings treats!"
      },
      {
        "id": "aunt",
        "label": "Aunt",
        "emoji": "👩‍🦱",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Aunt! Chachi, bua, or mausi!",
        "fact": "Chachi, bua, or mausi!"
      },
      {
        "id": "cousin",
        "label": "Cousin",
        "emoji": "🧒",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Cousin! Playful cousin friend!",
        "fact": "Playful cousin friend!"
      },
      {
        "id": "son",
        "label": "Son",
        "emoji": "👦",
        "color": "#4CC9F0",
        "motion": "jump",
        "sfx": "pop",
        "speak": "Son! Loving boy in the family!",
        "fact": "Loving boy in the family!"
      },
      {
        "id": "daughter",
        "label": "Daughter",
        "emoji": "👧",
        "color": "#FF5E7E",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Daughter! Bright girl in the family!",
        "fact": "Bright girl in the family!"
      },
      {
        "id": "husband",
        "label": "Husband",
        "emoji": "🤵",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Husband! Caring partner!",
        "fact": "Caring partner!"
      },
      {
        "id": "wife",
        "label": "Wife",
        "emoji": "👰",
        "color": "#EC4899",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Wife! Loving partner!",
        "fact": "Loving partner!"
      },
      {
        "id": "twins",
        "label": "Twins",
        "emoji": "👯",
        "color": "#FFB703",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Twins! Two siblings born together!",
        "fact": "Two siblings born together!"
      },
      {
        "id": "nephew",
        "label": "Nephew",
        "emoji": "🧒",
        "color": "#2EC4B6",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Nephew! Brother or sister's son!",
        "fact": "Brother or sister's son!"
      },
      {
        "id": "niece",
        "label": "Niece",
        "emoji": "👧",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Niece! Brother or sister's daughter!",
        "fact": "Brother or sister's daughter!"
      },
      {
        "id": "parents",
        "label": "Parents",
        "emoji": "👨‍👩‍👧",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Parents! Mom and Dad together!",
        "fact": "Mom and Dad together!"
      },
      {
        "id": "grandparents",
        "label": "Grandparents",
        "emoji": "👴👵",
        "color": "#F59E0B",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Grandparents! Loving elders of the family!",
        "fact": "Loving elders of the family!"
      },
      {
        "id": "family",
        "label": "Family",
        "emoji": "👨‍👩‍👧‍👦",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Family! Everyone living with love!",
        "fact": "Everyone living with love!"
      },
      {
        "id": "friend",
        "label": "Friend",
        "emoji": "🧑‍🤝‍🧑",
        "color": "#4CC9F0",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Friend! Buddy who shares and laughs!",
        "fact": "Buddy who shares and laughs!"
      },
      {
        "id": "neighbour",
        "label": "Neighbour",
        "emoji": "🏘️",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "doorbell",
        "speak": "Neighbour! Friendly people next door!",
        "fact": "Friendly people next door!"
      },
      {
        "id": "boy",
        "label": "Boy",
        "emoji": "👦",
        "color": "#3A86FF",
        "motion": "jump",
        "sfx": "pop",
        "speak": "Boy! Cheerful young boy!",
        "fact": "Cheerful young boy!"
      },
      {
        "id": "girl",
        "label": "Girl",
        "emoji": "👧",
        "color": "#EC4899",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Girl! Cheerful young girl!",
        "fact": "Cheerful young girl!"
      },
      {
        "id": "man",
        "label": "Man",
        "emoji": "👨",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Man! Grown-up gentleman!",
        "fact": "Grown-up gentleman!"
      },
      {
        "id": "woman",
        "label": "Woman",
        "emoji": "👩",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Woman! Grown-up lady!",
        "fact": "Grown-up lady!"
      },
      {
        "id": "toddler",
        "label": "Toddler",
        "emoji": "🧒",
        "color": "#FFD166",
        "motion": "wiggle",
        "sfx": "boing",
        "speak": "Toddler! Little one learning to walk!",
        "fact": "Little one learning to walk!"
      },
      {
        "id": "teenager",
        "label": "Teenager",
        "emoji": "🧑",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Teenager! Growing school student!",
        "fact": "Growing school student!"
      },
      {
        "id": "elder",
        "label": "Elder",
        "emoji": "🧓",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Elder! Wise senior family member!",
        "fact": "Wise senior family member!"
      },
      {
        "id": "guest",
        "label": "Guest",
        "emoji": "🙋",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "doorbell",
        "speak": "Guest! Welcome visitor at home!",
        "fact": "Welcome visitor at home!"
      },
      {
        "id": "doctor",
        "label": "Doctor",
        "emoji": "👨‍⚕️",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Doctor! Helps us stay healthy!",
        "fact": "Helps us stay healthy!"
      },
      {
        "id": "nurse",
        "label": "Nurse",
        "emoji": "👩‍⚕️",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Nurse! Cares kindly for patients!",
        "fact": "Cares kindly for patients!"
      },
      {
        "id": "police-officer",
        "label": "Police Officer",
        "emoji": "👮",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "siren",
        "speak": "Police Officer! Keeps our neighborhood safe!",
        "fact": "Keeps our neighborhood safe!"
      },
      {
        "id": "firefighter",
        "label": "Firefighter",
        "emoji": "👨‍🚒",
        "color": "#E63946",
        "motion": "zoom",
        "sfx": "siren",
        "speak": "Firefighter! Puts out fires bravely!",
        "fact": "Puts out fires bravely!"
      },
      {
        "id": "postman",
        "label": "Postman",
        "emoji": "📬",
        "color": "#FB5607",
        "motion": "zoom",
        "sfx": "doorbell",
        "speak": "Postman! Delivers letters and parcels!",
        "fact": "Delivers letters and parcels!"
      },
      {
        "id": "chef",
        "label": "Chef",
        "emoji": "👨‍🍳",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Chef! Cooks tasty healthy food!",
        "fact": "Cooks tasty healthy food!"
      },
      {
        "id": "farmer",
        "label": "Farmer",
        "emoji": "👩‍🌾",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "moo",
        "speak": "Farmer! Grows fresh fruits and veggies!",
        "fact": "Grows fresh fruits and veggies!"
      },
      {
        "id": "driver",
        "label": "Driver",
        "emoji": "🚕",
        "color": "#F59E0B",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Driver! Drives vehicles safely!",
        "fact": "Drives vehicles safely!"
      },
      {
        "id": "pilot",
        "label": "Pilot",
        "emoji": "👨‍✈️",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "plane",
        "speak": "Pilot! Flies aeroplanes in the sky!",
        "fact": "Flies aeroplanes in the sky!"
      },
      {
        "id": "astronaut",
        "label": "Astronaut",
        "emoji": "👩‍🚀",
        "color": "#7209B7",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Astronaut! Travels to space and moon!",
        "fact": "Travels to space and moon!"
      },
      {
        "id": "singer",
        "label": "Singer",
        "emoji": "🎤",
        "color": "#EC4899",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Singer! Sings sweet melodies!",
        "fact": "Sings sweet melodies!"
      },
      {
        "id": "dancer",
        "label": "Dancer",
        "emoji": "💃",
        "color": "#FF006E",
        "motion": "swing",
        "sfx": "drum",
        "speak": "Dancer! Dances joyfully to music!",
        "fact": "Dances joyfully to music!"
      },
      {
        "id": "artist",
        "label": "Artist",
        "emoji": "👩‍🎨",
        "color": "#9B5DE5",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Artist! Paints colorful pictures!",
        "fact": "Paints colorful pictures!"
      },
      {
        "id": "judge",
        "label": "Judge",
        "emoji": "👩‍⚖️",
        "color": "#6C757D",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Judge! Makes fair decisions!",
        "fact": "Makes fair decisions!"
      },
      {
        "id": "soldier",
        "label": "Soldier",
        "emoji": "🪖",
        "color": "#2A9D8F",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Soldier! Protects our nation bravely!",
        "fact": "Protects our nation bravely!"
      },
      {
        "id": "barber",
        "label": "Barber",
        "emoji": "💈",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Barber! Gives neat haircuts!",
        "fact": "Gives neat haircuts!"
      },
      {
        "id": "tailor",
        "label": "Tailor",
        "emoji": "🧵",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Tailor! Stitches pretty clothes!",
        "fact": "Stitches pretty clothes!"
      },
      {
        "id": "carpenter",
        "label": "Carpenter",
        "emoji": "🪚",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "drum",
        "speak": "Carpenter! Makes wooden tables and chairs!",
        "fact": "Makes wooden tables and chairs!"
      },
      {
        "id": "plumber",
        "label": "Plumber",
        "emoji": "🔧",
        "color": "#00BBF9",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Plumber! Fixes water taps and pipes!",
        "fact": "Fixes water taps and pipes!"
      },
      {
        "id": "electrician",
        "label": "Electrician",
        "emoji": "💡",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Electrician! Fixes lights and switches!",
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
        "speak": "Taj Mahal! White marble wonder in Agra, India!",
        "fact": "White marble wonder in Agra, India!"
      },
      {
        "id": "red-fort",
        "label": "Red Fort",
        "emoji": "🏰",
        "color": "#E63946",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Red Fort! Historic red sandstone fort in Delhi!",
        "fact": "Historic red sandstone fort in Delhi!"
      },
      {
        "id": "india-gate",
        "label": "India Gate",
        "emoji": "🏛️",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "India Gate! Famous monument in New Delhi!",
        "fact": "Famous monument in New Delhi!"
      },
      {
        "id": "qutub-minar",
        "label": "Qutub Minar",
        "emoji": "🗼",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Qutub Minar! Tall historic tower in Delhi!",
        "fact": "Tall historic tower in Delhi!"
      },
      {
        "id": "hawa-mahal",
        "label": "Hawa Mahal",
        "emoji": "🏯",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Hawa Mahal! Palace of Winds in Jaipur!",
        "fact": "Palace of Winds in Jaipur!"
      },
      {
        "id": "gateway-of-india",
        "label": "Gateway of India",
        "emoji": "🏛️",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "splash",
        "speak": "Gateway of India! Famous seafront arch in Mumbai!",
        "fact": "Famous seafront arch in Mumbai!"
      },
      {
        "id": "golden-temple",
        "label": "Golden Temple",
        "emoji": "✨",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Golden Temple! Peaceful shiny temple in Amritsar!",
        "fact": "Peaceful shiny temple in Amritsar!"
      },
      {
        "id": "charminar",
        "label": "Charminar",
        "emoji": "🕌",
        "color": "#2EC4B6",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Charminar! Four-minaret landmark in Hyderabad!",
        "fact": "Four-minaret landmark in Hyderabad!"
      },
      {
        "id": "mysore-palace",
        "label": "Mysore Palace",
        "emoji": "👑",
        "color": "#9B5DE5",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Mysore Palace! Grand illuminated royal palace!",
        "fact": "Grand illuminated royal palace!"
      },
      {
        "id": "victoria-memorial",
        "label": "Victoria Memorial",
        "emoji": "🏛️",
        "color": "#CBD5E1",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Victoria Memorial! White marble landmark in Kolkata!",
        "fact": "White marble landmark in Kolkata!"
      },
      {
        "id": "ajanta-caves",
        "label": "Ajanta Caves",
        "emoji": "🪨",
        "color": "#A98467",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Ajanta Caves! Ancient painted rock caves!",
        "fact": "Ancient painted rock caves!"
      },
      {
        "id": "ellora-caves",
        "label": "Ellora Caves",
        "emoji": "⛰️",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Ellora Caves! Amazing carved stone temples!",
        "fact": "Amazing carved stone temples!"
      },
      {
        "id": "sun-temple--konark",
        "label": "Sun Temple (Konark)",
        "emoji": "☀️",
        "color": "#F59E0B",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Sun Temple (Konark)! Shaped like a giant chariot!",
        "fact": "Shaped like a giant chariot!"
      },
      {
        "id": "hampi",
        "label": "Hampi",
        "emoji": "🏛️",
        "color": "#FF9F1C",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Hampi! Ancient stone chariot city!",
        "fact": "Ancient stone chariot city!"
      },
      {
        "id": "statue-of-unity",
        "label": "Statue of Unity",
        "emoji": "🗽",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Statue of Unity! World's tallest statue in Gujarat!",
        "fact": "World's tallest statue in Gujarat!"
      },
      {
        "id": "lotus-temple",
        "label": "Lotus Temple",
        "emoji": "🪷",
        "color": "#FF85A1",
        "motion": "float",
        "sfx": "bell",
        "speak": "Lotus Temple! Shaped like a blooming white lotus!",
        "fact": "Shaped like a blooming white lotus!"
      },
      {
        "id": "amber-fort",
        "label": "Amber Fort",
        "emoji": "🏰",
        "color": "#F4A261",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Amber Fort! Hilltop royal fort in Jaipur!",
        "fact": "Hilltop royal fort in Jaipur!"
      },
      {
        "id": "meenakshi-temple",
        "label": "Meenakshi Temple",
        "emoji": "🛕",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Meenakshi Temple! Colorful tall temple towers in Madurai!",
        "fact": "Colorful tall temple towers in Madurai!"
      },
      {
        "id": "dal-lake",
        "label": "Dal Lake",
        "emoji": "🚣",
        "color": "#00BBF9",
        "motion": "float",
        "sfx": "splash",
        "speak": "Dal Lake! Pretty floating shikara boats in Kashmir!",
        "fact": "Pretty floating shikara boats in Kashmir!"
      },
      {
        "id": "varanasi-ghats",
        "label": "Varanasi Ghats",
        "emoji": "🪔",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Varanasi Ghats! Glowing evening lamps by the river!",
        "fact": "Glowing evening lamps by the river!"
      },
      {
        "id": "eiffel-tower",
        "label": "Eiffel Tower",
        "emoji": "🗼",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Eiffel Tower! Famous iron tower in Paris!",
        "fact": "Famous iron tower in Paris!"
      },
      {
        "id": "statue-of-liberty",
        "label": "Statue of Liberty",
        "emoji": "🗽",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Statue of Liberty! Holding a bright torch in New York!",
        "fact": "Holding a bright torch in New York!"
      },
      {
        "id": "great-wall-of-china",
        "label": "Great Wall of China",
        "emoji": "🧱",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "drum",
        "speak": "Great Wall of China! Longest stone wall across hills!",
        "fact": "Longest stone wall across hills!"
      },
      {
        "id": "pyramids-of-giza",
        "label": "Pyramids of Giza",
        "emoji": "🔺",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Pyramids of Giza! Ancient triangle wonders in Egypt!",
        "fact": "Ancient triangle wonders in Egypt!"
      },
      {
        "id": "colosseum",
        "label": "Colosseum",
        "emoji": "🏟️",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Colosseum! Ancient oval arena in Rome!",
        "fact": "Ancient oval arena in Rome!"
      },
      {
        "id": "big-ben",
        "label": "Big Ben",
        "emoji": "🕰️",
        "color": "#F59E0B",
        "motion": "swing",
        "sfx": "clock",
        "speak": "Big Ben! Famous giant clock tower in London!",
        "fact": "Famous giant clock tower in London!"
      },
      {
        "id": "leaning-tower-of-pisa",
        "label": "Leaning Tower of Pisa",
        "emoji": "🗼",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "boing",
        "speak": "Leaning Tower of Pisa! Fun tilted white tower in Italy!",
        "fact": "Fun tilted white tower in Italy!"
      },
      {
        "id": "sydney-opera-house",
        "label": "Sydney Opera House",
        "emoji": "🎭",
        "color": "#FFFFFF",
        "motion": "float",
        "sfx": "piano",
        "speak": "Sydney Opera House! Shaped like giant white sails!",
        "fact": "Shaped like giant white sails!"
      },
      {
        "id": "burj-khalifa",
        "label": "Burj Khalifa",
        "emoji": "🏙️",
        "color": "#00BBF9",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Burj Khalifa! Tallest skyscraper in Dubai!",
        "fact": "Tallest skyscraper in Dubai!"
      },
      {
        "id": "mount-fuji",
        "label": "Mount Fuji",
        "emoji": "🗻",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Mount Fuji! Snow-capped cone volcano in Japan!",
        "fact": "Snow-capped cone volcano in Japan!"
      },
      {
        "id": "mount-everest",
        "label": "Mount Everest",
        "emoji": "🏔️",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Mount Everest! Highest snowy mountain on Earth!",
        "fact": "Highest snowy mountain on Earth!"
      },
      {
        "id": "niagara-falls",
        "label": "Niagara Falls",
        "emoji": "🌊",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Niagara Falls! Roaring giant waterfalls!",
        "fact": "Roaring giant waterfalls!"
      },
      {
        "id": "grand-canyon",
        "label": "Grand Canyon",
        "emoji": "🏜️",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Grand Canyon! Deep colorful red rock valley!",
        "fact": "Deep colorful red rock valley!"
      },
      {
        "id": "machu-picchu",
        "label": "Machu Picchu",
        "emoji": "⛰️",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "wind",
        "speak": "Machu Picchu! Mountain sky city in Peru!",
        "fact": "Mountain sky city in Peru!"
      },
      {
        "id": "christ-the-redeemer",
        "label": "Christ the Redeemer",
        "emoji": "⛰️",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Christ the Redeemer! Hilltop statue in Rio!",
        "fact": "Hilltop statue in Rio!"
      },
      {
        "id": "petra",
        "label": "Petra",
        "emoji": "🪨",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Petra! Rose-red city carved into rock!",
        "fact": "Rose-red city carved into rock!"
      },
      {
        "id": "stonehenge",
        "label": "Stonehenge",
        "emoji": "🪨",
        "color": "#6C757D",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Stonehenge! Ancient giant stone circle!",
        "fact": "Ancient giant stone circle!"
      },
      {
        "id": "acropolis",
        "label": "Acropolis",
        "emoji": "🏛️",
        "color": "#CBD5E1",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Acropolis! Ancient hilltop temples in Athens!",
        "fact": "Ancient hilltop temples in Athens!"
      },
      {
        "id": "louvre-museum",
        "label": "Louvre Museum",
        "emoji": "🖼️",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Louvre Museum! Glass pyramid art museum in Paris!",
        "fact": "Glass pyramid art museum in Paris!"
      },
      {
        "id": "buckingham-palace",
        "label": "Buckingham Palace",
        "emoji": "👑",
        "color": "#E63946",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Buckingham Palace! Royal palace in London!",
        "fact": "Royal palace in London!"
      },
      {
        "id": "white-house",
        "label": "White House",
        "emoji": "🏛️",
        "color": "#FFFFFF",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "White House! Famous white mansion in Washington!",
        "fact": "Famous white mansion in Washington!"
      },
      {
        "id": "golden-gate-bridge",
        "label": "Golden Gate Bridge",
        "emoji": "🌉",
        "color": "#E63946",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Golden Gate Bridge! Giant red suspension bridge!",
        "fact": "Giant red suspension bridge!"
      },
      {
        "id": "mount-rushmore",
        "label": "Mount Rushmore",
        "emoji": "⛰️",
        "color": "#94A3B8",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Mount Rushmore! Four faces carved on a mountain!",
        "fact": "Four faces carved on a mountain!"
      },
      {
        "id": "great-barrier-reef",
        "label": "Great Barrier Reef",
        "emoji": "🐠",
        "color": "#00BBF9",
        "motion": "float",
        "sfx": "splash",
        "speak": "Great Barrier Reef! Colorful coral sea underwater!",
        "fact": "Colorful coral sea underwater!"
      },
      {
        "id": "amazon-rainforest",
        "label": "Amazon Rainforest",
        "emoji": "🌳",
        "color": "#38B000",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Amazon Rainforest! Giant green jungle full of birds!",
        "fact": "Giant green jungle full of birds!"
      },
      {
        "id": "sahara-desert",
        "label": "Sahara Desert",
        "emoji": "🐪",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Sahara Desert! Vast golden sand dunes!",
        "fact": "Vast golden sand dunes!"
      },
      {
        "id": "victoria-falls",
        "label": "Victoria Falls",
        "emoji": "🌊",
        "color": "#4CC9F0",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Victoria Falls! Thundering misty waterfall!",
        "fact": "Thundering misty waterfall!"
      },
      {
        "id": "angkor-wat",
        "label": "Angkor Wat",
        "emoji": "🛕",
        "color": "#A98467",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Angkor Wat! Giant ancient temple complex!",
        "fact": "Giant ancient temple complex!"
      },
      {
        "id": "kremlin",
        "label": "Kremlin",
        "emoji": "🏰",
        "color": "#FF3B5C",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Kremlin! Colorful domes in Moscow!",
        "fact": "Colorful domes in Moscow!"
      },
      {
        "id": "sagrada-familia",
        "label": "Sagrada Familia",
        "emoji": "⛪",
        "color": "#9B5DE5",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Sagrada Familia! Artistic soaring towers in Barcelona!",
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
        "speak": "Peacock! Dances in the rain! (मोर)",
        "fact": "Dances in the rain! (मोर)"
      },
      {
        "id": "crow",
        "label": "Crow",
        "emoji": "🐦‍⬛",
        "color": "#1E1B4B",
        "motion": "flap",
        "sfx": "crow",
        "speak": "Crow! Caw caw! Clever black bird!",
        "fact": "Caw caw! Clever black bird!"
      },
      {
        "id": "butterfly",
        "label": "Butterfly",
        "emoji": "🦋",
        "color": "#EC4899",
        "motion": "flap",
        "sfx": "sparkle",
        "speak": "Butterfly! Flutters with colorful wings!",
        "fact": "Flutters with colorful wings!"
      },
      {
        "id": "honeybee",
        "label": "Honeybee",
        "emoji": "🐝",
        "color": "#FFB703",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Honeybee! Bzzz! Makes sweet golden honey!",
        "fact": "Bzzz! Makes sweet golden honey!"
      },
      {
        "id": "parrot",
        "label": "Parrot",
        "emoji": "🦜",
        "color": "#06D6A0",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Parrot! Green talking bird loves chillies!",
        "fact": "Green talking bird loves chillies!"
      },
      {
        "id": "sparrow",
        "label": "Sparrow",
        "emoji": "🐦",
        "color": "#A98467",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Sparrow! Chirp chirp! Tiny cute bird!",
        "fact": "Chirp chirp! Tiny cute bird!"
      },
      {
        "id": "pigeon",
        "label": "Pigeon",
        "emoji": "🕊️",
        "color": "#94A3B8",
        "motion": "flap",
        "sfx": "coo",
        "speak": "Pigeon! Coo coo! Gentle messenger bird!",
        "fact": "Coo coo! Gentle messenger bird!"
      },
      {
        "id": "owl",
        "label": "Owl",
        "emoji": "🦉",
        "color": "#8D5524",
        "motion": "wiggle",
        "sfx": "hoot",
        "speak": "Owl! Hoot hoot! Awake at night!",
        "fact": "Hoot hoot! Awake at night!"
      },
      {
        "id": "eagle",
        "label": "Eagle",
        "emoji": "🦅",
        "color": "#6F4E37",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Eagle! Soars high in the sky!",
        "fact": "Soars high in the sky!"
      },
      {
        "id": "duck",
        "label": "Duck",
        "emoji": "🦆",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "quack",
        "speak": "Duck! Quack quack! Swims in ponds!",
        "fact": "Quack quack! Swims in ponds!"
      },
      {
        "id": "swan",
        "label": "Swan",
        "emoji": "🦢",
        "color": "#FFFFFF",
        "motion": "float",
        "sfx": "splash",
        "speak": "Swan! Graceful white lake bird!",
        "fact": "Graceful white lake bird!"
      },
      {
        "id": "flamingo",
        "label": "Flamingo",
        "emoji": "🦩",
        "color": "#FF85A1",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Flamingo! Tall pink bird stands on one leg!",
        "fact": "Tall pink bird stands on one leg!"
      },
      {
        "id": "rooster",
        "label": "Rooster",
        "emoji": "🐓",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "crow",
        "speak": "Rooster! Cock-a-doodle-doo! Good morning!",
        "fact": "Cock-a-doodle-doo! Good morning!"
      },
      {
        "id": "hen",
        "label": "Hen",
        "emoji": "🐔",
        "color": "#FB5607",
        "motion": "wiggle",
        "sfx": "cluck",
        "speak": "Hen! Cluck cluck! Lays fresh eggs!",
        "fact": "Cluck cluck! Lays fresh eggs!"
      },
      {
        "id": "chick",
        "label": "Chick",
        "emoji": "🐥",
        "color": "#FFEE32",
        "motion": "jump",
        "sfx": "chirp",
        "speak": "Chick! Cheep cheep! Fluffy yellow baby!",
        "fact": "Cheep cheep! Fluffy yellow baby!"
      },
      {
        "id": "turkey",
        "label": "Turkey",
        "emoji": "🦃",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "cluck",
        "speak": "Turkey! Gobble gobble! Big fan tail!",
        "fact": "Gobble gobble! Big fan tail!"
      },
      {
        "id": "ostrich",
        "label": "Ostrich",
        "emoji": "🦤",
        "color": "#6C757D",
        "motion": "zoom",
        "sfx": "boing",
        "speak": "Ostrich! Biggest fast running bird!",
        "fact": "Biggest fast running bird!"
      },
      {
        "id": "kingfisher",
        "label": "Kingfisher",
        "emoji": "🐦",
        "color": "#00BBF9",
        "motion": "flap",
        "sfx": "splash",
        "speak": "Kingfisher! Dives swiftly to catch fish!",
        "fact": "Dives swiftly to catch fish!"
      },
      {
        "id": "woodpecker",
        "label": "Woodpecker",
        "emoji": "🐦",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "drum",
        "speak": "Woodpecker! Tap tap tap on tree trunks!",
        "fact": "Tap tap tap on tree trunks!"
      },
      {
        "id": "hummingbird",
        "label": "Hummingbird",
        "emoji": "🐦",
        "color": "#06D6A0",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Hummingbird! Tiny bird flaps super fast!",
        "fact": "Tiny bird flaps super fast!"
      },
      {
        "id": "crane",
        "label": "Crane",
        "emoji": "🦢",
        "color": "#CBD5E1",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Crane! Long legs wading in water!",
        "fact": "Long legs wading in water!"
      },
      {
        "id": "pelican",
        "label": "Pelican",
        "emoji": "🦢",
        "color": "#FFFFFF",
        "motion": "flap",
        "sfx": "splash",
        "speak": "Pelican! Big beak pouch scoops fish!",
        "fact": "Big beak pouch scoops fish!"
      },
      {
        "id": "seagull",
        "label": "Seagull",
        "emoji": "🕊️",
        "color": "#4CC9F0",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Seagull! Flies over sandy ocean beaches!",
        "fact": "Flies over sandy ocean beaches!"
      },
      {
        "id": "hawk",
        "label": "Hawk",
        "emoji": "🦅",
        "color": "#A98467",
        "motion": "flap",
        "sfx": "chirp",
        "speak": "Hawk! Sharp eyes spot from high up!",
        "fact": "Sharp eyes spot from high up!"
      },
      {
        "id": "falcon",
        "label": "Falcon",
        "emoji": "🦅",
        "color": "#64748B",
        "motion": "zoom",
        "sfx": "wind",
        "speak": "Falcon! Fastest flying bird!",
        "fact": "Fastest flying bird!"
      },
      {
        "id": "cuckoo",
        "label": "Cuckoo",
        "emoji": "🐦",
        "color": "#1E1B4B",
        "motion": "flap",
        "sfx": "coo",
        "speak": "Cuckoo! Koo-hoo! Sings in mango trees!",
        "fact": "Koo-hoo! Sings in mango trees!"
      },
      {
        "id": "myna",
        "label": "Myna",
        "emoji": "🐦",
        "color": "#6F4E37",
        "motion": "bounce",
        "sfx": "chirp",
        "speak": "Myna! Chatty brown singing bird!",
        "fact": "Chatty brown singing bird!"
      },
      {
        "id": "stork",
        "label": "Stork",
        "emoji": "🦢",
        "color": "#FFFFFF",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Stork! Tall white bird with long beak!",
        "fact": "Tall white bird with long beak!"
      },
      {
        "id": "vulture",
        "label": "Vulture",
        "emoji": "🦅",
        "color": "#6C757D",
        "motion": "flap",
        "sfx": "wind",
        "speak": "Vulture! Glides high in warm air!",
        "fact": "Glides high in warm air!"
      },
      {
        "id": "robin",
        "label": "Robin",
        "emoji": "🐦",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "chirp",
        "speak": "Robin! Cute little red-breasted bird!",
        "fact": "Cute little red-breasted bird!"
      },
      {
        "id": "ladybug",
        "label": "Ladybug",
        "emoji": "🐞",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "buzz",
        "speak": "Ladybug! Red shell with cute black spots!",
        "fact": "Red shell with cute black spots!"
      },
      {
        "id": "ant",
        "label": "Ant",
        "emoji": "🐜",
        "color": "#1E1B4B",
        "motion": "zoom",
        "sfx": "pop",
        "speak": "Ant! Tiny strong team worker!",
        "fact": "Tiny strong team worker!"
      },
      {
        "id": "grasshopper",
        "label": "Grasshopper",
        "emoji": "🦗",
        "color": "#38B000",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Grasshopper! Leaps high across green grass!",
        "fact": "Leaps high across green grass!"
      },
      {
        "id": "cricket",
        "label": "Cricket",
        "emoji": "🦗",
        "color": "#2A9D8F",
        "motion": "wiggle",
        "sfx": "chirp",
        "speak": "Cricket! Chirps sweet night songs!",
        "fact": "Chirps sweet night songs!"
      },
      {
        "id": "dragonfly",
        "label": "Dragonfly",
        "emoji": "🪰",
        "color": "#00BBF9",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Dragonfly! Four shimmering clear wings!",
        "fact": "Four shimmering clear wings!"
      },
      {
        "id": "firefly",
        "label": "Firefly",
        "emoji": "✨",
        "color": "#FFEE32",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Firefly! Glows like a tiny night lantern!",
        "fact": "Glows like a tiny night lantern!"
      },
      {
        "id": "caterpillar",
        "label": "Caterpillar",
        "emoji": "🐛",
        "color": "#80ED99",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Caterpillar! Munches leaves to become butterfly!",
        "fact": "Munches leaves to become butterfly!"
      },
      {
        "id": "beetle",
        "label": "Beetle",
        "emoji": "🪲",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "buzz",
        "speak": "Beetle! Shiny hard-shelled little bug!",
        "fact": "Shiny hard-shelled little bug!"
      },
      {
        "id": "mosquito",
        "label": "Mosquito",
        "emoji": "🦟",
        "color": "#6C757D",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Mosquito! Tiny buzzing night flyer!",
        "fact": "Tiny buzzing night flyer!"
      },
      {
        "id": "housefly",
        "label": "Housefly",
        "emoji": "🪰",
        "color": "#343A40",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Housefly! Zips fast around rooms!",
        "fact": "Zips fast around rooms!"
      },
      {
        "id": "spider",
        "label": "Spider",
        "emoji": "🕷️",
        "color": "#1E1B4B",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Spider! Spins silky webs with 8 legs!",
        "fact": "Spins silky webs with 8 legs!"
      },
      {
        "id": "snail",
        "label": "Snail",
        "emoji": "🐌",
        "color": "#DDA15E",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Snail! Carries its cozy spiral home!",
        "fact": "Carries its cozy spiral home!"
      },
      {
        "id": "worm",
        "label": "Worm",
        "emoji": "🪱",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Worm! Helps garden soil stay healthy!",
        "fact": "Helps garden soil stay healthy!"
      },
      {
        "id": "moth",
        "label": "Moth",
        "emoji": "🦋",
        "color": "#A98467",
        "motion": "flap",
        "sfx": "wind",
        "speak": "Moth! Soft wings visit porch lights!",
        "fact": "Soft wings visit porch lights!"
      },
      {
        "id": "wasp",
        "label": "Wasp",
        "emoji": "🐝",
        "color": "#F59E0B",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Wasp! Yellow and black striped flyer!",
        "fact": "Yellow and black striped flyer!"
      },
      {
        "id": "bumblebee",
        "label": "Bumblebee",
        "emoji": "🐝",
        "color": "#FFD166",
        "motion": "bounce",
        "sfx": "buzz",
        "speak": "Bumblebee! Fuzzy round pollen helper!",
        "fact": "Fuzzy round pollen helper!"
      },
      {
        "id": "cicada",
        "label": "Cicada",
        "emoji": "🦗",
        "color": "#52B788",
        "motion": "wiggle",
        "sfx": "chirp",
        "speak": "Cicada! Sings loudly on sunny summer trees!",
        "fact": "Sings loudly on sunny summer trees!"
      },
      {
        "id": "praying-mantis",
        "label": "Praying Mantis",
        "emoji": "🦗",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Praying Mantis! Green camouflaged leaf hunter!",
        "fact": "Green camouflaged leaf hunter!"
      },
      {
        "id": "cockroach",
        "label": "Cockroach",
        "emoji": "🪳",
        "color": "#6F4E37",
        "motion": "zoom",
        "sfx": "pop",
        "speak": "Cockroach! Quick night kitchen crawler!",
        "fact": "Quick night kitchen crawler!"
      },
      {
        "id": "silkworm",
        "label": "Silkworm",
        "emoji": "🐛",
        "color": "#FFFFFF",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Silkworm! Spins soft shiny silk threads!",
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
        "speak": "Train! Choo choo! Rides on iron tracks!",
        "fact": "Choo choo! Rides on iron tracks!"
      },
      {
        "id": "aeroplane",
        "label": "Aeroplane",
        "emoji": "✈️",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "plane",
        "speak": "Aeroplane! Zooms high above the clouds!",
        "fact": "Zooms high above the clouds!"
      },
      {
        "id": "ambulance",
        "label": "Ambulance",
        "emoji": "🚑",
        "color": "#FF3B5C",
        "motion": "zoom",
        "sfx": "siren",
        "speak": "Ambulance! Wee-ooo! Helps sick people fast!",
        "fact": "Wee-ooo! Helps sick people fast!"
      },
      {
        "id": "fire-truck",
        "label": "Fire Truck",
        "emoji": "🚒",
        "color": "#D90429",
        "motion": "zoom",
        "sfx": "siren",
        "speak": "Fire Truck! Wee-ooo! Brings water and ladders!",
        "fact": "Wee-ooo! Brings water and ladders!"
      },
      {
        "id": "police-car",
        "label": "Police Car",
        "emoji": "🚓",
        "color": "#4361EE",
        "motion": "zoom",
        "sfx": "siren",
        "speak": "Police Car! Beep wee-ooo! Patrols safely!",
        "fact": "Beep wee-ooo! Patrols safely!"
      },
      {
        "id": "car",
        "label": "Car",
        "emoji": "🚗",
        "color": "#FF5E7E",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Car! Beep beep! Family road car!",
        "fact": "Beep beep! Family road car!"
      },
      {
        "id": "school-bus",
        "label": "School Bus",
        "emoji": "🚌",
        "color": "#FFB703",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "School Bus! Big yellow bus for kids!",
        "fact": "Big yellow bus for kids!"
      },
      {
        "id": "truck",
        "label": "Truck",
        "emoji": "🚚",
        "color": "#2A9D8F",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Truck! Honk honk! Carries heavy goods!",
        "fact": "Honk honk! Carries heavy goods!"
      },
      {
        "id": "bicycle",
        "label": "Bicycle",
        "emoji": "🚲",
        "color": "#06D6A0",
        "motion": "zoom",
        "sfx": "bell",
        "speak": "Bicycle! Tring tring! Pedal with your legs!",
        "fact": "Tring tring! Pedal with your legs!"
      },
      {
        "id": "motorcycle",
        "label": "Motorcycle",
        "emoji": "🏍️",
        "color": "#FB5607",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Motorcycle! Vroom vroom! Fast two-wheeler!",
        "fact": "Vroom vroom! Fast two-wheeler!"
      },
      {
        "id": "scooter",
        "label": "Scooter",
        "emoji": "🛵",
        "color": "#00BBF9",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Scooter! Beep beep! Fun city ride!",
        "fact": "Beep beep! Fun city ride!"
      },
      {
        "id": "auto-rickshaw",
        "label": "Auto Rickshaw",
        "emoji": "🛺",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Auto Rickshaw! Three-wheeler city tuk-tuk!",
        "fact": "Three-wheeler city tuk-tuk!"
      },
      {
        "id": "tractor",
        "label": "Tractor",
        "emoji": "🚜",
        "color": "#38B000",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Tractor! Helps farmers plow fields!",
        "fact": "Helps farmers plow fields!"
      },
      {
        "id": "helicopter",
        "label": "Helicopter",
        "emoji": "🚁",
        "color": "#9B5DE5",
        "motion": "float",
        "sfx": "plane",
        "speak": "Helicopter! Whirring blades lift straight up!",
        "fact": "Whirring blades lift straight up!"
      },
      {
        "id": "rocket",
        "label": "Rocket",
        "emoji": "🚀",
        "color": "#FF3B5C",
        "motion": "jump",
        "sfx": "plane",
        "speak": "Rocket! 3, 2, 1 blast off to space!",
        "fact": "3, 2, 1 blast off to space!"
      },
      {
        "id": "ship",
        "label": "Ship",
        "emoji": "🚢",
        "color": "#4361EE",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Ship! Sails across big deep oceans!",
        "fact": "Sails across big deep oceans!"
      },
      {
        "id": "boat",
        "label": "Boat",
        "emoji": "⛵",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "splash",
        "speak": "Boat! Floats gently on lakes and rivers!",
        "fact": "Floats gently on lakes and rivers!"
      },
      {
        "id": "submarine",
        "label": "Submarine",
        "emoji": "🚤",
        "color": "#2A9D8F",
        "motion": "float",
        "sfx": "splash",
        "speak": "Submarine! Dives deep underwater!",
        "fact": "Dives deep underwater!"
      },
      {
        "id": "metro-train",
        "label": "Metro Train",
        "emoji": "🚇",
        "color": "#7209B7",
        "motion": "zoom",
        "sfx": "train",
        "speak": "Metro Train! Fast electric city train!",
        "fact": "Fast electric city train!"
      },
      {
        "id": "tram",
        "label": "Tram",
        "emoji": "🚋",
        "color": "#FF9F1C",
        "motion": "zoom",
        "sfx": "bell",
        "speak": "Tram! Ding ding! Street rail car!",
        "fact": "Ding ding! Street rail car!"
      },
      {
        "id": "taxi",
        "label": "Taxi",
        "emoji": "🚕",
        "color": "#FFEE32",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Taxi! Yellow cab takes passengers!",
        "fact": "Yellow cab takes passengers!"
      },
      {
        "id": "van",
        "label": "Van",
        "emoji": "🚐",
        "color": "#3A86FF",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Van! Spacious family travel van!",
        "fact": "Spacious family travel van!"
      },
      {
        "id": "jeep",
        "label": "Jeep",
        "emoji": "🚙",
        "color": "#2D6A4F",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Jeep! Climbs bumpy mountain roads!",
        "fact": "Climbs bumpy mountain roads!"
      },
      {
        "id": "crane",
        "label": "Crane",
        "emoji": "🏗️",
        "color": "#FFB703",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Crane! Lifts heavy beams high up!",
        "fact": "Lifts heavy beams high up!"
      },
      {
        "id": "bulldozer",
        "label": "Bulldozer",
        "emoji": "🚜",
        "color": "#F59E0B",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Bulldozer! Pushes dirt and clears roads!",
        "fact": "Pushes dirt and clears roads!"
      },
      {
        "id": "excavator",
        "label": "Excavator",
        "emoji": "🚧",
        "color": "#FB5607",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Excavator! Digs deep with a giant bucket!",
        "fact": "Digs deep with a giant bucket!"
      },
      {
        "id": "dump-truck",
        "label": "Dump Truck",
        "emoji": "🚛",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Dump Truck! Tips sand and stones out!",
        "fact": "Tips sand and stones out!"
      },
      {
        "id": "garbage-truck",
        "label": "Garbage Truck",
        "emoji": "🚛",
        "color": "#06D6A0",
        "motion": "zoom",
        "sfx": "horn",
        "speak": "Garbage Truck! Keeps our city streets clean!",
        "fact": "Keeps our city streets clean!"
      },
      {
        "id": "cement-mixer",
        "label": "Cement Mixer",
        "emoji": "🚚",
        "color": "#94A3B8",
        "motion": "spin",
        "sfx": "horn",
        "speak": "Cement Mixer! Spins drum to mix concrete!",
        "fact": "Spins drum to mix concrete!"
      },
      {
        "id": "forklift",
        "label": "Forklift",
        "emoji": "🏗️",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Forklift! Lifts boxes in warehouses!",
        "fact": "Lifts boxes in warehouses!"
      },
      {
        "id": "hot-air-balloon",
        "label": "Hot Air Balloon",
        "emoji": "🎈",
        "color": "#EC4899",
        "motion": "float",
        "sfx": "wind",
        "speak": "Hot Air Balloon! Floats gently with colorful basket!",
        "fact": "Floats gently with colorful basket!"
      },
      {
        "id": "glider",
        "label": "Glider",
        "emoji": "🛩️",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "wind",
        "speak": "Glider! Soars silently on wind currents!",
        "fact": "Soars silently on wind currents!"
      },
      {
        "id": "jet",
        "label": "Jet",
        "emoji": "🛩️",
        "color": "#4361EE",
        "motion": "zoom",
        "sfx": "plane",
        "speak": "Jet! Super fast supersonic flyer!",
        "fact": "Super fast supersonic flyer!"
      },
      {
        "id": "space-shuttle",
        "label": "Space Shuttle",
        "emoji": "🛸",
        "color": "#8338EC",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Space Shuttle! Visits stars and space stations!",
        "fact": "Visits stars and space stations!"
      },
      {
        "id": "speedboat",
        "label": "Speedboat",
        "emoji": "🚤",
        "color": "#00BBF9",
        "motion": "zoom",
        "sfx": "splash",
        "speak": "Speedboat! Zips fast across waves!",
        "fact": "Zips fast across waves!"
      },
      {
        "id": "canoe",
        "label": "Canoe",
        "emoji": "🛶",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Canoe! Paddle smoothly down a stream!",
        "fact": "Paddle smoothly down a stream!"
      },
      {
        "id": "kayak",
        "label": "Kayak",
        "emoji": "🛶",
        "color": "#FF9F1C",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Kayak! Sleek river paddle boat!",
        "fact": "Sleek river paddle boat!"
      },
      {
        "id": "ferry",
        "label": "Ferry",
        "emoji": "⛴️",
        "color": "#3A86FF",
        "motion": "float",
        "sfx": "horn",
        "speak": "Ferry! Carries people and cars over water!",
        "fact": "Carries people and cars over water!"
      },
      {
        "id": "yacht",
        "label": "Yacht",
        "emoji": "🛥️",
        "color": "#FFFFFF",
        "motion": "float",
        "sfx": "splash",
        "speak": "Yacht! Sleek sailing pleasure boat!",
        "fact": "Sleek sailing pleasure boat!"
      },
      {
        "id": "skateboard",
        "label": "Skateboard",
        "emoji": "🛹",
        "color": "#FF006E",
        "motion": "zoom",
        "sfx": "boing",
        "speak": "Skateboard! Roll and glide on four wheels!",
        "fact": "Roll and glide on four wheels!"
      },
      {
        "id": "roller-skates",
        "label": "Roller Skates",
        "emoji": "🛼",
        "color": "#EC4899",
        "motion": "zoom",
        "sfx": "sparkle",
        "speak": "Roller Skates! Spin and skate smoothly!",
        "fact": "Spin and skate smoothly!"
      },
      {
        "id": "cart",
        "label": "Cart",
        "emoji": "🛒",
        "color": "#4CC9F0",
        "motion": "zoom",
        "sfx": "pop",
        "speak": "Cart! Push along grocery aisles!",
        "fact": "Push along grocery aisles!"
      },
      {
        "id": "wheelbarrow",
        "label": "Wheelbarrow",
        "emoji": "🛠️",
        "color": "#38B000",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Wheelbarrow! Carries garden soil and plants!",
        "fact": "Carries garden soil and plants!"
      },
      {
        "id": "caravan",
        "label": "Caravan",
        "emoji": "🚐",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Caravan! Cozy home on wheels for trips!",
        "fact": "Cozy home on wheels for trips!"
      },
      {
        "id": "camper",
        "label": "Camper",
        "emoji": "🏕️",
        "color": "#2A9D8F",
        "motion": "bounce",
        "sfx": "horn",
        "speak": "Camper! Adventure camping van!",
        "fact": "Adventure camping van!"
      },
      {
        "id": "cable-car",
        "label": "Cable Car",
        "emoji": "🚡",
        "color": "#FF5E7E",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Cable Car! Glides up high mountain ropes!",
        "fact": "Glides up high mountain ropes!"
      },
      {
        "id": "snowmobile",
        "label": "Snowmobile",
        "emoji": "🛷",
        "color": "#00BBF9",
        "motion": "zoom",
        "sfx": "wind",
        "speak": "Snowmobile! Zips fast over snowy hills!",
        "fact": "Zips fast over snowy hills!"
      },
      {
        "id": "sled",
        "label": "Sled",
        "emoji": "🛷",
        "color": "#E63946",
        "motion": "zoom",
        "sfx": "wind",
        "speak": "Sled! Slides down white snow slopes!",
        "fact": "Slides down white snow slopes!"
      },
      {
        "id": "rickshaw",
        "label": "Rickshaw",
        "emoji": "🛺",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "bell",
        "speak": "Rickshaw! Pedal cycle rickshaw ride!",
        "fact": "Pedal cycle rickshaw ride!"
      },
      {
        "id": "tonga",
        "label": "Tonga",
        "emoji": "🐎",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "neigh",
        "speak": "Tonga! Traditional horse-pulled cart!",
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
        "speak": "Jumping! Jump up high to the sky!",
        "fact": "Jump up high to the sky!"
      },
      {
        "id": "clapping",
        "label": "Clapping",
        "emoji": "👏",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "sparkle",
        "speak": "Clapping! Clap clap clap your hands!",
        "fact": "Clap clap clap your hands!"
      },
      {
        "id": "sleeping",
        "label": "Sleeping",
        "emoji": "😴",
        "color": "#4361EE",
        "motion": "float",
        "sfx": "wind",
        "speak": "Sleeping! Shh! Close eyes and dream!",
        "fact": "Shh! Close eyes and dream!"
      },
      {
        "id": "eating",
        "label": "Eating",
        "emoji": "🍽️",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Eating! Chew yummy healthy food!",
        "fact": "Chew yummy healthy food!"
      },
      {
        "id": "drinking",
        "label": "Drinking",
        "emoji": "🥤",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Drinking! Sip fresh cool water!",
        "fact": "Sip fresh cool water!"
      },
      {
        "id": "running",
        "label": "Running",
        "emoji": "🏃",
        "color": "#FB5607",
        "motion": "zoom",
        "sfx": "boing",
        "speak": "Running! Run fast on the playground!",
        "fact": "Run fast on the playground!"
      },
      {
        "id": "walking",
        "label": "Walking",
        "emoji": "🚶",
        "color": "#3A86FF",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Walking! Step step step forward!",
        "fact": "Step step step forward!"
      },
      {
        "id": "dancing",
        "label": "Dancing",
        "emoji": "💃",
        "color": "#EC4899",
        "motion": "swing",
        "sfx": "drum",
        "speak": "Dancing! Dance happily to the beat!",
        "fact": "Dance happily to the beat!"
      },
      {
        "id": "singing",
        "label": "Singing",
        "emoji": "🎤",
        "color": "#9B5DE5",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Singing! La la la! Sing a happy song!",
        "fact": "La la la! Sing a happy song!"
      },
      {
        "id": "laughing",
        "label": "Laughing",
        "emoji": "😄",
        "color": "#FFD166",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Laughing! Ha ha ha! Big happy laugh!",
        "fact": "Ha ha ha! Big happy laugh!"
      },
      {
        "id": "smiling",
        "label": "Smiling",
        "emoji": "😊",
        "color": "#FF85A1",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Smiling! Show your bright shiny smile!",
        "fact": "Show your bright shiny smile!"
      },
      {
        "id": "crying",
        "label": "Crying",
        "emoji": "😢",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Crying! Gentle hugs dry tears!",
        "fact": "Gentle hugs dry tears!"
      },
      {
        "id": "reading",
        "label": "Reading",
        "emoji": "📖",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Reading! Read colorful story books!",
        "fact": "Read colorful story books!"
      },
      {
        "id": "writing",
        "label": "Writing",
        "emoji": "✍️",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Writing! Write neat ABCs and words!",
        "fact": "Write neat ABCs and words!"
      },
      {
        "id": "drawing",
        "label": "Drawing",
        "emoji": "🎨",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Drawing! Color and paint pretty art!",
        "fact": "Color and paint pretty art!"
      },
      {
        "id": "painting",
        "label": "Painting",
        "emoji": "🖌️",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Painting! Brush bright colors on paper!",
        "fact": "Brush bright colors on paper!"
      },
      {
        "id": "swimming",
        "label": "Swimming",
        "emoji": "🏊",
        "color": "#00BBF9",
        "motion": "float",
        "sfx": "splash",
        "speak": "Swimming! Splash splash in the pool!",
        "fact": "Splash splash in the pool!"
      },
      {
        "id": "flying",
        "label": "Flying",
        "emoji": "🕊️",
        "color": "#4CC9F0",
        "motion": "flap",
        "sfx": "wind",
        "speak": "Flying! Spread arms like a bird!",
        "fact": "Spread arms like a bird!"
      },
      {
        "id": "climbing",
        "label": "Climbing",
        "emoji": "🧗",
        "color": "#FB5607",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Climbing! Climb carefully up ladders!",
        "fact": "Climb carefully up ladders!"
      },
      {
        "id": "sliding",
        "label": "Sliding",
        "emoji": "🛝",
        "color": "#06D6A0",
        "motion": "zoom",
        "sfx": "boing",
        "speak": "Sliding! Wheee! Zoom down the slide!",
        "fact": "Wheee! Zoom down the slide!"
      },
      {
        "id": "swinging",
        "label": "Swinging",
        "emoji": "🎠",
        "color": "#EC4899",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Swinging! Swing high back and forth!",
        "fact": "Swing high back and forth!"
      },
      {
        "id": "kicking",
        "label": "Kicking",
        "emoji": "⚽",
        "color": "#38B000",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Kicking! Kick the football into goal!",
        "fact": "Kick the football into goal!"
      },
      {
        "id": "throwing",
        "label": "Throwing",
        "emoji": "🏀",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "boing",
        "speak": "Throwing! Toss the ball to your friend!",
        "fact": "Toss the ball to your friend!"
      },
      {
        "id": "catching",
        "label": "Catching",
        "emoji": "⚾",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Catching! Catch with both hands!",
        "fact": "Catch with both hands!"
      },
      {
        "id": "bouncing",
        "label": "Bouncing",
        "emoji": "🏀",
        "color": "#FB5607",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Bouncing! Boing boing like a bouncy ball!",
        "fact": "Boing boing like a bouncy ball!"
      },
      {
        "id": "spinning",
        "label": "Spinning",
        "emoji": "🌀",
        "color": "#9B5DE5",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Spinning! Twirl gently round and round!",
        "fact": "Twirl gently round and round!"
      },
      {
        "id": "stretching",
        "label": "Stretching",
        "emoji": "🙆",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Stretching! Reach tall up to the clouds!",
        "fact": "Reach tall up to the clouds!"
      },
      {
        "id": "bending",
        "label": "Bending",
        "emoji": "🙇",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Bending! Bend down and touch your toes!",
        "fact": "Bend down and touch your toes!"
      },
      {
        "id": "waving",
        "label": "Waving",
        "emoji": "👋",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Waving! Wave hello to everyone!",
        "fact": "Wave hello to everyone!"
      },
      {
        "id": "hugging",
        "label": "Hugging",
        "emoji": "🤗",
        "color": "#FF5E7E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Hugging! Warm big friendly hug!",
        "fact": "Warm big friendly hug!"
      },
      {
        "id": "kissing",
        "label": "Kissing",
        "emoji": "😘",
        "color": "#FF006E",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Kissing! Sweet flying kiss!",
        "fact": "Sweet flying kiss!"
      },
      {
        "id": "winking",
        "label": "Winking",
        "emoji": "😉",
        "color": "#FFB703",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Winking! Blink one cheerful eye!",
        "fact": "Blink one cheerful eye!"
      },
      {
        "id": "blinking",
        "label": "Blinking",
        "emoji": "👀",
        "color": "#3A86FF",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Blinking! Blink blink both eyes!",
        "fact": "Blink blink both eyes!"
      },
      {
        "id": "listening",
        "label": "Listening",
        "emoji": "👂",
        "color": "#F77F00",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Listening! Listen carefully to sounds!",
        "fact": "Listen carefully to sounds!"
      },
      {
        "id": "looking",
        "label": "Looking",
        "emoji": "🔭",
        "color": "#4361EE",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Looking! Look around and explore!",
        "fact": "Look around and explore!"
      },
      {
        "id": "smelling",
        "label": "Smelling",
        "emoji": "🌸",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Smelling! Smell a sweet garden flower!",
        "fact": "Smell a sweet garden flower!"
      },
      {
        "id": "tasting",
        "label": "Tasting",
        "emoji": "🍦",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Tasting! Yum! Taste sweet ice cream!",
        "fact": "Yum! Taste sweet ice cream!"
      },
      {
        "id": "touching",
        "label": "Touching",
        "emoji": "🤚",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Touching! Feel soft fur and smooth wood!",
        "fact": "Feel soft fur and smooth wood!"
      },
      {
        "id": "cooking",
        "label": "Cooking",
        "emoji": "🍳",
        "color": "#FB5607",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Cooking! Stir yummy soup in a pot!",
        "fact": "Stir yummy soup in a pot!"
      },
      {
        "id": "baking",
        "label": "Baking",
        "emoji": "🧁",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "bell",
        "speak": "Baking! Bake sweet cupcakes!",
        "fact": "Bake sweet cupcakes!"
      },
      {
        "id": "cleaning",
        "label": "Cleaning",
        "emoji": "🧹",
        "color": "#2EC4B6",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Cleaning! Sweep and keep toys tidy!",
        "fact": "Sweep and keep toys tidy!"
      },
      {
        "id": "washing",
        "label": "Washing",
        "emoji": "🧼",
        "color": "#00BBF9",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Washing! Wash hands with bubbly soap!",
        "fact": "Wash hands with bubbly soap!"
      },
      {
        "id": "brushing",
        "label": "Brushing",
        "emoji": "🪥",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Brushing! Brush teeth morning and night!",
        "fact": "Brush teeth morning and night!"
      },
      {
        "id": "combing",
        "label": "Combing",
        "emoji": "💇",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Combing! Comb hair neat and shiny!",
        "fact": "Comb hair neat and shiny!"
      },
      {
        "id": "sitting",
        "label": "Sitting",
        "emoji": "🪑",
        "color": "#A98467",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Sitting! Sit neatly on your chair!",
        "fact": "Sit neatly on your chair!"
      },
      {
        "id": "standing",
        "label": "Standing",
        "emoji": "🧍",
        "color": "#4361EE",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Standing! Stand straight and tall!",
        "fact": "Stand straight and tall!"
      },
      {
        "id": "marching",
        "label": "Marching",
        "emoji": "🥁",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "drum",
        "speak": "Marching! Left, right, left! March in line!",
        "fact": "Left, right, left! March in line!"
      },
      {
        "id": "hopping",
        "label": "Hopping",
        "emoji": "🐸",
        "color": "#06D6A0",
        "motion": "jump",
        "sfx": "frog",
        "speak": "Hopping! Hop on one foot like a frog!",
        "fact": "Hop on one foot like a frog!"
      },
      {
        "id": "skipping",
        "label": "Skipping",
        "emoji": "🪢",
        "color": "#FF5E7E",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Skipping! Jump over the spinning rope!",
        "fact": "Jump over the spinning rope!"
      },
      {
        "id": "cheering",
        "label": "Cheering",
        "emoji": "🎉",
        "color": "#FFB703",
        "motion": "jump",
        "sfx": "sparkle",
        "speak": "Cheering! Hooray! Shout and celebrate!",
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
        "speak": "Tabla! Dha dhin dhin dha! Classical Indian drums!",
        "fact": "Dha dhin dhin dha! Classical Indian drums!"
      },
      {
        "id": "guitar",
        "label": "Guitar",
        "emoji": "🎸",
        "color": "#E63946",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Guitar! Strum strum! Six musical strings!",
        "fact": "Strum strum! Six musical strings!"
      },
      {
        "id": "piano",
        "label": "Piano",
        "emoji": "🎹",
        "color": "#1E1B4B",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Piano! Press black and white keys!",
        "fact": "Press black and white keys!"
      },
      {
        "id": "drum",
        "label": "Drum",
        "emoji": "🥁",
        "color": "#FF5E7E",
        "motion": "jump",
        "sfx": "drum",
        "speak": "Drum! Boom boom! Keeps the rhythm!",
        "fact": "Boom boom! Keeps the rhythm!"
      },
      {
        "id": "flute",
        "label": "Flute",
        "emoji": "🪈",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "flute",
        "speak": "Flute! Sweet bamboo bansuri melody!",
        "fact": "Sweet bamboo bansuri melody!"
      },
      {
        "id": "violin",
        "label": "Violin",
        "emoji": "🎻",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Violin! Bow plays sweet singing strings!",
        "fact": "Bow plays sweet singing strings!"
      },
      {
        "id": "trumpet",
        "label": "Trumpet",
        "emoji": "🎺",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "trumpet",
        "speak": "Trumpet! Ta-da! Shiny brass horn!",
        "fact": "Ta-da! Shiny brass horn!"
      },
      {
        "id": "saxophone",
        "label": "Saxophone",
        "emoji": "🎷",
        "color": "#F59E0B",
        "motion": "swing",
        "sfx": "trumpet",
        "speak": "Saxophone! Smooth jazzy curved horn!",
        "fact": "Smooth jazzy curved horn!"
      },
      {
        "id": "harmonium",
        "label": "Harmonium",
        "emoji": "🎹",
        "color": "#DDA15E",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Harmonium! Pump and play sweet Indian notes!",
        "fact": "Pump and play sweet Indian notes!"
      },
      {
        "id": "sitar",
        "label": "Sitar",
        "emoji": "🪕",
        "color": "#FF9F1C",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Sitar! Rich shimmering classical strings!",
        "fact": "Rich shimmering classical strings!"
      },
      {
        "id": "tambourine",
        "label": "Tambourine",
        "emoji": "🪘",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Tambourine! Jingle jingle shake in your hand!",
        "fact": "Jingle jingle shake in your hand!"
      },
      {
        "id": "maracas",
        "label": "Maracas",
        "emoji": "🪇",
        "color": "#FFD166",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Maracas! Cha cha cha! Shake colorful shakers!",
        "fact": "Cha cha cha! Shake colorful shakers!"
      },
      {
        "id": "xylophone",
        "label": "Xylophone",
        "emoji": "🎶",
        "color": "#EC4899",
        "motion": "bounce",
        "sfx": "piano",
        "speak": "Xylophone! Ding dong! Rainbow wooden bars!",
        "fact": "Ding dong! Rainbow wooden bars!"
      },
      {
        "id": "bell",
        "label": "Bell",
        "emoji": "🔔",
        "color": "#FFB703",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Bell! Ting-a-ling! Clear ringing chime!",
        "fact": "Ting-a-ling! Clear ringing chime!"
      },
      {
        "id": "cymbals",
        "label": "Cymbals",
        "emoji": "🥁",
        "color": "#CBD5E1",
        "motion": "jump",
        "sfx": "bell",
        "speak": "Cymbals! Crash! Two shiny metal plates!",
        "fact": "Crash! Two shiny metal plates!"
      },
      {
        "id": "harp",
        "label": "Harp",
        "emoji": "🪕",
        "color": "#9B5DE5",
        "motion": "float",
        "sfx": "guitar",
        "speak": "Harp! Pluck gentle angel strings!",
        "fact": "Pluck gentle angel strings!"
      },
      {
        "id": "accordion",
        "label": "Accordion",
        "emoji": "🪗",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "piano",
        "speak": "Accordion! Squeeze in and out to play!",
        "fact": "Squeeze in and out to play!"
      },
      {
        "id": "banjo",
        "label": "Banjo",
        "emoji": "🪕",
        "color": "#F59E0B",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Banjo! Happy twangy round strings!",
        "fact": "Happy twangy round strings!"
      },
      {
        "id": "ukulele",
        "label": "Ukulele",
        "emoji": "🎸",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "guitar",
        "speak": "Ukulele! Cute mini four-string guitar!",
        "fact": "Cute mini four-string guitar!"
      },
      {
        "id": "keyboard",
        "label": "Keyboard",
        "emoji": "🎹",
        "color": "#3A86FF",
        "motion": "pulse",
        "sfx": "piano",
        "speak": "Keyboard! Electronic music keys!",
        "fact": "Electronic music keys!"
      },
      {
        "id": "clarinet",
        "label": "Clarinet",
        "emoji": "🪈",
        "color": "#1E1B4B",
        "motion": "swing",
        "sfx": "flute",
        "speak": "Clarinet! Smooth woodwind pipe!",
        "fact": "Smooth woodwind pipe!"
      },
      {
        "id": "oboe",
        "label": "Oboe",
        "emoji": "🪈",
        "color": "#6F4E37",
        "motion": "swing",
        "sfx": "flute",
        "speak": "Oboe! Sweet double-reed pipe!",
        "fact": "Sweet double-reed pipe!"
      },
      {
        "id": "tuba",
        "label": "Tuba",
        "emoji": "🎺",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "horn",
        "speak": "Tuba! Deep big low brass horn!",
        "fact": "Deep big low brass horn!"
      },
      {
        "id": "trombone",
        "label": "Trombone",
        "emoji": "🎺",
        "color": "#FB5607",
        "motion": "swing",
        "sfx": "horn",
        "speak": "Trombone! Sliding brass horn!",
        "fact": "Sliding brass horn!"
      },
      {
        "id": "french-horn",
        "label": "French Horn",
        "emoji": "📯",
        "color": "#F59E0B",
        "motion": "spin",
        "sfx": "trumpet",
        "speak": "French Horn! Coiled golden brass horn!",
        "fact": "Coiled golden brass horn!"
      },
      {
        "id": "cello",
        "label": "Cello",
        "emoji": "🎻",
        "color": "#8D5524",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Cello! Big warm singing string instrument!",
        "fact": "Big warm singing string instrument!"
      },
      {
        "id": "double-bass",
        "label": "Double Bass",
        "emoji": "🎻",
        "color": "#6F4E37",
        "motion": "pulse",
        "sfx": "drum",
        "speak": "Double Bass! Giant deep string instrument!",
        "fact": "Giant deep string instrument!"
      },
      {
        "id": "mandolin",
        "label": "Mandolin",
        "emoji": "🪕",
        "color": "#FF9F1C",
        "motion": "wiggle",
        "sfx": "guitar",
        "speak": "Mandolin! Little pear-shaped string instrument!",
        "fact": "Little pear-shaped string instrument!"
      },
      {
        "id": "veena",
        "label": "Veena",
        "emoji": "🪕",
        "color": "#FFB703",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Veena! Ancient Indian goddess instrument!",
        "fact": "Ancient Indian goddess instrument!"
      },
      {
        "id": "sarangi",
        "label": "Sarangi",
        "emoji": "🎻",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "guitar",
        "speak": "Sarangi! Expressive bowed Indian strings!",
        "fact": "Expressive bowed Indian strings!"
      },
      {
        "id": "dholak",
        "label": "Dholak",
        "emoji": "🪘",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "tabla",
        "speak": "Dholak! Festive two-sided folk drum!",
        "fact": "Festive two-sided folk drum!"
      },
      {
        "id": "dhol",
        "label": "Dhol",
        "emoji": "🥁",
        "color": "#E63946",
        "motion": "jump",
        "sfx": "drum",
        "speak": "Dhol! Loud joyful festival drum!",
        "fact": "Loud joyful festival drum!"
      },
      {
        "id": "mridangam",
        "label": "Mridangam",
        "emoji": "🪘",
        "color": "#DDA15E",
        "motion": "bounce",
        "sfx": "tabla",
        "speak": "Mridangam! South Indian classical drum!",
        "fact": "South Indian classical drum!"
      },
      {
        "id": "damru",
        "label": "Damru",
        "emoji": "⏳",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "tabla",
        "speak": "Damru! Little spin-shake hand drum!",
        "fact": "Little spin-shake hand drum!"
      },
      {
        "id": "shehnai",
        "label": "Shehnai",
        "emoji": "🎺",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "flute",
        "speak": "Shehnai! Joyful Indian wedding pipe!",
        "fact": "Joyful Indian wedding pipe!"
      },
      {
        "id": "santoor",
        "label": "Santoor",
        "emoji": "🎹",
        "color": "#9B5DE5",
        "motion": "wiggle",
        "sfx": "piano",
        "speak": "Santoor! Hammered shimmering strings!",
        "fact": "Hammered shimmering strings!"
      },
      {
        "id": "bongo",
        "label": "Bongo",
        "emoji": "🪘",
        "color": "#2EC4B6",
        "motion": "bounce",
        "sfx": "tabla",
        "speak": "Bongo! Twin small hand drums!",
        "fact": "Twin small hand drums!"
      },
      {
        "id": "conga",
        "label": "Conga",
        "emoji": "🪘",
        "color": "#FB5607",
        "motion": "bounce",
        "sfx": "drum",
        "speak": "Conga! Tall rhythmic hand drum!",
        "fact": "Tall rhythmic hand drum!"
      },
      {
        "id": "triangle",
        "label": "Triangle",
        "emoji": "🔺",
        "color": "#CBD5E1",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Triangle! Ting! Three-sided metal chime!",
        "fact": "Ting! Three-sided metal chime!"
      },
      {
        "id": "gong",
        "label": "Gong",
        "emoji": "🟡",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Gong! Deep echoing golden disc!",
        "fact": "Deep echoing golden disc!"
      },
      {
        "id": "chimes",
        "label": "Chimes",
        "emoji": "🎐",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "bell",
        "speak": "Chimes! Sparkling hanging wind bells!",
        "fact": "Sparkling hanging wind bells!"
      },
      {
        "id": "bagpipes",
        "label": "Bagpipes",
        "emoji": "🎶",
        "color": "#06D6A0",
        "motion": "bounce",
        "sfx": "flute",
        "speak": "Bagpipes! Scottish puffing music pipes!",
        "fact": "Scottish puffing music pipes!"
      },
      {
        "id": "harmonica",
        "label": "Harmonica",
        "emoji": "🎶",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "flute",
        "speak": "Harmonica! Pocket mouth organ!",
        "fact": "Pocket mouth organ!"
      },
      {
        "id": "recorder",
        "label": "Recorder",
        "emoji": "🪈",
        "color": "#FF85A1",
        "motion": "swing",
        "sfx": "flute",
        "speak": "Recorder! Easy school wind flute!",
        "fact": "Easy school wind flute!"
      },
      {
        "id": "kazoo",
        "label": "Kazoo",
        "emoji": "🎶",
        "color": "#FFEE32",
        "motion": "buzz",
        "sfx": "buzz",
        "speak": "Kazoo! Hum a funny buzzing tune!",
        "fact": "Hum a funny buzzing tune!"
      },
      {
        "id": "castanets",
        "label": "Castanets",
        "emoji": "🐚",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Castanets! Click clack wooden clappers!",
        "fact": "Click clack wooden clappers!"
      },
      {
        "id": "whistle",
        "label": "Whistle",
        "emoji": "😙",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "chirp",
        "speak": "Whistle! Tweet! Referee sports whistle!",
        "fact": "Tweet! Referee sports whistle!"
      },
      {
        "id": "metronome",
        "label": "Metronome",
        "emoji": "⏱️",
        "color": "#6F4E37",
        "motion": "swing",
        "sfx": "clock",
        "speak": "Metronome! Tick tock! Keeps steady tempo!",
        "fact": "Tick tock! Keeps steady tempo!"
      },
      {
        "id": "microphone",
        "label": "Microphone",
        "emoji": "🎤",
        "color": "#EC4899",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Microphone! Amplifies your singing voice!",
        "fact": "Amplifies your singing voice!"
      },
      {
        "id": "gramophone",
        "label": "Gramophone",
        "emoji": "📻",
        "color": "#A98467",
        "motion": "spin",
        "sfx": "piano",
        "speak": "Gramophone! Classic spinning music horn!",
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
        "speak": "Rain! Pitter patter rain drops!",
        "fact": "Pitter patter rain drops!"
      },
      {
        "id": "thunder",
        "label": "Thunder",
        "emoji": "⛈️",
        "color": "#4361EE",
        "motion": "wiggle",
        "sfx": "thunder",
        "speak": "Thunder! Boom rumble in storm clouds!",
        "fact": "Boom rumble in storm clouds!"
      },
      {
        "id": "wind",
        "label": "Wind",
        "emoji": "💨",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Wind! Whoosh! Cool blowing breeze!",
        "fact": "Whoosh! Cool blowing breeze!"
      },
      {
        "id": "ocean-waves",
        "label": "Ocean Waves",
        "emoji": "🌊",
        "color": "#00BBF9",
        "motion": "float",
        "sfx": "splash",
        "speak": "Ocean Waves! Splash! Rolling blue sea waves!",
        "fact": "Splash! Rolling blue sea waves!"
      },
      {
        "id": "sunshine",
        "label": "Sunshine",
        "emoji": "☀️",
        "color": "#FFB703",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Sunshine! Bright warm sunny day!",
        "fact": "Bright warm sunny day!"
      },
      {
        "id": "rainbow",
        "label": "Rainbow",
        "emoji": "🌈",
        "color": "#FF5E7E",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Rainbow! Seven bright colors in the sky!",
        "fact": "Seven bright colors in the sky!"
      },
      {
        "id": "cloud",
        "label": "Cloud",
        "emoji": "☁️",
        "color": "#CBD5E1",
        "motion": "float",
        "sfx": "wind",
        "speak": "Cloud! Soft white cotton clouds!",
        "fact": "Soft white cotton clouds!"
      },
      {
        "id": "lightning",
        "label": "Lightning",
        "emoji": "⚡",
        "color": "#FFEE32",
        "motion": "pulse",
        "sfx": "thunder",
        "speak": "Lightning! Bright zigzag flash in sky!",
        "fact": "Bright zigzag flash in sky!"
      },
      {
        "id": "snow",
        "label": "Snow",
        "emoji": "❄️",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Snow! Soft chilly white snowflakes!",
        "fact": "Soft chilly white snowflakes!"
      },
      {
        "id": "snowman",
        "label": "Snowman",
        "emoji": "☃️",
        "color": "#FFFFFF",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Snowman! Frosty carrot-nose friend!",
        "fact": "Frosty carrot-nose friend!"
      },
      {
        "id": "hail",
        "label": "Hail",
        "emoji": "🧊",
        "color": "#4CC9F0",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Hail! Tiny bouncing ice balls!",
        "fact": "Tiny bouncing ice balls!"
      },
      {
        "id": "fog",
        "label": "Fog",
        "emoji": "🌫️",
        "color": "#94A3B8",
        "motion": "float",
        "sfx": "wind",
        "speak": "Fog! Misty cloud blanket near ground!",
        "fact": "Misty cloud blanket near ground!"
      },
      {
        "id": "mist",
        "label": "Mist",
        "emoji": "🌫️",
        "color": "#CBD5E1",
        "motion": "float",
        "sfx": "wind",
        "speak": "Mist! Light cool morning haze!",
        "fact": "Light cool morning haze!"
      },
      {
        "id": "storm",
        "label": "Storm",
        "emoji": "🌩️",
        "color": "#3F37C9",
        "motion": "wiggle",
        "sfx": "thunder",
        "speak": "Storm! Wind, rain, and thunder together!",
        "fact": "Wind, rain, and thunder together!"
      },
      {
        "id": "tornado",
        "label": "Tornado",
        "emoji": "🌪️",
        "color": "#64748B",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Tornado! Fast spinning funnel wind!",
        "fact": "Fast spinning funnel wind!"
      },
      {
        "id": "cyclone",
        "label": "Cyclone",
        "emoji": "🌀",
        "color": "#4361EE",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Cyclone! Giant swirling sea storm!",
        "fact": "Giant swirling sea storm!"
      },
      {
        "id": "breeze",
        "label": "Breeze",
        "emoji": "🍃",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Breeze! Gentle cooling leaf wind!",
        "fact": "Gentle cooling leaf wind!"
      },
      {
        "id": "dew",
        "label": "Dew",
        "emoji": "💧",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "splash",
        "speak": "Dew! Tiny morning drops on grass!",
        "fact": "Tiny morning drops on grass!"
      },
      {
        "id": "frost",
        "label": "Frost",
        "emoji": "❄️",
        "color": "#E0F2FE",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Frost! Sparkling icy morning coat!",
        "fact": "Sparkling icy morning coat!"
      },
      {
        "id": "icicle",
        "label": "Icicle",
        "emoji": "🧊",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "sparkle",
        "speak": "Icicle! Hanging pointy ice crystal!",
        "fact": "Hanging pointy ice crystal!"
      },
      {
        "id": "sunrise",
        "label": "Sunrise",
        "emoji": "🌅",
        "color": "#FB5607",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Sunrise! Golden morning sun wakes up!",
        "fact": "Golden morning sun wakes up!"
      },
      {
        "id": "sunset",
        "label": "Sunset",
        "emoji": "🌇",
        "color": "#FF5E7E",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Sunset! Orange pink evening sky!",
        "fact": "Orange pink evening sky!"
      },
      {
        "id": "moonlight",
        "label": "Moonlight",
        "emoji": "🌕",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Moonlight! Soft glowing full moon night!",
        "fact": "Soft glowing full moon night!"
      },
      {
        "id": "starry-sky",
        "label": "Starry Sky",
        "emoji": "🌌",
        "color": "#3F37C9",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Starry Sky! Twinkling stars at night!",
        "fact": "Twinkling stars at night!"
      },
      {
        "id": "eclipse",
        "label": "Eclipse",
        "emoji": "🌑",
        "color": "#1E1B4B",
        "motion": "spin",
        "sfx": "sparkle",
        "speak": "Eclipse! Sun and moon play hide-and-seek!",
        "fact": "Sun and moon play hide-and-seek!"
      },
      {
        "id": "meteor",
        "label": "Meteor",
        "emoji": "☄️",
        "color": "#FFB703",
        "motion": "zoom",
        "sfx": "sparkle",
        "speak": "Meteor! Shooting star across night sky!",
        "fact": "Shooting star across night sky!"
      },
      {
        "id": "waterfall",
        "label": "Waterfall",
        "emoji": "🌊",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Waterfall! Water tumbling down tall rocks!",
        "fact": "Water tumbling down tall rocks!"
      },
      {
        "id": "river",
        "label": "River",
        "emoji": "🏞️",
        "color": "#3A86FF",
        "motion": "swing",
        "sfx": "splash",
        "speak": "River! Flowing fresh water stream!",
        "fact": "Flowing fresh water stream!"
      },
      {
        "id": "lake",
        "label": "Lake",
        "emoji": "🏞️",
        "color": "#2EC4B6",
        "motion": "float",
        "sfx": "splash",
        "speak": "Lake! Calm blue water surrounded by land!",
        "fact": "Calm blue water surrounded by land!"
      },
      {
        "id": "pond",
        "label": "Pond",
        "emoji": "🪷",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "frog",
        "speak": "Pond! Little home for frogs and lilies!",
        "fact": "Little home for frogs and lilies!"
      },
      {
        "id": "mountain",
        "label": "Mountain",
        "emoji": "🏔️",
        "color": "#64748B",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Mountain! Tall rocky peak touching clouds!",
        "fact": "Tall rocky peak touching clouds!"
      },
      {
        "id": "hill",
        "label": "Hill",
        "emoji": "⛰️",
        "color": "#38B000",
        "motion": "bounce",
        "sfx": "wind",
        "speak": "Hill! Green grassy little mountain!",
        "fact": "Green grassy little mountain!"
      },
      {
        "id": "valley",
        "label": "Valley",
        "emoji": "🏞️",
        "color": "#52B788",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Valley! Green land between two hills!",
        "fact": "Green land between two hills!"
      },
      {
        "id": "volcano",
        "label": "Volcano",
        "emoji": "🌋",
        "color": "#E63946",
        "motion": "jump",
        "sfx": "thunder",
        "speak": "Volcano! Fiery mountain with warm lava!",
        "fact": "Fiery mountain with warm lava!"
      },
      {
        "id": "island",
        "label": "Island",
        "emoji": "🏝️",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "splash",
        "speak": "Island! Sunny land surrounded by ocean!",
        "fact": "Sunny land surrounded by ocean!"
      },
      {
        "id": "beach",
        "label": "Beach",
        "emoji": "🏖️",
        "color": "#FFD166",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Beach! Golden sand meets sea waves!",
        "fact": "Golden sand meets sea waves!"
      },
      {
        "id": "desert",
        "label": "Desert",
        "emoji": "🏜️",
        "color": "#F4A261",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Desert! Warm sunny sand dunes!",
        "fact": "Warm sunny sand dunes!"
      },
      {
        "id": "forest",
        "label": "Forest",
        "emoji": "🌲",
        "color": "#2D6A4F",
        "motion": "swing",
        "sfx": "chirp",
        "speak": "Forest! Many tall trees and animals!",
        "fact": "Many tall trees and animals!"
      },
      {
        "id": "jungle",
        "label": "Jungle",
        "emoji": "🌴",
        "color": "#38B000",
        "motion": "wiggle",
        "sfx": "roar",
        "speak": "Jungle! Lush wild tropical woods!",
        "fact": "Lush wild tropical woods!"
      },
      {
        "id": "meadow",
        "label": "Meadow",
        "emoji": "🌼",
        "color": "#80ED99",
        "motion": "swing",
        "sfx": "buzz",
        "speak": "Meadow! Open green field with flowers!",
        "fact": "Open green field with flowers!"
      },
      {
        "id": "glacier",
        "label": "Glacier",
        "emoji": "🧊",
        "color": "#4CC9F0",
        "motion": "float",
        "sfx": "wind",
        "speak": "Glacier! Giant slow-moving river of ice!",
        "fact": "Giant slow-moving river of ice!"
      },
      {
        "id": "geyser",
        "label": "Geyser",
        "emoji": "⛲",
        "color": "#00BBF9",
        "motion": "jump",
        "sfx": "splash",
        "speak": "Geyser! Hot water spraying high up!",
        "fact": "Hot water spraying high up!"
      },
      {
        "id": "flood",
        "label": "Flood",
        "emoji": "🌊",
        "color": "#3A86FF",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Flood! Lots of overflowing rain water!",
        "fact": "Lots of overflowing rain water!"
      },
      {
        "id": "drought",
        "label": "Drought",
        "emoji": "🌵",
        "color": "#DDA15E",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Drought! Very dry sunny weather!",
        "fact": "Very dry sunny weather!"
      },
      {
        "id": "spring",
        "label": "Spring",
        "emoji": "🌸",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "chirp",
        "speak": "Spring! Flowers bloom and birds sing!",
        "fact": "Flowers bloom and birds sing!"
      },
      {
        "id": "summer",
        "label": "Summer",
        "emoji": "☀️",
        "color": "#FFB703",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Summer! Sunny warm mango & ice cream time!",
        "fact": "Sunny warm mango & ice cream time!"
      },
      {
        "id": "monsoon",
        "label": "Monsoon",
        "emoji": "☔",
        "color": "#00BBF9",
        "motion": "bounce",
        "sfx": "rain",
        "speak": "Monsoon! Happy rainy paper-boat season!",
        "fact": "Happy rainy paper-boat season!"
      },
      {
        "id": "autumn",
        "label": "Autumn",
        "emoji": "🍂",
        "color": "#FB5607",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Autumn! Golden leaves gently fall down!",
        "fact": "Golden leaves gently fall down!"
      },
      {
        "id": "winter",
        "label": "Winter",
        "emoji": "🧣",
        "color": "#4CC9F0",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Winter! Cozy sweaters and hot soup time!",
        "fact": "Cozy sweaters and hot soup time!"
      },
      {
        "id": "aurora",
        "label": "Aurora",
        "emoji": "🌌",
        "color": "#06D6A0",
        "motion": "float",
        "sfx": "sparkle",
        "speak": "Aurora! Dancing green lights in polar sky!",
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
        "speak": "Clock! Tick tock! Wakes us up on time!",
        "fact": "Tick tock! Wakes us up on time!"
      },
      {
        "id": "fan",
        "label": "Fan",
        "emoji": "🌀",
        "color": "#00BBF9",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Fan! Whirrr! Keeps the room cool!",
        "fact": "Whirrr! Keeps the room cool!"
      },
      {
        "id": "telephone",
        "label": "Telephone",
        "emoji": "☎️",
        "color": "#E63946",
        "motion": "wiggle",
        "sfx": "bell",
        "speak": "Telephone! Ring ring! Talk to Grandma!",
        "fact": "Ring ring! Talk to Grandma!"
      },
      {
        "id": "doorbell",
        "label": "Doorbell",
        "emoji": "🔔",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "doorbell",
        "speak": "Doorbell! Ding dong! Someone is at the door!",
        "fact": "Ding dong! Someone is at the door!"
      },
      {
        "id": "sofa",
        "label": "Sofa",
        "emoji": "🛋️",
        "color": "#4361EE",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Sofa! Soft cozy couch for the family!",
        "fact": "Soft cozy couch for the family!"
      },
      {
        "id": "bed",
        "label": "Bed",
        "emoji": "🛏️",
        "color": "#9B5DE5",
        "motion": "float",
        "sfx": "pop",
        "speak": "Bed! Warm comfy place to sleep!",
        "fact": "Warm comfy place to sleep!"
      },
      {
        "id": "pillow",
        "label": "Pillow",
        "emoji": "🛏️",
        "color": "#FF85A1",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Pillow! Fluffy cloud for your head!",
        "fact": "Fluffy cloud for your head!"
      },
      {
        "id": "blanket",
        "label": "Blanket",
        "emoji": "🧶",
        "color": "#EC4899",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Blanket! Keeps you warm at night!",
        "fact": "Keeps you warm at night!"
      },
      {
        "id": "table",
        "label": "Table",
        "emoji": "🪑",
        "color": "#A98467",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Table! Flat wooden top for meals!",
        "fact": "Flat wooden top for meals!"
      },
      {
        "id": "lamp",
        "label": "Lamp",
        "emoji": "💡",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Lamp! Lights up your reading corner!",
        "fact": "Lights up your reading corner!"
      },
      {
        "id": "bulb",
        "label": "Bulb",
        "emoji": "💡",
        "color": "#FFEE32",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Bulb! Bright glowing electric bulb!",
        "fact": "Bright glowing electric bulb!"
      },
      {
        "id": "television",
        "label": "Television",
        "emoji": "📺",
        "color": "#1E1B4B",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Television! Big screen for cartoons and learning!",
        "fact": "Big screen for cartoons and learning!"
      },
      {
        "id": "remote",
        "label": "Remote",
        "emoji": "📱",
        "color": "#64748B",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Remote! Click to change channels!",
        "fact": "Click to change channels!"
      },
      {
        "id": "refrigerator",
        "label": "Refrigerator",
        "emoji": "🧊",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "wind",
        "speak": "Refrigerator! Keeps milk, fruits, and ice cool!",
        "fact": "Keeps milk, fruits, and ice cool!"
      },
      {
        "id": "washing-machine",
        "label": "Washing Machine",
        "emoji": "🫧",
        "color": "#00BBF9",
        "motion": "spin",
        "sfx": "splash",
        "speak": "Washing Machine! Swish swish! Washes dirty clothes!",
        "fact": "Swish swish! Washes dirty clothes!"
      },
      {
        "id": "microwave",
        "label": "Microwave",
        "emoji": "♨️",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "bell",
        "speak": "Microwave! Ding! Warms food quickly!",
        "fact": "Ding! Warms food quickly!"
      },
      {
        "id": "toaster",
        "label": "Toaster",
        "emoji": "🍞",
        "color": "#DDA15E",
        "motion": "jump",
        "sfx": "boing",
        "speak": "Toaster! Pop! Makes crispy golden toast!",
        "fact": "Pop! Makes crispy golden toast!"
      },
      {
        "id": "kettle",
        "label": "Kettle",
        "emoji": "🫖",
        "color": "#FF5E7E",
        "motion": "wiggle",
        "sfx": "wind",
        "speak": "Kettle! Whistles when water boils!",
        "fact": "Whistles when water boils!"
      },
      {
        "id": "mixer",
        "label": "Mixer",
        "emoji": "🥤",
        "color": "#06D6A0",
        "motion": "spin",
        "sfx": "wind",
        "speak": "Mixer! Blends yummy fruit milkshakes!",
        "fact": "Blends yummy fruit milkshakes!"
      },
      {
        "id": "iron",
        "label": "Iron",
        "emoji": "💨",
        "color": "#4361EE",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Iron! Makes wrinkled clothes neat!",
        "fact": "Makes wrinkled clothes neat!"
      },
      {
        "id": "vacuum-cleaner",
        "label": "Vacuum Cleaner",
        "emoji": "🧹",
        "color": "#9B5DE5",
        "motion": "zoom",
        "sfx": "wind",
        "speak": "Vacuum Cleaner! Whoosh! Picks up floor dust!",
        "fact": "Whoosh! Picks up floor dust!"
      },
      {
        "id": "broom",
        "label": "Broom",
        "emoji": "🧹",
        "color": "#A98467",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Broom! Sweeps the floor spotless!",
        "fact": "Sweeps the floor spotless!"
      },
      {
        "id": "mop",
        "label": "Mop",
        "emoji": "🪣",
        "color": "#00BBF9",
        "motion": "swing",
        "sfx": "splash",
        "speak": "Mop! Wipes floors shiny clean!",
        "fact": "Wipes floors shiny clean!"
      },
      {
        "id": "bucket",
        "label": "Bucket",
        "emoji": "🪣",
        "color": "#3A86FF",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Bucket! Holds water for bathing and cleaning!",
        "fact": "Holds water for bathing and cleaning!"
      },
      {
        "id": "mug",
        "label": "Mug",
        "emoji": "☕",
        "color": "#FF9F1C",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Mug! Pour warm milk or cocoa!",
        "fact": "Pour warm milk or cocoa!"
      },
      {
        "id": "cup",
        "label": "Cup",
        "emoji": "🍵",
        "color": "#06D6A0",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Cup! Tea or juice cup with handle!",
        "fact": "Tea or juice cup with handle!"
      },
      {
        "id": "plate",
        "label": "Plate",
        "emoji": "🍽️",
        "color": "#CBD5E1",
        "motion": "spin",
        "sfx": "pop",
        "speak": "Plate! Serves hot yummy dinner!",
        "fact": "Serves hot yummy dinner!"
      },
      {
        "id": "spoon",
        "label": "Spoon",
        "emoji": "🥄",
        "color": "#94A3B8",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Spoon! Scoops soup and ice cream!",
        "fact": "Scoops soup and ice cream!"
      },
      {
        "id": "fork",
        "label": "Fork",
        "emoji": "🍴",
        "color": "#64748B",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Fork! Picks up pasta and fruit pieces!",
        "fact": "Picks up pasta and fruit pieces!"
      },
      {
        "id": "knife",
        "label": "Knife",
        "emoji": "🔪",
        "color": "#CBD5E1",
        "motion": "swing",
        "sfx": "pop",
        "speak": "Knife! Grown-ups slice veggies carefully!",
        "fact": "Grown-ups slice veggies carefully!"
      },
      {
        "id": "bowl",
        "label": "Bowl",
        "emoji": "🥣",
        "color": "#FFB703",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Bowl! Holds cereal, soup, or dal!",
        "fact": "Holds cereal, soup, or dal!"
      },
      {
        "id": "pan",
        "label": "Pan",
        "emoji": "🍳",
        "color": "#343A40",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Pan! Cooks tasty pancakes and eggs!",
        "fact": "Cooks tasty pancakes and eggs!"
      },
      {
        "id": "pot",
        "label": "Pot",
        "emoji": "🍲",
        "color": "#E63946",
        "motion": "bounce",
        "sfx": "splash",
        "speak": "Pot! Simmers warm curry and rice!",
        "fact": "Simmers warm curry and rice!"
      },
      {
        "id": "curtain",
        "label": "Curtain",
        "emoji": "🪟",
        "color": "#9B5DE5",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Curtain! Covers sunny windows neatly!",
        "fact": "Covers sunny windows neatly!"
      },
      {
        "id": "carpet",
        "label": "Carpet",
        "emoji": "🧶",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Carpet! Soft colorful floor rug!",
        "fact": "Soft colorful floor rug!"
      },
      {
        "id": "mirror",
        "label": "Mirror",
        "emoji": "🪞",
        "color": "#4CC9F0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Mirror! Smile and see yourself inside!",
        "fact": "Smile and see yourself inside!"
      },
      {
        "id": "almirah",
        "label": "Almirah",
        "emoji": "🚪",
        "color": "#8D5524",
        "motion": "pulse",
        "sfx": "pop",
        "speak": "Almirah! Cupboard for neat folded clothes!",
        "fact": "Cupboard for neat folded clothes!"
      },
      {
        "id": "drawer",
        "label": "Drawer",
        "emoji": "🗄️",
        "color": "#A98467",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Drawer! Slide open to keep small toys!",
        "fact": "Slide open to keep small toys!"
      },
      {
        "id": "key",
        "label": "Key",
        "emoji": "🔑",
        "color": "#FFB703",
        "motion": "spin",
        "sfx": "bell",
        "speak": "Key! Jingle! Unlocks doors safely!",
        "fact": "Jingle! Unlocks doors safely!"
      },
      {
        "id": "lock",
        "label": "Lock",
        "emoji": "🔒",
        "color": "#F59E0B",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Lock! Clicks shut to keep home safe!",
        "fact": "Clicks shut to keep home safe!"
      },
      {
        "id": "candle",
        "label": "Candle",
        "emoji": "🕯️",
        "color": "#FFD166",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Candle! Warm glowing little flame!",
        "fact": "Warm glowing little flame!"
      },
      {
        "id": "torch",
        "label": "Torch",
        "emoji": "🔦",
        "color": "#FB5607",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Torch! Shines bright beam in the dark!",
        "fact": "Shines bright beam in the dark!"
      },
      {
        "id": "battery",
        "label": "Battery",
        "emoji": "🔋",
        "color": "#06D6A0",
        "motion": "pulse",
        "sfx": "sparkle",
        "speak": "Battery! Gives power to toys and remotes!",
        "fact": "Gives power to toys and remotes!"
      },
      {
        "id": "scissors",
        "label": "Scissors",
        "emoji": "✂️",
        "color": "#FF3B5C",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Scissors! Cuts paper and ribbon!",
        "fact": "Cuts paper and ribbon!"
      },
      {
        "id": "umbrella",
        "label": "Umbrella",
        "emoji": "☂️",
        "color": "#8338EC",
        "motion": "bounce",
        "sfx": "rain",
        "speak": "Umbrella! Keeps you dry in the rain!",
        "fact": "Keeps you dry in the rain!"
      },
      {
        "id": "toothbrush",
        "label": "Toothbrush",
        "emoji": "🪥",
        "color": "#00BBF9",
        "motion": "wiggle",
        "sfx": "sparkle",
        "speak": "Toothbrush! Scrub scrub clean white teeth!",
        "fact": "Scrub scrub clean white teeth!"
      },
      {
        "id": "soap",
        "label": "Soap",
        "emoji": "🧼",
        "color": "#FF85A1",
        "motion": "wiggle",
        "sfx": "splash",
        "speak": "Soap! Bubbly clean hand wash!",
        "fact": "Bubbly clean hand wash!"
      },
      {
        "id": "towel",
        "label": "Towel",
        "emoji": "🧻",
        "color": "#4CC9F0",
        "motion": "swing",
        "sfx": "wind",
        "speak": "Towel! Dries face and hands softly!",
        "fact": "Dries face and hands softly!"
      },
      {
        "id": "comb",
        "label": "Comb",
        "emoji": "🪮",
        "color": "#9B5DE5",
        "motion": "wiggle",
        "sfx": "pop",
        "speak": "Comb! Keeps hair smooth and tidy!",
        "fact": "Keeps hair smooth and tidy!"
      },
      {
        "id": "calendar",
        "label": "Calendar",
        "emoji": "📅",
        "color": "#FF5E7E",
        "motion": "bounce",
        "sfx": "pop",
        "speak": "Calendar! Shows today's day and month!",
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
