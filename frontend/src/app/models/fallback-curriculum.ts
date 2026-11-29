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
    "subtitle": "Sweet & healthy fruits in English & Hindi",
    "icon": "🍓",
    "color": "#FF4D6D",
    "gradient": "linear-gradient(135deg, #FF4D6D 0%, #FFB703 100%)",
    "badge": "10 Fruits",
    "items": [
      {
        "id": "apple",
        "label": "Apple",
        "hindi": "सेब (Seb)",
        "emoji": "🍎",
        "color": "#E63946",
        "fact": "Crunchy & sweet!",
        "speak": "Apple! In Hindi we say Seb! Red and crunchy!"
      },
      {
        "id": "mango",
        "label": "Mango",
        "hindi": "आम (Aam)",
        "emoji": "🥭",
        "color": "#FFB703",
        "fact": "King of fruits!",
        "speak": "Mango! In Hindi we say Aam! Sweet golden mango!"
      },
      {
        "id": "banana",
        "label": "Banana",
        "hindi": "केला (Kela)",
        "emoji": "🍌",
        "color": "#FFD166",
        "fact": "Gives energy!",
        "speak": "Banana! In Hindi we say Kela! Soft yellow banana!"
      },
      {
        "id": "grapes",
        "label": "Grapes",
        "hindi": "अंगूर (Angoor)",
        "emoji": "🍇",
        "color": "#9B5DE5",
        "fact": "Little juicy bunches!",
        "speak": "Grapes! In Hindi we say Angoor!"
      },
      {
        "id": "orange",
        "label": "Orange",
        "hindi": "संतरा (Santra)",
        "emoji": "🍊",
        "color": "#FB5607",
        "fact": "Full of Vitamin C!",
        "speak": "Orange! In Hindi we say Santra!"
      },
      {
        "id": "watermelon",
        "label": "Watermelon",
        "hindi": "तरबूज़ (Tarbooj)",
        "emoji": "🍉",
        "color": "#06D6A0",
        "fact": "Cool summer treat!",
        "speak": "Watermelon! In Hindi we say Tarbooj!"
      },
      {
        "id": "strawberry",
        "label": "Strawberry",
        "hindi": "स्ट्रॉबेरी",
        "emoji": "🍓",
        "color": "#FF006E",
        "fact": "Heart shaped & yummy!",
        "speak": "Strawberry! Bright red with tiny seeds!"
      },
      {
        "id": "pineapple",
        "label": "Pineapple",
        "hindi": "अनानास (Ananas)",
        "emoji": "🍍",
        "color": "#F59E0B",
        "fact": "Wears a green crown!",
        "speak": "Pineapple! In Hindi we say Ananas!"
      },
      {
        "id": "cherry",
        "label": "Cherry",
        "hindi": "चेरी",
        "emoji": "🍒",
        "color": "#D90429",
        "fact": "Twin red berries!",
        "speak": "Cherry! Two cute red cherries!"
      },
      {
        "id": "pear",
        "label": "Pear",
        "hindi": "नाशपाती (Nashpati)",
        "emoji": "🍐",
        "color": "#80ED99",
        "fact": "Soft & juicy green fruit!",
        "speak": "Pear! Green and sweet!"
      }
    ],
    "item_count": 10
  },
  {
    "id": "vegetables",
    "title": "Vegetables",
    "hindi_title": "सब्ज़ियों के नाम",
    "subtitle": "Yummy veggies that make us strong!",
    "icon": "🥕",
    "color": "#06D6A0",
    "gradient": "linear-gradient(135deg, #06D6A0 0%, #118AB2 100%)",
    "badge": "10 Veggies",
    "items": [
      {
        "id": "carrot",
        "label": "Carrot",
        "hindi": "गाजर (Gajar)",
        "emoji": "🥕",
        "color": "#FB5607",
        "fact": "Good for bright eyes!",
        "speak": "Carrot! In Hindi we say Gajar! Rabbits love carrots!"
      },
      {
        "id": "tomato",
        "label": "Tomato",
        "hindi": "टमाटर (Tamatar)",
        "emoji": "🍅",
        "color": "#E63946",
        "fact": "Red, round & juicy!",
        "speak": "Tomato! In Hindi we say Tamatar!"
      },
      {
        "id": "potato",
        "label": "Potato",
        "hindi": "आलू (Aloo)",
        "emoji": "🥔",
        "color": "#DDA15E",
        "fact": "Everyone's favorite!",
        "speak": "Potato! In Hindi we say Aloo!"
      },
      {
        "id": "broccoli",
        "label": "Broccoli",
        "hindi": "ब्रोकोली",
        "emoji": "🥦",
        "color": "#2A9D8F",
        "fact": "Looks like a tiny green tree!",
        "speak": "Broccoli! Looks like a cute mini green tree!"
      },
      {
        "id": "peas",
        "label": "Green Peas",
        "hindi": "मटर (Matar)",
        "emoji": "🫛",
        "color": "#52B788",
        "fact": "Little green pearls in a pod!",
        "speak": "Green Peas! In Hindi we say Matar!"
      },
      {
        "id": "brinjal",
        "label": "Brinjal",
        "hindi": "बैंगन (Baingan)",
        "emoji": "🍆",
        "color": "#7209B7",
        "fact": "Purple veggie with a cap!",
        "speak": "Brinjal! In Hindi we say Baingan!"
      },
      {
        "id": "corn",
        "label": "Corn",
        "hindi": "भुट्टा / मक्का",
        "emoji": "🌽",
        "color": "#FFB703",
        "fact": "Golden kernels make popcorn!",
        "speak": "Corn! Yellow sweet corn!"
      },
      {
        "id": "onion",
        "label": "Onion",
        "hindi": "प्याज़ (Pyaaz)",
        "emoji": "🧅",
        "color": "#B56576",
        "fact": "Has lots of layers!",
        "speak": "Onion! In Hindi we say Pyaaz!"
      },
      {
        "id": "cucumber",
        "label": "Cucumber",
        "hindi": "खीरा (Kheera)",
        "emoji": "🥒",
        "color": "#38B000",
        "fact": "Cool & crunchy!",
        "speak": "Cucumber! In Hindi we say Kheera!"
      },
      {
        "id": "capsicum",
        "label": "Bell Pepper",
        "hindi": "शिमला मिर्च",
        "emoji": "🫑",
        "color": "#40916C",
        "fact": "Crunchy green bell!",
        "speak": "Bell Pepper! In Hindi we say Shimla Mirch!"
      }
    ],
    "item_count": 10
  },
  {
    "id": "body",
    "title": "Body Parts",
    "hindi_title": "शरीर के अंग",
    "subtitle": "Tap & wiggle! Learn Eyes, Nose, Hands & more",
    "icon": "🧒",
    "color": "#00BBF9",
    "gradient": "linear-gradient(135deg, #00BBF9 0%, #4361EE 100%)",
    "badge": "Interactive",
    "items": [
      {
        "id": "eyes",
        "label": "Eyes",
        "hindi": "आँखें (Aankhein)",
        "emoji": "👀",
        "action": "Blink your eyes!",
        "color": "#4361EE",
        "speak": "Eyes! We see the colorful world with our eyes! Blink blink!"
      },
      {
        "id": "nose",
        "label": "Nose",
        "hindi": "नाक (Naak)",
        "emoji": "👃",
        "action": "Smell a flower!",
        "color": "#FF5E7E",
        "speak": "Nose! We smell yummy food and flowers with our nose!"
      },
      {
        "id": "ears",
        "label": "Ears",
        "hindi": "कान (Kaan)",
        "emoji": "👂",
        "action": "Listen carefully!",
        "color": "#F77F00",
        "speak": "Ears! We hear music and birds singing with our ears!"
      },
      {
        "id": "mouth",
        "label": "Mouth & Smile",
        "hindi": "मुँह और मुस्कान",
        "emoji": "👄",
        "action": "Give a big smile!",
        "color": "#E63946",
        "speak": "Mouth! We smile, talk, and eat with our mouth!"
      },
      {
        "id": "hands",
        "label": "Hands",
        "hindi": "हाथ (Haath)",
        "emoji": "🙌",
        "action": "Clap your hands!",
        "color": "#06D6A0",
        "speak": "Hands! Clap your hands and wave hello!"
      },
      {
        "id": "fingers",
        "label": "Fingers",
        "hindi": "उंगलियाँ (Ungliyan)",
        "emoji": "🖐️",
        "action": "Wiggle all 10 fingers!",
        "color": "#9B5DE5",
        "speak": "Fingers! Count one two three four five fingers!"
      },
      {
        "id": "legs",
        "label": "Legs",
        "hindi": "पैर (Pair)",
        "emoji": "🦵",
        "action": "Jump up high!",
        "color": "#FFB703",
        "speak": "Legs! We run, jump, and dance with our legs!"
      },
      {
        "id": "feet",
        "label": "Feet",
        "hindi": "पाँव (Paanv)",
        "emoji": "🦶",
        "action": "Tap your feet!",
        "color": "#2EC4B6",
        "speak": "Feet! Tap tap tap your happy feet!"
      },
      {
        "id": "head",
        "label": "Head",
        "hindi": "सिर (Sir)",
        "emoji": "🧒",
        "action": "Nod your head!",
        "color": "#4EA8DE",
        "speak": "Head! Nod your head yes yes yes!"
      },
      {
        "id": "heart",
        "label": "Heart",
        "hindi": "दिल (Dil)",
        "emoji": "❤️",
        "action": "Thump thump love!",
        "color": "#FF006E",
        "speak": "Heart! Lub dub inside your chest!"
      }
    ],
    "item_count": 10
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
        "speak": "January! First month of the year! Brrr, cozy winter!"
      },
      {
        "id": "feb",
        "label": "February",
        "hindi": "फ़रवरी",
        "emoji": "💝",
        "season": "Spring Start",
        "color": "#FF5E7E",
        "speak": "February! Second month of the year!"
      },
      {
        "id": "mar",
        "label": "March",
        "hindi": "मार्च",
        "emoji": "🎨",
        "season": "Spring",
        "color": "#9B5DE5",
        "speak": "March! Colorful spring flowers bloom!"
      },
      {
        "id": "apr",
        "label": "April",
        "hindi": "अप्रैल",
        "emoji": "🌸",
        "season": "Spring",
        "color": "#FF85A1",
        "speak": "April! Sunny mornings and blooming trees!"
      },
      {
        "id": "may",
        "label": "May",
        "hindi": "मई",
        "emoji": "🥭",
        "season": "Summer",
        "color": "#FFB703",
        "speak": "May! Sweet mangoes and bright sunshine!"
      },
      {
        "id": "jun",
        "label": "June",
        "hindi": "जून",
        "emoji": "☀️",
        "season": "Summer",
        "color": "#FB5607",
        "speak": "June! Summer holidays and ice cream!"
      },
      {
        "id": "jul",
        "label": "July",
        "hindi": "जुलाई",
        "emoji": "🌧️",
        "season": "Monsoon",
        "color": "#00BBF9",
        "speak": "July! Pitter patter monsoon rain drops!"
      },
      {
        "id": "aug",
        "label": "August",
        "hindi": "अगस्त",
        "emoji": "🌈",
        "season": "Monsoon",
        "color": "#06D6A0",
        "speak": "August! Rainbows and paper boats in rain!"
      },
      {
        "id": "sep",
        "label": "September",
        "hindi": "सितंबर",
        "emoji": "🍂",
        "season": "Autumn",
        "color": "#F77F00",
        "speak": "September! Cool breeze and pretty skies!"
      },
      {
        "id": "oct",
        "label": "October",
        "hindi": "अक्टूबर",
        "emoji": "🪔",
        "season": "Festive",
        "color": "#F59E0B",
        "speak": "October! Sparkling lamps and happy festivals!"
      },
      {
        "id": "nov",
        "label": "November",
        "hindi": "नवंबर",
        "emoji": "🧥",
        "season": "Cool",
        "color": "#4361EE",
        "speak": "November! Time for cozy sweaters!"
      },
      {
        "id": "dec",
        "label": "December",
        "hindi": "दिसंबर",
        "emoji": "🎄",
        "season": "Winter",
        "color": "#E63946",
        "speak": "December! Last month of the year! Happy winter!"
      }
    ],
    "item_count": 12
  },
  {
    "id": "animals",
    "title": "Animals & Birds",
    "hindi_title": "पशु और पक्षी",
    "subtitle": "Friendly animal sounds & fun facts!",
    "icon": "🦁",
    "color": "#F59E0B",
    "gradient": "linear-gradient(135deg, #F59E0B 0%, #10B981 100%)",
    "badge": "Roar & Chirp",
    "items": [
      {
        "id": "lion",
        "label": "Lion",
        "hindi": "शेर (Sher)",
        "emoji": "🦁",
        "sound": "ROAR!",
        "color": "#F59E0B",
        "speak": "Lion says Roar! King of the jungle!"
      },
      {
        "id": "elephant",
        "label": "Elephant",
        "hindi": "हाथी (Haathi)",
        "emoji": "🐘",
        "sound": "TRUMPET!",
        "color": "#6C757D",
        "speak": "Elephant has a long friendly trunk!"
      },
      {
        "id": "monkey",
        "label": "Monkey",
        "hindi": "बंदर (Bandar)",
        "emoji": "🐒",
        "sound": "OOH AAH!",
        "color": "#A98467",
        "speak": "Monkey loves swinging and eating bananas!"
      },
      {
        "id": "peacock",
        "label": "Peacock",
        "hindi": "मोर (Mor)",
        "emoji": "🦚",
        "sound": "MEE-OW!",
        "color": "#00BBF9",
        "speak": "Peacock dances in the rain with colorful feathers!"
      },
      {
        "id": "cow",
        "label": "Cow",
        "hindi": "गाय (Gaay)",
        "emoji": "🐄",
        "sound": "MOO!",
        "color": "#4361EE",
        "speak": "Cow says Moo! Gives us healthy milk!"
      },
      {
        "id": "duck",
        "label": "Duck",
        "hindi": "बत्तख (Battakh)",
        "emoji": "🦆",
        "sound": "QUACK!",
        "color": "#FFB703",
        "speak": "Duck says Quack quack! Swimming in the pond!"
      },
      {
        "id": "dog",
        "label": "Puppy",
        "hindi": "पिल्ला (Pilla)",
        "emoji": "🐶",
        "sound": "WOOF!",
        "color": "#DDA15E",
        "speak": "Puppy says Woof woof! Friendly best friend!"
      },
      {
        "id": "cat",
        "label": "Kitty",
        "hindi": "बिल्ली (Billi)",
        "emoji": "🐱",
        "sound": "MEOW!",
        "color": "#FF85A1",
        "speak": "Kitty says Meow meow! Soft and cute!"
      }
    ],
    "item_count": 8
  },
  {
    "id": "colors",
    "title": "Colors & Rainbow",
    "hindi_title": "रंगों की दुनिया",
    "subtitle": "Learn bright colors & find them in games!",
    "icon": "🌈",
    "color": "#EC4899",
    "gradient": "linear-gradient(135deg, #EC4899 0%, #8B5CF6 100%)",
    "badge": "Rainbow",
    "items": [
      {
        "id": "red",
        "label": "Red",
        "hindi": "लाल (Laal)",
        "emoji": "🍓",
        "color": "#FF3B5C",
        "speak": "Red! Like a juicy strawberry and fire truck!"
      },
      {
        "id": "yellow",
        "label": "Yellow",
        "hindi": "पीला (Peela)",
        "emoji": "🌟",
        "color": "#FFD166",
        "speak": "Yellow! Like the bright sun and sweet banana!"
      },
      {
        "id": "blue",
        "label": "Blue",
        "hindi": "नीला (Neela)",
        "emoji": "🐳",
        "color": "#3A86FF",
        "speak": "Blue! Like the big sky and ocean whale!"
      },
      {
        "id": "green",
        "label": "Green",
        "hindi": "हरा (Hara)",
        "emoji": "🐸",
        "color": "#06D6A0",
        "speak": "Green! Like tree leaves and a hopping frog!"
      },
      {
        "id": "orange",
        "label": "Orange",
        "hindi": "नारंगी (Narangi)",
        "emoji": "🍊",
        "color": "#FB5607",
        "speak": "Orange! Like a carrot and juicy orange!"
      },
      {
        "id": "purple",
        "label": "Purple",
        "hindi": "बैंगनी (Baingani)",
        "emoji": "🍇",
        "color": "#9B5DE5",
        "speak": "Purple! Like yummy grapes and brinjal!"
      },
      {
        "id": "pink",
        "label": "Pink",
        "hindi": "गुलाबी (Gulabi)",
        "emoji": "🪷",
        "color": "#FF85A1",
        "speak": "Pink! Like a pretty lotus flower and cotton candy!"
      },
      {
        "id": "brown",
        "label": "Brown",
        "hindi": "भूरा (Bhoora)",
        "emoji": "🧸",
        "color": "#A98467",
        "speak": "Brown! Like a cuddly teddy bear and chocolate!"
      }
    ],
    "item_count": 8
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
