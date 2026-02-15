const IELTS = [
    {
        name: "🎧 Listening", desc: "Matnni o'qing va tinglab tushunish savollariga javob bering.",
        passage: "Transcript — University Orientation Talk:\n\nGood morning, everyone. Welcome to Greenfield University. My name is Dr. Sarah Mitchell, and I'm the Dean of Student Affairs. Today's orientation will cover several important topics. First, registration for courses closes on September 15th — that's next Friday. You must register online through the student portal. Your student ID number is required. The library is open from 8 AM to 10 PM on weekdays, and 9 AM to 6 PM on weekends. Tutoring services are available free of charge at the Learning Center, located in Building 7, Room 203. If you need accommodation assistance, please contact the Housing Office before September 10th. The campus shuttle runs every 20 minutes between 7 AM and 11 PM. Finally, the student health center offers free consultations every Wednesday afternoon.",
        questions: [
            { q: "What is the speaker's name?", t: "mcq", o: ["Dr. Sarah Mitchell", "Dr. Susan Marshall", "Dr. Sandra Moore", "Dr. Samantha Martin"], a: "Dr. Sarah Mitchell" },
            { q: "When does course registration close?", t: "mcq", o: ["September 10th", "September 12th", "September 15th", "September 20th"], a: "September 15th" },
            { q: "How do students register for courses?", t: "mcq", o: ["In person at the office", "Online through the student portal", "By phone", "By email"], a: "Online through the student portal" },
            { q: "What are the library's weekend hours?", t: "mcq", o: ["8 AM to 10 PM", "9 AM to 6 PM", "10 AM to 5 PM", "8 AM to 8 PM"], a: "9 AM to 6 PM" },
            { q: "Where is the Learning Center located?", t: "mcq", o: ["Building 5, Room 101", "Building 7, Room 203", "Building 3, Room 305", "Building 9, Room 102"], a: "Building 7, Room 203" },
            { q: "What is the cost of tutoring services?", t: "mcq", o: ["$10 per session", "$25 per month", "Free of charge", "$5 per hour"], a: "Free of charge" },
            { q: "By when should students contact Housing Office?", t: "mcq", o: ["September 5th", "September 10th", "September 15th", "September 20th"], a: "September 10th" },
            { q: "How often does the campus shuttle run?", t: "mcq", o: ["Every 10 minutes", "Every 15 minutes", "Every 20 minutes", "Every 30 minutes"], a: "Every 20 minutes" },
            { q: "What time does the shuttle stop running?", t: "mcq", o: ["9 PM", "10 PM", "11 PM", "Midnight"], a: "11 PM" },
            { q: "When are free health consultations available?", t: "mcq", o: ["Monday morning", "Tuesday evening", "Wednesday afternoon", "Friday morning"], a: "Wednesday afternoon" },
            { q: "What is the speaker's role at the university?", t: "mcq", o: ["Professor of English", "Dean of Student Affairs", "Head of Admissions", "Campus Director"], a: "Dean of Student Affairs" },
            { q: "What is required to register online?", t: "fill", a: "student ID number" },
        ]
    },
    {
        name: "📖 Reading", desc: "Matnni diqqat bilan o'qing va tushunish savollariga javob bering.",
        passage: "The Rise of Urban Vertical Farming\n\nAs the global population continues to grow, traditional agriculture faces mounting pressure to produce more food with fewer resources. Urban vertical farming has emerged as a revolutionary solution. These indoor farms stack crops in vertical layers, often within repurposed warehouses or purpose-built structures in city centres.\n\nVertical farms use hydroponic or aeroponic systems, eliminating the need for soil. LED lighting provides the precise spectrum of light that plants need, while climate control systems maintain optimal temperature and humidity year-round. This means crops can be grown 365 days a year, regardless of weather conditions.\n\nWater usage in vertical farms is remarkably efficient — up to 95% less water than conventional farming. The closed-loop systems recycle water continuously, and because the environment is sealed, there is virtually no need for pesticides. The proximity to urban consumers also drastically reduces transportation costs and carbon emissions.\n\nCritics argue that vertical farming is energy-intensive, particularly due to artificial lighting. Initial setup costs can exceed $10 million for a large-scale facility. However, proponents counter that advances in LED technology and renewable energy sources are rapidly reducing operational expenses. Companies like AeroFarms, Plenty, and Bowery Farming have attracted billions in investment.\n\nDespite challenges, experts predict that vertical farming could supply up to 10% of global food production by 2050.",
        questions: [
            { q: "What is the main topic of the passage?", t: "mcq", o: ["Traditional agriculture methods", "Urban vertical farming", "Water conservation techniques", "LED technology advances"], a: "Urban vertical farming" },
            { q: "Vertical farms typically use which growing method instead of soil?", t: "mcq", o: ["Aquaculture", "Hydroponic or aeroponic systems", "Organic compost", "Sand-based growing"], a: "Hydroponic or aeroponic systems" },
            { q: "How much less water do vertical farms use compared to conventional farming?", t: "mcq", o: ["Up to 50%", "Up to 70%", "Up to 85%", "Up to 95%"], a: "Up to 95%" },
            { q: "Why is there virtually no need for pesticides?", t: "mcq", o: ["Plants are genetically modified", "The environment is sealed", "Special soil is used", "Crops grow too fast for pests"], a: "The environment is sealed" },
            { q: "What is cited as the main criticism of vertical farming?", t: "mcq", o: ["Low crop yield", "Energy-intensive operations", "Limited crop variety", "Requirement for fertile soil"], a: "Energy-intensive operations" },
            { q: "What is the estimated setup cost for a large-scale facility?", t: "mcq", o: ["$1 million", "$5 million", "$10 million", "$50 million"], a: "$10 million" },
            { q: "How much of global food production could vertical farming supply by 2050?", t: "mcq", o: ["Up to 5%", "Up to 10%", "Up to 25%", "Up to 40%"], a: "Up to 10%" },
            { q: "Which company is NOT mentioned as a vertical farming company?", t: "mcq", o: ["AeroFarms", "Plenty", "FreshDirect", "Bowery Farming"], a: "FreshDirect" },
            { q: "What provides light in vertical farms?", t: "mcq", o: ["Natural sunlight", "Fluorescent tubes", "LED lighting", "Halogen lamps"], a: "LED lighting" },
            { q: "Vertical farms can grow crops how many days a year?", t: "fill", a: "365" },
            { q: "The proximity to urban consumers reduces what two things?", t: "mcq", o: ["Labour and taxes", "Transportation costs and carbon emissions", "Water and electricity", "Rent and insurance"], a: "Transportation costs and carbon emissions" },
            { q: "The word 'mounting' in paragraph 1 is closest in meaning to:", t: "mcq", o: ["Decreasing", "Increasing", "Stable", "Uncertain"], a: "Increasing" },
        ]
    },
    {
        name: "✍️ Writing", desc: "Yozma topshiriqlarni bajaring. Javoblaringiz grammatika, lug'at va mantiqiy izchillik bo'yicha baholanadi.",
        questions: [
            { q: "Task 1: The chart below shows the percentage of households with internet access in three countries (USA, UK, Japan) from 2000 to 2020. Summarise the information by selecting the main features and making comparisons.\n\nData: USA — 2000: 43%, 2010: 72%, 2020: 90%. UK — 2000: 25%, 2010: 77%, 2020: 94%. Japan — 2000: 30%, 2010: 78%, 2020: 92%.\n\nWrite at least 150 words.", t: "essay", mw: 100, a: "" },
            { q: "Task 2: Some people believe that universities should focus on providing academic knowledge, while others think they should also teach practical skills for employment. Discuss both views and give your own opinion.\n\nWrite at least 250 words.", t: "essay", mw: 180, a: "" },
        ]
    },
    {
        name: "🗣️ Speaking", desc: "Gapirish simulyatsiyasi — javoblaringizni yozing. Ravonlik, lug'at va batafsil javobga e'tibor bering.",
        questions: [
            { q: "Part 1: Tell me about your hometown. What do you like most about living there?", t: "essay", mw: 40, a: "" },
            { q: "Part 1: Do you prefer reading books or watching movies? Why?", t: "essay", mw: 40, a: "" },
            { q: "Part 1: How do you usually spend your weekends?", t: "essay", mw: 40, a: "" },
            { q: "Part 2 — Cue Card: Describe a memorable journey you have taken. You should say:\n- Where you went\n- Who you went with\n- What you did there\n- And explain why it was memorable\n\nWrite at least 100 words.", t: "essay", mw: 80, a: "" },
            { q: "Part 3: How has technology changed the way people travel? Give specific examples.", t: "essay", mw: 60, a: "" },
            { q: "Part 3: Do you think international travel helps people understand different cultures? Why or why not?", t: "essay", mw: 60, a: "" },
        ]
    },
];

const CEFR = [
    {
        name: "📖 Reading", desc: "Savollar qiyinlik darajasi bo'yicha A1 dan C2 gacha oshib boradi.",
        questions: [
            { q: "Read: 'My name is Anna. I am 10 years old. I have a cat. Its name is Milo.'\n\nHow old is Anna?", t: "mcq", lv: "A1", o: ["8", "9", "10", "11"], a: "10" },
            { q: "Read: 'Tom likes apples. He eats two apples every day.'\n\nWhat does Tom like?", t: "mcq", lv: "A1", o: ["Oranges", "Bananas", "Apples", "Grapes"], a: "Apples" },
            { q: "Read: 'Maria went to the supermarket yesterday. She bought milk, bread, and eggs. The total cost was $12.50.'\n\nWhere did Maria go?", t: "mcq", lv: "A2", o: ["The park", "The supermarket", "The library", "The school"], a: "The supermarket" },
            { q: "Read: 'The train to London departs at 9:15 AM from Platform 3. Passengers should arrive 10 minutes early.'\n\nWhat time should passengers arrive?", t: "mcq", lv: "A2", o: ["9:00 AM", "9:05 AM", "9:10 AM", "9:15 AM"], a: "9:05 AM" },
            { q: "Read: 'Despite the heavy rain, the outdoor concert went ahead as planned. The organisers had prepared a tent large enough for the audience.'\n\nWhy was the concert not cancelled?", t: "mcq", lv: "B1", o: ["The rain stopped", "A tent was prepared", "It moved indoors", "The audience refused to leave"], a: "A tent was prepared" },
            { q: "Read: 'Renewable energy sources such as solar and wind power are becoming increasingly affordable. Many governments now offer incentives to encourage adoption.'\n\nWhat makes adoption easier?", t: "mcq", lv: "B1", o: ["Higher prices", "Government incentives", "Less sunlight", "Fewer wind farms"], a: "Government incentives" },
            { q: "Read: 'The phenomenon of confirmation bias refers to the tendency of individuals to seek out information that supports their pre-existing beliefs while ignoring contradictory evidence.'\n\nConfirmation bias involves:", t: "mcq", lv: "B2", o: ["Accepting all evidence equally", "Seeking information that confirms existing beliefs", "Changing beliefs based on new data", "Ignoring all information"], a: "Seeking information that confirms existing beliefs" },
            { q: "Read: 'Inflation erodes purchasing power, meaning consumers can buy fewer goods with the same amount of money over time.'\n\nWhat does inflation erode?", t: "mcq", lv: "B2", o: ["Tax rates", "Employment rates", "Purchasing power", "Interest rates"], a: "Purchasing power" },
            { q: "Read: 'The juxtaposition of classical architecture with contemporary glass facades in urban landscapes has generated considerable debate among urban planners.'\n\nThe debate centres on:", t: "mcq", lv: "C1", o: ["Building costs", "Whether mixing styles helps or hinders visual harmony", "Glass quality", "Classical preservation"], a: "Whether mixing styles helps or hinders visual harmony" },
            { q: "Read: 'Notwithstanding the ostensible benefits of globalisation, critics contend that it has exacerbated socioeconomic disparities within developing nations.'\n\n'Exacerbated' most closely means:", t: "mcq", lv: "C1", o: ["Reduced", "Worsened", "Maintained", "Balanced"], a: "Worsened" },
            { q: "Read: 'The epistemological implications of quantum mechanics challenge the deterministic paradigm that underpinned Newtonian physics, suggesting that at subatomic levels, reality is fundamentally probabilistic rather than fixed.'\n\nThe passage argues that quantum mechanics:", t: "mcq", lv: "C2", o: ["Confirms Newtonian physics", "Suggests reality is probabilistic at subatomic levels", "Has no philosophical implications", "Supports determinism"], a: "Suggests reality is probabilistic at subatomic levels" },
            { q: "Read: 'The author's sardonic prose belies a profound empathy for the marginalised characters, creating a literary dissonance that compels readers to interrogate their own assumptions.'\n\n'Belies' in this context means:", t: "mcq", lv: "C2", o: ["Confirms", "Disguises or contradicts", "Emphasises", "Eliminates"], a: "Disguises or contradicts" },
        ]
    },
    {
        name: "🎧 Listening", desc: "Transkriptlarni o'qing va har xil darajadagi tushunish savollariga javob bering.",
        questions: [
            { q: "Transcript: 'Hello, I would like a coffee, please. — Sure, that will be two dollars.'\n\nHow much is the coffee?", t: "mcq", lv: "A1", o: ["$1", "$2", "$3", "$5"], a: "$2" },
            { q: "Transcript: 'Excuse me, where is the bus stop? — Go straight and turn left at the bank.'\n\nWhere should the person turn?", t: "mcq", lv: "A1", o: ["At the school", "At the hospital", "At the bank", "At the park"], a: "At the bank" },
            { q: "Transcript: 'The flight to Paris has been delayed by two hours due to fog. Passengers should wait at Gate 14.'\n\nWhy is the flight delayed?", t: "mcq", lv: "A2", o: ["Snow", "Fog", "Rain", "Wind"], a: "Fog" },
            { q: "Transcript: 'I've been working at this company for three years. Before that, I was a teacher for five years at a local school.'\n\nHow long was the speaker a teacher?", t: "mcq", lv: "A2", o: ["2 years", "3 years", "4 years", "5 years"], a: "5 years" },
            { q: "Transcript: 'The museum has introduced a new policy. Photography is now allowed in all galleries except the Renaissance wing, where flash photography remains prohibited.'\n\nWhere is photography restricted?", t: "mcq", lv: "B1", o: ["All galleries", "The modern wing", "The Renaissance wing", "The entrance hall"], a: "The Renaissance wing" },
            { q: "Transcript: 'According to the survey, 68% of respondents preferred remote work. However, 42% reported feelings of isolation.'\n\nWhat percentage felt isolated?", t: "mcq", lv: "B1", o: ["32%", "42%", "58%", "68%"], a: "42%" },
            { q: "Transcript: 'The symposium addressed the interplay between AI and ethical governance. Dr. Huang emphasised the need for regulatory frameworks that are adaptive rather than prescriptive.'\n\nDr. Huang advocates for regulations that are:", t: "mcq", lv: "B2", o: ["Strict and unchanging", "Adaptive rather than prescriptive", "Voluntary", "Eliminated entirely"], a: "Adaptive rather than prescriptive" },
            { q: "Transcript: 'The lecturer argued that misinformation is not merely a technological problem but a failure of critical literacy across educational systems.'\n\nThe main cause of misinformation is:", t: "mcq", lv: "C1", o: ["Social media algorithms", "Government censorship", "A failure of critical literacy", "Lack of internet access"], a: "A failure of critical literacy" },
            { q: "Transcript: 'The commodification of higher education has engendered a paradigm in which knowledge is valued instrumentally rather than intrinsically.'\n\n'Engendered' most closely means:", t: "mcq", lv: "C1", o: ["Destroyed", "Produced or caused", "Prevented", "Simplified"], a: "Produced or caused" },
            { q: "Transcript: 'The dialectical tension between state sovereignty and supranational governance constitutes one of the most intractable challenges in contemporary geopolitics.'\n\n'Intractable' means:", t: "mcq", lv: "C2", o: ["Simple", "Moderate", "Very difficult to resolve", "Irrelevant"], a: "Very difficult to resolve" },
        ]
    },
    {
        name: "📝 Grammatika", desc: "Grammatika va lug'at bilimingizni turli darajalarda tekshiring.",
        questions: [
            { q: "She ___ a student.", t: "mcq", lv: "A1", o: ["am", "is", "are", "be"], a: "is" },
            { q: "I ___ to school every day.", t: "mcq", lv: "A1", o: ["go", "goes", "going", "gone"], a: "go" },
            { q: "They ___ football when it started raining.", t: "mcq", lv: "A2", o: ["play", "played", "were playing", "have played"], a: "were playing" },
            { q: "If I ___ enough money, I would buy a new car.", t: "mcq", lv: "B1", o: ["have", "had", "will have", "having"], a: "had" },
            { q: "She asked me where I ___.", t: "mcq", lv: "B1", o: ["live", "lived", "living", "am live"], a: "lived" },
            { q: "By the time we arrived, the film ___.", t: "mcq", lv: "B2", o: ["started", "has started", "had started", "was starting"], a: "had started" },
            { q: "The report ___ by the committee before the deadline.", t: "mcq", lv: "B2", o: ["was completed", "completed", "has completing", "is complete"], a: "was completed" },
            { q: "He spoke ___ eloquently that the audience was moved to tears.", t: "mcq", lv: "C1", o: ["such", "so", "very", "too"], a: "so" },
            { q: "Had I known about the consequences, I ___ differently.", t: "mcq", lv: "C1", o: ["would act", "would have acted", "will act", "acted"], a: "would have acted" },
            { q: "___ it not been for her intervention, the project would have failed.", t: "mcq", lv: "C2", o: ["Had", "Have", "Has", "If"], a: "Had" },
            { q: "The government's ___ to address climate change has drawn widespread criticism.", t: "mcq", lv: "C2", o: ["failure", "failing", "fail", "failedness"], a: "failure" },
        ]
    },
    {
        name: "✍️ Writing", desc: "Yozma topshiriqlarni bajaring. Lug'at, grammatika va mantiqiy izchillik baholanadi.",
        questions: [
            { q: "Write a short message (30-50 words) to a friend inviting them to your birthday party. Include the date, time, and place.", t: "essay", lv: "A1-A2", mw: 20, a: "" },
            { q: "Write a paragraph (80-120 words) describing the advantages and disadvantages of living in a big city.", t: "essay", lv: "B1-B2", mw: 60, a: "" },
            { q: "Write an essay (150-200 words) discussing whether social media has a positive or negative effect on society. Provide arguments for both sides and state your opinion.", t: "essay", lv: "C1-C2", mw: 120, a: "" },
        ]
    },
];

const BAND_DESC = {
    9.0: ["Ekspert", "Tilni to'liq mukammal bilish."],
    8.5: ["Juda yaxshi", "Tilni deyarli mukammal bilish."],
    8.0: ["Juda yaxshi", "Tilni yuqori darajada bilish."],
    7.5: ["Yaxshi", "Tilni yaxshi egallagan, ba'zi noaniqliklar mavjud."],
    7.0: ["Yaxshi", "Tilni yaxshi bilish, vaqti-vaqti bilan xatoliklar."],
    6.5: ["Malakali", "Tilni umumiy samarali bilish."],
    6.0: ["Malakali", "Tilni yetarli darajada bilish."],
    5.5: ["O'rtacha", "Tilni qisman bilish, ko'p vaziyatlarda tushunish."],
    5.0: ["O'rtacha", "Tilni qisman bilish."],
    4.5: ["Cheklangan", "Asosiy vaziyatlarda cheklangan bilim."],
    4.0: ["Cheklangan", "Tanish vaziyatlardagina tushunish."],
    3.5: ["Juda cheklangan", "Faqat tanish vaziyatlarda umumiy ma'noni tushunish."],
    3.0: ["Juda cheklangan", "Faqat umumiy ma'noni tushunish."],
};

const CEFR_DESC = {
    "C2": ["Mukammallik", "Siz deyarli hamma narsani osongina tushuna olasiz. Ajoyib natija! 🏆"],
    "C1": ["Yuqori operatsion malaka", "Siz murakkab va uzun matnlarni tushunasiz, yashirin ma'nolarni sezasiz."],
    "B2": ["Yuqori o'rta daraja", "Siz murakkab matnlarning asosiy g'oyalarini tushuna olasiz."],
    "B1": ["O'rta daraja", "Siz sayohat va kundalik vaziyatlarda o'zingizni tuta olasiz."],
    "A2": ["Boshlang'ich", "Siz eng zarur mavzularga oid jumla va iboralarni tushunasiz."],
    "A1": ["Yangi boshlagan", "Siz oddiy kundalik iboralarni tushunasiz va ishlatasiz."],
};
