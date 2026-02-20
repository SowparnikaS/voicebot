export const LESSON_CONTENT = {
    'it-IT': {
        title: "Ordering a Coffee & Basic Needs",
        sentences: [
            { id: 1, targetText: "Vorrei un caffè per favore", translation: "I would like a coffee, please", pronunciation: "vor-ray oon kaf-feh per fa-vo-reh", context: "Ordering a coffee politely." },
            { id: 2, targetText: "Un cornetto alla crema, grazie", translation: "A cream croissant, thank you", pronunciation: "oon kor-net-toh al-lah kre-mah gra-tzyeh", context: "Ordering a pastry." },
            { id: 3, targetText: "Quant'è il conto?", translation: "How much is the bill?", pronunciation: "kwan-teh eel kon-toh", context: "Asking for the check." },
            { id: 4, targetText: "Posso pagare con carta?", translation: "Can I pay with card?", pronunciation: "pos-so pa-ga-re kon kar-tah", context: "Asking about payment method." },
            { id: 5, targetText: "Dov'è il bagno?", translation: "Where is the bathroom?", pronunciation: "do-veh eel ba-nyoh", context: "Asking for the restroom." },
            { id: 6, targetText: "Mi scusi, un'informazione", translation: "Excuse me, a piece of information", pronunciation: "mee skoo-zee oon in-for-ma-tzyo-neh", context: "Getting someone's attention." },
            { id: 7, targetText: "Un tavolo per due persone", translation: "A table for two people", pronunciation: "oon ta-vo-loh per doo-eh per-so-neh", context: "Requesting a table." },
            { id: 8, targetText: "Avete piatti vegetariani?", translation: "Do you have vegetarian dishes?", pronunciation: "a-ve-te pyat-tee ve-ge-ta-rya-nee", context: "Dietary inquiry." },
            { id: 9, targetText: "Il caffè è delizioso!", translation: "The coffee is delicious!", pronunciation: "eel kaf-feh eh de-lee-tzyo-so", context: "Complimenting the quality." },
            { id: 10, targetText: "Grazie mille e buona giornata", translation: "Thank you very much and have a nice day", pronunciation: "gra-tzyeh meel-leh eh bwo-nah jor-na-tah", context: "Saying goodbye." }
        ],
        conversation: [
            { role: 'agent', text: "Ciao! Come posso aiutarti oggi?" },
            { role: 'user', expected: "Vorrei ordinare un caffè" },
            { role: 'agent', text: "Certamente. Un caffè normale o macchiato?" },
            { role: 'user', expected: "Macchiato, per favore" },
        ],
        vocabulary: [
            { id: 'v1', word: 'Caffè', translation: 'Coffee', pronunciation: 'kaf-feh' },
            { id: 'v2', word: 'Cornetto', translation: 'Croissant', pronunciation: 'kor-net-toh' },
            { id: 'v3', word: 'Bagno', translation: 'Bathroom', pronunciation: 'ba-nyoh' },
            { id: 'v4', word: 'Tavolo', translation: 'Table', pronunciation: 'ta-vo-loh' },
            { id: 'v5', word: 'Conto', translation: 'Bill', pronunciation: 'kon-toh' }
        ]
    },
    'es-ES': {
        title: "Ordering a Coffee & Basic Needs",
        sentences: [
            { id: 1, targetText: "Quisiera un café por favor", translation: "I would like a coffee, please", pronunciation: "kee-see-eh-rah oon kah-feh por fah-vor", context: "Polite ordering." },
            { id: 2, targetText: "Un cruasán, por favor", translation: "A croissant, please", pronunciation: "oon kroo-ah-san por fah-vor", context: "Ordering a pastry." },
            { id: 3, targetText: "¿Cuánto es la cuenta?", translation: "How much is the bill?", pronunciation: "kwan-toh es lah kwen-tah", context: "Asking for the check." },
            { id: 4, targetText: "¿Puedo pagar con tarjeta?", translation: "Can I pay with card?", pronunciation: "pweh-doh pah-gar kon tar-heh-tah", context: "Asking about payment method." },
            { id: 5, targetText: "¿Dónde está el baño?", translation: "Where is the bathroom?", pronunciation: "don-deh es-tah el bah-nyoh", context: "Asking for the restroom." },
            { id: 6, targetText: "Disculpe, una pregunta", translation: "Excuse me, one question", pronunciation: "dees-kool-peh oo-nah pre-goon-tah", context: "Getting attention." },
            { id: 7, targetText: "Una mesa para dos", translation: "A table for two", pronunciation: "oo-nah meh-sah pah-rah dos", context: "Requesting a table." },
            { id: 8, targetText: "¿Tienen opciones vegetarianas?", translation: "Do you have vegetarian options?", pronunciation: "tyeh-nen op-syo-nes ve-he-tah-rya-nas", context: "Dietary inquiry." },
            { id: 9, targetText: "¡El café está muy rico!", translation: "The coffee is very tasty!", pronunciation: "el kah-feh es-tah mwee ree-koh", context: "Complimenting." },
            { id: 10, targetText: "Muchas gracias y buen día", translation: "Thank you very much and good day", pronunciation: "moo-chas gra-syas ee bwen dee-ah", context: "Saying goodbye." }
        ],
        conversation: [
            { role: 'agent', text: "¡Hola! ¿Cómo puedo ayudarte hoy?" },
            { role: 'user', expected: "Quisiera ordenar un café" },
            { role: 'agent', text: "¿Claro. Café solo o con leche?" },
            { role: 'user', expected: "Con leche, por favor" },
        ],
        vocabulary: [
            { id: 'v1', word: 'Café', translation: 'Coffee', pronunciation: 'kah-feh' },
            { id: 'v2', word: 'Cuenta', translation: 'Bill', pronunciation: 'kwen-tah' },
            { id: 'v3', word: 'Baño', translation: 'Bathroom', pronunciation: 'bah-nyoh' },
            { id: 'v4', word: 'Mesa', translation: 'Table', pronunciation: 'meh-sah' },
            { id: 'v5', word: 'Tarjeta', translation: 'Card', pronunciation: 'tar-heh-tah' }
        ]
    },
    'fr-FR': {
        title: "Ordering a Coffee & Basic Needs",
        sentences: [
            { id: 1, targetText: "Je voudrais un café s'il vous plaît", translation: "I would like a coffee, please", pronunciation: "zhuh voo-dreh uh ca-feh seel voo pleh", context: "Standard polite form." },
            { id: 2, targetText: "Un croissant, merci", translation: "A croissant, thank you", pronunciation: "uh krwa-son mer-see", context: "Ordering a croissant." },
            { id: 3, targetText: "L'addition, s'il vous plaît", translation: "The bill, please", pronunciation: "la-dee-syon seel voo pleh", context: "Asking for the check." },
            { id: 4, targetText: "Puis-je payer par carte ?", translation: "Can I pay by card?", pronunciation: "pwee-zhuh peh-yay par kart", context: "Asking about payment." },
            { id: 5, targetText: "Où sont les toilettes ?", translation: "Where are the toilets?", pronunciation: "oo son leh twa-let", context: "Asking for the restroom." },
            { id: 6, targetText: "Excusez-moi, une question", translation: "Excuse me, one question", pronunciation: "ek-skyoo-zay mwa oon kes-tyon", context: "Getting attention." },
            { id: 7, targetText: "Une table pour deux", translation: "A table for two", pronunciation: "oon tab-luh poor duh", context: "Requesting a table." },
            { id: 8, targetText: "Avez-vous des plats végétariens ?", translation: "Do you have vegetarian dishes?", pronunciation: "a-vay voo deh pla ve-zheh-ta-ryan", context: "Dietary inquiry." },
            { id: 9, targetText: "Le café est excellent !", translation: "The coffee is excellent!", pronunciation: "luh ca-feh ay ek-seh-lon", context: "Complimenting." },
            { id: 10, targetText: "Merci beaucoup et bonne journée", translation: "Thank you very much and have a good day", pronunciation: "mer-see bo-koo ay bon zhoor-nay", context: "Saying goodbye." }
        ],
        conversation: [
            { role: 'agent', text: "Bonjour! Comment puis-je vous aider?" },
            { role: 'user', expected: "Je voudrais commander un café" },
            { role: 'agent', text: "Bien sûr. Un café noir ou au lait?" },
            { role: 'user', expected: "Au lait, s'il vous plaît" },
        ],
        vocabulary: [
            { id: 'v1', word: 'Café', translation: 'Coffee', pronunciation: 'ca-feh' },
            { id: 'v2', word: 'Addition', translation: 'Bill', pronunciation: 'la-dee-syon' },
            { id: 'v3', word: 'Toilettes', translation: 'Toilets', pronunciation: 'twa-let' },
            { id: 'v4', word: 'Table', translation: 'Table', pronunciation: 'tab-luh' },
            { id: 'v5', word: 'Carte', translation: 'Card', pronunciation: 'kart' }
        ]
    },
    'hi-IN': {
        title: "Ordering a Coffee & Basic Needs",
        sentences: [
            { id: 1, targetText: "कृपया एक कॉफी दीजिए", translation: "One coffee please", pronunciation: "krip-ya ek coffee dee-ji-ye", context: "Polite request." },
            { id: 2, targetText: "क्या आपके पास चाय है?", translation: "Do you have tea?", pronunciation: "kya aap-ke paas chai hai?", context: "Asking for tea." },
            { id: 3, targetText: "बिल कितना हुआ?", translation: "How much is the bill?", pronunciation: "bil kit-na hu-a?", context: "Asking for the check." },
            { id: 4, targetText: "क्या मैं कार्ड से भुगतान कर सकता हूँ?", translation: "Can I pay by card?", pronunciation: "kya main card se bhug-tan kar sak-ta hoon?", context: "Asking about payment." },
            { id: 5, targetText: "शौचालय कहाँ है?", translation: "Where is the toilet?", pronunciation: "shau-cha-lay ka-haan hai?", context: "Asking for the restroom." },
            { id: 6, targetText: "सुनिए, एक बात पूछनी थी", translation: "Listen, I had something to ask", pronunciation: "su-ni-ye ek baat pooch-ni thi", context: "Getting attention." },
            { id: 7, targetText: "दो लोगों के लिए मेज चाहिए", translation: "Need a table for two people", pronunciation: "do lo-gon ke li-ye mej cha-hi-ye", context: "Requesting a table." },
            { id: 8, targetText: "क्या शाकाहारी खाना मिलेगा?", translation: "Will vegetarian food be available?", pronunciation: "kya sha-ka-ha-ri kha-na mi-le-ga?", context: "Dietary inquiry." },
            { id: 9, targetText: "कॉफी बहुत अच्छी है!", translation: "The coffee is very good!", pronunciation: "coffee ba-hut ach-hi hai!", context: "Complimenting." },
            { id: 10, targetText: "धन्यवाद और आपका दिन शुभ हो", translation: "Thank you and have a nice day", pronunciation: "dhan-ya-vaad aur aap-ka din shubh ho", context: "Saying goodbye." }
        ],
        conversation: [
            { role: 'agent', text: "नमस्ते! मैं आपकी कैसे मदद कर सकता हूँ?" },
            { role: 'user', expected: "मुझे एक कॉफी चाहिए" },
            { role: 'agent', text: "ज़रूर। ठंडी या गरम कॉफी?" },
            { role: 'user', expected: "गरम कॉफी, कृपया" },
        ],
        vocabulary: [
            { id: 'v1', word: 'कॉफी', translation: 'Coffee', pronunciation: 'coffee' },
            { id: 'v2', word: 'बिल', translation: 'Bill', pronunciation: 'bil' },
            { id: 'v3', word: 'शौचालय', translation: 'Toilet', pronunciation: 'shau-cha-lay' },
            { id: 'v4', word: 'मेज', translation: 'Table', pronunciation: 'mej' },
            { id: 'v5', word: 'धन्यवाद', translation: 'Thank you', pronunciation: 'dhan-ya-vaad' }
        ]
    },
    'ta-IN': {
        title: "Ordering a Coffee & Basic Needs",
        sentences: [
            { id: 1, targetText: "தயவுசெய்து ஒரு காபி கொடுங்கள்", translation: "Please give me a coffee", pronunciation: "thaya-vu-seidu oru coffee ko-dung-gal", context: "Polite request." },
            { id: 2, targetText: "தேநீர் இருக்கிறதா?", translation: "Is there tea?", pronunciation: "the-neer iruk-kiratha?", context: "Asking for tea." },
            { id: 3, targetText: "பில் எவ்வளவு?", translation: "How much is the bill?", pronunciation: "bill evva-lavu?", context: "Asking for the check." },
            { id: 4, targetText: "நான் கார்டு மூலம் பணம் செலுத்தலாமா?", translation: "Can I pay by card?", pronunciation: "naan card moo-lam pa-nam se-lut-la-ma?", context: "Asking about payment." },
            { id: 5, targetText: "கழிப்பறை எங்கே உள்ளது?", translation: "Where is the toilet?", pronunciation: "ka-lip-pa-rai en-ge ul-la-thu?", context: "Asking for the restroom." },
            { id: 6, targetText: "மன்னிக்கவும், ஒரு கேள்வி", translation: "Excuse me, one question", pronunciation: "man-nik-ka-vum oru kel-vi", context: "Getting attention." },
            { id: 7, targetText: "இரண்டு பேருக்கு ஒரு மேஜை", translation: "A table for two people", pronunciation: "iran-du pe-ruk-ku oru me-jai", context: "Requesting a table." },
            { id: 8, targetText: "சைவ உணவு இருக்கிறதா?", translation: "Is there vegetarian food?", pronunciation: "sai-va unu-vu iruk-kiratha?", context: "Dietary inquiry." },
            { id: 9, targetText: "காபி மிகவும் சுவையாக இருக்கிறது!", translation: "Coffee is very tasty!", pronunciation: "coffee mi-ga-vum su-vai-ya-ga iruk-kirathu!", context: "Complimenting." },
            { id: 10, targetText: "நன்றி, நல்ல நாள் அமையட்டும்", translation: "Thank you, have a good day", pronunciation: "nan-ri nal-la naal amai-yat-tum", context: "Saying goodbye." }
        ],
        conversation: [
            { role: 'agent', text: "வணக்கம்! நான் உங்களுக்கு எப்படி உதவ முடியும்?" },
            { role: 'user', expected: "எனக்கு ஒரு காபி வேண்டும்" },
            { role: 'agent', text: "நிச்சயமாக. சூடான காபியா அல்லது குளிர்பானமா?" },
            { role: 'user', expected: "சூடான காபி, தயவுசெய்து" },
        ],
        vocabulary: [
            { id: 'v1', word: 'காபி', translation: 'Coffee', pronunciation: 'coffee' },
            { id: 'v2', word: 'பணம்', translation: 'Money', pronunciation: 'panam' },
            { id: 'v3', word: 'கழிப்பறை', translation: 'Toilet', pronunciation: 'ka-lip-pa-rai' },
            { id: 'v4', word: 'மேஜை', translation: 'Table', pronunciation: 'me-jai' },
            { id: 'v5', word: 'நன்றி', translation: 'Thank you', pronunciation: 'nan-ri' }
        ]
    },
    'bn-IN': {
        title: "Ordering a Coffee & Basic Needs",
        sentences: [
            { id: 1, targetText: "দয়া করে আমাকে একটি কফি দিন", translation: "Please give me a coffee", pronunciation: "doya kore amake ek-ti coffee din", context: "Polite request." },
            { id: 2, targetText: "আপনার কাছে কি চা আছে?", translation: "Do you have tea?", pronunciation: "ap-nar ka-che ki cha a-che?", context: "Asking for tea." },
            { id: 3, targetText: "বিল কত হলো?", translation: "How much is the bill?", pronunciation: "bill ko-to ho-lo?", context: "Asking for the check." },
            { id: 4, targetText: "আমি কি কার্ডে পেমেন্ট করতে পারি?", translation: "Can I pay by card?", pronunciation: "ami ki car-de payment kor-te pa-ri?", context: "Asking about payment." },
            { id: 5, targetText: "টয়লেট কোথায়?", translation: "Where is the toilet?", pronunciation: "toilet ko-thay?", context: "Asking for the restroom." },
            { id: 6, targetText: "মাফ করবেন, একটা কথা ছিল", translation: "Excuse me, I had something to say", pronunciation: "maaf kor-ben ek-ta ko-tha chil-lo", context: "Getting attention." },
            { id: 7, targetText: "দুই জনের জন্য একটা টেবিল চাই", translation: "Need a table for two people", pronunciation: "dui jo-ner jon-no ek-ta tebil chai", context: "Requesting a table." },
            { id: 8, targetText: "নিরামিষ খাবার কি পাওয়া যাবে?", translation: "Will vegetarian food be available?", pronunciation: "ni-ra-mish kha-bar ki pa-oa ja-be?", context: "Dietary inquiry." },
            { id: 9, targetText: "কফিটা খুব ভালো!", translation: "The coffee is very good!", pronunciation: "coffee-ta khub bha-lo!", context: "Complimenting." },
            { id: 10, targetText: "ধন্যবাদ এবং আপনার দিনটি ভালো কাটুক", translation: "Thank you and have a good day", pronunciation: "dhon-no-baad e-bong ap-nar din-ti bha-lo ka-tuk", context: "Saying goodbye." }
        ],
        conversation: [
            { role: 'agent', text: "নমস্কার! আমি আপনাকে কীভাবে সাহায্য করতে পারি?" },
            { role: 'user', expected: "আমি একটি কফি চাই" },
            { role: 'agent', text: "অবশ্যই। গরম না ঠান্ডা কফি?" },
            { role: 'user', expected: "গরম কফি, দয়া করে" },
        ],
        vocabulary: [
            { id: 'v1', word: 'কফি', translation: 'Coffee', pronunciation: 'coffee' },
            { id: 'v2', word: 'বিল', translation: 'Bill', pronunciation: 'bill' },
            { id: 'v3', word: 'টয়লেট', translation: 'Toilet', pronunciation: 'toilet' },
            { id: 'v4', word: 'টেবিল', translation: 'Table', pronunciation: 'tebil' },
            { id: 'v5', word: 'ধন্যবাদ', translation: 'Thank you', pronunciation: 'dhon-no-baad' }
        ]
    },
    'ml-IN': {
        title: "Ordering a Coffee & Basic Needs",
        sentences: [
            { id: 1, targetText: "ദയവായി എനിക്ക് ഒരു കാപ്പി തരൂ", translation: "Please give me a coffee", pronunciation: "dayavayi enikku oru kaappi tharu", context: "Polite request." },
            { id: 2, targetText: "ചായ ഉണ്ടോ?", translation: "Is there tea?", pronunciation: "chaya undo?", context: "Asking for tea." },
            { id: 3, targetText: "ബില്ല് എത്രയായി?", translation: "How much is the bill?", pronunciation: "billu ethra-yayi?", context: "Asking for the check." },
            { id: 4, targetText: "എനിക്ക് കാർഡ് ഉപയോഗിച്ച് പണമടയ്ക്കാമോ?", translation: "Can I pay using a card?", pronunciation: "enikku card upayo-gichu panama-daykka-mo?", context: "Asking about payment." },
            { id: 5, targetText: "ടോയ്‌ലറ്റ് എവിടെയാണ്?", translation: "Where is the toilet?", pronunciation: "toilet evide-yanu?", context: "Asking for the restroom." },
            { id: 6, targetText: "ക്ഷമിക്കണം, ഒരു ചോദ്യം", translation: "Excuse me, one question", pronunciation: "kshe-mi-kka-nam oru cho-dyam", context: "Getting attention." },
            { id: 7, targetText: "രണ്ടുപേർക്ക് ഒരു ടേബിൾ வேணும்", translation: "Need a table for two people", pronunciation: "randu-per-kku oru tebil venam", context: "Requesting a table." },
            { id: 8, targetText: "വെജിറ്റേറിയൻ ഭക്ഷണം ഉണ്ടോ?", translation: "Is there vegetarian food?", pronunciation: "veji-te-riyan bhak-shanam undo?", context: "Dietary inquiry." },
            { id: 9, targetText: "കാപ്പി വളരെ നല്ലതാണ്!", translation: "Coffee is very good!", pronunciation: "kaappi valare nallath-anu!", context: "Complimenting." },
            { id: 10, targetText: "നന്ദി, ശുഭദിനം നേരുന്നു", translation: "Thank you, wish you a good day", pronunciation: "nan-di shubha-dinam nerunnu", context: "Saying goodbye." }
        ],
        conversation: [
            { role: 'agent', text: "നമസ്കാരം! എനിക്ക് നിങ്ങളെ എങ്ങനെ സഹായിക്കാനാകും?" },
            { role: 'user', expected: "എനിക്ക് ഒരു കാപ്പി വേണം" },
            { role: 'agent', text: "തീർച്ചയായും. ചൂടുള്ളതോ തണുത്തതോ ആയ കാപ്പി?" },
            { role: 'user', expected: "ചൂടുള്ള കാപ്പി, ദയവായി" },
        ],
        vocabulary: [
            { id: 'v1', word: 'കാപ്പി', translation: 'Coffee', pronunciation: 'kaappi' },
            { id: 'v2', word: 'പണം', translation: 'Money', pronunciation: 'panam' },
            { id: 'v3', word: 'ടോയ്‌ലറ്റ്', translation: 'Toilet', pronunciation: 'toilet' },
            { id: 'v4', word: 'ടേബിൾ', translation: 'Table', pronunciation: 'tebil' },
            { id: 'v5', word: 'നന്ദി', translation: 'Thank you', pronunciation: 'nan-di' }
        ]
    },
    'kn-IN': {
        title: "Ordering a Coffee & Basic Needs",
        sentences: [
            { id: 1, targetText: "ದಯವಿಟ್ಟು ನನಗೆ ಒಂದು ಕಾಫಿ ಕೊಡಿ", translation: "Please give me a coffee", pronunciation: "dayavittu nanage ondu coffee kodi", context: "Polite request." },
            { id: 2, targetText: "ಚಹಾ ಇದೆಯೇ?", translation: "Is there tea?", pronunciation: "chaha ide-ye?", context: "Asking for tea." },
            { id: 3, targetText: "ಬಿಲ್ ಎಷ್ಟಾಗಿದೆ?", translation: "How much is the bill?", pronunciation: "bill esh-tagide?", context: "Asking for the check." },
            { id: 4, targetText: "ನಾನು ಕಾರ್ಡ್ ಮೂಲಕ ಪಾವತಿಸಬಹುದೇ?", translation: "Can I pay by card?", pronunciation: "nanu card moo-laka pa-va-tisa-bahu-de?", context: "Asking about payment." },
            { id: 5, targetText: "ಶೌಚಾಲಯ ಎಲ್ಲಿದೆ?", translation: "Where is the toilet?", pronunciation: "shau-cha-la-ya ellide?", context: "Asking for the restroom." },
            { id: 6, targetText: "ಕ್ಷಮಿಸಿ, ಒಂದು ಪ್ರಶ್ನೆ", translation: "Excuse me, one question", pronunciation: "ksha-misi ondu prash-ne", context: "Getting attention." },
            { id: 7, targetText: "ಇಬ್ಬರಿಗೆ ಒಂದು ಟೇಬಲ್ ಬೇಕು", translation: "Need a table for two people", pronunciation: "ib-barige ondu tebal beku", context: "Requesting a table." },
            { id: 8, targetText: "ಸಸ್ಯಾಹಾರ ಅಡುಗೆ ಇದೆಯೇ?", translation: "Is there vegetarian cooking?", pronunciation: "sas-ya-ha-ra adu-ge ide-ye?", context: "Dietary inquiry." },
            { id: 9, targetText: "ಕಾಫಿ ತುಂಬಾ ರುಚಿಕರವಾಗಿದೆ!", translation: "Coffee is very tasty!", pronunciation: "coffee tum-ba ruchi-kara-vagide!", context: "Complimenting." },
            { id: 10, targetText: "ಧನ್ಯವಾದಗಳು, ನಿಮ್ಮ ದಿನ ಶುಭವಾಗಿರಲಿ", translation: "Thank you, have a good day", pronunciation: "dhan-ya-va-dagalu nim-ma dina shubha-va-girali", context: "Saying goodbye." }
        ],
        conversation: [
            { role: 'agent', text: "ನಮಸ್ಕಾರ! ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?" },
            { role: 'user', expected: "ನನಗೆ ಒಂದು ಕಾಫಿ ಬೇಕು" },
            { role: 'agent', text: "ಖಂಡಿತ. ಬಿಸಿ ಅಥವಾ ತಣ್ಣನೆಯ ಕಾಫಿ?" },
            { role: 'user', expected: "ಬಿಸಿ ಕಾಫಿ, ದಯವಿಟ್ಟು" },
        ],
        vocabulary: [
            { id: 'v1', word: 'ಕಾಫಿ', translation: 'Coffee', pronunciation: 'coffee' },
            { id: 'v2', word: 'ಬಿಲ್', translation: 'Bill', pronunciation: 'bill' },
            { id: 'v3', word: 'ಶೌಚಾಲಯ', translation: 'Toilet', pronunciation: 'shau-cha-la-ya' },
            { id: 'v4', word: 'ಟೇಬಲ್', translation: 'Table', pronunciation: 'tebal' },
            { id: 'v5', word: 'ಧನ್ಯವಾದಗಳು', translation: 'Thank you', pronunciation: 'dhan-ya-va-dagalu' }
        ]
    }
};

export const SUPPORTED_LANGUAGES = [
    {
        category: 'International', languages: [
            { code: 'it-IT', name: 'Italian', flag: '🇮🇹' },
            { code: 'es-ES', name: 'Spanish', flag: '🇪🇸' },
            { code: 'fr-FR', name: 'French', flag: '🇫🇷' },
        ]
    },
    {
        category: 'Indian', languages: [
            { code: 'hi-IN', name: 'Hindi', flag: '🇮🇳' },
            { code: 'ta-IN', name: 'Tamil', flag: '🇮🇳' },
            { code: 'bn-IN', name: 'Bengali', flag: '🇮🇳' },
            { code: 'ml-IN', name: 'Malayalam', flag: '🇮🇳' },
            { code: 'kn-IN', name: 'Kannada', flag: '🇮🇳' },
        ]
    }
];
