/**
 * Curated, authentic collection of 36 Bhagavad Gita verses spanning all 18 chapters.
 * Numbering follows the canonical 700-verse edition.
 * Each entry includes Devanagari Sanskrit, IAST transliteration, simple phonetic
 * English transliteration, and concise English meaning.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GitaData = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  const VERSES = [
    {
      chapter: 1,
      verse: 1,
      chapterName: 'Arjuna Viṣāda Yoga',
      chapterEnglish: 'Arjuna’s Dilemma',
      speaker: 'Dhṛtarāṣṭra',
      theme: 'Beginning',
      sanskrit: 'धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥',
      transliteration: 'dharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ\nmāmakāḥ pāṇḍavāś caiva kim akurvata sañjaya',
      simpleTransliteration: 'Dharmakshetre kurukshetre samaveta yuyutsavah\nMamakah pandavash chaiva kim akurvata sanjaya',
      translation: 'O Sanjaya, gathered on the sacred field of Kurukshetra, eager for battle, what did my sons and the sons of Pandu do?'
    },
    {
      chapter: 1,
      verse: 47,
      chapterName: 'Arjuna Viṣāda Yoga',
      chapterEnglish: 'Arjuna’s Dilemma',
      speaker: 'Sañjaya',
      theme: 'Surrender of Pride',
      sanskrit: 'एवमुक्त्वार्जुनः सङ्ख्ये रथोपस्थ उपाविशत् ।\nविसृज्य सशरं चापं शोकसंविग्नमानसः ॥',
      transliteration: 'evam uktvārjunaḥ saṅkhye rathopastha upāviśat\nvisṛjya sa-śaraṁ cāpaṁ śoka-saṁvigna-mānasaḥ',
      simpleTransliteration: 'Evam uktvarjunah sankhye rathopastha upavishat\nVisrijya sa-sharam chapam shoka-samvigna-manasah',
      translation: 'Having spoken thus on the battlefield, Arjuna cast aside his bow and arrows and sat down upon the chariot seat, his mind overwhelmed with sorrow.'
    },
    {
      chapter: 2,
      verse: 14,
      chapterName: 'Sāṅkhya Yoga',
      chapterEnglish: 'Path of Wisdom',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Endurance',
      sanskrit: 'मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः ।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥',
      transliteration: 'mātrā-sparśās tu kaunteya śītoṣṇa-sukha-duḥkha-dāḥ\nāgamāpāyino ’nityās tāṁs titikṣasva bhārata',
      simpleTransliteration: 'Matra-sparshas tu kaunteya shitoshna-sukha-duhkha-dah\nAgamapayino nityas tams titikshasva bharata',
      translation: 'The contacts of the senses with their objects give rise to heat and cold, pleasure and pain. They come and go and are impermanent; endure them with steadiness, O Bharata.'
    },
    {
      chapter: 2,
      verse: 20,
      chapterName: 'Sāṅkhya Yoga',
      chapterEnglish: 'Path of Wisdom',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Eternal Self',
      sanskrit: 'न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ॥',
      transliteration: 'na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ\najo nityaḥ śāśvato ’yaṁ purāṇo na hanyate hanyamāne śarīre',
      simpleTransliteration: 'Na jayate mriyate va kadachin nayam bhutva bhavita va na bhuyah\nAjo nityah shashvato yam purano na hanyate hanyamane sharire',
      translation: 'The Self is never born and never dies; nor having once existed does it ever cease to be. Unborn, eternal, changeless, and ancient, it is not slain when the body is slain.'
    },
    {
      chapter: 2,
      verse: 22,
      chapterName: 'Sāṅkhya Yoga',
      chapterEnglish: 'Path of Wisdom',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Immortality',
      sanskrit: 'वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि ।\nतथा शरीराणि विहाय जीर्णान्यन्यानि संयाति नवानि देही ॥',
      transliteration: 'vāsāṁsi jīrṇāni yathā vihāya navāni gṛhṇāti naro ’parāṇi\ntathā śarīrāṇi vihāya jīrṇāny anyāni saṁyāti navāni dehī',
      simpleTransliteration: 'Vasamsi jirnani yatha vihaya navani grihnati naro parani\nTatha sharirani vihaya jirnany anyani samyati navani dehi',
      translation: 'Just as a person casts off worn-out garments and puts on new ones, so the embodied Self casts off worn-out bodies and enters into new ones.'
    },
    {
      chapter: 2,
      verse: 47,
      chapterName: 'Sāṅkhya Yoga',
      chapterEnglish: 'Path of Wisdom',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Selfless Action',
      sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
      transliteration: 'karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi',
      simpleTransliteration: 'Karmanye vadhikaraste ma phaleshu kadachana\nMa karma-phala-hetur bhur ma te sango stv akarmani',
      translation: 'You have a right to action alone, never to its fruits. Let not the fruits of action be your motive, nor let your attachment be to inaction.'
    },
    {
      chapter: 2,
      verse: 48,
      chapterName: 'Sāṅkhya Yoga',
      chapterEnglish: 'Path of Wisdom',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Equanimity',
      sanskrit: 'योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय ।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ॥',
      transliteration: 'yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya\nsiddhy-asiddhyoḥ samo bhūtvā samatvaṁ yoga ucyate',
      simpleTransliteration: 'Yogasthah kuru karmani sangam tyaktva dhananjaya\nSiddhy-asiddhyoh samo bhutva samatvam yoga uchyate',
      translation: 'Established in yoga, perform your actions, letting go of attachment and remaining even-minded in success and failure. This equanimity is called yoga.'
    },
    {
      chapter: 2,
      verse: 70,
      chapterName: 'Sāṅkhya Yoga',
      chapterEnglish: 'Path of Wisdom',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Inner Peace',
      sanskrit: 'आपूर्यमाणमचलप्रतिष्ठं समुद्रमापः प्रविशन्ति यद्वत् ।\nतद्वत्कामा यं प्रविशन्ति सर्वे स शान्तिमाप्नोति न कामकामी ॥',
      transliteration: 'āpūryamāṇam acala-pratiṣṭhaṁ samudram āpaḥ praviśanti yadvat\ntadvat kāmā yaṁ praviśanti sarve sa śāntim āpnoti na kāma-kāmī',
      simpleTransliteration: 'Apuryamanam achala-pratishtham samudram apah pravishanti yadvat\nTadvat kama yam pravishanti sarve sa shantim apnoti na kama-kami',
      translation: 'As waters flow into the ocean, which remains ever full and unmoved, so the person into whom all desires enter without disturbance attains peace—not the one who craves desires.'
    },
    {
      chapter: 3,
      verse: 8,
      chapterName: 'Karma Yoga',
      chapterEnglish: 'Path of Action',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Duty',
      sanskrit: 'नियतं कुरु कर्म त्वं कर्म ज्यायो ह्यकर्मणः ।\nशरीरयात्रापि च ते न प्रसिद्ध्येदकर्मणः ॥',
      transliteration: 'niyataṁ kuru karma tvaṁ karma jyāyo hy akarmaṇaḥ\nśarīra-yātrāpi ca te na prasiddhyed akarmaṇaḥ',
      simpleTransliteration: 'Niyatam kuru karma tvam karma jyayo hy akarmanah\nSharira-yatrapi cha te na prasiddhyed akarmanah',
      translation: 'Perform your allotted duty, for action is superior to inaction. Even the maintenance of your physical body would not be possible through inaction.'
    },
    {
      chapter: 3,
      verse: 19,
      chapterName: 'Karma Yoga',
      chapterEnglish: 'Path of Action',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Detached Work',
      sanskrit: 'तस्मादसक्तः सततं कार्यं कर्म समाचर ।\nअसक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ॥',
      transliteration: 'tasmād asaktaḥ satataṁ kāryaṁ karma samācara\nasakto hy ācaran karma param āpnoti pūruṣaḥ',
      simpleTransliteration: 'Tasmad asaktah satatam karyam karma samachara\nAsakto hy acharan karma param apnoti purushah',
      translation: 'Therefore, without attachment, constantly perform the work that needs to be done; for by acting without attachment, one attains the Supreme.'
    },
    {
      chapter: 3,
      verse: 21,
      chapterName: 'Karma Yoga',
      chapterEnglish: 'Path of Action',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Leadership',
      sanskrit: 'यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः ।\nस यत्प्रमाणं कुरुते लोकस्तदनुवर्तते ॥',
      transliteration: 'yad yad ācarati śreṣṭhas tat tad evetaro janaḥ\nsa yat pramāṇaṁ kurute lokas tad anuvartate',
      simpleTransliteration: 'Yad yad acharati shreshthas tat tad evetaro janah\nSa yat pramanam kurute lokas tad anuvartate',
      translation: 'Whatever actions a noble person performs, others follow. Whatever standard they set by example, the world walks in that path.'
    },
    {
      chapter: 3,
      verse: 35,
      chapterName: 'Karma Yoga',
      chapterEnglish: 'Path of Action',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Authentic Path',
      sanskrit: 'श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् ।\nस्वधर्मे निधनं श्रेयः परधर्मो भयावहः ॥',
      transliteration: 'śreyān sva-dharmo viguṇaḥ para-dharmāt sv-anuṣṭhitāt\nsva-dharme nidhanaṁ śreyaḥ para-dharmo bhayāvahaḥ',
      simpleTransliteration: 'Shreyan sva-dharmo vigunah para-dharmat sv-anushthitat\nSva-dharme nidhanam shreyah para-dharmo bhayavahah',
      translation: 'Better is one’s own duty, though imperfectly performed, than the duty of another well performed. Even death in one’s own dharma is better; another’s path is fraught with peril.'
    },
    {
      chapter: 4,
      verse: 7,
      chapterName: 'Jñāna Karma Sannyāsa Yoga',
      chapterEnglish: 'Path of Knowledge',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Renewal of Dharma',
      sanskrit: 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥',
      transliteration: 'yadā yadā hi dharmasya glānir bhavati bhārata\nabhyutthānam adharmasya tadātmānaṁ sṛjāmy aham',
      simpleTransliteration: 'Yada yada hi dharmasya glanir bhavati bharata\nAbhyutthanam adharmasya tadatmanam srijamy aham',
      translation: 'Whenever there is a decline in righteousness and a rise of unrighteousness, O Bharata, at that time I manifest Myself.'
    },
    {
      chapter: 4,
      verse: 8,
      chapterName: 'Jñāna Karma Sannyāsa Yoga',
      chapterEnglish: 'Path of Knowledge',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Protection',
      sanskrit: 'परित्राणाय साधूनां विनाशाय च दुष्कृताम् ।\nधर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥',
      transliteration: 'paritrāṇāya sādhūnāṁ vināśāya ca duṣkṛtām\ndharma-saṁsthāpanārthāya sambhavāmi yuge yuge',
      simpleTransliteration: 'Paritranaya sadhunam vinashaya cha dushkritam\nDharma-samsthapanarthaya sambhavami yuge yuge',
      translation: 'To protect the virtuous, to vanquish evil, and to re-establish righteousness firmly, I appear from age to age.'
    },
    {
      chapter: 4,
      verse: 38,
      chapterName: 'Jñāna Karma Sannyāsa Yoga',
      chapterEnglish: 'Path of Knowledge',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Wisdom',
      sanskrit: 'न हि ज्ञानेन सदृशं पवित्रमिह विद्यते ।\nतत्स्वयं योगसंसिद्धः कालेनात्मनि विन्दति ॥',
      transliteration: 'na hi jñānena sadṛśaṁ pavitram iha vidyate\ntat svayaṁ yoga-saṁsiddhaḥ kālenātmani vindati',
      simpleTransliteration: 'Na hi jnanena sadrisham pavitram iha vidyate\nTat svayam yoga-samsiddhah kalenatmani vindati',
      translation: 'In this world, there is nothing as purifying as true knowledge. One who becomes perfected in yoga discovers it within oneself in due course of time.'
    },
    {
      chapter: 4,
      verse: 39,
      chapterName: 'Jñāna Karma Sannyāsa Yoga',
      chapterEnglish: 'Path of Knowledge',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Faith & Peace',
      sanskrit: 'श्रद्धावाँल्लभते ज्ञानं तत्परः संयतेन्द्रियः ।\nज्ञानं लब्ध्वा परां शान्तिमचिरेणाधिगच्छति ॥',
      transliteration: 'śraddhāvān labhate jñānaṁ tat-paraḥ saṁyatendriyaḥ\njñānaṁ labdhvā parāṁ śāntim acireṇādhigacchati',
      simpleTransliteration: 'Shraddhavan labhate jnanam tat-parah samyatendriyah\nJnanam labdhva param shantim achirenadhigachhati',
      translation: 'One who has faith, is devoted, and masters the senses attains wisdom. Having attained wisdom, one swiftly reaches supreme peace.'
    },
    {
      chapter: 5,
      verse: 10,
      chapterName: 'Karma Sannyāsa Yoga',
      chapterEnglish: 'Renunciation of Action',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Lotus Detachment',
      sanskrit: 'ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः ।\nलिप्यते न स पापेन पद्मपत्रमिवाम्भसा ॥',
      transliteration: 'brahmaṇy ādhāya karmāṇi saṅgaṁ tyaktvā karoti yaḥ\nlipyate na sa pāpena padma-patram ivāmbhasā',
      simpleTransliteration: 'Brahmany adhaya karmani sangam tyaktva karoti yah\nLipyate na sa papena padma-patram ivambhasa',
      translation: 'One who acts offering all deeds to the Supreme and relinquishing attachment is untouched by sin, just as a lotus leaf remains untouched by water.'
    },
    {
      chapter: 5,
      verse: 18,
      chapterName: 'Karma Sannyāsa Yoga',
      chapterEnglish: 'Renunciation of Action',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Equal Vision',
      sanskrit: 'विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि ।\nशुनि चैव श्वपाके च पण्डिताः समदर्शिनः ॥',
      transliteration: 'vidyā-vinaya-sampanne brāhmaṇe gavi hastini\nśuni caiva śva-pāke ca paṇḍitāḥ sama-darśinaḥ',
      simpleTransliteration: 'Vidya-vinaya-sampanne brahmane gavi hastini\nShuni chaiva shva-pake cha panditah sama-darshinah',
      translation: 'The truly wise see with equal vision a learned and humble sage, a cow, an elephant, a dog, and an outcaste alike.'
    },
    {
      chapter: 6,
      verse: 5,
      chapterName: 'Dhyāna Yoga',
      chapterEnglish: 'Path of Meditation',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Self-Mastery',
      sanskrit: 'उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥',
      transliteration: 'uddhared ātmanātmānaṁ nātmānam avasādayet\nātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ',
      simpleTransliteration: 'Uddhared atmanatmanam natmanam avasadayet\nAtmaiva hy atmano bandhur atmaiva ripur atmanah',
      translation: 'Let a person uplift the self by the self, and never let oneself sink into despair; for the mind alone is one’s friend, and the mind alone is one’s enemy.'
    },
    {
      chapter: 6,
      verse: 17,
      chapterName: 'Dhyāna Yoga',
      chapterEnglish: 'Path of Meditation',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Balance',
      sanskrit: 'युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु ।\nयुक्तस्वप्नावबोधस्य योगो भवति दुःखहा ॥',
      transliteration: 'yuktāhāra-vihārasya yukta-ceṣṭasya karmasu\nyukta-svapnāvabodhasya yogo bhavati duḥkha-hā',
      simpleTransliteration: 'Yuktahara-viharasya yukta-cheshtasya karmasu\nYukta-svapnavabodhasya yogo bhavati duhkha-ha',
      translation: 'For one who is temperate in eating and recreation, balanced in action, and regulated in sleep and waking, yoga destroys all sorrow.'
    },
    {
      chapter: 6,
      verse: 26,
      chapterName: 'Dhyāna Yoga',
      chapterEnglish: 'Path of Meditation',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Stillness of Mind',
      sanskrit: 'यतो यतो निश्चरति मनश्चञ्चलमस्थिरम् ।\nततस्ततो नियम्यैतदात्मन्येव वशं नयेत् ॥',
      transliteration: 'yato yato niścarati manaś cañcalam asthiram\ntatas tato niyamyaitad ātmany eva vaśaṁ nayet',
      simpleTransliteration: 'Yato yato nishcharati manash chanchalam asthiram\nTatas tato niyamyaitad atmany eva vasham nayet',
      translation: 'From wherever the restless and unsteady mind wanders away, gently restrain it and bring it back under the calm governance of the Self.'
    },
    {
      chapter: 7,
      verse: 7,
      chapterName: 'Jñāna Vijñāna Yoga',
      chapterEnglish: 'Knowledge & Realization',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Unity',
      sanskrit: 'मत्तः परतरं नान्यत्किञ्चिदस्ति धनञ्जय ।\nमयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव ॥',
      transliteration: 'mattaḥ parataraṁ nānyat kiñcid asti dhanañjaya\nmayi sarvam idaṁ protaṁ sūtre maṇi-gaṇā iva',
      simpleTransliteration: 'Mattah parataram nanyat kinchid asti dhananjaya\nMayi sarvam idam protam sutre mani-gana iva',
      translation: 'There is nothing higher than Me, O Dhananjaya. All that exists is strung upon Me like pearls upon a thread.'
    },
    {
      chapter: 7,
      verse: 19,
      chapterName: 'Jñāna Vijñāna Yoga',
      chapterEnglish: 'Knowledge & Realization',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Realization',
      sanskrit: 'बहूनां जन्मनामन्ते ज्ञानवान्मां प्रपद्यते ।\nवासुदेवः सर्वमिति स महात्मा सुदुर्लभः ॥',
      transliteration: 'bahūnāṁ janmanām ante jñānavān māṁ prapadyate\nvāsudevaḥ sarvam iti sa mahātmā su-durlabhaḥ',
      simpleTransliteration: 'Bahunam janmanam ante jnanavan mam prapadyate\nVasudevah sarvam iti sa mahatma su-durlabhah',
      translation: 'After many lifetimes, the person of wisdom takes refuge in Me, realizing that the Divine is all that is. Such a great soul is rare indeed.'
    },
    {
      chapter: 8,
      verse: 7,
      chapterName: 'Akṣara Brahma Yoga',
      chapterEnglish: 'Imperishable Brahman',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Mindful Courage',
      sanskrit: 'तस्मात्सर्वेषु कालेषु मामनुस्मर युध्य च ।\nमय्यर्पितमनोबुद्धिर्मामेवैष्यस्यसंशयः ॥',
      transliteration: 'tasmāt sarveṣu kāleṣu mām anusmara yudhya ca\nmayy arpita-mano-buddhir mām evaiṣyasy asaṁśayaḥ',
      simpleTransliteration: 'Tasmat sarveshu kaleshu mam anusmara yudhya cha\nMayy arpita-mano-buddhir mam evaishyasy asamshayah',
      translation: 'Therefore, at all times remember Me and carry out your struggle with courage. With mind and intellect offered to Me, you shall surely come to Me.'
    },
    {
      chapter: 9,
      verse: 22,
      chapterName: 'Rāja Vidyā Rāja Guhya Yoga',
      chapterEnglish: 'Royal Knowledge',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Grace',
      sanskrit: 'अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥',
      transliteration: 'ananyāś cintayanto māṁ ye janāḥ paryupāsate\nteṣāṁ nityābhiyuktānāṁ yoga-kṣemaṁ vahāmy aham',
      simpleTransliteration: 'Ananyash chintayanto mam ye janah paryupasate\nTesham nityabhiyuktanam yoga-kshemam vahamy aham',
      translation: 'To those who meditate on Me with unwavering devotion and worship Me alone, ever steadfast, I personally carry what they lack and preserve what they have.'
    },
    {
      chapter: 9,
      verse: 26,
      chapterName: 'Rāja Vidyā Rāja Guhya Yoga',
      chapterEnglish: 'Royal Knowledge',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Simple Devotion',
      sanskrit: 'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥',
      transliteration: 'patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati\ntad ahaṁ bhakty-upahṛtam aśnāmi prayatātmanaḥ',
      simpleTransliteration: 'Patram pushpam phalam toyam yo me bhaktya prayachhati\nTad aham bhakty-upahritam ashnami prayatatmanah',
      translation: 'Whoever offers Me with devotion a leaf, a flower, a fruit, or water—that offering of love from a pure heart I gladly accept.'
    },
    {
      chapter: 10,
      verse: 8,
      chapterName: 'Vibhūti Yoga',
      chapterEnglish: 'Divine Glories',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Source of All',
      sanskrit: 'अहं सर्वस्य प्रभवो मत्तः सर्वं प्रवर्तते ।\nइति मत्वा भजन्ते मां बुधा भावसमन्विताः ॥',
      transliteration: 'ahaṁ sarvasya prabhavo mattaḥ sarvaṁ pravartate\niti matvā bhajante māṁ budhā bhāva-samanvitāḥ',
      simpleTransliteration: 'Aham sarvasya prabhavo mattah sarvam pravartate\nIti matva bhajante mam budha bhava-samanvitah',
      translation: 'I am the source of all; from Me everything emanates. Knowing this, the wise worship Me with hearts filled with loving devotion.'
    },
    {
      chapter: 10,
      verse: 20,
      chapterName: 'Vibhūti Yoga',
      chapterEnglish: 'Divine Glories',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Indwelling Presence',
      sanskrit: 'अहमात्मा गुडाकेश सर्वभूताशयस्थितः ।\nअहमादिश्च मध्यं च भूतानामन्त एव च ॥',
      transliteration: 'aham ātmā guḍākeśa sarva-bhūtāśaya-sthitaḥ\naham ādiś ca madhyaṁ ca bhūtānām anta eva ca',
      simpleTransliteration: 'Aham atma gudakesha sarva-bhutashaya-sthitah\nAham adish cha madhyam cha bhutanam anta eva cha',
      translation: 'I am the Self, O Gudakesha, seated in the hearts of all beings. I am the beginning, the middle, and the very end of all creatures.'
    },
    {
      chapter: 11,
      verse: 33,
      chapterName: 'Viśvarūpa Darśana Yoga',
      chapterEnglish: 'The Cosmic Vision',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Instrument of Good',
      sanskrit: 'तस्मात्त्वमुत्तिष्ठ यशो लभस्व जित्वा शत्रून्भुङ्क्ष्व राज्यं समृद्धम् ।\nमयैवैते निहताः पूर्वमेव निमित्तमात्रं भव सव्यसाचिन् ॥',
      transliteration: 'tasmāt tvam uttiṣṭha yaśo labhasva jitvā śatrūn bhuṅkṣva rājyaṁ samṛddham\nmayaivaite nihatāḥ pūrvam eva nimitta-mātraṁ bhava savya-sācin',
      simpleTransliteration: 'Tasmat tvam uttishtha yasho labhasva jitva shatrun bhunkshva rajyam samriddham\nMayaivaite nihatah purvam eva nimitta-matram bhava savya-sachin',
      translation: 'Therefore arise, attain glory, conquer your adversaries, and enjoy a prosperous kingdom. Be simply a serene instrument of the greater design, O Arjuna.'
    },
    {
      chapter: 12,
      verse: 13,
      chapterName: 'Bhakti Yoga',
      chapterEnglish: 'Path of Devotion',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Compassion',
      sanskrit: 'अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च ।\nनिर्ममो निरहङ्कारः समदुःखसुखः क्षमी ॥',
      transliteration: 'adveṣṭā sarva-bhūtānāṁ maitraḥ karuṇa eva ca\nnirmamo nirahaṅkāraḥ sama-duḥkha-sukhaḥ kṣamī',
      simpleTransliteration: 'Adveshta sarva-bhutanam maitrah karuna eva cha\nNirmamo nirahankarah sama-duhkha-sukhah kshami',
      translation: 'One who bears ill will toward no being, who is friendly and compassionate, free from possessiveness and ego, even-minded in pain and pleasure, and forgiving—such a devotee is dear to Me.'
    },
    {
      chapter: 12,
      verse: 15,
      chapterName: 'Bhakti Yoga',
      chapterEnglish: 'Path of Devotion',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Tranquility',
      sanskrit: 'यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः ।\nहर्षामर्षभयोद्वेगैर्मुक्तो यः स च मे प्रियः ॥',
      transliteration: 'yasmān nodvijate loko lokān nodvijate ca yaḥ\nharṣāmarṣa-bhayodvegair mukto yaḥ sa ca me priyaḥ',
      simpleTransliteration: 'Yasman nodvijate loko lokan nodvijate cha yah\nHarshamarsha-bhayodvegair mukto yah sa cha me priyah',
      translation: 'One by whom the world is not agitated and who is not agitated by the world, freed from elation, envy, fear, and anxiety—that person is dear to Me.'
    },
    {
      chapter: 13,
      verse: 27,
      chapterName: 'Kṣetra Kṣetrajña Vibhāga Yoga',
      chapterEnglish: 'The Field & Its Knower',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'True Sight',
      sanskrit: 'समं सर्वेषु भूतेषु तिष्ठन्तं परमेश्वरम् ।\nविनश्यत्स्वविनश्यन्तं यः पश्यति स पश्यति ॥',
      transliteration: 'samaṁ sarveṣu bhūteṣu tiṣṭhantaṁ parameśvaram\nvinaśyatsv avinaśyantaṁ yaḥ paśyati sa paśyati',
      simpleTransliteration: 'Samam sarveshu bhuteshu tishthantam parameshvaram\nVinashyatsv avinashyantam yah pashyati sa pashyati',
      translation: 'One who sees the Supreme Lord dwelling equally within all beings, the imperishable within the perishable—that person truly sees.'
    },
    {
      chapter: 14,
      verse: 26,
      chapterName: 'Guṇatraya Vibhāga Yoga',
      chapterEnglish: 'The Three Qualities',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Transcendence',
      sanskrit: 'मां च योऽव्यभिचारेण भक्तियोगेन सेवते ।\nस गुणान्समतीत्यैतान्ब्रह्मभूयाय कल्पते ॥',
      transliteration: 'māṁ ca yo ’vyabhicāreṇa bhakti-yogena sevate\nsa guṇān samatītyaitān brahma-bhūyāya kalpate',
      simpleTransliteration: 'Mam cha yo vyabhicharena bhakti-yogena sevate\nSa gunan samatityaitan brahma-bhuyaya kalpate',
      translation: 'Whoever serves Me with unwavering yoga of devotion transcends the three modes of nature and becomes fit for oneness with Brahman.'
    },
    {
      chapter: 15,
      verse: 15,
      chapterName: 'Puruṣottama Yoga',
      chapterEnglish: 'The Supreme Self',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Inner Light',
      sanskrit: 'सर्वस्य चाहं हृदि सन्निविष्टो मत्तः स्मृतिर्ज्ञानमपोहनं च ।\nवेदैश्च सर्वैरहमेव वेद्यो वेदान्तकृद्वेदविदेव चाहम् ॥',
      transliteration: 'sarvasya cāhaṁ hṛdi sanniviṣṭo mattaḥ smṛtir jñānam apohanaṁ ca\nvedaiś ca sarvair aham eva vedyo vedānta-kṛd veda-vid eva cāham',
      simpleTransliteration: 'Sarvasya chaham hridi sannivishto mattah smritir jnanam apohanam cha\nVedaish cha sarvair aham eva vedyo vedanta-krid veda-vid eva chaham',
      translation: 'I am seated in the heart of everyone; from Me come memory, knowledge, and their removal. Through all the Vedas I alone am to be known; I am the author of Vedanta and the knower of the Vedas.'
    },
    {
      chapter: 16,
      verse: 1,
      chapterName: 'Daivāsura Sampad Vibhāga Yoga',
      chapterEnglish: 'Divine Virtues',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Fearlessness',
      sanskrit: 'अभयं सत्त्वसंशुद्धिर्ज्ञानयोगव्यवस्थितिः ।\nदानं दमश्च यज्ञश्च स्वाध्यायस्तप आर्जवम् ॥',
      transliteration: 'abhayaṁ sattva-saṁśuddhir jñāna-yoga-vyavasthitiḥ\ndānaṁ damaś ca yajñaś ca svādhyāyas tapa ārjavam',
      simpleTransliteration: 'Abhayam sattva-samshuddhir jnana-yoga-vyavasthitih\nDanam damash cha yajnash cha svadhyayas tapa arjavam',
      translation: 'Fearlessness, purity of heart, steadfastness in knowledge and yoga, charity, self-restraint, sacrifice, study of scripture, austerity, and uprightness—these are the divine virtues.'
    },
    {
      chapter: 17,
      verse: 3,
      chapterName: 'Śraddhātraya Vibhāga Yoga',
      chapterEnglish: 'Threefold Faith',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Nature of Faith',
      sanskrit: 'सत्त्वानुरूपा सर्वस्य श्रद्धा भवति भारत ।\nश्रद्धामयोऽयं पुरुषो यो यच्छ्रद्धः स एव सः ॥',
      transliteration: 'sattvānurūpā sarvasya śraddhā bhavati bhārata\nśraddhā-mayo ’yaṁ puruṣo yo yac-chraddhaḥ sa eva saḥ',
      simpleTransliteration: 'Sattvanurupa sarvasya shraddha bhavati bharata\nShraddha-mayo yam purusho yo yach-chraddhah sa eva sah',
      translation: 'The faith of every person accords with their innate nature, O Bharata. A human being is made of faith; whatever one’s faith is, that indeed one is.'
    },
    {
      chapter: 18,
      verse: 65,
      chapterName: 'Mokṣa Sannyāsa Yoga',
      chapterEnglish: 'Freedom & Surrender',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Devotion',
      sanskrit: 'मन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु ।\nमामेवैष्यसि सत्यं ते प्रतिजाने प्रियोऽसि मे ॥',
      transliteration: 'man-manā bhava mad-bhakto mad-yājī māṁ namaskuru\nmām evaiṣyasi satyaṁ te pratijāne priyo ’si me',
      simpleTransliteration: 'Man-mana bhava mad-bhakto mad-yaji mam namaskuru\nMam evaishyasi satyam te pratijane priyo si me',
      translation: 'Fix your mind on Me, be devoted to Me, offer to Me, and bow to Me. You shall surely come to Me; this I truly promise you, for you are dear to Me.'
    },
    {
      chapter: 18,
      verse: 66,
      chapterName: 'Mokṣa Sannyāsa Yoga',
      chapterEnglish: 'Freedom & Surrender',
      speaker: 'Śrī Kṛṣṇa',
      theme: 'Fearless Surrender',
      sanskrit: 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥',
      transliteration: 'sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja\nahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ',
      simpleTransliteration: 'Sarva-dharman parityajya mam ekam sharanam vraja\nAham tvam sarva-papebhyo mokshayishyami ma shuchah',
      translation: 'Setting aside all anxieties of competing duties, take refuge in Me alone. I shall free you from all sorrow and transgression; do not grieve.'
    },
    {
      chapter: 18,
      verse: 78,
      chapterName: 'Mokṣa Sannyāsa Yoga',
      chapterEnglish: 'Freedom & Surrender',
      speaker: 'Sañjaya',
      theme: 'Harmony & Victory',
      sanskrit: 'यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः ।\nतत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥',
      transliteration: 'yatra yogeśvaraḥ kṛṣṇo yatra pārtho dhanur-dharaḥ\ntatra śrīr vijayo bhūtir dhruvā nītir matir mama',
      simpleTransliteration: 'Yatra yogeshvarah krishno yatra partho dhanur-dharah\nTatra shrir vijayo bhutir dhruva nitir matir mama',
      translation: 'Wherever there is Krishna, the Lord of Yoga, and wherever there is Arjuna, the dedicated archer, there will surely be prosperity, victory, abundance, and steadfast righteousness.'
    }
  ];

  const HOUR_MS = 3600000;

  function getHourBucket(nowMs) {
    return Math.floor((nowMs || Date.now()) / HOUR_MS);
  }

  function getHourlyIndex(nowMs) {
    const bucket = getHourBucket(nowMs);
    return ((bucket % VERSES.length) + VERSES.length) % VERSES.length;
  }

  function getMsUntilNextHour(nowMs) {
    const ts = nowMs || Date.now();
    const rem = HOUR_MS - (ts % HOUR_MS);
    return rem === 0 ? HOUR_MS : rem;
  }

  function getHourProgress(nowMs) {
    const ts = nowMs || Date.now();
    return (ts % HOUR_MS) / HOUR_MS;
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function formatHourLabel(date) {
    const d = date || new Date();
    const h = d.getHours();
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ':00 ' + suffix;
  }

  return {
    VERSES: VERSES,
    HOUR_MS: HOUR_MS,
    getHourBucket: getHourBucket,
    getHourlyIndex: getHourlyIndex,
    getMsUntilNextHour: getMsUntilNextHour,
    getHourProgress: getHourProgress,
    formatCountdown: formatCountdown,
    formatHourLabel: formatHourLabel
  };
}));
