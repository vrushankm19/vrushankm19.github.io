/* TenseGuru — Complete 12 Tenses Curriculum (Merged Old + New Data) */
window.TG_DATA = window.TG_DATA || {};
window.TG_DATA.TENSES = [
  {
    "id": "simple-present",
    "group": "Present",
    "num": 1,
    "name": "Simple Present Tense",
    "hiName": "सामान्य वर्तमान काल",
    "what": "जब हम रोज़मर्रा के काम, आदतें, पसंद-नापसंद या सार्वभौमिक सत्य (universal truth) बताते हैं, तो Simple Present Tense का उपयोग होता है।",
    "hiMeaning": "आदत या नियमित कार्य जो वर्तमान में होता है (जैसे: मैं पढ़ता हूँ)।",
    "when": "1) रोज़ की आदतें (I wake up at 6 AM). 2) सामान्य सत्य (The sun rises in the east). 3) समय-सारिणी (The train leaves at 8 PM).",
    "identify": "हिंदी अंत: ता है, ती है, ते हैं, ता हूँ। English संकेत: always, usually, often, every day, daily, never, sometimes.",
    "purpose": "नियमित जीवन और तथ्यों को सबसे सरल रूप में व्यक्त करना।",
    "compare": {
      "other": "Present Continuous",
      "rows": [
        [
          "आदत / रोज़ का काम",
          "अभी इस समय चल रहा काम"
        ],
        [
          "I play cricket.",
          "I am playing cricket now."
        ],
        [
          "मैं क्रिकेट खेलता हूँ।",
          "मैं अभी क्रिकेट खेल रहा हूँ।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "He go to school.",
        "right": "He goes to school.",
        "why": "He/She/It के साथ Positive वाक्य में क्रिया में s या es लगता है।"
      },
      {
        "wrong": "He does not goes.",
        "right": "He does not go.",
        "why": "does आने के बाद मुख्य क्रिया हमेशा अपने मूल रूप (V1) में लौट आती है।"
      },
      {
        "wrong": "I am play cricket.",
        "right": "I play cricket.",
        "why": "Simple Present में am/is/are का प्रयोग नहीं होता।"
      }
    ],
    "specialRule": "<b>⭐ सबसे ज़रूरी नियम (He/She/It और Does):</b><br>Positive: <code>He plays cricket.</code> (वह क्रिकेट खेलता है।) — यहाँ <b>s</b> लगा है।<br>Negative: <code>He does not play cricket.</code> (वह क्रिकेट नहीं खेलता है।) — <b>does</b> आते ही <b>plays → play</b> बन गया!<br>Question: <code>Does he play cricket?</code> (क्या वह क्रिकेट खेलता है?) — <b>does</b> ने ही \"s/es\" ले लिया, इसलिए मुख्य क्रिया V1 (play) रहती है।",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + V1(s/es) + O",
        "ex": "He plays cricket. / She writes a letter.",
        "hi": "वह क्रिकेट खेलता है। / वह एक पत्र लिखती है।"
      },
      {
        "t": "Negative (-)",
        "f": "S + do/does + not + V1 + O",
        "ex": "He does not play cricket.",
        "hi": "वह क्रिकेट नहीं खेलता है।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Do/Does + S + V1 + O?",
        "ex": "Does he play cricket?",
        "hi": "क्या वह क्रिकेट खेलता है?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Do/Does + S + not + V1 + O?",
        "ex": "Does he not play cricket?",
        "hi": "क्या वह क्रिकेट नहीं खेलता है?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + do/does + S + V1 + O?",
        "ex": "Where does he play cricket?",
        "hi": "वह क्रिकेट कहाँ खेलता है?"
      }
    ],
    "examples": [
      {
        "en": "I play cricket.",
        "hi": "मैं क्रिकेट खेलता हूँ।",
        "br": "I(S) + play(V1) + cricket(O)",
        "exp": "I के साथ क्रिया में s/es नहीं लगता।"
      },
      {
        "en": "She goes to school.",
        "hi": "वह स्कूल जाती है।",
        "br": "She(S) + goes(V1+es) + to school(O)",
        "exp": "She एकवचन है और go के अंत में o है, इसलिए es जुड़ा।"
      },
      {
        "en": "They work every day.",
        "hi": "वे हर दिन काम करते हैं।",
        "br": "They(S) + work(V1) + every day(Time)",
        "exp": "They बहुवचन है, इसलिए केवल V1 (work)।"
      },
      {
        "en": "He does not eat meat.",
        "hi": "वह मांस नहीं खाता है।",
        "br": "He(S) + does not(HV) + eat(V1) + meat(O)",
        "exp": "does not के बाद eat (V1) ही आएगा।"
      },
      {
        "en": "Do you speak English?",
        "hi": "क्या तुम अंग्रेज़ी बोलते हो?",
        "br": "Do(HV) + you(S) + speak(V1) + English(O)?",
        "exp": "You के साथ प्रश्न बनाने के लिए शुरू में Do लगता है।"
      },
      {
        "en": "The sun rises in the east.",
        "hi": "सूर्य पूर्व में उगता है।",
        "br": "The sun(S) + rises(V1+s) + in the east(C)",
        "exp": "सार्वभौमिक सत्य हमेशा Simple Present में होता है।"
      },
      {
        "en": "She writes a letter.",
        "hi": "वह एक पत्र लिखती है।",
        "br": "She(S) + writes(V1+s) + a letter(O)",
        "exp": "She के साथ write में s जोड़कर writes बना।"
      }
    ]
  },
  {
    "id": "present-continuous",
    "group": "Present",
    "num": 2,
    "name": "Present Continuous Tense",
    "hiName": "अपूर्ण वर्तमान काल",
    "what": "जो काम बोलने के समय ठीक अभी चल रहा है या पूरा नहीं हुआ है, उसे Present Continuous कहते हैं।",
    "hiMeaning": "वर्तमान में लगातार चल रहा कार्य (जैसे: मैं पढ़ रहा हूँ)।",
    "when": "1) अभी हो रहे काम (I am reading now). 2) अस्थायी कार्य (He is staying in Pune these days).",
    "identify": "हिंदी अंत: रहा है, रही है, रहे हैं, रहा हूँ। English संकेत: now, right now, at this moment, currently, look!, listen!.",
    "purpose": "वर्तमान की live action या गतिविधि दिखाना।",
    "compare": {
      "other": "Simple Present",
      "rows": [
        [
          "अभी इस क्षण हो रहा काम",
          "रोज़ की आदत"
        ],
        [
          "She is reading now.",
          "She reads every day."
        ],
        [
          "वह अभी पढ़ रही है।",
          "वह रोज़ पढ़ती है।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "She playing now.",
        "right": "She is playing now.",
        "why": "am/is/are Helping Verb के बिना V+ing नहीं लगता।"
      },
      {
        "wrong": "I am go to market.",
        "right": "I am going to market.",
        "why": "am/is/are के बाद क्रिया में ing लगाना ज़रूरी है।"
      },
      {
        "wrong": "I am knowing him.",
        "right": "I know him.",
        "why": "Stative verbs (know, love, want, like) में सामान्यतः ing नहीं लगता।"
      }
    ],
    "specialRule": "<b>am / is / are नियम:</b><br>• <b>I</b> → <code>am</code><br>• <b>He / She / It / Singular</b> → <code>is</code><br>• <b>We / You / They / Plural</b> → <code>are</code><br>Spelling: <code>write → writing</code>, <code>run → running</code>, <code>lie → lying</code>.",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + am/is/are + V1+ing + O",
        "ex": "She is reading a book.",
        "hi": "वह किताब पढ़ रही है।"
      },
      {
        "t": "Negative (-)",
        "f": "S + am/is/are + not + V1+ing + O",
        "ex": "She is not reading a book.",
        "hi": "वह किताब नहीं पढ़ रही है।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Am/Is/Are + S + V1+ing + O?",
        "ex": "Is she reading a book?",
        "hi": "क्या वह किताब पढ़ रही है?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Am/Is/Are + S + not + V1+ing + O?",
        "ex": "Is she not reading a book?",
        "hi": "क्या वह किताब नहीं पढ़ रही है?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + am/is/are + S + V1+ing + O?",
        "ex": "What is she reading?",
        "hi": "वह क्या पढ़ रही है?"
      }
    ],
    "examples": [
      {
        "en": "I am learning English.",
        "hi": "मैं अंग्रेज़ी सीख रहा हूँ।",
        "br": "I(S) + am(HV) + learning(V-ing) + English(O)",
        "exp": "I के साथ am और learn + ing।"
      },
      {
        "en": "They are playing football.",
        "hi": "वे फुटबॉल खेल रहे हैं।",
        "br": "They(S) + are(HV) + playing(V-ing) + football(O)",
        "exp": "They बहुवचन है, इसलिए are।"
      },
      {
        "en": "He is not watching TV.",
        "hi": "वह टीवी नहीं देख रहा है।",
        "br": "He(S) + is not(HV) + watching(V-ing) + TV(O)",
        "exp": "नकारात्मक में is के बाद not।"
      },
      {
        "en": "Are you coming tomorrow?",
        "hi": "क्या तुम कल आ रहे हो?",
        "br": "Are(HV) + you(S) + coming(V-ing) + tomorrow",
        "exp": "You के साथ Are पहले आता है।"
      },
      {
        "en": "It is raining outside.",
        "hi": "बाहर बारिश हो रही है।",
        "br": "It(S) + is(HV) + raining(V-ing) + outside",
        "exp": "मौसम के लिए It is का प्रयोग।"
      },
      {
        "en": "Why are they shouting?",
        "hi": "वे क्यों चिल्ला रहे हैं?",
        "br": "Why(WH) + are(HV) + they(S) + shouting(V-ing)?",
        "exp": "WH शब्द के तुरंत बाद Helping Verb।"
      },
      {
        "en": "I am reading a book.",
        "hi": "मैं एक किताब पढ़ रहा हूँ।",
        "br": "I(S) + am(HV) + reading(V-ing) + a book(O)",
        "exp": "बोलने के समय जारी कार्य।"
      }
    ]
  },
  {
    "id": "present-perfect",
    "group": "Present",
    "num": 3,
    "name": "Present Perfect Tense",
    "hiName": "पूर्ण वर्तमान काल",
    "what": "वह काम जो अभी-अभी या हाल ही में पूरा हो चुका है और जिसका असर वर्तमान से जुड़ा है।",
    "hiMeaning": "काम पूरा हो चुका है (जैसे: मैंने खाना खा लिया है)।",
    "when": "1) अभी पूरा हुआ काम (I have finished). 2) जीवन का अनुभव (I have visited Delhi). 3) जब समय न बताया हो।",
    "identify": "हिंदी अंत: चुका है, चुकी है, चुके हैं, लिया है, दिया है, गया है। English संकेत: just, already, yet, ever, never, recently.",
    "purpose": "भूतकाल में समाप्त लेकिन वर्तमान से जुड़े परिणाम बताना।",
    "compare": {
      "other": "Simple Past",
      "rows": [
        [
          "समय निश्चित नहीं / अभी असर है",
          "बीते समय (yesterday, 2020) के साथ"
        ],
        [
          "I have eaten food.",
          "I ate food an hour ago."
        ],
        [
          "मैंने खाना खा लिया है।",
          "मैंने एक घंटे पहले खाना खाया।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "I have went there.",
        "right": "I have gone there.",
        "why": "has/have के बाद हमेशा Verb की 3rd form (V3) आती है।"
      },
      {
        "wrong": "She have finished work.",
        "right": "She has finished work.",
        "why": "She/He/It के साथ has लगता है, have नहीं।"
      },
      {
        "wrong": "I have seen him yesterday.",
        "right": "I saw him yesterday.",
        "why": "yesterday जैसे बीते समय के साथ Present Perfect नहीं, Simple Past आता है।"
      }
    ],
    "specialRule": "<b>has / have नियम (हमेशा V3 के साथ):</b><br>• <b>I, We, You, They, Plural</b> → <code>have + V3</code><br>• <b>He, She, It, Singular</b> → <code>has + V3</code>",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + has/have + V3 + O",
        "ex": "We have finished our homework.",
        "hi": "हमने अपना होमवर्क पूरा कर लिया है।"
      },
      {
        "t": "Negative (-)",
        "f": "S + has/have + not + V3 + O",
        "ex": "I have not completed my work.",
        "hi": "मैंने अपना काम पूरा नहीं किया है।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Has/Have + S + V3 + O?",
        "ex": "Have you completed your work?",
        "hi": "क्या तुमने अपना काम पूरा कर लिया है?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Has/Have + S + not + V3 + O?",
        "ex": "Have you not seen this movie?",
        "hi": "क्या तुमने यह फिल्म नहीं देखी है?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + has/have + S + V3 + O?",
        "ex": "Where has he gone?",
        "hi": "वह कहाँ गया है?"
      }
    ],
    "examples": [
      {
        "en": "I have eaten lunch.",
        "hi": "मैंने दोपहर का खाना खा लिया है।",
        "br": "I(S) + have(HV) + eaten(V3) + lunch(O)",
        "exp": "eat की तीसरी फॉर्म eaten है।"
      },
      {
        "en": "She has written a letter.",
        "hi": "उसने एक पत्र लिखा है।",
        "br": "She(S) + has(HV) + written(V3) + a letter(O)",
        "exp": "She के साथ has और write→written।"
      },
      {
        "en": "They have gone home.",
        "hi": "वे घर जा चुके हैं।",
        "br": "They(S) + have(HV) + gone(V3) + home",
        "exp": "go की V3 फॉर्म gone होती है।"
      },
      {
        "en": "He has not called yet.",
        "hi": "उसने अभी तक कॉल नहीं किया है।",
        "br": "He(S) + has not(HV) + called(V3) + yet",
        "exp": "yet अक्सर नकारात्मक वाक्यों के अंत में आता है।"
      },
      {
        "en": "Have you ever visited Goa?",
        "hi": "क्या तुम कभी गोवा गए हो?",
        "br": "Have(HV) + you(S) + ever + visited(V3) + Goa?",
        "exp": "अनुभव पूछने के लिए ever का प्रयोग।"
      },
      {
        "en": "We have just arrived.",
        "hi": "हम अभी-अभी पहुँचे हैं।",
        "br": "We(S) + have(HV) + just + arrived(V3)",
        "exp": "just का मतलब तुरंत पहले होता है।"
      },
      {
        "en": "We have finished our homework.",
        "hi": "हमने अपना होमवर्क पूरा कर लिया है।",
        "br": "We(S) + have(HV) + finished(V3) + our homework(O)",
        "exp": "We बहुवचन → have + V3।"
      }
    ]
  },
  {
    "id": "present-perfect-continuous",
    "group": "Present",
    "num": 4,
    "name": "Present Perfect Continuous",
    "hiName": "पूर्ण अपूर्ण वर्तमान काल",
    "what": "वह काम जो भूतकाल में किसी समय शुरू हुआ था और अभी भी लगातार चल रहा है।",
    "hiMeaning": "किसी समय से लगातार चल रहा कार्य (जैसे: वह सुबह से पढ़ रहा है)।",
    "when": "जब काम की शुरुआत का समय या अवधि (since/for) दी गई हो और काम अभी भी जारी हो।",
    "identify": "हिंदी अंत: से रहा है, से रही है, से रहे हैं। English संकेत: since + निश्चित समय, for + अवधि।",
    "purpose": "काम की अवधि (duration) पर ज़ोर देना।",
    "compare": {
      "other": "Present Continuous",
      "rows": [
        [
          "समय (since/for) बताया जाता है",
          "समय नहीं बताया जाता"
        ],
        [
          "I have been reading for 2 hours.",
          "I am reading."
        ],
        [
          "मैं 2 घंटे से पढ़ रहा हूँ।",
          "मैं पढ़ रहा हूँ।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "I am living here since 2020.",
        "right": "I have been living here since 2020.",
        "why": "since/for आने पर Present Continuous नहीं, Present Perfect Continuous आता है।"
      },
      {
        "wrong": "He has been working since 2 hours.",
        "right": "He has been working for 2 hours.",
        "why": "2 hours एक अवधि है, इसलिए for आएगा।"
      },
      {
        "wrong": "They has been playing.",
        "right": "They have been playing.",
        "why": "They बहुवचन है, इसलिए have been।"
      }
    ],
    "specialRule": "<b>Since vs For:</b> निश्चित समय (morning, 2020, Monday, 5 PM) → <code>since</code> | समय की अवधि (2 hours, 3 days, 5 years) → <code>for</code>।<br>Formula: <code>has/have + been + V1+ing + since/for + Time</code>",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + has/have + been + V1+ing + O + since/for + Time",
        "ex": "She has been studying for 3 hours.",
        "hi": "वह 3 घंटे से पढ़ रही है।"
      },
      {
        "t": "Negative (-)",
        "f": "S + has/have + not + been + V1+ing + O + since/for + Time",
        "ex": "She has not been studying since morning.",
        "hi": "वह सुबह से नहीं पढ़ रही है।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Has/Have + S + been + V1+ing + O + since/for + Time?",
        "ex": "Have you been waiting for long?",
        "hi": "क्या तुम लंबे समय से इंतजार कर रहे हो?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Has/Have + S + not + been + V1+ing + O + since/for + Time?",
        "ex": "Has it not been raining since morning?",
        "hi": "क्या सुबह से बारिश नहीं हो रही है?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + has/have + S + been + V1+ing + O + since/for + Time?",
        "ex": "How long have you been living here?",
        "hi": "तुम यहाँ कब से रह रहे हो?"
      }
    ],
    "examples": [
      {
        "en": "I have been learning English for 3 months.",
        "hi": "मैं 3 महीनों से अंग्रेज़ी सीख रहा हूँ।",
        "br": "I + have been + learning + English + for 3 months",
        "exp": "3 months अवधि है इसलिए for।"
      },
      {
        "en": "It has been raining since morning.",
        "hi": "सुबह से बारिश हो रही है।",
        "br": "It + has been + raining + since morning",
        "exp": "morning निश्चित समय है इसलिए since।"
      },
      {
        "en": "He has been working here since 2021.",
        "hi": "वह 2021 से यहाँ काम कर रहा है।",
        "br": "He + has been + working + here + since 2021",
        "exp": "He के साथ has been।"
      },
      {
        "en": "They have been playing since 4 PM.",
        "hi": "वे 4 बजे से खेल रहे हैं।",
        "br": "They + have been + playing + since 4 PM",
        "exp": "They के साथ have been।"
      },
      {
        "en": "We have not been talking for a week.",
        "hi": "हम एक हफ्ते से बात नहीं कर रहे हैं।",
        "br": "We + have not been + talking + for a week",
        "exp": "not हमेशा have और been के बीच आता है।"
      },
      {
        "en": "Have you been exercising daily?",
        "hi": "क्या तुम रोज़ कसरत करते आ रहे हो?",
        "br": "Have + you + been + exercising + daily?",
        "exp": "प्रश्न में Have शुरू में।"
      },
      {
        "en": "She has been studying for 3 hours.",
        "hi": "वह 3 घंटे से पढ़ रही है।",
        "br": "She + has been + studying + for 3 hours",
        "exp": "3 घंटे की अवधि के लिए for।"
      }
    ]
  },
  {
    "id": "simple-past",
    "group": "Past",
    "num": 5,
    "name": "Simple Past Tense",
    "hiName": "सामान्य भूतकाल",
    "what": "वह काम जो भूतकाल (past) में किसी निश्चित समय पर पूरा हो चुका है।",
    "hiMeaning": "बीते समय में हुआ कार्य (जैसे: मैंने खाना खाया / मैं स्कूल गया)।",
    "when": "कल, पिछले साल, एक घंटे पहले जैसी बीती घटनाएं और कहानियाँ सुनाने के लिए।",
    "identify": "हिंदी अंत: आया, गया, खाया, था/थी/थे (क्रिया के बाद)। English संकेत: yesterday, ago, last week, last year, in 2019.",
    "purpose": "बीते समय की समाप्त घटना को सीधे बताना।",
    "compare": {
      "other": "Present Perfect",
      "rows": [
        [
          "बीता समय बताया जाता है",
          "समय नहीं बताया जाता"
        ],
        [
          "I went yesterday.",
          "I have gone."
        ],
        [
          "मैं कल गया था।",
          "मैं जा चुका हूँ।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "I did not went there.",
        "right": "I did not go there.",
        "why": "did के बाद मुख्य क्रिया हमेशा V1 (base form) में आती है।"
      },
      {
        "wrong": "Did you ate food?",
        "right": "Did you eat food?",
        "why": "Did के साथ V2 नहीं, V1 (eat) लगता है।"
      },
      {
        "wrong": "I was went to school.",
        "right": "I went to school.",
        "why": "Simple Past के Positive में was/were नहीं आता, सीधे V2।"
      }
    ],
    "specialRule": "<b>⭐ सबसे ज़रूरी नियम (Did + V1 Reset):</b><br>Positive: <code>He went to school.</code> (यहाँ <b>V2: went</b> है)<br>Negative: <code>He did not go to school.</code> (<b>did</b> आते ही <b>went → go</b> बन गया!)<br>Question: <code>Did he go to school?</code> (<b>did</b> के बाद हमेशा <b>V1: go</b> रहता है।)",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + V2 + O",
        "ex": "He visited the park yesterday.",
        "hi": "वह कल पार्क गया।"
      },
      {
        "t": "Negative (-)",
        "f": "S + did + not + V1 + O",
        "ex": "He did not play cricket yesterday.",
        "hi": "उसने कल क्रिकेट नहीं खेला।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Did + S + V1 + O?",
        "ex": "Did he play cricket yesterday?",
        "hi": "क्या उसने कल क्रिकेट खेला?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Did + S + not + V1 + O?",
        "ex": "Did he not play yesterday?",
        "hi": "क्या उसने कल नहीं खेला?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + did + S + V1 + O?",
        "ex": "When did he go home?",
        "hi": "वह घर कब गया?"
      }
    ],
    "examples": [
      {
        "en": "I met him yesterday.",
        "hi": "मैं कल उससे मिला।",
        "br": "I(S) + met(V2) + him(O) + yesterday",
        "exp": "meet की V2 फॉर्म met है।"
      },
      {
        "en": "She cooked delicious food.",
        "hi": "उसने स्वादिष्ट खाना बनाया।",
        "br": "She(S) + cooked(V2) + delicious food(O)",
        "exp": "cook की V2 फॉर्म cooked।"
      },
      {
        "en": "They did not come.",
        "hi": "वे नहीं आए।",
        "br": "They(S) + did not(HV) + come(V1)",
        "exp": "did not के बाद come (V1)।"
      },
      {
        "en": "Did you watch the match?",
        "hi": "क्या तुमने मैच देखा?",
        "br": "Did(HV) + you(S) + watch(V1) + the match(O)?",
        "exp": "प्रश्न में Did पहले और V1।"
      },
      {
        "en": "We bought a new phone.",
        "hi": "हमने एक नया फोन खरीदा।",
        "br": "We(S) + bought(V2) + a new phone(O)",
        "exp": "buy की V2 फॉर्म bought।"
      },
      {
        "en": "Why did she cry?",
        "hi": "वह क्यों रोई?",
        "br": "Why(WH) + did(HV) + she(S) + cry(V1)?",
        "exp": "WH के बाद did + S + V1।"
      },
      {
        "en": "He visited the park yesterday.",
        "hi": "वह कल पार्क गया।",
        "br": "He(S) + visited(V2) + the park(O) + yesterday",
        "exp": "yesterday के कारण V2 (visited)।"
      }
    ]
  },
  {
    "id": "past-continuous",
    "group": "Past",
    "num": 6,
    "name": "Past Continuous Tense",
    "hiName": "अपूर्ण भूतकाल",
    "what": "भूतकाल में किसी समय कोई काम लगातार चल रहा था।",
    "hiMeaning": "बीते समय में जारी कार्य (जैसे: वह सो रहा था)।",
    "when": "1) कल किसी खास समय चल रहा काम। 2) जब एक काम चल रहा था और दूसरा अचानक हुआ (When I called, she was cooking)।",
    "identify": "हिंदी अंत: रहा था, रही थी, रहे थे। English संकेत: while, when, at that time, yesterday at 5 PM.",
    "purpose": "भूतकाल का चलता हुआ दृश्य दिखाना।",
    "compare": {
      "other": "Simple Past",
      "rows": [
        [
          "चल रहा काम (Background)",
          "पूरा हुआ / अचानक काम"
        ],
        [
          "I was reading.",
          "He came in."
        ],
        [
          "मैं पढ़ रहा था।",
          "वह अंदर आया।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "They was playing.",
        "right": "They were playing.",
        "why": "They बहुवचन है, इसके साथ were लगता है।"
      },
      {
        "wrong": "I were sleeping.",
        "right": "I was sleeping.",
        "why": "I के साथ was का प्रयोग होता है।"
      },
      {
        "wrong": "She was read a book.",
        "right": "She was reading a book.",
        "why": "was/were के बाद V1+ing लगता है।"
      }
    ],
    "specialRule": "<b>was / were नियम:</b><br>• <b>I, He, She, It, Singular</b> → <code>was + V1+ing</code><br>• <b>We, You, They, Plural</b> → <code>were + V1+ing</code>",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + was/were + V1+ing + O",
        "ex": "They were playing football at 5 PM.",
        "hi": "वे शाम 5 बजे फुटबॉल खेल रहे थे।"
      },
      {
        "t": "Negative (-)",
        "f": "S + was/were + not + V1+ing + O",
        "ex": "They were not watching a movie.",
        "hi": "वे फिल्म नहीं देख रहे थे।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Was/Were + S + V1+ing + O?",
        "ex": "Were they watching a movie?",
        "hi": "क्या वे फिल्म देख रहे थे?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Was/Were + S + not + V1+ing + O?",
        "ex": "Were they not studying?",
        "hi": "क्या वे पढ़ नहीं रहे थे?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + was/were + S + V1+ing + O?",
        "ex": "What were you doing?",
        "hi": "तुम क्या कर रहे थे?"
      }
    ],
    "examples": [
      {
        "en": "I was sleeping at 10 PM.",
        "hi": "मैं रात 10 बजे सो रहा था।",
        "br": "I + was + sleeping + at 10 PM",
        "exp": "I के साथ was + ing।"
      },
      {
        "en": "She was writing a letter.",
        "hi": "वह एक पत्र लिख रही थी।",
        "br": "She + was + writing + a letter",
        "exp": "She एकवचन → was।"
      },
      {
        "en": "We were playing in the rain.",
        "hi": "हम बारिश में खेल रहे थे।",
        "br": "We + were + playing + in the rain",
        "exp": "We बहुवचन → were।"
      },
      {
        "en": "He was not listening to me.",
        "hi": "वह मेरी बात नहीं सुन रहा था।",
        "br": "He + was not + listening + to me",
        "exp": "was के बाद not।"
      },
      {
        "en": "Were you calling me?",
        "hi": "क्या तुम मुझे कॉल कर रहे थे?",
        "br": "Were + you + calling + me?",
        "exp": "You के साथ Were।"
      },
      {
        "en": "While I was cooking, he arrived.",
        "hi": "जब मैं खाना बना रहा था, वह आया।",
        "br": "While + Past Cont., Simple Past",
        "exp": "while के साथ जारी काम आता है।"
      },
      {
        "en": "They were playing football at 5 PM.",
        "hi": "वे शाम 5 बजे फुटबॉल खेल रहे थे।",
        "br": "They + were + playing + football + at 5 PM",
        "exp": "निश्चित बीते समय पर चल रहा काम।"
      }
    ]
  },
  {
    "id": "past-perfect",
    "group": "Past",
    "num": 7,
    "name": "Past Perfect Tense",
    "hiName": "पूर्ण भूतकाल",
    "what": "भूतकाल में दो काम हुए हों, तो उनमें से जो काम पहले पूरा हो चुका था, वह Past Perfect में होता है।",
    "hiMeaning": "बीते समय से पहले ही पूरा हो चुका काम (जैसे: ट्रेन जा चुकी थी)।",
    "when": "before/after वाले वाक्यों में पहला पूरा काम बताने के लिए।",
    "identify": "हिंदी अंत: चुका था, चुकी थी, चुके थे, लिया था, गया था। English संकेत: before, after, already, by the time.",
    "purpose": "भूतकाल की दो घटनाओं का सही क्रम दिखाना।",
    "compare": {
      "other": "Simple Past",
      "rows": [
        [
          "पहला काम (पहले पूरा हुआ)",
          "दूसरा काम (बाद में हुआ)"
        ],
        [
          "The train had left",
          "before I reached."
        ],
        [
          "ट्रेन जा चुकी थी",
          "मेरे पहुँचने से पहले।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "He had went home.",
        "right": "He had gone home.",
        "why": "had के बाद हमेशा V3 आती है।"
      },
      {
        "wrong": "She had ate dinner.",
        "right": "She had eaten dinner.",
        "why": "eat की V3 फॉर्म eaten है।"
      },
      {
        "wrong": "I reached before the train left.",
        "right": "The train had left before I reached.",
        "why": "पहले हुए काम में had + V3 लगाना स्पष्ट और सही क्रम दिखाता है।"
      }
    ],
    "specialRule": "सभी Subjects (I, We, You, They, He, She, It) के साथ एक ही Helping Verb: <code>had + V3</code>।",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + had + V3 + O",
        "ex": "She had left before I arrived.",
        "hi": "मेरे पहुँचने से पहले वह जा चुकी थी।"
      },
      {
        "t": "Negative (-)",
        "f": "S + had + not + V3 + O",
        "ex": "She had not finished her work.",
        "hi": "उसने अपना काम पूरा नहीं किया था।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Had + S + V3 + O?",
        "ex": "Had she finished her work?",
        "hi": "क्या वह अपना काम पूरा कर चुकी थी?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Had + S + not + V3 + O?",
        "ex": "Had he not told you?",
        "hi": "क्या उसने तुम्हें नहीं बताया था?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + had + S + V3 + O?",
        "ex": "Where had they gone?",
        "hi": "वे कहाँ चले गए थे?"
      }
    ],
    "examples": [
      {
        "en": "The train had left before I arrived.",
        "hi": "मेरे पहुँचने से पहले ट्रेन जा चुकी थी।",
        "br": "The train + had left(V3) + before + I arrived(V2)",
        "exp": "ट्रेन पहले गई इसलिए had left।"
      },
      {
        "en": "I had already seen that movie.",
        "hi": "मैं वह फिल्म पहले ही देख चुका था।",
        "br": "I + had already + seen(V3) + that movie",
        "exp": "see की V3 फॉर्म seen।"
      },
      {
        "en": "They had eaten before we came.",
        "hi": "हमारे आने से पहले वे खा चुके थे।",
        "br": "They + had eaten(V3) + before we came",
        "exp": "had + eaten (V3)।"
      },
      {
        "en": "She had not studied for the test.",
        "hi": "उसने परीक्षा के लिए पढ़ाई नहीं की थी।",
        "br": "She + had not + studied(V3)",
        "exp": "study → studied।"
      },
      {
        "en": "Had you locked the door?",
        "hi": "क्या तुमने दरवाज़ा बंद किया था?",
        "br": "Had + you + locked(V3) + the door?",
        "exp": "Had शुरू में प्रश्न के लिए।"
      },
      {
        "en": "The patient had died before the doctor came.",
        "hi": "डॉक्टर के आने से पहले मरीज़ मर चुका था।",
        "br": "The patient + had died + before doctor came",
        "exp": "यह सबसे प्रसिद्ध उदाहरण है।"
      },
      {
        "en": "She had left before I arrived.",
        "hi": "मेरे पहुँचने से पहले वह जा चुकी थी।",
        "br": "She + had left(V3) + before + I arrived(V2)",
        "exp": "दो भूतकाल कार्यों में पहला काम had + V3।"
      }
    ]
  },
  {
    "id": "past-perfect-continuous",
    "group": "Past",
    "num": 8,
    "name": "Past Perfect Continuous",
    "hiName": "पूर्ण अपूर्ण भूतकाल",
    "what": "भूतकाल में कोई काम एक समय से शुरू होकर दूसरे समय तक लगातार चल रहा था।",
    "hiMeaning": "बीते समय में किसी अवधि से चल रहा काम (जैसे: वह दो घंटे से पढ़ रहा था)।",
    "when": "भूतकाल के किसी काम की अवधि (since/for) दिखाने के लिए।",
    "identify": "हिंदी अंत: से रहा था, से रही थी, से रहे थे। English संकेत: since/for + past time/event.",
    "purpose": "भूतकाल में लगातार चली मेहनत या इंतजार की अवधि दिखाना।",
    "compare": {
      "other": "Past Continuous",
      "rows": [
        [
          "समय (since/for) होता है",
          "समय नहीं होता"
        ],
        [
          "He had been waiting for 2 hours.",
          "He was waiting."
        ],
        [
          "वह 2 घंटे से इंतजार कर रहा था।",
          "वह इंतजार कर रहा था।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "He was working for 3 hours before I came.",
        "right": "He had been working for 3 hours before I came.",
        "why": "for 3 hours के साथ Past Perfect Continuous सही है।"
      },
      {
        "wrong": "She had been read since morning.",
        "right": "She had been reading since morning.",
        "why": "had been के बाद V1+ing लगता है।"
      },
      {
        "wrong": "They had working here for years.",
        "right": "They had been working here for years.",
        "why": "been लगाना ज़रूरी है।"
      }
    ],
    "specialRule": "सभी Subjects के साथ: <code>had been + V1+ing + since/for + Time</code>।",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + had + been + V1+ing + O + since/for + Time",
        "ex": "They had been waiting for 2 hours.",
        "hi": "वे 2 घंटे से प्रतीक्षा कर रहे थे।"
      },
      {
        "t": "Negative (-)",
        "f": "S + had + not + been + V1+ing + O + since/for + Time",
        "ex": "He had not been working since morning.",
        "hi": "वह सुबह से काम नहीं कर रहा था।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Had + S + been + V1+ing + O + since/for + Time?",
        "ex": "Had he been waiting for long?",
        "hi": "क्या वह लंबे समय से इंतजार कर रहा था?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Had + S + not + been + V1+ing + O + since/for + Time?",
        "ex": "Had she not been studying?",
        "hi": "क्या वह पढ़ नहीं रही थी?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + had + S + been + V1+ing + O + since/for + Time?",
        "ex": "Why had you been crying?",
        "hi": "तुम क्यों रो रहे थे?"
      }
    ],
    "examples": [
      {
        "en": "I had been studying for 3 hours.",
        "hi": "मैं 3 घंटे से पढ़ रहा था।",
        "br": "I + had been + studying + for 3 hours",
        "exp": "3 hours अवधि के लिए for।"
      },
      {
        "en": "She had been living there since 2018.",
        "hi": "वह 2018 से वहाँ रह रही थी।",
        "br": "She + had been + living + there + since 2018",
        "exp": "2018 निश्चित साल है इसलिए since।"
      },
      {
        "en": "It had been raining all night.",
        "hi": "पूरी रात बारिश होती रही थी।",
        "br": "It + had been + raining + all night",
        "exp": "all night भी अवधि दिखाता है।"
      },
      {
        "en": "They had been playing since 5 PM.",
        "hi": "वे 5 बजे से खेल रहे थे।",
        "br": "They + had been + playing + since 5 PM",
        "exp": "सभी कर्ताओं के साथ had been।"
      },
      {
        "en": "He had not been sleeping well.",
        "hi": "वह ठीक से नहीं सो रहा था।",
        "br": "He + had not been + sleeping + well",
        "exp": "had और been के बीच not।"
      },
      {
        "en": "Had you been waiting for me?",
        "hi": "क्या तुम मेरा इंतजार कर रहे थे?",
        "br": "Had + you + been + waiting + for me?",
        "exp": "Had शुरू में।"
      },
      {
        "en": "They had been waiting for 2 hours.",
        "hi": "वे 2 घंटे से प्रतीक्षा कर रहे थे।",
        "br": "They + had been + waiting + for 2 hours",
        "exp": "भूतकाल में जारी अवधि।"
      }
    ]
  },
  {
    "id": "simple-future",
    "group": "Future",
    "num": 9,
    "name": "Simple Future Tense",
    "hiName": "सामान्य भविष्य काल",
    "what": "वह काम जो आने वाले समय (भविष्य) में होगा।",
    "hiMeaning": "भविष्य में होने वाला कार्य (जैसे: मैं कल जाऊँगा)।",
    "when": "भविष्य की योजनाएं, वादे, फैसले और पूर्वानुमान बताने के लिए।",
    "identify": "हिंदी अंत: गा, गे, गी। English संकेत: tomorrow, next week, next year, soon, later.",
    "purpose": "आने वाले समय का काम सरलता से बताना।",
    "compare": {
      "other": "Future Continuous",
      "rows": [
        [
          "काम होगा (सामान्य)",
          "काम चल रहा होगा"
        ],
        [
          "I will study tomorrow.",
          "I will be studying at 8 PM."
        ],
        [
          "मैं कल पढ़ूँगा।",
          "मैं रात 8 बजे पढ़ रहा होऊँगा।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "He will goes to school.",
        "right": "He will go to school.",
        "why": "will के बाद हमेशा V1 (base form) आती है।"
      },
      {
        "wrong": "I will going tomorrow.",
        "right": "I will go tomorrow.",
        "why": "Simple Future में ing नहीं लगता।"
      },
      {
        "wrong": "Will he comes?",
        "right": "Will he come?",
        "why": "will के साथ s/es नहीं लगता।"
      }
    ],
    "specialRule": "आधुनिक English में सभी Subjects के साथ <code>will + V1</code> का प्रयोग होता है। सुझाव या औपचारिक भविष्य के लिए I/We के साथ <code>shall</code> (जैसे: Shall we go?)।",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + will/shall + V1 + O",
        "ex": "We will go to the market tomorrow.",
        "hi": "हम कल बाजार जाएंगे।"
      },
      {
        "t": "Negative (-)",
        "f": "S + will/shall + not + V1 + O",
        "ex": "I will not call you tomorrow.",
        "hi": "मैं तुम्हें कल कॉल नहीं करूँगा।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Will/Shall + S + V1 + O?",
        "ex": "Will you call me tomorrow?",
        "hi": "क्या तुम मुझे कल कॉल करोगे?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Will/Shall + S + not + V1 + O?",
        "ex": "Will you not come?",
        "hi": "क्या तुम नहीं आओगे?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + will/shall + S + V1 + O?",
        "ex": "When will you come?",
        "hi": "तुम कब आओगे?"
      }
    ],
    "examples": [
      {
        "en": "I will learn English.",
        "hi": "मैं अंग्रेज़ी सीखूँगा।",
        "br": "I + will + learn(V1) + English",
        "exp": "will + V1।"
      },
      {
        "en": "She will visit us soon.",
        "hi": "वह जल्द ही हमसे मिलने आएगी।",
        "br": "She + will + visit(V1) + us + soon",
        "exp": "She के साथ भी will + V1।"
      },
      {
        "en": "They will win the match.",
        "hi": "वे मैच जीतेंगे।",
        "br": "They + will + win(V1) + the match",
        "exp": "भविष्य की संभावना।"
      },
      {
        "en": "He will not tell a lie.",
        "hi": "वह झूठ नहीं बोलेगा।",
        "br": "He + will not + tell(V1) + a lie",
        "exp": "will not का संक्षिप्त रूप won't है।"
      },
      {
        "en": "Will it rain today?",
        "hi": "क्या आज बारिश होगी?",
        "br": "Will + it + rain(V1) + today?",
        "exp": "प्रश्न में Will सबसे पहले।"
      },
      {
        "en": "Where will you stay?",
        "hi": "तुम कहाँ ठहरोगे?",
        "br": "Where + will + you + stay(V1)?",
        "exp": "WH के बाद will + S + V1।"
      },
      {
        "en": "We will go to the market tomorrow.",
        "hi": "हम कल बाजार जाएंगे।",
        "br": "We + will + go(V1) + to the market + tomorrow",
        "exp": "tomorrow भविष्य काल का संकेत है।"
      }
    ]
  },
  {
    "id": "future-continuous",
    "group": "Future",
    "num": 10,
    "name": "Future Continuous Tense",
    "hiName": "अपूर्ण भविष्य काल",
    "what": "भविष्य में किसी निश्चित समय पर कोई काम लगातार चल रहा होगा।",
    "hiMeaning": "आने वाले समय में जारी कार्य (जैसे: वह इस समय पढ़ रहा होगा)।",
    "when": "कल शाम 6 बजे या अगले सोमवार को चल रहे किसी काम के लिए।",
    "identify": "हिंदी अंत: रहा होगा, रही होगी, रहे होंगे। English संकेत: at this time tomorrow, next week at 5 PM.",
    "purpose": "भविष्य में किसी समय पर चल रही गतिविधि का अनुमान।",
    "compare": {
      "other": "Simple Future",
      "rows": [
        [
          "जारी काम",
          "सामान्य भविष्य कार्य"
        ],
        [
          "She will be sleeping at 11.",
          "She will sleep at 11."
        ],
        [
          "वह 11 बजे सो रही होगी।",
          "वह 11 बजे सोएगी।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "I will be wait for you.",
        "right": "I will be waiting for you.",
        "why": "will be के बाद V1+ing आता है।"
      },
      {
        "wrong": "She will playing tomorrow.",
        "right": "She will be playing tomorrow.",
        "why": "ing से पहले be लगाना ज़रूरी है।"
      },
      {
        "wrong": "He will not be goes.",
        "right": "He will not be going.",
        "why": "go की ing फॉर्म going।"
      }
    ],
    "specialRule": "सभी Subjects के साथ: <code>will be + V1+ing</code>। Negative में: <code>will not be</code>।",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + will/shall + be + V1+ing + O",
        "ex": "She will be reading a book at 9 PM.",
        "hi": "वह रात 9 बजे किताब पढ़ रही होगी।"
      },
      {
        "t": "Negative (-)",
        "f": "S + will/shall + not + be + V1+ing + O",
        "ex": "He will not be working at 8 PM.",
        "hi": "वह रात 8 बजे काम नहीं कर रहा होगा।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Will/Shall + S + be + V1+ing + O?",
        "ex": "Will he be working at 8 PM?",
        "hi": "क्या वह रात 8 बजे काम कर रहा होगा?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Will/Shall + S + not + be + V1+ing + O?",
        "ex": "Will she not be coming?",
        "hi": "क्या वह नहीं आ रही होगी?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + will/shall + S + be + V1+ing + O?",
        "ex": "What will you be doing tomorrow?",
        "hi": "तुम कल क्या कर रहे होंगे?"
      }
    ],
    "examples": [
      {
        "en": "I will be traveling tomorrow.",
        "hi": "मैं कल यात्रा कर रहा होऊँगा।",
        "br": "I + will be + traveling + tomorrow",
        "exp": "will be + ing।"
      },
      {
        "en": "She will be cooking dinner.",
        "hi": "वह रात का खाना बना रही होगी।",
        "br": "She + will be + cooking + dinner",
        "exp": "भविष्य में जारी काम।"
      },
      {
        "en": "They will be playing cricket.",
        "hi": "वे क्रिकेट खेल रहे होंगे।",
        "br": "They + will be + playing + cricket",
        "exp": "They के साथ will be।"
      },
      {
        "en": "We will not be waiting.",
        "hi": "हम इंतजार नहीं कर रहे होंगे।",
        "br": "We + will not be + waiting",
        "exp": "not हमेशा will के बाद आता है।"
      },
      {
        "en": "Will you be joining us?",
        "hi": "क्या तुम हमारे साथ जुड़ रहे होंगे?",
        "br": "Will + you + be + joining + us?",
        "exp": "प्रश्न में Will पहले, be बाद में।"
      },
      {
        "en": "At 5 PM, he will be studying.",
        "hi": "शाम 5 बजे वह पढ़ रहा होगा।",
        "br": "At 5 PM, he + will be + studying",
        "exp": "निश्चित समय के साथ प्रयोग।"
      },
      {
        "en": "She will be reading a book at 9 PM.",
        "hi": "वह रात 9 बजे एक किताब पढ़ रही होगी।",
        "br": "She + will be + reading + a book + at 9 PM",
        "exp": "निश्चित भविष्य समय पर चल रहा कार्य।"
      }
    ]
  },
  {
    "id": "future-perfect",
    "group": "Future",
    "num": 11,
    "name": "Future Perfect Tense",
    "hiName": "पूर्ण भविष्य काल",
    "what": "भविष्य के किसी निश्चित समय तक कोई काम पूरी तरह समाप्त हो चुका होगा।",
    "hiMeaning": "आने वाले समय तक पूरा हो चुका काम (जैसे: वह शाम तक आ चुका होगा)।",
    "when": "जब by tomorrow, by 5 PM, by next week जैसे समय दिए हों।",
    "identify": "हिंदी अंत: चुका होगा, चुकी होगी, चुके होंगे। English संकेत: by tomorrow, by then, by next year.",
    "purpose": "भविष्य की deadline तक पूरा होने वाला कार्य बताना।",
    "compare": {
      "other": "Future Continuous",
      "rows": [
        [
          "काम समाप्त हो चुका होगा",
          "काम चल रहा होगा"
        ],
        [
          "I will have finished by 5.",
          "I will be working at 5."
        ],
        [
          "मैं 5 बजे तक खत्म कर चुका होऊँगा।",
          "मैं 5 बजे काम कर रहा होऊँगा।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "He will has finished.",
        "right": "He will have finished.",
        "why": "will के बाद कभी has नहीं आता, हमेशा have आता है।"
      },
      {
        "wrong": "I will have finish my work.",
        "right": "I will have finished my work.",
        "why": "will have के बाद V3 (finished) आती है।"
      },
      {
        "wrong": "She will have went.",
        "right": "She will have gone.",
        "why": "go की V3 फॉर्म gone है।"
      }
    ],
    "specialRule": "सभी Subjects (He/She/It सहित) के साथ: <code>will have + V3</code>। (यहाँ कभी <code>has</code> नहीं लगता!)",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + will/shall + have + V3 + O",
        "ex": "They will have finished the project by next week.",
        "hi": "वे अगले सप्ताह तक प्रोजेक्ट पूरा कर चुके होंगे।"
      },
      {
        "t": "Negative (-)",
        "f": "S + will/shall + not + have + V3 + O",
        "ex": "I will not have finished by 5 PM.",
        "hi": "मैंने शाम 5 बजे तक पूरा नहीं किया होगा।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Will/Shall + S + have + V3 + O?",
        "ex": "Will you have finished by 5 PM?",
        "hi": "क्या तुम 5 बजे तक पूरा कर चुके होंगे?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Will/Shall + S + not + have + V3 + O?",
        "ex": "Will he not have reached?",
        "hi": "क्या वह नहीं पहुँच चुका होगा?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + will/shall + S + have + V3 + O?",
        "ex": "When will they have arrived?",
        "hi": "वे कब तक पहुँच चुके होंगे?"
      }
    ],
    "examples": [
      {
        "en": "She will have reached home by 6.",
        "hi": "वह 6 बजे तक घर पहुँच चुकी होगी।",
        "br": "She + will have + reached(V3) + home + by 6",
        "exp": "by 6 deadline दिखाता है।"
      },
      {
        "en": "They will have built the house.",
        "hi": "वे घर बना चुके होंगे।",
        "br": "They + will have + built(V3) + the house",
        "exp": "build की V3 फॉर्म built है।"
      },
      {
        "en": "I will have read this book.",
        "hi": "मैं यह किताब पढ़ चुका होऊँगा।",
        "br": "I + will have + read(V3) + this book",
        "exp": "read की V3 spelling वही है (उच्चारण: रेड)।"
      },
      {
        "en": "He will not have left yet.",
        "hi": "वह अभी तक नहीं गया होगा।",
        "br": "He + will not have + left(V3) + yet",
        "exp": "leave की V3 फॉर्म left।"
      },
      {
        "en": "Will she have cooked dinner?",
        "hi": "क्या वह खाना बना चुकी होगी?",
        "br": "Will + she + have + cooked(V3) + dinner?",
        "exp": "Will शुरू में, have बाद में।"
      },
      {
        "en": "By 2027, I will have learned English.",
        "hi": "2027 तक मैं अंग्रेज़ी सीख चुका होऊँगा।",
        "br": "By 2027, I + will have + learned",
        "exp": "भविष्य का लक्ष्य।"
      },
      {
        "en": "They will have finished the project by next week.",
        "hi": "वे अगले सप्ताह तक प्रोजेक्ट पूरा कर चुके होंगे।",
        "br": "They + will have + finished(V3) + the project + by next week",
        "exp": "deadline तक समाप्त होने वाला काम।"
      }
    ]
  },
  {
    "id": "future-perfect-continuous",
    "group": "Future",
    "num": 12,
    "name": "Future Perfect Continuous",
    "hiName": "पूर्ण अपूर्ण भविष्य काल",
    "what": "भविष्य में किसी समय तक कोई काम लगातार एक अवधि से चलता आ रहा होगा।",
    "hiMeaning": "भविष्य में किसी समय से लगातार जारी कार्य।",
    "when": "भविष्य में किसी तारीख या समय तक कार्य की कुल अवधि बताने के लिए।",
    "identify": "हिंदी अंत: से रहा होगा, से रही होगी, से रहे होंगे। English संकेत: by next month + for/since.",
    "purpose": "भविष्य के बिंदु तक लगातार चले काम की समय-अवधि दर्शाना।",
    "compare": {
      "other": "Future Perfect",
      "rows": [
        [
          "जारी रहने की अवधि",
          "काम पूरा होने की स्थिति"
        ],
        [
          "I will have been working for 2 years.",
          "I will have finished the project."
        ],
        [
          "मुझे काम करते 2 साल हो रहे होंगे।",
          "मैं प्रोजेक्ट पूरा कर चुका होऊँगा।"
        ]
      ]
    },
    "mistakes": [
      {
        "wrong": "He will has been working.",
        "right": "He will have been working.",
        "why": "will के साथ हमेशा have आता है, has नहीं।"
      },
      {
        "wrong": "I will have been work for 2 hours.",
        "right": "I will have been working for 2 hours.",
        "why": "been के बाद V1+ing आता है।"
      },
      {
        "wrong": "She will have been reading since 2 hours.",
        "right": "She will have been reading for 2 hours.",
        "why": "2 hours के लिए for।"
      }
    ],
    "specialRule": "सभी Subjects के साथ: <code>will have been + V1+ing + since/for + Time</code>।",
    "formulas": [
      {
        "t": "Positive (+)",
        "f": "S + will/shall + have + been + V1+ing + O + since/for + Time",
        "ex": "He will have been working for 5 hours by evening.",
        "hi": "वह शाम तक 5 घंटे से काम कर रहा होगा।"
      },
      {
        "t": "Negative (-)",
        "f": "S + will/shall + not + have + been + V1+ing + O + since/for + Time",
        "ex": "He will not have been living here for long.",
        "hi": "वह यहाँ लंबे समय से नहीं रह रहा होगा।"
      },
      {
        "t": "Interrogative (?)",
        "f": "Will/Shall + S + have + been + V1+ing + O + since/for + Time?",
        "ex": "Will you have been studying for 2 hours?",
        "hi": "क्या तुम 2 घंटे से पढ़ रहे होंगे?"
      },
      {
        "t": "Neg-Interrogative (-?)",
        "f": "Will/Shall + S + not + have + been + V1+ing + O + since/for + Time?",
        "ex": "Will she not have been waiting?",
        "hi": "क्या वह इंतजार नहीं कर रही होगी?"
      },
      {
        "t": "WH-Question (WH?)",
        "f": "WH + will/shall + S + have + been + V1+ing + O + since/for + Time?",
        "ex": "How long will you have been living here?",
        "hi": "तुम यहाँ कब से रह रहे होंगे?"
      }
    ],
    "examples": [
      {
        "en": "By 5 PM, I will have been reading for 3 hours.",
        "hi": "शाम 5 बजे तक मैं 3 घंटे से पढ़ रहा होऊँगा।",
        "br": "I + will have been + reading + for 3 hours",
        "exp": "भविष्य की समय-अवधि।"
      },
      {
        "en": "She will have been teaching for 10 years.",
        "hi": "वह 10 सालों से पढ़ा रही होगी।",
        "br": "She + will have been + teaching + for 10 years",
        "exp": "will have been + ing।"
      },
      {
        "en": "They will have been playing since morning.",
        "hi": "वे सुबह से खेल रहे होंगे।",
        "br": "They + will have been + playing + since morning",
        "exp": "निश्चित समय के लिए since।"
      },
      {
        "en": "He will have been driving for 6 hours.",
        "hi": "वह 6 घंटे से गाड़ी चला रहा होगा।",
        "br": "He + will have been + driving + for 6 hours",
        "exp": "drive → driving।"
      },
      {
        "en": "We will not have been waiting long.",
        "hi": "हम लंबे समय से इंतजार नहीं कर रहे होंगे।",
        "br": "We + will not have been + waiting + long",
        "exp": "not हमेशा will के बाद।"
      },
      {
        "en": "Will he have been working since 9 AM?",
        "hi": "क्या वह सुबह 9 बजे से काम कर रहा होगा?",
        "br": "Will + he + have been + working + since 9 AM?",
        "exp": "Will शुरू में प्रश्न के लिए।"
      },
      {
        "en": "He will have been working for 5 hours by evening.",
        "hi": "वह शाम तक 5 घंटे से काम कर रहा होगा।",
        "br": "He + will have been + working + for 5 hours + by evening",
        "exp": "शाम तक की कुल जारी अवधि।"
      }
    ]
  }
];
