// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: deep-orange; icon-glyph: book-open;

/**
 * Bhagavad Gita — Hourly iPhone Widget (for iOS Scriptable)
 * ---------------------------------------------------------
 * Automatically displays a new Bhagavad Gita verse with Sanskrit
 * Devanagari and English transliteration every hour on the hour.
 *
 * Works 100% offline on iPhone (Small, Medium, Large & Lock Screen).
 *
 * Optional Widget Parameter (long-press widget -> Edit Widget -> Parameter):
 *   "simple"           -> Simple phonetic English transliteration
 *   "iast"             -> Academic IAST transliteration with diacritics (default)
 *   "simple,nomeaning" -> Simple transliteration, hide English meaning
 *   "iast,nomeaning"   -> IAST transliteration, hide English meaning
 */

// === CONFIGURATION ===
const DEFAULT_TRANSLITERATION = "iast"; // "iast" or "simple"
const SHOW_MEANING_DEFAULT = true;      // true or false (Medium & Large)
const SHOW_DEVANAGARI = true;           // true or false

// Parse optional widget parameter from iOS Edit Widget screen
const rawParam = (args.widgetParameter || "").toLowerCase().trim();
const paramParts = rawParam ? rawParam.split(",").map(s => s.trim()) : [];
const useSimple = paramParts.includes("simple")
  ? true
  : paramParts.includes("iast")
    ? false
    : DEFAULT_TRANSLITERATION === "simple";
const showMeaning = paramParts.includes("nomeaning")
  ? false
  : paramParts.includes("meaning")
    ? true
    : SHOW_MEANING_DEFAULT;

// === VERIFIED BHAGAVAD GITA VERSES (39 VERSES ACROSS ALL 18 CHAPTERS) ===
const VERSES = [
  { c: 1, v: 1, t: "Beginning", sa: "धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥", iast: "dharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ\nmāmakāḥ pāṇḍavāś caiva kim akurvata sañjaya", simple: "Dharmakshetre kurukshetre samaveta yuyutsavah\nMamakah pandavash chaiva kim akurvata sanjaya", en: "Gathered on the sacred field of Kurukshetra, eager for battle, what did my sons and the sons of Pandu do, O Sanjaya?" },
  { c: 1, v: 47, t: "Surrender", sa: "एवमुक्त्वार्जुनः सङ्ख्ये रथोपस्थ उपाविशत् ।\nविसृज्य सशरं चापं शोकसंविग्नमानसः ॥", iast: "evam uktvārjunaḥ saṅkhye rathopastha upāviśat\nvisṛjya sa-śaraṁ cāpaṁ śoka-saṁvigna-mānasaḥ", simple: "Evam uktvarjunah sankhye rathopastha upavishat\nVisrijya sa-sharam chapam shoka-samvigna-manasah", en: "Having spoken thus on the battlefield, Arjuna cast aside his bow and arrows and sat down upon the chariot seat, overwhelmed with sorrow." },
  { c: 2, v: 14, t: "Endurance", sa: "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः ।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥", iast: "mātrā-sparśās tu kaunteya śītoṣṇa-sukha-duḥkha-dāḥ\nāgamāpāyino ’nityās tāṁs titikṣasva bhārata", simple: "Matra-sparshas tu kaunteya shitoshna-sukha-duhkha-dah\nAgamapayino nityas tams titikshasva bharata", en: "Sense contacts bring heat and cold, pleasure and pain. They come and go and are impermanent; endure them steadily, O Bharata." },
  { c: 2, v: 20, t: "Eternal Self", sa: "न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ॥", iast: "na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ\najo nityaḥ śāśvato ’yaṁ purāṇo na hanyate hanyamāne śarīre", simple: "Na jayate mriyate va kadachin nayam bhutva bhavita va na bhuyah\nAjo nityah shashvato yam purano na hanyate hanyamane sharire", en: "The Self is never born and never dies. Unborn, eternal, and ancient, it is not slain when the body is slain." },
  { c: 2, v: 22, t: "Immortality", sa: "वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि ।\nतथा शरीराणि विहाय जीर्णान्यन्यानि संयाति नवानि देही ॥", iast: "vāsāṁsi jīrṇāni yathā vihāya navāni gṛhṇāti naro ’parāṇi\ntathā śarīrāṇi vihāya jīrṇāny anyāni saṁyāti navāni dehī", simple: "Vasamsi jirnani yatha vihaya navani grihnati naro parani\nTatha sharirani vihaya jirnany anyani samyati navani dehi", en: "As a person casts off worn-out garments for new ones, the embodied Self leaves worn-out bodies and enters new ones." },
  { c: 2, v: 47, t: "Selfless Action", sa: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥", iast: "karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi", simple: "Karmanye vadhikaraste ma phaleshu kadachana\nMa karma-phala-hetur bhur ma te sango stv akarmani", en: "You have a right to action alone, never to its fruits. Let not the fruits be your motive, nor be attached to inaction." },
  { c: 2, v: 48, t: "Equanimity", sa: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय ।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ॥", iast: "yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya\nsiddhy-asiddhyoḥ samo bhūtvā samatvaṁ yoga ucyate", simple: "Yogasthah kuru karmani sangam tyaktva dhananjaya\nSiddhy-asiddhyoh samo bhutva samatvam yoga uchyate", en: "Steadfast in yoga, perform your duties without attachment, remaining even-minded in success and failure. Equanimity is yoga." },
  { c: 2, v: 70, t: "Inner Peace", sa: "आपूर्यमाणमचलप्रतिष्ठं समुद्रमापः प्रविशन्ति यद्वत् ।\nतद्वत्कामा यं प्रविशन्ति सर्वे स शान्तिमाप्नोति न कामकामी ॥", iast: "āpūryamāṇam acala-pratiṣṭhaṁ samudram āpaḥ praviśanti yadvat\ntadvat kāmā yaṁ praviśanti sarve sa śāntim āpnoti na kāma-kāmī", simple: "Apuryamanam achala-pratishtham samudram apah pravishanti yadvat\nTadvat kama yam pravishanti sarve sa shantim apnoti na kama-kami", en: "As rivers enter the ever-full, unmoved ocean, the one into whom all desires enter without disturbance attains peace." },
  { c: 3, v: 8, t: "Duty", sa: "नियतं कुरु कर्म त्वं कर्म ज्यायो ह्यकर्मणः ।\nशरीरयात्रापि च ते न प्रसिद्ध्येदकर्मणः ॥", iast: "niyataṁ kuru karma tvaṁ karma jyāyo hy akarmaṇaḥ\nśarīra-yātrāpi ca te na prasiddhyed akarmaṇaḥ", simple: "Niyatam kuru karma tvam karma jyayo hy akarmanah\nSharira-yatrapi cha te na prasiddhyed akarmanah", en: "Perform your allotted duty, for action is superior to inaction. Even the upkeep of the body is impossible through inaction." },
  { c: 3, v: 19, t: "Detached Work", sa: "तस्मादसक्तः सततं कार्यं कर्म समाचर ।\nअसक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ॥", iast: "tasmād asaktaḥ satataṁ kāryaṁ karma samācara\nasakto hy ācaran karma param āpnoti pūruṣaḥ", simple: "Tasmad asaktah satatam karyam karma samachara\nAsakto hy acharan karma param apnoti purushah", en: "Therefore, constantly perform what needs to be done without attachment; by acting without attachment, one attains the Supreme." },
  { c: 3, v: 21, t: "Leadership", sa: "यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः ।\nस यत्प्रमाणं कुरुते लोकस्तदनुवर्तते ॥", iast: "yad yad ācarati śreṣṭhas tat tad evetaro janaḥ\nsa yat pramāṇaṁ kurute lokas tad anuvartate", simple: "Yad yad acharati shreshthas tat tad evetaro janah\nSa yat pramanam kurute lokas tad anuvartate", en: "Whatever a noble person does, others follow. Whatever standard they set by example, the world walks in that path." },
  { c: 3, v: 35, t: "Authentic Path", sa: "श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् ।\nस्वधर्मे निधनं श्रेयः परधर्मो भयावहः ॥", iast: "śreyān sva-dharmo viguṇaḥ para-dharmāt sv-anuṣṭhitāt\nsva-dharme nidhanaṁ śreyaḥ para-dharmo bhayāvahaḥ", simple: "Shreyan sva-dharmo vigunah para-dharmat sv-anushthitat\nSva-dharme nidhanam shreyah para-dharmo bhayavahah", en: "Better is one’s own duty, though imperfectly done, than another’s duty well performed. Walking another’s path brings peril." },
  { c: 4, v: 7, t: "Dharma", sa: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥", iast: "yadā yadā hi dharmasya glānir bhavati bhārata\nabhyutthānam adharmasya tadātmānaṁ sṛjāmy aham", simple: "Yada yada hi dharmasya glanir bhavati bharata\nAbhyutthanam adharmasya tadatmanam srijamy aham", en: "Whenever righteousness declines and unrighteousness rises, O Bharata, at that time I manifest Myself." },
  { c: 4, v: 8, t: "Protection", sa: "परित्राणाय साधूनां विनाशाय च दुष्कृताम् ।\nधर्मसंस्थापनार्थाय सम्भवामि युगे युगे ॥", iast: "paritrāṇāya sādhūnāṁ vināśāya ca duṣkṛtām\ndharma-saṁsthāpanārthāya sambhavāmi yuge yuge", simple: "Paritranaya sadhunam vinashaya cha dushkritam\nDharma-samsthapanarthaya sambhavami yuge yuge", en: "To protect the virtuous, vanquish evil, and firmly re-establish righteousness, I appear from age to age." },
  { c: 4, v: 38, t: "Wisdom", sa: "न हि ज्ञानेन सदृशं पवित्रमिह विद्यते ।\nतत्स्वयं योगसंसिद्धः कालेनात्मनि विन्दति ॥", iast: "na hi jñānena sadṛśaṁ pavitram iha vidyate\ntat svayaṁ yoga-saṁsiddhaḥ kālenātmani vindati", simple: "Na hi jnanena sadrisham pavitram iha vidyate\nTat svayam yoga-samsiddhah kalenatmani vindati", en: "Nothing in this world is as purifying as true knowledge. One perfected in yoga discovers it within oneself in time." },
  { c: 4, v: 39, t: "Faith & Peace", sa: "श्रद्धावाँल्लभते ज्ञानं तत्परः संयतेन्द्रियः ।\nज्ञानं लब्ध्वा परां शान्तिमचिरेणाधिगच्छति ॥", iast: "śraddhāvān labhate jñānaṁ tat-paraḥ saṁyatendriyaḥ\njñānaṁ labdhvā parāṁ śāntim acireṇādhigacchati", simple: "Shraddhavan labhate jnanam tat-parah samyatendriyah\nJnanam labdhva param shantim achirenadhigachhati", en: "One who has faith, devotion, and self-restraint attains wisdom—and having attained wisdom, swiftly reaches supreme peace." },
  { c: 5, v: 10, t: "Detachment", sa: "ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः ।\nलिप्यते न स पापेन पद्मपत्रमिवाम्भसा ॥", iast: "brahmaṇy ādhāya karmāṇi saṅgaṁ tyaktvā karoti yaḥ\nlipyate na sa pāpena padma-patram ivāmbhasā", simple: "Brahmany adhaya karmani sangam tyaktva karoti yah\nLipyate na sa papena padma-patram ivambhasa", en: "Acting without attachment, offering deeds to the Supreme, one remains untouched by sin—like a lotus leaf by water." },
  { c: 5, v: 18, t: "Equal Vision", sa: "विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि ।\nशुनि चैव श्वपाके च पण्डिताः समदर्शिनः ॥", iast: "vidyā-vinaya-sampanne brāhmaṇe gavi hastini\nśuni caiva śva-pāke ca paṇḍitāḥ sama-darśinaḥ", simple: "Vidya-vinaya-sampanne brahmane gavi hastini\nShuni chaiva shva-pake cha panditah sama-darshinah", en: "The truly wise look with equal vision upon a learned and humble sage, a cow, an elephant, a dog, and an outcaste alike." },
  { c: 6, v: 5, t: "Self-Mastery", sa: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥", iast: "uddhared ātmanātmānaṁ nātmānam avasādayet\nātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ", simple: "Uddhared atmanatmanam natmanam avasadayet\nAtmaiva hy atmano bandhur atmaiva ripur atmanah", en: "Uplift the self by the self; never sink into despair. The mind alone is one’s friend, and the mind alone is one’s enemy." },
  { c: 6, v: 17, t: "Balance", sa: "युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु ।\nयुक्तस्वप्नावबोधस्य योगो भवति दुःखहा ॥", iast: "yuktāhāra-vihārasya yukta-ceṣṭasya karmasu\nyukta-svapnāvabodhasya yogo bhavati duḥkha-hā", simple: "Yuktahara-viharasya yukta-cheshtasya karmasu\nYukta-svapnavabodhasya yogo bhavati duhkha-ha", en: "For one temperate in food, recreation, work, sleep, and waking, yoga becomes the destroyer of all sorrow." },
  { c: 6, v: 26, t: "Stillness", sa: "यतो यतो निश्चरति मनश्चञ्चलमस्थिरम् ।\nततस्ततो नियम्यैतदात्मन्येव वशं नयेत् ॥", iast: "yato yato niścarati manaś cañcalam asthiram\ntatas tato niyamyaitad ātmany eva vaśaṁ nayet", simple: "Yato yato nishcharati manash chanchalam asthiram\nTatas tato niyamyaitad atmany eva vasham nayet", en: "Wherever the restless, unsteady mind wanders, gently rein it in and bring it back under the calm governance of the Self." },
  { c: 7, v: 7, t: "Unity", sa: "मत्तः परतरं नान्यत्किञ्चिदस्ति धनञ्जय ।\nमयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव ॥", iast: "mattaḥ parataraṁ nānyat kiñcid asti dhanañjaya\nmayi sarvam idaṁ protaṁ sūtre maṇi-gaṇā iva", simple: "Mattah parataram nanyat kinchid asti dhananjaya\nMayi sarvam idam protam sutre mani-gana iva", en: "There is nothing higher than Me, O Dhananjaya. All that exists is strung upon Me like pearls upon a thread." },
  { c: 7, v: 19, t: "Realization", sa: "बहूनां जन्मनामन्ते ज्ञानवान्मां प्रपद्यते ।\nवासुदेवः सर्वमिति स महात्मा सुदुर्लभः ॥", iast: "bahūnāṁ janmanām ante jñānavān māṁ prapadyate\nvāsudevaḥ sarvam iti sa mahātmā su-durlabhaḥ", simple: "Bahunam janmanam ante jnanavan mam prapadyate\nVasudevah sarvam iti sa mahatma su-durlabhah", en: "After many lifetimes, the wise take refuge in Me, realizing that the Divine is all. Such a great soul is rare indeed." },
  { c: 8, v: 7, t: "Courage", sa: "तस्मात्सर्वेषु कालेषु मामनुस्मर युध्य च ।\nमय्यर्पितमनोबुद्धिर्मामेवैष्यस्यसंशयः ॥", iast: "tasmāt sarveṣu kāleṣu mām anusmara yudhya ca\nmayy arpita-mano-buddhir mām evaiṣyasy asaṁśayaḥ", simple: "Tasmat sarveshu kaleshu mam anusmara yudhya cha\nMayy arpita-mano-buddhir mam evaishyasy asamshayah", en: "At all times remember Me and face life’s struggle with courage. Offering mind and intellect to Me, you shall surely reach Me." },
  { c: 9, v: 22, t: "Grace", sa: "अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥", iast: "ananyāś cintayanto māṁ ye janāḥ paryupāsate\nteṣāṁ nityābhiyuktānāṁ yoga-kṣemaṁ vahāmy aham", simple: "Ananyash chintayanto mam ye janah paryupasate\nTesham nityabhiyuktanam yoga-kshemam vahamy aham", en: "For those who meditate on Me with unwavering devotion, I personally carry what they lack and preserve what they have." },
  { c: 9, v: 26, t: "Devotion", sa: "पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥", iast: "patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati\ntad ahaṁ bhakty-upahṛtam aśnāmi prayatātmanaḥ", simple: "Patram pushpam phalam toyam yo me bhaktya prayachhati\nTad aham bhakty-upahritam ashnami prayatatmanah", en: "Whoever offers Me with love a leaf, a flower, a fruit, or water—that offering from a pure heart I gladly accept." },
  { c: 10, v: 8, t: "Source", sa: "अहं सर्वस्य प्रभवो मत्तः सर्वं प्रवर्तते ।\nइति मत्वा भजन्ते मां बुधा भावसमन्विताः ॥", iast: "ahaṁ sarvasya prabhavo mattaḥ sarvaṁ pravartate\niti matvā bhajante māṁ budhā bhāva-samanvitāḥ", simple: "Aham sarvasya prabhavo mattah sarvam pravartate\nIti matva bhajante mam budha bhava-samanvitah", en: "I am the source of all; from Me everything emanates. Knowing this, the wise worship Me with loving devotion." },
  { c: 10, v: 20, t: "Presence", sa: "अहमात्मा गुडाकेश सर्वभूताशयस्थितः ।\nअहमादिश्च मध्यं च भूतानामन्त एव च ॥", iast: "aham ātmā guḍākeśa sarva-bhūtāśaya-sthitaḥ\naham ādiś ca madhyaṁ ca bhūtānām anta eva ca", simple: "Aham atma gudakesha sarva-bhutashaya-sthitah\nAham adish cha madhyam cha bhutanam anta eva cha", en: "I am the Self seated in the hearts of all beings—the beginning, the middle, and the very end of all creatures." },
  { c: 11, v: 33, t: "Purpose", sa: "तस्मात्त्वमुत्तिष्ठ यशो लभस्व जित्वा शत्रून्भुङ्क्ष्व राज्यं समृद्धम् ।\nमयैवैते निहताः पूर्वमेव निमित्तमात्रं भव सव्यसाचिन् ॥", iast: "tasmāt tvam uttiṣṭha yaśo labhasva jitvā śatrūn bhuṅkṣva rājyaṁ samṛddham\nmayaivaite nihatāḥ pūrvam eva nimitta-mātraṁ bhava savya-sācin", simple: "Tasmat tvam uttishtha yasho labhasva jitva shatrun bhunkshva rajyam samriddham\nMayaivaite nihatah purvam eva nimitta-matram bhava savya-sachin", en: "Therefore arise, attain glory, and fulfill your duty. Be simply a calm, willing instrument of the greater design, O Arjuna." },
  { c: 12, v: 13, t: "Compassion", sa: "अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च ।\nनिर्ममो निरहङ्कारः समदुःखसुखः क्षमी ॥", iast: "adveṣṭā sarva-bhūtānāṁ maitraḥ karuṇa eva ca\nnirmamo nirahaṅkāraḥ sama-duḥkha-sukhaḥ kṣamī", simple: "Adveshta sarva-bhutanam maitrah karuna eva cha\nNirmamo nirahankarah sama-duhkha-sukhah kshami", en: "Free from ill will, friendly and compassionate, free from ego, even-minded in joy and sorrow, and forgiving—such a soul is dear to Me." },
  { c: 12, v: 15, t: "Tranquility", sa: "यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः ।\nहर्षामर्षभयोद्वेगैर्मुक्तो यः स च मे प्रियः ॥", iast: "yasmān nodvijate loko lokān nodvijate ca yaḥ\nharṣāmarṣa-bhayodvegair mukto yaḥ sa ca me priyaḥ", simple: "Yasman nodvijate loko lokan nodvijate cha yah\nHarshamarsha-bhayodvegair mukto yah sa cha me priyah", en: "One who neither agitates the world nor is agitated by it—free from elation, envy, fear, and anxiety—is dear to Me." },
  { c: 13, v: 27, t: "True Sight", sa: "समं सर्वेषु भूतेषु तिष्ठन्तं परमेश्वरम् ।\nविनश्यत्स्वविनश्यन्तं यः पश्यति स पश्यति ॥", iast: "samaṁ sarveṣu bhūteṣu tiṣṭhantaṁ parameśvaram\nvinaśyatsv avinaśyantaṁ yaḥ paśyati sa paśyati", simple: "Samam sarveshu bhuteshu tishthantam parameshvaram\nVinashyatsv avinashyantam yah pashyati sa pashyati", en: "One who sees the Supreme dwelling equally in all beings, the imperishable within the perishable—truly sees." },
  { c: 14, v: 26, t: "Transcendence", sa: "मां च योऽव्यभिचारेण भक्तियोगेन सेवते ।\nस गुणान्समतीत्यैतान्ब्रह्मभूयाय कल्पते ॥", iast: "māṁ ca yo ’vyabhicāreṇa bhakti-yogena sevate\nsa guṇān samatītyaitān brahma-bhūyāya kalpate", simple: "Mam cha yo vyabhicharena bhakti-yogena sevate\nSa gunan samatityaitan brahma-bhuyaya kalpate", en: "Whoever serves Me with unwavering devotion transcends the three qualities of nature and becomes fit for oneness with Brahman." },
  { c: 15, v: 15, t: "Inner Light", sa: "सर्वस्य चाहं हृदि सन्निविष्टो मत्तः स्मृतिर्ज्ञानमपोहनं च ।\nवेदैश्च सर्वैरहमेव वेद्यो वेदान्तकृद्वेदविदेव चाहम् ॥", iast: "sarvasya cāhaṁ hṛdi sanniviṣṭo mattaḥ smṛtir jñānam apohanaṁ ca\nvedaiś ca sarvair aham eva vedyo vedānta-kṛd veda-vid eva cāham", simple: "Sarvasya chaham hridi sannivishto mattah smritir jnanam apohanam cha\nVedaish cha sarvair aham eva vedyo vedanta-krid veda-vid eva chaham", en: "I am seated in the heart of everyone; from Me come memory, knowledge, and their removal. I am the knower and essence of all wisdom." },
  { c: 16, v: 1, t: "Fearlessness", sa: "अभयं सत्त्वसंशुद्धिर्ज्ञानयोगव्यवस्थितिः ।\nदानं दमश्च यज्ञश्च स्वाध्यायस्तप आर्जवम् ॥", iast: "abhayaṁ sattva-saṁśuddhir jñāna-yoga-vyavasthitiḥ\ndānaṁ damaś ca yajñaś ca svādhyāyas tapa ārjavam", simple: "Abhayam sattva-samshuddhir jnana-yoga-vyavasthitih\nDanam damash cha yajnash cha svadhyayas tapa arjavam", en: "Fearlessness, purity of heart, steadfastness in wisdom, charity, self-restraint, study, austerity, and uprightness are divine virtues." },
  { c: 17, v: 3, t: "Faith", sa: "सत्त्वानुरूपा सर्वस्य श्रद्धा भवति भारत ।\nश्रद्धामयोऽयं पुरुषो यो यच्छ्रद्धः स एव सः ॥", iast: "sattvānurūpā sarvasya śraddhā bhavati bhārata\nśraddhā-mayo ’yaṁ puruṣo yo yac-chraddhaḥ sa eva saḥ", simple: "Sattvanurupa sarvasya shraddha bhavati bharata\nShraddha-mayo yam purusho yo yach-chraddhah sa eva sah", en: "Every person’s faith accords with their innate nature. A human being is made of faith; whatever one’s faith is, that one is." },
  { c: 18, v: 65, t: "Devotion", sa: "मन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु ।\nमामेवैष्यसि सत्यं ते प्रतिजाने प्रियोऽसि मे ॥", iast: "man-manā bhava mad-bhakto mad-yājī māṁ namaskuru\nmām evaiṣyasi satyaṁ te pratijāne priyo ’si me", simple: "Man-mana bhava mad-bhakto mad-yaji mam namaskuru\nMam evaishyasi satyam te pratijane priyo si me", en: "Fix your mind on Me, be devoted to Me, offer to Me, and bow to Me. You shall surely come to Me; you are dear to Me." },
  { c: 18, v: 66, t: "Refuge", sa: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥", iast: "sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja\nahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ", simple: "Sarva-dharman parityajya mam ekam sharanam vraja\nAham tvam sarva-papebhyo mokshayishyami ma shuchah", en: "Setting aside all anxieties, take refuge in Me alone. I shall free you from all sorrow; do not grieve." },
  { c: 18, v: 78, t: "Harmony", sa: "यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः ।\nतत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥", iast: "yatra yogeśvaraḥ kṛṣṇo yatra pārtho dhanur-dharaḥ\ntatra śrīr vijayo bhūtir dhruvā nītir matir mama", simple: "Yatra yogeshvarah krishno yatra partho dhanur-dharah\nTatra shrir vijayo bhutir dhruva nitir matir mama", en: "Wherever there is Krishna, Lord of Yoga, and Arjuna, the dedicated archer, there will surely be prosperity, victory, and righteousness." }
];

// === HOURLY SELECTION & NEXT-HOUR REFRESH ===
const HOUR_MS = 3600000;
const nowMs = Date.now();
const hourBucket = Math.floor(nowMs / HOUR_MS);
const verseIndex = ((hourBucket % VERSES.length) + VERSES.length) % VERSES.length;
const verse = VERSES[verseIndex];
const nextHourDate = new Date((hourBucket + 1) * HOUR_MS);
const translitText = useSimple ? verse.simple : verse.iast;

function formatNextHour(d) {
  const h = d.getHours();
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:00 ${suffix}`;
}

// === ADAPTIVE iOS COLORS (WARM PARCHMENT LIGHT / DEEP INK DARK) ===
const bgTop = Color.dynamic(new Color("#FCF7EE"), new Color("#1A1613"));
const bgBottom = Color.dynamic(new Color("#F4E8D4"), new Color("#120F0D"));
const accentColor = Color.dynamic(new Color("#B85814"), new Color("#E59348"));
const primaryText = Color.dynamic(new Color("#241B14"), new Color("#F5ECE1"));
const secondaryText = Color.dynamic(new Color("#574638"), new Color("#CBBBA8"));
const mutedText = Color.dynamic(new Color("#8A7562"), new Color("#8E7E6E"));

function buildWidget(family) {
  const w = new ListWidget();
  w.refreshAfterDate = nextHourDate;

  // Lock Screen rectangular widget
  if (family === "accessoryRectangular") {
    w.setPadding(2, 2, 2, 2);
    const header = w.addText(`GĪTĀ ${verse.c}.${verse.v} · ${verse.t.toUpperCase()}`);
    header.font = Font.semiboldSystemFont(10);
    header.textOpacity = 0.75;
    header.lineLimit = 1;

    w.addSpacer(2);

    const body = w.addText(translitText.replace(/\n/g, " "));
    body.font = Font.regularSystemFont(11);
    body.lineLimit = 3;
    body.minimumScaleFactor = 0.78;
    return w;
  }

  // Warm paper / obsidian gradient for Home Screen widgets
  const gradient = new LinearGradient();
  gradient.colors = [bgTop, bgBottom];
  gradient.locations = [0, 1];
  w.backgroundGradient = gradient;

  const isSmall = family === "small";
  const isLarge = family === "large";
  w.setPadding(isSmall ? 12 : 16, isSmall ? 13 : 18, isSmall ? 12 : 15, isSmall ? 13 : 18);

  // Header row
  const headerStack = w.addStack();
  headerStack.layoutHorizontally();
  headerStack.centerAlignContent();

  const refLabel = headerStack.addText(`GĪTĀ ${verse.c}.${verse.v}`);
  refLabel.font = Font.boldSystemFont(isSmall ? 10 : 11);
  refLabel.textColor = accentColor;

  if (!isSmall) {
    const dot = headerStack.addText(`  ·  ${verse.t}`);
    dot.font = Font.mediumSystemFont(11);
    dot.textColor = mutedText;
  }

  headerStack.addSpacer();

  const nextLabel = headerStack.addText(isSmall ? `↻ ${formatNextHour(nextHourDate)}` : `Next · ${formatNextHour(nextHourDate)}`);
  nextLabel.font = Font.monospacedDigitSystemFont(isSmall ? 9 : 10);
  nextLabel.textColor = mutedText;

  w.addSpacer(isSmall ? 6 : isLarge ? 14 : 8);

  // Sanskrit Devanagari
  if (SHOW_DEVANAGARI) {
    const saText = w.addText(verse.sa);
    saText.font = Font.mediumSystemFont(isSmall ? 11.5 : isLarge ? 16 : 13.5);
    saText.textColor = primaryText;
    saText.lineLimit = isSmall ? 3 : isLarge ? 4 : 2;
    saText.minimumScaleFactor = 0.72;
    w.addSpacer(isSmall ? 5 : isLarge ? 12 : 6);
  }

  // English Transliteration
  const trText = w.addText(translitText);
  trText.font = Font.italicSystemFont(isSmall ? 10.5 : isLarge ? 14 : 12);
  trText.textColor = secondaryText;
  trText.lineLimit = isSmall ? 4 : isLarge ? 5 : 3;
  trText.minimumScaleFactor = 0.72;

  // English Meaning (Medium & Large)
  if (!isSmall && showMeaning) {
    w.addSpacer(isLarge ? 14 : 7);

    // Subtle divider line on Large
    if (isLarge) {
      const divStack = w.addStack();
      divStack.size = new Size(44, 1.5);
      divStack.backgroundColor = accentColor;
      w.addSpacer(12);
    }

    const enText = w.addText(verse.en);
    enText.font = Font.regularSystemFont(isLarge ? 13.5 : 11);
    enText.textColor = isLarge ? primaryText : mutedText;
    enText.lineLimit = isLarge ? 5 : 2;
    enText.minimumScaleFactor = 0.8;
  }

  w.addSpacer();

  // Footer on Large widget
  if (isLarge) {
    const footer = w.addStack();
    footer.layoutHorizontally();
    footer.centerAlignContent();
    const label = footer.addText(`Chapter ${verse.c}, Verse ${verse.v} · Updates every hour`);
    label.font = Font.regularSystemFont(10);
    label.textColor = mutedText;
    footer.addSpacer();
    const modeTag = footer.addText(useSimple ? "Simple" : "IAST");
    modeTag.font = Font.semiboldSystemFont(10);
    modeTag.textColor = accentColor;
  }

  return w;
}

const family = config.widgetFamily || "medium";
const widget = buildWidget(family);

if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  // Running directly inside Scriptable app: show preview
  await widget.presentMedium();
}
Script.complete();
