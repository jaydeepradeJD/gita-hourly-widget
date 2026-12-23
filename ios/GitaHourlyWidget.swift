import SwiftUI
import WidgetKit

// MARK: - Model

struct GitaVerse: Identifiable, Hashable {
    let chapter: Int
    let verse: Int
    let theme: String
    let sanskrit: String
    let iast: String
    let simple: String
    let meaning: String

    var id: String { "\(chapter).\(verse)" }
    var reference: String { "Gītā \(chapter).\(verse)" }
}

enum GitaLibrary {
    static let verses: [GitaVerse] = [
        GitaVerse(
            chapter: 1, verse: 1, theme: "Beginning",
            sanskrit: "धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥",
            iast: "dharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ\nmāmakāḥ pāṇḍavāś caiva kim akurvata sañjaya",
            simple: "Dharmakshetre kurukshetre samaveta yuyutsavah\nMamakah pandavash chaiva kim akurvata sanjaya",
            meaning: "Gathered on the sacred field of Kurukshetra, eager for battle, what did my sons and the sons of Pandu do, O Sanjaya?"
        ),
        GitaVerse(
            chapter: 2, verse: 14, theme: "Endurance",
            sanskrit: "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः ।\nआगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ॥",
            iast: "mātrā-sparśās tu kaunteya śītoṣṇa-sukha-duḥkha-dāḥ\nāgamāpāyino ’nityās tāṁs titikṣasva bhārata",
            simple: "Matra-sparshas tu kaunteya shitoshna-sukha-duhkha-dah\nAgamapayino nityas tams titikshasva bharata",
            meaning: "Sense contacts bring heat and cold, pleasure and pain. They come and go and are impermanent; endure them steadily, O Bharata."
        ),
        GitaVerse(
            chapter: 2, verse: 20, theme: "Eternal Self",
            sanskrit: "न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ॥",
            iast: "na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ\najo nityaḥ śāśvato ’yaṁ purāṇo na hanyate hanyamāne śarīre",
            simple: "Na jayate mriyate va kadachin nayam bhutva bhavita va na bhuyah\nAjo nityah shashvato yam purano na hanyate hanyamane sharire",
            meaning: "The Self is never born and never dies. Unborn, eternal, and ancient, it is not slain when the body is slain."
        ),
        GitaVerse(
            chapter: 2, verse: 47, theme: "Selfless Action",
            sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
            iast: "karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi",
            simple: "Karmanye vadhikaraste ma phaleshu kadachana\nMa karma-phala-hetur bhur ma te sango stv akarmani",
            meaning: "You have a right to action alone, never to its fruits. Let not the fruits be your motive, nor be attached to inaction."
        ),
        GitaVerse(
            chapter: 2, verse: 48, theme: "Equanimity",
            sanskrit: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय ।\nसिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ॥",
            iast: "yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya\nsiddhy-asiddhyoḥ samo bhūtvā samatvaṁ yoga ucyate",
            simple: "Yogasthah kuru karmani sangam tyaktva dhananjaya\nSiddhy-asiddhyoh samo bhutva samatvam yoga uchyate",
            meaning: "Steadfast in yoga, perform your duties without attachment, remaining even-minded in success and failure. Equanimity is yoga."
        ),
        GitaVerse(
            chapter: 3, verse: 19, theme: "Detached Work",
            sanskrit: "तस्मादसक्तः सततं कार्यं कर्म समाचर ।\nअसक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ॥",
            iast: "tasmād asaktaḥ satataṁ kāryaṁ karma samācara\nasakto hy ācaran karma param āpnoti pūruṣaḥ",
            simple: "Tasmad asaktah satatam karyam karma samachara\nAsakto hy acharan karma param apnoti purushah",
            meaning: "Therefore, constantly perform what needs to be done without attachment; by acting without attachment, one attains the Supreme."
        ),
        GitaVerse(
            chapter: 4, verse: 7, theme: "Dharma",
            sanskrit: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥",
            iast: "yadā yadā hi dharmasya glānir bhavati bhārata\nabhyutthānam adharmasya tadātmānaṁ sṛjāmy aham",
            simple: "Yada yada hi dharmasya glanir bhavati bharata\nAbhyutthanam adharmasya tadatmanam srijamy aham",
            meaning: "Whenever righteousness declines and unrighteousness rises, O Bharata, at that time I manifest Myself."
        ),
        GitaVerse(
            chapter: 4, verse: 38, theme: "Wisdom",
            sanskrit: "न हि ज्ञानेन सदृशं पवित्रमिह विद्यते ।\nतत्स्वयं योगसंसिद्धः कालेनात्मनि विन्दति ॥",
            iast: "na hi jñānena sadṛśaṁ pavitram iha vidyate\ntat svayaṁ yoga-saṁsiddhaḥ kālenātmani vindati",
            simple: "Na hi jnanena sadrisham pavitram iha vidyate\nTat svayam yoga-samsiddhah kalenatmani vindati",
            meaning: "Nothing in this world is as purifying as true knowledge. One perfected in yoga discovers it within oneself in time."
        ),
        GitaVerse(
            chapter: 5, verse: 10, theme: "Detachment",
            sanskrit: "ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः ।\nलिप्यते न स पापेन पद्मपत्रमिवाम्भसा ॥",
            iast: "brahmaṇy ādhāya karmāṇi saṅgaṁ tyaktvā karoti yaḥ\nlipyate na sa pāpena padma-patram ivāmbhasā",
            simple: "Brahmany adhaya karmani sangam tyaktva karoti yah\nLipyate na sa papena padma-patram ivambhasa",
            meaning: "Acting without attachment, offering deeds to the Supreme, one remains untouched by sin—like a lotus leaf by water."
        ),
        GitaVerse(
            chapter: 6, verse: 5, theme: "Self-Mastery",
            sanskrit: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् ।\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ॥",
            iast: "uddhared ātmanātmānaṁ nātmānam avasādayet\nātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ",
            simple: "Uddhared atmanatmanam natmanam avasadayet\nAtmaiva hy atmano bandhur atmaiva ripur atmanah",
            meaning: "Uplift the self by the self; never sink into despair. The mind alone is one’s friend, and the mind alone is one’s enemy."
        ),
        GitaVerse(
            chapter: 6, verse: 17, theme: "Balance",
            sanskrit: "युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु ।\nयुक्तस्वप्नावबोधस्य योगो भवति दुःखहा ॥",
            iast: "yuktāhāra-vihārasya yukta-ceṣṭasya karmasu\nyukta-svapnāvabodhasya yogo bhavati duḥkha-hā",
            simple: "Yuktahara-viharasya yukta-cheshtasya karmasu\nYukta-svapnavabodhasya yogo bhavati duhkha-ha",
            meaning: "For one temperate in food, recreation, work, sleep, and waking, yoga becomes the destroyer of all sorrow."
        ),
        GitaVerse(
            chapter: 7, verse: 7, theme: "Unity",
            sanskrit: "मत्तः परतरं नान्यत्किञ्चिदस्ति धनञ्जय ।\nमयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव ॥",
            iast: "mattaḥ parataraṁ nānyat kiñcid asti dhanañjaya\nmayi sarvam idaṁ protaṁ sūtre maṇi-gaṇā iva",
            simple: "Mattah parataram nanyat kinchid asti dhananjaya\nMayi sarvam idam protam sutre mani-gana iva",
            meaning: "There is nothing higher than Me, O Dhananjaya. All that exists is strung upon Me like pearls upon a thread."
        ),
        GitaVerse(
            chapter: 9, verse: 22, theme: "Grace",
            sanskrit: "अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते ।\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ॥",
            iast: "ananyāś cintayanto māṁ ye janāḥ paryupāsate\nteṣāṁ nityābhiyuktānāṁ yoga-kṣemaṁ vahāmy aham",
            simple: "Ananyash chintayanto mam ye janah paryupasate\nTesham nityabhiyuktanam yoga-kshemam vahamy aham",
            meaning: "For those who meditate on Me with unwavering devotion, I personally carry what they lack and preserve what they have."
        ),
        GitaVerse(
            chapter: 9, verse: 26, theme: "Devotion",
            sanskrit: "पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥",
            iast: "patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati\ntad ahaṁ bhakty-upahṛtam aśnāmi prayatātmanaḥ",
            simple: "Patram pushpam phalam toyam yo me bhaktya prayachhati\nTad aham bhakty-upahritam ashnami prayatatmanah",
            meaning: "Whoever offers Me with love a leaf, a flower, a fruit, or water—that offering from a pure heart I gladly accept."
        ),
        GitaVerse(
            chapter: 10, verse: 20, theme: "Presence",
            sanskrit: "अहमात्मा गुडाकेश सर्वभूताशयस्थितः ।\nअहमादिश्च मध्यं च भूतानामन्त एव च ॥",
            iast: "aham ātmā guḍākeśa sarva-bhūtāśaya-sthitaḥ\naham ādiś ca madhyaṁ ca bhūtānām anta eva ca",
            simple: "Aham atma gudakesha sarva-bhutashaya-sthitah\nAham adish cha madhyam cha bhutanam anta eva cha",
            meaning: "I am the Self seated in the hearts of all beings—the beginning, the middle, and the very end of all creatures."
        ),
        GitaVerse(
            chapter: 12, verse: 13, theme: "Compassion",
            sanskrit: "अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च ।\nनिर्ममो निरहङ्कारः समदुःखसुखः क्षमी ॥",
            iast: "adveṣṭā sarva-bhūtānāṁ maitraḥ karuṇa eva ca\nnirmamo nirahaṅkāraḥ sama-duḥkha-sukhaḥ kṣamī",
            simple: "Adveshta sarva-bhutanam maitrah karuna eva cha\nNirmamo nirahankarah sama-duhkha-sukhah kshami",
            meaning: "Free from ill will, friendly and compassionate, free from ego, even-minded in joy and sorrow, and forgiving—such a soul is dear to Me."
        ),
        GitaVerse(
            chapter: 12, verse: 15, theme: "Tranquility",
            sanskrit: "यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः ।\nहर्षामर्षभयोद्वेगैर्मुक्तो यः स च मे प्रियः ॥",
            iast: "yasmān nodvijate loko lokān nodvijate ca yaḥ\nharṣāmarṣa-bhayodvegair mukto yaḥ sa ca me priyaḥ",
            simple: "Yasman nodvijate loko lokan nodvijate cha yah\nHarshamarsha-bhayodvegair mukto yah sa cha me priyah",
            meaning: "One who neither agitates the world nor is agitated by it—free from elation, envy, fear, and anxiety—is dear to Me."
        ),
        GitaVerse(
            chapter: 13, verse: 27, theme: "True Sight",
            sanskrit: "समं सर्वेषु भूतेषु तिष्ठन्तं परमेश्वरम् ।\nविनश्यत्स्वविनश्यन्तं यः पश्यति स पश्यति ॥",
            iast: "samaṁ sarveṣu bhūteṣu tiṣṭhantaṁ parameśvaram\nvinaśyatsv avinaśyantaṁ yaḥ paśyati sa paśyati",
            simple: "Samam sarveshu bhuteshu tishthantam parameshvaram\nVinashyatsv avinashyantam yah pashyati sa pashyati",
            meaning: "One who sees the Supreme dwelling equally in all beings, the imperishable within the perishable—truly sees."
        ),
        GitaVerse(
            chapter: 15, verse: 15, theme: "Inner Light",
            sanskrit: "सर्वस्य चाहं हृदि सन्निविष्टो मत्तः स्मृतिर्ज्ञानमपोहनं च ।\nवेदैश्च सर्वैरहमेव वेद्यो वेदान्तकृद्वेदविदेव चाहम् ॥",
            iast: "sarvasya cāhaṁ hṛdi sanniviṣṭo mattaḥ smṛtir jñānam apohanaṁ ca\nvedaiś ca sarvair aham eva vedyo vedānta-kṛd veda-vid eva cāham",
            simple: "Sarvasya chaham hridi sannivishto mattah smritir jnanam apohanam cha\nVedaish cha sarvair aham eva vedyo vedanta-krid veda-vid eva chaham",
            meaning: "I am seated in the heart of everyone; from Me come memory, knowledge, and their removal."
        ),
        GitaVerse(
            chapter: 16, verse: 1, theme: "Fearlessness",
            sanskrit: "अभयं सत्त्वसंशुद्धिर्ज्ञानयोगव्यवस्थितिः ।\nदानं दमश्च यज्ञश्च स्वाध्यायस्तप आर्जवम् ॥",
            iast: "abhayaṁ sattva-saṁśuddhir jñāna-yoga-vyavasthitiḥ\ndānaṁ damaś ca yajñaś ca svādhyāyas tapa ārjavam",
            simple: "Abhayam sattva-samshuddhir jnana-yoga-vyavasthitih\nDanam damash cha yajnash cha svadhyayas tapa arjavam",
            meaning: "Fearlessness, purity of heart, steadfastness in wisdom, charity, self-restraint, study, austerity, and uprightness are divine virtues."
        ),
        GitaVerse(
            chapter: 17, verse: 3, theme: "Faith",
            sanskrit: "सत्त्वानुरूपा सर्वस्य श्रद्धा भवति भारत ।\nश्रद्धामयोऽयं पुरुषो यो यच्छ्रद्धः स एव सः ॥",
            iast: "sattvānurūpā sarvasya śraddhā bhavati bhārata\nśraddhā-mayo ’yaṁ puruṣo yo yac-chraddhaḥ sa eva saḥ",
            simple: "Sattvanurupa sarvasya shraddha bhavati bharata\nShraddha-mayo yam purusho yo yach-chraddhah sa eva sah",
            meaning: "Every person’s faith accords with their innate nature. A human being is made of faith; whatever one’s faith is, that one is."
        ),
        GitaVerse(
            chapter: 18, verse: 66, theme: "Refuge",
            sanskrit: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥",
            iast: "sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja\nahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ",
            simple: "Sarva-dharman parityajya mam ekam sharanam vraja\nAham tvam sarva-papebhyo mokshayishyami ma shuchah",
            meaning: "Setting aside all anxieties, take refuge in Me alone. I shall free you from all sorrow; do not grieve."
        ),
        GitaVerse(
            chapter: 18, verse: 78, theme: "Harmony",
            sanskrit: "यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः ।\nतत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ॥",
            iast: "yatra yogeśvaraḥ kṛṣṇo yatra pārtho dhanur-dharaḥ\ntatra śrīr vijayo bhūtir dhruvā nītir matir mama",
            simple: "Yatra yogeshvarah krishno yatra partho dhanur-dharah\nTatra shrir vijayo bhutir dhruva nitir matir mama",
            meaning: "Wherever there is Krishna, Lord of Yoga, and Arjuna, the dedicated archer, there will surely be prosperity, victory, and righteousness."
        )
    ]

    static func verse(for date: Date) -> GitaVerse {
        let hourBucket = Int(floor(date.timeIntervalSince1970 / 3600.0))
        let index = ((hourBucket % verses.count) + verses.count) % verses.count
        return verses[index]
    }
}

// MARK: - WidgetKit Timeline Provider (Exact Hourly Updates)

struct GitaEntry: TimelineEntry {
    let date: Date
    let verse: GitaVerse
    let nextRefresh: Date
}

struct GitaTimelineProvider: TimelineProvider {
    func placeholder(in context: Context) -> GitaEntry {
        let now = Date()
        return GitaEntry(date: now, verse: GitaLibrary.verses[3], nextRefresh: now.addingTimeInterval(3600))
    }

    func getSnapshot(in context: Context, completion: @escaping (GitaEntry) -> Void) {
        let now = Date()
        let nextHour = nextTopOfHour(after: now)
        completion(GitaEntry(date: now, verse: GitaLibrary.verse(for: now), nextRefresh: nextHour))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<GitaEntry>) -> Void) {
        let now = Date()
        let startOfCurrentHour = topOfHour(for: now)
        var entries: [GitaEntry] = []

        // Pre-populate 24 exact hourly entries so iOS transitions cleanly on the hour
        for offset in 0..<24 {
            let entryDate = startOfCurrentHour.addingTimeInterval(TimeInterval(offset * 3600))
            let nextDate = entryDate.addingTimeInterval(3600)
            let displayDate = offset == 0 ? now : entryDate
            entries.append(
                GitaEntry(
                    date: displayDate,
                    verse: GitaLibrary.verse(for: entryDate),
                    nextRefresh: nextDate
                )
            )
        }

        let timeline = Timeline(entries: entries, policy: .atEnd)
        completion(timeline)
    }

    private func topOfHour(for date: Date) -> Date {
        let secs = floor(date.timeIntervalSince1970 / 3600.0) * 3600.0
        return Date(timeIntervalSince1970: secs)
    }

    private func nextTopOfHour(after date: Date) -> Date {
        topOfHour(for: date).addingTimeInterval(3600)
    }
}

// MARK: - SwiftUI Widget View

struct GitaWidgetView: View {
    @Environment(\.widgetFamily) private var family
    @Environment(\.colorScheme) private var colorScheme
    let entry: GitaEntry

    private var accent: Color {
        colorScheme == .dark
            ? Color(red: 0.90, green: 0.58, blue: 0.28)
            : Color(red: 0.72, green: 0.35, blue: 0.08)
    }

    private var backgroundGradient: LinearGradient {
        colorScheme == .dark
            ? LinearGradient(colors: [Color(red: 0.11, green: 0.09, blue: 0.08), Color(red: 0.07, green: 0.06, blue: 0.05)], startPoint: .topLeading, endPoint: .bottomTrailing)
            : LinearGradient(colors: [Color(red: 0.99, green: 0.97, blue: 0.93), Color(red: 0.95, green: 0.91, blue: 0.83)], startPoint: .topLeading, endPoint: .bottomTrailing)
    }

    var body: some View {
        switch family {
        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 2) {
                Text("\(entry.verse.reference.uppercased()) · \(entry.verse.theme.uppercased())")
                    .font(.system(size: 10, weight: .semibold))
                    .foregroundStyle(.secondary)
                    .lineLimit(1)
                Text(entry.verse.iast.replacingOccurrences(of: "\n", with: " "))
                    .font(.system(size: 11, design: .serif))
                    .lineLimit(3)
                    .minimumScaleFactor(0.8)
            }
            .containerBackground(.clear, for: .widget)

        case .systemSmall:
            VStack(alignment: .leading, spacing: 5) {
                HStack {
                    Text(entry.verse.reference.uppercased())
                        .font(.system(size: 10, weight: .bold))
                        .foregroundStyle(accent)
                    Spacer()
                    Text(entry.nextRefresh, style: .time)
                        .font(.system(size: 9, design: .monospaced))
                        .foregroundStyle(.secondary)
                }
                Text(entry.verse.sanskrit)
                    .font(.system(size: 11, weight: .medium))
                    .lineLimit(3)
                    .minimumScaleFactor(0.75)
                Text(entry.verse.iast)
                    .font(.system(size: 10.5, design: .serif))
                    .italic()
                    .foregroundStyle(.secondary)
                    .lineLimit(4)
                    .minimumScaleFactor(0.75)
                Spacer(minLength: 0)
            }
            .padding(12)
            .containerBackground(backgroundGradient, for: .widget)

        default:
            VStack(alignment: .leading, spacing: family == .systemLarge ? 12 : 6) {
                HStack(spacing: 6) {
                    Text(entry.verse.reference.uppercased())
                        .font(.system(size: 11, weight: .bold))
                        .foregroundStyle(accent)
                    Text("· \(entry.verse.theme)")
                        .font(.system(size: 11, weight: .medium))
                        .foregroundStyle(.secondary)
                    Spacer()
                    Text("Next \(entry.nextRefresh, style: .time)")
                        .font(.system(size: 10, design: .monospaced))
                        .foregroundStyle(.secondary)
                }

                Text(entry.verse.sanskrit)
                    .font(.system(size: family == .systemLarge ? 16 : 13, weight: .medium))
                    .lineLimit(family == .systemLarge ? 4 : 2)
                    .minimumScaleFactor(0.75)

                Text(entry.verse.iast)
                    .font(.system(size: family == .systemLarge ? 14 : 11.5, design: .serif))
                    .italic()
                    .foregroundStyle(.secondary)
                    .lineLimit(family == .systemLarge ? 5 : 3)
                    .minimumScaleFactor(0.75)

                if family == .systemLarge {
                    Rectangle()
                        .fill(accent.opacity(0.6))
                        .frame(width: 40, height: 1.5)
                        .padding(.vertical, 2)
                }

                Text(entry.verse.meaning)
                    .font(.system(size: family == .systemLarge ? 13.5 : 11))
                    .foregroundStyle(family == .systemLarge ? .primary : .secondary)
                    .lineLimit(family == .systemLarge ? 5 : 2)
                    .minimumScaleFactor(0.8)

                Spacer(minLength: 0)
            }
            .padding(16)
            .containerBackground(backgroundGradient, for: .widget)
        }
    }
}

// MARK: - Widget Configuration

@main
struct GitaHourlyWidget: Widget {
    let kind: String = "GitaHourlyWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: GitaTimelineProvider()) { entry in
            GitaWidgetView(entry: entry)
        }
        .configurationDisplayName("Bhagavad Gītā Hourly")
        .description("Shows a Bhagavad Gītā verse and its English transliteration, updating automatically every hour.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryRectangular])
    }
}
