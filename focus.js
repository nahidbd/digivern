/* GovTec Monthly Focus.
   Each month GovTec picks one Country of the Month and one Sector of the Month and covers them in more depth.
   MONTHS lists every focus month, newest first. The first entry is the current month; older entries form the archive.
   To start a new month: add a new object at the top of MONTHS with the same shape, and tag that month's news items
   in data.js with the focus country id (field `country`) and the focus sector name (field `sector`).
   "[n]" in any text becomes a link to source n of that page (country sources and sector sources are numbered separately).
   Shape of country: {id (matches COUNTRIES in data.js), name, iso2 (for the flag), region, capital, lat, lon, bbox:[west,south,east,north],
     standfirst, facts:[[label,value]], factsNote, keynums:[{v,l,c}], charts:[...], body:[{h,p:[...]}], policy:{rows}, implementation:{rows},
     voices:[...], watch:[...], sources:[[title, publisher and date, url]]}
   Both country and sector take infographic:{...} (see analysis.js for block types).
   Shape of sector: {name, tag (SECTORS value in data.js), icon, standfirst, keynums, body, tracker:{cols,rows}, watch, sources}
   Sector icons: Agriculture 'agri', Education 'edu', Energy & climate 'energy', Fintech & payments 'pay', Government 'gov',
   Health 'health', Social protection 'social', Telecom 'telecom', Trade & business 'trade'.
   ORDER (editor's rule, 2 Dec 2026): from January 2027 the Country of the Month and Sector of the Month follow the Countries page
   and the Sectors page in alphabetical order, one step a month, wrapping round: month m (Jan 2027 = 0) uses country m mod 193 of
   COUNTRIES sorted by name A–Z and sector m mod 9 of SECTORS sorted A–Z. Jan 2027 Afghanistan + Agriculture, Feb Albania + Education,
   Mar Algeria + Energy & climate, Apr Andorra + Fintech & payments, May Angola + Government, Jun Antigua and Barbuda + Health,
   Jul Argentina + Social protection, Aug Armenia + Telecom, Sep Australia + Trade & business, Oct Austria + Agriculture, and so on. */
(function(){
const MONTHS = [
{
 "key": "2026-12",
 "label": "December 2026",
 "published": "2 Dec 2026",
 "country": {
  "id": "kenya",
  "name": "Kenya",
  "iso2": "ke",
  "region": "Africa",
  "capital": "Nairobi",
  "lat": -1.2921,
  "lon": 36.8219,
  "bbox": [
   33.9,
   -4.7,
   41.9,
   5
  ],
  "standfirst": "Kenya built the world’s best-known mobile money system and moved more than 20,000 government services onto one portal, eCitizen. In November 2026 that portal became the centre of a claimed breach of records on 32 million people, while bank-owned Pesalink began to compete with M-PESA in shops and the EU agreed a digital roadmap with Nairobi. This month GovTec looks at how far Kenya’s digital state has come, and what it now has to secure.",
  "facts": [
   [
    "Capital",
    "Nairobi"
   ],
   [
    "Coordinates of capital",
    "1.29° S, 36.82° E"
   ],
   [
    "Region",
    "East Africa (Indian Ocean coast)"
   ],
   [
    "Land borders",
    "Ethiopia, Somalia, South Sudan, Uganda, Tanzania"
   ],
   [
    "Area",
    "About 580,000 km²"
   ],
   [
    "Population",
    "47,564,296 (2019 census) [3]; 53.3 million (2025, KNBS) [4]"
   ],
   [
    "Official languages",
    "English and Swahili"
   ],
   [
    "Currency",
    "Kenyan shilling (KES)"
   ],
   [
    "Time zone",
    "East Africa Time, UTC+3"
   ],
   [
    "Internet domain · calling code",
    ".ke · +254"
   ],
   [
    "Independence",
    "12 December 1963"
   ]
  ],
  "factsNote": "Population from the 2019 census and KNBS’s 2026 Facts and Figures; other basic facts are general reference information.",
  "keynums": [
   {
    "v": "102 of 194",
    "l": "Kenya’s rank in the UN E-Government Development Index 2026 (score 0.676), up from 109th in 2024",
    "c": 1
   },
   {
    "v": "98.91 million",
    "l": "registered mobile money accounts, October 2026, with 585,717 active agents",
    "c": 5
   },
   {
    "v": "KSh 41.68 tn",
    "l": "moved through M-PESA in the year to March 2026, in 46.4 billion transactions",
    "c": 6
   },
   {
    "v": "20%",
    "l": "of 28,373 services onboarded to eCitizen were active at 30 June 2025, according to the Auditor General",
    "c": 13
   },
   {
    "v": "32.1 million",
    "l": "people whose records hackers claim to have taken from eCitizen (Nov 2026, unverified)",
    "c": 17
   },
   {
    "v": "37,000 km",
    "l": "of fibre laid by September 2026, against a 100,000 km target for 2027",
    "c": 27
   }
  ],
  "infographic": {
   "title": "How Kenya’s digital state fits together",
   "sub": "Mass-market payments and a single services portal, with security and inclusion now the weak links.",
   "blocks": [
    {
     "type": "flow",
     "title": "From identity to payment",
     "steps": [
      {
       "icon": "id",
       "label": "Maisha Namba and Maisha Card",
       "note": "Issued since 1 Nov 2023; court challenge continues",
       "c": [
        22,
        24
       ]
      },
      {
       "icon": "globe",
       "label": "eCitizen single portal",
       "note": "22,515 services and 13 million users (Nov 2024)",
       "c": [
        13
       ]
      },
      {
       "icon": "phone",
       "label": "M-PESA and mobile money",
       "note": "98.91 million registered accounts (Oct 2026)",
       "c": [
        5
       ]
      },
      {
       "icon": "transfer",
       "label": "Pesalink bank network",
       "note": "Till, Paybill and QR payments from Nov 2026",
       "c": [
        10
       ]
      },
      {
       "icon": "link",
       "status": "planned",
       "label": "National instant payment switch",
       "note": "Proposed in the draft National Payment System Policy (2026)",
       "c": [
        12
       ]
      }
     ]
    },
    {
     "type": "iconArray",
     "title": "Onboarded is not the same as used",
     "pct": 20,
     "icon": "check",
     "big": "20%",
     "label": "of the 28,373 services onboarded to eCitizen were active at 30 June 2025: 5,731 services, according to the Auditor General",
     "c": 13,
     "legend": [
      "Active",
      "Not active"
     ]
    },
    {
     "type": "stats",
     "title": "Security under pressure",
     "items": [
      {
       "icon": "shield",
       "v": "11.1 bn",
       "l": "cyber threat events detected in 2025/26, up 29% on 2024/25",
       "c": 32
      },
      {
       "icon": "alert",
       "v": "32.1 m",
       "l": "people in records hackers claim to have taken from eCitizen (unverified)",
       "c": 17
      },
      {
       "icon": "law",
       "v": "9,061",
       "l": "complaints received by the Data Protection Commissioner by January 2026",
       "c": 37
      }
     ]
    }
   ]
  },
  "charts": [
   {
    "title": "Kenya’s UN E-Government rank, 2014–2026",
    "sub": "Rank among countries assessed (193 UN member states; 194 countries in 2026); a lower number is better",
    "type": "bar",
    "fmt": "int",
    "rows": [
     [
      "2014",
      119
     ],
     [
      "2016",
      119
     ],
     [
      "2018",
      122
     ],
     [
      "2020",
      116
     ],
     [
      "2022",
      113
     ],
     [
      "2024",
      109
     ],
     [
      "2026",
      102,
      "hl"
     ]
    ],
    "c": [
     2,
     1
    ]
   },
   {
    "title": "Registered mobile money accounts in Kenya, 2019–2025",
    "sub": "Millions, December of each year",
    "type": "bar",
    "fmt": "dec",
    "rows": [
     [
      "2019",
      58.36
     ],
     [
      "2020",
      66.01
     ],
     [
      "2021",
      68.03
     ],
     [
      "2022",
      73.12
     ],
     [
      "2023",
      77.26
     ],
     [
      "2024",
      82.43
     ],
     [
      "2025",
      89.46,
      "hl"
     ]
    ],
    "c": [
     5
    ]
   }
  ],
  "body": [
   {
    "h": "Why Kenya, why now",
    "p": [
     "Kenya is the country most often cited as proof that digital finance can reach poor households, and it has spent the past four years trying to do the same for government services. Its UN E-Government Development Index score rose from 0.381 in 2014 to 0.631 in 2024 [2], and in the 2026 survey it climbed seven places to 102nd of 194, with a score of 0.676 [1]. In 2014 it also ranked 33rd in the world for e-participation [2].",
     "November 2026 brought three signals at once. A group calling itself ByteToBreach began leaking records it says come from eCitizen, the government’s single services portal [17]. Bank-owned Pesalink started taking till, Paybill and QR payments in shops, the market M-PESA dominates [10]. And Kenya and the EU adopted a joint digital roadmap at the EU–Kenya Digital Dialogue in Brussels on 23–24 November, covering digital public infrastructure, AI, data protection, online safety and digital trade [42]."
    ]
   },
   {
    "h": "Background: from M-PESA to a digital master plan",
    "p": [
     "Kenya’s digital economy grew from payments outward. Mobile money accounts rose from 58.36 million in December 2019 to 89.46 million in December 2025, and to 98.91 million in October 2026 [5]. KNBS counts 96.30 mobile money subscriptions per 100 inhabitants in 2025 [4].",
     "The state followed with a plan. The National Digital Master Plan 2022–2032, unveiled in April 2022, set out flagship projects on infrastructure, services, skills and innovation [41]. In April 2023 the World Bank approved US$390 million for the Kenya Digital Economy Acceleration Project, with targets including 100,000 km of fibre, 80% of public services digitised and broadband for more than 70% of people in rural and underserved areas [30]. The Data Protection Act came into force in November 2019 and created the Office of the Data Protection Commissioner [36]."
    ]
   },
   {
    "h": "eCitizen: one portal, uneven depth",
    "p": [
     "eCitizen grew from about 350 services in 2022 to 22,515 services and 13 million users in November 2024, the President said; monthly collections rose from Sh1.45 billion in 2022 to Sh8.2 billion in 2025, according to the draft 2026 Budget Policy Statement cited by The Star [13]. The Auditor General gives a sharper picture: 28,373 services had been onboarded by 30 June 2025, but only 5,731, or 20%, were active [13].",
     "The ICT Cabinet Secretary, William Kabogo, said in June 2026 that of about 6,000 government services assessed, only 12% were fully digital, 30% partly digital and 58% mainly manual [14]. Huduma Centres, where people get services in person, recorded 14.1 million visits in the year to June 2025, up from 13.5 million [44]. Courts have also limited what the portal can charge: the state lost an appeal to keep fees that judges found unauthorised [20], after users complained of an extra Ksh100 on invoices [21]."
    ]
   },
   {
    "h": "The November breach",
    "p": [
     "The State Department for Immigration and Citizen Services acknowledged reports of unauthorised access to eCitizen user data on 24 November 2026, advised users to change their passwords and promised updates [15][16]. ByteToBreach had made its claim on 22 November [15]. Files reviewed by the Nation hold records of 32,128,394 people, including passport scans, ID numbers, KRA tax PINs, fingerprints and Social Health Authority digital health IDs, ID Tech reported; logs cited in the reports suggest access on 15 November through an electronic ID-check database [17]. No further official update had been issued by 29 November, after the 72-hour window in which the Data Protection Act requires controllers to notify the Data Commissioner [15]. Observers have also warned that some screenshots may be staged or recycled [15]. Experts quoted by Business Daily warn of extortion, phishing and attempts to trick people into sharing PINs and one-time codes [18].",
     "Separately, on 28 November the High Court ordered the preservation of eCitizen transaction records in a petition over Sh9.4 billion in flagged transactions, with a hearing on 16 December [19]."
    ]
   },
   {
    "h": "Identity: a new number, an old dispute",
    "p": [
     "Maisha Namba, a lifelong unique identifier, and the chip-based Maisha Card have been issued since 1 November 2023 [22]; the last official count GovTec has found is 972,630 cards by September 2024 [23]. Since 2026 newborns registered through the electronic birth notification system receive the identifier at birth: more than 270,000 in the first two months [26]. The state is also trying to clear a backlog of 557,930 uncollected IDs before the 2027 election [25].",
     "The rollout is still before the High Court. Haki na Sheria Initiative and others ask for published data protection and human rights impact assessments; expert witnesses told the court that about 5 million Kenyans lack ID and that the system assumes everyone can prove they are Kenyan [24]."
    ]
   },
   {
    "h": "What the data shows: payments",
    "p": [
     "M-PESA moved KSh41.68 trillion in the year to March 2026, up 8.9%, in 46.4 billion transactions, up 25.1% [6]. In the half year to September 2026 its revenue passed KSh100 billion for the first time, chargeable transactions rose 48.2% to 12.9 billion and merchants rose 90.3% to 4.5 million [7].",
     "Competition is building through the banks. Pesalink, the bank-owned interbank network, reports more than KSh1.1 trillion a year, more than 3 million active users and over 80 member institutions, and was rated ‘basic inclusivity’ in AfricaNenda’s 2026 instant payments report [9]. The draft National Payment System Policy and Bill, published in September 2026, would let the Central Bank order interoperability, license payment-initiation and account-information services and set minimum capital rules [11]; the policy says the government will develop a national instant payment switch, without a timeline [12].",
     "GovTec calculation: registered mobile money accounts grew by an average of about 7% a year between December 2019 and December 2025 (58.36 million to 89.46 million) [5]. Registered accounts already exceed the 2025 population of 53.3 million [4], because many people hold more than one."
    ]
   },
   {
    "h": "Infrastructure, security and AI",
    "p": [
     "About 37,000 km of the planned 100,000 km of fibre had been laid by September 2026, funded partly through the Universal Service Fund [27]; the Nation reports that the plan is behind schedule [28]. At Konza Technopolis the National Data Centre is operational, while completion of the convention centre has slowed for lack of funding [29]. The World Bank project had disbursed US$32 million, 8.2%, by its February 2026 mid-term review, according to Rio Times, which also reports a downgrade to moderately unsatisfactory [31].",
     "The Communications Authority’s National KE-CIRT/CC detected 11.12 billion cyber threat events in 2025/26, up 29% [32], and about 2.7 billion in July–September 2026 [33]. The Computer Misuse and Cybercrimes (Amendment) Act 2025 came into force on 4 November 2025 [34], and the board of a new National Cybersecurity Agency was inaugurated on 2 November 2026 [35]. The Data Commissioner had received 9,061 complaints and issued 20 penalty notices by January 2026 [37]; Lydia Chelagat was nominated in November to succeed the first commissioner [38]. Kenya’s AI Strategy 2025–2030 was launched in March 2025 [39], but the Senate ICT Committee rejected a private AI bill in October 2026 and asked the government to finish its AI policy first [40]."
    ]
   },
   {
    "h": "GovTec’s assessment",
    "p": [
     "Kenya has scale that few countries match: near-universal mobile money, a single portal that collects billions of shillings a month and a fast-rising UN ranking. The weak links are depth and trust. Most services are still mainly manual, many onboarded services are not used, the ID rollout is contested in court, and the eCitizen breach has been met with weeks of official silence. GovTec’s view is that the next test is not adding services but securing and explaining the ones that exist: a published incident report, faster breach notification and an independent review of how identity data flows between eCitizen, the ID system and the Social Health Authority.",
     "The link to this month’s sector is direct. Kenya’s payment rails are moving from one dominant private wallet towards bank and central bank interoperability; whether the national instant payment switch is built, and on what terms, will shape costs for millions of small merchants. See the Fintech & payments sector page for how other countries are approaching the same choice."
    ]
   }
  ],
  "policy": {
   "rows": [
    [
     "National Digital Master Plan 2022–2032",
     "2022",
     "Ten-year plan for digital infrastructure, services, skills and innovation [41]",
     "In implementation"
    ],
    [
     "Data Protection Act, No. 24 of 2019",
     "2019",
     "Created the Data Commissioner; breach notification within 72 hours [36][15]",
     "In force since 25 Nov 2019; 9,061 complaints by Jan 2026 [37]"
    ],
    [
     "Computer Misuse and Cybercrimes (Amendment) Act 2025",
     "2025",
     "Adds identity-theft offence and court-ordered takedowns and site blocking [34]",
     "In force since 4 Nov 2025"
    ],
    [
     "National Cybersecurity Agency",
     "2026",
     "Central cyber regulator and operations centre [35]",
     "Board inaugurated Nov 2026"
    ],
    [
     "Kenya Artificial Intelligence Strategy 2025–2030",
     "2025",
     "Infrastructure, data and AI governance, research and innovation [39]",
     "Launched Mar 2025; AI bill rejected by Senate committee Oct 2026 [40]"
    ],
    [
     "Draft National Payment System Policy and Bill 2026",
     "2026",
     "Interoperability powers for the Central Bank, open-finance licences, a national instant payment switch [11][12]",
     "Public consultation closed Oct 2026"
    ],
    [
     "Government Interoperability Framework, 3rd edition",
     "2026",
     "Federated integration platform for ministries, counties and agencies [45]",
     "Published Feb 2026"
    ]
   ]
  },
  "implementation": {
   "rows": [
    [
     "eCitizen service onboarding",
     "Ongoing",
     "on track",
     "28,373 services onboarded by Jun 2025 [13]"
    ],
    [
     "eCitizen services actually in use",
     "Ongoing",
     "delayed",
     "Only 5,731 (20%) active at Jun 2025 [13]; 58% of services mainly manual [14]"
    ],
    [
     "Maisha Card issuance",
     "Since 1 Nov 2023",
     "unclear",
     "972,630 cards by Sep 2024; no recent official total; court case pending [23][24]"
    ],
    [
     "Birth registration linked to Maisha Namba",
     "2026",
     "on track",
     "270,000+ newborns in two months [26]"
    ],
    [
     "100,000 km fibre network",
     "2027",
     "delayed",
     "About 37,000 km by Sep 2026 [27][28]"
    ],
    [
     "World Bank Digital Economy Acceleration Project",
     "Closes Oct 2028",
     "delayed",
     "US$32 m (8.2%) disbursed by Feb 2026, per Rio Times [31]"
    ],
    [
     "National instant payment switch",
     "No date",
     "not started",
     "Proposed in the 2026 draft policy [12]"
    ],
    [
     "eCitizen breach response",
     "From 24 Nov 2026",
     "unclear",
     "Notice issued; no follow-up by 29 Nov [15]"
    ]
   ]
  },
  "voices": [
   {
    "who": "William Ruto, President of Kenya (Nov 2024)",
    "group": "Government",
    "stance": "support",
    "view": "“E-citizen currently hosts 22,515 services of a thriving community of 13 million users.”",
    "c": 13
   },
   {
    "who": "William Kabogo, Cabinet Secretary for ICT and the Digital Economy",
    "group": "Government",
    "stance": "support",
    "view": "“Already, we’ve laid down 37,000 kilometres, and it is still ongoing.”",
    "c": 28
   },
   {
    "who": "State Department for Immigration and Citizen Services (24 Nov 2026)",
    "group": "Government",
    "stance": "mixed",
    "view": "“Protecting the personal data entrusted to the State Department is a priority”; users were told to change their passwords.",
    "c": 16
   },
   {
    "who": "Peter Ndegwa, CEO, Safaricom",
    "group": "Industry",
    "stance": "support",
    "view": "“We are growing customers, we are growing usage.”",
    "c": 8
   },
   {
    "who": "Gituku Kirika, CEO, IPSL (Pesalink)",
    "group": "Industry",
    "stance": "support",
    "view": "About half of Pesalink payments already start or end at a business, which is why it is moving into shop payments.",
    "c": 10
   },
   {
    "who": "Irũngũ Houghton, human rights advocate",
    "group": "Civil society",
    "stance": "concern",
    "view": "Password resets do not address the permanent risk of exposed identity documents.",
    "c": 15
   },
   {
    "who": "Sharlene Muthuri, Amnesty International Kenya (writing in her own capacity)",
    "group": "Civil society",
    "stance": "concern",
    "view": "“The warning had already been formally tabled in Parliament before the attack occurred.”",
    "c": 43
   },
   {
    "who": "Tom Fisher, Privacy International (expert witness)",
    "group": "Expert",
    "stance": "concern",
    "view": "“You can change your password, but you cannot change your biometrics.”",
    "c": 24
   },
   {
    "who": "Keith Hansen, World Bank Country Director (2023)",
    "group": "Development partner",
    "stance": "support",
    "view": "Broader access to digital technologies and services is a cross-cutting path to faster growth.",
    "c": 30
   },
   {
    "who": "eCitizen user quoted by Kenyans.co.ke",
    "group": "Users",
    "stance": "concern",
    "view": "“Tell me why I am paying an extra Ksh100 other than the stated invoice amount?”",
    "c": 21
   }
  ],
  "watch": [
   "Any official incident report on the eCitizen breach and whether the Data Commissioner opens an investigation [15].",
   "The High Court hearing on eCitizen records on 16 December 2026 [19].",
   "Whether the National Payment System Bill goes to Parliament and when a national instant payment switch is scheduled [11][12].",
   "How fast Pesalink’s merchant payments spread beyond the first supermarket chain [10].",
   "Vetting of the new Data Commissioner and the start of the National Cybersecurity Agency’s management [38][35].",
   "A ruling in the Maisha Namba petition [24].",
   "Projects under the EU–Kenya digital roadmap and the pending EU data adequacy decision [42]."
  ],
  "sources": [
   [
    "United Nations E-Government Survey 2026, annex: EGDI 2026 by countries",
    "UN DESA, 2026",
    "https://desapublications.un.org/file/23141/download"
   ],
   [
    "Kenya country data",
    "UN E-Government Knowledgebase, UN DESA",
    "https://publicadministration.un.org/egovkb/en-us/Data/Country-Information/id/88-Kenya"
   ],
   [
    "2019 Kenya Population and Housing Census results",
    "Kenya National Bureau of Statistics",
    "https://www.knbs.or.ke/2019-kenya-population-and-housing-census-results/"
   ],
   [
    "2026 Facts and Figures",
    "Kenya National Bureau of Statistics, Apr 2026",
    "https://www.knbs.or.ke/wp-content/uploads/2026/04/2026-Facts-and-Figures.pdf"
   ],
   [
    "Mobile payments statistics",
    "Central Bank of Kenya",
    "https://www.centralbank.go.ke/?p=578"
   ],
   [
    "Safaricom FY26 results: M-PESA explained",
    "tech-ish, 7 May 2026",
    "https://tech-ish.com/2026/05/07/safaricom-fy26-mpesa-results-explained/"
   ],
   [
    "M-PESA transactions surge 48% as revenue crosses Sh100 billion",
    "TechTrendsKE, 5 Nov 2026",
    "https://techtrendske.co.ke/2026/11/05/mpesa-transaction-revenue-growth/"
   ],
   [
    "Safaricom earnings hit Ksh.58.2B as M-Pesa revenue crosses Ksh.100B",
    "Citizen Digital, 6 Nov 2026",
    "https://citizen.digital/article/safaricom-earnings-hit-ksh582b-as-m-pesa-revenue-crosses-ksh100b-n393406"
   ],
   [
    "Pesalink attains basic inclusivity status as Kenya advances payment interoperability",
    "HapaKenya, 25 Nov 2026",
    "https://hapakenya.com/2026/11/25/pesalink-attains-basic-inclusivity-status-as-kenya-advances-payment-interoperability/"
   ],
   [
    "Pesalink takes on Lipa na M-PESA with till numbers, starting at Quickmart",
    "tech-ish, 24 Nov 2026",
    "https://tech-ish.com/2026/11/24/pesalink-takes-on-lipa-na-m-pesa-with-till-numbers-starting-at-quickmart/"
   ],
   [
    "Draft National Payment System Policy and National Payment System Bill, 2026",
    "Central Bank of Kenya, 21 Sep 2026",
    "https://www.centralbank.go.ke/2026/09/21/draft-national-payment-system-policy-and-national-payment-system-bill-2026/"
   ],
   [
    "CBK moves to make bank and mobile money transfers cheaper",
    "Kenyans.co.ke, 1 Oct 2026",
    "https://kenyans.co.ke/news/127491-cbk-moves-make-bank-and-mobile-money-transfers-cheaper"
   ],
   [
    "Ruto@Four: how eCitizen has transformed public services",
    "The Star, 4 Sep 2026",
    "https://www.the-star.co.ke/news/2026-09-04-ruto-at-four-how-ecitizen-has-transformed-public-services"
   ],
   [
    "Kabogo: 58 per cent of government services not digitised",
    "The Standard, 4 Jun 2026",
    "https://www.standardmedia.co.ke/national/article/2001549478/kabogo58-percent-of-government-services-not-digitised"
   ],
   [
    "Kenyan government remains silent on alleged 32 million eCitizen ID leak",
    "HapaKenya, 29 Nov 2026",
    "https://hapakenya.com/2026/11/29/kenyan-government-remains-silent-on-alleged-32-million-ecitizen-id-leak/"
   ],
   [
    "Government issues urgent warning to Kenyans over account security",
    "Nairobi Wire, 25 Nov 2026",
    "https://nairobiwire.com/2026/11/change-ecitizen-password-reported-data-breach-government-warns.html"
   ],
   [
    "Hackers leak Kenyan eCitizen records, including fingerprints, after claimed breach",
    "ID Tech, 30 Nov 2026",
    "https://idtechwire.com/hackers-leak-kenyan-ecitizen-records-including-fingerprints-after-claimed-breach/"
   ],
   [
    "eCitizen hack puts 32 million Kenyans at risk of extortion",
    "Business Daily, 29 Nov 2026",
    "https://businessdailyafrica.com/bd/corporate/technology/ecitizen-hack-puts-32-million-kenyans-at-risk-of-extortion-5688792"
   ],
   [
    "Court orders preservation of eCitizen records amid questions over Sh9.4b",
    "The Standard, 28 Nov 2026",
    "https://www.standardmedia.co.ke/crime-and-justice/article/2001563229/court-orders-preservation-of-ecitizen-records-amid-questions-over-sh94b"
   ],
   [
    "Win for Kenyans as state loses bid to keep unlawful e-Citizen fees",
    "The Standard, 22 Nov 2025",
    "https://www.standardmedia.co.ke/business/amp/crime-and-justice/article/2001534751/win-for-kenyans-as-state-loses-bid-to-keep-unlawful-e-citizen-fees"
   ],
   [
    "Outcry as Kenyans flag extra Ksh100 charge on eCitizen when paying for services",
    "Kenyans.co.ke, 3 Sep 2025",
    "https://www.kenyans.co.ke/news/115905-outcry-kenyans-flag-extra-ksh100-charge-ecitizen-when-paying-services"
   ],
   [
    "Kenyans to receive Maisha cards from November 1",
    "The Standard, 1 Nov 2023",
    "https://www.standardmedia.co.ke/sports/amp/national/article/2001484507/kenyans-to-receive-maisha-cards-from-november-1"
   ],
   [
    "New IDs will be valid for 10 years due to microchip; 972,630 Maisha Cards issued",
    "Nation",
    "https://nation.africa/kenya/news/new-ids-will-be-valid-for-10-years-due-to-microchip-state-4698712"
   ],
   [
    "Kenyan citizens who struggle to obtain IDs still blocked from enrolling to Maisha Namba, court told",
    "Namati, 2 Apr 2025",
    "https://namati.org/news-stories/kenyan-citizens-who-struggle-to-obtain-ids-still-blocked-from-enrolling-to-digital-id-maisha-namba-court-told/"
   ],
   [
    "State turns to chiefs to trace owners of 557,930 uncollected IDs ahead of 2027 polls",
    "The Star, 7 Nov 2026",
    "https://www.the-star.co.ke/news/2026-11-07-state-grapples-with-557930-uncollected-ids-ahead-of-2027-polls"
   ],
   [
    "Kenya’s digital birth registration platform enrols 270k newborns in two months",
    "Biometric Update, 21 Sep 2026",
    "https://www.biometricupdate.com/202609/kenyas-digital-birth-registration-platform-enrols-270k-newborns-in-two-months"
   ],
   [
    "Kenya fiber optic network expansion",
    "Techweez, 27 Oct 2026",
    "https://techweez.com/2026/10/27/kenya-fiber-optic-network-expansion/"
   ],
   [
    "Ruto’s 100,000km fibre optic network plan falters",
    "Nation, 2026",
    "https://nation.africa/kenya/business/ruto-s-100-000km-fibre-optic-network-plan-falters-5580286"
   ],
   [
    "Konza Technopolis records major progress as Silicon Savannah takes shape",
    "Kenya News Agency, 12 Aug 2026",
    "https://www.kenyanews.go.ke/konza-technopolis-records-major-progress-as-silicon-savannah-takes-shape/"
   ],
   [
    "Kenya, AFE and the World Bank Group provide a $390 million boost to the digital economy",
    "World Bank, 5 Apr 2023",
    "https://www.worldbank.org/en/news/press-release/2023/04/05/kenya-afe-and-the-world-bank-group-provide-a-390-million-boost-the-digital-economy"
   ],
   [
    "Kenya digital economy project disbursement 2026",
    "Rio Times, 16 Sep 2026",
    "https://www.riotimesonline.com/kenya-digital-economy-project-disbursement-2026/"
   ],
   [
    "Kenya records 11.1 billion cyber threats in 2025/26 financial year: CA report",
    "Kenyans.co.ke, 26 Sep 2026",
    "https://www.kenyans.co.ke/news/127374-kenya-records-111-billion-cyber-threats-202526-financial-year-ca-report"
   ],
   [
    "Kenya records 2.7 billion cyber threat events in three months",
    "Techweez, 26 Oct 2026",
    "https://techweez.com/2026/10/26/kenya-cyber-threats-q3-2026/"
   ],
   [
    "Computer Misuse and Cybercrimes (Amendment) Act 2025 enters into force",
    "Digital Policy Alert",
    "https://digitalpolicyalert.org/event/34689-computer-misuse-and-cybercrimes-amendment-act-2025-enters-into-force"
   ],
   [
    "Murkomen inaugurates board to tighten Kenya’s cybersecurity",
    "The Star, 2 Nov 2026",
    "https://www.the-star.co.ke/news/2026-11-02-murkomen-inaugurates-board-to-tighten-kenyas-cybersecurity"
   ],
   [
    "The Data Protection Act, No. 24 of 2019",
    "Office of the Data Protection Commissioner",
    "https://www.odpc.go.ke/wp-content/uploads/2024/02/TheDataProtectionAct__No24of2019.pdf"
   ],
   [
    "ODPC issues 184 compensation orders to data protection complainants",
    "Capital FM, Jan 2026",
    "https://www.capitalfm.co.ke/business/2026/01/odpc-issues-184-compensation-orders-to-data-protection-complainants"
   ],
   [
    "Lydia Chelagat nominated as Kenya’s Data Commissioner to succeed Immaculate Kassait",
    "Techweez, 9 Nov 2026",
    "https://techweez.com/2026/11/09/chelagat-nominated-data-commissioner/"
   ],
   [
    "Kenya’s Artificial Intelligence (AI) Strategy 2025–2030 launched at KICC, Nairobi",
    "Ministry of Information, Communications and the Digital Economy",
    "https://ict.go.ke/kenyas-artificial-intelligence-ai-strategy-2025-2030-launched-kicc-nairobi"
   ],
   [
    "Senate committee shoots down Nyamu’s Bill on AI",
    "The Star, 15 Oct 2026",
    "https://www.the-star.co.ke/news/2026-10-15-senate-committee-shoots-down-nyamus-bill-on-ai"
   ],
   [
    "Ten-year National Digital Master Plan unveiled",
    "Kenya News Agency, 12 Apr 2022",
    "https://www.kenyanews.go.ke/ten-year-national-digital-master-plan-unveiled/"
   ],
   [
    "Kenya, EU pursue digital ID interoperability under new DPI collaboration",
    "Biometric Update, 26 Nov 2026",
    "https://www.biometricupdate.com/202611/kenya-eu-pursue-digital-id-interoperability-under-new-dpi-collaboration"
   ],
   [
    "Data breaches expose more than systems, they expose accountability failures",
    "Amnesty International Kenya, 11 Aug 2026",
    "https://www.amnestykenya.org/data-breaches-expose-more-than-systems-they-expose-accountability-failures/"
   ],
   [
    "Huduma Centre visits hit 14.1m as Kenyans stick to in-person services",
    "Business Daily, 14 Jan 2026",
    "https://www.mwanaspoti.co.tz/bd/economy/huduma-centre-visits-hit-14-1m-kenyans-stick-in-person-services-5326544"
   ],
   [
    "Government Interoperability Framework, 3rd edition",
    "ICT Authority, Feb 2026",
    "https://cms.icta.go.ke/sites/default/files/2026-05/v3.0_Government%20Interoperability%20Framework%20(GIF).pdf"
   ]
  ]
 },
 "sector": {
  "name": "Fintech & payments",
  "tag": "Fintech & payments",
  "icon": "pay",
  "standfirst": "Payments have become public infrastructure. Central banks now run or mandate instant payment systems, link them across borders and plan digital currencies, while mobile money moves more than US$2 trillion a year. This month GovTec follows payments as a question of public policy: who builds the rails, who can compete on them, and how they stay up when they are attacked.",
  "keynums": [
   {
    "v": "79%",
    "l": "of adults worldwide have an account, up from 51% in 2011 (Global Findex 2025)",
    "c": 1
   },
   {
    "v": "US$2 tn+",
    "l": "moved through mobile money in 2025, across 2.3 billion registered accounts",
    "c": 4
   },
   {
    "v": "79.8 bn",
    "l": "Pix transactions in Brazil in 2025, worth R$35.3 trillion",
    "c": 10
   },
   {
    "v": "24.72 bn",
    "l": "UPI transactions in India in November 2026 alone",
    "c": 13
   },
   {
    "v": "91%",
    "l": "of 93 central banks surveyed by the BIS are exploring a central bank digital currency",
    "c": 5
   },
   {
    "v": "71.4 bn",
    "l": "transactions worth US$1.8 trillion through Africa’s instant payment systems in 2025",
    "c": 6
   }
  ],
  "infographic": {
   "title": "Payments as public infrastructure",
   "sub": "Rapid growth in use, with concentration and resilience as the open questions.",
   "blocks": [
    {
     "type": "stats",
     "title": "The scale of digital payments",
     "items": [
      {
       "icon": "person",
       "v": "79%",
       "l": "of adults worldwide have an account (2024 data)",
       "c": 1
      },
      {
       "icon": "phone",
       "v": "593 m",
       "l": "mobile money accounts active in a 30-day period, up 15% in 2025",
       "c": 4
      },
      {
       "icon": "transfer",
       "v": "61%",
       "l": "of adults in low- and middle-income countries made or received a digital payment",
       "c": 2
      },
      {
       "icon": "bank",
       "v": "85 of 93",
       "l": "central banks surveyed are exploring a retail or wholesale CBDC",
       "c": 5
      }
     ]
    },
    {
     "type": "iconArray",
     "title": "Registered is not active",
     "pct": 25.7,
     "icon": "phone",
     "big": "25.7%",
     "label": "of registered mobile money accounts were used in a typical month of 2025; almost three-quarters were inactive",
     "c": 4,
     "legend": [
      "Active in the month",
      "Inactive"
     ]
    },
    {
     "type": "meters",
     "title": "What 25 central banks told OMFIF and G+D (Dec 2026)",
     "items": [
      {
       "label": "Say offline payment capability needs public intervention",
       "pct": 71
      },
      {
       "label": "Estimate the top three private providers handle over 75% of volume",
       "pct": 57
      },
      {
       "label": "Fear declining use of public money could weaken its role as an anchor",
       "pct": 56
      },
      {
       "label": "Are somewhat concerned that stablecoins could displace the domestic currency",
       "pct": 40
      }
     ],
     "c": [
      8
     ]
    },
    {
     "type": "compare",
     "title": "Brazil’s Pix: transactions a year (billion)",
     "items": [
      {
       "label": "2021",
       "v": 9.4,
       "text": "9.4 bn",
       "icon": "chart"
      },
      {
       "label": "2022",
       "v": 24,
       "text": "24.0 bn",
       "icon": "chart"
      },
      {
       "label": "2023",
       "v": 41.7,
       "text": "41.7 bn",
       "icon": "chart"
      },
      {
       "label": "2024",
       "v": 63.4,
       "text": "63.4 bn",
       "icon": "chart"
      },
      {
       "label": "2025",
       "v": 79.8,
       "text": "79.8 bn",
       "icon": "chart",
       "hl": true
      }
     ],
     "c": [
      10
     ],
     "note": "GovTec calculation: Pix transactions rose about 8.5 times between 2021 and 2025."
    }
   ]
  },
  "body": [
   {
    "h": "Why payments are a governance topic",
    "p": [
     "For most people in low- and middle-income countries, the first digital public service they use is a payment. In those countries 61% of adults, or 82% of account owners, made or received a digital payment in 2024, up 27 percentage points since 2014 [2]. Three-quarters of people receiving government payments, and half of wage earners, receive the money into an account [1]. Yet 1.3 billion adults still lack access to financial services, about 900 million of whom have a mobile phone [1], and 300 million adults have accounts they do not use [3].",
     "Governments shape payments in three ways: by building rails themselves, as Brazil and India did; by setting rules that force private systems to connect; and by planning public money in digital form. Each of these was in the news in November 2026."
    ]
   },
   {
    "h": "Public instant payment systems",
    "p": [
     "Brazil’s central bank says Pix has become essential public digital infrastructure. It handled 79.8 billion transactions worth R$35.3 trillion in 2025, up from 9.4 billion in 2021 [10]; from January to October 2026 it processed 76 billion transactions, 17.6% more than a year earlier, and set a daily record of 319.7 million on 6 November [11]. India’s UPI processed 24.72 billion transactions worth ₹31.13 lakh crore in November 2026 alone, a record 824 million a day [13].",
     "In Africa, 39 instant payment systems serve 43 countries, but only Nigeria’s NIP is rated mature; 23 countries, home to 56% of the continent’s adults, have access to progressed or mature systems [7]. Together the continent’s systems handled 71.4 billion transactions worth US$1.8 trillion in 2025 [6]. In Europe, the Instant Payments Regulation required euro-area banks to receive instant transfers from January 2025 and send them, with payee verification, from October 2025; non-euro member states follow in 2027 [16]."
    ]
   },
   {
    "h": "Mobile money: big, but often idle",
    "p": [
     "Mobile money passed US$2 trillion in transactions in 2025. It took 20 years to reach US$1 trillion and four more to double [4]. There are 2.3 billion registered accounts, but in a typical month only 25.7% are used [4]. In Sub-Saharan Africa 40% of adults now have a mobile money account, up from 27% in 2021 [2].",
     "Kenya, this month’s focus country, shows the model at full scale: M-PESA moved KSh41.68 trillion in the year to March 2026, in 46.4 billion transactions [27]. It also shows the next stage. Bank-owned Pesalink started taking till, Paybill and QR payments in November 2026 [28], and Kenya’s draft payment law would give the central bank power to order interoperability [29]. Ghana recorded GH¢518.4 billion in mobile money transactions in 2025 [24]."
    ]
   },
   {
    "h": "Fraud, outages and cyberattacks",
    "p": [
     "As payments become instant, so does fraud. UK Finance reports £1.28 billion of payment fraud losses in 2025, including £576.4 million of authorised push payment fraud, up 19%; 66% of those cases started online [9]. Central banks are responding with design changes: Brazil plans a real-time fraud score for every Pix payment in 2027 [12], and the Reserve Bank of India has proposed a ‘stop switch’ and optional approval by a trusted person [15].",
     "Resilience is the other concern. On 29 November 2026 the Bank of Ghana temporarily lowered mobile money and bank transaction limits after cyberattacks on financial firms [25]. In a survey of 25 central banks published on 1 December by OMFIF with Giesecke+Devrient, more than 70% said a 24-hour outage of the largest payment provider would be a critical or significant threat to financial stability, and 71% said offline payment capability needs public intervention [8]."
    ]
   },
   {
    "h": "Across borders and in public money",
    "p": [
     "Regional links are multiplying. Project Nexus, which will connect the instant payment systems of India, Malaysia, the Philippines, Singapore and Thailand, appointed a technical operator in February 2026 and aims to go live in 2027 [19][20]. The Pan-African Payment and Settlement System connects 24 central banks and more than 200 commercial banks and payment providers [21]. In November, ASEAN+3 agreed to set up a working group on cross-border payments [22], and four Central Asian states and Azerbaijan backed linking their national QR systems [23].",
     "On public money, 91% of 93 central banks surveyed by the BIS are exploring a retail or wholesale digital currency [5]. The ECB’s Piero Cipollone said on 1 December that a digital euro could launch in 2029 if legislation is in place by the end of 2026, with a pilot for about 40,000 Eurosystem staff from September 2027 [17]. Consumer group BEUC wants it built as a public, cash-like payment method [18]."
    ]
   },
   {
    "h": "What people say",
    "p": [
     "GSMA Director General Vivek Badrinath says adoption and regular use of mobile money are surging, and “value is scaling even faster than volume” [4]. For the ECB, Piero Cipollone stresses that the central bank is “not a commercial entity that measures success by market share” [17]. UK Finance’s Ruth Ray says fraud “operates on an industrial scale” and that banks “cannot be the only line of defence” [9].",
     "Users and merchants are not all convinced. In Karachi, trader leader Atiq Mir says merchants, shopkeepers and customers remain hesitant about merchant QR payments [30]. In Johannesburg, fruit seller Given Zulu told TechCabal: “With cash, I can go buy stock immediately”, and a vegetable seller said scams made her distrust e-wallets [31]."
    ]
   },
   {
    "h": "GovTec’s assessment",
    "p": [
     "The strongest results in digital payments have come where the public sector built or mandated open rails and let private firms compete on top, as in Brazil and India. Where one private wallet dominates, regulators are now trying to open the market after the fact, as Kenya’s draft payment law shows. Two risks need more attention than they get. Concentration: OMFIF’s survey found 57% of central banks estimate that three private providers handle more than 75% of volume [8]. And dependence: when a country runs its daily commerce on digital rails, an outage or attack becomes a matter of public order, as Ghana saw in late November. Offline options, fraud controls built into the rails and clear rules on liability belong in payment policy from the start."
    ]
   }
  ],
  "tracker": {
   "title": "Who is doing what",
   "cols": [
    "Country or bloc",
    "Initiative",
    "Scale or stage",
    "Status"
   ],
   "rows": [
    [
     "Brazil",
     "Pix (Banco Central do Brasil)",
     "79.8 bn transactions in 2025; 76 bn Jan–Oct 2026 [10][11]",
     "Live; fraud score planned for 2027 [12]"
    ],
    [
     "India",
     "UPI (NPCI)",
     "24.72 bn transactions in Nov 2026 [13]",
     "Live; 30% market-share cap deadline under review [14]"
    ],
    [
     "Kenya",
     "M-PESA and Pesalink",
     "M-PESA KSh41.68 tn a year; Pesalink in shops from Nov 2026 [27][28]",
     "Live; national instant switch proposed"
    ],
    [
     "Nigeria",
     "NIBSS Instant Payment (NIP)",
     "Africa’s only mature instant payment system [7]",
     "Live"
    ],
    [
     "Ghana",
     "Mobile money",
     "GH¢518.4 bn in 2025 [24]",
     "Limits cut after cyberattacks, Nov 2026 [25]"
    ],
    [
     "Bangladesh",
     "Bangla QR",
     "Nearly 3 million merchants; daily value Tk110.38 crore (Aug 2026) [26]",
     "Scaling"
    ],
    [
     "Euro area",
     "Instant Payments Regulation and digital euro",
     "Banks sending instant payments since Oct 2025; digital euro pilot from Sep 2027 [16][17]",
     "Phasing in; launch possible in 2029"
    ],
    [
     "India, Malaysia, Philippines, Singapore, Thailand",
     "Project Nexus",
     "Technical operator appointed Feb 2026 [19]",
     "Go-live planned 2027 [20]"
    ],
    [
     "Africa",
     "PAPSS",
     "24 central banks and 200+ banks and payment providers [21]",
     "Expanding"
    ],
    [
     "ASEAN+3",
     "Cross-border payments working group",
     "Agreed 26 Nov 2026 [22]",
     "Being set up"
    ],
    [
     "Central Asia and Azerbaijan",
     "Linking national QR payment systems",
     "Five central banks backed a plan, Nov 2026 [23]",
     "Planning"
    ]
   ]
  },
  "watch": [
   "Whether NPCI extends the 31 December 2026 deadline for its UPI market-share cap [14].",
   "EU legislation on the digital euro, which the ECB needs by the end of 2026 for a 2029 launch [17].",
   "Brazil’s Pix fraud score and other 2027 security measures [12].",
   "How quickly the Bank of Ghana restores normal limits, and what it publishes about the attacks [25].",
   "Project Nexus testing and the first countries to go live in 2027 [20].",
   "The full OMFIF and G+D report on public intervention in payments [8]."
  ],
  "sources": [
   [
    "Mobile phone technology powers saving surge in developing economies (Global Findex 2025)",
    "World Bank, 16 Jul 2025",
    "https://www.worldbank.org/en/news/press-release/2025/07/16/mobile-phone-technology-powers-saving-surge-in-developing-economies"
   ],
   [
    "Digital technology is unlocking financial inclusion",
    "World Bank, All About Finance blog, 2025",
    "https://blogs.worldbank.org/en/allaboutfinance/digital-technology-is-unlocking-financial-inclusion"
   ],
   [
    "Banking on progress: why the next chapter of financial inclusion is so important",
    "CGAP, 19 Jul 2025",
    "https://www.cgap.org/blog/banking-on-progress-why-next-chapter-of-financial-inclusion-is-so-important"
   ],
   [
    "Mobile money accounted for $2 trillion in transactions in 2025, doubling since 2021",
    "GSMA, 24 Mar 2026",
    "https://www.gsma.com/newsroom/press-release/mobile-money-accounted-for-2-trillion-in-transactions-in-2025-doubling-since-2021-as-active-accounts-continue-to-grow/"
   ],
   [
    "Advancing in tandem: results of the 2024 BIS survey on central bank digital currencies and crypto (BIS Papers No 159)",
    "Bank for International Settlements, 2025",
    "https://www.bis.org/publ/bppdf/bispap159.htm"
   ],
   [
    "Africa’s instant payment systems processed $1.8 trillion in 2025: report",
    "The New Times via allAfrica, 19 Nov 2026",
    "https://allafrica.com/stories/202611200158.html"
   ],
   [
    "Nigeria’s NIP retains position as Africa’s only mature instant payment system",
    "Nairametrics, 19 Nov 2026",
    "https://nairametrics.com/2026/11/19/nigerias-nip-retains-position-as-africas-only-mature-instant-payment-system/"
   ],
   [
    "The case for public sector intervention in payments",
    "OMFIF, 1 Dec 2026",
    "https://www.omfif.org/2026/12/the-case-for-public-sector-intervention-in-payments/"
   ],
   [
    "Fraud report 2026",
    "UK Finance, 15 Jun 2026",
    "https://www.ukfinance.org.uk/news-and-insight/press-release/fraud-report-2026-press-release"
   ],
   [
    "Relatório de Gestão do Pix 2025",
    "Banco Central do Brasil, 2026",
    "https://www.bcb.gov.br/content/estabilidadefinanceira/pix/relatorio_de_gestao_pix/relatorio_gestao_pix_2026.pdf"
   ],
   [
    "Pix celebra 6 anos como motor de inclusão e eficiência financeira em todo o Brasil",
    "Agência Gov, 16 Nov 2026",
    "https://agenciagov.ebc.com.br/noticias/202611/pix-celebra-6-anos-como-motor-de-inclusao-e-eficiencia-financeira-em-todo-o-brasil"
   ],
   [
    "Banco Central projeta novos mecanismos de segurança para o Pix em 2027",
    "Agência Gov, 26 Nov 2026",
    "https://agenciagov.ebc.com.br/noticias/202611/forum-pix-projeta-avancos-para-2027"
   ],
   [
    "UPI in November: about 9,500 payments every second, and a record 824 million a day",
    "Business Today, 1 Dec 2026",
    "https://www.businesstoday.in/latest/trends/photo/upi-in-november-about-9500-payments-every-second-and-a-record-824-million-a-day-570538-2026-12-01"
   ],
   [
    "NPCI likely to defer UPI market cap deadline amid MDR uncertainty: report",
    "Inc42, 1 Dec 2026",
    "https://inc42.com/buzz/npci-likely-to-defer-upi-market-cap-deadline-amid-mdr-uncertainty-report/"
   ],
   [
    "RBI proposes greater customer control over digital payments to curb fraud",
    "Business Standard, 23 Nov 2026",
    "https://www.business-standard.com/amp/finance/news/rbi-proposes-greater-customer-control-over-digital-payments-to-curb-fraud-126112301054_1.html"
   ],
   [
    "Instant Payments Regulation",
    "European Central Bank",
    "https://www.ecb.europa.eu/paym/retail/instant_payments/html/instant_payments_regulation.ff.html"
   ],
   [
    "Interview with Piero Cipollone, Member of the Executive Board of the ECB, conducted by The Banker",
    "European Central Bank, 1 Dec 2026",
    "https://www.ecb.europa.eu/press/inter/date/2026/html/ecb.in261201~8bea2e3164.en.html"
   ],
   [
    "Digital euro: next steps",
    "BEUC, The European Consumer Organisation, 26 Aug 2026",
    "https://www.beuc.eu/tools/digital-euro-next-steps"
   ],
   [
    "Nexus Global Payments appoints technical operator",
    "Nasdaq (Nexus Global Payments press release), 9 Feb 2026",
    "https://www.nasdaq.com/press-release/nexus-global-payments-appoints-technical-operator-2026-02-09"
   ],
   [
    "Philippines nears seamless cross-border payments with Project Nexus link",
    "Manila Bulletin, 3 Mar 2026",
    "https://mb.com.ph/2026/03/03/philippines-nears-seamless-cross-border-payments-with-project-nexus-link"
   ],
   [
    "PAPSS targets accelerated adoption, transaction growth as network expands across Africa",
    "Techeconomy, 17 Sep 2026",
    "https://techeconomy.ng/papss-targets-accelerated-adoption-transaction-growth-as-network-expands-across-africa"
   ],
   [
    "China, Japan, South Korea and ASEAN launch talks on digital payments across borders",
    "Reuters (via Yahoo Finance), 26 Nov 2026",
    "https://finance.yahoo.com/markets/currencies/articles/china-japan-south-korea-asean-050137701.html"
   ],
   [
    "Four Central Asian states and Azerbaijan move to link QR payment systems",
    "The Times of Central Asia, 23 Nov 2026",
    "https://timesca.com/four-central-asian-states-and-azerbaijan-move-to-link-qr-payment-systems/"
   ],
   [
    "Mobile money transactions reach GH¢518b in 2025",
    "Graphic Online, 2 Feb 2026",
    "https://www.graphic.com.gh/business/business-news/mobile-money-transactions-reach-ghc518b-in-2025.html"
   ],
   [
    "Cyberattacks prompt emergency BoG caps on digital payments",
    "Graphic Online, 30 Nov 2026",
    "https://www.graphic.com.gh/business/business-news/cyberattacks-prompt-emergency-bog-caps-on-digital-payments.html"
   ],
   [
    "Bangla QR transactions cross Tk110cr",
    "Dhaka Tribune, 24 Aug 2026",
    "https://www.dhakatribune.com/business/418225/bangla-qr-transactions-cross-tk110cr"
   ],
   [
    "Safaricom FY26 results: M-PESA explained",
    "tech-ish, 7 May 2026",
    "https://tech-ish.com/2026/05/07/safaricom-fy26-mpesa-results-explained/"
   ],
   [
    "Pesalink takes on Lipa na M-PESA with till numbers, starting at Quickmart",
    "tech-ish, 24 Nov 2026",
    "https://tech-ish.com/2026/11/24/pesalink-takes-on-lipa-na-m-pesa-with-till-numbers-starting-at-quickmart/"
   ],
   [
    "Draft National Payment System Policy and National Payment System Bill, 2026",
    "Central Bank of Kenya, 21 Sep 2026",
    "https://www.centralbank.go.ke/2026/09/21/draft-national-payment-system-policy-and-national-payment-system-bill-2026/"
   ],
   [
    "P2M uptake slow in major markets",
    "The Express Tribune, 15 Feb 2026",
    "https://tribune.com.pk/story/2592641/p2m-uptake-slow-in-major-markets"
   ],
   [
    "Johannesburg’s street traders remain fiercely cash-first",
    "TechCabal, Sep 2025",
    "https://techcabal.com/2025/09/02/johannesburg-streets-traders-remain-fiercely-cash-first/"
   ]
  ]
 }
},
{
  key:'2026-11', label:'November 2026', published:'2 Nov 2026',
  country:{
    id:'uganda', name:'Uganda', iso2:'ug', region:'Africa', capital:'Kampala', lat:0.3476, lon:32.5825, bbox:[29.4,-1.7,35.3,4.4],
    standfirst:'Uganda has re-registered most of its population for a new national ID, launched a five-year national data strategy and licensed satellite internet this year. It also switched the internet off for four days around its January election, and its flagship World Bank connectivity project has been cut back. This month GovTec follows how the pieces fit together.',
    facts:[
      ['Capital','Kampala'],
      ['Coordinates of capital','0.35° N, 32.58° E'],
      ['Region','East Africa (landlocked)'],
      ['Land borders','Kenya, South Sudan, DR Congo, Rwanda, Tanzania'],
      ['Area','About 241,550 km², including part of Lake Victoria'],
      ['Population','45,905,417 (2024 census) [2]'],
      ['Official languages','English and Swahili'],
      ['Currency','Ugandan shilling (UGX)'],
      ['Time zone','East Africa Time, UTC+3'],
      ['Internet domain · calling code','.ug · +256'],
      ['Independence','9 October 1962']
    ],
    factsNote:'Population from the final 2024 census; other basic facts are general reference information.',
    keynums:[
      {v:'45.9 million',l:'people counted in the 2024 national census',c:2},
      {v:'145 of 194',l:'Uganda’s rank in the UN E-Government Development Index 2026 (score 0.551), up from 150th of 193 in 2024',c:21},
      {v:'35 million',l:'people in the national ID system after the 2025–26 mass registration',c:3},
      {v:'38 million',l:'active mobile money customers, July 2026',c:10},
      {v:'UGX 1.66 tn',l:'five-year cost of the National Data Strategy launched in October 2026',c:5},
      {v:'4 days',l:'of near-total internet blackout around the January 2026 general election',c:14}
    ],
    infographic:{title:'How Uganda’s digital government fits together', sub:'Strong building blocks; delivery and trust are the weak links.', blocks:[
      {type:'flow', title:'From identity to services', steps:[
        {icon:'id', label:'National ID (NIRA)', note:'About 35 million people in the system', c:[3]},
        {icon:'shield', label:'UGPass digital ID and e-signature', c:[6]},
        {icon:'link', label:'UGhub data exchange', note:'135 platforms integrated; target 300 by 2030/31', c:[5]},
        {icon:'globe', label:'UGOV single services platform', note:'Unveiled in November 2025', c:[7]},
        {icon:'phone', label:'Mobile money', note:'38 million active customers, July 2026', c:[10]}]},
      {type:'iconArray', title:'ID cards: printed is not delivered', pct:35.5, icon:'card', big:'35.5%', label:'of national ID cards shipped to districts had been collected by 8 February 2026: 2.58 million of 7.26 million', c:3, legend:['Collected','Waiting']},
      {type:'stats', title:'Trust and access', items:[{icon:'wifi', v:'4 days', l:'near-total internet blackout around the January 2026 election', c:14},{icon:'coin', v:'UGX 1.4 tn', l:'in expected transactions stalled during the blackout, per Unwanted Witness', c:14},{icon:'law', v:'~14,000', l:'organisations registered with the data protection office, against an estimated 500,000+ handling personal data', c:12}]}]},
    charts:[
      {title:'Uganda’s UN E-Government rank, 2003–2026',sub:'Rank among countries assessed (193 UN member states; 194 countries in 2026); a lower number is better',type:'bar',fmt:'int',
       rows:[['2003',119],['2008',133],['2012',143],['2014',156],['2016',128],['2018',135],['2020',137],['2022',144],['2024',150],['2026',145,'hl']],c:[1,21]},
      {title:'National ID mass registration, results at 8 February 2026',sub:'Share of each target reached, per cent',type:'bar',fmt:'dec',
       rows:[['Legacy records migrated',100],['Renewals and updates (target 15.8 m)',90.5],['New registrations (target 17.2 m)',37.3,'hl'],['Shipped cards collected by citizens',35.5,'hl']],c:[3]}
    ],
    body:[
      {h:'Why Uganda, why now',p:[
        'Uganda is a useful test of what happens when a government invests in the building blocks of digital public infrastructure but the wider environment does not keep pace. Its score in the UN E-Government Development Index, 0.446, is above the African average of 0.425 but well below the world average of 0.638 [7]. Its rank slipped at each survey from 2016 to 2024, from 128th to 150th [1]; in the 2026 survey it climbed five places to 145th of 194, with a score of 0.551 against a new world average of 0.6675 [21]. The online services score is the strongest part of the index (0.607); telecommunications infrastructure is the weakest (0.230) [1].',
        'Officials point to progress on the government side: a 4,387 km national backbone, the UGhub integration platform and the UGPass digital identity and e-signature service. They acknowledge weak integration between systems, limited digital skills, cyber risks and tight funding [6]. October 2026 brought two signals of where the government wants to go next: Kampala hosted the 4th Digital Government Africa summit on 6–8 October [6], and the Ministry of ICT and National Guidance launched a National Data Strategy for 2026/27–2030/31 [5].'
      ]},
      {h:'Identity: almost everyone on the register, but cards and newcomers lag',p:[
        'The national ID run by the National Identification and Registration Authority (NIRA) is the foundation for most services. To migrate old records, renew expiring cards and register new citizens, NIRA ran a parish-level mass registration from May 2025, extended to 8 February 2026. By then about 35 million people were in the system [3].',
        'The results are uneven. All 28.6 million legacy records were migrated and 90.5% of planned renewals and updates were done, but only 37.3% of the 17.2 million targeted new registrations were achieved. Of 7.26 million cards shipped to districts, just 2.58 million had been collected [3]. The registrar called new registration an area for concerted effort [3].',
        'Civil society has long argued that the ID system excludes poorer and marginalised people. Unwanted Witness has pointed to the UGX 50,000 replacement fee, higher than in Kenya and Rwanda, and to the absence of a published data protection impact assessment for the new-generation ID [16]. NIRA has not published reasons for the low collection rate; cost, distance and awareness are all plausible factors that deserve study.'
      ]},
      {h:'Data and integration: a costed plan',p:[
        'The National Data Strategy has three pillars: data governance, data infrastructure and strategic use of data. It is costed at UGX 1,662.6 billion over five years [5], about US$450 million at the Bank of Uganda’s average 2026 exchange rate [10]. Its targets for 2030/31 are to raise the number of government platforms integrated through UGhub from 135 to 300, raise the share of national development plan indicators backed by verifiable data from 36% to 80%, and build two Tier IV data centres with 10 petabytes of sovereign storage [5]. Funding is expected from the government budget, fees for value-added data services, development partners and private co-investment [5].',
        'The strategy was developed with UNDP and UN Global Pulse and validated by 131 organisations [5]. The Permanent Secretary said it lays the groundwork for a planned national AI strategy [5]. Uganda is also exploring AI cooperation with Korea, including AI translation of government information into local languages [17].',
        'Members of Parliament raised two practical tests at the launch: whether data, much of it reportedly hosted abroad, will be kept safe; and whether people can afford the devices to use digital services at all, given a 10% import duty on entry-level devices [4].'
      ]},
      {h:'Connectivity: a flagship project cut back',p:[
        'The World Bank-financed Uganda Digital Acceleration Project – GovNet (UDAP) was approved in June 2021 for US$200 million but only became effective in May 2023 [8]. A 2025 review rated implementation moderately unsatisfactory and proposed cutting the project to about US$87 million, removing the national backbone component and almost all of the US$57 million planned for refugee-hosting communities [8]. By June 2025 US$44.2 million had been disbursed [8]. The project was due to close on 30 May 2026 and the government requested a 17-month extension [9]; GovTec has not found a published decision.',
        'Satellite internet is now an alternative for those who can pay. Uganda ordered Starlink to stop operating on 1 January 2026, before the election [14], then granted it a five-year licence in May 2026 with conditions including a national gateway and local staff. Residential service became available on 1 September 2026 [15].'
      ]},
      {h:'Money: mobile money moves more than the economy produces',p:[
        'Mobile money is Uganda’s most widely used digital public service in practice, even though it is privately run. Transactions worth UGX 365.9 trillion passed through mobile money in 2025, and UGX 263 trillion in the first seven months of 2026 [10]. That is roughly US$99 billion a year at 2026 exchange rates [10], about twice the US$50 billion size of the economy cited in the national plan [5]. Active customers reached 38 million in July 2026, with 1.3 million agents [10].',
        'This dependence raised the cost of the January shutdown. Unwanted Witness, citing industry estimates of about UGX 357 billion in digital payments a day, put the value of stalled transactions over the four-day blackout at about UGX 1.4 trillion; agents reported withdrawals collapsing [14].',
        'Cross-border payments are next. On 3 November 2026 the Minister for EAC Affairs told Parliament that the East African Community is building an integrated payment and settlement system so that people and businesses can pay between partner states in local currencies through bank accounts, mobile money wallets or other authorised channels, under a masterplan adopted in 2025. Today’s East African Payment System links the RTGS systems of Uganda, Kenya, Tanzania and Rwanda; no dates or budget were given for the wider system [20].'
      ]},
      {h:'Rights and trust: enforcement starts, the shutdown lingers',p:[
        'The Data Protection and Privacy Act 2019 is now being enforced. The Personal Data Protection Office ruled in July 2025 that Google had failed to register and had transferred data abroad without adequate safeguards, and secured its first criminal conviction against a digital lender the same month [13][12]. Yet the office says only about 14,000 organisations are registered, against an estimated 500,000 that collect personal data [12].',
        'The internet shutdown is the main mark against trust. Civil society groups describe it as deliberate and centrally coordinated: public internet collapsed nationwide on the evening of 13 January, partial service returned on 18 January and full service on 26 January, with social media blocked for eight more days [14]. They call for judicial oversight of any future shutdown and transparency on regulators’ orders [14].'
      ]},
      {h:'GovTec’s assessment',p:[
        'Uganda has many of the right components: a near-universal ID register, an integration hub, a costed data strategy, an active data protection regulator and one of Africa’s deepest mobile money markets. The weak links are delivery and trust. Card collection and new registrations lag, the main connectivity project has been halved, device costs limit access, and the January shutdown showed that digital services can be switched off with little legal check. Whether the 300-platform target is met will depend less on technology than on funding the strategy in annual budgets and on rebuilding confidence that services will stay on.',
        'The link to this month’s sector is direct: about 65% of Ugandans depend on agriculture, and the new agriculture plan includes e-vouchers for inputs and digital extension [18]. Agro-industrialisation is also one of the priority sectors the data strategy is meant to serve [5]. See the Agritech sector page for how other countries are building farmer registries on top of national ID.'
      ]}
    ],
    policy:{rows:[
      ['Data Protection and Privacy Act 2019 (Cap. 97)','2019','Requires organisations handling personal data to register with the Personal Data Protection Office; sets rules on consent and cross-border transfers [12][13]','In force; enforcement since 2025'],
      ['Digital Transformation Roadmap 2023/24–2027/28','2023','Framework for national digital priorities, used to align partner projects [17]','In implementation'],
      ['National Data Strategy 2026/27–2030/31','2026','Data governance, infrastructure and use; UGhub and data centre targets; UGX 1,662.6 bn [5]','Launched October 2026'],
      ['Agriculture Strategic Plan 2025/26–2029/30','2026','UGX 17 trillion plan including input e-vouchers and e-extension [18]','Launched January 2026'],
      ['National AI strategy','—','Planned; the data strategy is described as its groundwork [5]','Not yet published']
    ]},
    implementation:{rows:[
      ['National ID: legacy data migration','By Feb 2026','done','28.6 million records migrated [3]'],
      ['National ID: renewals and updates','Target 15.8 million','on track','14.3 million done, 90.5% [3]'],
      ['National ID: new registrations','Target 17.2 million','delayed','6.4 million, 37.3% [3]'],
      ['National ID: card collection','Ongoing','delayed','2.58 million of 7.26 million shipped cards collected [3]'],
      ['UDAP-GovNet connectivity project','Closing 30 May 2026','delayed','Cut from US$200 m to about US$87 m; 17-month extension requested [8][9]'],
      ['UGhub integration','300 platforms by 2030/31','not started','Baseline 135 platforms; strategy launched October 2026 [5]'],
      ['Data controller registration','All data handlers','delayed','About 14,000 registered against 500,000+ estimated [12]'],
      ['Satellite internet licensing','2026','done','Starlink licensed May 2026; residential service from 1 Sep 2026 [15]'],
      ['Business registration on mobile (URSB Connect app)','Launched 5 Nov 2026','done','Company and business-name registration, searches, annual returns and trademarks on Android and iOS, alongside the eRegistry [19]'],
      ['EAC cross-border payment and settlement system','No date set','unclear','Masterplan adopted 2025; current EAPS links four RTGS systems; no dates or budget announced [20]']
    ]},
    voices:[
      {who:'Dr Aminah Zawedde, Permanent Secretary, Ministry of ICT and National Guidance',group:'Government',stance:'support',view:'Reliable data lets government decide, for example, whether a community needs a health facility and of what level.',c:4},
      {who:'Hatwib Mugasa, Executive Director, NITA-U',group:'Government',stance:'support',view:'The focus has moved from connecting government institutions to delivering services that change citizens’ lives.',c:6},
      {who:'Claire Ollama, NIRA',group:'Government',stance:'mixed',view:'New registrations remain well below target and need concerted effort; applicants should collect waiting cards.',c:3},
      {who:'Baker Birikujja, Personal Data Protection Office',group:'Government',stance:'mixed',view:'Registration is a legal duty, and citizens should question businesses that photocopy their ID cards.',c:12},
      {who:'Hon. Andrew Ojok Oulanyah, Chair, Parliamentary ICT Committee',group:'Government',stance:'concern',view:'The data strategy means little if people cannot reach services; the 10% duty on entry-level devices should be reviewed.',c:4},
      {who:'Hon. Sheilah Amaniyo, MP',group:'Government',stance:'concern',view:'Asked how citizens’ data will be protected when much of it is reportedly hosted abroad.',c:4},
      {who:'Unwanted Witness and WOUGNET',group:'Civil society',stance:'concern',view:'The January blackout was deliberate and nationwide; future shutdowns should need judicial approval.',c:14},
      {who:'Unwanted Witness',group:'Civil society',stance:'concern',view:'The ID replacement fee and missing privacy safeguards risk excluding poorer people from services.',c:16},
      {who:'Maurice Taremwa, ISACA Kampala Chapter',group:'Expert',stance:'mixed',view:'Digital trust in Uganda is stable but fluid.',c:12}
    ],
    watch:[
      'Whether the World Bank extends UDAP-GovNet and what it delivers before closing [9].',
      'NIRA figures on new registrations and card collection through 2026 [3].',
      'Whether the National Data Strategy is funded in the 2027/28 budget, and progress from 135 towards 300 integrated platforms [5].',
      'Publication of the national AI strategy [5].',
      'Any review of the import duty on entry-level devices [4].',
      'Legal safeguards on internet shutdowns, as demanded by civil society [14].',
      'Whether the EAC sets dates and funding for its regional payment system, and whether mobile money wallets are connected to it [20].'
    ],
    sources:[
      ['Uganda country data','UN E-Government Knowledgebase, UN DESA','https://publicadministration.un.org/egovkb/en-us/Data/Country-Information/id/179-Uganda'],
      ['Uganda’s population stands at 45,905,417','NTV Uganda','https://www.ntv.co.ug/ug/news/national/uganda-s-population-stands-at-45-905-417-4785208'],
      ['35 million Ugandans registered in national ID drive','New Vision, 9 Feb 2026','https://www.newvision.co.ug/category/news/35-million-ugandans-registered-in-national-id-NV_227736_022026'],
      ['Uganda launches UGX 1.663 trillion National Data Strategy','Uganda Broadcasting Corporation, 20 Oct 2026','https://ubc.go.ug/2026/10/20/uganda-launches-ugx-1-663-trillion-national-data-strategy-to-drive-digital-economy-and-public-planning'],
      ['Uganda targets 300 integrated government platforms under new data strategy','allAfrica, 21 Oct 2026','https://allafrica.com/stories/202610220526.html'],
      ['Uganda to host Africa digital summit amid service delivery reform push','Nile Post','https://nilepost.co.ug/news/339521/uganda-to-host-africa-digital-summit-amid-service-delivery-reform-push'],
      ['Uganda launches platform to centralise all government services','Ecofin Agency, 25 Nov 2025','https://www.ecofinagency.com/news-digital/2511-50801-uganda-launches-platform-to-centralize-all-government-services'],
      ['Uganda Digital Acceleration Project-GovNet: mid-term review aide memoire','World Bank, 2025','https://documents1.worldbank.org/curated/en/099062725052021757/pdf/P171305-de6358f2-8cbd-4a74-9160-b2717d5d9b2e.pdf'],
      ['Govt in race against time on Shs750b fibre project','Daily Monitor, 2 Nov 2025','https://www.monitor.co.ug/uganda/news/national/govt-in-race-against-time-on-shs750b-fibre-project-5251526'],
      ['Mobile money value reaches 72 per cent of 2025 total','UG Business (Bank of Uganda data), 9 Oct 2026','https://ugbusiness.com/2026/10/digital-economy/mobile-money-value-reaches-72-per-cent-of-2025-total'],
      ['UCC report: mobile money active users hit 36.7 million','Matooke Republic, 2 Jun 2026','https://www.matookerepublic.com/news/20260602/ucc-report-mobile-money-active-users-hit-36-7-million-as-ugandans-transact-shs2-37-billion-in-three-months/'],
      ['Over 500,000 Ugandan firms collect personal data without registration','Eagle Online, 19 Aug 2026','https://eagle.co.ug/2026/08/19/over-500000-ugandan-firms-collect-personal-data-without-registration-pdpo/'],
      ['Uganda’s data protection office finds Google in breach of privacy','URSB, 12 Aug 2025','https://ursb.go.ug/2025/08/12/ugandas-data-protection-office-finds-google-in-breach-of-privacy/'],
      ['No Signal, No Voice: what really happened during Uganda’s 2026 election shutdown','Unwanted Witness, 23 Feb 2026','https://www.unwantedwitness.org/no-signal-no-voice-what-really-happened-during-ugandas-2026-election-shutdown/'],
      ['Starlink is now live in Uganda','Space in Africa, 1 Sep 2026','https://spaceinafrica.com/2026/09/01/starlink-is-now-live-in-uganda/'],
      ['A call for inclusivity, trust and accountability in reforming Uganda’s national ID system','Unwanted Witness, 10 Jun 2024','https://www.unwantedwitness.org/a-call-for-inclusivity-trust-and-accountability-in-reforming-ugandas-national-id-system/'],
      ['Uganda and South Korea explore AI and digital transformation partnership','TechAfrica News, 15 Oct 2026','https://techafricanews.com/2026/10/15/uganda-south-korea-ai-digital-transformation-partnership/'],
      ['MAAIF unveils strategic blueprints to transform Uganda’s agriculture by 2030','Publicist East Africa, 5 Jan 2026','https://publicisteastafrica.com/maaif-unveils-strategic-blueprints-to-transform-ugandas-agriculture-by-2030/'],
      ['New URSB mobile App aims to end long queues, boost business formalisation','Daily Monitor, 5 Nov 2026','https://www.monitor.co.ug/uganda/news/national/new-ursb-mobile-app-aims-to-end-long-queues-boost-business-formalisation-5659420'],
      ['EAC member states plot to reduce dollar dependence','Parliament of Uganda (via APO Group), 3 Nov 2026','https://www.africa-newsroom.com/press/uganda-east-african-community-affairs-eac-member-states-plot-to-reduce-dollar-dependence?lang=en'],
      ['United Nations E-Government Survey 2026, annex: EGDI 2026 by countries','UN DESA, 2026','https://desapublications.un.org/file/23141/download']
    ]
  },
  sector:{
    name:'Agritech', tag:'Agriculture', icon:'agri',
    standfirst:'Governments are building farmer registries on top of national ID, using AI to give advice in local languages and using satellites to estimate harvests. From 30 December, EU trade rules will require plot-level proof that imported cocoa, coffee and other goods did not come from deforested land. This month GovTec follows agritech as public infrastructure, not only as a start-up market.',
    keynums:[
      {v:'US$16.2 bn',l:'global agrifoodtech venture funding in 2025, flat on 2024, with deals down 12%',c:1},
      {v:'US$9 bn',l:'invested upstream, in farms and food production, in 2025: up 7%',c:1},
      {v:'110 million',l:'Farmer IDs issued under India’s Digital Agriculture Mission by October 2026',c:2},
      {v:'6.58 million',l:'Kenyan farmers registered on KIAMIS for fertiliser e-vouchers (March 2025)',c:5},
      {v:'1,000+',l:'digital agriculture initiatives documented by FAO’s AgriTech Observatory in Europe and Central Asia',c:12},
      {v:'30 Dec 2026',l:'date the EU Deforestation Regulation starts to apply to large and medium operators',c:11}
    ],
    infographic:{title:'How a farmer registry turns into support', sub:'Countries are building agriculture services on top of national ID.', blocks:[
      {type:'flow', title:'The DPI path for agriculture', steps:[
        {icon:'id', label:'National ID', note:'The foundation for registering farmers', c:[3]},
        {icon:'leaf', label:'Farmer registry', note:'Farmer, land plot and crop records', c:[3]},
        {icon:'coin', label:'Targeted subsidies', note:'For example Kenya’s fertiliser e-vouchers', c:[5]},
        {icon:'phone', label:'Advice in local languages', note:'For example India’s Bharat-VISTAAR', c:[4]},
        {icon:'globe', label:'Traceability for trade', note:'EU deforestation rules apply from 30 December 2026', c:[11]}]},
      {type:'stats', title:'Scale so far', items:[{icon:'id', v:'110 m', l:'Farmer IDs issued in India by October 2026', c:2},{icon:'people', v:'6.58 m', l:'Kenyan farmers registered for fertiliser e-vouchers (March 2025)', c:5},{icon:'coin', v:'US$2.65 bn', l:'saved by removing 13 million ineligible beneficiaries from India’s PM-KISAN, according to a 2025 DPI report', c:3}]},
      {type:'compare', title:'Where private agritech money went in 2025', items:[{label:'All agrifoodtech venture funding', v:16.2, text:'US$16.2 bn', icon:'chart'},{label:'Upstream: farms and food production', v:9, text:'US$9 bn', icon:'leaf', hl:true},{label:'Climate tech within agrifood', v:3.9, text:'US$3.9 bn', icon:'globe'}], c:[1]}]},
    body:[
      {h:'Why agritech is a governance topic',p:[
        'Farming is where digital public infrastructure meets the largest number of poor people. In Uganda, this month’s focus country, about 65% of people depend on agriculture for their livelihoods [13]. Governments spend heavily on input subsidies, credit and extension, and the main question is how to get that support to genuine farmers. A 2025 report on DPI for agriculture, backed by the Gates Foundation, argues that most agricultural digitalisation so far has produced isolated systems that cannot share data, and that shared registries, payments and data exchange can fix this [3].'
      ]},
      {h:'Registries are the base layer',p:[
        'The common first step is a farmer registry linked to national ID. India has issued 110 million Farmer IDs under its Digital Agriculture Mission, five months ahead of its March 2027 deadline [2]. The DPI report credits ID-linked payments with removing 13 million ineligible beneficiaries from India’s PM-KISAN income support, which it says saved about US$2.65 billion [3]. Kenya ties its fertiliser subsidy to registration on KIAMIS: 6.58 million farmers and 53.6 million e-vouchers by March 2025 [5].',
        'Others are earlier on the path. Lesotho launched a national farmers portal in August 2026, registering farmers against their national ID and GPS-mapped land parcels using a GovStack specification [8]. Nigeria’s agriculture minister called in September 2026 for one national register anchored on the National Identification Number, with states enumerating farmers and the federal ministry setting one interoperable standard; the ministry itself named siloed and duplicate records as the main obstacle [6][7]. Ethiopia’s Digital Agriculture Roadmap 2025–2033 plans 22 use cases built on its Fayda national ID [3].'
      ]},
      {h:'AI advice in farmers’ own languages',p:[
        'India launched Bharat-VISTAAR in February 2026, describing it as AI-based digital public infrastructure for farm advice. Farmers reach it by phone helpline, chatbot or app for weather, prices, pest alerts, soil health and scheme information, drawing on AgriStack, weather and market data. It launched in Hindi and English, with plans for 11 languages within six months [4].',
        'Language and offline use decide whether tools are used. When the World Food Programme screened 22 local digital agriculture tools in Tajikistan using FAO’s AgriTech Observatory, it kept seven, judged on language, offline functions and relevance to farmers [12].'
      ]},
      {h:'Satellites and statistics',p:[
        'On 24 October 2026 NASA and the US Department of Agriculture signed an agreement to apply Earth observation data and geospatial analytics to crop monitoring, acreage and yield estimates and drought assessment, as part of USDA’s data modernisation plan [9]. Better official crop statistics matter well beyond the United States, because they move global prices and food security planning.'
      ]},
      {h:'Trade rules force traceability',p:[
        'The EU Deforestation Regulation requires proof that products such as cocoa, coffee, palm oil, soy, cattle, rubber and wood were not grown on land deforested after 2020. After two postponements it applies from 30 December 2026 to large and medium operators and from 30 June 2027 to most micro and small operators [11]. Non-EU suppliers acting as operators must still supply plot-level geolocation, while small EU primary operators may use a postal address instead [10]. Nigeria’s ministry links its farmer registry partly to this pressure, so that exports such as cocoa, sesame and cashew are not rejected at port [6].',
        'Uganda, this month’s focus country, sends more than 60% of its coffee exports to the EU, and in the year to March 2025 exported 6.87 million bags worth US$1.84 billion, according to agriculture ministry data reported by Nile Post [18]. It has been registering coffee farmers and mapping their plots for the regulation: by August 2026 more than 1.6 million farmers were registered against a target of 1.2 million, an agricultural officer for Greater Masaka told the Daily Monitor in October [16]. The same report quotes farmers in Masaka and Kyotera who said many villages had never seen an enumerator, that some people were registered without their consent and that some registration cards were rejected [16]. A digital platform built by the Uganda Coffee Farmers Alliance with the National Coffee Research Institute aims to trace each coffee lot back to individual farms; the alliance says farmers’ rights under Uganda’s Data Protection and Privacy Act 2019 apply to the data [17].'
      ]},
      {h:'Where the money is going',p:[
        'Private investment is flat overall but shifting towards the farm. AgFunder counts US$16.2 billion of agrifoodtech venture funding in 2025, the same as 2024, with deal numbers down 12%. Upstream funding rose 7% to US$9 billion, climate technology within the sector recovered to US$3.9 billion, and deep-technology companies made up 32% of deals [1]. Debt reached 18.2% of funding, its highest share in a decade [1]. The summary does not break out Africa or South Asia, where most smallholders farm.'
      ]},
      {h:'GovTec’s assessment',p:[
        'The strongest returns in agritech for lower-income countries are coming from public infrastructure, not from venture-funded products: ID-linked registries that cut leakage from subsidies, and payments that put support directly into farmers’ accounts. The risks are the familiar DPI risks. Farmers without ID or network coverage can be left out, data collected for subsidies can be reused without consent, and registries built by different agencies can duplicate one another, as Nigeria has found [6]. The EU deadline on 30 December will test whether exporting countries can link farmer, plot and shipment data quickly enough to keep market access.'
      ]}
    ],
    tracker:{title:'Who is doing what',cols:['Country or bloc','Initiative','Scale or stage','Status'],rows:[
      ['India','AgriStack Farmer IDs, Digital Agriculture Mission','110 million IDs; deadline 31 Mar 2027 [2]','Ahead of schedule'],
      ['India','Bharat-VISTAAR AI advisory','Launched 17 Feb 2026; Hindi and English first [4]','Live, expanding'],
      ['Kenya','KIAMIS registry and fertiliser e-vouchers','6.58 million farmers; 53.6 million e-vouchers (Mar 2025) [5]','Operating'],
      ['Nigeria','National Digital Farmers Registry, anchored on NIN','Unified register proposed Sep 2026; no total published [6][7]','Planning'],
      ['India','Agri Welfare Portal: single window for PM-KISAN, AgriStack and crop insurance','Upgraded 19 Oct 2026; online eligibility checks, DBT payments, works on basic phones [14]','Live'],
      ['Nigeria','AgroPass (FCMB with Mastercard): farmers linked to buyers, inputs and lenders','FCMB lent ₦364.6 billion to agriculture last year, reaching 196,000+ smallholders [15]','Launched Oct 2026'],
      ['Lesotho','Lesotho Farmers Portal on a GovStack specification','Farmers linked to national ID and GPS land parcels [8]','Live since Aug 2026'],
      ['Ethiopia','Digital Agriculture Roadmap 2025–2033','22 use cases using the Fayda ID [3]','Planned'],
      ['Uganda','E-vouchers and e-extension in the Agriculture Strategic Plan','Part of a UGX 17 trillion plan, 2025/26–2029/30 [13]','Planned'],
      ['United States','NASA–USDA Earth observation agreement','Crop acreage, yield and drought data [9]','Signed 24 Oct 2026'],
      ['Uganda','Coffee farmer registration and plot mapping for EU traceability','1.6 million+ farmers registered by Aug 2026 against a 1.2 million target; farmers report gaps [16]','Under way'],
      ['European Union','Deforestation Regulation traceability','Large and medium operators from 30 Dec 2026 [11]','Upcoming']
    ]},
    watch:[
      'The EU Deforestation Regulation taking effect on 30 December 2026, and whether exporters’ traceability systems are ready [11].',
      'Whether Uganda’s small-scale coffee farmers are registered before their deadline of 30 June 2027, and how consent complaints are handled [16].',
      'Whether Nigeria publishes a single registry standard and first registration numbers [6].',
      'How many languages Bharat-VISTAAR supports and how many farmers use it [4].',
      'First products from the NASA–USDA agreement in official crop estimates [9].',
      'AgFunder’s next annual report, expected in early 2027, for any recovery in funding [1].'
    ],
    sources:[
      ['Agrifoodtech funding is flat. The interesting part is where it isn’t','AgFunder News, 18 Mar 2026','https://agfundernews.com/agrifoodtech-funding-is-flat-the-interesting-part-is-where-it-isnt'],
      ['Farmer ID: 11 crore digital IDs under Digital Agriculture Mission','NEXT IAS, 26 Oct 2026','https://www.nextias.com/ca/current-affairs/26-10-2026/farmer-id-digital-agriculture-mission'],
      ['Digital Public Infrastructure: a new approach for the agriculture sector','Co-Develop and Center for Open Societal Systems, with Gates Foundation support, 2025','https://connect4impact.worldbank.org/system/files/2026-02/DPI-Approach-for-Agriculture-Sector_Final_.pdf'],
      ['Union Minister to launch Bharat-VISTAAR','Press Information Bureau, Government of India, Feb 2026','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2228842&reg=3&lang=1'],
      ['E-voucher registration reaches 6.58M farmers','KBC, 14 Mar 2025','https://www.kbc.co.ke/e-voucher-registration-reaches-6-58m-farmers/'],
      ['Kyari pushes national digital farmers register to eliminate duplication','The Authority, 30 Sep 2026','https://authorityngr.com/2026/09/30/kyari-pushes-national-digital-farmers-register-to-eliminate-duplication/'],
      ['Nigeria launches National Digital Farmers Registry to strengthen food security','Federal Ministry of Agriculture and Food Security, 20 Nov 2025','https://agriculture.gov.ng/nigeria-launches-national-digital-farmers-registry-to-strengthen-food-security/'],
      ['Lesotho launches National Farmers Portal','PR Newswire, Aug 2026','https://www.prnewswire.com/news-releases/lesotho-launches-national-farmers-portal-giving-every-farmer-a-place-in-a-single-digital-registry-302864372.html'],
      ['NASA, USDA sign agreement advancing Earth science, agriculture','NASA, 26 Oct 2026','https://www.nasa.gov/news-release/nasa-usda-sign-agreement-advancing-earth-science-agriculture/'],
      ['EU Deforestation Regulation application postponed to 30 December 2026','EY Tax News, 20 Jan 2026','https://taxnews.ey.com/news/2026-0237-eu-deforestation-regulation-application-postponed-to-30-december-2026'],
      ['Commission updates product scope and tools to support EUDR','European Commission, 13 Jul 2026','https://environment.ec.europa.eu/news/commission-updates-product-scope-and-tools-support-eudr-2026-07-13_en'],
      ['1,000 initiatives and beyond: how FAO’s AgriTech Observatory helps navigate digital agriculture','FAO, 2 Jun 2026','https://www.fao.org/europe/news/detail/1-000-initiatives-and-beyond--how-fao-s-agritech-observatory-helps-navigate-digital-agriculture/en'],
      ['MAAIF unveils strategic blueprints to transform Uganda’s agriculture by 2030','Publicist East Africa, 5 Jan 2026','https://publicisteastafrica.com/maaif-unveils-strategic-blueprints-to-transform-ugandas-agriculture-by-2030/'],
      ['Government to stay live on mobile: Shivraj Singh Chouhan launches new portal for farmers','Press Information Bureau, Government of India, 19 Oct 2026','https://www.pib.gov.in/PressReleasePage.aspx?PRID=2325129&reg=48&lang=2'],
      ['FCMB and Mastercard launch AgroPass to expand finance access for Nigerian farmers','TechAfrica News, 2 Nov 2026','https://techafricanews.com/2026/11/02/fcmb-mastercard-launch-agropass-expand-finance-access-nigerian-farmers'],
      ['Slow registration worries coffee farmers as second deadline draws closer','Daily Monitor, 5 Oct 2026','https://www.monitor.co.ug/uganda/news/national/slow-registration-worries-coffee-farmers-as-second-deadline-draws-closer-5620446'],
      ['Uganda rolls out digital system to boost coffee traceability and meet EU regulations','The Cooperator News, 10 Apr 2026','https://thecooperator.news/uganda-rolls-out-digital-system-to-boost-coffee-traceability-and-meet-eu-regulations/'],
      ['Uganda races to register 2.8 million coffee farmers ahead of EU deforestation law','Nile Post, 28 May 2025','https://nilepost.co.ug/agriculture/261211/uganda-races-to-register-2-8-million-coffee-farmers-ahead-of-eu-deforestation-law']
    ]
  }
}
];
/* NEXT: the editor's choice for the coming month, e.g. {key:'2026-12', label:'December 2026', country:'zambia', sector:'Health'}.
   On the first day of that month the daily update builds the new month at the top of MONTHS from this choice, then sets NEXT back to null.
   If NEXT is null when a month starts, the daily update uses the alphabetical ORDER above and builds the new month the same day. */
const NEXT = null;
window.DV_FOCUS = {MONTHS, NEXT};
})();
