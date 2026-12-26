/* Explore Tokha directory.
   One line per entry:
   no | English name | Nepali name | where | ward(s), 0 = all | time | category | status | description | references
   status: k = established, c = needs a site visit, e = experience or practice, by season or arrangement
   To confirm a place after a site visit, change c to k and add the date in VERIFIED below. */
window.TOKHA_ROWS = `
1|Jhor Waterfall|झोर झरना|Jhor Mahankal|1|45–90 min|places|k|Streams from Shivapuri National Park drop over bare rock here, beside a cave shrine to Shiva. The flow is strongest in the monsoon.|JH NT2 OSM
2|Baudeshwor Mahadev Temple|बौडेश्वर महादेव मन्दिर|Jhor|1|20–30 min|places|k|A Shiva temple near the waterfall and one of the main religious sites of northern Tokha.|JH NT2
3|Baudeshwor Mahadev Cave|बौडेश्वर महादेव गुफा|Jhor|1|20–30 min|places|k|A Shiva shrine inside a rock cave close to the falls. Devotees come mostly on Saturdays and Mondays.|JH NT2
4|Krishna Baruneshwor Mahadev shrine|कृष्ण बरुणेश्वर महादेव|Jhor|1|20 min|places|c|A Mahadev shrine in the Jhor area.|
5|Chandeshwori Mai Temple|चण्डेश्वरी माई मन्दिर|Tokha Chandeshwori|2|30–45 min|places|k|The best-known temple in Tokha, set against the forest below Shivapuri hill. Newlyweds traditionally visit on the fourth day after the wedding.|NT KP OSM
6|Muskhareswor Mahadev Temple|मुस्कारेश्वर महादेव मन्दिर|Chandeshwori|2|15–20 min|places|k|The white-domed Mahadev temple that shares the courtyard with Chandeshwori.|NT
7|Sapantirtha Temple|सपनतीर्थ मन्दिर|Sapantirtha|2|20–30 min|places|k|The temple at the centre of the Sapantirtha pilgrimage site, busiest around the Nepali New Year.|NT NT2 RP
8|Sapantirtha Sacred Pond / Snan Kunda|सपनतीर्थ पोखरी / स्नान कुण्ड|Sapantirtha|2|20–30 min|places|k|A large stone-edged pond where people bathe on the first day of Baisakh.|NT NT2 RP
9|Sapantirtha Ganesh Temple|सपनतीर्थ गणेश मन्दिर|Sapantirtha|2|10–15 min|places|k|A red-brick Ganesh temple on the Sapantirtha grounds, below the Shivapuri ridge.|OSM
10|Saraswati Temple|सरस्वती मन्दिर|Tokha Saraswati|3|15–20 min|places|k|One of the old town’s temples. Saraswati also has a chariot in the Biska Jatra.|KP RP
11|Masankali Temple|मसानकाली मन्दिर|Bhutkhel|3|15–20 min|places|k|A gilded two-tier temple on the open ground at Bhutkhel. Its chariot is one of the three that begin the Biska Jatra.|KP RP
12|Taleju Temple|तलेजु मन्दिर|Historic Tokha|2,3|15–20 min|places|k|The Taleju Guthi, tied to this temple, brings the ceremonial puja on several days of the Biska Jatra.|KP RP
13|Bhimsen Temple (Bhim Dya)|भीमसेन मन्दिर (भीं द्यः)|Historic Tokha|2,3|15–20 min|places|k|A temple to Bhimsen, whom Newar traders honour as a patron of commerce.|KP NT
14|Siddhi Binayak Temple|सिद्धि विनायक मन्दिर|Historic Tokha|2,3|15–20 min|places|k|A Ganesh temple in the old town, known locally as Gane Dya.|NT
15|Sapan Vinayak Temple|सपन विनायक मन्दिर|Historic Tokha|2,3|15–20 min|places|k|Home of the Sapan Vinayak deity, whose chariot stops at Yalagi Tole on the first day of Biska.|KP RP
16|Pigan Dya Temple|पिगं द्यः मन्दिर|Historic Tokha|2,3|10–15 min|places|k|A small old-town shrine recorded among Tokha’s temples.|NT
17|Basundhara Devi Temple|बसुन्धरा देवी मन्दिर|Dhapasi|5|20–30 min|places|k|A temple to Basundhara, goddess of the earth and abundance, visited by both Hindus and Buddhists.|OSM
18|Manohar Tirtha|मनोहर तीर्थ|Gongabu|10|20–30 min|places|c|A sacred site in the Gongabu area.|
19|Mahendrashwor Mahadev|महेन्द्रेश्वर महादेव|Gongabu area|10|15–20 min|places|c|A Mahadev temple in the Gongabu area.|
20|Bich Binayak Temple|बीच विनायक मन्दिर|Gongabu|10|15–20 min|places|c|A Ganesh temple in the Gongabu area.|
21|Krishna Temple|कृष्ण मन्दिर|Mahadevtar area|11|15–20 min|places|c|A Krishna temple in the Mahadevtar neighbourhood.|
22|Gorakhkali Temple|गोरखकाली मन्दिर|Mahadevtar area|11|15–20 min|places|c|A Gorakhkali temple in the Mahadevtar neighbourhood.|
23|Mahadev Temple|महादेव मन्दिर|Mahadevtar area|11|15–20 min|places|c|A Mahadev temple in the Mahadevtar neighbourhood.|
24|Manohar Shrine|मनोहर देवस्थल|Mahadevtar area|11|15–20 min|places|c|A local shrine in the Mahadevtar neighbourhood.|
25|Kali Mata statue and shrine|कालीमाता मूर्ति|Chandeshwori Temple premises|2|10–15 min|places|k|A large many-armed black Kali in a brick shrine, on the Chandeshwori temple grounds.|NT
26|Ganesha shrine|गणेश देवस्थल|Chandeshwori Temple premises|2|10 min|places|k|A Ganesh image beside the Chandeshwori temple.|NT
27|Sati Devi shrine / statue|सतीदेवी देवस्थल|Chandeshwori Temple premises|2|10 min|places|c|Marks the Sati Devi story that local tradition attaches to Chandeshwori.|KP
28|Traditional Kumari Ghar / Kumari tradition|कुमारी घर / कुमारी परम्परा|Historic Tokha|2,3|15–20 min|heritage|c|Tokha keeps a living Kumari tradition. A living Ganesh Kumari takes part in the Biska Jatra.|KP RP
29|Historic Tokha settlement|ऐतिहासिक टोखा बस्ती|Old Tokha|2,3|60–90 min|heritage|k|The old Newar town at the heart of the municipality, described as an open museum of houses, temples and sculpture.|KP WP
30|Traditional Newari house clusters|परम्परागत नेवारी घरहरू|Old Tokha|2,3|30–45 min|heritage|k|Rows of brick and timber houses in the old lanes.|KP
31|Traditional Newari courtyard (Nani) clusters|नानी (परम्परागत चोक)|Old Tokha|2,3|15–30 min|heritage|c|Shared courtyards enclosed by family houses, where grain is dried and rituals are held.|
32|Traditional Newari residential architecture|नेवारी आवासीय वास्तुकला|Old Tokha|2,3|20–30 min|heritage|k|Brick walls, tiled roofs and timber frames in the Newar building style.|KP
33|Carved wooden windows and doors|काठका कुँदिएका झ्याल र ढोका|Old Tokha|2,3|15–20 min|heritage|c|Hand-carved timber windows and doorways on the older houses.|
34|Traditional brick-paved streets|इँटा छापिएका गल्लीहरू|Old Tokha|2,3|20–30 min|heritage|c|Narrow brick lanes that link the squares of the old town.|
35|Historic community squares (Dabali)|डबली|Old Tokha|2,3|10–15 min|heritage|k|Raised public platforms used for dances, gatherings and festival stops.|KP
36|Historic stone inscriptions (Shilalekh)|शिलालेख|Old Tokha|2,3|10–15 min|heritage|k|Carved stone records that survive around the old settlement.|KP
37|Traditional stone water spouts (Dhunge Dhara)|ढुंगेधारा|Old Tokha|2,3|10–15 min|heritage|k|Carved spouts that supplied the town’s water.|KP
38|Historic public wells|इनारहरू|Old Tokha|2,3|10 min|heritage|c|Shared neighbourhood wells. Their locations still have to be surveyed.|
39|Traditional community ponds|परम्परागत पोखरीहरू|Old Tokha|2,3|10–15 min|heritage|c|Community ponds that stored water and served rituals.|
40|Saraswati Gahana Pokhari|सरस्वती गहना पोखरी|Tokha Saraswati|3|15–20 min|heritage|c|A traditional pond in Tokha Saraswati.|
41|Ganesh Pokhari|गणेश पोखरी|Tokha|2,3|10–15 min|heritage|c|A pond associated with Ganesh. The exact site is still to be verified.|
42|Sapantirtha bathing pond|सपनतीर्थ स्नान पोखरी|Sapantirtha|2|20 min|heritage|k|The bathing pond formed by holding back the Gaumukhi and Bahumukhi streams.|RP
43|Historic stone and metal sculptures|ढुंगा र धातुका मूर्तिहरू|Old Tokha|2,3|15–20 min|heritage|k|Sculpture set in temples, spouts and street shrines.|KP
44|Traditional pagoda-style architecture|प्यागोडा शैलीका मन्दिर|Old Tokha|2,3|15–20 min|heritage|k|Tiered temples such as Chandeshwori and Masankali show the style clearly.|NT
45|Traditional Buddhist-style Stupa architecture|स्तूप र चैत्यहरू|Old Tokha|2,3|15–20 min|heritage|c|Stupas and small chaityas. Individual sites are still to be identified.|
46|Tokha Biska Nakhah / Biska Jatra|टोखा बिस्का नखः / बिस्का जात्रा|Old Tokha|2,3|Multi-day|festivals|k|Tokha’s great New Year festival. Chariots tour the old town for four days, with Sindoor Jatra, music and all-night hymns.|RP KP
47|Chandeshwori Jatra|चण्डेश्वरी जात्रा|Chandeshwori|2|Varies by year|festivals|k|The procession of Chandeshwori, whose chariot also travels in the Biska Jatra.|RP ZE
48|Sapan Tirtha Mela|सपनतीर्थ मेला|Sapantirtha|2|Full day|festivals|k|A New Year fair at the sacred pond, with ritual bathing and a chariot procession.|NT NT2
49|Sakamulipunhi Jatra|सकिमना पुन्ही जात्रा|Tokha|2,3|Varies by year|festivals|c|A Newar full-moon festival of late autumn.|
50|Balachaturdashi observances|बालाचतुर्दशी|Tokha religious sites|0|Evening / overnight|festivals|c|Families keep a night vigil and scatter seeds in memory of relatives who have died.|
51|Gai Jatra|गाईजात्रा|Old Tokha|2,3|Varies by year|festivals|k|Processions remember those who died in the past year. Lakhey dancers perform in Tokha during the festival.|KP
52|Indra Jatra|इन्द्रजात्रा|Old Tokha|2,3|Varies by year|festivals|k|The end-of-monsoon festival of Indra, with masked Lakhey dances.|KP
53|Krishna Janmashtami|कृष्ण जन्माष्टमी|Krishna shrines|0|Evening|festivals|k|The birth of Krishna, marked with evening worship. Lakhey dancers also perform in Tokha.|KP
54|Dashain celebrations|दशैं|Temples and neighbourhoods|0|Multiple days|festivals|k|Nepal’s longest festival, honouring Durga with temple visits, tika and family gatherings.|
55|Tihar celebrations|तिहार|Residential communities|0|Multiple days|festivals|k|The festival of lights, with lamps, marigolds and house-to-house singing.|
56|Mha Puja|म्ह पूजा|Newar households|0|Evening|festivals|e|A Newar ritual honouring the self, held at home on the first evening of the Nepal Sambat year.|
57|Yomari Punhi|योमरी पुन्ही|Old Tokha|2,3|Evening|festivals|k|The full moon when Newar homes make yomari, the rice dumpling filled with chaku.|KP
58|Nepal Sambat New Year celebration|नेपाल सम्बत् नयाँ वर्ष|Old Tokha|2,3|Varies by year|festivals|c|The new year of Nepal’s own calendar, celebrated during Tihar.|
59|Buddha Jayanti observances|बुद्ध जयन्ती|Local Buddhist communities|0|Varies by year|festivals|c|The full moon that marks the birth of the Buddha.|
60|Chaite Dashain|चैते दशैं|Local religious sites|0|Varies by year|festivals|c|A one-day spring festival of Durga.|
61|Nag Panchami rituals|नागपञ्चमी|Shrines and households|0|Morning|festivals|c|Households post images of the serpent deities above the door and make offerings.|
62|Shivaratri celebrations|महाशिवरात्रि|Mahadev temples|0|Evening / overnight|festivals|c|The night of Shiva, kept with fires and vigils at Mahadev temples.|
63|Harishayani Ekadashi observances|हरिशयनी एकादशी|Religious sites|0|Morning|festivals|c|The day Vishnu is said to begin his four-month sleep, when households plant tulsi.|
64|Shrawan Monday pilgrimage|साउने सोमबार|Jhor Baudeshwor Mahadev|1|Half-day|festivals|c|Devotees of Shiva fast and visit his shrines on the Mondays of Shrawan.|
65|Lakhey dance performances|लाखे नाच|Old Tokha streets and squares|2,3|15–30 min|culture|k|Masked, costumed Lakhey dancers appear during Gai Jatra, Indra Jatra, Biska and Krishnashtami.|KP
66|Traditional Naag (snake) dance|नाग नाच|Old Tokha|2,3|Varies|culture|k|A classical snake dance recorded among Tokha’s performing traditions.|KP
67|Traditional Kumari cultural procession|कुमारी यात्रा|Old Tokha|2,3|Varies by year|culture|c|The living Ganesh Kumari joins the afternoon ceremonies of the Biska Jatra.|RP
68|Traditional Dhimay music performances|धिमे बाजा|Old Tokha|2,3|10–20 min|culture|k|The big two-headed Dhimay drum leads Newar festival processions.|KP
69|Traditional Dhaa and Bhusyaa music performances|धाः र भुस्याः बाजा|Old Tokha|2,3|10–20 min|culture|k|The Dhaa drum and Bhusyaa cymbals, played by neighbourhood music groups.|KP
70|Chaku Day and Cultural Day|चाकु दिवस तथा सांस्कृतिक दिवस|Old Tokha|2,3|Half / full day|culture|k|A community day for Tokha’s chaku-making heritage.|RN
71|Traditional Guthi ceremonies and processions|गुठी परम्परा|Old Tokha|2,3|Varies by year|culture|k|Guthi trusts look after temples, land, rituals and processions in the old town.|KP RP
72|Traditional Newari wedding customs|नेवारी विवाह संस्कार|Participating households|2,3|1–2 hours|culture|e|A cultural demonstration of Newar wedding customs, arranged with willing families.|
73|Traditional Newari birth and naming customs|जन्म तथा न्वारान संस्कार|By invitation|2,3|Varies|culture|e|Birth and naming rituals are family events. Attend only when invited.|
74|Traditional Newari musical instrument demonstrations|परम्परागत बाजा प्रदर्शन|Cultural groups|2,3|30–60 min|culture|e|Hear the dhimay, dhaa, flute and bhusyaa up close with a local music group.|KP
75|Newari traditional dance and costume exhibitions|नेवारी नाच र पोशाक प्रदर्शनी|Community venues|2,3|30–60 min|culture|e|Dance and dress presented by community groups.|
76|Traditional Tokha Chaku|टोखाको चाकु|Producers in Wards 2 and 3|2,3|20–40 min|food|k|Dark, chewy sugarcane sweet, and the food Tokha is famous for. It is eaten most in winter.|KP WP
77|Fresh Chaku-making demonstration|चाकु बनाउने प्रदर्शन|Participating workshops|2,3|30–60 min|food|e|Watch the hot syrup being pulled and shaped at a working producer.|
78|Chaku with sesame seeds|तिल चाकु|Local sweet shops|2,3|15 min|food|c|Chaku with toasted sesame, a classic winter pairing.|
79|Chaku with coconut|नरिवल चाकु|Local sweet shops|2,3|15 min|food|c|Chaku studded with pieces of coconut.|
80|Chaku with almonds and nuts|बदाम चाकु|Local sweet shops|2,3|15 min|food|c|A richer version with almonds and other nuts.|
81|Yomari|योमरी|Newari restaurants and kitchens|2,3|20–30 min|food|k|A steamed rice-flour dumpling with a pointed tail, filled with chaku.|KP
82|Bara / Wo|बारा / वः|Newari eateries|2,3|20–30 min|food|c|A soft, savoury pancake of ground black lentils, plain or topped with egg or meat.|
83|Chatamari|चतामरी|Newari restaurants|2,3|20–30 min|food|c|A thin rice-flour crepe with savoury toppings.|
84|Samay Baji|समय् बजि|Newari restaurants|2,3|30–45 min|food|c|The ceremonial platter: beaten rice, black soybeans, ginger, choila, egg and more.|
85|Haku Choila|हाकु छोयला|Newari restaurants|2,3|20–30 min|food|c|Flame-charred, spiced buffalo meat.|
86|Mana Choila|मना छोयला|Newari restaurants|2,3|20–30 min|food|c|Choila made with boiled rather than charred meat.|
87|Kachila|कचिला|Newari restaurants|2,3|20–30 min|food|c|Seasoned raw minced buffalo finished with hot oil. Ask how fresh it is.|
88|Sukuti / Sukula|सुकुटी / सुकुला|Newari eateries|2,3|20–30 min|food|c|Dried, spiced meat.|
89|Tahkha|तःखा|Newari restaurants|2,3|20–30 min|food|c|A cold, set meat jelly, made in winter.|
90|Newari Aloo Tama|आलु तामा|Local restaurants|2,3|20–30 min|food|c|A sour curry of bamboo shoots, potato and black-eyed peas.|
91|Kwati|क्वाँटी|Restaurants and food events|2,3|20–30 min|food|c|A soup of nine sprouted beans, eaten at the August full moon.|
92|Newari Khaja Set|नेवारी खाजा सेट|Local eateries|2,3|30–45 min|food|k|A full snack plate served at the khaja ghars along the main road.|OSM
93|Juju Dhau|जुजु धौ|Local sweet shops|2,3|15 min|food|c|Thick, sweet yoghurt set in clay. A Bhaktapur speciality that is sold across the Valley.|
94|Sel Roti|सेल रोटी|Shops and festival stalls|0|15 min|food|c|A ring of fried rice batter, made all over Nepal and especially at Tihar.|
95|Yomari-making workshop|योमरी बनाउने कार्यशाला|Participating households|2,3|45–60 min|food|e|Shape and fill your own yomari with a local family.|
96|Traditional Newari feast (Bhoye)|नेवारी भोज (भ्वय्)|Food-event partners|2,3|1–2 hours|food|e|A feast in many courses, served on leaf plates to guests seated in rows.|
97|Seasonal local vegetables and produce|मौसमी तरकारी|Farming areas and markets|0|20–30 min|food|c|Vegetables from the municipality’s remaining farms.|
98|Local fruit and seasonal produce stalls|स्थानीय फलफूल पसल|Neighbourhood markets|0|15–20 min|food|c|Roadside fruit and produce, changing with the season.|
99|Traditional Newari pickle and achar|नेवारी अचार|Local food producers|2,3|15–20 min|food|c|Home-style pickles that go with every Newar meal.|
100|Traditional Newari drinks demonstrations|परम्परागत नेवारी पेय|Licensed cultural venues|2,3|20–30 min|food|e|How traditional rice drinks are prepared. For adults, at licensed venues only.|
101|Tokha Traditional Bazaar|टोखा बजार|Old Tokha|2,3|30–45 min|bazaars|c|The everyday shopping street of the old town.|
102|Tokha Chaku Market and Sweet Shops|टोखा चाकु बजार|Old Tokha|2,3|30 min|bazaars|k|Chaku producers and shops on the road into the old town.|OSM KP
103|Jhor Local Market|झोर बजार|Jhor Mahankal|1|20–30 min|bazaars|c|Small shops and tea stalls on the way to the waterfall.|
104|Dhapasi Local Market|धापासी बजार|Dhapasi|4,5|30 min|bazaars|c|Neighbourhood shops around Dhapasi.|
105|Hattigauda Local Market|हात्तीगौंडा बजार|Hattigauda area|6|20–30 min|bazaars|c|Neighbourhood shops around Hattigauda.|
106|Tilingatar Local Market|तिलिङटार बजार|Tilingatar|7|20–30 min|bazaars|c|Neighbourhood shops around Tilingatar.|
107|Jalupa Local Market|जलुपा बजार|Jalupa|8|20–30 min|bazaars|c|Neighbourhood shops around Jalupa.|
108|Baniyatar Local Market|बनियाटार बजार|Baniyatar area|8|20–30 min|bazaars|c|Neighbourhood shops around Baniyatar.|
109|Jagaran Tol Local Market|जागरण टोल बजार|Jagaran Tol|9|20–30 min|bazaars|c|Neighbourhood shops around Jagaran Tol.|
110|Gongabu Ganeshthan Market|गोंगबु गणेशथान बजार|Gongabu|10|30 min|bazaars|c|A busy commercial area near the temple and the bus park.|
111|Mahadevtar Local Market|महादेवटार बजार|Mahadevtar|11|20–30 min|bazaars|c|Neighbourhood shops around Mahadevtar.|
112|Traditional Newari food shops|नेवारी खाजा घरहरू|Old Tokha|2,3|30 min|bazaars|k|Several Newari khaja ghars sit close together near the Tokha gate.|OSM
113|Local handicraft and souvenir shops|हस्तकला पसल|Old Tokha|2,3|20–30 min|bazaars|c|Participating craft shops are still to be identified.|
114|Local agricultural produce stalls|कृषि उपज पसल|Farming neighbourhoods|0|20–30 min|bazaars|c|Produce sold near where it is grown.|
115|Local small-business discovery walk|स्थानीय व्यवसाय भ्रमण|All wards|0|45–60 min|bazaars|e|A walk that introduces the workshops, shops and makers of one ward.|
116|Shivapuri foothill landscape|शिवपुरी फेदी|Northern Tokha|1,2|30–60 min|nature|k|Forested slopes rise from the fields to Shivapuri National Park.|KP
117|Jhor waterfall hiking approach|झोर झरना पदमार्ग|Jhor|1|30–60 min|nature|c|The uphill walk to the falls from the Jhor road.|
118|Jhor waterfall photography point|झोर झरना फोटो बिन्दु|Jhor|1|15–30 min|nature|k|The path by the cave looks up at the falls and back over the Valley.|
119|Jhor forest and greenery exploration|झोर वन क्षेत्र|Jhor|1|30–60 min|nature|c|Woodland around the falls. Check forest permissions first.|
120|Jhor cave and geological exploration|झोर गुफा र भूगर्भ|Baudeshwor area|1|30–45 min|nature|c|The cave and its rock formations have been the subject of university research.|TU
121|Shivapuri-side nature walk|शिवपुरी प्रकृति पदयात्रा|Northern Tokha|1,2|1–2 hours|nature|c|A trail from Chandeshwori to Baudeshwor along the park border has been proposed. An approved route is required.|KP
122|Tokha agricultural field walk|खेतबारी पदयात्रा|Farming areas|0|30–60 min|nature|c|A walk between working fields. Keep to the paths.|
123|Traditional sugarcane cultivation heritage|उखु खेतीको सम्पदा|Old Tokha|2,3|20–30 min|nature|k|Sugarcane gave the town both its name and its chaku.|KP WP
124|Seasonal farming experience|मौसमी खेती अनुभव|Participating farms|0|45–90 min|nature|e|Join planting or harvest with a local farm.|
125|Local birdwatching experience|चरा अवलोकन|Green and riverside areas|0|30–60 min|nature|c|The Jhor woods are a promising place to start. A common iora has been photographed there.|WC
126|Sunrise viewing points|सूर्योदय दृश्यस्थल|Northern Tokha|1,2|20–30 min|nature|c|Open viewpoints facing east. Positions are still to be checked.|
127|Sunset photography locations|सूर्यास्त दृश्यस्थल|Open viewpoints|0|20–30 min|nature|c|Open viewpoints facing west. A field survey is required.|
128|Family picnic and recreation spaces|पारिवारिक पिकनिक स्थल|Public parks|0|1–2 hours|nature|c|Public parks and open spaces suitable for families.|
129|Aama Park|आमा पार्क|Tokha|0|30–60 min|nature|c|A recreational park in Tokha. Its exact location and facilities are to be verified.|NT2
130|Bhutkhel open ground|भुतखेल चौर|Tokha Saraswati|3|30–60 min|nature|k|The town’s big open ground beside Masankali, used for sport and as a festival stop.|KP RP OSM
131|Vishnumati riverside exploration|विष्णुमती किनार|River corridor|0|30–45 min|nature|c|The Vishnumati corridor. Access and safety are still to be checked.|
132|Sangle Khola riverside exploration|साङ्ले खोला किनार|River corridor|0|30–45 min|nature|c|The Sangle Khola corridor. Access and safety are still to be checked.|
133|Sapan Tirtha river and water heritage|सपनतीर्थ जलसम्पदा|Sapantirtha area|2|20–30 min|nature|k|The old brick kunda and the two streams that feed the sacred pond.|RP
134|Community garden and green-space visits|सामुदायिक बगैंचा|All wards|0|20–30 min|nature|c|Participating gardens and green spaces.|
135|Cycling route around Tokha|टोखा साइकल मार्ग|Multiple wards|0|1–3 hours|nature|c|A loop through several wards. The route is still to be tested.|
`;

/* no: [lat, lon, exact?]  exact = mapped on OpenStreetMap or by a photo's GPS; otherwise "about here" */
window.TOKHA_PINS = {
  1:[27.80137,85.32163,1], 2:[27.80145,85.32193,0], 3:[27.80107,85.32142,1], 118:[27.80097,85.32143,1],
  5:[27.7775,85.33962,1], 6:[27.7775,85.33962,0], 25:[27.7775,85.33962,0], 26:[27.7775,85.33962,0], 27:[27.7775,85.33962,0],
  7:[27.77608,85.33042,0], 8:[27.77608,85.33042,0], 9:[27.77608,85.33042,1], 42:[27.77608,85.33042,0], 133:[27.77608,85.33042,0],
  11:[27.7646,85.32959,0], 130:[27.7646,85.32959,1], 17:[27.74245,85.32963,1], 20:[27.73897,85.31403,0],
  29:[27.76877,85.33035,0], 76:[27.76748,85.32961,0], 102:[27.767,85.32978,0], 112:[27.76657,85.33031,1]
};
window.TOKHA_VERIFIED = { /* 5:'2027-01-15' */ };

/* Longer stories. legend = traditional belief, kept separate from history. */
window.TOKHA_STORIES = {
  1:{history:'Jhor lies about 9 to 11 km north of Samakhusi Chowk, in the hills between Kathmandu and Nuwakot. The falls are fed by streams from Shivapuri National Park and have long been visited together with the Baudeshwor Mahadev shrine beside them. A zipline and a children’s park have been added in recent years.',visit:'Go in daylight. The monsoon brings the best flow, and also slippery rock and sudden high water. In winter the water is too cold for bathing.',note:'OpenStreetMap draws the falls just outside Tokha’s Ward 1 boundary. Confirm the ward with the municipality.'},
  3:{history:'The shrine sits inside a natural rock cave a short walk from the waterfall. The cave has also been studied by researchers at Tribhuvan University for its geology.',visit:'Steps lead up to the cave. Saturdays and Mondays are busiest. Remove shoes and ask before taking photos of worship.'},
  5:{history:'Chandeshwori is the best-known temple in Tokha. The brick temple stands in a walled court near the Shivapuri forest, with Muskhareswor Mahadev on one side and images of Ganesh, the goddess and Kali around it. Newly married couples traditionally come on the fourth day after the wedding.',legend:'Local belief holds this to be the sacrifice ground of Daksha Prajapati, where Sati Devi threw herself into the fire.',festival:'Chandeshwori’s chariot goes out on the last evening of Chaitra and stops at Thalagi Tole on the first day of the Biska Jatra.',visit:'Dress modestly. Allow time for the smaller shrines in the same courtyard.'},
  8:{history:'The pond, also called Siddhapokhari, was made by holding back two streams, the Gaumukhi and the Bahumukhi, inside the Sapantirtha grounds.',legend:'The water is traditionally believed to heal.',festival:'Devotees bathe here on the morning of Baisakh 1. During the Biska Jatra most of the chariots are brought to the pond for purification.',visit:'People swim and bathe here all year. Ask before photographing bathers.'},
  7:{history:'Sapantirtha combines a sacred pond, a temple and a small brick kunda below the Shivapuri ridge.',legend:'The water is traditionally believed to heal.',festival:'The Sapan Tirtha Mela gathers here around the Nepali New Year.'},
  11:{history:'Masankali stands on Bhutkhel Chaur, the open ground at the edge of the old town.',legend:'Bhutkhel is remembered in local tradition as a battlefield of gods and demons.',festival:'On the last evening of Chaitra the Masankali chariot goes out with those of Sapan Vinayak and Chandeshwori. It stops at Bhutkhel on Baisakh 1.'},
  12:{history:'Taleju was the royal goddess of the Malla kings, and temples to her are found in the Valley’s old towns. In Tokha her Guthi still performs the ceremonial puja.',festival:'The Taleju puja arrives on the afternoons of the Biska Jatra, followed by Sindoor Jatra.'},
  15:{festival:'The Sapan Vinayak chariot goes out on the last evening of Chaitra and stops at Yalagi Tole on Baisakh 1.',history:'Sapan Vinayak is one of the three deities whose chariots open the Biska Jatra.'},
  29:{history:'The settlement is said to go back more than 1,500 years, to the Lichchhavi period. The name is usually explained by the Newar words tu, sugarcane, and khya, field. Today the old town covers two of the municipality’s eleven wards.',festival:'Biska Jatra, Gai Jatra and Indra Jatra all pass through these streets.',visit:'Wander on foot. These are homes, so keep voices low and ask before entering a courtyard.'},
  46:{history:'Biska marks the Nepali New Year. The deities of Tokha travel through the old town in chariots, accompanied by the Taleju Guthi, the living Ganesh Kumari and local music groups. The municipality declares a public holiday, with an extra day in Wards 2 and 3.',festival:'See the day-by-day programme in the calendar.',visit:'Streets are packed and covered in vermilion. Wear clothes you don’t mind staining, and give the chariots room.'},
  76:{history:'Sugarcane once grew around the town, and Tokha became known across the Valley for turning its juice into chaku. It is eaten in the cold months and is the filling of yomari.',visit:'Several producers work along the main road into the old town. Ask before entering a workshop.'},
  65:{history:'Lakhey are demons of Newar folklore, danced in heavy masks and swirling costumes. In Tokha they appear during Gai Jatra, Indra Jatra, Biska and Krishnashtami.'},
  81:{history:'Yomari are made for the full moon after the rice harvest. The chaku inside links the dish directly to Tokha.'},
  71:{history:'Guthi are community trusts that look after temples and rituals. Local groups called khala keep the traditional dances and music going.'}
};

window.TOKHA_PHOTOS = {
  1:['jh2',1], 2:['ba4',1], 3:['ba4',1], 5:['ch14',1], 6:['mu18',1], 7:['sp7',1], 8:['sp10',1], 9:['sv2',1], 11:['ma11',1],
  25:['ka3',1], 42:['sp7',1], 44:['ch19',1], 47:['ch17',1], 48:['sp10',1], 65:['la1',0], 76:['ck1',0], 81:['yo1',0], 84:['sb1',0], 116:['sp10',1], 117:['jh1',1], 118:['ba7',1], 133:['sk2',1]
};
window.TOKHA_CREDITS = {
  jh1:['Jhor waterfall','Bijay Chaurasia','Jhor_Waterfall,_Nepal_Kathmandu-070A9473.jpg'],
  jh2:['Jhor waterfall in full flow','Qrystal45','Boudeshwor_Falls_of_Jhor,_Tokha.jpg'],
  ba4:['Steps to the Baudeshwor cave','Bijay Chaurasia','Baudeshwor_Mahadev_Gupha_Jhor_Waterfall-070A9454.jpg'],
  ba7:['View over the Valley from Jhor','Bijay Chaurasia','Baudeshwor_Mahadev_Gupha_Jhor_Waterfall-070A9457.jpg'],
  ch14:['Chandeshwori temple','Rajesh Dhungana','Chandeshwori_Temple_Tokha_Tokha_Municipility_Kathmandu_Nepal_Rajesh_Dhungana_(14).jpg'],
  ch17:['Shrine image at Chandeshwori','Rajesh Dhungana','Chandeshwori_Temple_Tokha_Tokha_Municipility_Kathmandu_Nepal_Rajesh_Dhungana_(17).jpg'],
  ch19:['Chandeshwori temple courtyard','Rajesh Dhungana','Chandeshwori_Temple_Tokha_Tokha_Municipility_Kathmandu_Nepal_Rajesh_Dhungana_(19).jpg'],
  ka3:['Kali statue at Chandeshwori','Rajesh Dhungana','Kalimata_Statue_Chandeshwori_Temple_Tokha_Municipality_Kathmandu_Nepal_Rajesh_Dhungana_(3).jpg'],
  ma11:['Masankali temple, Bhutkhel','Rajesh Dhungana','Masankali_Temple_Bhootkhel_Tole_Bhootkhel_Chaur_Tokha_Tokha_Municipility_Kathmandu_Nepal_Rajesh_Dhungana_(11).jpg'],
  mu18:['Muskhareswor Mahadev temple','Rajesh Dhungana','Muskaseshwor_Mahadev_Temple_Tokha_Kathmandu_Nepal_Rajesh_Dhungana_(18).jpg'],
  sp7:['Sapantirtha pond','Rajesh Dhungana','Sapantirtha_Pond_Tokha_Kathmandu_Nepal_Rajesh_Dhungana_(7).jpg'],
  sp10:['Bathers at Sapantirtha pond','Rajesh Dhungana','Sapantirtha_Pond_Tokha_Kathmandu_Nepal_Rajesh_Dhungana_(10).jpg'],
  sk2:['Sapantirtha kunda','Rajesh Dhungana','Sapan_Tirtha_Kunda_Old_Tokha_Kathmandu_Nepal_Rajesh_Dhungana_(2).jpg'],
  sv2:['Sapantirtha Ganesh temple, under repair','Rajesh Dhungana','Sapana_Binayek_Temple_Tokha_Kathmandu_Nepal_Rajesh_Dhungana_(2).jpg'],
  ck1:['Chaku','Gaurav Dhwaj Khadka','Chaku.jpg'],
  yo1:['Yomari','Ritesh Man Tamrakar','Yomari.jpg','CC BY 2.0'],
  sb1:['Samay baji display','Shristi24','Samay_Baji_-_Newar_Culture.jpg'],
  la1:['Lakhey dancer at Indra Jatra, Kathmandu','Skandagautam','Lakhey_during_Indra_Jatra_Festival_in_Nepal.jpg']
};
window.TOKHA_REFS = {
  KP:['Kathmandu Post, Tokha’s untapped tourism opportunities','https://kathmandupost.com/columns/2022/05/27/tokha-s-untapped-tourism-opportunities'],
  NT:['Nepal Traveller, Must visit temples in Tokha','https://nepaltraveller.com/sidetrack/must-visit-temples-in-tokha'],
  NT2:['Nepal Traveller, Things to do around Tokha','https://nepaltraveller.com/sidetrack/3313'],
  JH:['Nepal Traveller, Jhor: sacred falls beneath Tokha hills','https://nepaltraveller.com/sidetrack/jhor-sacred-falls-beneath-tokha-hills'],
  RP:['Ratopati, Tokha prepares for four-day Biska Jatra','https://english.ratopati.com/story/58432/bisket-jatra-to-be-celebrated-in-tokha-from-april-1st-to-4th'],
  WP:['Wikipedia, Tokha','https://en.wikipedia.org/wiki/Tokha'],
  OSM:['OpenStreetMap','https://www.openstreetmap.org/#map=14/27.77/85.33'],
  WC:['Wikimedia Commons, common iora at Jhor','https://commons.wikimedia.org/wiki/File:Aegithina_tiphia_tiphia,_at_Jhor_Waterfall,_Tarakeshwar,_Nepal.jpg'],
  ZE:['Research on the Newar community and Chandeshwori Jatra (from Aayush’s list, not yet linked)',''],
  RN:['Radio Nepal, Chaku Day at Tokha (from Aayush’s list, not yet linked)',''],
  TU:['Tribhuvan University research on Baudeshwor Cave (from Aayush’s list, not yet linked)','']
};
window.TOKHA_WARDS = {1:'Jhor Mahankal',2:'Tokha Chandeshwori',3:'Tokha Saraswati',4:'Dhapasi',5:'Dhapasi',6:'Hattigauda',7:'Tilingatar',8:'Jalupa and Baniyatar',9:'Jagaran Tol',10:'Gongabu Ganeshthan',11:'Mahadevtar'};
/* Festival year, by season. Lunar festivals move every year, so only the usual window is given. */
window.TOKHA_YEAR = [
  ['Mid-April','Baisakh',[46,48,47]],['April to May','Baisakh',[59]],['July','Asar',[63]],['July to August','Shrawan',[64,61]],
  ['August to September','Bhadra',[51,53,52]],['September to October','Asoj',[54]],['October to November','Kartik',[55,56,58,49]],
  ['November to December','Mangsir',[50,57]],['January','Poush to Magh',[70]],['February to March','Falgun',[62]],['March to April','Chaitra',[60]]
];
window.TOKHA_BISKA = [
  ['Last day of Chaitra','Morning bath at Baghdwar in Shivapuri, then on through Chandeshwori to Sapantirtha at night. In the evening the chariots of Sapan Vinayak, Chandeshwori and Masankali go out with music.'],
  ['Baisakh 1','Morning bath in the Sapantirtha pond. From about 6 pm the chariots tour the town, stopping at Yalagi Tole, Thalagi Tole and Bhutkhel.'],
  ['Baisakh 2','Morning tour and rituals at Bhutkhel. In the afternoon the living Ganesh Kumari arrives, followed by the Taleju puja and Sindoor Jatra. Hymns continue overnight.'],
  ['Baisakh 3','Sindoor Jatra from about 7 am. After the Taleju Guthi’s puja, most chariots go to the pond for purification. A second overnight vigil follows.'],
  ['Baisakh 4','Sindoor Jatra from about 6:30 am, then the final tour, when the deities return to their houses.'],
  ['Baisakh 5','The ceremonial pole is lowered in the early morning and the festival ends.']
];
