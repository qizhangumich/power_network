/* ================================================================
   QATAR POWER NETWORK — DATASET (V1 backbone)
   Same schema as the Abu Dhabi map. Tiers: 0 ruling core · 1 state &
   sovereign capital · 2 operators · 3 private & international.
   verification: "v" established public fact · "ns" needs source check.
   ================================================================ */

const SECTORS = {
  // ---- GICS 11 ----
  energy:       {name:"Energy",                 color:"#f2703e"},
  materials:    {name:"Materials",              color:"#b08968"},
  industry:     {name:"Industrials",            color:"#c98a5e"},
  consumer_disc:{name:"Consumer Discretionary", color:"#ef7fb1"},
  consumer_stap:{name:"Consumer Staples",       color:"#9ccc65"},
  health:       {name:"Health Care",            color:"#35b8a4"},
  finance:      {name:"Financials",             color:"#3ecf8e"},
  tech:         {name:"Information Technology", color:"#a06ef5"},
  comm:         {name:"Communication Services", color:"#7e57c2"},
  utilities:    {name:"Utilities",              color:"#f5a623"},
  realestate:   {name:"Real Estate",            color:"#58c4dd"},
  // ---- government-side sectors (a power map needs these) ----
  gov:          {name:"Government & Political", color:"#5b8def"},
  sovereign:    {name:"Sovereign Capital",      color:"#e8b64c"},
  education:    {name:"Education & Research",   color:"#8bc34a"},
  conglomerate: {name:"Family Conglomerates",   color:"#b0a08a"},
};

const INSTITUTIONS = [
  // — State core
  {id:"qgov",       n:"State of Qatar (Amiri Diwan)", s:"gov", t:0, p:100, short:"Amiri Diwan"},
  {id:"cabinet",    n:"Council of Ministers",         s:"gov", t:0, p:92,  short:"Cabinet"},
  {id:"shura",      n:"Shura Council",                s:"gov", t:1, p:70,  short:"Shura Council"},
  {id:"mofin",      n:"Ministry of Finance",          s:"gov", t:1, p:86,  short:"MoF"},
  {id:"mofa_q",     n:"Ministry of Foreign Affairs",  s:"gov", t:1, p:88,  short:"MoFA"},
  {id:"moi_q",      n:"Ministry of Interior",         s:"gov", t:1, p:86,  short:"MoI"},
  {id:"mod_q",      n:"Ministry of Defence",          s:"gov", t:1, p:84,  short:"MoD"},
  {id:"moci",      n:"Ministry of Commerce & Industry", s:"gov", t:1, p:78, short:"MoCI"},
  {id:"mocit",     n:"Ministry of Communications & IT", s:"gov", t:1, p:74, short:"MCIT"},
  {id:"moph",      n:"Ministry of Public Health",     s:"gov", t:1, p:78,  short:"MoPH"},
  {id:"momun_q",   n:"Ministry of Municipality",      s:"gov", t:1, p:70,  short:"MoMun"},
  {id:"mot_q",     n:"Ministry of Transport",         s:"gov", t:1, p:72,  short:"MoT"},
  {id:"moehe_q",   n:"Ministry of Education & Higher Education", s:"education", t:1, p:76, short:"MoEHE"},
  {id:"molsa_q",   n:"Ministry of Labour",            s:"gov", t:1, p:70,  short:"MoL"},
  {id:"moecc_q",   n:"Ministry of Environment & Climate Change", s:"gov", t:1, p:68, short:"MoECC"},
  {id:"qcb",       n:"Qatar Central Bank",            s:"finance", t:1, p:86, short:"QCB"},
  {id:"qfc",       n:"Qatar Financial Centre",        s:"finance", t:1, p:76, short:"QFC"},
  {id:"qfz",       n:"Qatar Free Zones Authority",    s:"gov", t:1, p:72,  short:"QFZ"},
  // — Sovereign capital
  {id:"qia",       n:"Qatar Investment Authority",    s:"sovereign", t:1, p:97, short:"QIA"},
  {id:"qatar_holding", n:"Qatar Holding LLC",         s:"sovereign", t:1, p:72, short:"Qatar Holding"},
  {id:"qatariddiar", n:"Qatari Diar",                 s:"realestate", t:2, p:78, short:"Qatari Diar"},
  {id:"hassad",    n:"Hassad Food",                   s:"consumer_stap", t:2, p:62, short:"Hassad"},
  {id:"katarahosp", n:"Katara Hospitality",           s:"consumer_disc", t:2, p:62, short:"Katara Hospitality"},
  // — Energy & utilities
  {id:"qatarenergy", n:"QatarEnergy",                 s:"energy", t:1, p:97, short:"QatarEnergy"},
  {id:"qelng",     n:"QatarEnergy LNG",               s:"energy", t:2, p:82, short:"QatarEnergy LNG"},
  {id:"nakilat",   n:"Nakilat (Qatar Gas Transport)", s:"energy", t:2, p:72, short:"Nakilat"},
  {id:"industriesqatar", n:"Industries Qatar",        s:"materials", t:2, p:74, short:"Industries Qatar"},
  {id:"qafco",     n:"Qatar Fertiliser Company",      s:"materials", t:2, p:66, short:"QAFCO"},
  {id:"qapco",     n:"Qatar Petrochemical Company",   s:"materials", t:2, p:62, short:"QAPCO"},
  {id:"qatalum",   n:"Qatar Aluminium (Qatalum)",     s:"materials", t:2, p:62, short:"Qatalum"},
  {id:"qewc",      n:"Nebras Energy",  s:"utilities", t:1, p:76, short:"Nebras Energy"},
  {id:"nebras",    n:"Nebras Power",                  s:"utilities", t:2, p:64, short:"Nebras"},
  {id:"kahramaa",  n:"Kahramaa (General Electricity & Water)", s:"utilities", t:2, p:70, short:"Kahramaa"},
  // — Finance
  {id:"qnb",       n:"QNB Group",                     s:"finance", t:1, p:90, short:"QNB"},
  {id:"qib",       n:"Qatar Islamic Bank",            s:"finance", t:1, p:78, short:"QIB"},
  {id:"cbq",       n:"Commercial Bank of Qatar",      s:"finance", t:2, p:70, short:"Commercial Bank"},
  {id:"masraf",    n:"Masraf Al Rayan",               s:"finance", t:2, p:70, short:"Masraf Al Rayan"},
  {id:"dohabank",  n:"Doha Bank",                     s:"finance", t:2, p:64, short:"Doha Bank"},
  {id:"qse",       n:"Qatar Stock Exchange",          s:"finance", t:2, p:70, short:"QSE"},
  // — Telecom / media
  {id:"ooredoo",   n:"Ooredoo Group",                 s:"comm", t:1, p:80, short:"Ooredoo"},
  {id:"vodafoneqatar", n:"Vodafone Qatar",            s:"comm", t:2, p:60, short:"Vodafone Qatar"},
  {id:"aljazeera", n:"Al Jazeera Media Network",      s:"comm", t:1, p:86, short:"Al Jazeera"},
  {id:"bein",      n:"beIN Media Group",              s:"comm", t:1, p:78, short:"beIN"},
  // — Culture, sport
  {id:"qm",        n:"Qatar Museums",                 s:"gov", t:1, p:76, short:"Qatar Museums"},
  {id:"qoc",       n:"Qatar Olympic Committee",       s:"gov", t:1, p:72, short:"QOC"},
  {id:"qsi",       n:"Qatar Sports Investments",      s:"comm", t:1, p:76, short:"QSI"},
  {id:"psg",       n:"Paris Saint-Germain",           s:"comm", t:2, p:72, short:"PSG"},
  {id:"scdl",      n:"SC Delivery & Legacy (World Cup legacy)", s:"gov", t:2, p:64, short:"SC Legacy"},
  {id:"qta",       n:"Qatar Tourism",                 s:"gov", t:2, p:62, short:"Qatar Tourism"},
  // — Education & research
  {id:"qf",        n:"Qatar Foundation",              s:"education", t:1, p:90, short:"Qatar Foundation"},
  {id:"hbku",      n:"Hamad Bin Khalifa University",  s:"education", t:2, p:66, short:"HBKU"},
  {id:"qu",        n:"Qatar University",              s:"education", t:2, p:66, short:"Qatar University"},
  // — Health
  {id:"hmc",       n:"Hamad Medical Corporation",     s:"health", t:1, p:76, short:"HMC"},
  {id:"sidra",     n:"Sidra Medicine",                s:"health", t:2, p:66, short:"Sidra"},
  // — Real estate & urban
  {id:"msheireb",  n:"Msheireb Properties",           s:"realestate", t:2, p:66, short:"Msheireb"},
  {id:"barwa",     n:"Barwa Real Estate",             s:"realestate", t:2, p:64, short:"Barwa"},
  {id:"udc",       n:"United Development Company",    s:"realestate", t:2, p:62, short:"UDC"},
  // — Transport
  {id:"qatarairways", n:"Qatar Airways",              s:"industry", t:1, p:88, short:"Qatar Airways"},
  {id:"hia",       n:"Hamad International Airport (MATAR)", s:"industry", t:2, p:74, short:"HIA"},
  {id:"mwani",     n:"Mwani Qatar (Ports)",           s:"industry", t:2, p:64, short:"Mwani"},
  {id:"qatarrail", n:"Qatar Rail",                    s:"industry", t:2, p:62, short:"Qatar Rail"},
  {id:"milaha",    n:"Milaha (Qatar Navigation)",     s:"industry", t:2, p:64, short:"Milaha"},
  // — Defense
  {id:"barzan",    n:"Barzan Holdings",               s:"industry", t:2, p:66, short:"Barzan"},
  // — Agrifood
  {id:"baladna",   n:"Baladna",                       s:"consumer_stap", t:2, p:64, short:"Baladna"},
  // — Family conglomerates (private)
  {id:"alfaisal",  n:"Al Faisal Holding",             s:"conglomerate", t:3, p:70, short:"Al Faisal"},
  {id:"aamal",     n:"Aamal Company",                 s:"conglomerate", t:3, p:62, short:"Aamal"},
  {id:"pih",       n:"Power International Holding",   s:"conglomerate", t:3, p:68, short:"PIH"},
  {id:"mannaicorp", n:"Mannai Corporation",           s:"conglomerate", t:3, p:60, short:"Mannai"},
  {id:"alfardan",  n:"Alfardan Group",                s:"conglomerate", t:3, p:62, short:"Alfardan"},
  {id:"almana",    n:"Al Mana Group",                 s:"conglomerate", t:3, p:60, short:"Al Mana"},
  // — International energy partners (North Field / LNG)
  {id:"exxonmobil", n:"ExxonMobil",                   s:"energy", t:3, p:70, short:"ExxonMobil"},
  {id:"shell",     n:"Shell",                         s:"energy", t:3, p:70, short:"Shell"},
  {id:"totalenergies", n:"TotalEnergies",             s:"energy", t:3, p:72, short:"TotalEnergies"},
  {id:"conocophillips", n:"ConocoPhillips",           s:"energy", t:3, p:66, short:"ConocoPhillips"},
  {id:"eni",       n:"Eni",                           s:"energy", t:3, p:64, short:"Eni"},
  {id:"sinopec",   n:"Sinopec",                       s:"energy", t:3, p:60, short:"Sinopec"},
  {id:"cnpc",      n:"CNPC",                          s:"energy", t:3, p:58, short:"CNPC"},
  {id:"lst_eres", n:"Ezdan Holding Group Q.P.S.C.", s:"realestate", t:2, p:60, short:"Ezdan"},
  {id:"lst_igrd", n:"Estithmar Holding Q.P.S.C.", s:"conglomerate", t:2, p:62, short:"IGRD"},
  {id:"lst_dubk", n:"Dukhan Bank Q.P.S.C.", s:"finance", t:2, p:64, short:"Dukhan Bank"},
  {id:"lst_qiik", n:"Qatar International Islamic Bank Q.P.S.C.", s:"finance", t:2, p:64, short:"QIIK"},
  {id:"lst_mphc", n:"Mesaieed Petrochemical Holding Company Q.P.S.C.", s:"materials", t:2, p:58, short:"MPHC"},
  {id:"lst_qfls", n:"Qatar Fuel Company Q.P.S.C. (WOQOD)", s:"energy", t:2, p:64, short:"WOQOD"},
  {id:"lst_abqk", n:"Ahli Bank Q.P.S.C.", s:"finance", t:2, p:58, short:"Ahli Bank Q.P.S.C."},
  {id:"lst_qamc", n:"Qatar Aluminium Manufacturing Company Q.P.S.C.", s:"materials", t:2, p:60, short:"QAMC"},
  {id:"lst_qati", n:"Qatar Insurance Company Q.S.P.C.", s:"finance", t:2, p:68, short:"QIC Group"},
  {id:"lst_zhcd", n:"Zad Holding Company Q.P.S.C.", s:"consumer_stap", t:2, p:56, short:"ZHCD"},
  {id:"lst_giss", n:"Gulf International Services Q.P.S.C.", s:"energy", t:2, p:64, short:"GISS"},
  {id:"lst_qfbq", n:"Lesha Bank LLC (formerly Qatar First Bank)", s:"finance", t:2, p:60, short:"Lesha Bank"},
  {id:"lst_mers", n:"Al Meera Consumer Goods Company Q.P.S.C.", s:"consumer_stap", t:2, p:57, short:"Al Meera"},
  {id:"lst_qgri", n:"Qatar General Insurance & Reinsurance Company Q.P.S.C.", s:"finance", t:2, p:56, short:"QGRI"},
  {id:"lst_meza", n:"MEEZA QSTP-LLC", s:"tech", t:2, p:60, short:"MEEZA"},
  {id:"lst_qigd", n:"Qatari Investors Group Q.P.S.C.", s:"conglomerate", t:2, p:58, short:"QIGD"},
  {id:"lst_qncd", n:"Qatar National Cement Company Q.P.S.C.", s:"materials", t:2, p:60, short:"QNCD"},
  {id:"lst_mcgs", n:"Medicare Group Q.P.S.C.", s:"health", t:2, p:57, short:"MCGS"},
  {id:"lst_dohi", n:"Doha Insurance Group Q.P.S.C.", s:"finance", t:2, p:56, short:"DOHI"},
  {id:"lst_gwcs", n:"Gulf Warehousing Company Q.P.S.C. (GWC)", s:"industry", t:2, p:58, short:"GWCS"},
  {id:"lst_qisi", n:"Qatar Islamic Insurance Group Q.P.S.C.", s:"finance", t:2, p:55, short:"QISI"},
  {id:"lst_bema", n:"Damaan Islamic Insurance Company (Beema) Q.P.S.C.", s:"finance", t:2, p:50, short:"BEMA"},
  {id:"lst_qimd", n:"Qatar Industrial Manufacturing Company Q.P.S.C.", s:"materials", t:2, p:50, short:"QIMD"},
  {id:"lst_siis", n:"Salam International Investment Limited Q.P.S.C.", s:"conglomerate", t:2, p:58, short:"SIIS"},
  {id:"lst_akhi", n:"Al Khaleej Takaful Insurance Company Q.P.S.C.", s:"finance", t:2, p:54, short:"AKHI"},
  {id:"lst_qlmi", n:"QLM Life & Medical Insurance Company Q.P.S.C.", s:"finance", t:2, p:58, short:"QLMI"},
  {id:"lst_mfms", n:"Mosanada Facility Management Services Q.P.S.C.", s:"industry", t:2, p:50, short:"MFMS"},
  {id:"lst_mrds", n:"Mazaya Real Estate Development Q.P.S.C.", s:"realestate", t:2, p:50, short:"MRDS"},
  {id:"lst_mhar", n:"Al Mahhar Holding Company Q.P.S.C.", s:"conglomerate", t:2, p:50, short:"MHAR"},
  {id:"lst_nlcs", n:"Alijarah Holding Q.P.S.C.", s:"finance", t:2, p:50, short:"NLCS"},
  {id:"lst_mkdm", n:"Mekdam Holding Group Q.P.S.C.", s:"industry", t:2, p:58, short:"MKDM"},
  {id:"lst_dbis", n:"Dlala Brokerage and Investment Holding Company Q.P.S.C.", s:"finance", t:2, p:50, short:"DBIS"},
  {id:"lst_wdam", n:"Widam Food Company Q.P.S.C.", s:"consumer_stap", t:2, p:57, short:"Widam Food"},
  {id:"lst_tqes", n:"Qatar Electronic Systems Company (Techno Q) Q.P.S.C.", s:"tech", t:2, p:56, short:"TQES"},
  {id:"lst_qcfs", n:"Qatar Cinema and Film Distribution Co. Q.P.S.C.", s:"consumer_disc", t:2, p:50, short:"QCFS"},
  {id:"lst_qgmd", n:"Qatari German Company for Medical Devices Q.P.S.C.", s:"health", t:2, p:50, short:"QGMD"},
  {id:"lst_ihgs", n:"INMA Holding Company Q.P.S.C.", s:"conglomerate", t:2, p:50, short:"IHGS"},
  {id:"lst_falh", n:"Al Faleh Educational Holding Company Q.P.S.C.", s:"consumer_disc", t:2, p:50, short:"FALH"},
  {id:"lst_qois", n:"Qatar Oman Investment Company Q.S.C.", s:"finance", t:2, p:50, short:"QOIS"},
  {id:"qatar_duty_free", n:"Qatar Duty Free", s:"industry", t:2, p:60, short:"Qatar Duty Free"},
  {id:"qas", n:"Qatar Aviation Services", s:"industry", t:2, p:56, short:"QAS"},
  {id:"qatar_executive", n:"Qatar Executive", s:"industry", t:3, p:54, short:"Qatar Executive"},
  {id:"al_maha_services", n:"Al Maha Services", s:"industry", t:3, p:52, short:"Al Maha Services"},
  {id:"qr_cargo", n:"Qatar Airways Cargo", s:"industry", t:2, p:60, short:"QR Cargo"},
  {id:"discover_qatar", n:"Discover Qatar", s:"consumer_disc", t:3, p:52, short:"Discover Qatar"},
  {id:"qacc", n:"Qatar Aircraft Catering Company", s:"industry", t:3, p:54, short:"QACC"},
  {id:"qafac", n:"Qatar Fuel Additives Company", s:"materials", t:3, p:54, short:"QAFAC"},
  {id:"oryx_gtl", n:"Oryx GTL", s:"energy", t:3, p:54, short:"Oryx GTL"},
  {id:"laffan_refinery", n:"Laffan Refinery Company", s:"energy", t:2, p:56, short:"Laffan Refinery"},
  {id:"invest_qatar", n:"Invest Qatar", s:"gov", t:2, p:60, short:"Invest Qatar"},
  {id:"ashghal", n:"Public Works Authority (Ashghal)", s:"gov", t:2, p:64, short:"Ashghal"},
  {id:"qdb", n:"Qatar Development Bank", s:"finance", t:2, p:60, short:"QDB"},
  {id:"qstp", n:"Qatar Science & Technology Park", s:"gov", t:2, p:56, short:"QSTP"},
  {id:"manateq", n:"Manateq (Economic Zones Company)", s:"gov", t:2, p:58, short:"Manateq"},
  {id:"qfma", n:"Qatar Financial Markets Authority", s:"gov", t:2, p:60, short:"QFMA"},
  {id:"media_city_qatar", n:"Media City Qatar", s:"gov", t:3, p:52, short:"Media City Qatar"},
  {id:"darwish", n:"Darwish Holding", s:"conglomerate", t:3, p:63, short:"Darwish Holding"},
  {id:"abuissa", n:"AbuIssa Holding", s:"consumer_disc", t:3, p:56, short:"AbuIssa Holding"},
  {id:"mbhh", n:"Mohamed Bin Hamad Holding", s:"conglomerate", t:3, p:54, short:"MBHH"},
  {id:"gulf_helicopters", n:"Global Helicopter Company", s:"industry", t:3, p:54, short:"Global Helicopter Co."},
  {id:"cra_qatar", n:"Communications Regulatory Authority", s:"comm", t:2, p:58, short:"CRA Qatar"},
  {id:"moc_qatar", n:"Ministry of Culture", s:"gov", t:1, p:64, short:"MoC Qatar"},
  {id:"psa_qatar", n:"Planning and Statistics Authority", s:"gov", t:2, p:62, short:"PSA Qatar"},
  {id:"public_prosecution", n:"Public Prosecution", s:"gov", t:2, p:64, short:"Public Prosecution"},
  {id:"qatar_chamber", n:"Qatar Chamber of Commerce and Industry", s:"gov", t:2, p:54, short:"Qatar Chamber"},
  {id:"gac_qatar", n:"General Authority of Customs", s:"gov", t:2, p:62, short:"GAC Qatar"},
  {id:"moj_qatar", n:"Ministry of Justice", s:"gov", t:1, p:66, short:"MoJ Qatar"},
  {id:"ncsa_qatar", n:"National Cyber Security Agency", s:"tech", t:2, p:60, short:"NCSA Qatar"},
  {id:"grsia_daman", n:"General Retirement and Social Insurance Authority", s:"sovereign", t:1, p:64, short:"GRSIA (Daman)"},
  {id:"gen_tax_authority", n:"General Tax Authority", s:"gov", t:2, p:65, short:"Gen Tax Authority"},
  {id:"alrayan_investment", n:"AlRayan Investment LLC", s:"finance", t:3, p:58, short:"AlRayan Investment"},
  {id:"north_oil", n:"North Oil Company", s:"energy", t:2, p:62, short:"North Oil Co"},
  {id:"gulf_drilling_intl", n:"Gulf Drilling International Limited", s:"energy", t:3, p:54, short:"Gulf Drilling Intl"},
  {id:"acrps_doha_inst", n:"Arab Center for Research and Policy Studies", s:"education", t:3, p:54, short:"ACRPS Doha Inst"},
  {id:"muntajat", n:"Qatar Chemical and Petrochemical Marketing and Distribution Company", s:"materials", t:2, p:60, short:"Muntajat"},
  {id:"qvc", n:"Qatar Vinyl Company Ltd", s:"materials", t:3, p:55, short:"QVC"},
  {id:"qatofin", n:"Qatofin Company Limited", s:"materials", t:3, p:54, short:"Qatofin"},
  {id:"doha_investment", n:"Doha Investment", s:"sovereign", t:1, p:82, short:"Doha Investment"},
  {id:"al_shamlan_hldg", n:"Marzooq Shamlan Al Shamlan Holding", s:"consumer_disc", t:3, p:54, short:"Al Shamlan Hldg"},
  {id:"udst", n:"University of Doha for Science and Technology", s:"education", t:2, p:60, short:"UDST"},
  {id:"ali_bin_ali", n:"Ali Bin Ali Holding", s:"consumer_disc", t:3, p:58, short:"Ali Bin Ali"},
  {id:"al_attiya_motors", n:"Al Attiya Motors & Trading Company", s:"consumer_disc", t:3, p:52, short:"Al Attiya Motors"},
  {id:"qatar_media", n:"Qatar Media Corporation", s:"comm", t:1, p:62, short:"Qatar Media Corp"},
  {id:"traffic_dept_qatar", n:"General Directorate of Traffic", s:"gov", t:3, p:58, short:"Traffic Dept (Qatar)"},
  {id:"qcaa", n:"Qatar Civil Aviation Authority", s:"industry", t:2, p:64, short:"QCAA"},
  {id:"phcc_qatar", n:"Primary Health Care Corporation (Qatar)", s:"health", t:2, p:62, short:"PHCC Qatar"},
  {id:"qatar_awqaf_ministry", n:"Ministry of Awqaf and Islamic Affairs (Qatar)", s:"gov", t:1, p:66, short:"Qatar Awqaf Ministry"},
  {id:"tamim_bin_hamad", n:"Tamim bin Hamad University for Military and Technology Sciences", s:"education", t:1, p:66, short:"Tamim Univ (Military)"},
  {id:"al_darwish", n:"Al Darwish Holding", s:"conglomerate", t:3, p:58, short:"Al Darwish Holding"},
  {id:"abu_issa", n:"Abu Issa Holding", s:"consumer_disc", t:3, p:57, short:"Abu Issa Holding"},
  {id:"al_muftah", n:"Al Muftah Group", s:"conglomerate", t:3, p:57, short:"Al Muftah Group"},
  {id:"al_jaidah", n:"Al Jaidah Group", s:"conglomerate", t:3, p:56, short:"Al Jaidah Group"},
  {id:"qe_renewables", n:"QatarEnergy Renewable Solutions", s:"energy", t:2, p:62, short:"QE Renewables"},
  {id:"ras_laffan_petrochem", n:"Ras Laffan Petrochemicals Company", s:"materials", t:2, p:60, short:"Ras Laffan Petrochem"},
  {id:"rloc", n:"Ras Laffan Olefins Company", s:"materials", t:3, p:56, short:"RLOC"},
  {id:"q_chem", n:"Qatar Chemical Company", s:"materials", t:3, p:56, short:"Q-Chem"},
  {id:"qnb_capital", n:"QNB Capital", s:"finance", t:2, p:58, short:"QNB Capital"},
  {id:"teyseer", n:"Teyseer Group", s:"conglomerate", t:3, p:58, short:"Teyseer Group"},
  {id:"nbk", n:"Nasser Bin Khaled Holdings", s:"conglomerate", t:3, p:56, short:"NBK Group"},
  {id:"weill_cornell_qatar", n:"Weill Cornell Medicine-Qatar", s:"education", t:2, p:58, short:"Weill Cornell Qatar"},
  {id:"georgetown_qatar", n:"Georgetown University in Qatar", s:"education", t:3, p:56, short:"Georgetown Qatar"},
  {id:"northwestern_qatar", n:"Northwestern University in Qatar", s:"education", t:3, p:54, short:"Northwestern Qatar"},
  {id:"qatar_natl_library", n:"Qatar National Library", s:"education", t:2, p:56, short:"Qatar Natl Library"},
  {id:"dar_al_sharq", n:"Dar Al Sharq", s:"comm", t:3, p:52, short:"Dar Al Sharq"},
  {id:"positron_ai", n:"Positron AI", s:"tech", t:3, p:52, short:"Positron AI"},
  {id:"alternatifbank", n:"Alternatifbank A.S.", s:"finance", t:3, p:52, short:"Alternatifbank"},
  {id:"community_college", n:"Community College of Qatar", s:"education", t:2, p:56, short:"Community College"},
  {id:"qfba", n:"Qatar Finance and Business Academy", s:"education", t:3, p:51, short:"QFBA"},
  {id:"aj_centre_studies", n:"Al Jazeera Centre for Studies", s:"comm", t:3, p:53, short:"AJ Centre Studies"},
  {id:"al_raya", n:"Al Raya", s:"comm", t:2, p:55, short:"Al Raya"},
  {id:"aspetar", n:"Aspetar", s:"health", t:2, p:57, short:"Aspetar"},
  {id:"npc", n:"National Planning Council", s:"gov", t:1, p:64, short:"NPC"},
  {id:"qna", n:"Qatar News Agency", s:"comm", t:2, p:58, short:"QNA"},
  {id:"al_koot_insurance", n:"Al Koot Insurance and Reinsurance Company", s:"finance", t:3, p:56, short:"Al Koot Insurance"},
  {id:"qatar_biobank", n:"Qatar Biobank", s:"health", t:3, p:54, short:"Qatar Biobank"},
  {id:"qatar_steel", n:"Qatar Steel Company (QASCO)", s:"materials", t:2, p:58, short:"Qatar Steel"},
  {id:"insead", n:"INSEAD", s:"education", t:3, p:54, short:"INSEAD"},
  {id:"dolphin_energy", n:"Dolphin Energy Limited", s:"energy", t:2, p:57, short:"Dolphin Energy"},
  {id:"buzwair", n:"Buzwair Group", s:"materials", t:3, p:55, short:"Buzwair Group"},
  {id:"qatar_social_work", n:"Qatar Social Work Foundation", s:"gov", t:2, p:58, short:"Qatar Social Work Fdn"},
  {id:"wifaq_center", n:"Wifaq Family Consulting Centre", s:"gov", t:3, p:50, short:"Wifaq Center"},
  {id:"qai", n:"Qai", s:"tech", t:2, p:72, short:"Qai"},
  {id:"islamic_grp", n:"Islamic Holding Group", s:"finance", t:3, p:52, short:"Islamic Holding Grp"},
  {id:"qatar_diamond_exchange", n:"Qatar Diamond Exchange", s:"finance", t:3, p:52, short:"Qatar Diamond Exchange"},
  {id:"qatar_leadership_centre", n:"Qatar Leadership Centre", s:"education", t:2, p:60, short:"Qatar Leadership Cen…"},
  {id:"qatar_crafts_council", n:"Qatar Fashion and Crafts Council", s:"gov", t:3, p:52, short:"Qatar Crafts Council"},
  {id:"elegancia", n:"Elegancia Group", s:"industry", t:3, p:54, short:"Elegancia Group"},
  {id:"al_sraiya", n:"Al Sraiya Holding Group", s:"conglomerate", t:3, p:54, short:"Al Sraiya Holding"},
  {id:"al_rayyan_tv", n:"Al Rayyan TV", s:"comm", t:3, p:54, short:"Al Rayyan TV"},
  {id:"me_council", n:"Middle East Council on Global Affairs", s:"education", t:2, p:58, short:"ME Council"},
  {id:"basf_coatings", n:"BASF Coatings (Carlyle/QIA venture)", s:"materials", t:2, p:58, short:"BASF Coatings"},
  {id:"qsalt", n:"Qatar Salt Products Company", s:"materials", t:3, p:53, short:"QSalt"},
  {id:"al_attiyah_fdn", n:"Abdullah Bin Hamad Al-Attiyah Foundation For Energy and Sustainable Development", s:"energy", t:3, p:54, short:"Al-Attiyah Fdn"},
  {id:"al_ahli_hospital", n:"Al Ahli Hospital", s:"health", t:3, p:54, short:"Al Ahli Hospital"},
  {id:"qinvest", n:"QInvest LLC", s:"finance", t:2, p:58, short:"QInvest"},
  {id:"al_jazeera_finance", n:"Al Jazeera Finance Company", s:"finance", t:3, p:52, short:"Al Jazeera Finance"},
  {id:"acta", n:"Administrative Control and Transparency Authority", s:"gov", t:2, p:60, short:"ACTA"},
  {id:"qfcra", n:"Qatar Financial Centre Regulatory Authority", s:"gov", t:2, p:64, short:"QFCRA"},
  {id:"sjc", n:"Supreme Judiciary Council", s:"gov", t:2, p:66, short:"SJC"},
  {id:"nhrc", n:"National Human Rights Committee", s:"gov", t:2, p:56, short:"NHRC"},
  {id:"cgb", n:"Civil Service and Government Development Bureau", s:"gov", t:2, p:58, short:"CGB"},
  {id:"assets", n:"Assets Group", s:"realestate", t:3, p:60, short:"Assets Group"},
  {id:"qatarenergy_trading", n:"QatarEnergy Trading LLC", s:"energy", t:2, p:60, short:"QatarEnergy Trading"},
  {id:"msdf", n:"Ministry of Social Development and Family", s:"gov", t:1, p:66, short:"MSDF"},
  {id:"msy", n:"Ministry of Sports and Youth", s:"gov", t:1, p:62, short:"MSY"},
  {id:"cabinet_secretariat", n:"General Secretariat of the Council of Ministers", s:"gov", t:1, p:70, short:"Cabinet Secretariat"},
  {id:"qnbfs", n:"QNB Financial Services", s:"finance", t:2, p:58, short:"QNBFS"},
  {id:"x2_ventures", n:"X2 Ventures", s:"finance", t:3, p:54, short:"X2 Ventures"},
  {id:"state_audit_bureau", n:"State Audit Bureau", s:"gov", t:1, p:65, short:"State Audit Bureau"},
  {id:"qrdi_council", n:"Qatar Research, Development and Innovation Council", s:"tech", t:2, p:58, short:"QRDI Council"},
  {id:"lusail_real_estate", n:"Lusail Real Estate Development Company", s:"realestate", t:2, p:56, short:"Lusail Real Estate"},
  {id:"ras_bufontas_fz", n:"Ras Bufontas Free Zone", s:"gov", t:2, p:56, short:"Ras Bufontas FZ"},
  {id:"umm_alhoul_fz", n:"Umm Alhoul Free Zone", s:"gov", t:2, p:56, short:"Umm Alhoul FZ"},
  {id:"vcuarts_qatar", n:"VCUarts Qatar", s:"education", t:3, p:54, short:"VCUarts Qatar"},
  {id:"hec_paris_qatar", n:"HEC Paris in Qatar", s:"education", t:3, p:54, short:"HEC Paris Qatar"},
  {id:"cmu_qatar", n:"Carnegie Mellon University in Qatar", s:"education", t:3, p:56, short:"CMU Qatar"},
  {id:"lusail_university", n:"Lusail University", s:"education", t:3, p:54, short:"Lusail University"},
  {id:"difi", n:"Doha International Family Institute", s:"gov", t:3, p:54, short:"DIFI"},
  {id:"cmc", n:"Central Municipal Council", s:"gov", t:2, p:58, short:"CMC"},
  {id:"katara_foundation", n:"Katara Cultural Village Foundation", s:"gov", t:2, p:60, short:"Katara Foundation"},
  {id:"daam_fund", n:"Social and Sport Contribution Fund", s:"sovereign", t:1, p:64, short:"DAAM Fund"},
  {id:"qgosm", n:"Qatar General Organization for Standards and Metrology", s:"gov", t:2, p:60, short:"QGOSM"},
  {id:"competition_cmte", n:"Competition Protection and Anti-Monopoly Committee", s:"gov", t:2, p:58, short:"Competition Cmte"},
  {id:"q_post", n:"Qatar Postal Services Company", s:"comm", t:2, p:58, short:"Q-Post"},
  {id:"mowasalat", n:"Mowasalat (Karwa)", s:"industry", t:2, p:60, short:"Mowasalat"},
  {id:"qnbn", n:"Qatar National Broadband Network", s:"comm", t:2, p:58, short:"QNBN"},
  {id:"gbi", n:"Gulf Bridge International", s:"comm", t:2, p:56, short:"GBI"},
  {id:"aspire_zone", n:"Aspire Zone Foundation", s:"gov", t:2, p:62, short:"Aspire Zone"},
  {id:"qfa", n:"Qatar Football Association", s:"gov", t:2, p:60, short:"QFA"},
  {id:"qnrf", n:"Qatar National Research Fund", s:"education", t:2, p:56, short:"QNRF"},
  {id:"civil_defence", n:"General Directorate of Civil Defence", s:"gov", t:2, p:58, short:"Civil Defence"},
  {id:"dandy", n:"Dandy Ltd Company Q.P.S.C.", s:"consumer_stap", t:2, p:52, short:"Dandy"},
  {id:"golden_pass_lng", n:"Golden Pass LNG", s:"energy", t:2, p:60, short:"Golden Pass LNG"},
  {id:"indosat_ooredoo", n:"Indosat Ooredoo Hutchison Tbk", s:"comm", t:2, p:66, short:"Indosat Ooredoo"},
  {id:"food_safety_auth", n:"General Authority for Food Safety", s:"gov", t:2, p:58, short:"Food Safety Auth"},
  {id:"qatar_charity", n:"Qatar Charity", s:"gov", t:3, p:57, short:"Qatar Charity"},
  {id:"education_above_all", n:"Education Above All Foundation", s:"gov", t:2, p:60, short:"Education Above All"},
  {id:"silatech", n:"Silatech", s:"gov", t:3, p:53, short:"Silatech"},
  {id:"qatar_red_crescent", n:"Qatar Red Crescent Society", s:"health", t:3, p:56, short:"Qatar Red Crescent"},
  {id:"qnb_finansbank", n:"QNB Finansbank A.S.", s:"finance", t:2, p:62, short:"QNB Finansbank"},
  {id:"dibsy", n:"Dibsy", s:"tech", t:3, p:54, short:"Dibsy"},
  {id:"alfardan_automobiles", n:"Alfardan Automobiles", s:"consumer_disc", t:2, p:58, short:"Alfardan Automobiles"},
  {id:"alfardan_jewellery", n:"Alfardan Jewellery", s:"consumer_disc", t:3, p:54, short:"Alfardan Jewellery"},
  {id:"alfardan_exchange", n:"Alfardan Exchange", s:"finance", t:2, p:56, short:"Alfardan Exchange"},
  {id:"jaidah_motors", n:"Jaidah Motors and Trading Company", s:"consumer_disc", t:2, p:56, short:"Jaidah Motors Co."},
  {id:"jaidah_energy", n:"Jaidah Energy", s:"energy", t:3, p:52, short:"Jaidah Energy"},
  {id:"qcri", n:"Qatar Computing Research Institute", s:"education", t:2, p:58, short:"QCRI"},
  {id:"qdvc", n:"Qatari Diar Vinci Construction", s:"industry", t:2, p:60, short:"QDVC"},
  {id:"qpm", n:"Qatar Project Management", s:"industry", t:3, p:54, short:"QPM"},
  {id:"es_hailsat", n:"Es'hailSat (Qatar Satellite Company)", s:"comm", t:2, p:62, short:"Es'hailSat"},
  {id:"al_jazi_real", n:"Al Jazi Real Estate Investment Company", s:"realestate", t:3, p:52, short:"Al Jazi Real Estate"},
  {id:"al_farman_investment", n:"Al Farman Investment and International Trading", s:"finance", t:3, p:50, short:"Al Farman Investment"},
  {id:"intl_financial_sec", n:"International Financial Securities", s:"finance", t:3, p:50, short:"Intl Financial Sec."},
  {id:"ucc", n:"UCC Holding", s:"industry", t:3, p:64, short:"UCC Holding"},
  {id:"aura", n:"Aura Group", s:"consumer_disc", t:3, p:58, short:"Aura Group"},
  {id:"artic", n:"Al Rayyan Tourism Investment Company", s:"realestate", t:3, p:55, short:"ARTIC"},
  {id:"jaidah_heavy_equip", n:"Jaidah Heavy Equipment", s:"industry", t:3, p:56, short:"Jaidah Heavy Equip."},
  {id:"aba_medical", n:"Ali Bin Ali Medical W.L.L.", s:"health", t:3, p:57, short:"ABA Medical"},
  {id:"nbk_heavy_equip", n:"Nasser Bin Khaled Heavy Equipment", s:"industry", t:3, p:55, short:"NBK Heavy Equip."},
  {id:"nbk_service_ctrs", n:"Nasser Bin Khaled Service Centers", s:"industry", t:3, p:53, short:"NBK Service Ctrs"},
  {id:"qatar_auto", n:"Qatar Automobile Company", s:"consumer_disc", t:3, p:55, short:"Qatar Auto Co."},
  {id:"urbacon", n:"UrbaCon Trading & Contracting Company", s:"industry", t:3, p:56, short:"Urbacon"},
  {id:"aswaq", n:"Aswaq for Food Facilities Management Company", s:"consumer_stap", t:3, p:52, short:"Aswaq"},
  {id:"mahaseel", n:"Mahaseel", s:"consumer_stap", t:3, p:52, short:"Mahaseel"},
  {id:"hassad_qatar", n:"Hassad Qatar", s:"consumer_stap", t:3, p:52, short:"Hassad Qatar"},
  {id:"qetaifan_projects", n:"Qetaifan Projects", s:"realestate", t:2, p:58, short:"Qetaifan Projects"},
  {id:"qbri", n:"Qatar Biomedical Research Institute", s:"health", t:3, p:52, short:"QBRI"},
  {id:"qeeri", n:"Qatar Environment and Energy Research Institute", s:"energy", t:3, p:52, short:"QEERI"},
  {id:"tamu_qatar", n:"Texas A&M University at Qatar", s:"education", t:3, p:56, short:"TAMU Qatar"},
  {id:"sesri", n:"Social and Economic Survey Research Institute", s:"education", t:3, p:52, short:"SESRI"},
];

const PEOPLE = [
  // ===== TIER 0 — RULING CORE (Al Thani) =====
  {id:"tamim", n:"H.H. Sheikh Tamim bin Hamad Al Thani", t:0, p:100, s:"gov", roles:[
    ["tamim_bin_hamad","Chairman of the Board of Trustees (ex officio","board","v"],
    ["qoc","Chairman","board","v"],
    ["qgov","Emir of the State of Qatar","political","v"]],
    note:"Apex of the network. Ultimate authority over Qatar's energy wealth, sovereign capital and foreign policy."},
  {id:"hamad_bk", n:"H.H. Sheikh Hamad bin Khalifa Al Thani", t:0, p:88, s:"gov", roles:[
    ["qgov","Father Emir (Emir 1995–2013)","political","v"]],
    note:"Architect of modern Qatar: LNG expansion, Al Jazeera, QIA and Qatar Foundation all date to his reign."},
  {id:"moza", n:"H.H. Sheikha Moza bint Nasser", t:0, p:92, s:"education", roles:[
    ["silatech","Chairperson of the Board of Trustees","board","v"],
    ["education_above_all","Chairperson and Founder","board","v"],
    ["qf","Chairperson","board","v"]],
    note:"Co-founder and chair of Qatar Foundation; the education, science and social-development pillar of the state."},
  {id:"abdullah_dep", n:"H.H. Sheikh Abdullah bin Hamad Al Thani", t:0, p:90, s:"gov", roles:[
    ["qu","Chairman, Board of Regents","board","v"],
    ["qgov","Deputy Emir","political","v"]]},
  {id:"mbar", n:"H.E. Sheikh Mohammed bin Abdulrahman Al Thani", t:0, p:96, s:"gov", roles:[
    ["scdl","Chairman of the Board of Directors","board","v"],
    ["doha_investment","Chairman, Doha Investment (also Prime Minister and Minister of Foreign Affairs of Qatar)","board","v"],
    ["cabinet","Prime Minister","political","v"],
    ["mofa_q","Minister of Foreign Affairs","political","v"],
    ["qia","Chairman","board","v"],
    ["npc","Chairman (ex officio as Prime Minister)","board","v"]],
    note:"'MBAR' — combines head of government, chief diplomat and chairmanship of the sovereign wealth fund."},
  {id:"jassim_bh", n:"H.H. Sheikh Jassim bin Hamad bin Khalifa Al Thani", t:0, p:84, s:"finance", roles:[
    ["qib","Chairman","board","v"]],
    note:"The Emir's brother; chairs Qatar Islamic Bank."},
  {id:"joaan", n:"H.H. Sheikh Joaan bin Hamad Al Thani", t:0, p:80, s:"gov", roles:[
    ["scdl","Vice-Chairman of the Board of Directors","board","v"],
    ["qoc","President","board","v"]]},
  {id:"mayassa", n:"H.E. Sheikha Al-Mayassa bint Hamad Al Thani", t:0, p:84, s:"gov", roles:[
    ["qatar_crafts_council","Chairperson","board","v"],
    ["qatar_leadership_centre","Chairperson of the Board of Directors","board","v"],
    ["qf","Member","board","v"],
    ["qm","Chairperson","board","v"]],
    note:"The Emir's sister; one of the most influential figures in the global art market."},
  {id:"hind", n:"H.E. Sheikha Hind bint Hamad Al Thani", t:0, p:84, s:"education", roles:[
    ["qrdi_council","Vice Chairperson, QRDI Council","board","v"],
    ["hbku","Chairperson, Board of Trustees","board","v"],
    ["qf","Vice Chairperson & CEO","executive","v"],
    ["qoc","Vice President","board","v"]]},
  {id:"khalifa_moi", n:"H.E. Sheikh Khalifa bin Hamad bin Khalifa Al Thani", t:0, p:85, s:"gov", roles:[
    ["cabinet","Minister of Interior","executive","v"],
    ["moi_q","Minister of Interior","political","v"]]},
  {id:"bandar_qcb", n:"H.E. Sheikh Bandar bin Mohammed bin Saoud Al Thani", t:0, p:84, s:"finance", roles:[
    ["qfcra","Chairman","board","v"],
    ["qfma","Chairman, Board of Directors","board","v"],
    ["qcb","Governor","executive","v"]]},
  {id:"mohammed_bhq", n:"H.E. Sheikh Mohammed bin Hamad bin Qassim Al Thani", t:0, p:78, s:"gov", roles:[
    ["qse","Board Member","board","v"],
    ["qfc","Chairman","board","v"],
    ["qf","Member","board","v"],
    ["moci","Minister of Commerce & Industry","political","v"]]},
  {id:"hamad_bt_aj", n:"H.E. Sheikh Hamad bin Thamer Al Thani", t:0, p:82, s:"comm", roles:[
    ["qatar_media","Chairman of the Board of Directors","board","v"],
    ["aljazeera","Chairman","board","v"]]},
  {id:"faisal_bt", n:"H.E. Sheikh Faisal bin Thani Al Thani", t:0, p:78, s:"comm", roles:[
    ["cabinet","Minister of Commerce and Industry","executive","v"],
    ["qse","Chairman","board","v"],
    ["doha_investment","Vice Chairman & Managing Director, Doha Investment (also Minister of Commerce and Industry)","executive","v"],
    ["ooredoo","Chairman","board","v"],
    ["lst_qfbq","Chairman","board","v"],
    ["qia","Chief Investment Officer, Africa & Asia-Pacific (until 2025)","executive","v","former:until 2025"],
    ["qia","Member of the Board","board","v"]]},
  {id:"meshal_amb", n:"H.E. Sheikh Meshal bin Hamad Al Thani", t:0, p:78, s:"gov", roles:[
    ["mofa_q","Ambassador to the United States","political","v"]]},
  {id:"saoud_diwan", n:"H.E. Sheikh Saoud bin Abdulrahman Al Thani", t:0, p:78, s:"gov", roles:[
    ["al_attiyah_fdn","Board Member","board","v"],
    ["npc","Vice Chairman, National Planning Council","board","ns"],
    ["qgov","Chief of the Amiri Diwan (2020–Nov 2024)","political","ns","former:until Nov 2024"],
    ["cabinet","Deputy Prime Minister","political","v"],
    ["mod_q","Minister of State for Defence Affairs","political","v"],
    ["barzan","Chairman","board","ns"]],
    note:"Succeeded Khalid bin Mohamed Al Attiyah as Deputy PM/Minister of State for Defence Affairs in the 12 Nov 2024 Amiri cabinet reshuffle (gco.gov.qa); the Barzan Holdings chairmanship has historically attached to this portfolio (named as chairman in Jan 2026 DIMDEX trade coverage, not yet independently confirmed by an official Barzan/government source)."},
  {id:"abdullah_m_khulaifi", n:"Abdullah bin Mohammed bin Mubarak Al Khulaifi", t:0, p:78, s:"gov", roles:[
    ["qgov","Chief of the Amiri Diwan","political","v"]],
    note:"Appointed by Amiri Order No. 3 of 2024 (12 Nov 2024), succeeding Sheikh Saoud bin Abdulrahman Al Thani; previously head of State Security. Source: The Peninsula/Gulf Times coverage of the Amiri Order; not yet independently confirmed on diwan.gov.qa."},
  {id:"faisal_bq", n:"H.E. Sheikh Faisal bin Qassim Al Thani", t:1, p:80, s:"conglomerate", roles:[
    ["artic","Chairman","board","ns"],
    ["alfaisal","Chairman","board","v"],
    ["aamal","Chairman","board","v"]],
    note:"Qatar's leading private-sector billionaire; hotels, industry, healthcare and services."},
  {id:"abdulla_cbq", n:"H.E. Sheikh Abdulla bin Ali bin Jabor Al Thani", t:1, p:68, s:"finance", roles:[
    ["media_city_qatar","Chairman","board","v"],
    ["cbq","Chairman","board","v"]]},
  {id:"fahad_doha", n:"H.E. Sheikh Fahad bin Mohammad bin Jabor Al Thani", t:1, p:66, s:"finance", roles:[
    ["dohabank","Chairman","board","v"]]},

  // ===== TIER 1 — STATE & CAPITAL OPERATORS =====
  {id:"alkaabi", n:"H.E. Saad Sherida Al-Kaabi", t:1, p:94, s:"energy", roles:[
    ["hia","Chairman, Qatar Airways Group Board of Directors (parent of MATAR/Hamad International Airport)","board","v"],
    ["cabinet","Minister of State for Energy Affairs","political","v"],
    ["qatarenergy","President & CEO","executive","v"],
    ["qatarairways","Chairman","board","v"],
    ["industriesqatar","Chairman and Managing Director","board","v"],
    ["qewc","Chairman","board","v"],
    ["qia","Member of the Board","board","v"]],
    note:"Runs the hydrocarbon engine — the single most consequential operator in Qatar's economy."},
  {id:"alkuwari_fin", n:"H.E. Ali bin Ahmed Al Kuwari", t:1, p:86, s:"finance", roles:[
    ["qdb","Chairman","board","v"],
    ["cabinet","Minister of Finance","executive","v"],
    ["grsia_daman","Chairman of the Board","board","v"],
    ["mofin","Minister of Finance","political","v"],
    ["qnb","Chairman","board","v"],
    ["qia","Member of the Board","board","v"]]},
  {id:"attiyah", n:"H.E. Khalid bin Mohamed Al Attiyah", t:1, p:82, s:"gov", roles:[
    ["qrdi_council","Chairperson, QRDI Council","board","v"],
    ["barzan","Chairman (–Nov 2024)","board","ns","former:until Nov 2024"],
    ["cabinet","Deputy Prime Minister (–Nov 2024)","political","v","former:until Nov 2024"],
    ["mod_q","Minister of State for Defence Affairs (–Nov 2024)","political","ns","former:until Nov 2024"]],
    note:"Lost Deputy PM/Defence Affairs portfolio in the 12 Nov 2024 Amiri cabinet reshuffle (Amiri Order No. 2 of 2024, per gco.gov.qa); succeeded by Sheikh Saoud bin Abdulrahman Al Thani. Now mainly active in motorsport (FIA World Rally-Raid)."},
  {id:"khulaifi", n:"H.E. Dr. Mohammed Al-Khulaifi", t:1, p:76, s:"gov", roles:[
    ["qf","Member","board","v"],
    ["mofa_q","Minister of State (chief mediator)","political","v"]],
    note:"Qatar's lead negotiator in its signature mediation diplomacy."},
  {id:"almannai", n:"H.E. Mohammed bin Ali Al Mannai", t:1, p:74, s:"tech", roles:[
    ["cabinet","Minister of Communications and Information Technology","executive","v"],
    ["qf","Member","board","v"],
    ["mocit","Minister of Communications & IT","political","v"]]},
  {id:"hanan", n:"H.E. Dr. Hanan Mohamed Al Kuwari", t:1, p:80, s:"health", roles:[
    ["qatar_biobank","Chairperson of the Board of Trustees","board","v"],
    ["moph","Minister of Public Health","political","v"],
    ["hmc","Managing Director","executive","v"]]},
  {id:"lolwah", n:"H.E. Lolwah Al-Khater", t:1, p:74, s:"education", roles:[
    ["cabinet","Minister of Education and Higher Education","executive","v"],
    ["moehe_q","Minister of Education & Higher Education","political","v"]],
    note:"Moved from the Foreign Ministry / government spokesperson role to Education & Higher Education in the 12 Nov 2024 cabinet reshuffle."},
  {id:"buthaina", n:"H.E. Buthaina Al Nuaimi", t:1, p:72, s:"gov", roles:[
    ["daam_fund","Member of the Board of Directors","board","v"],
    ["msdf","Minister of Social Development and Family","executive","v"],
    ["qatar_social_work","Minister of Social Development and Family and Chairperson of the Board of Directors of the Qatar Foundation for Social Work","board","v"],
    ["cabinet","Minister of Social Development & Family","political","v"]],
    note:"Moved from Education & Higher Education to Social Development & Family in the 12 Nov 2024 cabinet reshuffle."},
  {id:"alsayed", n:"H.E. Ahmad Al-Sayed", t:1, p:80, s:"gov", roles:[
    ["cabinet","Minister of State","political","v"],
    ["qfz","Chairman (until Apr 2025)","government","v","former:until Apr 2025"]],
    note:"Former QIA CEO. QFZ's board was fully reconstituted by Amiri Decision No. 13/2025 (Apr 2025) with Sheikh Faisal bin Thani bin Faisal Al-Thani as the new Chairperson."},
  {id:"sowaidi", n:"Mohammed Saif Al Sowaidi", t:1, p:86, s:"sovereign", roles:[
    ["qnb","Board Member (QIA-appointed)","board","v"],
    ["qfcra","Board Member","board","v"],
    ["qse","Vice Chairman","board","v"],
    ["qia","Chief Executive Officer","executive","v"],
    ["katarahosp","Chairman","board","v"]]},
  {id:"khelaifi", n:"Nasser Al-Khelaifi", t:1, p:86, s:"comm", roles:[
    ["qsi","Chairman","board","v"],
    ["bein","Chairman","board","v"],
    ["psg","President","executive","v"],
    ["qia","Member of the Board","board","v"]],
    note:"The global face of Qatari sport and sports media — PSG, beIN, European club football politics."},
  {id:"thawadi", n:"Hassan Al Thawadi", t:1, p:76, s:"gov", roles:[
    ["qatar_holding","General Counsel (former)","executive","ns"],
    ["scdl","Secretary-General","executive","v"],
    ["qia","Member of the Board","board","v"]],
    note:"Delivered the 2022 World Cup; the legacy body carries the network built around it."},

  // ===== TIER 2 — OPERATING EXECUTIVES =====
  {id:"qnb_ceo", n:"Abdulla Mubarak Al-Khalifa", t:2, p:74, s:"finance", roles:[
    ["qnb_finansbank","Chairman of the Board","board","v"],
    ["qfba","Board Member","board","v"],
    ["qse","Board Member","board","v"],
    ["qnb_capital","Chairman of the Board","board","v"],["qnb","Group CEO","executive","v"]]},
  {id:"hamad_alkhater", n:"Hamad Ali Al-Khater", t:2, p:80, s:"industry", roles:[
    ["hia","Group Chief Executive Officer, Qatar Airways Group (oversees MATAR/Hamad International Airport)","executive","v"],["qatarairways","Group CEO","executive","v"]],
    note:"Group CEO since 7 Dec 2025 (from HIA COO; ex-QatarEnergy), replacing Badr Al-Meer."},
  {id:"badr_almeer", n:"Badr Mohammed Al-Meer", t:2, p:56, s:"industry", roles:[
    ["qatarairways","Group CEO (Nov 2023–Dec 2025)","executive","v","former:until Dec 2025"]],
    note:"Group CEO Nov 2023–Dec 2025; previously COO of Hamad International Airport. Succeeded by Hamad Ali Al-Khater."},
  {id:"fakhroo", n:"Aziz Aluthman Fakhroo", t:2, p:74, s:"comm", roles:[["ooredoo","Managing Director & Group CEO","executive","v"]]},
  {id:"sulaiti", n:"Abdullah Al-Sulaiti", t:2, p:68, s:"energy", roles:[
    ["hbku","Member, Board of Trustees","board","v"],["nakilat","CEO","executive","v"]]},
  {id:"jaida_qfc", n:"Yousuf Mohamed Al-Jaida", t:2, p:70, s:"finance", roles:[
    ["qfba","Board Member","board","v"],
    ["qfz","Board Member","board","v"],["qfc","CEO (2015–Jan 2026)","executive","v","former:until Jan 2026"]]},
  {id:"mansoor_alkhater_qfc", n:"Mansoor Rashid Al-Khater", t:2, p:70, s:"finance", roles:[
    ["qfc","Chief Executive Officer","executive","v"]]},
  {id:"moutaz", n:"Moutaz Al-Khayyat", t:2, p:72, s:"conglomerate", roles:[
    ["aura","Group Chairman","board","ns"],
    ["ucc","Chairman","board","v"],
    ["assets","Chairman","board","v"],
    ["lst_igrd","Chairman","board","v"],
    ["pih","Chairman","board","v"],
    ["baladna","Chairman","board","v"]],
    note:"Construction-to-dairy empire; Baladna was Qatar's blockade-era food-security symbol."},
  {id:"alfardan_h", n:"Hussain Ibrahim Alfardan", t:2, p:70, s:"conglomerate", roles:[
    ["alfardan","Chairman","board","v"]],
    note:"Pearl-trading dynasty turned banking, luxury retail, property and hospitality group."},

  // ===== ADDED SEP 2026 — CURRENT CHAIRS / CEOs FOR PREVIOUSLY UNSTAFFED INSTITUTIONS =====
  {id:"hamad_talal_diar", n:"H.E. Sheikh Hamad bin Talal Al Thani", t:1, p:70, s:"realestate", roles:[
    ["barwa","Board Member","board","v"],
    ["qatariddiar","Chief Executive Officer","executive","v"]],
    note:"Rose through Qatari Diar's international development arm before taking the CEO seat in December 2025."},
  {id:"ghanim_shura", n:"H.E. Hassan bin Abdullah Al Ghanim", t:1, p:72, s:"gov", roles:[
    ["shura","Speaker","political","v"]]},
  {id:"alansari_qse", n:"Abdullah Mohammed Al-Ansari", t:2, p:68, s:"finance", roles:[
    ["qse","Chief Executive Officer","executive","v"]],
    note:"Former QIA Qatar Funds director; became QSE CEO in March 2025."},
  {id:"altheyab_km", n:"Eng. Abdulla bin Ali Al-Theyab", t:2, p:70, s:"utilities", roles:[
    ["nebras","Board Member","board","v"],
    ["kahramaa","President","executive","v"]],
    note:"Appointed by Amiri Decision in December 2024."},
  {id:"khalid_qafco", n:"Sheikh Khalid bin Abdulla Al-Thani", t:1, p:68, s:"materials", roles:[
    ["qatofin","Vice Chairman","board","v"],
    ["qvc","Vice Chairman","board","v"],
    ["qapco","Vice Chairman of the Board","board","v"],
    ["qafco","Vice-Chairman & Managing Director","executive","v"]]},
  {id:"alsadah_barzan", n:"Mohammad bin Bader Al Sadah", t:2, p:68, s:"industry", roles:[
    ["barzan","Group CEO","executive","v"]],
    note:"Succeeded Abdullah Hassan Al-Khater; drives Qatar's defense-industrial localization push."},
  {id:"hasnah_hbku", n:"Dr. Ahmad M. Hasnah", t:2, p:64, s:"education", roles:[
    ["hbku","President","executive","v"]]},
  {id:"almana_sidra", n:"Mohammed Khalid Al Mana", t:2, p:62, s:"health", roles:[
    ["sidra","Acting Chief Executive Officer (2022, succeeded by Iyabo Tinubu-Karch)","executive","former:until Dec 2022"]]},
  {id:"tinubu_karch_sidra", n:"Dr. Iyabo Tinubu-Karch", t:2, p:62, s:"health", roles:[
    ["sidra","Chief Executive Officer","executive","v"]]},
  {id:"alkuwari_msheireb", n:"Eng. Ali Al Kuwari", t:2, p:68, s:"realestate", roles:[
    ["msheireb","Chief Executive Officer","executive","v"]],
    note:"Named Global/GCC Real Estate CEO of the Year in 2026 for Msheireb's integrated downtown-Doha development."},
  {id:"alansari_qu", n:"Dr. Omar Mohammed Abdullah Al-Ansari", t:2, p:64, s:"education", roles:[
    ["qu","President","executive","v"]]},
  {id:"altayeb_barwa", n:"Ahmed Mohamed Al-Tayeb", t:2, p:64, s:"realestate", roles:[
    ["barwa","Chief Executive Officer","executive","v"]],
    note:"Previously CEO of the Investment Sector at Qatari Diar before taking Barwa's top job."},

  // ===== ADDED SEP 2026 — KEY MINISTRIES PREVIOUSLY MISSING FROM THE MAP =====
  {id:"alattiya_mun", n:"H.E. Abdullah bin Hamad bin Abdullah Al Attiya", t:1, p:68, s:"gov", roles:[
    ["cabinet","Minister of Municipality","executive","v"],
    ["qatariddiar","Chairman","board","v"],
    ["barwa","Chairman","board","v"],
    ["momun_q","Minister of Municipality","political","v"]],
    note:"Appointed January 2024."},
  {id:"mohammed_transport", n:"H.E. Sheikh Mohammed bin Abdulla bin Mohammed Al Thani", t:1, p:70, s:"gov", roles:[
    ["cabinet","Minister of Transport","executive","v"],
    ["qfz","Vice Chairperson","board","v"],
    ["qatarrail","Chairman","board","v"],
    ["mot_q","Minister of Transport","political","v"]],
    note:"Appointed November 2024."},
  {id:"jassim_al_ansari_qr", n:"Eng. Jassim Al Ansari", t:2, p:60, s:"industry", roles:[
    ["qatarrail","Chief Executive Officer","executive","v"]],
    note:"Named Qatar Rail CEO (succeeding Dr. Abdulla bin Abdulaziz Al Subaie) at the new board's first meeting, reported May 2026; still CEO per QNA (Qatar News Agency) coverage of Qatar Rail's Oct 2026 Global Light Rail Awards win."},
  {id:"almarri_labour", n:"H.E. Dr. Ali bin Samikh Al Marri", t:1, p:68, s:"gov", roles:[
    ["cabinet","Minister of Labour","executive","v"],
    ["molsa_q","Minister of Labour","political","v"]],
    note:"Re-appointed Minister of Labour by Amiri order in March 2023; formerly headed Qatar's National Human Rights Committee."},
  {id:"alsubaie_env", n:"H.E. Dr. Abdullah bin Abdulaziz bin Turki Al Subaie", t:1, p:66, s:"gov", roles:[
    ["cabinet","Minister of Environment and Climate Change","executive","v"],
    ["moecc_q","Minister of Environment & Climate Change","political","v"]],
    note:"Appointed 8 January 2024."},
  {id:"ali_ahmed_al", n:"Ali Ahmed Al Kuwari", t:2, p:62, s:"finance", roles:[
    ["es_hailsat","President and Chief Executive Officer","executive","v"],
    ["qnb","Chairman","board","v"]]},
  {id:"sheikh_fahad_bin", n:"Sheikh Fahad bin Faisal bin Thani Al Thani", t:2, p:62, s:"finance", roles:[
    ["qnb","Vice Chairman","board","v"]]},
  {id:"sheikh_hamad_bin", n:"Sheikh Hamad bin Jabor bin Jassim Al Thani", t:2, p:52, s:"finance", roles:[
    ["qewc","Board Member (representing Qatar National Bank)","board","v"],
    ["qnb","Board Member","board","v"]]},
  {id:"sheikha_hanadi_bint", n:"Sheikha Hanadi bint Nasser Bin Khalid Al Thani", t:2, p:52, s:"finance", roles:[
    ["qatar_social_work","Board Member","board","v"],
    ["qnb","Board Member","board","v"]]},
  {id:"bader_abdulla_darwish", n:"Bader Abdulla Darwish Fakhroo", t:2, p:52, s:"finance", roles:[
    ["qnb","Board Member","board","v"]]},
  {id:"dr_abdulrahman_mohammed", n:"Dr. Abdulrahman Mohammed Jolo", t:2, p:52, s:"finance", roles:[
    ["qatarrail","Board Member","board","ns"],
    ["mofin","Assistant Undersecretary for Financial Policies Affairs","executive","v"],
    ["qnb","Board Member","board","v"],
    ["katarahosp","Board Member","board","v"]]},
  {id:"ramzi_mari", n:"Ramzi Mari", t:2, p:58, s:"finance", roles:[
    ["qnb_capital","Board Member","board","v"],
    ["qnb","Group Chief Financial Officer","executive","v"]]},
  {id:"fatima_abdulla_al", n:"Fatima Abdulla Al-Suwaidi", t:2, p:58, s:"finance", roles:[
    ["qnb","Group Chief Risk Officer","executive","v"]]},
  {id:"sheikh_jassim_bin", n:"Sheikh Jassim Bin Hamad Bin Jassim Bin Jaber Al Thani", t:2, p:62, s:"finance", roles:[
    ["qib","Chairman","board","v"]]},
  {id:"abdullatif_bin_abdullah", n:"Abdullatif Bin Abdullah Al Mahmoud", t:2, p:62, s:"finance", roles:[
    ["qib","Vice Chairman","board","v"]]},
  {id:"mohamed_bin_issa", n:"Mohamed Bin Issa Al Mohannadi", t:2, p:62, s:"finance", roles:[
    ["qib","Vice Chairman","board","v"]]},
  {id:"mansour_m_abdul", n:"Mansour M. Abdul Fattah Al Musleh", t:2, p:52, s:"finance", roles:[
    ["qib","Board Member","board","v"]]},
  {id:"abdulla_bin_saeed", n:"Abdulla Bin Saeed Al Eidah", t:2, p:52, s:"finance", roles:[
    ["qib","Board Member","board","v"]]},
  {id:"sraiya_nasser_rashid", n:"Sraiya Nasser Rashid Sraiya Al-Kaabi", t:2, p:52, s:"finance", roles:[
    ["al_sraiya","Executive Director","executive","v"],
    ["qib","Board Member","board","v"]]},
  {id:"khalid_mohamed_al", n:"Khalid Mohamed Al-Emadi", t:2, p:52, s:"finance", roles:[
    ["qib","Board Member","board","v"]]},
  {id:"sheikh_jassim_faisal", n:"Sheikh Jassim Faisal Qassim Thani Al Thani", t:2, p:52, s:"finance", roles:[
    ["qib","Board Member","board","v"]]},
  {id:"nasser_abdullah_saad", n:"Nasser Abdullah Saad Al Mahmoud Al-Shareef", t:2, p:52, s:"finance", roles:[
    ["qib","Independent Board Member","board","v"]]},
  {id:"maitha_mubarak_rashid", n:"Maitha Mubarak Rashid Al Jabr Al-Naemi", t:2, p:52, s:"finance", roles:[
    ["qib","Independent Board Member","board","v"]]},
  {id:"abdulaziz_mohammed_al", n:"Abdulaziz Mohammed Al-Mannai", t:2, p:62, s:"materials", roles:[
    ["qnb","Independent Board Member","board","v"],
    ["muntajat","Vice Chairman of the Board","board","v"],
    ["north_oil","Chairman","board","v"],
    ["qelng","Executive Vice President, Human Capital","executive","v"],
    ["industriesqatar","Vice Chairman","board","v"]]},
  {id:"dr_mohammed_yousef", n:"Dr. Mohammed Yousef Al-Mulla", t:2, p:52, s:"materials", roles:[
    ["q_chem","Board Member","board","v"],
    ["qatofin","Managing Director & CEO","executive","v"],
    ["qvc","Managing Director & CEO","executive","v"],
    ["udst","Vice-Chairman, Board of Trustees","board","v"],
    ["qapco","Managing Director & CEO","executive","v"],
    ["industriesqatar","Board Member","board","v"]]},
  {id:"sheikh_khalid_bin", n:"Sheikh Khalid Bin Abdullah Al-Thani", t:2, p:52, s:"materials", roles:[
    ["industriesqatar","Board Member","board","v"]]},
  {id:"abdulrahman_ali_al", n:"Abdulrahman Ali Al-Abdulla", t:2, p:52, s:"materials", roles:[
    ["al_koot_insurance","Chairman of the Board","board","v"],
    ["qatar_steel","Managing Director and CEO","executive","v"],
    ["muntajat","Chairman","board","v"],
    ["industriesqatar","Board Member","board","v"]]},
  {id:"abdulla_ahmad_al", n:"Abdulla Ahmad Al-Hussaini", t:2, p:52, s:"materials", roles:[
    ["qatarenergy_trading","Chairman of the Board of Directors","board","v"],
    ["qelng","Executive Vice President, Marketing","executive","v"],
    ["industriesqatar","Board Member","board","v"]]},
  {id:"ahmed_helal_al", n:"Ahmed Helal Al-Mohannadi", t:2, p:52, s:"materials", roles:[
    ["industriesqatar","Board Member","board","v"]]},
  {id:"ahmed_bin_ali", n:"Ahmed Bin Ali Al-Hammadi", t:2, p:52, s:"materials", roles:[
    ["grsia_daman","Director-General","executive","v"],
    ["qse","Board Member","board","v"],
    ["udc","Chairman","board","v"],
    ["industriesqatar","Board Member","board","v"]]},
  {id:"nasser_marafih", n:"Nasser Marafih", t:2, p:62, s:"comm", roles:[
    ["ooredoo","Vice Chairman","board","v"]]},
  {id:"ali_shareef_al", n:"Ali Shareef Al Emadi", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member (until Mar 2020)","board","v","former:until Mar 2020"]]},
  {id:"mohammed_bin_issa", n:"Mohammed Bin Issa Al Mohannadi", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member (until Mar 2020)","board","v","former:until Mar 2020"]]},
  {id:"nasser_rashid_al", n:"Nasser Rashid Al-Humaidi", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member","board","v"]]},
  {id:"ali_bin_ghanim", n:"Ali Bin Ghanim Bin Ali Abdullah Al-Thani", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member (until 2020)","board","v","former:until 2020"]]},
  {id:"abdulla_ahmad_al_b", n:"Abdulla Ahmad Al Zaman", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Financial Officer","executive","v"]]},
  {id:"sheikh_mohamed_bin", n:"Sheikh Mohamed Bin Hamad Bin Qassim Al Thani", t:2, p:62, s:"finance", roles:[
    ["masraf","Chairman","board","v"]]},
  {id:"sheikh_hamad_bin_b", n:"Sheikh Hamad Bin Faisal Bin Thani Al Thani", t:2, p:62, s:"finance", roles:[
    ["masraf","Vice Chairman","board","v"],
    ["lst_qati","Chairman","board","v"]]},
  {id:"ahmed_ali_hassan", n:"Ahmed Ali Hassan Al Hammadi", t:2, p:52, s:"finance", roles:[
    ["qewc","Deputy Chairman","board","v"],
    ["masraf","Board Member","board","v"]]},
  {id:"khamis_mubarak_al", n:"Khamis Mubarak Al Kuwari", t:2, p:52, s:"finance", roles:[
    ["masraf","Board Member","board","v"]]},
  {id:"sheikh_ali_bin", n:"Sheikh Ali bin Jassim Bin Mohamed Al Thani", t:2, p:52, s:"finance", roles:[
    ["masraf","Board Member","board","v"]]},
  {id:"sheikh_nasser_bin", n:"Sheikh Nasser bin Hamad bin Nasser Al Thani", t:2, p:52, s:"finance", roles:[
    ["masraf","Board Member","board","v"]]},
  {id:"mohammed_al_saadi", n:"Mohammed Al Saadi", t:2, p:52, s:"finance", roles:[
    ["masraf","Board Member","board","v"]]},
  {id:"dr_abdulrahman_mohammed_b", n:"Dr. Abdulrahman Mohammed Al-Khayarin", t:2, p:52, s:"finance", roles:[
    ["barwa","Board Member","board","v"],
    ["masraf","Board Member","board","v"]]},
  {id:"mohamed_jaber_al", n:"Mohamed Jaber Al Sulaiti", t:2, p:52, s:"finance", roles:[
    ["alrayan_investment","Chairman","board","ns"],
    ["nebras","Board Member","board","v"],
    ["masraf","Board Member","board","v"]]},
  {id:"fahad_al_khalifa", n:"Fahad Al Khalifa", t:2, p:58, s:"finance", roles:[
    ["qfba","Board Member","board","v"],
    ["masraf","Group Chief Executive Officer (–Sep 2026)","executive","v","former:until Sep 2026"],
    ["masraf","Advisor to the Chairman","executive","v"]]},
  {id:"shahnawaz_niazi", n:"Shahnawaz Niazi", t:2, p:58, s:"finance", roles:[
    ["masraf","Group Chief Financial Officer","executive","v"]]},
  {id:"abdulaziz_jassim_al", n:"Abdulaziz Jassim Al-Muftah", t:2, p:62, s:"energy", roles:[
    ["qatofin","Chairman","board","v"],
    ["qvc","Chairman","board","v"],
    ["qelng","Executive Vice President, Industrial Cities","executive","v"],
    ["qapco","Chairman of the Board","board","v"],
    ["nakilat","Chairman","board","v"]]},
  {id:"ahmad_saif_al", n:"Ahmad Saif Al-Sulaiti", t:2, p:62, s:"energy", roles:[
    ["lst_mphc","Chairman of the Board of Directors","board","v"],
    ["qelng","Executive Vice President, Operations","executive","v"],
    ["nakilat","Vice Chairman","board","v"]]},
  {id:"sheikh_hamad_mohamed", n:"Sheikh Hamad Mohamed Al-Thani", t:2, p:52, s:"energy", roles:[
    ["nakilat","Board Member","board","v"]]},
  {id:"abdulrahman_essa_al", n:"Abdulrahman Essa Al-Mannai", t:2, p:52, s:"energy", roles:[
    ["nakilat","Board Member","board","v"]]},
  {id:"khalid_said_al", n:"Khalid Said Al-Rumaihi", t:2, p:52, s:"energy", roles:[
    ["nakilat","Board Member","board","v"]]},
  {id:"bader_mubarak_al", n:"Bader Mubarak Al-Khalifa", t:2, p:52, s:"energy", roles:[
    ["nakilat","Board Member","board","v"]]},
  {id:"omar_mohammed_al", n:"Omar Mohammed Al-Homaid", t:2, p:52, s:"energy", roles:[
    ["nakilat","Board Member","board","v"]]},
  {id:"hani_abuaker", n:"Hani Abuaker", t:2, p:58, s:"energy", roles:[
    ["nakilat","Chief Financial Officer","executive","v"]]},
  {id:"samir_bailouni", n:"Samir Bailouni", t:2, p:58, s:"energy", roles:[
    ["nakilat","Chief Operating Officer (Fleet)","executive","v"]]},
  {id:"khalid_mohammed_al", n:"Khalid Mohammed Al-Hitmi", t:2, p:46, s:"energy", roles:[
    ["qatar_leadership_centre","Board Member","board","v"],
    ["qelng","Executive Vice President, Subsurface Development and Exploration","executive","v"],
    ["qatarenergy","Executive VP - Subsurface Development and Exploration","executive","v"]]},
  {id:"jassim_mohd_al", n:"Jassim Mohd Al-Marzouqi", t:2, p:46, s:"energy", roles:[
    ["qelng","Executive Vice President, Commercial and Business Development","executive","v"],
    ["qatarenergy","Executive VP - Commercial and Business Development","executive","v"]]},
  {id:"mohamed_salem_al", n:"Mohamed Salem Al-Marri", t:2, p:46, s:"energy", roles:[
    ["qelng","Executive Vice President, Projects, Engineering and Procurement Services","executive","v"],
    ["qatarenergy","Executive VP - Projects Engineering and Procurement Services","executive","v"]]},
  {id:"abdulrahman_ahmad_al", n:"Abdulrahman Ahmad Al-Shaibi", t:2, p:46, s:"energy", roles:[
    ["lst_qamc","Chairman","board","v"],
    ["qelng","Executive Vice President, Finance and Planning","executive","v"],
    ["qatarenergy","Executive VP - Finance and Planning","executive","v"]]},
  {id:"ahmad_saeed_al", n:"Ahmad Saeed Al-Amoodi", t:2, p:46, s:"energy", roles:[
    ["lst_qamc","Vice Chairman","board","v"],
    ["qelng","Executive Vice President, Surface Development and Sustainability","executive","v"],
    ["qatarenergy","Executive VP - Surface Development and Sustainability","executive","v"]]},
  {id:"nabeel_mohammed_al", n:"Nabeel Mohammed Al-Buenain", t:2, p:46, s:"energy", roles:[
    ["lst_qamc","Board Member","board","v"],
    ["qatarenergy","Executive VP - HSE and Business Services","executive","v"]]},
  {id:"mohammed_essa_al", n:"Mohammed Essa Al-Mannai", t:2, p:58, s:"energy", roles:[
    ["lst_qamc","Board Member","board","v"],
    ["qatarenergy","General Counsel and Board Secretary","executive","v"]]},
  {id:"ali_nasser_telfat", n:"Ali Nasser Telfat", t:2, p:60, s:"energy", roles:[
    ["qatarenergy","Corporate Manager - CEO Office","executive","v"]]},
  {id:"homoud_fahad_al", n:"Homoud Fahad Al-Qahtani", t:2, p:46, s:"energy", roles:[
    ["qatarenergy","Executive VP - Industrial Cities","executive","ns"]]},
  {id:"kevin_zhu", n:"Kevin Zhu", t:2, p:58, s:"sovereign", roles:[
    ["qia","Acting Chief of Investment Strategy","executive","v"]]},
  {id:"rashid_saad_al", n:"Rashid Saad Al-Mohannadi", t:2, p:58, s:"sovereign", roles:[
    ["qia","Executive Director of Human Capital","executive","v"]]},
  {id:"abdulla_ali_al", n:"Abdulla Ali Al-Kuwari", t:2, p:46, s:"sovereign", roles:[
    ["qia","Head of Industrials","executive","v"]]},
  {id:"abdulla_ali_al_b", n:"Abdulla Ali Al-Marri", t:2, p:46, s:"sovereign", roles:[
    ["qia","Head of QIA Advisory (Asia Pacific)","executive","v"]]},
  {id:"abdulla_ali", n:"Abdulla Ali", t:2, p:58, s:"industry", roles:[
    ["hia","Chief Operating Officer, Qatar Airways Group (covering Hamad International Airport operations)","executive","ns"],
    ["qatarairways","Chief Operating Officer","executive","v"]]},
  {id:"calum_laming", n:"Calum Laming", t:2, p:58, s:"industry", roles:[
    ["qatarairways","Chief Customer Officer","executive","v"]]},
  {id:"abdulrahman_m_al", n:"Abdulrahman M. Al-Suwaidi", t:2, p:60, s:"materials", roles:[
    ["q_chem","Chairman of the Board","board","v"],
    ["rloc","Chairman","board","v"],
    ["qafco","Managing Director and CEO","executive","v"],
    ["industriesqatar","Board Director; MD & CEO of QAFCO","executive","v"]]},
  {id:"ahmed_abdulqader_al", n:"Ahmed Abdulqader Al-Ahmed", t:2, p:60, s:"materials", roles:[
    ["gulf_drilling_intl","Director","board","v"],
    ["qafac","Chief Executive Officer","executive","v"],
    ["industriesqatar","Board Director; CEO of QAFAC","executive","v"]]},
  {id:"faisal_al_malki", n:"Faisal Al Malki", t:2, p:58, s:"realestate", roles:[
    ["msheireb","Chief Operating Officer","executive","v"]]},
  {id:"dr_hafiz_ali", n:"Dr. Hafiz Ali Abdulla", t:2, p:58, s:"realestate", roles:[
    ["msheireb","Senior Director of Corporate Communication","executive","v"]]},
  {id:"ali_hilal_al", n:"Ali Hilal Al Kuwari", t:2, p:60, s:"consumer_stap", roles:[
    ["hassad_qatar","Chief Executive Officer of Hassad Food Company","executive","v"],
    ["mahaseel","Chief Executive Officer of Hassad Food Company","executive","v"],
    ["hassad","Chief Executive Officer","executive","v"]]},
  {id:"mohamed_al_mohannadi", n:"Mohamed Al-Mohannadi", t:2, p:58, s:"consumer_stap", roles:[
    ["hassad_qatar","Chief Operating Officer","executive","v"],
    ["gulf_helicopters","Chief Executive Officer","executive","ns"],
    ["hassad","Chief Operating Officer","executive","v"]]},
  {id:"jose_angel_iralde", n:"Jose Angel Iralde", t:2, p:58, s:"consumer_stap", roles:[
    ["hassad_qatar","Chief Strategy Officer","executive","v"],
    ["hassad","Chief Strategy Officer","executive","v"]]},
  {id:"fahad_ahmed_al", n:"Fahad Ahmed Al-khalaqi", t:2, p:58, s:"consumer_stap", roles:[
    ["hassad_qatar","Chief Financial Officer","executive","v"],
    ["hassad","Chief Financial Officer","executive","v"]]},
  {id:"mubarak_rashid_al", n:"Mubarak Rashid Al-Sahuti", t:2, p:58, s:"consumer_stap", roles:[
    ["hassad_qatar","Chief Communication & Commercial Affairs Officer","executive","v"],
    ["hassad","Chief Communication & Commercial Affairs Officer","executive","v"]]},
  {id:"khalifa_al_kuwari", n:"Khalifa Al-Kuwari", t:2, p:58, s:"consumer_stap", roles:[
    ["gen_tax_authority","President","executive","v"],
    ["hassad","Director - Shared Services Affairs","executive","v"]]},
  {id:"imran_sami", n:"Imran Sami", t:2, p:58, s:"consumer_stap", roles:[
    ["hassad_qatar","General Counsel","executive","v"],
    ["hassad","General Counsel","executive","v"]]},
  {id:"amer_morgan", n:"Amer Morgan", t:2, p:58, s:"consumer_stap", roles:[
    ["hassad_qatar","Chief Internal Auditor","executive","v"],
    ["hassad","Chief Internal Auditor","executive","v"]]},
  {id:"mohamed_al_kubaisi", n:"Mohamed Al-Kubaisi", t:2, p:46, s:"consumer_stap", roles:[
    ["aswaq","General Manager of Aswaq","executive","v"],
    ["hassad","General Manager - Aswaq","executive","v"]]},
  {id:"naser_arikat", n:"Naser Arikat", t:2, p:58, s:"consumer_stap", roles:[
    ["hassad","Director of Agriculture","executive","v"]]},
  {id:"mohammed_khalifa_al", n:"Mohammed Khalifa Al-Jalahma", t:2, p:62, s:"consumer_stap", roles:[
    ["hassad","Chairman","board","v"]]},
  {id:"hassan_sultan_al", n:"Hassan Sultan Al-Ghanim", t:2, p:62, s:"consumer_stap", roles:[
    ["hassad","Vice Chairman","board","v"]]},
  {id:"fahad_mohmmed_al", n:"Fahad Mohmmed Al-Qahtani", t:2, p:52, s:"consumer_stap", roles:[
    ["hassad","Board Member","board","v"]]},
  {id:"jassim_mohammed_al", n:"Jassim Mohammed Al Ansari", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_mers","Chief Executive Officer","executive","v"],
    ["hassad","Board Member","board","v"]]},
  {id:"fatma_hamad_al", n:"Fatma Hamad Al-Misnad", t:2, p:52, s:"consumer_stap", roles:[
    ["hassad","Board Member","board","v"]]},
  {id:"fahad_ali_al", n:"Fahad Ali Al-Kuwari", t:2, p:52, s:"consumer_stap", roles:[
    ["hassad","Board Member","board","v"]]},
  {id:"omar_hussain_ibrahim", n:"Omar Hussain Ibrahim Alfardan", t:2, p:62, s:"finance", roles:[
    ["alternatifbank","Chairman","board","v"],
    ["alfardan","President & Chief Executive Officer","executive","v"],
    ["cbq","Vice-Chairman and Managing Director","board","v"]]},
  {id:"sheikh_falah_hamad", n:"Sheikh Falah Hamad Jassim Al Thani", t:2, p:52, s:"finance", roles:[
    ["cbq","Board Member","board","v"]]},
  {id:"sheikh_jabor_bin", n:"Sheikh Jabor Bin Abdulla Bin Ali Al Thani", t:2, p:52, s:"finance", roles:[
    ["cbq","Board Member","board","v"]]},
  {id:"hussain_omar_alfardan", n:"Hussain Omar Alfardan", t:2, p:52, s:"finance", roles:[
    ["cbq","Board Member","board","v"]]},
  {id:"mohamad_ismail_mandani", n:"Mohamad Ismail Mandani Al Emadi", t:2, p:52, s:"finance", roles:[
    ["cbq","Board Member","board","v"]]},
  {id:"salem_khalaf_al", n:"Salem Khalaf Al Mannai", t:2, p:60, s:"finance", roles:[
    ["lst_qlmi","Vice Chairman","board","ns"],
    ["alternatifbank","Board Member","board","v"],
    ["cbq","Board Member","board","v"],
    ["lst_qati","Group Chief Executive Officer","executive","v"]]},
  {id:"ibrahim_jassim_al", n:"Ibrahim Jassim Al-Othman Fakhro", t:2, p:52, s:"finance", roles:[
    ["lst_qati","Board Member","board","v"],
    ["lst_giss","Managing Director","executive","v"],
    ["udc","Board Member","board","v"],
    ["cbq","Board Member","board","v"]]},
  {id:"saleh_majed_al", n:"Saleh Majed Al Khulaifi", t:2, p:52, s:"finance", roles:[
    ["cbq","Board Member","board","v"]]},
  {id:"mohammed_yaser_al", n:"Mohammed Yaser Al Mosallam", t:2, p:52, s:"finance", roles:[
    ["udc","Board Member","board","v"],
    ["cbq","Board Member","board","v"]]},
  {id:"mohammed_ahmad_al", n:"Mohammed Ahmad Al Mulla", t:2, p:52, s:"finance", roles:[
    ["barzan","Chief Investment Officer","executive","v"],
    ["lst_dohi","Board Member (representing Qatar Armed Forces Investment Portfolio)","board","v"],
    ["cbq","Board Member","board","v"]]},
  {id:"stephen_moss", n:"Stephen Moss", t:2, p:60, s:"finance", roles:[
    ["alternatifbank","Vice Chairman","board","v"],
    ["cbq","Group Chief Executive Officer","executive","v"]]},
  {id:"omran_y_m", n:"Omran Y M H Al Sherawi", t:2, p:58, s:"finance", roles:[
    ["cbq","EGM Treasury and Investments","executive","v"]]},
  {id:"fahad_badar", n:"Fahad Badar", t:2, p:58, s:"finance", roles:[
    ["alternatifbank","Board Member","board","v"],
    ["cbq","EGM and Chief Wholesale and International Banking Officer","executive","v"]]},
  {id:"shahnawaz_rashid", n:"Shahnawaz Rashid", t:2, p:46, s:"finance", roles:[
    ["cbq","EGM and Head of Retail Banking","executive","v"]]},
  {id:"rana_a_a", n:"Rana A A Salatt", t:2, p:58, s:"finance", roles:[
    ["cbq","EGM and Chief Internal Audit Officer","executive","v"]]},
  {id:"ghinwa_baradhi", n:"Ghinwa Baradhi", t:2, p:58, s:"finance", roles:[
    ["cbq","EGM and Chief Operating Officer","executive","v"]]},
  {id:"ayman_gharib", n:"Ayman Gharib", t:2, p:58, s:"finance", roles:[
    ["cbq","EGM and Chief Legal Officer","executive","v"]]},
  {id:"eiman_m_al", n:"Eiman M Al-Naemi", t:2, p:58, s:"finance", roles:[
    ["cbq","EGM and Chief Communications and Marketing Officer","executive","v"]]},
  {id:"noman_ali", n:"Noman Ali", t:2, p:58, s:"finance", roles:[
    ["alternatifbank","Board Member","board","v"],
    ["cbq","EGM Chief Financial Officer and Chief Sustainability Officer","executive","v"]]},
  {id:"nasser_alharmi", n:"Nasser AlHarmi", t:2, p:58, s:"finance", roles:[
    ["cbq","EGM and Chief Human Resources Officer","executive","v"]]},
  {id:"abdulla_ahmed_a", n:"Abdulla Ahmed A A Al-Fadli", t:2, p:58, s:"finance", roles:[
    ["cbq","EGM and Chief Compliance Officer","executive","v"]]},
  {id:"muzaffer_gokhan_songul", n:"Muzaffer Gokhan Songul", t:2, p:58, s:"finance", roles:[
    ["cbq","Acting EGM and Chief Risk Officer","executive","v"]]},
  {id:"h_e_sheikh", n:"H.E. Sheikh Jassim bin Hamad bin Jassim bin Jaber Al-Thani", t:2, p:62, s:"industry", roles:[
    ["milaha","Chairman","board","v"]]},
  {id:"h_e_sheikh_b", n:"H.E. Sheikh Khalid bin Khalifa bin Jassim Fahad Al-Thani", t:2, p:62, s:"industry", roles:[
    ["milaha","Vice Chairman","board","v"]]},
  {id:"h_e_sheikh_b_b", n:"H.E. Sheikh Abdulrahman bin Saud Al Thani", t:2, p:52, s:"industry", roles:[
    ["milaha","Board Member","board","v"]]},
  {id:"h_e_sheikh_b_b_b", n:"H.E. Sheikh Suhaim bin Khaled bin Hamad Al-Thani", t:2, p:52, s:"industry", roles:[
    ["qnb","Board Member (private sector)","board","v"],
    ["qewc","Board Member","board","v"],
    ["milaha","Board Member","board","v"]]},
  {id:"h_e_sheikh_b_b_b_b", n:"H.E. Sheikh Hamad bin Mohammed Khalid Al-Thani", t:2, p:52, s:"industry", roles:[
    ["milaha","Board Member","board","v"]]},
  {id:"saad_mohammad_saad", n:"Saad Mohammad Saad Al-Romaihi", t:2, p:52, s:"industry", roles:[
    ["milaha","Board Member","board","v"]]},
  {id:"adel_ali_bin", n:"Adel Ali Bin Ali", t:2, p:52, s:"industry", roles:[
    ["milaha","Board Member","board","v"]]},
  {id:"hamad_bin_mohammad", n:"Hamad bin Mohammad Al-Mana", t:2, p:52, s:"industry", roles:[
    ["milaha","Board Member","board","v"]]},
  {id:"dr_mazen_jassim", n:"Dr. Mazen Jassim Jaidah", t:2, p:52, s:"industry", roles:[
    ["qf","Member","board","v"],
    ["al_jaidah","Chairman of the Executive Board","executive","ns"],
    ["milaha","Board Member","board","v"]]},
  {id:"hitmi_ali_khalifa", n:"Hitmi Ali Khalifa Al Hitmi", t:2, p:52, s:"industry", roles:[
    ["milaha","Board Member","board","v"]]},
  {id:"mohammed_ebrahim_al", n:"Mohammed Ebrahim Al-Sulaiti", t:2, p:52, s:"industry", roles:[
    ["islamic_grp","Vice Chairman of the Board of Directors","board","ns"],
    ["milaha","Board Member","board","v"]]},
  {id:"fahad_saad_al", n:"Fahad Saad Al-Qahtani", t:2, p:60, s:"industry", roles:[
    ["milaha","Group Chief Executive Officer","executive","v"]]},
  {id:"akram_bashir_iswaiki", n:"Akram Bashir Iswaiki", t:2, p:58, s:"industry", roles:[
    ["milaha","Executive Vice President Finance & Investments","executive","v"]]},
  {id:"hamad_saeed_al", n:"Hamad Saeed Al Hajri", t:2, p:58, s:"industry", roles:[
    ["milaha","Executive Vice President Support Services","executive","v"]]},
  {id:"ibrahim_abdulla_al", n:"Ibrahim Abdulla Al-Derbasti", t:2, p:58, s:"industry", roles:[
    ["milaha","Executive Vice President Offshore & Marine","executive","v"]]},
  {id:"ali_mohamed_al", n:"Ali Mohamed Al-Kuwari", t:2, p:58, s:"industry", roles:[
    ["milaha","Executive Vice President Marine & Technical Services","executive","v"]]},
  {id:"kris_brusselmans", n:"Kris Brusselmans", t:2, p:58, s:"industry", roles:[
    ["milaha","Executive Vice President Maritime & Logistics","executive","v"]]},
  {id:"hammad_ahmad_usmani", n:"Hammad Ahmad Usmani", t:2, p:58, s:"industry", roles:[
    ["milaha","Acting Chief Internal Auditor","executive","v"]]},
  {id:"h_e_sheikh_b_b_b_b_b", n:"H.E. Sheikh Ahmed bin Khalid bin Ahmed bin Sultan Al-Thani", t:2, p:58, s:"finance", roles:[
    ["qfma","Vice-Chairman","board","v"],
    ["qcb","Deputy Governor","executive","v"]]},
  {id:"sheikh_mohammed_bin", n:"Sheikh Mohammed Bin Faisal Al Thani", t:2, p:62, s:"conglomerate", roles:[
    ["artic","Vice Chairman","board","ns"],
    ["alfaisal","Vice Chairman of the Board","board","ns"],
    ["aamal","Vice Chairman and Managing Director","board","v"]]},
  {id:"sheikh_jabor_bin_b", n:"Sheikh Jabor Bin Abdulrahman Bin Mohammed Al Thani", t:2, p:52, s:"conglomerate", roles:[
    ["dohabank","Board Member","board","v"],
    ["aamal","Non-Independent Board Member","board","v"]]},
  {id:"sheikh_abdullah_hamad", n:"Sheikh Abdullah Hamad Al Thani", t:2, p:52, s:"conglomerate", roles:[
    ["aamal","Non-Independent Board Member","board","v"]]},
  {id:"sheikha_al_jazi", n:"Sheikha Al Jazi Bint Faisal Al Thani", t:2, p:52, s:"conglomerate", roles:[
    ["alfaisal","Board Member","board","ns"],
    ["aamal","Non-Independent Board Member","board","v"]]},
  {id:"yousif_bin_rashid", n:"Yousif Bin Rashid Al Khater", t:2, p:52, s:"conglomerate", roles:[
    ["aamal","Non-Independent Board Member","board","v"]]},
  {id:"ali_bin_hussain", n:"Ali Bin Hussain Bin Ali Al Sadah", t:2, p:52, s:"conglomerate", roles:[
    ["aamal","Independent Board Member","board","v"]]},
  {id:"sheikh_ali_abdulrahman", n:"Sheikh Ali Abdulrahman Al Thani", t:2, p:52, s:"conglomerate", roles:[
    ["aamal","Independent Board Member","board","v"]]},
  {id:"rashid_bin_ali", n:"Rashid Bin Ali Al Mansoori", t:2, p:60, s:"conglomerate", roles:[
    ["aamal","Chief Executive Officer","executive","v"]]},
  {id:"sheikh_tamim_bin", n:"Sheikh Tamim bin Faisal Al Thani", t:2, p:60, s:"conglomerate", roles:[
    ["aamal","Deputy Chief Executive Officer","executive","v"]]},
  {id:"sherif_shehata", n:"Sherif Shehata", t:2, p:58, s:"conglomerate", roles:[
    ["aamal","Executive Director - Trade Sector","executive","v"]]},
  {id:"ahmed_fathy_elsewedy", n:"Ahmed Fathy Elsewedy", t:2, p:60, s:"conglomerate", roles:[
    ["aamal","Executive Vice President of Senyar Industries Qatar Holding and Managing Director of El Sewedy Cables and Doha Cables","executive","v"]]},
  {id:"murat_kayman", n:"Murat Kayman", t:2, p:46, s:"conglomerate", roles:[
    ["aamal","General Manager of City Center Doha","executive","v"]]},
  {id:"essam_faragalla", n:"Essam Faragalla", t:2, p:46, s:"conglomerate", roles:[
    ["aamal","General Manager of Ebn Sina Medical and Ebn Sina Pharmacy","executive","v"]]},
  {id:"rob_frijns", n:"Rob Frijns", t:2, p:60, s:"conglomerate", roles:[
    ["aamal","Managing Director of FRIJNS Steel Construction Middle East","executive","v"]]},
  {id:"ahmad_al_sarahna", n:"Ahmad Al Sarahna", t:2, p:46, s:"conglomerate", roles:[
    ["aamal","General Manager of Aamal Trading & Distribution","executive","v"]]},
  {id:"khaled_al_nuaimat", n:"Khaled Al Nuaimat", t:2, p:46, s:"conglomerate", roles:[
    ["aamal","General Manager of Aamal Readymix and Aamal Cement Industries","executive","v"]]},
  {id:"basil_awwad", n:"Basil Awwad", t:2, p:46, s:"conglomerate", roles:[
    ["aamal","General Manager of Advanced Pipes and Casts Company","executive","v"]]},
  {id:"gokhan_ozkan", n:"Gokhan Ozkan", t:2, p:46, s:"conglomerate", roles:[
    ["aamal","General Manager of Aamal Medical","executive","v"]]},
  {id:"ramez_al_khayyat", n:"Ramez Al-Khayyat", t:2, p:52, s:"consumer_stap", roles:[
    ["aura","Board Vice-Chairman and President","board","v"],
    ["ucc","President & Group CEO","executive","v"],
    ["assets","President","executive","v"],
    ["assets","Vice Chairman","board","v"],
    ["pih","President & Group CEO","executive","v"],
    ["lst_igrd","Vice Chairman & President","board","v"],
    ["baladna","President","board","v"]]},
  {id:"hamad_bin_abdullah", n:"Hamad Bin Abdullah Bin Khalid Al-Attiya", t:2, p:52, s:"consumer_stap", roles:[
    ["baladna","Board Member","board","v"]]},
  {id:"abdulaziz_mahmoud_al", n:"Abdulaziz Mahmoud Al-Zeyara", t:2, p:52, s:"consumer_stap", roles:[
    ["baladna","Board Member","board","v"]]},
  {id:"mazen_alsbeti", n:"Mazen Alsbeti", t:2, p:52, s:"consumer_stap", roles:[
    ["baladna","Board Member","board","v"]]},
  {id:"sheikh_suhaim_bin", n:"Sheikh Suhaim Bin AbdulAziz Al Thani", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_igrd","Independent Board Member","board","v"],
    ["baladna","Independent Board Member","board","v"]]},
  {id:"nasser_hassan_al", n:"Nasser Hassan Al Ansari", t:2, p:52, s:"consumer_stap", roles:[
    ["assets","Board Member","board","v"],
    ["baladna","Independent Board Member","board","v"]]},
  {id:"aidan_tynan", n:"Aidan Tynan", t:2, p:52, s:"consumer_stap", roles:[
    ["baladna","Independent Board Member","board","v"]]},
  {id:"marek_warzywoda", n:"Marek Warzywoda", t:2, p:60, s:"consumer_stap", roles:[
    ["baladna","Group Chief Executive Officer","executive","v"]]},
  {id:"paul_kenny", n:"Paul Kenny", t:2, p:60, s:"consumer_stap", roles:[
    ["baladna","Chief Executive Officer (Qatar)","executive","v"]]},
  {id:"saifullah_khan", n:"Saifullah Khan", t:2, p:58, s:"consumer_stap", roles:[
    ["baladna","Group Chief Financial Officer","executive","v"]]},
  {id:"julian_marcolini", n:"Julian Marcolini", t:2, p:58, s:"consumer_stap", roles:[
    ["baladna","Chief Operations Officer","executive","v"]]},
  {id:"h_e_abdulla", n:"H.E. Abdulla Bin Nasser Al Misnad", t:2, p:62, s:"comm", roles:[
    ["lst_qigd","Chairman","board","v"],
    ["vodafoneqatar","Chairman of the Board of Directors","board","v"]]},
  {id:"h_e_akbar", n:"H.E. Akbar Al Baker", t:2, p:62, s:"comm", roles:[
    ["qfz","Board Member","board","v"],
    ["qfc","Board Member","board","v"],
    ["vodafoneqatar","Vice-Chairman of the Board of Directors","board","v"]]},
  {id:"rashid_fahad_al", n:"Rashid Fahad Al-Naimi", t:2, p:60, s:"comm", roles:[
    ["lst_qigd","Board Member","board","v"],
    ["vodafoneqatar","Board Member and Managing Director","board","v"]]},
  {id:"h_e_sheikh_b_b_b_b_b_b", n:"H.E. Sheikh Saoud Abdul Rahman Hassan Al-Thani", t:2, p:52, s:"comm", roles:[
    ["vodafoneqatar","Board Member","board","v"]]},
  {id:"sheikh_mubarak_thani", n:"Sheikh Mubarak Thani A M Al-Thani", t:2, p:52, s:"comm", roles:[
    ["vodafoneqatar","Board Member","board","v"]]},
  {id:"nasser_abdulla_al", n:"Nasser Abdulla Al Misnad", t:2, p:52, s:"comm", roles:[
    ["lst_qigd","Board Member","board","v"],
    ["vodafoneqatar","Board Member","board","v"]]},
  {id:"alnowar_al_khulaifi", n:"Alnowar Al-Khulaifi", t:2, p:52, s:"comm", roles:[
    ["vodafoneqatar","Board Member","board","v"]]},
  {id:"sheikh_hamad_abdulla", n:"Sheikh Hamad Abdulla Jassim Al-Thani", t:2, p:60, s:"comm", roles:[
    ["lst_meza","Chairman of the Board","board","v"],
    ["vodafoneqatar","Chief Executive Officer","executive","v"]]},
  {id:"abdulla_ali_a", n:"Abdulla Ali A A Al-Misnad", t:2, p:58, s:"comm", roles:[
    ["vodafoneqatar","Chief Administrative Officer","executive","v"]]},
  {id:"baran_yurdagul", n:"Baran Yurdagul", t:2, p:58, s:"comm", roles:[
    ["vodafoneqatar","Chief Operating Officer","executive","v"]]},
  {id:"ramy_boctor", n:"Ramy Boctor", t:2, p:58, s:"comm", roles:[
    ["vodafoneqatar","Chief Technology Officer","executive","v"]]},
  {id:"masroor_anjum", n:"Masroor Anjum", t:2, p:58, s:"comm", roles:[
    ["vodafoneqatar","Chief Financial Officer","executive","v"]]},
  {id:"saleh_abdulla_al", n:"Saleh Abdulla Al-Raisi", t:2, p:58, s:"energy", roles:[
    ["nakilat","Chief Commercial & Business Development Officer","executive","v"]]},
  {id:"rashid_h_al", n:"Rashid H Al-Marri", t:2, p:58, s:"energy", roles:[
    ["nakilat","Chief Administration Officer","executive","v"]]},
  {id:"hamish_bullen", n:"Hamish Bullen", t:2, p:58, s:"energy", roles:[
    ["nakilat","Chief Shipyard Management Officer","executive","v"]]},
  {id:"william_richardson", n:"William Richardson", t:2, p:58, s:"energy", roles:[
    ["nakilat","Chief SHEQ Officer","executive","v"]]},
  {id:"dr_thorsten_ploss", n:"Dr. Thorsten Ploss", t:2, p:58, s:"energy", roles:[
    ["nakilat","Chief Corporate Planning & Risk Officer","executive","v"]]},
  {id:"essa_mohammed_al", n:"Essa Mohammed Al-Mannai", t:2, p:58, s:"energy", roles:[
    ["nakilat","General Counsel","executive","v"]]},
  {id:"karim_ali", n:"Karim Ali", t:2, p:58, s:"energy", roles:[
    ["nakilat","Chief Internal Auditor","executive","v"]]},
  {id:"josephus_goris", n:"Josephus Goris", t:2, p:60, s:"energy", roles:[
    ["nakilat","Chief Executive Officer - Qatar Shipyard Technology Solutions","executive","v"]]},
  {id:"derek_parsons", n:"Derek Parsons", t:2, p:60, s:"energy", roles:[
    ["nakilat","Acting Managing Director - Qatar Fabrication Company","executive","v"]]},
  {id:"mohamed_taher_aguir", n:"Mohamed Taher Aguir", t:2, p:60, s:"energy", roles:[
    ["nakilat","Managing Director - Nakilat SvitzerWijsmuller","executive","v"]]},
  {id:"robert_walker", n:"Robert Walker", t:2, p:58, s:"energy", roles:[
    ["nakilat","Nakilat Agency Manager","executive","v"]]},
  {id:"saud_bin_nasser", n:"Saud Bin Nasser Al Thani", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member","board","v"]]},
  {id:"yousef_al_obaidly", n:"Yousef Al-Obaidly", t:2, p:52, s:"comm", roles:[
    ["psg","Board Member (Qatar Sports Investments)","board","v"],
    ["qsi","Board Member","board","v"],
    ["bein","Group Chief Executive Officer","executive","v"],
    ["ooredoo","Board Member","board","v"]]},
  {id:"essa_bin_hilal", n:"Essa Bin Hilal Al Kuwari", t:2, p:52, s:"comm", roles:[
    ["es_hailsat","Chairman of the Board of Directors","board","v"],
    ["gbi","Chairman","board","v"],
    ["qnbn","Chairman","board","v"],
    ["cabinet","Minister of State","executive","ns"],
    ["ooredoo","Board Member","board","v"]]},
  {id:"mohammed_bin_nasser", n:"Mohammed Bin Nasser Al-Hajri", t:2, p:52, s:"comm", roles:[
    ["lst_giss","Board Member","board","v"],
    ["nebras","Chairman","board","v"],
    ["qewc","Managing Director and Chief Executive Officer","executive","v"],
    ["ooredoo","Board Member","board","v"]]},
  {id:"nasser_bin_hamad", n:"Nasser Bin Hamad Bin Nasser Al-Thani", t:2, p:60, s:"comm", roles:[
    ["ooredoo","Group Regional Chief Executive Officer - Middle East","executive","v"]]},
  {id:"ahmad_abulaziz_al", n:"Ahmad Abulaziz Al Neama", t:2, p:60, s:"comm", roles:[
    ["ooredoo","Group Regional Chief Executive Officer - North Africa and Asia","executive","v"]]},
  {id:"hamad_yahya_al", n:"Hamad Yahya Al Nuaimi", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Board Affairs Officer","executive","v"]]},
  {id:"fatima_sultan_al", n:"Fatima Sultan Al Kuwari", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Human Resources and Sustainability Officer","executive","v"]]},
  {id:"saim_yaksan", n:"Saim Yaksan", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Procurement Officer","executive","v"]]},
  {id:"rene_werner", n:"Rene Werner", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Commercial Officer","executive","v"]]},
  {id:"sara_al_asmakh", n:"Sara Al Asmakh", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Audit Executive","executive","v"]]},
  {id:"hilal_mohammed_al", n:"Hilal Mohammed Al-Khulaifi", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Legal Regulatory and Governance Officer","executive","v"]]},
  {id:"efthymios_tsokanis", n:"Efthymios Tsokanis", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Technology and Information Officer","executive","v"]]},
  {id:"thomas_chevanne", n:"Thomas Chevanne", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Strategy and M&A Officer","executive","v"]]},
  {id:"khalid_bin_thani", n:"Khalid bin Thani bin Abdullah Al Thani", t:2, p:62, s:"finance", roles:[
    ["lst_mcgs","Vice-Chairman and Managing Director","board","ns"],
    ["al_ahli_hospital","Vice Chairman & Managing Director","executive","v"],
    ["lst_qiik","Chairman","board","v"]]},
  {id:"abdullah_thani_a", n:"Abdullah Thani A. T. Al-Thani", t:2, p:62, s:"finance", roles:[
    ["lst_qiik","Vice Chairman & Managing Director","executive","v"]]},
  {id:"turki_khalid_al", n:"Turki Khalid Al-Thani", t:2, p:52, s:"finance", roles:[
    ["lst_qiik","Board Member","board","v"]]},
  {id:"ezzat_mohd_r", n:"Ezzat Mohd R Al-Rasheed", t:2, p:52, s:"finance", roles:[
    ["lst_qiik","Independent Board Member","board","v"]]},
  {id:"shaheen_jassim_h", n:"Shaheen Jassim H Al-Sulaiti", t:2, p:52, s:"finance", roles:[
    ["lst_qiik","Independent Board Member","board","v"]]},
  {id:"mubarak_abdullah_mohammed", n:"Mubarak Abdullah Mohammed Al-Sulaiti", t:2, p:52, s:"finance", roles:[
    ["al_ahli_hospital","Board Member","board","v"],
    ["qapco","Board Director","board","v"],
    ["lst_qiik","Independent Board Member","board","v"]]},
  {id:"ayedh_dabsan_e", n:"Ayedh Dabsan E A Al-Qahtani", t:2, p:52, s:"finance", roles:[
    ["lst_qiik","Board Member","board","v"]]},
  {id:"rashid_nasser_al", n:"Rashid Nasser Al-Kaabi", t:2, p:52, s:"finance", roles:[
    ["al_sraiya","Vice Chairman and Group Chief Executive Officer","executive","v"],
    ["qatar_chamber","Board Member (Banking Sector)","board","v"],
    ["lst_qiik","Board Member","board","v"]]},
  {id:"jaafar_ali_al", n:"Jaafar Ali Al-Sarraf", t:2, p:52, s:"finance", roles:[
    ["lst_qiik","Board Member","board","v"]]},
  {id:"abdulla_khalid_thani", n:"Abdulla Khalid Thani Al-Thani", t:2, p:52, s:"finance", roles:[
    ["lst_qiik","Board Member","board","v"]]},
  {id:"thani_abdullah_thani", n:"Thani Abdullah Thani A. Al-Thani", t:2, p:52, s:"finance", roles:[
    ["lst_qiik","Board Member","board","v"]]},
  {id:"mohammad_bin_hamad", n:"Mohammad Bin Hamad Bin Jassim Bin Jaber Al Thani", t:2, p:62, s:"industry", roles:[
    ["lst_gwcs","Chairman","board","v"]]},
  {id:"fahad_bin_hamad", n:"Fahad Bin Hamad Bin Jassim Bin Jaber Al Thani", t:2, p:62, s:"industry", roles:[
    ["lst_gwcs","Vice Chairman","board","v"]]},
  {id:"abdulla_bin_fahad", n:"Abdulla Bin Fahad Bin Jassim Bin Jaber Al Thani", t:2, p:60, s:"industry", roles:[
    ["lst_gwcs","Group Managing Director & Board Member","executive","v"]]},
  {id:"ahmad_mubarak_al", n:"Ahmad Mubarak Al Ali Al Maadid", t:2, p:52, s:"industry", roles:[
    ["lst_gwcs","Board Member","board","v"]]},
  {id:"mohammed_hassan_rafee", n:"Mohammed Hassan Rafee Al Emadi", t:2, p:52, s:"industry", roles:[
    ["lst_gwcs","Board Member","board","v"]]},
  {id:"hanadi_anwar_eissa", n:"Hanadi Anwar Eissa Al Saleh", t:2, p:52, s:"industry", roles:[
    ["lst_gwcs","Board Member","board","v"]]},
  {id:"sultan_yousif_khater", n:"Sultan Yousif Khater Al Sulaiti", t:2, p:52, s:"industry", roles:[
    ["lst_gwcs","Board Member","board","v"]]},
  {id:"mohammed_abdulmonim_al", n:"Mohammed Abdulmonim Al Sayed", t:2, p:52, s:"industry", roles:[
    ["lst_gwcs","Board Member","board","v"]]},
  {id:"abdulaziz_mohammed_jaber", n:"Abdulaziz Mohammed Jaber Al Sulaiti", t:2, p:52, s:"industry", roles:[
    ["lst_gwcs","Board Member","board","v"]]},
  {id:"hamad_saad_al", n:"Hamad Saad Al Saad", t:2, p:52, s:"industry", roles:[
    ["lst_gwcs","Board Advisor","board","v"]]},
  {id:"suad_abutalib", n:"Suad Abutalib", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Board Secretary","executive","v"]]},
  {id:"matthew_allen_kearns", n:"Matthew Allen Kearns", t:2, p:60, s:"industry", roles:[
    ["lst_gwcs","Group Chief Executive Officer","executive","v"]]},
  {id:"hicham_abdulkadir_nedjari", n:"Hicham Abdulkadir Nedjari", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Chief Financial Officer","executive","v"]]},
  {id:"asem_ahmad_abdelkarim", n:"Asem Ahmad Abdelkarim Alnaser", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Chief Audit, Risk and Compliance Officer","executive","v"]]},
  {id:"nasser_mohammed_al", n:"Nasser Mohammed Al Hajri", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Chief Shared Services Officer","executive","v"]]},
  {id:"syed_maaz", n:"Syed Maaz", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Chief Commercial Officer","executive","v"]]},
  {id:"leena_waleed_nayef", n:"Leena Waleed Nayef Shehadeh", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Chief Marketing and Revenue Officer","executive","v"]]},
  {id:"rajeswar_govindan", n:"Rajeswar Govindan", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Chief Strategy Officer","executive","v"]]},
  {id:"montasser_alfol", n:"Montasser Alfol", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","General Counsel","executive","v"]]},
  {id:"nawaf_mohammad_al", n:"Nawaf Mohammad Al Emadi", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Executive Vice President - Government Relations","executive","v"]]},
  {id:"madhu_vallur", n:"Madhu Vallur", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Executive Vice President - Energy Services","executive","v"]]},
  {id:"setrak_khatchikian", n:"Setrak Khatchikian", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Executive Vice President - GCC Transportation","executive","v"]]},
  {id:"pradeep_kumar", n:"Pradeep Kumar", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Senior Vice President - Shipping Services","executive","v"]]},
  {id:"linto_chalakkal", n:"Linto Chalakkal", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Senior Vice President - Supply Chain, Product & Technology","executive","v"]]},
  {id:"mohamed_nabil", n:"Mohamed Nabil", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Senior Vice President - Contract Logistics","executive","v"]]},
  {id:"oussama_abba", n:"Oussama Abba", t:2, p:58, s:"industry", roles:[
    ["lst_gwcs","Senior Vice President - KSA and Bahrain","executive","v"]]},
  {id:"mohammed_salem_alyan", n:"Mohammed Salem Alyan Al-Marri", t:2, p:62, s:"materials", roles:[
    ["lst_mphc","Chairman (–2025)","board","v","former:until 2025"]],
    note:"Succeeded as MPHC Chairman by Ahmad Saif Al-Sulaiti per MPHC's 2025 Annual Report."},
  {id:"jassim_mohammed_hussain", n:"Jassim Mohammed Hussain Al-Marzouqi", t:2, p:62, s:"materials", roles:[
    ["lst_mphc","Vice Chairman","board","v"]]},
  {id:"thani_bin_thamer", n:"Thani bin Thamer bin Mohammed Al-Thani", t:2, p:52, s:"materials", roles:[
    ["qafac","Chairman","board","v"],
    ["lst_mphc","Board Member","board","v"]]},
  {id:"khalid_sultan_al", n:"Khalid Sultan Al-Kuwari", t:2, p:52, s:"materials", roles:[
    ["q_chem","Chief Executive Officer","executive","v"],
    ["gulf_drilling_intl","Vice Chairman","board","v"],
    ["ras_laffan_petrochem","Board Member (Director)","board","v"],
    ["lst_igrd","Board Member","board","v"],
    ["lst_mphc","Board Member","board","v"]]},
  {id:"mohammed_essa_abdulrahman", n:"Mohammed Essa Abdulrahman Al-Mannai", t:2, p:52, s:"materials", roles:[
    ["lst_mphc","Board Member","board","v"]]},
  {id:"khalid_bin_khalifa", n:"Khalid Bin Khalifa Bin Jassem Al Thani", t:2, p:62, s:"materials", roles:[
    ["lst_qncd","Chairman of the Board","board","v"]]},
  {id:"nasser_sultan_al", n:"Nasser Sultan Al Humaidi", t:2, p:62, s:"materials", roles:[
    ["lst_qncd","Deputy Chairman & Director","board","v"]]},
  {id:"khalifa_essa_a", n:"Khalifa Essa A Al-Khulaifi", t:2, p:52, s:"materials", roles:[
    ["lst_qncd","Board Member","board","v"]]},
  {id:"tamim_bin_fahad", n:"Tamim Bin Fahad Al-Thani", t:2, p:52, s:"materials", roles:[
    ["lst_akhi","Managing Director","board","v"],
    ["lst_qncd","Board Member","board","v"]]},
  {id:"khaled_sultan_k", n:"Khaled Sultan K Kh Al-Rabban", t:2, p:60, s:"materials", roles:[
    ["qse","Board Member","board","v"],
    ["lst_qncd","Managing Director","executive","v"]]},
  {id:"abdulrahman_abdullah_al", n:"Abdulrahman Abdullah Al-Ansari", t:2, p:52, s:"materials", roles:[
    ["barwa","Board Member","board","v"],
    ["lst_qncd","Board Member","board","v"]]},
  {id:"jaber_abdulla_al", n:"Jaber Abdulla Al-Ansari", t:2, p:52, s:"materials", roles:[
    ["lst_qncd","Board Member","board","v"]]},
  {id:"abdulrahman_hamad_al", n:"Abdulrahman Hamad Al-Mana", t:2, p:52, s:"materials", roles:[
    ["lst_qncd","Board Member","board","v"]]},
  {id:"essa_mohammed_ali", n:"Essa Mohammed Ali A M Kaldari", t:2, p:60, s:"materials", roles:[
    ["lst_qncd","Chief Executive Officer","executive","v"]]},
  {id:"h_e_sheikh_b_b_b_b_b_b_b", n:"H.E. Sheikh Abdulla Bin Fahad Bin Jassim Al-Thani", t:2, p:62, s:"finance", roles:[
    ["lst_dubk","Chairman","board","v"]]},
  {id:"mr_abdulaziz_mohammed", n:"Mr. Abdulaziz Mohammed Hamad Al-Mana", t:2, p:62, s:"finance", roles:[
    ["udc","Board Member","board","v"],
    ["lst_dubk","Vice Chairman","board","v"]]},
  {id:"h_e_sheikh_b_b_b_b_b_b_b_b", n:"H.E. Sheikh Mohammed Bin Hamad Bin Jassim Al-Thani", t:2, p:60, s:"finance", roles:[
    ["lst_dubk","Executive Board Member – Managing Director","board","v"]]},
  {id:"h_e_sheikh_b_b_b_b_b_b_b_b_b", n:"H.E. Sheikh Thani Bin Hamad Bin Khalifa Al-Thani", t:2, p:52, s:"finance", roles:[
    ["qm","Vice Chairperson","board","v"],
    ["lst_dubk","Board Member","board","v"]]},
  {id:"h_e_sheikh_b_b_b_b_b_b_b_b_b_b", n:"H.E. Sheikh Jassim Bin Fahad Bin Jassim Al-Thani", t:2, p:52, s:"finance", roles:[
    ["lst_dubk","Board Member","board","v"]]},
  {id:"h_e_sheikh_b_b_b_b_b_b_b_b_b_b_b", n:"H.E. Sheikh Khalid Bin Hassan Bin Khalid Al-Thani", t:2, p:52, s:"finance", roles:[
    ["lst_dubk","Board Member","board","v"]]},
  {id:"dr_ahmad_mohammed", n:"Dr. Ahmad Mohammed Yousef Al-Mana", t:2, p:52, s:"finance", roles:[
    ["lst_dubk","Board Member","board","v"]]},
  {id:"mr_ahmad_abdulrazzaq", n:"Mr. Ahmad Abdulrazzaq Ahmad Al-Hashmi", t:2, p:52, s:"finance", roles:[
    ["lst_dubk","Board Member","board","v"]]},
  {id:"mr_ali_rashid", n:"Mr. Ali Rashid Salem Rashid Al-Marri", t:2, p:52, s:"finance", roles:[
    ["lst_dubk","Board Member","board","v"]]},
  {id:"ahmed_i_hashem", n:"Ahmed I. Hashem", t:2, p:60, s:"finance", roles:[
    ["lst_dubk","Acting Group Chief Executive Officer","executive","v"]]},
  {id:"ahmed_abdulaziz_al", n:"Ahmed Abdulaziz Al-Emadi", t:2, p:46, s:"finance", roles:[
    ["lst_dubk","General Manager – Head of Wholesale Banking","executive","v"]]},
  {id:"chaouki_daher", n:"Chaouki Daher", t:2, p:46, s:"finance", roles:[
    ["lst_dubk","General Manager – Head of Private Banking & Wealth Management","executive","v"]]},
  {id:"abdulaziz_al_neama", n:"Abdulaziz Al-Neama", t:2, p:46, s:"finance", roles:[
    ["lst_dubk","General Manager – Head of Retail Banking","executive","v"]]},
  {id:"bashar_jallad", n:"Bashar Jallad", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Treasurer & Chief Investment Officer","executive","v"]]},
  {id:"sheikh_fahad_bin_b", n:"Sheikh Fahad Bin Hamad Al-Thani", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief Business Development Officer","executive","v"]]},
  {id:"osama_abu_baker", n:"Osama Abu Baker", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief Financial Officer","executive","v"]]},
  {id:"abdullah_al_malki", n:"Abdullah Al-Malki", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief HR & Administration Officer","executive","v"]]},
  {id:"abeer_noaman_al", n:"Abeer Noaman Al-Emadi", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief of Banking Operations","executive","v"]]},
  {id:"nile_rabbani_awan", n:"Nile Rabbani Awan", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief Risk Officer","executive","v"]]},
  {id:"farrukh_zaman", n:"Farrukh Zaman", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief Credit Officer","executive","v"]]},
  {id:"thamer_abdalla", n:"Thamer Abdalla", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief Compliance Officer","executive","v"]]},
  {id:"talal_ahmed_al", n:"Talal Ahmed Al-Khaja", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief Marketing & Communications Officer","executive","v"]]},
  {id:"noora_abdulrahman_al", n:"Noora Abdulrahman Al-Kuwari", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief Internal Audit Officer","executive","v"]]},
  {id:"imad_hameed_el", n:"Imad Hameed El Chemaly", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief Legal Officer","executive","v"]]},
  {id:"faisal_kriez", n:"Faisal Kriez", t:2, p:58, s:"finance", roles:[
    ["lst_dubk","Chief Technology Officer","executive","v"]]},
  {id:"mr_ahmad_saif", n:"Mr. Ahmad Saif Al-Sulaiti", t:2, p:62, s:"energy", roles:[
    ["lst_qfls","Chairman","board","v"]]},
  {id:"mr_homoud_fahad", n:"Mr. Homoud Fahad Homoud Sultan Al-Qahtani", t:2, p:62, s:"energy", roles:[
    ["lst_qfls","Vice Chairman","board","v"]]},
  {id:"mr_saad_rashid", n:"Mr. Saad Rashid Al-Muhannadi", t:2, p:60, s:"energy", roles:[
    ["gulf_drilling_intl","Chairman","board","v"],
    ["qatar_steel","Chairman","board","v"],
    ["lst_giss","Vice Chairman","board","v"],
    ["lst_qfls","Managing Director – Board Member","board","v"],
    ["lst_qfls","Managing Director and Chief Executive Officer","executive","v"]]},
  {id:"sheikh_saoud_khalid", n:"Sheikh Saoud Khalid Hamad Al-Thani", t:2, p:52, s:"energy", roles:[
    ["lst_qlmi","Chairman of the Board","board","ns"],
    ["lst_qati","Board Member","board","v"],
    ["qewc","Board Member (representing Qatar Insurance Company)","board","v"],
    ["lst_qfls","Board Member","board","v"]]},
  {id:"sheikh_ali_bin_b", n:"Sheikh Ali Bin Hamad Bin Abdul Rahman Al-Thani", t:2, p:52, s:"energy", roles:[
    ["lst_qfls","Board Member","board","v"]]},
  {id:"mr_nasser_sultan", n:"Mr. Nasser Sultan Nasser Al-Hemaidi", t:2, p:52, s:"energy", roles:[
    ["lst_qfls","Board Member","board","v"]]},
  {id:"mr_abdul_rahman", n:"Mr. Abdul Rahman Saad Zaid Al-Shathri", t:2, p:52, s:"energy", roles:[
    ["lst_qfls","Board Member","board","v"]]},
  {id:"mr_faisal_al", n:"Mr. Faisal Al-Hammadi", t:2, p:52, s:"energy", roles:[
    ["grsia_daman","Board Member","board","v"],
    ["lst_qfls","Board Member","board","v"]]},
  {id:"mr_annas_ibrahim", n:"Mr. Annas Ibrahim Eid", t:2, p:58, s:"energy", roles:[
    ["lst_qfls","Chief Operations Officer","executive","v"]]},
  {id:"mr_saeed_rashid", n:"Mr. Saeed Rashid Al-Kaabi", t:2, p:58, s:"energy", roles:[
    ["lst_qfls","Chief Administration Officer","executive","v"]]},
  {id:"mr_pradeep_kumar", n:"Mr. Pradeep Kumar", t:2, p:58, s:"energy", roles:[
    ["lst_qfls","Chief Financial Officer","executive","v"]]},
  {id:"mr_mubarak_ali", n:"Mr. Mubarak Ali Al-Bariki", t:2, p:58, s:"energy", roles:[
    ["lst_qfls","Chief Technical Officer","executive","v"]]},
  {id:"mr_sultan_jassim", n:"Mr. Sultan Jassim Al-Maadeed", t:2, p:58, s:"energy", roles:[
    ["lst_qfls","Chief Commercial Officer","executive","v"]]},
  {id:"sheikh_thani_bin", n:"Sheikh Thani bin Abdullah bin Thani Al Thani", t:2, p:62, s:"realestate", roles:[
    ["lst_eres","Chairman","board","v"]]},
  {id:"sheikh_khalifa_bin", n:"Sheikh Khalifa bin Thani bin Abdullah Al Thani", t:2, p:62, s:"realestate", roles:[
    ["lst_eres","Vice Chairman","board","v"]]},
  {id:"sheikh_mohammed_bin_b", n:"Sheikh Mohammed bin Thani bin Abdullah Al Thani", t:2, p:52, s:"realestate", roles:[
    ["al_ahli_hospital","Board Member","board","v"],
    ["lst_eres","Board Member","board","v"]]},
  {id:"sheikh_abdullah_bin", n:"Sheikh Abdullah bin Thani bin Abdullah Al Thani", t:2, p:62, s:"realestate", roles:[
    ["lst_mcgs","Chairman","board","ns"],
    ["lst_eres","Board Member","board","v"],
    ["al_ahli_hospital","Chairman of the Board","board","v"]]},
  {id:"mr_ayed_dabsan", n:"Mr. Ayed Dabsan Al-Qahtani", t:2, p:52, s:"realestate", roles:[
    ["lst_eres","Independent Board Member","board","v"]]},
  {id:"mr_amr_shafik", n:"Mr. Amr Shafik Mostafa Omar Ajoura", t:2, p:52, s:"realestate", roles:[
    ["lst_eres","Independent Board Member","board","v"]]},
  {id:"mr_osama_ibrahim", n:"Mr. Osama Ibrahim Mohamed Farag", t:2, p:52, s:"realestate", roles:[
    ["lst_eres","Independent Board Member","board","v"]]},
  {id:"mr_hani_dabash", n:"Mr. Hani Dabash", t:2, p:60, s:"realestate", roles:[
    ["lst_eres","Deputy Group Chief Executive Officer","executive","v"]]},
  {id:"mr_tamer_fouad", n:"Mr. Tamer Fouad Mahmoud Abdul Rahim", t:2, p:58, s:"realestate", roles:[
    ["lst_eres","Group Chief Finance & Supporting Services Officer","executive","v"]]},
  {id:"mr_adel_masoud", n:"Mr. Adel Masoud Kamel", t:2, p:58, s:"realestate", roles:[
    ["lst_eres","Chief Legal & Compliance Officer","executive","v"]]},
  {id:"mr_taha_ahmed", n:"Mr. Taha Ahmed Mahmoud Morsy", t:2, p:58, s:"realestate", roles:[
    ["lst_eres","Investor Relations Manager","executive","v"]]},
  {id:"mr_ahmed_ajlan", n:"Mr. Ahmed Ajlan", t:2, p:58, s:"realestate", roles:[
    ["lst_eres","Risk Management Manager","executive","v"]]},
  {id:"dr_saud_bin", n:"Dr. Saud bin Abdullah Al Attiyah", t:2, p:58, s:"gov", roles:[
    ["al_attiyah_fdn","Chairman of the Board of Trustees","board","v"],
    ["mofin","Deputy Undersecretary for Economic Affairs","executive","v"]]},
  {id:"abdulrahman_fouad_al", n:"Abdulrahman Fouad Al Mudhahka", t:2, p:58, s:"gov", roles:[
    ["mofin","Assistant Undersecretary for Public Treasury Affairs","executive","v"]]},
  {id:"h_e_mohammed", n:"H.E. Mohammed Yousef Al Mana", t:2, p:62, s:"finance", roles:[
    ["qoc","First Vice President","board","v"],
    ["lst_qfbq","Vice Chairman","board","v"]]},
  {id:"h_e_hamad", n:"H.E. Hamad Ali Al Mannai", t:2, p:52, s:"finance", roles:[
    ["lst_qfbq","Board Member","board","v"]]},
  {id:"h_e_meshaal", n:"H.E. Meshaal Mohamed Al Mahmoud", t:2, p:52, s:"finance", roles:[
    ["lst_qfbq","Board Member","board","v"]]},
  {id:"mohammed_ali_al", n:"Mohammed Ali Al Sulaiti", t:2, p:52, s:"finance", roles:[
    ["lst_qfbq","Board Member","board","v"]]},
  {id:"nasser_ali_al", n:"Nasser Ali Al Hajri", t:2, p:52, s:"finance", roles:[
    ["lst_qfbq","Board Member","board","v"]]},
  {id:"eisa_mohamad_al", n:"Eisa Mohamad Al Mohannadi", t:2, p:52, s:"finance", roles:[
    ["lst_qfbq","Board Member","board","v"]]},
  {id:"abdulrahman_irfan_totonji", n:"Abdulrahman Irfan Totonji", t:2, p:52, s:"finance", roles:[
    ["lst_qfbq","Board Member","board","v"]]},
  {id:"nasser_abdullah_al", n:"Nasser Abdullah Al Misnad", t:2, p:52, s:"finance", roles:[
    ["lst_qfbq","Board Member","board","v"]]},
  {id:"glenn_johnstone", n:"Glenn Johnstone", t:2, p:58, s:"finance", roles:[
    ["lst_qfbq","Group Chief Investment Officer","executive","v"]]},
  {id:"thanwa_al_naimi", n:"Thanwa Al Naimi", t:2, p:58, s:"finance", roles:[
    ["lst_qfbq","Group Chief Private Wealth Officer","executive","v"]]},
  {id:"muhammad_tauseef_malik", n:"Muhammad Tauseef Malik", t:2, p:58, s:"finance", roles:[
    ["lst_qfbq","Group Chief Financial Officer","executive","v"]]},
  {id:"salman_mustafa_siddiqui", n:"Salman Mustafa Siddiqui", t:2, p:58, s:"finance", roles:[
    ["lst_qfbq","Group Chief Risk Officer","executive","v"]]},
  {id:"rita_el_helou", n:"Rita El Helou", t:2, p:58, s:"finance", roles:[
    ["lst_qfbq","Group Chief Legal Officer & Board Secretary","executive","v"]]},
  {id:"mohammed_mohammed", n:"Mohammed Mohammed", t:2, p:58, s:"finance", roles:[
    ["lst_qfbq","Group Deputy Chief Operating Officer","executive","v"]]},
  {id:"mohamad_mahmoud_abu", n:"Mohamad Mahmoud Abu Khalaf", t:2, p:46, s:"finance", roles:[
    ["lst_qfbq","Head of Treasury","executive","v"]]},
  {id:"jubin_jose", n:"Jubin Jose", t:2, p:46, s:"finance", roles:[
    ["lst_qfbq","Head of Public Equities and Fixed Income","executive","v"]]},
  {id:"alexandre_bernassau", n:"Alexandre Bernassau", t:2, p:46, s:"finance", roles:[
    ["lst_qfbq","Head of Real Estate Investments","executive","v"]]},
  {id:"toufic_fawaz", n:"Toufic Fawaz", t:2, p:46, s:"finance", roles:[
    ["lst_qfbq","Head of Investment Banking Advisory","executive","v"]]},
  {id:"prem_anandh_kasilingam", n:"Prem Anandh Kasilingam", t:2, p:46, s:"finance", roles:[
    ["lst_qfbq","Head of Operations","executive","v"]]},
  {id:"mohamed_thahir", n:"Mohamed Thahir", t:2, p:46, s:"finance", roles:[
    ["lst_qfbq","Head of Middle Office","executive","v"]]},
  {id:"ahmed_abou_elela", n:"Ahmed Abou Elela", t:2, p:46, s:"finance", roles:[
    ["lst_qfbq","Head of Corporate Services","executive","v"]]},
  {id:"benjamin_gaskin", n:"Benjamin Gaskin", t:2, p:46, s:"finance", roles:[
    ["lst_qfbq","Head of Technology","executive","v"]]},
  {id:"mohammed_ismail_al", n:"Mohammed Ismail Al Emadi", t:2, p:60, s:"finance", roles:[
    ["lst_qfbq","Group Chief Executive Officer","executive","v"]],
    note:"Group CEO of Lesha Bank since Jul 2023 (ex-Group Chief Business Officer, Al Rayan Bank); Chairman of Oryx Corniche Developments and Lesha Aviation Capital. Possibly the same person as CBQ board member Mohamad Ismail Mandani Al Emadi (unconfirmed)."},
  {id:"h_e_sheikh_b_b_b_b_b_b_b_b_b_b_b_b", n:"H.E. Sheikh Bandar bin Mohammed bin Saud Al-Thani", t:2, p:62, s:"sovereign", roles:[
    ["daam_fund","Chairman of the Board of Directors","board","v"],
    ["qcb","Governor and Chairman of the Board of Directors","executive","v"],
    ["qia","Chairman","board","v"]]},
  {id:"h_e_sheikh_b_b_b_b_b_b_b_b_b_b_b_b_b", n:"H.E. Sheikh Mohammed bin Hamad bin Khalifa Al Thani", t:2, p:62, s:"sovereign", roles:[
    ["qia","Vice Chairman","board","v"]]},
  {id:"mansoor_bin_ebrahim", n:"Mansoor bin Ebrahim Al-Mahmoud", t:2, p:60, s:"sovereign", roles:[
    ["hbku","Vice Chair, Board of Trustees","board","v"],
    ["cabinet","Minister of Public Health","executive","v"],
    ["qfc","Board Member","board","v"],
    ["moph","Minister of Public Health","executive","v"],
    ["qia","Chief Executive Officer (2018-2024)","executive","v","former:until Jan 2025"]]},
  {id:"h_e_saad", n:"H.E. Saad bin Ali Al Kharji", t:2, p:62, s:"consumer_disc", roles:[
    ["qta","Chairman","board","v"],
    ["qm","Board Member","board","v"],
    ["qatarrail","Board Member","board","v"],
    ["katarahosp","Deputy Chairman","board","v"]]},
  {id:"sheikh_ali_alwaleed", n:"Sheikh Ali Alwaleed Al-Thani", t:2, p:52, s:"consumer_disc", roles:[
    ["qfz","Board Member","board","v"],
    ["qfc","Board Member","board","v"],
    ["katarahosp","Board Member","board","v"]]},
  {id:"mohammed_abdulrazzaq_al", n:"Mohammed Abdulrazzaq Al-Hashmi", t:2, p:52, s:"consumer_disc", roles:[
    ["katarahosp","Board Member","board","v"]]},
  {id:"h_e_rachid", n:"H.E. Rachid Mohamed Rachid", t:2, p:52, s:"consumer_disc", roles:[
    ["katarahosp","Board Member","board","v"]]},
  {id:"navid_chamdia", n:"Navid Chamdia", t:2, p:52, s:"consumer_disc", roles:[
    ["katarahosp","Board Member","board","v"]]},
  {id:"sheikh_nasser_bin_b", n:"Sheikh Nasser bin Faisal Al Thani", t:2, p:58, s:"comm", roles:[
    ["aljazeera","Director General","executive","v"]]},
  {id:"mounir_daymi", n:"Mounir Daymi", t:2, p:58, s:"comm", roles:[
    ["aljazeera","Executive Director of Digital","executive","v"]]},
  {id:"abdulaziz_aqeel", n:"Abdulaziz Aqeel", t:2, p:58, s:"comm", roles:[
    ["aljazeera","Executive Director of HR & Corporate Services","executive","v"]]},
  {id:"ramzan_alnoimi", n:"Ramzan Alnoimi", t:2, p:58, s:"comm", roles:[
    ["aljazeera","Executive Director of Global Brand","executive","v"]]},
  {id:"ahmad_al_fahad", n:"Ahmad Al Fahad", t:2, p:58, s:"comm", roles:[
    ["aljazeera","Executive Director of Technology & Network Operations Division","executive","v"]]},
  {id:"hamad_al_dosari", n:"Hamad Al-Dosari", t:2, p:58, s:"comm", roles:[
    ["aljazeera","Executive Director of Finance and Procurement","executive","v"]]},
  {id:"asef_hamidi", n:"Asef Hamidi", t:2, p:60, s:"comm", roles:[
    ["aljazeera","Managing Director of Al Jazeera Arabic","executive","v"]]},
  {id:"issa_ali", n:"Issa Ali", t:2, p:60, s:"comm", roles:[
    ["aljazeera","Managing Director of Al Jazeera English","executive","v"]]},
  {id:"ahmed_mahfouz", n:"Ahmed Mahfouz", t:2, p:60, s:"comm", roles:[
    ["aljazeera","Managing Director of Al Jazeera Documentary","executive","v"]]},
  {id:"dima_khatib", n:"Dima Khatib", t:2, p:60, s:"comm", roles:[
    ["aljazeera","Managing Director of Digital Projects","executive","v"]]},
  {id:"sumanta_roy", n:"Sumanta Roy", t:2, p:58, s:"conglomerate", roles:[
    ["mannaicorp","Group President - ICT","executive","ns"]]},
  {id:"nasser_bin_sultan", n:"Nasser Bin Sultan N AL-Hmaidi", t:2, p:62, s:"realestate", roles:[
    ["barwa","Vice Chairman","board","v"]]},
  {id:"ali_bin_mohammed", n:"Ali Bin Mohammed Al Ali", t:2, p:52, s:"realestate", roles:[
    ["momun_q","Undersecretary of the Ministry of Municipality","executive","v"],
    ["qatariddiar","Chief Executive Officer","executive","v"],
    ["barwa","Board Member","board","v"]]},
  {id:"issa_mohd_almohannadi", n:"Issa Mohd ALMohannadi", t:2, p:52, s:"realestate", roles:[
    ["barwa","Board Member","board","v"]]},
  {id:"ahmad_mohammad_al", n:"Ahmad Mohammad Al Tayeb", t:2, p:60, s:"realestate", roles:[
    ["qatariddiar","Chief Investment Officer","executive","v"],
    ["barwa","Group Chief Executive Officer","executive","v"]]},
  {id:"mohammed_ibrahim_al", n:"Mohammed Ibrahim Al-Emadi", t:2, p:58, s:"realestate", roles:[
    ["barwa","Group Chief Asset Management Officer","executive","v"]]},
  {id:"mohammad_mansour_al", n:"Mohammad Mansour Al Dosari", t:2, p:58, s:"realestate", roles:[
    ["barwa","Group Chief Real Estate Development Officer","executive","v"]]},
  {id:"tamer_elsayed_mohamed", n:"Tamer Elsayed Mohamed", t:2, p:58, s:"realestate", roles:[
    ["barwa","Group Chief Financial Officer","executive","v"]]},
  {id:"hassan_jummah_al", n:"Hassan Jummah Al Muhannadi", t:2, p:58, s:"realestate", roles:[
    ["barwa","Group Chief Administration Officer","executive","v"]]},
  {id:"dana_abdulaziz_al", n:"Dana Abdulaziz Al Ansari", t:2, p:58, s:"realestate", roles:[
    ["barwa","Group Chief of Legal and Compliance Officer","executive","v"]]},
  {id:"yousuf_ahmad_albinali", n:"Yousuf Ahmad AlBinali", t:2, p:58, s:"realestate", roles:[
    ["barwa","Group Chief Corporate Affairs Officer","executive","v"]]},
  {id:"khalid_abdulla_al", n:"Khalid Abdulla Al-Hitmi", t:2, p:58, s:"realestate", roles:[
    ["barwa","Group Chief Internal Audit","executive","v"]]},
  {id:"sheikh_suhaim_bin_b", n:"Sheikh Suhaim Bin Abdulla Bin Khalifa Al Thani", t:2, p:62, s:"conglomerate", roles:[
    ["mannaicorp","Chairman","board","v"]]},
  {id:"sheikh_khalifa_bin_b", n:"Sheikh Khalifa Bin Abdulla Bin Khalifa Al Thani", t:2, p:62, s:"conglomerate", roles:[
    ["mannaicorp","Vice Chairman","board","v"]]},
  {id:"mohammed_ali_m", n:"Mohammed Ali M. Al Kubaisi", t:2, p:52, s:"conglomerate", roles:[
    ["mannaicorp","Board Member","board","v"]]},
  {id:"ali_yousef_hussein", n:"Ali Yousef Hussein Ali Kamal", t:2, p:52, s:"conglomerate", roles:[
    ["mannaicorp","Board Member","board","v"]]},
  {id:"sheikha_noof_hamad", n:"Sheikha Noof Hamad G A Al-Thani", t:2, p:52, s:"conglomerate", roles:[
    ["mannaicorp","Board Member","board","v"]]},
  {id:"mohamed_yousef_hussain", n:"Mohamed Yousef Hussain Kamal", t:2, p:52, s:"conglomerate", roles:[
    ["mannaicorp","Board Member","board","v"]]},
  {id:"abdulla_mohamed_ali", n:"Abdulla Mohamed Ali M. K Al Kubaisi", t:2, p:52, s:"conglomerate", roles:[
    ["mannaicorp","Board Member","board","v"]]},
  {id:"faleh_mohammed_h", n:"Faleh Mohammed H A Al-Nasr", t:2, p:52, s:"conglomerate", roles:[
    ["mannaicorp","Board Member","board","v"]]},
  {id:"mubarak_yousuf_m", n:"Mubarak Yousuf M A Al-Kuwari", t:2, p:52, s:"conglomerate", roles:[
    ["mannaicorp","Board Member","board","v"]]},
  {id:"keith_higley", n:"Keith Higley", t:2, p:52, s:"conglomerate", roles:[
    ["mannaicorp","Board Member","board","v"]]},
  {id:"alekh_grewal", n:"Alekh Grewal", t:2, p:60, s:"conglomerate", roles:[
    ["mannaicorp","Group Chief Executive Officer","executive","v"]]},
  {id:"khalid_mannai", n:"Khalid Mannai", t:2, p:62, s:"conglomerate", roles:[
    ["mannaicorp","Vice Chairman Executive Committee","executive","v"]]},
  {id:"santhosh_krishnamoorthy", n:"Santhosh Krishnamoorthy", t:2, p:58, s:"conglomerate", roles:[
    ["mannaicorp","Chief Financial Officer","executive","v"]]},
  {id:"rajesh_krishnan", n:"Rajesh Krishnan", t:2, p:58, s:"conglomerate", roles:[
    ["mannaicorp","President - Automotive Group","executive","v"]]},
  {id:"sheikh_mohamed_bin_b", n:"Sheikh Mohamed bin Fahad bin Mohamed Jabor Al-Thani", t:2, p:62, s:"finance", roles:[
    ["lst_akhi","Vice Chairman","board","v"],
    ["dohabank","Chairman","board","v"]]},
  {id:"nasser_khalid_nasser", n:"Nasser Khalid Nasser Abdullah Al-Mesnad", t:2, p:62, s:"finance", roles:[
    ["dohabank","Vice Chairman","board","v"]]},
  {id:"sheikh_khalid_bin_b", n:"Sheikh Khalid bin Saoud bin Khalid Hamad Al-Thani", t:2, p:62, s:"finance", roles:[
    ["lst_dbis","Chairman of the Board","board","ns"],
    ["dohabank","Vice Chairman","board","v"]]},
  {id:"abdulrahman_mohamed_marzooq", n:"AbdulRahman Mohamed Marzooq AlShamlan", t:2, p:52, s:"finance", roles:[
    ["dohabank","Board Member","board","v"]]},
  {id:"nayef_abdullah_nayef", n:"Nayef Abdullah Nayef Al-Dosari", t:2, p:52, s:"finance", roles:[
    ["dohabank","Board Member","board","v"]]},
  {id:"mohammed_yousuf_mohammed", n:"Mohammed Yousuf Mohammed Al-Darwish", t:2, p:52, s:"finance", roles:[
    ["dohabank","Board Member","board","v"]]},
  {id:"fatima_mohamed_hussain", n:"Fatima Mohamed Hussain Fikree", t:2, p:52, s:"finance", roles:[
    ["dohabank","Board Member","board","v"]]},
  {id:"nasser_khalid_khalifa", n:"Nasser Khalid Khalifa Al-Attiyah", t:2, p:52, s:"finance", roles:[
    ["dohabank","Board Member","board","v"]]},
  {id:"faisal_salem_ejeem", n:"Faisal Salem Ejeem Al-Sharafi", t:2, p:52, s:"finance", roles:[
    ["dohabank","Board Member","board","v"]]},
  {id:"nasser_mohammed_saeed", n:"Nasser Mohammed Saeed Al-Eida", t:2, p:52, s:"finance", roles:[
    ["dohabank","Board Member","board","v"]]},
  {id:"sheikh_abdulrahman_bin", n:"Sheikh Abdulrahman bin Fahad bin Faisal Al Thani", t:2, p:60, s:"finance", roles:[
    ["dohabank","Group Chief Executive Officer","executive","v"]]},
  {id:"sheikh_fahad_bin_b_b", n:"Sheikh Fahad bin Jassim Al Thani", t:2, p:58, s:"finance", roles:[
    ["dohabank","Chief of Business Development","executive","v"]]},
  {id:"sheikha_noor_bint", n:"Sheikha Noor bint Mubarak bin Fahad Al-Thani", t:2, p:58, s:"finance", roles:[
    ["dohabank","Chief Human Resources & Administration Officer","executive","v"]]},
  {id:"ayman_doukali", n:"Ayman Doukali", t:2, p:58, s:"finance", roles:[
    ["dohabank","Chief International Banking Officer","executive","v"]]},
  {id:"antonio_genovese", n:"Antonio Genovese", t:2, p:58, s:"finance", roles:[
    ["dohabank","Chief Private Banking & Wealth Management Officer","executive","v"]]},
  {id:"baiju_samuel", n:"Baiju Samuel", t:2, p:58, s:"finance", roles:[
    ["dohabank","Chief Strategy & Transformation Officer","executive","v"]]},
  {id:"faisal_yousef_abualfain", n:"Faisal Yousef Abualfain", t:2, p:58, s:"finance", roles:[
    ["dohabank","Chief Legal Officer","executive","v"]]},
  {id:"muza_ghaith_al", n:"Muza Ghaith Al-Kuwari", t:2, p:58, s:"finance", roles:[
    ["dohabank","Chief Compliance Officer","executive","v"]]},
  {id:"aman_ullah_khan", n:"Aman Ullah Khan", t:2, p:58, s:"finance", roles:[
    ["dohabank","Chief Financial Officer","executive","v"]]},
  {id:"mamoun_taisir_al", n:"Mamoun Taisir Al-Homssey", t:2, p:58, s:"finance", roles:[
    ["dohabank","Chief of Information Technology","executive","v"]]},
  {id:"ziad_ismail_mashal", n:"Ziad Ismail Mashal", t:2, p:58, s:"finance", roles:[
    ["dohabank","Acting Chief Internal Auditor","executive","v"]]},
  {id:"faisal_masood", n:"Faisal Masood", t:2, p:58, s:"finance", roles:[
    ["dohabank","Acting Chief Risk Officer","executive","v"]]},
  {id:"abdulaziz_bin_nasser", n:"Abdulaziz bin Nasser Al Khalifa", t:1, p:70, s:"gov", roles:[
    ["cgb","President","executive","v"],
    ["grsia_daman","Vice Chairman of the Board","board","v"],
    ["npc","Secretary-General","executive","v"],
    ["qfba","Chairman of the Board","board","v"],
    ["qfz","Board Member","board","v"],
    ["qfc","Board Member","board","v"],
    ["qatarrail","Vice Chairman","board","v"]],
    note:"Also President of the Civil Service and Government Development Bureau."},
  {id:"abdulla_bin_ali", n:"Abdulla bin Ali Al Thiyab", t:2, p:52, s:"industry", roles:[
    ["qatarrail","Board Member","board","ns"]]},
  {id:"sheikh_mohammed_bin_b_b", n:"Sheikh Mohammed bin Hamad bin Faisal Al Thani", t:2, p:52, s:"industry", roles:[
    ["umm_alhoul_fz","CEO, Qatar Free Zones Authority (QFZA)","executive","v"],
    ["ras_bufontas_fz","CEO, Qatar Free Zones Authority (QFZA)","executive","v"],
    ["qatar_diamond_exchange","Chairman","board","v"],
    ["qfz","Chief Executive Officer","executive","ns"],
    ["qatarrail","Board Member","board","v"]]},
  {id:"jassim_al_buhashim", n:"Jassim Al-Buhashim Al-Sayed", t:2, p:52, s:"industry", roles:[
    ["qatarrail","Board Member","board","ns"]]},
  {id:"saad_abdul_karim", n:"Saad Abdul Karim Al Qahtani", t:2, p:52, s:"industry", roles:[
    ["qatarrail","Board Member","board","ns"]]},
  {id:"hamad_essa_abdulla", n:"Hamad Essa Abdulla", t:2, p:52, s:"industry", roles:[
    ["qatarrail","Board Member","board","ns"]]},
  {id:"ali_hussain_ibrahim", n:"Ali Hussain Ibrahim Al Fardan", t:2, p:62, s:"realestate", roles:[
    ["alfardan_jewellery","President of Alfardan Jewellery","executive","ns"],
    ["alfardan","Vice Chairman","board","ns"],
    ["lst_qati","Board Member","board","v"],
    ["udc","Vice Chairman","board","v"]]},
  {id:"abdulrahman_saad_zaid", n:"Abdulrahman Saad Zaid Al Shathri", t:2, p:52, s:"realestate", roles:[
    ["udc","Board Member","board","v"]]},
  {id:"nasser_abdulla_a", n:"Nasser Abdulla A M Al-Ghanim", t:2, p:52, s:"realestate", roles:[
    ["udc","Board Member","board","v"]]},
  {id:"abdulla_bin_hamad", n:"Abdulla bin Hamad Al Attiyah", t:2, p:52, s:"realestate", roles:[
    ["udc","Board Member","board","v"]]},
  {id:"ahmad_abdullah_al", n:"Ahmad Abdullah Al Hammadi", t:2, p:52, s:"realestate", roles:[
    ["udc","Board Member","board","v"]]},
  {id:"yasser_salah_al", n:"Yasser Salah Al-Jaidah", t:2, p:60, s:"realestate", roles:[
    ["udc","President & Chief Executive Officer","executive","v"]]},
  {id:"aysha_al_shriem", n:"Aysha Al-Shriem", t:2, p:58, s:"realestate", roles:[
    ["udc","Executive Director Corporate Affairs","executive","v"]]},
  {id:"abdullatif_al_yafei", n:"Abdullatif Al-Yafei", t:2, p:58, s:"realestate", roles:[
    ["udc","Executive Director Public Services","executive","v"]]},
  {id:"abdulla_al_hamadi", n:"Abdulla Al-Hamadi", t:2, p:58, s:"realestate", roles:[
    ["udc","Executive Director Subsidiaries","executive","v"]]},
  {id:"hussain_akbar_al", n:"Hussain Akbar Al-Baker", t:2, p:58, s:"realestate", roles:[
    ["lst_dbis","Vice Chairman and Managing Director","board","ns"],
    ["udc","Executive Director Commercial & Properties","executive","v"]]},
  {id:"anas_ibrahim", n:"Anas Ibrahim", t:2, p:58, s:"realestate", roles:[
    ["udc","Executive Director Investment & Development","executive","v"]]},
  {id:"jihad_herzalla", n:"Jihad Herzalla", t:2, p:58, s:"realestate", roles:[
    ["udc","Executive Director Projects","executive","v"]]},
  {id:"karim_farhat", n:"Karim Farhat", t:2, p:58, s:"realestate", roles:[
    ["udc","Executive Director Finance","executive","v"]]},
  {id:"karim_samaha", n:"Karim Samaha", t:2, p:58, s:"realestate", roles:[
    ["udc","Internal Audit Director","executive","v"]]},
  {id:"mohamad_fadil_hoballah", n:"Mohamad Fadil Hoballah", t:2, p:58, s:"realestate", roles:[
    ["udc","Acting General Legal Counsel","executive","v"]]},
  {id:"sheikh_abdulaziz_bin", n:"Sheikh Abdulaziz bin Faisal bin Mohammed Al Thani", t:2, p:58, s:"gov", roles:[
    ["moi_q","Minister of State for Interior Affairs","executive","v"]]},
  {id:"abdullah_bin_khalaf", n:"Abdullah bin Khalaf Hattab Al Kaabi", t:2, p:58, s:"gov", roles:[
    ["moi_q","Undersecretary of the Ministry of Interior","executive","v"]]},
  {id:"khalid_mohammed_laram", n:"Khalid Mohammed Laram", t:2, p:60, s:"materials", roles:[
    ["lst_qamc","Board Member","board","v"],
    ["qatalum","Chief Executive Officer","executive","ns"]]},
  {id:"abdulla_mohamed_al", n:"Abdulla Mohamed Al Khanji", t:2, p:60, s:"industry", roles:[
    ["mwani","Chief Executive Officer","executive","v"]]},
  {id:"jassim_mohammed_jaidah", n:"Jassim Mohammed Jaidah", t:2, p:62, s:"conglomerate", roles:[
    ["al_jaidah","Chairman","board","ns"]]},
  {id:"mohamed_jaidah", n:"Mohamed Jaidah", t:2, p:58, s:"conglomerate", roles:[
    ["al_jaidah","Group Executive Director","executive","ns"]]},
  {id:"ali_mohammed_jaidah", n:"Ali Mohammed Jaidah", t:2, p:52, s:"conglomerate", roles:[
    ["al_jaidah","Board Member","board","ns"]]},
  {id:"nawaf_jassim_jaidah", n:"Nawaf Jassim Jaidah", t:2, p:52, s:"conglomerate", roles:[
    ["al_jaidah","Board Member","board","ns"]]},
  {id:"khalid_bin_khalifa_b", n:"Khalid bin Khalifa Al-Thani", t:2, p:60, s:"energy", roles:[
    ["laffan_refinery","Vice Chairman and Chief Executive Officer","executive","ns"],
    ["lst_giss","Chairman","board","v"],
    ["qelng","Chief Executive Officer (until Dec 2025)","executive","v","former:until Dec 2025"]]},
  {id:"sheikh_faisal_bin", n:"Sheikh Faisal bin Thani bin Faisal Al Thani", t:2, p:58, s:"gov", roles:[
    ["lst_qati","Board Member","board","v"],
    ["qfz","Chairperson","board","v"],
    ["moci","Minister of Commerce and Industry","executive","v"]]},
  {id:"maryam_hamad_al", n:"Maryam Hamad Al-Mannai", t:2, p:58, s:"education", roles:[
    ["hbku","Vice President","executive","ns"]]},
  {id:"mohammed_k_al", n:"Mohammed K. Al-Rwaili", t:2, p:58, s:"education", roles:[
    ["hbku","Director of Academic Administration - Provost Office","executive","ns"]]},
  {id:"ahmad_helal_al", n:"Ahmad Helal Al-Mohannadi", t:2, p:62, s:"materials", roles:[
    ["qafco","Chairman","board","v"]]},
  {id:"ibrahim_bin_saleh", n:"Ibrahim bin Saleh Al Nuaimi", t:2, p:58, s:"education", roles:[
    ["qfba","Board Member","board","v"],
    ["moehe_q","Undersecretary of the Ministry of Education and Higher Education","executive","v"]]},
  {id:"tareq_zainal", n:"Tareq Zainal", t:2, p:58, s:"comm", roles:[
    ["bein","Chief Financial & Human Resources Officer","executive","v"]]},
  {id:"david_sugden", n:"David Sugden", t:2, p:58, s:"comm", roles:[
    ["bein","Chief Corporate Affairs & Communications Officer","executive","v"]]},
  {id:"israel_esteban", n:"Israel Esteban", t:2, p:58, s:"comm", roles:[
    ["bein","Chief Technology Officer","executive","v"]]},
  {id:"richard_verow", n:"Richard Verow", t:2, p:60, s:"comm", roles:[
    ["bein","Chief Sports Officer & Managing Director beIN UK","executive","v"]]},
  {id:"mohammad_al_subaie", n:"Mohammad Al-Subaie", t:2, p:60, s:"comm", roles:[
    ["psg","Board Member (Qatar Sports Investments)","board","ns"],
    ["bein","Chief Executive Officer beIN MENA","executive","v"]]},
  {id:"adel_mohammed_mustafawi", n:"Adel Mohammed Mustafawi", t:2, p:62, s:"comm", roles:[
    ["psg","Vice Chairman (Qatar Sports Investments)","board","ns"],
    ["qsi","Vice Chairman","board","v"]]},
  {id:"mohammed_al_emadi", n:"Mohammed Al-Emadi", t:2, p:60, s:"comm", roles:[
    ["psg","Chief Executive Officer (Qatar Sports Investments)","executive","v"],
    ["qsi","Chief Executive Officer","executive","v"]]},
  {id:"sophie_jordan", n:"Sophie Jordan", t:2, p:52, s:"comm", roles:[
    ["psg","Board Member (Qatar Sports Investments)","board","ns"],
    ["qsi","Board Member","board","v"]]},
  {id:"mohammad_abdulaziz_al", n:"Mohammad Abdulaziz Al-Subaie", t:2, p:52, s:"comm", roles:[
    ["qsi","Board Member","board","v"]]},
  {id:"mohammed_bin_khalifa", n:"Mohammed bin Khalifa Al Suwaidi", t:2, p:60, s:"health", roles:[
    ["hmc","Managing Director","executive","v"]]},
  {id:"yousuf_khalid_al", n:"Yousuf Khalid Al Maslamani", t:2, p:58, s:"health", roles:[
    ["hmc","Deputy Chief Medical Officer for Clinical Affairs","executive","v"]]},
  {id:"muna_abdulrahman_al", n:"Muna Abdulrahman Al Maslamani", t:2, p:60, s:"health", roles:[
    ["hmc","Medical Director of Hamad General Hospital and Chief Executive Officer of Communicable Disease Center","executive","v"]]},
  {id:"khalid_mohammed_al_b", n:"Khalid Mohammed Al Jalham", t:2, p:60, s:"health", roles:[
    ["hmc","Chief Executive Officer and Medical Director of Ambulatory Care Center","executive","v"]]},
  {id:"nasser_saeed_al", n:"Nasser Saeed Al-Jaffali Al Nuaimi", t:2, p:58, s:"health", roles:[
    ["hmc","Chief of Center for Patient Experience","executive","v"]]},
  {id:"aftab_mohammad_umar", n:"Aftab Mohammad Umar", t:2, p:62, s:"health", roles:[
    ["hmc","Chairman of Emergency Medicine","executive","v"]]},
  {id:"nabila_al_meer", n:"Nabila Al Meer", t:2, p:58, s:"health", roles:[
    ["hmc","Deputy Chief for Continuing Care Group & Ministry of Public Health Nursing Affairs","executive","v"]]},
  {id:"abdulla_al_ansari", n:"Abdulla Al Ansari", t:2, p:58, s:"health", roles:[
    ["lst_tqes","Chief Executive Officer (co-founder)","executive","ns"],
    ["hmc","Acting Chief Medical Officer","executive","v"]]},
  {id:"abdul_badi_abou", n:"Abdul Badi Abou Samra", t:2, p:62, s:"health", roles:[
    ["hmc","Deputy Chief Medical Officer and Chairman of Medicine","executive","v"]]},
  {id:"hamad_al_khalifa", n:"Hamad Al Khalifa", t:2, p:58, s:"health", roles:[
    ["hmc","Chief of Health Facilities Development and Acting Chief of Business Services","executive","v"]]},
  {id:"jameela_alajmi", n:"Jameela Alajmi", t:2, p:58, s:"health", roles:[
    ["hmc","Chief Quality Officer","executive","v"]]},
  {id:"iain_francis_tulley", n:"Iain Francis Tulley", t:2, p:60, s:"health", roles:[
    ["hmc","Chief Executive Mental Health Service","executive","v"]]},
  {id:"brendon_morris", n:"Brendon Morris", t:2, p:58, s:"health", roles:[
    ["hmc","Deputy Chief for Major Incident Preparedness and Resilience & Ambulance Service","executive","v"]]},
  {id:"jassim_bin_faisal", n:"Jassim bin Faisal Al Thani", t:2, p:52, s:"conglomerate", roles:[
    ["alfaisal","Board Member","board","ns"]]},
  {id:"turki_bin_faisal", n:"Turki bin Faisal Al Thani", t:2, p:52, s:"conglomerate", roles:[
    ["al_jazi_real","Managing Director","executive","ns"],
    ["alfaisal","Board Member","board","ns"]]},
  {id:"al_anood_bint", n:"Al Anood bint Faisal Al Thani", t:2, p:52, s:"conglomerate", roles:[
    ["alfaisal","Board Member","board","ns"]]},
  {id:"haya_bint_faisal", n:"Haya bint Faisal Al Thani", t:2, p:52, s:"conglomerate", roles:[
    ["alfaisal","Board Member","board","ns"]]},
  {id:"mohammad_ramahi", n:"Mohammad Ramahi", t:2, p:52, s:"conglomerate", roles:[
    ["alfaisal","Board Member and Group Chief Financial Officer","board","ns"]]},
  {id:"tarek_mahmoud_el", n:"Tarek Mahmoud El Sayed", t:2, p:52, s:"conglomerate", roles:[
    ["artic","CEO and Managing Director","executive","ns"],
    ["alfaisal","Director and Chief Operating Officer","board","ns"]]},
  {id:"saleh_bin_mohammed", n:"Saleh bin Mohammed Al Nabit", t:2, p:52, s:"finance", roles:[
    ["psa_qatar","President (–May 2024; PSA dissolved, succeeded by National Planning Council)","executive","v","former:until May 2024"],
    ["qcb","Board Member","board","v"]]},
  {id:"tamy_bin_ahmed", n:"Tamy bin Ahmed bin Ali Al Binali", t:2, p:52, s:"finance", roles:[
    ["qcb","Board Member","board","v"]]},
  {id:"khalid_nasser_al", n:"Khalid Nasser Al Khater", t:2, p:52, s:"finance", roles:[
    ["qfma","Board Member","board","v"],
    ["qu","Vice President for Administration and Financial Affairs","executive","v"],
    ["qcb","Board Member","board","v"]]},
  {id:"saad_bin_ebrahim", n:"Saad bin Ebrahim Al-Muhannadi", t:2, p:52, s:"education", roles:[
    ["qf","Lifetime Member","board","v"]]},
  {id:"sheikh_jassim_bin_b", n:"Sheikh Jassim bin Abdulaziz Al Thani", t:2, p:52, s:"education", roles:[
    ["qf","Member","board","v"]]},
  {id:"denise_amyot", n:"Denise Amyot", t:2, p:52, s:"education", roles:[
    ["qf","Member","board","v"]]},
  {id:"francesco_la_camera", n:"Francesco La Camera", t:2, p:52, s:"education", roles:[
    ["qf","Member","board","v"]]},
  {id:"ha_joon_chang", n:"Ha-Joon Chang", t:2, p:52, s:"education", roles:[
    ["qf","Member","board","v"]]},
  {id:"amaney_a_jamal", n:"Amaney A. Jamal", t:2, p:52, s:"education", roles:[
    ["qf","Member","board","v"]]},
  {id:"ahmad_helal_al_b", n:"Ahmad Helal Al-Muhannadi", t:2, p:74, s:"energy", roles:[
    ["qelng","President and Chief Executive Officer","executive","v"]],
    note:"Took over QatarEnergy LNG from 1 January 2026, succeeding Sheikh Khalid bin Khalifa Al Thani; overseeing the North Field expansion to 142 mtpa."},
  {id:"ahmed_bin_abdullah", n:"Ahmed bin Abdullah Al Jamal", t:2, p:52, s:"finance", roles:[
    ["gac_qatar","Chairman of the General Authority of Customs","executive","v"],
    ["qfz","Board Member","board","v"],
    ["qfc","Board Member","board","v"]]},
  {id:"mohammed_hassan_al", n:"Mohammed Hassan Al Maliki", t:2, p:52, s:"finance", roles:[
    ["qfc","Board Member","board","v"]]},
  {id:"ahmad_abdulla_al", n:"Ahmad Abdulla Al Muslemani", t:2, p:52, s:"finance", roles:[
    ["cra_qatar","President","executive","v"],
    ["qfc","Board Member","board","v"]]},
  {id:"robert_wigley", n:"Robert Wigley", t:2, p:52, s:"finance", roles:[
    ["qfc","Board Member","board","v"]]},
  {id:"nasser_al_taweel", n:"Nasser Al-Taweel", t:2, p:60, s:"finance", roles:[
    ["qfc","Deputy Chief Executive Officer and Chief Legal Officer","executive","v"]]},
  {id:"hamed_al_saadi", n:"Hamed Al-Saadi", t:2, p:58, s:"finance", roles:[
    ["qfc","Chief Financial and Tax Officer","executive","v"]]},
  {id:"abdulla_mohamed_al_b", n:"Abdulla Mohamed Al-Hajri", t:2, p:58, s:"finance", roles:[
    ["qfc","Chief Operating Officer","executive","v"]]},
  {id:"maryam_bint_ali", n:"Maryam bint Ali bin Nasser Al Misnad", t:2, p:52, s:"gov", roles:[
    ["qm","Board Member","board","v"]]},
  {id:"mishal_bin_mohammed", n:"Mishal bin Mohammed bin Abdullah Al Mahmoud", t:2, p:52, s:"gov", roles:[
    ["qm","Board Member","board","v"]]},
  {id:"mohammed_bin_hassan", n:"Mohammed bin Hassan Al Malki", t:2, p:52, s:"gov", roles:[
    ["moci","Undersecretary","executive","v"],
    ["qfz","Board Member","board","v"],
    ["qm","Board Member","board","v"]]},
  {id:"mohammed_bin_abdulaziz", n:"Mohammed bin Abdulaziz bin Mohammed Al Meer", t:2, p:52, s:"gov", roles:[
    ["ashghal","President of the Public Works Authority (Ashghal)","executive","v"],
    ["qm","Board Member","board","v"]]},
  {id:"reem_mohammed_al", n:"Reem Mohammed Al Mansoori", t:2, p:52, s:"gov", roles:[
    ["mocit","Assistant Undersecretary for Digital Industry Affairs","executive","v"],
    ["qm","Board Member","board","v"]]},
  {id:"abdullah_ahmed_al", n:"Abdullah Ahmed Al Najjar", t:2, p:52, s:"gov", roles:[
    ["qm","Board Member","board","v"]]},
  {id:"ahmad_al_namla", n:"Ahmad Al-Namla", t:2, p:60, s:"gov", roles:[
    ["qm","Chief Executive Officer","executive","v"]]},
  {id:"aisha_al_khater", n:"Aisha Al Khater", t:2, p:58, s:"gov", roles:[
    ["qm","Deputy CEO, Museum Affairs","executive","v"]]},
  {id:"mona_ahmad_hussain", n:"Mona Ahmad Hussain", t:2, p:58, s:"gov", roles:[
    ["qm","Deputy CEO, Operations Affairs and Director of Legal Affairs","executive","v"]]},
  {id:"khalid_mohammed_jolo", n:"Khalid Mohammed Jolo", t:2, p:60, s:"utilities", roles:[
    ["nebras","Chief Executive Officer","executive","v"]]},
  {id:"faisal_al_siddiqi", n:"Faisal Al Siddiqi", t:2, p:58, s:"utilities", roles:[
    ["nebras","Chief Business Development Officer","executive","v"]]},
  {id:"jamal_ali_al", n:"Jamal Ali Al-Khalaf", t:2, p:52, s:"utilities", roles:[
    ["nebras","Board Member","board","v"]]},
  {id:"saud_omar_almana", n:"Saud Omar Almana", t:2, p:62, s:"conglomerate", roles:[
    ["lst_zhcd","Board Member","board","v"],
    ["almana","Vice Chairman","board","ns"]]},
  {id:"mashael_ali_al", n:"Mashael Ali Al Hammadi", t:2, p:58, s:"gov", roles:[
    ["mocit","Assistant Undersecretary for Digital Government Affairs","executive","v"]]},
  {id:"ibrahim_bin_ali", n:"Ibrahim bin Ali bin Issa Al Hassan Al Mohannadi", t:2, p:58, s:"gov", roles:[
    ["cabinet","Minister of Justice and Minister of State for Cabinet Affairs","executive","v"],
    ["moj_qatar","Minister of Justice and Minister of State for Cabinet Affairs","executive","v"]]},
  {id:"saeed_bin_abdullah", n:"Saeed bin Abdullah Al Suwaidi", t:2, p:58, s:"gov", roles:[
    ["moj_qatar","Undersecretary of the Ministry of Justice","executive","v"]]},
  {id:"jassim_rashid_al", n:"Jassim Rashid Al Buenain", t:2, p:58, s:"gov", roles:[
    ["qoc","Secretary-General","executive","v"]]},
  {id:"mohammed_abdullah_al", n:"Mohammed Abdullah Al-Maadeed", t:2, p:58, s:"gov", roles:[
    ["mot_q","Undersecretary","executive","v"]]},
  {id:"abdulaziz_abdullah_al", n:"Abdulaziz Abdullah Al-Sulaiti", t:2, p:58, s:"gov", roles:[
    ["mot_q","Assistant Undersecretary for Maritime Transport Affairs","executive","v"]]},
  {id:"abdullah_saif_ahmed", n:"Abdullah Saif Ahmed Al Saif Al-Sulaiti", t:2, p:58, s:"gov", roles:[
    ["mot_q","Assistant Undersecretary for Land Transport Affairs","executive","v"]]},
  {id:"hend_zainal", n:"Hend Zainal", t:2, p:58, s:"education", roles:[
    ["qf","President of Higher Education","executive","ns"]]},
  {id:"sameh_kokash", n:"Sameh Kokash", t:2, p:58, s:"energy", roles:[
    ["totalenergies","Vice President Refining & Chemicals Qatar and Business Development & AOBO Gas in Qatar","executive","ns"]]},
  {id:"bader_abdullah_al", n:"Bader Abdullah Al-Darwish", t:2, p:62, s:"conglomerate", roles:[
    ["al_darwish","Chairman & Managing Director","board","v"],
    ["darwish","Chairman and Managing Director","board","v"]]},
  {id:"saoud_al_darwish", n:"Saoud Al-Darwish", t:2, p:62, s:"conglomerate", roles:[
    ["al_darwish","Vice Chairman","board","v"],
    ["darwish","Vice Chairman","board","v"]]},
  {id:"ashraf_abuissa", n:"Ashraf Abuissa", t:2, p:62, s:"consumer_disc", roles:[
    ["abuissa","Chairman and CEO","board","v"]]},
  {id:"nabil_abuissa", n:"Nabil Abuissa", t:2, p:62, s:"consumer_disc", roles:[
    ["abuissa","Vice Chairman","board","v"]]},
  {id:"ihab_hegazy", n:"Ihab Hegazy", t:2, p:60, s:"consumer_disc", roles:[
    ["abuissa","Managing Director","executive","v"]]},
  {id:"fawaz_idrissi", n:"Fawaz Idrissi", t:2, p:58, s:"consumer_disc", roles:[
    ["abu_issa","Board Member & Senior Vice President","board","v"],
    ["abuissa","Senior Vice President","executive","v"]]},
  {id:"baber_malik", n:"Baber Malik", t:2, p:58, s:"consumer_disc", roles:[
    ["abuissa","Group Chief Human Resources Officer","executive","v"]]},
  {id:"raj_salim", n:"Raj Salim", t:2, p:58, s:"consumer_disc", roles:[
    ["abuissa","Vice President Business Development","executive","v"]]},
  {id:"ibrahim_al_muftah", n:"Ibrahim Al-Muftah", t:2, p:60, s:"conglomerate", roles:[
    ["al_muftah","Managing Director","executive","v"]]},
  {id:"sheikh_jassim_bin_b_b", n:"Sheikh Jassim bin Mohamed Al Thani", t:2, p:62, s:"conglomerate", roles:[
    ["lst_abqk","Vice Chairman","board","v"],
    ["mbhh","Chairman","board","v"]]},
  {id:"tariq_al_shamlan", n:"Tariq Al Shamlan", t:2, p:62, s:"consumer_disc", roles:[
    ["al_shamlan_hldg","Chairman","board","v"]]},
  {id:"marzooq_al_shamlan", n:"Marzooq Al Shamlan", t:2, p:60, s:"consumer_disc", roles:[
    ["al_shamlan_hldg","CEO","executive","v"]]},
  {id:"abdulaziz_ali_al", n:"Abdulaziz Ali Al-Mawlawi", t:2, p:60, s:"gov", roles:[
    ["qta","Chief Executive Officer of Visit Qatar","executive","v"]]},
  {id:"hamad_ghanim_sultan", n:"Hamad Ghanim Sultan Al-Hodeifi Al-Kuwari", t:2, p:52, s:"conglomerate", roles:[
    ["lst_igrd","Board Member","board","v"]]},
  {id:"eyad_ihsan_abdulrahim", n:"Eyad Ihsan Abdulrahim", t:2, p:52, s:"conglomerate", roles:[
    ["assets","Board Member","board","v"],
    ["lst_igrd","Board Member (representing Urbacon Trading & Contracting LLC)","board","v"]]},
  {id:"khaled_al_non", n:"Khaled Al-Non", t:2, p:52, s:"conglomerate", roles:[
    ["assets","Group Chief Executive Officer","executive","v"],
    ["assets","Board Member","board","v"],
    ["lst_igrd","Board Member","board","v"]]},
  {id:"mohamad_mohamad_sadiq", n:"Mohamad Mohamad Sadiq Al-Dawamneh", t:2, p:52, s:"conglomerate", roles:[
    ["lst_igrd","Board Member (representing H Collective Holding LLC)","board","v"]]},
  {id:"basel_shaddad", n:"Basel Shaddad", t:2, p:60, s:"conglomerate", roles:[
    ["lst_igrd","Group Chief Executive Officer","executive","v"]]},
  {id:"walid_shalan", n:"Walid Shalan", t:2, p:58, s:"conglomerate", roles:[
    ["lst_igrd","Group Chief Financial Officer","executive","ns","former"]]},
  {id:"riyad_al_sowaity", n:"Riyad Al Sowaity", t:2, p:58, s:"conglomerate", roles:[
    ["lst_igrd","Group Chief Human Resources Officer","executive","v"]]},
  {id:"faisal_bin_abdulaziz", n:"Faisal Bin Abdulaziz Bin Jassem Al Thani", t:2, p:62, s:"finance", roles:[
    ["lst_abqk","Chairman","board","v"]]},
  {id:"nasser_abdullatif_al", n:"Nasser Abdullatif Al-Abdulla", t:2, p:52, s:"finance", roles:[
    ["lst_abqk","Director","board","v"]]},
  {id:"victor_nazeem_agha", n:"Victor Nazeem Agha", t:2, p:52, s:"finance", roles:[
    ["lst_abqk","Director","board","v"]]},
  {id:"hassan_ahmed_al", n:"Hassan Ahmed Al-Efrangi", t:2, p:60, s:"finance", roles:[
    ["lst_abqk","Chief Executive Officer","executive","v"]]},
  {id:"lolwa_khalil_salat", n:"Lolwa Khalil Salat", t:2, p:52, s:"materials", roles:[
    ["lst_qamc","Board Member","board","v"]]},
  {id:"sheikh_nasser_bin_b_b", n:"Sheikh Nasser bin Mohammad bin Jabor Al-Thani", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_zhcd","Chairman","board","v"]]},
  {id:"sheikh_talal_bin", n:"Sheikh Talal bin Mohammad bin Jabor Al-Thani", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_zhcd","Vice Chairman","board","v"]]},
  {id:"sheikh_nawaf_bin", n:"Sheikh Nawaf bin Mohammad bin Jabor Al-Thani", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_zhcd","Managing Director","board","v"]]},
  {id:"sheikh_mansour_bin", n:"Sheikh Mansour bin Mohammad bin Jabor Al-Thani", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_zhcd","Board Member","board","v"]]},
  {id:"sheikh_thamer_bin", n:"Sheikh Thamer bin Mohammad bin Jabor Al-Thani", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_zhcd","Board Member","board","v"]]},
  {id:"sheikh_jabor_bin_b_b", n:"Sheikh Jabor bin Mohammad bin Hassan Al-Thani", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_zhcd","Board Member","board","v"]]},
  {id:"ali_eskander_al", n:"Ali Eskander Al-Ansari", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_zhcd","Board Member","board","v"]]},
  {id:"abdulla_ali_al_b_b", n:"Abdulla Ali Al-Ansari", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_zhcd","Board Member","board","v"]]},
  {id:"kaltham_sultan_al", n:"Kaltham Sultan Al-Hajri", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_zhcd","Board Member (representing Ministry of Finance)","board","v"]]},
  {id:"tarique_mohammad", n:"Tarique Mohammad", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_zhcd","Chief Executive Officer","executive","v"]]},
  {id:"mohammed_youssef_al", n:"Mohammed Youssef Al-Mulla", t:2, p:52, s:"energy", roles:[
    ["lst_giss","Board Member","board","v"]]},
  {id:"sheikh_jassim_abdulla", n:"Sheikh Jassim Abdulla Al-Thani", t:2, p:52, s:"energy", roles:[
    ["lst_giss","Board Member","board","v"]]},
  {id:"ali_jaber_hamad", n:"Ali Jaber Hamad Al-Marri", t:2, p:52, s:"energy", roles:[
    ["lst_giss","Board Member","board","v"]]},
  {id:"essa_matar_al", n:"Essa Matar Al-Kuwari", t:2, p:52, s:"energy", roles:[
    ["lst_giss","Board Member","board","v"]]},
  {id:"hamda_bint_hassan", n:"Hamda bint Hassan Al-Sulaiti", t:2, p:52, s:"gov", roles:[
    ["shura","Deputy Speaker of the Shura Council","board","v"]]},
  {id:"nayef_bin_mohammed", n:"Nayef bin Mohammed Al Mahmoud", t:2, p:58, s:"gov", roles:[
    ["shura","Secretary-General of the Shura Council","executive","v"]]},
  {id:"h_e_eng", n:"H.E./Eng. Abdulla Abdulaziz Abdullah Turki Al-Subaie", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_mers","Chairman","board","v"]]},
  {id:"mohammed_ibrahim_al_b", n:"Mohammed Ibrahim Al Sulaiti", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_mers","Board Member (Chairman, Investment Committee)","board","v"]]},
  {id:"ahmed_abdulla_m", n:"Ahmed Abdulla M. A. Al-Khulaifi", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_mers","Board Member","board","v"]]},
  {id:"jassim_bin_mohammed", n:"Jassim bin Mohammed Al Mannai", t:2, p:58, s:"gov", roles:[
    ["mod_q","Chief of Staff of the Qatar Armed Forces","executive","v"]]},
  {id:"meera_al_attiyah", n:"Meera Al Attiyah", t:2, p:58, s:"gov", roles:[
    ["moci","Assistant Undersecretary","executive","v"]]},
  {id:"majed_abdul_rahman", n:"Majed Abdul Rahman Abdullah Al-Mahmoud", t:2, p:58, s:"gov", roles:[
    ["moci","Assistant Undersecretary for Business","executive","v"]]},
  {id:"saleh_bin_majid", n:"Saleh bin Majid Al-Khulaifi", t:2, p:58, s:"gov", roles:[
    ["moci","Assistant Undersecretary for Industry Affairs and Business Development","executive","ns"]]},
  {id:"ayedh_al_qahtani", n:"Ayedh Al-Qahtani", t:2, p:58, s:"gov", roles:[
    ["moci","Acting Assistant Undersecretary for Commerce Affairs","executive","ns"]]},
  {id:"ghanim_ali_al", n:"Ghanim Ali Al Manna", t:2, p:58, s:"gov", roles:[
    ["moph","Assistant Undersecretary for Healthcare Regulation Affairs","executive","v"]]},
  {id:"omar_abdulaziz_al", n:"Omar Abdulaziz Al-Naama", t:2, p:58, s:"education", roles:[
    ["moehe_q","Assistant Undersecretary for Special Education Affairs","executive","v"]]},
  {id:"khalid_abdullah_al", n:"Khalid Abdullah Al-Harqan", t:2, p:58, s:"education", roles:[
    ["moehe_q","Assistant Undersecretary for Evaluation Affairs","executive","v"]]},
  {id:"maha_zayed_al", n:"Maha Zayed Al-Ruwaili", t:2, p:58, s:"education", roles:[
    ["moehe_q","Assistant Undersecretary for Educational Affairs","executive","v"]]},
  {id:"harib_mohamed_al", n:"Harib Mohamed Al-Jabri", t:2, p:58, s:"education", roles:[
    ["moehe_q","Acting Assistant Undersecretary for Higher Education Affairs","executive","v"]]},
  {id:"mohammed_ali_kreib", n:"Mohammed Ali Kreib", t:2, p:58, s:"education", roles:[
    ["moehe_q","Assistant Undersecretary for Shared Services Affairs","executive","v"]]},
  {id:"abdullah_khalifa_mohammed", n:"Abdullah Khalifa Mohammed Al Rabban", t:2, p:52, s:"utilities", roles:[
    ["qewc","Board Member","board","v"]]},
  {id:"fahad_abdullah_al", n:"Fahad Abdullah Al Mana", t:2, p:52, s:"utilities", roles:[
    ["qewc","Board Member","board","v"]]},
  {id:"adel_ali_bin_b", n:"Adel Ali bin Ali Al Meslmani", t:2, p:52, s:"utilities", roles:[
    ["qewc","Board Member","board","v"]]},
  {id:"nasser_bin_khalil", n:"Nasser bin Khalil Aljaidah", t:2, p:52, s:"utilities", roles:[
    ["al_attiyah_fdn","Board Member","board","v"],
    ["qewc","Board Member","board","v"]]},
  {id:"thani_bin_abdulrahman", n:"Thani bin Abdulrahman Al-Kuwari", t:2, p:52, s:"gov", roles:[
    ["qoc","Second Vice President","board","v"]]},
  {id:"sheikha_asma_bint", n:"Sheikha Asma bint Thani Al Thani", t:2, p:58, s:"gov", roles:[
    ["qoc","Director of Marketing and International Cooperation Sector","executive","v"]]},
  {id:"sheikh_khalifa_bin_b_b", n:"Sheikh Khalifa bin Khalid Al Thani", t:2, p:58, s:"gov", roles:[
    ["qoc","Director of Sports Sector","executive","v"]]},
  {id:"sheikh_ahmad_bin", n:"Sheikh Ahmad bin Nooh Al-Thani", t:2, p:58, s:"gov", roles:[
    ["qoc","Director of Legal Affairs Department","executive","v"]]},
  {id:"hamad_lahdan_al", n:"Hamad Lahdan Al-Muhannadi", t:2, p:58, s:"gov", roles:[
    ["qoc","Director of Support Services Sector","executive","v"]]},
  {id:"mariam_ali_abdul", n:"Mariam Ali Abdul Malik", t:2, p:60, s:"health", roles:[
    ["phcc_qatar","Managing Director","executive","ns"]]},
  {id:"ghanem_bin_shaheen", n:"Ghanem bin Shaheen bin Ghanem Al Ghanim", t:2, p:52, s:"gov", roles:[
    ["cabinet","Minister of Endowments (Awqaf) and Islamic Affairs","executive","v"],
    ["qatar_awqaf_ministry","Minister of Endowments (Awqaf) and Islamic Affairs","board","v"]]},
  {id:"ahmed_al_naser", n:"Ahmed Al Naser", t:2, p:58, s:"utilities", roles:[
    ["kahramaa","Director, Technical Affairs Sector","executive","ns"]]},
  {id:"ibrahim_abdulla_al_b", n:"Ibrahim Abdulla Al-Ansari", t:2, p:52, s:"education", roles:[
    ["qu","Secretary-General, Board of Regents","board","v"]]},
  {id:"ibrahim_mohamed_alkaabi", n:"Ibrahim Mohamed Alkaabi", t:2, p:58, s:"education", roles:[
    ["qu","Vice President for Academic Affairs","executive","v"]]},
  {id:"mariam_al_ali", n:"Mariam Al-Ali Al-Maadeed", t:2, p:58, s:"education", roles:[
    ["qu","Vice President for Research and Graduate Studies","executive","v"]]},
  {id:"asmaa_ali_al", n:"Asmaa Ali Al-Thani", t:2, p:58, s:"education", roles:[
    ["qu","Vice President for Medical and Health Sciences","executive","v"]]},
  {id:"eiman_mohd_mustafawi", n:"Eiman Mohd. Mustafawi", t:2, p:58, s:"education", roles:[
    ["qatar_leadership_centre","Board Member","board","v"],
    ["qu","Vice President for Student Affairs","executive","v"]]},
  {id:"khalid_mohamed_al_b", n:"Khalid Mohamed Al-Khanji", t:2, p:58, s:"education", roles:[
    ["qu","Chief Strategy and Development Officer","executive","v"]]},
  {id:"nasser_mehsin_al", n:"Nasser Mehsin Al-Adba", t:2, p:58, s:"education", roles:[
    ["qu","General Counsel","executive","v"]]},
  {id:"mohamed_bin_youssef", n:"Mohamed bin Youssef Al Mana", t:2, p:52, s:"gov", roles:[
    ["qoc","First Vice President","board","v"]]},
  {id:"victoriano_melero", n:"Victoriano Melero", t:2, p:60, s:"comm", roles:[
    ["psg","Chief Executive Officer (Paris Saint-Germain)","executive","v"]]},
  {id:"anne_descamps", n:"Anne Descamps", t:2, p:58, s:"comm", roles:[
    ["psg","Executive Team Member, Top Management Committee (Paris Saint-Germain)","executive","v"]]},
  {id:"mariam_ali_sultan", n:"Mariam Ali Sultan Al Maadeed", t:2, p:52, s:"education", roles:[
    ["tamim_bin_hamad","Board Member (Trustee)","board","v"]]},
  {id:"dena_bint_ahmed", n:"Dena bint Ahmed bin Saif Al Thani", t:2, p:52, s:"education", roles:[
    ["qatar_social_work","Board Member","board","v"],
    ["tamim_bin_hamad","Board Member (Trustee)","board","v"]]},
  {id:"abdulaziz_ismail_al", n:"Abdulaziz Ismail Al Ansari", t:2, p:52, s:"finance", roles:[
    ["qdb","Board Member","board","v"]]},
  {id:"ashraf_abdul_rahim", n:"Ashraf Abdul Rahim Abu Issa", t:2, p:52, s:"finance", roles:[
    ["qatar_crafts_council","Board Member","board","v"],
    ["abu_issa","Chairman and CEO","board","v"],
    ["qdb","Board Member","board","v"]]},
  {id:"mohammed_abdulaziz_al", n:"Mohammed Abdulaziz Al Dulaimi", t:2, p:52, s:"finance", roles:[
    ["qdb","Board Member","board","v"]]},
  {id:"abdulrahman_hesham_al", n:"Abdulrahman Hesham Al Sowaidi", t:2, p:60, s:"finance", roles:[
    ["qfba","Board Member","board","v"],
    ["qdb","Chief Executive Officer","executive","v"],
    ["manateq","Board Member","board","ns"]]},
  {id:"khalid_abdulla_al_b", n:"Khalid Abdulla Al-Mana", t:2, p:58, s:"finance", roles:[
    ["qdb","Executive Director, Qatar Export Development, Finance & Promotion Agency (Tasdeer)","executive","v"]]},
  {id:"jumsheed_hussain", n:"Jumsheed Hussain", t:2, p:58, s:"finance", roles:[
    ["qdb","Executive Director, Credit and Risk Management","executive","v"]]},
  {id:"farha_ahmed_al", n:"Farha Ahmed Al-Kuwari", t:2, p:58, s:"finance", roles:[
    ["qdb","Executive Director, Strategy and Business Development","executive","v"]]},
  {id:"ibrahim_hassan", n:"Ibrahim Hassan", t:2, p:58, s:"finance", roles:[
    ["qdb","Executive Director, Finance","executive","v"]]},
  {id:"essa_ali_al", n:"Essa Ali Al-Kuwari", t:2, p:58, s:"finance", roles:[
    ["qdb","Executive Director, Operations and Support","executive","v"]]},
  {id:"hamad_salem_mejegheer", n:"Hamad Salem Mejegheer", t:2, p:58, s:"finance", roles:[
    ["qdb","Executive Director, Advisory & Incubation","executive","v"]]},
  {id:"ali_mohammed_al", n:"Ali Mohammed Al Mohannadi", t:2, p:58, s:"finance", roles:[
    ["qdb","Acting Executive Director, Business Finance","executive","v"]]},
  {id:"hari_sivan", n:"Hari Sivan", t:2, p:58, s:"finance", roles:[
    ["qdb","Executive Director, Digital & Innovation","executive","v"]]},
  {id:"sheikh_khalifa_bin_b_b_b", n:"Sheikh Khalifa bin Jassim Al Thani", t:2, p:62, s:"gov", roles:[
    ["competition_cmte","Chairman","board","ns"],
    ["qatar_chamber","Chairman","board","v"]]},
  {id:"mohamed_bin_ahmed", n:"Mohamed bin Ahmed bin Twar Al Kuwari", t:2, p:62, s:"gov", roles:[
    ["qatar_chamber","First Vice-Chairman","board","v"]]},
  {id:"rashid_hamad_hazaa", n:"Rashid Hamad Hazaa Al Athba", t:2, p:62, s:"gov", roles:[
    ["qatar_chamber","Second Vice-Chairman","board","v"]]},
  {id:"ali_bu_sherbak", n:"Ali Bu Sherbak Al Mansori", t:2, p:46, s:"gov", roles:[
    ["qatar_chamber","Acting General Manager","executive","ns"]]},
  {id:"ibtihaj_al_ahmadani", n:"Ibtihaj Al Ahmadani", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Services Sector)","board","v"]]},
  {id:"sheikh_hamad_bin_b_b", n:"Sheikh Hamad bin Ahmad bin Abdullah bin Ahmed Al Thani", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Tourism Sector)","board","v"]]},
  {id:"mohamed_mahdi_ajian", n:"Mohamed Mahdi Ajian Al Ahbabi", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Trade Sector)","board","v"]]},
  {id:"khalid_klefeekh_al", n:"Khalid Klefeekh Al Hajri", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Trade Sector)","board","v"]]},
  {id:"mohamed_jawhar_saeed", n:"Mohamed Jawhar Saeed Al Mohamed", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Trade Sector)","board","v"]]},
  {id:"abdulrahman_abduljalil_al", n:"Abdulrahman Abduljalil Al Abdulghani", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Trade Sector)","board","v"]]},
  {id:"abdullah_mohamed_abdul", n:"Abdullah Mohamed Abdul Rahim Al Emadi", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Industry Sector)","board","v"]]},
  {id:"fahd_mohamed_fahd", n:"Fahd Mohamed Fahd Buzwair", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Industry Sector)","board","v"]]},
  {id:"mohamed_ahmed_mohamed", n:"Mohamed Ahmed Mohamed Ali Al Obaidli", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Contracting Sector)","board","v"]]},
  {id:"nasser_sulaiman_haidar", n:"Nasser Sulaiman Haidar Al Haidar", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Contracting Sector)","board","v"]]},
  {id:"shaheen_mohamed_lahdan", n:"Shaheen Mohamed Lahdan Al Mohannadi", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Contracting Sector)","board","v"]]},
  {id:"ali_abdullatif_al", n:"Ali Abdullatif Al Misnad", t:2, p:52, s:"gov", roles:[
    ["qatar_chamber","Board Member (Contracting Sector)","board","v"]]},
  {id:"khalid_bin_ahmad", n:"Khalid bin Ahmad Al Obaidli", t:2, p:62, s:"gov", roles:[
    ["manateq","Chairman & Chief Executive Officer","executive","ns"]]},
  {id:"yousuf_abdulaziz_al", n:"Yousuf Abdulaziz Al-Khulaifi", t:2, p:52, s:"gov", roles:[
    ["manateq","Board Member","board","ns"]]},
  {id:"mansoor_abdulla_almahmoud", n:"Mansoor Abdulla Almahmoud", t:2, p:52, s:"gov", roles:[
    ["manateq","Board Member","board","ns"]]},
  {id:"nabeel_ali_bin", n:"Nabeel Ali Bin Ali Al Meslemani", t:2, p:62, s:"consumer_disc", roles:[
    ["ali_bin_ali","Vice Chairman","board","ns"]]},
  {id:"amit_arindo", n:"Amit Arindo", t:2, p:60, s:"consumer_disc", roles:[
    ["ali_bin_ali","Chief Executive Officer","executive","ns"]]},
  {id:"wadih_kazan", n:"Wadih Kazan", t:2, p:58, s:"consumer_disc", roles:[
    ["ali_bin_ali","Chief Operating Officer","executive","ns"]]},
  {id:"marc_karam", n:"Marc Karam", t:2, p:58, s:"consumer_disc", roles:[
    ["ali_bin_ali","Chief Operating Officer","executive","ns"]]},
  {id:"mohamad_alebrik", n:"Mohamad AlEbrik", t:2, p:58, s:"consumer_disc", roles:[
    ["ali_bin_ali","Chief Operating Officer, ICT","executive","ns"]]},
  {id:"hisham_saleh_al", n:"Hisham Saleh Al Mana", t:2, p:58, s:"conglomerate", roles:[
    ["almana","Executive Director","executive","ns"]]},
  {id:"kamal_saleh_al", n:"Kamal Saleh Al Mana", t:2, p:58, s:"conglomerate", roles:[
    ["almana","Executive Director","executive","ns"]]},
  {id:"wissam_saleh_al", n:"Wissam Saleh Al Mana", t:2, p:60, s:"conglomerate", roles:[
    ["almana","Managing Director & Board Member","board","ns"]]},
  {id:"stian_tangen", n:"Stian Tangen", t:2, p:58, s:"materials", roles:[
    ["qatalum","Chief Operations Officer","executive","ns"]]},
  {id:"ahmad_al_khudairi", n:"Ahmad Al-Khudairi", t:2, p:58, s:"materials", roles:[
    ["qatalum","Chief Financial Officer","executive","ns"]]},
  {id:"yousuf_al_ejji", n:"Yousuf Al-Ejji", t:2, p:58, s:"materials", roles:[
    ["qatalum","Chief Technical Officer","executive","ns"]]},
  {id:"jose_fores", n:"Jose Fores", t:2, p:58, s:"materials", roles:[
    ["qatalum","Chief Power Officer","executive","ns"]]},
  {id:"hamad_omar_al", n:"Hamad Omar Al Mannai", t:2, p:60, s:"gov", roles:[
    ["media_city_qatar","Chief Executive Officer","executive","v"]]},
  {id:"laura_miccoli", n:"Laura Miccoli", t:2, p:46, s:"gov", roles:[
    ["media_city_qatar","Head of Legal Affairs and Contracts","executive","ns"]]},
  {id:"thair_khaled_al", n:"Thair Khaled Al Anani", t:2, p:58, s:"gov", roles:[
    ["media_city_qatar","Director of Business Development","executive","ns"]]},
  {id:"tevfik_ergun", n:"Tevfik Ergun", t:2, p:58, s:"gov", roles:[
    ["media_city_qatar","Director of Strategy & Excellence","executive","ns"]]},
  {id:"jack_lau", n:"Jack Lau", t:2, p:58, s:"gov", roles:[
    ["qstp","President","executive","v"]]},
  {id:"hayfa_al_abdulla", n:"Hayfa Al-Abdulla", t:2, p:58, s:"gov", roles:[
    ["qstp","Program Director","executive","v"]]},
  {id:"ahmed_a_al", n:"Ahmed A. Al-Said", t:2, p:58, s:"gov", roles:[
    ["qstp","Business Development Director","executive","v"]]},
  {id:"yosouf_abdulrahman_saleh", n:"Yosouf Abdulrahman Saleh Al-Salehi", t:2, p:58, s:"gov", roles:[
    ["qstp","Executive Director (until ~2024, succeeded by Dr. Jack Lau then Rama Chakaki as President)","executive","ns","former:until 2024"]]},
  {id:"rama_chakaki", n:"Rama Chakaki", t:2, p:58, s:"gov", roles:[
    ["qstp","President","executive","v"]]},
  {id:"reem_saad_al", n:"Reem Saad Al Kuwari", t:2, p:58, s:"gov", roles:[
    ["invest_qatar","Acting Chief Marketing and Communications Officer","executive","v"]]},
  {id:"hamad_rashid_al", n:"Hamad Rashid Al Naimi", t:2, p:58, s:"gov", roles:[
    ["invest_qatar","Chief Strategy Officer","executive","v"]]},
  {id:"jassim_mohammed_al_b", n:"Jassim Mohammed Al Naama", t:2, p:58, s:"gov", roles:[
    ["invest_qatar","Chief Government and Corporate Affairs Officer","executive","v"]]},
  {id:"nika_gilauri", n:"Nika Gilauri", t:2, p:52, s:"gov", roles:[
    ["invest_qatar","Advisory Council Member","board","v"]]},
  {id:"max_mirgoli", n:"Max Mirgoli", t:2, p:52, s:"gov", roles:[
    ["invest_qatar","Advisory Council Member","board","v"]]},
  {id:"maurice_ghattas", n:"Maurice Ghattas", t:2, p:60, s:"conglomerate", roles:[
    ["assets","Board Member","board","v"],
    ["pih","Group Deputy CEO","executive","v"]]},
  {id:"samer_ibrahim", n:"Samer Ibrahim", t:2, p:58, s:"conglomerate", roles:[
    ["pih","Group Chief Financial & Investment Officer","executive","v"]]},
  {id:"yasser_zein", n:"Yasser Zein", t:2, p:60, s:"conglomerate", roles:[
    ["aura","Group Chief Executive Officer","executive","v"],
    ["pih","Group CEO Aura Hospitality","executive","v"]]},
  {id:"mehmet_arif_ozozan", n:"Mehmet Arif Ozozan", t:2, p:60, s:"conglomerate", roles:[
    ["pih","Group CEO Concession Power & Infrastructure","executive","v"]]},
  {id:"mikhail_gerchuk", n:"Mikhail Gerchuk", t:2, p:60, s:"conglomerate", roles:[
    ["pih","Group CEO Telecom","executive","v"]]},
  {id:"leandro_mereu", n:"Leandro Mereu", t:2, p:60, s:"conglomerate", roles:[
    ["pih","Group CEO UCC Mining","executive","v"]]},
  {id:"boyd_henry_merett", n:"Boyd Henry Merett", t:2, p:60, s:"conglomerate", roles:[
    ["urbacon","Group CEO","executive","v"],
    ["pih","Group CEO UCC Contracting","executive","v"]]},
  {id:"ibrahim_janahi", n:"Ibrahim Janahi", t:2, p:58, s:"health", roles:[
    ["sidra","Chief Medical Officer","executive","v"]]},
  {id:"dina_schnurman", n:"Dina Schnurman", t:2, p:58, s:"health", roles:[
    ["sidra","Chief Nursing Officer","executive","v"]]},
  {id:"khalid_fakhro", n:"Khalid Fakhro", t:2, p:58, s:"health", roles:[
    ["sidra","Chief Research Officer","executive","v"]]},
  {id:"olanrewaju_sanusi", n:"Olanrewaju Sanusi", t:2, p:58, s:"health", roles:[
    ["sidra","Chief Financial Officer","executive","v"]]},
  {id:"noof_al_nabet", n:"Noof Al Nabet", t:2, p:58, s:"health", roles:[
    ["sidra","Executive Director of Human Resources","executive","v"]]},
  {id:"maha_al_henzab", n:"Maha Al-Henzab", t:2, p:58, s:"health", roles:[
    ["sidra","Executive Director of Information Management and Technology","executive","v"]]},
  {id:"abdulla_al_yafei", n:"Abdulla Al Yafei", t:2, p:58, s:"health", roles:[
    ["sidra","Acting General Counsel Deputy General Counsel and Board Secretary","executive","v"]]},
  {id:"clare_selway", n:"Clare Selway", t:2, p:60, s:"health", roles:[
    ["sidra","Executive Director of the CEO Office","executive","v"]]},
  {id:"usman_ahmed", n:"Usman Ahmed", t:2, p:60, s:"finance", roles:[
    ["masraf","Group Chief Executive Officer (incoming; QCB-approved, succeeding Fahad Al Khalifa)","executive","v"]]},
  {id:"omar_al_emadi", n:"Omar Al Emadi", t:2, p:60, s:"finance", roles:[
    ["masraf","Acting Group Chief Executive Officer (effective 1 Oct 2026; concurrent with Group Chief Operations and Administration Officer)","executive","v"]]},
  {id:"yahya_saeed_al", n:"Yahya Saeed Al Jafali Al Nuaimi", t:2, p:52, s:"gov", roles:[
    ["qfma","Board Member","board","v"]]},
  {id:"khalid_bin_saud", n:"Khalid bin Saud bin Fahad Al Thani", t:2, p:52, s:"gov", roles:[
    ["qfma","Board Member","board","v"]]},
  {id:"michael_ryan", n:"Michael Ryan", t:2, p:52, s:"gov", roles:[
    ["qfcra","Chief Executive Officer","executive","v"],
    ["qfma","Board Member","board","v"]]},
  {id:"ahmed_mohammed_issa", n:"Ahmed Mohammed Issa Al Hassan Al Mohannadi", t:2, p:52, s:"gov", roles:[
    ["qfma","Board Member","board","v"]]},
  {id:"yousef_al_neama", n:"Yousef Al Neama", t:2, p:52, s:"finance", roles:[
    ["qnb_finansbank","Vice Chairperson of the Board","board","v"],
    ["qnb_capital","Board Member","board","v"]]},
  {id:"ali_rashid_al", n:"Ali Rashid Al-Mohannadi", t:2, p:52, s:"finance", roles:[
    ["qnb_capital","Board Member","board","v"]]},
  {id:"mira_al_attiyah", n:"Mira Al-Attiyah", t:2, p:60, s:"finance", roles:[
    ["qnb_capital","Chief Executive Officer and Director of the Board","executive","v"]]},
  {id:"khalifa_a_r", n:"Khalifa A.R. Al Mannai", t:2, p:62, s:"conglomerate", roles:[
    ["teyseer","Chairman","board","v"]]},
  {id:"sheikh_nawaf_nasser", n:"Sheikh Nawaf Nasser Bin Khaled Al-Thani", t:2, p:62, s:"conglomerate", roles:[
    ["nbk_service_ctrs","Chairman of NBK Group","board","ns"],
    ["lst_dohi","Chairman of the Board of Directors","board","v"],
    ["nbk","Chairman","board","v"]]},
  {id:"hani_abdo", n:"Hani Abdo", t:2, p:60, s:"conglomerate", roles:[
    ["nbk","Chief Executive Officer","executive","v"]]},
  {id:"sheikh_nasser_nawaf", n:"Sheikh Nasser Nawaf Al-Thani", t:2, p:60, s:"conglomerate", roles:[
    ["nbk","Deputy Chief Executive Officer","executive","v"]]},
  {id:"volker_c_schmidt", n:"Volker C. Schmidt", t:2, p:58, s:"conglomerate", roles:[
    ["nbk","Group Chief Financial Officer","executive","v"]]},
  {id:"ghanim_bin_khalifa", n:"Ghanim bin Khalifa Al-Attiyah", t:2, p:58, s:"gov", roles:[
    ["gen_tax_authority","Assistant President for Tax Affairs","executive","ns"]]},
  {id:"sheikh_abdulrahman_bin_b", n:"Sheikh Abdulrahman bin Hamad bin Jassim bin Hamad Al Thani", t:2, p:58, s:"gov", roles:[
    ["cabinet","Minister of Culture","executive","v"],
    ["moc_qatar","Minister of Culture","executive","v"]]},
  {id:"ghanem_bin_mubarak", n:"Ghanem bin Mubarak Al Ali", t:2, p:58, s:"gov", roles:[
    ["moc_qatar","Undersecretary","executive","ns"]]},
  {id:"mohamed_bin_faleh", n:"Mohamed bin Faleh Al-Hajri", t:2, p:58, s:"industry", roles:[
    ["qcaa","Former President (In Charge of Managing QCAA), until Nov 2026","executive","v","former:until Nov 2026"]]},
  {id:"issa_bin_saad", n:"Issa bin Saad Al-Jafali Al-Nuaimi", t:2, p:58, s:"gov", roles:[
    ["public_prosecution","Attorney General","executive","v"]]},
  {id:"khalid_abdul_rahman", n:"Khalid Abdul Rahman Essa Al Mannai", t:2, p:60, s:"conglomerate", roles:[
    ["teyseer","Managing Director, Teyseer Group (Group Director)","executive","v"]]},
  {id:"tan_huism", n:"Tan Huism", t:2, p:58, s:"education", roles:[
    ["qatar_natl_library","Executive Director","executive","v"]]},
  {id:"khalid_al_yazeedi", n:"Khalid Al-Yazeedi", t:2, p:58, s:"education", roles:[
    ["qatar_natl_library","Operations Director","executive","v"]]},
  {id:"javaid_i_sheikh", n:"Javaid I. Sheikh", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Dean","executive","v"]]},
  {id:"houssam_el_kurdi", n:"Houssam El Kurdi", t:2, p:60, s:"conglomerate", roles:[
    ["lst_qigd","Chief Executive Officer","executive","v"]]},
  {id:"ali_bin_mohammed_b", n:"Ali bin Mohammed bin Ali Al Ali", t:2, p:58, s:"gov", roles:[
    ["momun_q","Undersecretary of the Ministry of Municipality","executive","ns"]]},
  {id:"sheikha_najwa_bint", n:"Sheikha Najwa bint Abdulrahman bin Nasser Al Thani", t:2, p:58, s:"gov", roles:[
    ["molsa_q","Undersecretary of the Ministry of Labour","executive","ns"]]},
  {id:"andre_went", n:"Andre Went", t:2, p:52, s:"finance", roles:[
    ["qse","Board Member","board","v"]]},
  {id:"waleed_jassim_al", n:"Waleed Jassim Al-Musallam", t:2, p:52, s:"finance", roles:[
    ["qse","Board Member","board","v"]]},
  {id:"mohammed_khalid_al", n:"Mohammed Khalid Al-Ghanim", t:2, p:52, s:"finance", roles:[
    ["qse","Board Member","board","v"]]},
  {id:"sheikh_mohammed_bin_b_b_b", n:"Sheikh Mohammed bin Jassim Al Thani", t:2, p:58, s:"finance", roles:[
    ["qse","Board Member (CEO of Edaa","executive","ns"]]},
  {id:"abdulaziz_bin_ahmad", n:"Abdulaziz bin Ahmad Al Mahmoud", t:2, p:58, s:"gov", roles:[
    ["moecc_q","Undersecretary of the Ministry of Environment and Climate Change","executive","v"]]},
  {id:"sheikh_khalid_bin_b_b", n:"Sheikh Khalid bin Mohammed bin Ghanem Al Thani", t:2, p:58, s:"gov", roles:[
    ["qatar_awqaf_ministry","Undersecretary of the Ministry of Awqaf and Islamic Affairs","executive","ns"]]},
  {id:"mohammed_hamad_al", n:"Mohammed Hamad Al Kuwari", t:2, p:58, s:"gov", roles:[
    ["qatar_awqaf_ministry","Assistant Undersecretary for Daawah and Mosques Affairs","executive","ns"]]},
  {id:"sheikha_abdulrahman_al", n:"Sheikha Abdulrahman Al Badi", t:2, p:58, s:"gov", roles:[
    ["molsa_q","Assistant Undersecretary for National Manpower in the Private Sector","executive","ns"]]},
  {id:"hamad_faraj_dalmouk", n:"Hamad Faraj Dalmouk", t:2, p:58, s:"gov", roles:[
    ["molsa_q","Assistant Undersecretary for Migrant Labour Affairs","executive","ns"]]},
  {id:"ahmed_mohammed_al", n:"Ahmed Mohammed Al-Sada", t:2, p:58, s:"gov", roles:[
    ["moecc_q","Assistant Undersecretary for Climate Change Affairs","executive","ns"]]},
  {id:"abdulrahman_abdullah_al_b", n:"Abdulrahman Abdullah Al Dulaimi", t:2, p:58, s:"gov", roles:[
    ["moc_qatar","Director of the Department of Culture and Arts","executive","ns"]]},
  {id:"yasser_abdullah_al", n:"Yasser Abdullah Al Jamal", t:2, p:52, s:"gov", roles:[
    ["msy","Undersecretary","executive","ns"],
    ["scdl","Member of the Board of Directors","board","ns"]]},
  {id:"mohammed_bin_saleh", n:"Mohammed bin Saleh Al-Sada", t:2, p:62, s:"education", roles:[
    ["al_attiyah_fdn","Vice Chairman of the Board of Trustees","board","v"],
    ["udst","Chairman, Board of Trustees","board","v"]]},
  {id:"ibrahim_saleh_al", n:"Ibrahim Saleh Al-Naimi", t:2, p:52, s:"education", roles:[
    ["udst","Member, Board of Trustees","board","v"]]},
  {id:"saad_bin_ahmed", n:"Saad bin Ahmed Al-Mohannadi", t:2, p:52, s:"education", roles:[
    ["mowasalat","Chairman of the Board of Directors","board","v"],
    ["udst","Member, Board of Trustees","board","v"]]},
  {id:"noura_ghanem_al", n:"Noura Ghanem Al-Hajeri", t:2, p:52, s:"education", roles:[
    ["udst","Member, Board of Trustees","board","v"]]},
  {id:"abdullatif_al_khal", n:"Abdullatif Al-Khal", t:2, p:52, s:"education", roles:[
    ["udst","Member, Board of Trustees","board","v"]]},
  {id:"salem_al_naemi", n:"Salem Al-Naemi", t:2, p:58, s:"education", roles:[
    ["udst","President","executive","v"]]},
  {id:"hatim_hussein", n:"Hatim Hussein", t:2, p:58, s:"consumer_disc", roles:[
    ["abu_issa","Group Chief Financial Officer","executive","v"]]},
  {id:"abdulrahman_bin_muftah", n:"Abdulrahman bin Muftah Al-Muftah", t:2, p:62, s:"conglomerate", roles:[
    ["al_muftah","Founder and Chairman","board","v"]]},
  {id:"khalid_al_khayareen", n:"Khalid Al-Khayareen", t:2, p:58, s:"gov", roles:[
    ["ashghal","Projects Affairs Director","executive","ns"]]},
  {id:"abdullah_mohammed_al", n:"Abdullah Mohammed Al Malki", t:2, p:58, s:"gov", roles:[
    ["public_prosecution","First Attorney General and Director of the Judicial Inspection Department","executive","v"]]},
  {id:"mohammed_abdulaziz_mohammed", n:"Mohammed Abdulaziz Mohammed al-Nuaimi", t:2, p:58, s:"gov", roles:[
    ["psa_qatar","Assistant to the President (–May 2024; PSA dissolved, succeeded by National Planning Council)","executive","ns","former:until May 2024"]]},
  {id:"r_gis_agut", n:"Régis Agut", t:2, p:60, s:"energy", roles:[
    ["north_oil","Chief Executive Officer","executive","v"]]},
  {id:"hussain_abdullah_ashkanani", n:"Hussain Abdullah Ashkanani", t:2, p:58, s:"energy", roles:[
    ["north_oil","Vice President, HSSEQ & Security","executive","v"]]},
  {id:"thabet_musleh", n:"Thabet Musleh", t:2, p:58, s:"industry", roles:[
    ["qatar_duty_free","Senior Vice President","executive","ns"]]},
  {id:"grant_fleming", n:"Grant Fleming", t:2, p:58, s:"industry", roles:[
    ["qatar_duty_free","Vice President, Food & Beverage","executive","ns"]]},
  {id:"nuno_moreira", n:"Nuno Moreira", t:2, p:58, s:"industry", roles:[
    ["qatar_duty_free","Vice President, Strategy & Commercial","executive","ns"]]},
  {id:"garrett_coogan", n:"Garrett Coogan", t:2, p:58, s:"industry", roles:[
    ["qatar_duty_free","Vice President","executive","ns"]]},
  {id:"augusto_deymonnaz", n:"Augusto Deymonnaz", t:2, p:58, s:"industry", roles:[
    ["qatar_duty_free","Vice President, Marketing and Communications","executive","ns"]]},
  {id:"caroline_hannah_sartory", n:"Caroline Hannah Sartory", t:2, p:58, s:"industry", roles:[
    ["qatar_duty_free","Vice President, Customer Experience","executive","ns"]]},
  {id:"vanessa_lixiong_xian", n:"Vanessa Lixiong Xian", t:2, p:46, s:"industry", roles:[
    ["qatar_duty_free","Head of Strategy and Program","executive","ns"]]},
  {id:"katie_kiddle", n:"Katie Kiddle", t:2, p:46, s:"industry", roles:[
    ["qatar_duty_free","Head of Loyalty","executive","ns"]]},
  {id:"sonia_marie_imasdounian", n:"Sonia Marie Imasdounian", t:2, p:46, s:"industry", roles:[
    ["qatar_duty_free","Head of HR, Qatar Duty Free","executive","ns"]]},
  {id:"sara_di_carlo", n:"Sara Di Carlo", t:2, p:46, s:"industry", roles:[
    ["qatar_duty_free","Head of Luxury Retail Operations","executive","ns"]]},
  {id:"ria_chauhan", n:"Ria Chauhan", t:2, p:46, s:"industry", roles:[
    ["qatar_duty_free","Head of Procurement","executive","ns"]]},
  {id:"mark_drusch", n:"Mark Drusch", t:2, p:58, s:"industry", roles:[
    ["qr_cargo","Chief Officer Cargo","executive","ns"]]},
  {id:"eric_wilson", n:"Eric Wilson", t:2, p:58, s:"industry", roles:[
    ["qr_cargo","Senior Vice President, Cargo Sales","executive","ns"]]},
  {id:"liesbeth_oudkerk", n:"Liesbeth Oudkerk", t:2, p:58, s:"industry", roles:[
    ["qr_cargo","Senior Vice President, Cargo Sales and Network Planning","executive","ns"]]},
  {id:"khalid_mohamed_al_b_b", n:"Khalid Mohamed Al-Horr", t:2, p:58, s:"education", roles:[
    ["community_college","President","executive","v"]]},
  {id:"hessa_bint_sultan", n:"Hessa bint Sultan Al Jaber", t:2, p:62, s:"education", roles:[
    ["community_college","Chair of the Board of Trustees","board","ns"]]},
  {id:"abdullah_al_ali", n:"Abdullah Al-Ali", t:2, p:58, s:"education", roles:[
    ["community_college","Vice-President for Academic Affairs","executive","ns"]]},
  {id:"khalifa_al_salahi", n:"Khalifa Al-Salahi Al-Yafei", t:2, p:60, s:"education", roles:[
    ["qfba","Chief Executive Officer","executive","v"]]},
  {id:"khalid_yousef_al", n:"Khalid Yousef Al-Subeai", t:2, p:52, s:"education", roles:[
    ["qfba","Board Member","board","v"]]},
  {id:"hassan_ahmed_al_b", n:"Hassan Ahmed Al-Afranji", t:2, p:52, s:"education", roles:[
    ["qfba","Board Member","board","v"]]},
  {id:"raed_ibrahim_al", n:"Raed Ibrahim Al-Emadi", t:2, p:52, s:"education", roles:[
    ["qfba","Board Member","board","v"]]},
  {id:"salem_khalef_al", n:"Salem Khalef Al-Mannai", t:2, p:52, s:"education", roles:[
    ["qfba","Board Member","board","v"]]},
  {id:"mohammed_mukhtar_al", n:"Mohammed Mukhtar Al Khalil", t:2, p:58, s:"comm", roles:[
    ["aj_centre_studies","Director","executive","v"]]},
  {id:"ezzeddine_abdelmoula", n:"Ezzeddine Abdelmoula", t:2, p:58, s:"comm", roles:[
    ["aj_centre_studies","Director of Research","executive","ns"]]},
  {id:"abdullah_bin_khalifa", n:"Abdullah bin Khalifa Al-Attiyah", t:2, p:62, s:"comm", roles:[
    ["al_raya","Chairman of the Board of Directors","board","v"]]},
  {id:"abdullah_taleb_al", n:"Abdullah Taleb Al-Marri", t:2, p:58, s:"comm", roles:[
    ["al_raya","Editor-in-Chief","executive","v"]]},
  {id:"yousef_mohammed_al", n:"Yousef Mohammed Al-Darwish", t:2, p:58, s:"comm", roles:[
    ["al_raya","Executive Director","executive","v"]]},
  {id:"khalid_ali_al", n:"Khalid Ali Al-Mawlawi", t:2, p:58, s:"health", roles:[
    ["aspetar","Acting Director General","executive","v"]]},
  {id:"abdulaziz_al_kuwari", n:"Abdulaziz Al Kuwari", t:2, p:60, s:"health", roles:[
    ["aspetar","Chief Executive Officer","executive","v"]]},
  {id:"riadh_miladi", n:"Riadh Miladi", t:2, p:58, s:"health", roles:[
    ["aspetar","Executive Director of the National Sports Medicine Programme","executive","v"]]},
  {id:"hakim_chalabi", n:"Hakim Chalabi", t:2, p:58, s:"health", roles:[
    ["aspetar","Assistant Director General for International Medical Affairs","executive","v"]]},
  {id:"marco_cardinale", n:"Marco Cardinale", t:2, p:58, s:"health", roles:[
    ["aspetar","Executive Director of Research and Scientific Support","executive","v"]]},
  {id:"ibrahim_al_darwish", n:"Ibrahim Al-Darwish", t:2, p:58, s:"health", roles:[
    ["aspetar","DG Office Advisor","executive","v"]]},
  {id:"sheikh_khalid_bin_b_b_b", n:"Sheikh Khalid bin Abdulaziz bin Jassim Al Thani", t:2, p:60, s:"comm", roles:[
    ["qatar_media","Chief Executive Officer","executive","ns"]]},
  {id:"mohammed_al_marzooqi", n:"Mohammed Al-Marzooqi", t:2, p:58, s:"industry", roles:[
    ["qcaa","Director of the President's Office","executive","ns"]]},
  {id:"darren_woods", n:"Darren Woods", t:2, p:62, s:"energy", roles:[
    ["exxonmobil","Chairman and CEO","executive","v"]]},
  {id:"patrick_pouyann", n:"Patrick Pouyanné", t:2, p:62, s:"energy", roles:[
    ["totalenergies","Chairman and CEO","executive","v"]]},
  {id:"andy_o_brien", n:"Andy O'Brien", t:2, p:60, s:"energy", roles:[
    ["conocophillips","President and CEO","executive","v"]]},
  {id:"ryan_lance", n:"Ryan Lance", t:2, p:62, s:"energy", roles:[
    ["conocophillips","Executive Chairman","board","v"]]},
  {id:"wael_sawan", n:"Wael Sawan", t:2, p:60, s:"energy", roles:[
    ["shell","Chief Executive Officer","executive","ns"]]},
  {id:"abdelwahab_el_affendi", n:"Abdelwahab El Affendi", t:2, p:58, s:"education", roles:[
    ["acrps_doha_inst","President of the Doha Institute for Graduate Studies","executive","v"]]},
  {id:"azmi_bishara", n:"Azmi Bishara", t:2, p:62, s:"education", roles:[
    ["acrps_doha_inst","Chair of the Board of Trustees (Doha Institute) / General Director (ACRPS)","board","v"]]},
  {id:"marwan_m_kraidy", n:"Marwan M. Kraidy", t:2, p:60, s:"education", roles:[
    ["northwestern_qatar","Dean and CEO","executive","v"]]},
  {id:"clyde_wilcox", n:"Clyde Wilcox", t:2, p:58, s:"education", roles:[
    ["georgetown_qatar","Acting Dean (effective 1 June 2026)","executive","v"]]},
  {id:"bassel_gamal", n:"Bassel Gamal", t:2, p:60, s:"finance", roles:[
    ["qib","Group Chief Executive Officer","executive","v"]]},
  {id:"abdulla_mohammed_al", n:"Abdulla Mohammed Al Mannai", t:2, p:58, s:"industry", roles:[
    ["qcaa","Director of Meteorology Department","executive","ns"]]},
  {id:"steven_emery", n:"Steven Emery", t:2, p:58, s:"health", roles:[
    ["phcc_qatar","Assistant Director General for Strategy","executive","v"]]},
  {id:"mohamed_ghaith_al", n:"Mohamed Ghaith Al-Kuwari", t:2, p:58, s:"health", roles:[
    ["phcc_qatar","Executive Director of Strategy Planning and Health Intelligence","executive","v"]]},
  {id:"yousef_ahmad_alhammadi", n:"Yousef Ahmad Alhammadi", t:2, p:58, s:"gov", roles:[
    ["gac_qatar","Assistant Director of Land Customs Administration","executive","v"]]},
  {id:"abdullah_al_jaber", n:"Abdullah Al Jaber", t:2, p:46, s:"gov", roles:[
    ["gac_qatar","Head of Passenger Section at Land Ports","executive","v"]]},
  {id:"issa_bin_rashid", n:"Issa bin Rashid Al-Suwaidi", t:2, p:46, s:"gov", roles:[
    ["gac_qatar","Head of Customs Procedures Unit","executive","v"]]},
  {id:"akber_ahmed_khan", n:"Akber Ahmed Khan", t:2, p:46, s:"finance", roles:[
    ["alrayan_investment","Chief Investment Officer","executive","ns"],
    ["alrayan_investment","Acting Chief Executive Officer (–Nov 2026)","executive","v","former:until Nov 2026"]]},
  {id:"bryan_crawford", n:"Bryan Crawford", t:2, p:60, s:"finance", roles:[
    ["alrayan_investment","Chief Executive Officer","executive","ns"]]},
  {id:"abdulrahman_bin_ali", n:"Abdulrahman bin Ali Al-Malki", t:2, p:58, s:"tech", roles:[
    ["es_hailsat","Board Member","board","v"],
    ["ncsa_qatar","President","executive","v"]]},
  {id:"dana_al_abdullah", n:"Dana Al Abdullah", t:2, p:58, s:"tech", roles:[
    ["ncsa_qatar","Director of Governance and National Assurance Affairs","executive","ns"]]},
  {id:"dalal_al_aqeedi", n:"Dalal Al Aqeedi", t:2, p:58, s:"tech", roles:[
    ["ncsa_qatar","Acting Director of the National Cyber Excellence Department","executive","ns"]]},
  {id:"abdulaziz_bin_jassim", n:"Abdulaziz bin Jassim Al Thani", t:2, p:58, s:"gov", roles:[
    ["traffic_dept_qatar","Director General of Traffic","executive","ns"]]},
  {id:"ravinder_mamtani", n:"Ravinder Mamtani", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Vice Dean, Population Health and Lifestyle Medicine","executive","v"]]},
  {id:"thurayya_arayssi", n:"Thurayya Arayssi", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Vice Dean, Academic and Curricular Affairs","executive","v"]]},
  {id:"khaled_machaca", n:"Khaled Machaca", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Vice Dean, Research, Innovations, and Commercialization","executive","v"]]},
  {id:"shahzad_jafri", n:"Shahzad Jafri", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Chief Administrative Officer","executive","v"]]},
  {id:"laith_j_abu", n:"Laith J. Abu-Raddad", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Associate Dean, Extramural Research Funding","executive","v"]]},
  {id:"rachid_bendriss", n:"Rachid Bendriss", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Associate Dean, Foundation, Student Outreach & Educational Development Programs","executive","v"]]},
  {id:"dietrich_b_sselberg", n:"Dietrich Büsselberg", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Associate Dean, Admissions & Student Affairs","executive","v"]]},
  {id:"marco_ameduri", n:"Marco Ameduri", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Associate Dean, Pre-medical Education and Education City Collaborative Curricular Affairs","executive","v"]]},
  {id:"nayef_a_mazloum", n:"Nayef A. Mazloum", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Associate Dean, Student Research","executive","v"]]},
  {id:"james_d_roach", n:"James D. Roach Jr.", t:2, p:58, s:"education", roles:[
    ["weill_cornell_qatar","Associate Dean, Pre-medical Education","executive","v"]]},
  {id:"rodolph_boughaba", n:"Rodolph Boughaba", t:2, p:58, s:"education", roles:[
    ["georgetown_qatar","Associate Dean for Executive Education","executive","v"]]},
  {id:"ryan_maher_sj", n:"Ryan Maher, SJ", t:2, p:58, s:"education", roles:[
    ["georgetown_qatar","Associate Dean for Mission","executive","v"]]},
  {id:"anne_nebel", n:"Anne Nebel", t:2, p:58, s:"education", roles:[
    ["georgetown_qatar","Associate Dean for Teaching, Learning and Assessment","executive","v"]]},
  {id:"ken_grcich", n:"Ken Grcich", t:2, p:58, s:"education", roles:[
    ["georgetown_qatar","Associate Dean of Students","executive","v"]]},
  {id:"brendan_hill", n:"Brendan Hill", t:2, p:58, s:"education", roles:[
    ["georgetown_qatar","Senior Associate Dean for Faculty and Academic Affairs","executive","v"]]},
  {id:"khaled_al_yousuf", n:"Khaled Al Yousuf", t:2, p:58, s:"education", roles:[
    ["georgetown_qatar","Executive Director of External Relations","executive","v"]]},
  {id:"robert_groves", n:"Robert Groves", t:2, p:62, s:"education", roles:[
    ["georgetown_qatar","Co-Chair, Advisory Board (Interim President of Georgetown University)","board","v"]]},
  {id:"joel_hellman", n:"Joel Hellman", t:2, p:52, s:"education", roles:[
    ["georgetown_qatar","Advisory Board Member (Dean, Walsh School of Foreign Service)","board","v"]]},
  {id:"francisco_marmolejo", n:"Francisco Marmolejo", t:2, p:52, s:"education", roles:[
    ["georgetown_qatar","Ex-Officio Advisory Board Member (President of Higher Education, Qatar Foundation)","board","v"]]},
  {id:"ahmed_bin_saeed", n:"Ahmed bin Saeed Al Rumaihi", t:2, p:58, s:"comm", roles:[
    ["qna","Director-General","executive","v"]]},
  {id:"fathi_ibrahim_aburish", n:"Fathi Ibrahim Aburish", t:2, p:60, s:"conglomerate", roles:[
    ["mbhh","Managing Director","executive","v"]]},
  {id:"asma_al_thani", n:"Asma Al Thani", t:2, p:62, s:"health", roles:[
    ["qatar_biobank","Vice Chairperson of the Board of Trustees","board","v"]]},
  {id:"nahla_maher_al", n:"Nahla Maher Al Afifi", t:2, p:58, s:"health", roles:[
    ["qatar_biobank","Director","executive","v"]]},
  {id:"antonio_gamez_munoz", n:"Antonio Gamez Munoz", t:2, p:58, s:"finance", roles:[
    ["cbq","EGM, Chief Risk Officer","executive","v"],
    ["insead","International Executive Development Programme (post-degree in management)","alumni","v"]]},
  {id:"fahad_yousuf_tolefat", n:"Fahad Yousuf Tolefat", t:2, p:58, s:"utilities", roles:[
    ["kahramaa","Director Water Network Affairs","executive","v"]]},
  {id:"jassim_bin_seif", n:"Jassim bin Seif Ahmed Al-Sulaiti", t:2, p:62, s:"industry", roles:[
    ["mwani","Chairman of the Board of Directors, Minister of Transport and Communications","board","ns"]]},
  {id:"abdulaziz_al_yafei", n:"Abdulaziz Al-Yafei", t:2, p:58, s:"industry", roles:[
    ["mwani","Executive Vice President of Operations","executive","ns"]]},
  {id:"ismail_mohammed_al", n:"Ismail Mohammed Al Sayed Al Mansouri", t:2, p:58, s:"gov", roles:[
    ["gen_tax_authority","Assistant President for Support Services","executive","v"]]},
  {id:"yousef_ibrahim_al", n:"Yousef Ibrahim Al Hamar", t:2, p:58, s:"gov", roles:[
    ["moecc_q","Assistant Undersecretary for Environmental Affairs","executive","ns"]]},
  {id:"sheikh_hamdan_bin", n:"Sheikh Hamdan bin Zayed Al Nahyan", t:2, p:62, s:"energy", roles:[
    ["dolphin_energy","Chairman of the Board of Directors","board","v"]]},
  {id:"obaid_abdulla_al", n:"Obaid Abdulla Al Dhaheri", t:2, p:60, s:"energy", roles:[
    ["dolphin_energy","Chief Executive Officer","executive","v"]]},
  {id:"fahad_buzwair", n:"Fahad Buzwair", t:2, p:62, s:"materials", roles:[
    ["qnb","Board Member (private sector)","board","ns"],
    ["buzwair","Chairman of Buzwair Holding","board","v"]]},
  {id:"frank_brunsdon", n:"Frank Brunsdon", t:2, p:58, s:"materials", roles:[
    ["buzwair","General Manager of Buzwair Industrial Gases Factories","executive","v"]]},
  {id:"khalifa_a_al", n:"Khalifa A. Al Subaey", t:2, p:52, s:"finance", roles:[
    ["lst_qati","Board Member","board","v"]]},
  {id:"sheikh_abdulrahman_bin_b_b", n:"Sheikh Abdulrahman bin Saud bin Fahad Al Thani", t:2, p:52, s:"finance", roles:[
    ["lst_qati","Board Member","board","v"]]},
  {id:"sheikh_tamim_bin_b", n:"Sheikh Tamim bin Hamad bin Jassim bin Jabor Al-Thani", t:2, p:52, s:"finance", roles:[
    ["lst_qati","Board Member","board","v"]]},
  {id:"ali_youssef_hussain", n:"Ali Youssef Hussain Ali Kamal", t:2, p:52, s:"finance", roles:[
    ["lst_qati","Board Member","board","v"]]},
  {id:"mohammed_jassim_m", n:"Mohammed Jassim M A Jaidah", t:2, p:52, s:"finance", roles:[
    ["lst_qati","Board Member","board","v"]]},
  {id:"ali_mohammed_abdul", n:"Ali Mohammed Abdul Rahman Al Mahmoud", t:2, p:46, s:"finance", roles:[
    ["lst_dohi","General Manager - Doha Takaful Company","executive","v"]]},
  {id:"jassim_ali_al", n:"Jassim Ali Al Moftah", t:2, p:60, s:"finance", roles:[
    ["lst_dohi","Chief Executive Officer","executive","ns"]]},
  {id:"regis_agut", n:"Regis Agut", t:2, p:60, s:"energy", roles:[
    ["north_oil","Chief Executive Officer","executive","v"]]},
  {id:"nigel_johnson", n:"Nigel Johnson", t:2, p:60, s:"conglomerate", roles:[
    ["al_jaidah","Managing Director - Heavy Equipment Division","executive","v"]]},
  {id:"james_elliott", n:"James Elliott", t:2, p:46, s:"conglomerate", roles:[
    ["al_jaidah","General Manager - Industrial Supplies","executive","v"]]},
  {id:"robah_shaban", n:"Robah Shaban", t:2, p:60, s:"conglomerate", roles:[
    ["al_jaidah","Managing Director - Projects (Electrical)","executive","v"]]},
  {id:"shaheen_issa_al", n:"Shaheen Issa Al-Ghanim", t:2, p:62, s:"finance", roles:[
    ["al_koot_insurance","Vice Chairman of the Board","board","v"]]},
  {id:"ahmed_rafee_al", n:"Ahmed Rafee Al-Emadi", t:2, p:60, s:"finance", roles:[
    ["al_koot_insurance","Board Member","board","v"],
    ["al_koot_insurance","Chief Executive Officer","executive","v"]]},
  {id:"jabor_yaser_al", n:"Jabor Yaser Al-Mesalam", t:2, p:52, s:"finance", roles:[
    ["al_koot_insurance","Board Member","board","v"]]},
  {id:"noor_ahmed_al", n:"Noor Ahmed Al-Sulaiti", t:2, p:52, s:"finance", roles:[
    ["al_koot_insurance","Board Member","board","v"]]},
  {id:"hassin_al_asmakh", n:"Hassin Al-Asmakh", t:2, p:58, s:"finance", roles:[
    ["al_koot_insurance","Chief Support Officer","executive","v"]]},
  {id:"kaliaperumal_gopal", n:"Kaliaperumal Gopal", t:2, p:58, s:"finance", roles:[
    ["al_koot_insurance","Chief Financial Officer","executive","v"]]},
  {id:"hani_awad_ahmed", n:"Hani Awad Ahmed", t:2, p:58, s:"finance", roles:[
    ["al_koot_insurance","Chief Officer Medical & Life","executive","v"]]},
  {id:"kumar_natarajan", n:"Kumar Natarajan", t:2, p:58, s:"finance", roles:[
    ["al_koot_insurance","Chief Officer General Insurance","executive","v"]]},
  {id:"abdullah_bin_hamad", n:"Abdullah bin Hamad Al Misnad", t:2, p:62, s:"tech", roles:[
    ["qai","Chairman","board","v"]]},
  {id:"jabor_ali_al", n:"Jabor Ali Al-Kubaisi", t:2, p:58, s:"gov", roles:[
    ["traffic_dept_qatar","Director General of Traffic","executive","ns"]]},
  {id:"mohammed_bin_jassim", n:"Mohammed bin Jassim Al Thani", t:2, p:58, s:"gov", roles:[
    ["traffic_dept_qatar","Assistant Director General of Traffic","executive","ns"]]},
  {id:"ghanim_ali_al_b", n:"Ghanim Ali Al Mannai", t:2, p:58, s:"gov", roles:[
    ["moph","Assistant Undersecretary for Healthcare Regulatory Affairs","executive","ns"]]},
  {id:"sami_mohammed_al", n:"Sami Mohammed Al Shammari", t:2, p:58, s:"gov", roles:[
    ["mocit","Assistant Undersecretary for Infrastructure and Operations Affairs","executive","ns"]]},
  {id:"amer_saeed_alghafri", n:"Amer Saeed AlGhafri", t:2, p:58, s:"gov", roles:[
    ["moj_qatar","Assistant Undersecretary for Real Estate Registration and Documentation Affairs","executive","v"]]},
  {id:"khamis_mohammed_al", n:"Khamis Mohammed Al Buafra Al Kuwari", t:2, p:58, s:"gov", roles:[
    ["moj_qatar","Assistant Undersecretary of the Ministry of Justice for Shared Services Affairs","executive","ns"]]},
  {id:"sheikha_hind_bint", n:"Sheikha Hind bint Faleh Al-Thani", t:2, p:58, s:"gov", roles:[
    ["moj_qatar","Assistant Undersecretary for International Agreements and Cooperation Affairs","executive","ns"]]},
  {id:"mohd_al_hilal", n:"Mohd Al Hilal", t:2, p:58, s:"industry", roles:[
    ["gulf_helicopters","Senior Executive (exact title unconfirmed - reported elsewhere as Acting CEO/COO)","executive","ns"]]},
  {id:"khalid_bin_thani_b", n:"Khalid bin Thani Al Thani", t:2, p:62, s:"comm", roles:[
    ["qacc","Chairman","board","ns"],
    ["dar_al_sharq","Chairman of the Board of Directors","board","ns"],
    ["qstp","Chairman","board","ns"]]},
  {id:"abdul_latif_abdullah", n:"Abdul Latif Abdullah Al Mahmoud", t:2, p:60, s:"comm", roles:[
    ["dar_al_sharq","Chief Executive Officer","executive","ns"]]},
  {id:"jaber_al_harami", n:"Jaber Al Harami", t:2, p:58, s:"comm", roles:[
    ["dar_al_sharq","Editor-in-Chief of Al Sharq newspaper (formerly Deputy CEO)","executive","ns"]]},
  {id:"khalid_mubarak_al", n:"Khalid Mubarak Al-Shafi", t:2, p:58, s:"comm", roles:[
    ["dar_al_sharq","Editor-in-Chief of The Peninsula","executive","ns"]]},
  {id:"faleh_hussein_al", n:"Faleh Hussein Al Hajri", t:2, p:58, s:"comm", roles:[
    ["dar_al_sharq","Editor-in-Chief of Al Arab newspaper","executive","ns"]]},
  {id:"nasser_rashid_sraiya", n:"Nasser Rashid Sraiya Al Kaabi", t:2, p:62, s:"conglomerate", roles:[
    ["al_sraiya","Founder and Chairman","board","v"]]},
  {id:"ahmad_nasser_sraiya", n:"Ahmad Nasser Sraiya Al Kaabi", t:2, p:58, s:"conglomerate", roles:[
    ["al_sraiya","Group Chief Operating Officer","executive","v"]]},
  {id:"khalid_ghanim_al", n:"Khalid Ghanim Al Hodaifi Al Kuwari", t:2, p:52, s:"conglomerate", roles:[
    ["lst_igrd","Board Member","board","v"]]},
  {id:"abdulla_darwish_al", n:"Abdulla Darwish Al Darwish", t:2, p:52, s:"conglomerate", roles:[
    ["lst_igrd","Independent Board Member","board","v"]]},
  {id:"bothaina_al_ansari", n:"Bothaina Al Ansari", t:2, p:52, s:"conglomerate", roles:[
    ["lst_igrd","Independent Board Member","board","v"]]},
  {id:"ibrahim_abdulla_al_b_b", n:"Ibrahim Abdulla Al Abdulla", t:2, p:52, s:"conglomerate", roles:[
    ["lst_igrd","Independent Board Member","board","v"]]},
  {id:"sanaa_daakour", n:"Sanaa Daakour", t:2, p:58, s:"conglomerate", roles:[
    ["lst_igrd","Holding Chief Legal Officer","executive","v"]]},
  {id:"shahid_razzaq", n:"Shahid Razzaq", t:2, p:58, s:"conglomerate", roles:[
    ["lst_igrd","Holding Chief Audit Risk and Compliance Officer","executive","v"]]},
  {id:"rashid_sheikh", n:"Rashid Sheikh", t:2, p:58, s:"conglomerate", roles:[
    ["lst_igrd","Holding Chief Financial Officer","executive","v"]]},
  {id:"abd_almunem_al", n:"Abd Almunem Al Sakka", t:2, p:60, s:"industry", roles:[
    ["elegancia","Group Chief Executive Officer - Elegancia Services","executive","v"]]},
  {id:"eyad_elkhorebi", n:"Eyad Elkhorebi", t:2, p:60, s:"industry", roles:[
    ["elegancia","Group Chief Executive Officer - Elegancia Contracting & Industries","executive","v"]]},
  {id:"sheikh_abdullah_bin_b", n:"Sheikh Abdullah bin Ali bin Saoud Al Thani", t:2, p:62, s:"education", roles:[
    ["qatar_leadership_centre","Vice Chairman and Managing Director","executive","v"]]},
  {id:"sultan_bin_rashid", n:"Sultan bin Rashid Al Khater", t:2, p:52, s:"education", roles:[
    ["qatar_leadership_centre","Board Member","board","v"]]},
  {id:"aisha_jassim_al", n:"Aisha Jassim Al Kuwari", t:2, p:52, s:"education", roles:[
    ["qatar_leadership_centre","Board Member","board","v"]]},
  {id:"maha_masoud_al", n:"Maha Masoud Al Marri", t:2, p:52, s:"education", roles:[
    ["cgb","Director of the Institute of Public Administration","executive","ns"],
    ["qatar_leadership_centre","Board Member","board","v"]]},
  {id:"abdullah_mohammed_khalifa", n:"Abdullah Mohammed Khalifa Al Binali", t:2, p:58, s:"education", roles:[
    ["qatar_leadership_centre","Director General","executive","ns"]]},
  {id:"abdulla_mohamed_al_b_b", n:"Abdulla Mohamed Al-Mahmoud", t:2, p:62, s:"materials", roles:[
    ["qatar_steel","Vice Chairman","board","v"]]},
  {id:"khalid_jaham_al", n:"Khalid Jaham Al-Kuwari", t:2, p:52, s:"materials", roles:[
    ["qatar_steel","Director","board","v"]]},
  {id:"adel_abdulla_al", n:"Adel Abdulla Al-Rumaihi", t:2, p:52, s:"materials", roles:[
    ["qatar_steel","Director","board","v"]]},
  {id:"haytham_abdulaziz_al", n:"Haytham Abdulaziz Al-Meer", t:2, p:52, s:"materials", roles:[
    ["qatar_steel","Director","board","v"]]},
  {id:"mohd_ali_ahmed", n:"Mohd Ali Ahmed Al-Mohammed", t:2, p:52, s:"materials", roles:[
    ["qatar_steel","Director","board","v"]]},
  {id:"issa_abdulsalam_abu", n:"Issa Abdulsalam Abu Issa", t:2, p:62, s:"conglomerate", roles:[
    ["lst_siis","Chairman & Managing Director","board","ns"]]},
  {id:"hussam_abdulsalam_abu", n:"Hussam Abdulsalam Abu Issa", t:2, p:62, s:"conglomerate", roles:[
    ["lst_siis","Co-Founder & Vice Chairman","board","ns"]]},
  {id:"khalid_al_jaber", n:"Khalid Al-Jaber", t:2, p:58, s:"education", roles:[
    ["me_council","Executive Director","executive","ns"]]},
  {id:"rashed_nasser_rashed", n:"Rashed Nasser Rashed Al Kaabi", t:2, p:62, s:"finance", roles:[
    ["islamic_grp","Chairman of the Board of Directors","board","ns"]]},
  {id:"mohammed_maali", n:"Mohammed Maali", t:2, p:60, s:"consumer_disc", roles:[
    ["al_attiya_motors","Chief Executive Officer","executive","ns"]]},
  {id:"saad_sabah_al", n:"Saad Sabah Al Kuwari", t:2, p:58, s:"tech", roles:[
    ["qai","Chief Operating Officer","executive","v"]]},
  {id:"nadine_el_masri", n:"Nadine El Masri", t:2, p:60, s:"education", roles:[
    ["me_council","Managing Director","executive","v"]]},
  {id:"sami_jboor", n:"Sami Jboor", t:2, p:58, s:"education", roles:[
    ["me_council","Finance Manager","executive","v"]]},
  {id:"suzanne_el_houssari", n:"Suzanne El Houssari", t:2, p:58, s:"education", roles:[
    ["me_council","Director of Communications","executive","v"]]},
  {id:"rashid_mohammed_al", n:"Rashid Mohammed Al-Naimi", t:2, p:60, s:"gov", roles:[
    ["qatar_social_work","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_jaitheen_al", n:"Abdullah Jaitheen Al Dosari", t:2, p:52, s:"gov", roles:[
    ["qatar_social_work","Board Member","board","v"]]},
  {id:"salem_saeed_al", n:"Salem Saeed Al Mohannadi", t:2, p:52, s:"gov", roles:[
    ["qatar_social_work","Board Member","board","v"]]},
  {id:"abdullah_mohammed_nasser", n:"Abdullah Mohammed Nasser Al Jafali Al Nuaimi", t:2, p:52, s:"sovereign", roles:[
    ["grsia_daman","Board Member","board","v"]]},
  {id:"fayez_faleh_al", n:"Fayez Faleh Al Shammari", t:2, p:52, s:"sovereign", roles:[
    ["grsia_daman","Board Member","board","v"]]},
  {id:"khalid_khalifa_al", n:"Khalid Khalifa Al-Jalahma", t:2, p:52, s:"materials", roles:[
    ["qapco","Board Director","board","v"]]},
  {id:"thomas_maurisse", n:"Thomas Maurisse", t:2, p:52, s:"materials", roles:[
    ["qapco","Board Director","board","v"]]},
  {id:"ahmed_ali_al", n:"Ahmed Ali Al Sayegh", t:2, p:60, s:"energy", roles:[
    ["dolphin_energy","Managing Director","executive","v"]]},
  {id:"suhail_mohamed_faraj", n:"Suhail Mohamed Faraj Al Mazrouei", t:2, p:52, s:"energy", roles:[
    ["dolphin_energy","Board Member","board","v"]]},
  {id:"samir_oumer", n:"Samir Oumer", t:2, p:52, s:"energy", roles:[
    ["dolphin_energy","Board Member","board","v"]]},
  {id:"mansoor_al_hamed", n:"Mansoor Al Hamed", t:2, p:52, s:"energy", roles:[
    ["dolphin_energy","Board Member","board","v"]]},
  {id:"naser_al_hajri", n:"Naser Al Hajri", t:2, p:52, s:"energy", roles:[
    ["dolphin_energy","Board Member","board","v"]]},
  {id:"zayed_al_mazrouei", n:"Zayed Al Mazrouei", t:2, p:52, s:"energy", roles:[
    ["dolphin_energy","Board Member","board","v"]]},
  {id:"ahmad_ali_al", n:"Ahmad Ali Al-Mawlawi", t:2, p:46, s:"energy", roles:[
    ["dolphin_energy","Deputy General Manager","executive","v"]]},
  {id:"rania_al_dhaheri", n:"Rania Al Dhaheri", t:2, p:58, s:"energy", roles:[
    ["dolphin_energy","Chief Financial Officer","executive","v"]]},
  {id:"jassim_al_jasmi", n:"Jassim Al Jasmi", t:2, p:58, s:"energy", roles:[
    ["dolphin_energy","Senior Vice President Technical Services Upstream","executive","v"]]},
  {id:"ateeq_al_mazrouei", n:"Ateeq Al Mazrouei", t:2, p:58, s:"energy", roles:[
    ["dolphin_energy","Senior Vice President Corporate Affairs","executive","v"]]},
  {id:"laurent_constanty", n:"Laurent Constanty", t:2, p:58, s:"energy", roles:[
    ["dolphin_energy","Senior Vice President HSE&S","executive","v"]]},
  {id:"mohsin_jagani", n:"Mohsin Jagani", t:2, p:58, s:"energy", roles:[
    ["dolphin_energy","Chief Internal Audit","executive","v"]]},
  {id:"ibrahim_ibrahim", n:"Ibrahim Ibrahim", t:2, p:62, s:"energy", roles:[
    ["al_attiyah_fdn","Vice Chairman of the Board of Trustees (–Dec 2026)","board","v","former:until Dec 2026"]]},
  {id:"ali_bin_ibrahim", n:"Ali bin Ibrahim Al-Naimi", t:2, p:52, s:"energy", roles:[
    ["al_attiyah_fdn","Board Member","board","v"]]},
  {id:"abdulaziz_bin_ahmed", n:"Abdulaziz bin Ahmed Al-Malki", t:2, p:52, s:"energy", roles:[
    ["al_attiyah_fdn","Board Member","board","v"]]},
  {id:"hamad_bin_rashid", n:"Hamad Bin Rashid Al-Mohannadi", t:2, p:52, s:"energy", roles:[
    ["al_attiyah_fdn","Board Member","board","v"]]},
  {id:"fahad_bin_hamad_b", n:"Fahad Bin Hamad Al-Mohannadi", t:2, p:52, s:"energy", roles:[
    ["al_attiyah_fdn","Board Member","board","v"]]},
  {id:"hassan_bin_rashid", n:"Hassan bin Rashid Al-Derham", t:2, p:52, s:"energy", roles:[
    ["al_attiyah_fdn","Board Member","board","v"]]},
  {id:"reda_ibrahim_ali", n:"Reda Ibrahim Ali", t:2, p:60, s:"energy", roles:[
    ["al_attiyah_fdn","Managing Director","executive","v"]]},
  {id:"howard_bevan", n:"Howard Bevan", t:2, p:52, s:"energy", roles:[
    ["al_attiyah_fdn","Secretary to the Board of Trustees","board","v"]]},
  {id:"thani_t_al", n:"Thani T. Al-Thani", t:2, p:60, s:"energy", roles:[
    ["oryx_gtl","Chief Executive Officer","executive","v"]]},
  {id:"thamer_al_kaabi", n:"Thamer Al-Kaabi", t:2, p:58, s:"energy", roles:[
    ["oryx_gtl","Chief Administration Officer","executive","v"]]},
  {id:"ali_al_mohannadi", n:"Ali Al-Mohannadi", t:2, p:58, s:"energy", roles:[
    ["oryx_gtl","Chief Engineering and Projects Officer","executive","v"]]},
  {id:"naem_lachman", n:"Naem Lachman", t:2, p:58, s:"energy", roles:[
    ["oryx_gtl","Chief Finance & Contracts Officer","executive","v"]]},
  {id:"anton_booysen", n:"Anton Booysen", t:2, p:58, s:"energy", roles:[
    ["oryx_gtl","Chief Operations Officer","executive","v"]]},
  {id:"mohamed_al_enazi", n:"Mohamed Al-Enazi", t:2, p:58, s:"energy", roles:[
    ["oryx_gtl","Chief Operational Excellence Officer","executive","v"]]},
  {id:"askhat_dairov", n:"Askhat Dairov", t:2, p:46, s:"energy", roles:[
    ["oryx_gtl","Head of Internal Audit","executive","v"]]},
  {id:"khalid_ibrahim_khalid", n:"Khalid Ibrahim Khalid", t:2, p:52, s:"energy", roles:[
    ["oryx_gtl","Board Secretary","board","v"]]},
  {id:"abdullah_fadhala_al", n:"Abdullah Fadhala Al Sulaiti", t:2, p:52, s:"energy", roles:[
    ["gulf_drilling_intl","Director","board","v"]]},
  {id:"rashid_ali_hussein", n:"Rashid Ali Hussein Al-Dosari", t:2, p:52, s:"energy", roles:[
    ["gulf_drilling_intl","Director","board","v"]]},
  {id:"marcus_barraclough", n:"Marcus Barraclough", t:2, p:60, s:"energy", roles:[
    ["gulf_drilling_intl","Chief Executive Officer","executive","v"]]},
  {id:"alok_jha", n:"Alok Jha", t:2, p:58, s:"energy", roles:[
    ["gulf_drilling_intl","Chief Operating Officer","executive","v"]]},
  {id:"rui_gomes", n:"Rui Gomes", t:2, p:58, s:"energy", roles:[
    ["gulf_drilling_intl","Chief Financial Officer","executive","v"]]},
  {id:"mohammed_al_mannai", n:"Mohammed Al Mannai", t:2, p:58, s:"energy", roles:[
    ["gulf_drilling_intl","Chief Shared Services Officer","executive","v"]]},
  {id:"omar_obregon", n:"Omar Obregon", t:2, p:58, s:"energy", roles:[
    ["gulf_drilling_intl","Chief Commercial Officer","executive","v"]]},
  {id:"abdullah_omar_al", n:"Abdullah Omar Al Dafaa", t:2, p:62, s:"materials", roles:[
    ["rloc","Deputy Chairman","board","v"],
    ["q_chem","Deputy Chairman","board","v"]]},
  {id:"bryan_canfield", n:"Bryan Canfield", t:2, p:52, s:"materials", roles:[
    ["rloc","Board Member","board","v"],
    ["q_chem","Board Member","board","v"]]},
  {id:"jay_bickett", n:"Jay Bickett", t:2, p:52, s:"materials", roles:[
    ["rloc","Board Member","board","v"],
    ["q_chem","Board Member","board","v"]]},
  {id:"amir_kabbej", n:"Amir Kabbej", t:2, p:52, s:"materials", roles:[
    ["q_chem","Board Member","board","v"]]},
  {id:"sheikh_faisal_bin_b", n:"Sheikh Faisal bin Jassim bin Mohamed Al Thani", t:2, p:52, s:"health", roles:[
    ["al_ahli_hospital","Board Member","board","v"]]},
  {id:"sheikh_ali_bin_b_b", n:"Sheikh Ali bin Abdulla bin Thani Al Thani", t:2, p:52, s:"health", roles:[
    ["al_ahli_hospital","Board Member","board","v"]]},
  {id:"khalid_abdulnoor_saifeldeen", n:"Khalid Abdulnoor Saifeldeen", t:2, p:52, s:"health", roles:[
    ["al_ahli_hospital","Independent Board Member","board","v"]]},
  {id:"jamal_abdulla_al", n:"Jamal Abdulla Al-Jamal", t:2, p:52, s:"health", roles:[
    ["lst_qisi","Chairman of the Board","board","ns"],
    ["al_ahli_hospital","Independent Board Member","board","v"]]},
  {id:"hemayan_al_kawari", n:"Hemayan Al-Kawari", t:2, p:52, s:"health", roles:[
    ["al_ahli_hospital","Independent Board Member","board","v"]]},
  {id:"jaber_rashid_al", n:"Jaber Rashid Al Nuaimi", t:2, p:58, s:"gov", roles:[
    ["wifaq_center","Executive Director","executive","ns"]]},
  {id:"sultan_bin_saad", n:"Sultan bin Saad bin Sultan Al Muraikhi", t:2, p:58, s:"gov", roles:[
    ["mofa_q","State Minister for Foreign Affairs","executive","v"],
    ["cabinet","Minister of State for Foreign Affairs","executive","v"]]},
  {id:"hamad_bin_nasser", n:"Hamad bin Nasser Al-Misnad", t:2, p:58, s:"gov", roles:[
    ["acta","President","executive","v"]]},
  {id:"hassan_bin_lahdan", n:"Hassan bin Lahdan Al Hassan Al Mohannadi", t:2, p:58, s:"gov", roles:[
    ["sjc","President of the Supreme Judiciary Council and President of the Court of Cassation","executive","v"]]},
  {id:"maryam_bint_abdullah", n:"Maryam bint Abdullah Al Attiyah", t:2, p:62, s:"gov", roles:[
    ["nhrc","Chairperson","board","v"]]},
  {id:"mohammed_bin_saif", n:"Mohammed bin Saif Al Kuwari", t:2, p:62, s:"gov", roles:[
    ["nhrc","Deputy Chairman","board","v"]]},
  {id:"sultan_bin_hassan", n:"Sultan bin Hassan Al-Jamali", t:2, p:58, s:"gov", roles:[
    ["nhrc","Secretary-General","executive","v"]]},
  {id:"omar_al_salihi", n:"Omar Al Salihi", t:2, p:52, s:"realestate", roles:[
    ["assets","Board Member","board","v"]]},
  {id:"abid_butt", n:"Abid Butt", t:2, p:52, s:"realestate", roles:[
    ["assets","Board Member","board","v"]]},
  {id:"mahmoud_abdelkhaliq", n:"Mahmoud Abdelkhaliq", t:2, p:58, s:"realestate", roles:[
    ["assets","Group Chief Financial Officer","executive","v"]]},
  {id:"besher_jannan", n:"Besher Jannan", t:2, p:58, s:"realestate", roles:[
    ["assets","Group Chief Delivery Officer","executive","v"]]},
  {id:"roy_khattar", n:"Roy Khattar", t:2, p:58, s:"realestate", roles:[
    ["assets","Group Chief Business Development Officer","executive","v"]]},
  {id:"izzat_husrieh", n:"Izzat Husrieh", t:2, p:58, s:"realestate", roles:[
    ["assets","Group Chief Customer Officer","executive","v"]]},
  {id:"thorsten_ries", n:"Thorsten Ries", t:2, p:60, s:"realestate", roles:[
    ["assets","Chief Executive Officer - Hospitality","executive","v"]]},
  {id:"rony_mourani", n:"Rony Mourani", t:2, p:60, s:"realestate", roles:[
    ["assets","Chief Executive Officer - Commercial, Residential and Education","executive","v"]]},
  {id:"amr_basiouny", n:"Amr Basiouny", t:2, p:60, s:"realestate", roles:[
    ["assets","Chief Executive Officer - Development","executive","v"]]},
  {id:"tariq_alsabbagh", n:"Tariq Alsabbagh", t:2, p:58, s:"sovereign", roles:[
    ["qatar_holding","General Counsel","executive","v"]]},
  {id:"ibrahim_ali_abdullah", n:"Ibrahim Ali Abdullah", t:2, p:58, s:"gov", roles:[
    ["acta","Director of Transparency","executive","ns"]]},
  {id:"amal_al_kuwari", n:"Amal Al Kuwari", t:2, p:58, s:"gov", roles:[
    ["acta","Director of Supervision and Development","executive","ns"]]},
  {id:"mohamed_bin_khalid", n:"Mohamed bin Khalid Al Sada", t:2, p:58, s:"gov", roles:[
    ["acta","Director of Legal Affairs Department","executive","ns"]]},
  {id:"mohd_mandani", n:"Mohd Mandani", t:2, p:52, s:"finance", roles:[
    ["alternatifbank","Board Member","board","v"]]},
  {id:"esin_aydinol", n:"Esin Aydinol", t:2, p:62, s:"finance", roles:[
    ["alternatifbank","Board Member and Chair of Credit Committee","board","v"]]},
  {id:"belma_ozmen", n:"Belma Ozmen", t:2, p:62, s:"finance", roles:[
    ["alternatifbank","Board Member and Chair of Audit and Compliance Committee","board","v"]]},
  {id:"bader_abdullah_al_b", n:"Bader Abdullah Al-Darwish Fakhroo", t:2, p:62, s:"conglomerate", roles:[
    ["darwish","Chairman and Managing Director","board","ns"]]},
  {id:"sheikh_jassim_bin_b_b_b", n:"Sheikh Jassim bin Hamad bin Jassim Al Thani", t:2, p:62, s:"finance", roles:[
    ["lst_bema","Chairman","board","ns"],
    ["qinvest","Chairman","board","ns"]]},
  {id:"hussain_abdulla", n:"Hussain Abdulla", t:2, p:60, s:"finance", roles:[
    ["qinvest","Co-Chief Executive Officer","executive","ns"]]},
  {id:"hussein_fakhreddine", n:"Hussein Fakhreddine", t:2, p:60, s:"finance", roles:[
    ["qinvest","Co-Chief Executive Officer","executive","ns"]]},
  {id:"mohammed_bin_nawaf", n:"Mohammed bin Nawaf Al Thani", t:2, p:62, s:"industry", roles:[
    ["lst_mkdm","Chairman","board","ns"]]},
  {id:"jassem_bin_nawaf", n:"Jassem bin Nawaf Al Thani", t:2, p:62, s:"industry", roles:[
    ["lst_mkdm","Deputy Chairman","board","ns"]]},
  {id:"ehab_naser", n:"Ehab Naser", t:2, p:60, s:"industry", roles:[
    ["lst_mkdm","Group Chief Executive Officer and Director","executive","ns"]]},
  {id:"tariq_bader_al", n:"Tariq Bader Al Sada", t:2, p:52, s:"industry", roles:[
    ["lst_mkdm","Non-Executive Director","board","ns"]]},
  {id:"saif_ali_al", n:"Saif Ali Al Kaabi", t:2, p:58, s:"gov", roles:[
    ["cgb","Director of Civil Service Affairs","executive","ns"]]},
  {id:"tamy_ahmed_ali", n:"Tamy Ahmed Ali Al Boutamy Al Binali", t:2, p:52, s:"gov", roles:[
    ["qfcra","Board Member","board","v"]]},
  {id:"hamad_ahmad_al", n:"Hamad Ahmad Al-Mulla", t:2, p:52, s:"gov", roles:[
    ["qfcra","Board Member","board","v"]]},
  {id:"jeffrey_carmichael", n:"Jeffrey Carmichael", t:2, p:52, s:"gov", roles:[
    ["qfcra","Board Member","board","v"]]},
  {id:"daniel_l_glaser", n:"Daniel L. Glaser", t:2, p:52, s:"gov", roles:[
    ["qfcra","Board Member","board","v"]]},
  {id:"sheikh_fahad_jabor", n:"Sheikh Fahad Jabor Al Thani", t:2, p:60, s:"gov", roles:[
    ["qfcra","Managing Director of Supervision and Authorisation","executive","v"]]},
  {id:"eisa_ahmed_abdulla", n:"Eisa Ahmed Abdulla", t:2, p:60, s:"gov", roles:[
    ["qfcra","Deputy Chief Executive Officer","executive","v"]]},
  {id:"fatma_abdulrahman_al", n:"Fatma Abdulrahman Al Meer", t:2, p:58, s:"gov", roles:[
    ["qfcra","Chief Financial Officer and Chief Operating Officer","executive","v"]]},
  {id:"farah_abdulrahman_al", n:"Farah Abdulrahman Al Muftah", t:2, p:60, s:"gov", roles:[
    ["qfcra","Managing Director, Policy, Legal and Enforcement","executive","v"]]},
  {id:"sascha_von_wolfersdorf", n:"Sascha Von Wolfersdorf", t:2, p:58, s:"industry", roles:[
    ["qacc","Catering Services Acting Senior Vice President","executive","v"]]},
  {id:"rashid_mohd_al", n:"Rashid Mohd Al-Fehaidi", t:2, p:62, s:"materials", roles:[
    ["qafac","Vice Chairman","board","v"]]},
  {id:"abdulaziz_khalil_al", n:"Abdulaziz Khalil Al-Meer", t:2, p:52, s:"materials", roles:[
    ["qafac","Director","board","v"]]},
  {id:"hamad_bin_ahmed", n:"Hamad bin Ahmed Al-Muhannadi", t:2, p:58, s:"gov", roles:[
    ["cabinet_secretariat","Secretary-General","executive","v"]]},
  {id:"ibrahim_bin_ali_b", n:"Ibrahim bin Ali Al-Muhannadi", t:2, p:58, s:"gov", roles:[
    ["cabinet_secretariat","Minister of State for Council of Ministers Affairs","executive","v"]]},
  {id:"abdulaziz_mubarak_al", n:"Abdulaziz Mubarak Al-Buainain", t:2, p:58, s:"gov", roles:[
    ["cabinet_secretariat","Assistant Secretary-General for Legislative Affairs","executive","ns"]]},
  {id:"khalifa_bin_issa", n:"Khalifa bin Issa bin Abdullah Al Kubaisi", t:2, p:58, s:"gov", roles:[
    ["msdf","Undersecretary","executive","ns"]]},
  {id:"fahd_mohammed_al", n:"Fahd Mohammed Al Khayarin", t:2, p:58, s:"gov", roles:[
    ["msdf","Assistant Undersecretary for Social Development Affairs","executive","ns"]]},
  {id:"sheikha_bint_jassim", n:"Sheikha bint Jassim Al Thani", t:2, p:58, s:"gov", roles:[
    ["msdf","Assistant Undersecretary for Family Affairs","executive","ns"]]},
  {id:"sheikh_hamad_bin_b_b_b", n:"Sheikh Hamad bin Khalifa bin Ahmed Al Thani", t:2, p:58, s:"gov", roles:[
    ["daam_fund","Member of the Board of Directors","board","v"],
    ["qfa","President","board","v"],
    ["msy","Minister of Sports and Youth","executive","v"]]},
  {id:"david_edwards", n:"David Edwards", t:2, p:58, s:"industry", roles:[
    ["qatar_executive","Executive Vice President, Qatar Executive","executive","v"]]},
  {id:"roberto_hlaca", n:"Roberto Hlaca", t:2, p:58, s:"industry", roles:[
    ["qatar_executive","Vice President, Sales, Marketing and Strategy, Qatar Executive","executive","v"]]},
  {id:"peter_resting", n:"Peter Resting", t:2, p:58, s:"industry", roles:[
    ["qatar_executive","Vice President, Flight Operations, Qatar Executive","executive","v"]]},
  {id:"steven_reynolds", n:"Steven Reynolds", t:2, p:58, s:"consumer_disc", roles:[
    ["discover_qatar","Senior Vice President, Discover Qatar","executive","v"]]},
  {id:"saeed_al_khayareen", n:"Saeed Al Khayareen", t:2, p:62, s:"finance", roles:[
    ["al_jazeera_finance","Chairman, Al Jazeera Finance Company","board","v"]]},
  {id:"amer_mohamed_al", n:"Amer Mohamed Al Jabri", t:2, p:60, s:"finance", roles:[
    ["al_jazeera_finance","Chief Executive Officer, Al Jazeera Finance Company","executive","v"]]},
  {id:"saud_al_attiyah", n:"Saud Al Attiyah", t:2, p:58, s:"finance", roles:[
    ["x2_ventures","Founder of X2 Ventures","executive","v"]]},
  {id:"maha_mohamad_al", n:"Maha Mohamad Al Sulaiti", t:2, p:60, s:"finance", roles:[
    ["qnbfs","Chief Executive Officer","executive","v"]]},
  {id:"faisal_abdul_wahed", n:"Faisal Abdul Wahed Al Hammadi", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_wdam","Chairman of the Board","board","v"]]},
  {id:"farhood_hadi_rashid", n:"Farhood Hadi Rashid Al Hajri", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_wdam","Managing Director","executive","v"]]},
  {id:"mohammed_ahmed_alasmakh", n:"Mohammed Ahmed Alasmakh", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_wdam","Independent Board Member","board","v"]]},
  {id:"abdulla_khalid_al", n:"Abdulla Khalid Al-Obaidan", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_wdam","Independent Board Member","board","v"]]},
  {id:"yousuf_ebrahim_al", n:"Yousuf Ebrahim Al-Mahmoud", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_wdam","Independent Board Member","board","v"]]},
  {id:"mehmet_murat_nursel", n:"Mehmet Murat Nursel", t:2, p:58, s:"industry", roles:[
    ["qas","Senior Vice President - Ground Handling","executive","v"]]},
  {id:"joseph_l_hooley", n:"Joseph L. Hooley", t:2, p:52, s:"energy", roles:[
    ["exxonmobil","Lead Director","board","v"]]},
  {id:"andrew_mackenzie", n:"Andrew Mackenzie", t:2, p:62, s:"energy", roles:[
    ["shell","Chair","board","v"]]},
  {id:"dick_boer", n:"Dick Boer", t:2, p:62, s:"energy", roles:[
    ["shell","Deputy Chair and Senior Independent Director","board","v"]]},
  {id:"james_shaw", n:"James Shaw", t:2, p:58, s:"education", roles:[
    ["northwestern_qatar","Associate Dean for Administration and Chief Operations Officer","executive","v"]]},
  {id:"zachary_wright", n:"Zachary Wright", t:2, p:58, s:"education", roles:[
    ["northwestern_qatar","Associate Dean for Faculty Affairs","executive","v"]]},
  {id:"s_venus_jin", n:"S. Venus Jin", t:2, p:58, s:"education", roles:[
    ["northwestern_qatar","Associate Dean for Education","executive","v"]]},
  {id:"mohamed_ali_al", n:"Mohamed Ali Al Ghaithani", t:2, p:60, s:"tech", roles:[
    ["lst_meza","Chief Executive Officer","executive","v"]]},
  {id:"abdulaziz_bin_mohammed", n:"Abdulaziz bin Mohammed bin Ahmed Al Emadi", t:2, p:58, s:"gov", roles:[
    ["state_audit_bureau","President of the State Audit Bureau","executive","v"]]},
  {id:"omar_ali_al", n:"Omar Ali Al Ansari", t:2, p:58, s:"tech", roles:[
    ["qrdi_council","Secretary General, QRDI Council","executive","v"]]},
  {id:"ahmed_bin_hassan", n:"Ahmed bin Hassan Al-Hammadi", t:2, p:58, s:"gov", roles:[
    ["mofa_q","Secretary-General of the Ministry of Foreign Affairs","executive","v"]]},
  {id:"majed_bin_mohammed", n:"Majed bin Mohammed Al Ansari", t:2, p:58, s:"gov", roles:[
    ["mofa_q","Adviser to the Prime Minister; Official Spokesperson for the Ministry of Foreign Affairs","executive","ns"]]},
  {id:"freddy_boey", n:"Freddy Boey", t:2, p:52, s:"education", roles:[
    ["hbku","Member, Board of Trustees","board","v"]]},
  {id:"thomas_f_hofmann", n:"Thomas F. Hofmann", t:2, p:52, s:"education", roles:[
    ["hbku","Member, Board of Trustees","board","v"]]},
  {id:"yousef_h_al", n:"Yousef H. Al-Ebraheem", t:2, p:52, s:"education", roles:[
    ["hbku","Member, Board of Trustees","board","v"]]},
  {id:"sheikh_ali_bin_b_b_b", n:"Sheikh Ali Bin Jabor Bin Mohammad Al Thani", t:2, p:52, s:"education", roles:[
    ["hbku","Member, Board of Trustees","board","v"]]},
  {id:"dominique_rossin", n:"Dominique Rossin", t:2, p:52, s:"education", roles:[
    ["hbku","Member, Board of Trustees","board","v"]]},
  {id:"mark_chaban", n:"Mark Chaban", t:2, p:52, s:"education", roles:[
    ["hbku","Member, Board of Trustees","board","v"]]},
  {id:"taha_a_kass", n:"Taha A. Kass-Hout", t:2, p:52, s:"education", roles:[
    ["hbku","Member, Board of Trustees","board","v"]]},
  {id:"ling_san", n:"Ling San", t:2, p:52, s:"education", roles:[
    ["hbku","Member, Board of Trustees","board","v"]]},
  {id:"soud_abdulaziz_al", n:"Soud Abdulaziz Al-Tamimi", t:2, p:58, s:"education", roles:[
    ["hbku","Member, Board of Trustees","board","v"],
    ["hbku","Vice President of Audit, Risk, and Compliance","executive","v"]]},
  {id:"eyad_ahmad_masad", n:"Eyad Ahmad Masad", t:2, p:58, s:"education", roles:[
    ["hbku","Vice President for Research","executive","v"]]},
  {id:"khalid_mubarak_al_b", n:"Khalid Mubarak Al-Hitmi", t:2, p:52, s:"materials", roles:[
    ["qafco","Board Member","board","v"]]},
  {id:"omar_fahad_al", n:"Omar Fahad Al-Qadi", t:2, p:58, s:"industry", roles:[
    ["barzan","Chief Commercial Officer","executive","v"]]},
  {id:"francois_bourienne", n:"Francois Bourienne", t:2, p:58, s:"industry", roles:[
    ["hia","Vice President Commercial","executive","ns"]]},
  {id:"sheikh_fahad_bin_b_b_b", n:"Sheikh Fahad bin Hamad bin Saud Al Abdulrahman Al Thani", t:2, p:58, s:"gov", roles:[
    ["state_audit_bureau","Deputy President of the State Audit Bureau (appointed by Amiri Decree No. 51 of 2021)","executive","v"]]},
  {id:"amir_berbi", n:"Amir Berbić", t:2, p:58, s:"education", roles:[
    ["vcuarts_qatar","Dean","executive","v"]]},
  {id:"michael_trick", n:"Michael Trick", t:2, p:58, s:"education", roles:[
    ["cmu_qatar","Dean","executive","v"]]},
  {id:"pablo_martin_de", n:"Pablo Martin de Holan", t:2, p:58, s:"education", roles:[
    ["hec_paris_qatar","Dean","executive","ns"]]},
  {id:"nitham_hindi", n:"Nitham Hindi", t:2, p:58, s:"education", roles:[
    ["lusail_university","President","executive","v"]]},
  {id:"amir_berbic", n:"Amir Berbic", t:2, p:58, s:"education", roles:[
    ["vcuarts_qatar","Dean of VCUarts Qatar","executive","v"]]},
  {id:"gina_giambattista", n:"Gina Giambattista", t:2, p:58, s:"education", roles:[
    ["vcuarts_qatar","Associate Dean for Administration, VCUarts Qatar","executive","v"]]},
  {id:"joshua_kobb", n:"Joshua Kobb", t:2, p:58, s:"education", roles:[
    ["hec_paris_qatar","Executive Director, Partnerships & Growth, HEC Paris in Qatar","executive","v"]]},
  {id:"khaled_harras", n:"Khaled Harras", t:2, p:58, s:"education", roles:[
    ["cmu_qatar","Senior Associate Dean for Faculty, Carnegie Mellon University in Qatar","executive","v"]]},
  {id:"dudley_reynolds", n:"Dudley Reynolds", t:2, p:58, s:"education", roles:[
    ["cmu_qatar","Senior Associate Dean for Education, Carnegie Mellon University in Qatar","executive","v"]]},
  {id:"jennifer_bruder", n:"Jennifer Bruder", t:2, p:58, s:"education", roles:[
    ["cmu_qatar","Associate Dean for Research, Carnegie Mellon University in Qatar","executive","v"]]},
  {id:"kira_dreher", n:"Kira Dreher", t:2, p:58, s:"education", roles:[
    ["cmu_qatar","Associate Dean for Community Excellence, Carnegie Mellon University in Qatar","executive","v"]]},
  {id:"fadhel_annan", n:"Fadhel Annan", t:2, p:58, s:"education", roles:[
    ["cmu_qatar","Associate Dean for Government and Corporate Affairs, Carnegie Mellon University in Qatar","executive","v"]]},
  {id:"dalia_atef_rehal", n:"Dalia Atef Rehal", t:2, p:58, s:"education", roles:[
    ["cmu_qatar","Associate Dean for Student Affairs, Carnegie Mellon University in Qatar","executive","v"]]},
  {id:"adam_fadlalla", n:"Adam Fadlalla", t:2, p:58, s:"education", roles:[
    ["lusail_university","Provost of Lusail University","executive","v"]]},
  {id:"fatma_almesleh", n:"Fatma Almesleh", t:2, p:58, s:"education", roles:[
    ["lusail_university","Vice President, Student Affairs, Lusail University","executive","v"]]},
  {id:"rashid_saeed", n:"Rashid Saeed", t:2, p:58, s:"education", roles:[
    ["lusail_university","Vice President, Scientific Research and Innovation, Lusail University","executive","v"]]},
  {id:"sharifa_noaman_al", n:"Sharifa Noaman Al Emadi", t:2, p:58, s:"gov", roles:[
    ["difi","Executive Director of Doha International Family Institute","executive","v"]]},
  {id:"hemyan_mansour_rashid", n:"Hemyan Mansour Rashid Al Khater", t:2, p:52, s:"finance", roles:[
    ["qnb","Independent Board Member","board","v"]]},
  {id:"hamad_othman_al", n:"Hamad Othman Al Duhaimi", t:2, p:58, s:"gov", roles:[
    ["civil_defence","Director-General of Civil Defence","executive","v"]]},
  {id:"ghanem_salem_al", n:"Ghanem Salem Al Nuaimi", t:2, p:58, s:"gov", roles:[
    ["civil_defence","Director of the Prevention Department","executive","v"]]},
  {id:"mohamed_bin_ali", n:"Mohamed bin Ali Al-Athba", t:2, p:62, s:"gov", roles:[
    ["cmc","Chairman","board","v"]]},
  {id:"khalid_bin_ibrahim", n:"Khalid bin Ibrahim Al Sulaiti", t:2, p:46, s:"gov", roles:[
    ["katara_foundation","General Manager","executive","v"]]},
  {id:"nawaf_ibrahim_al", n:"Nawaf Ibrahim Al Hamad Al Mana", t:2, p:62, s:"gov", roles:[
    ["qgosm","Chairman","board","v"]]},
  {id:"faleh_bin_mohammed", n:"Faleh bin Mohammed Al-Naemi", t:2, p:62, s:"comm", roles:[
    ["q_post","Chairman and Managing Director","board","ns"]]},
  {id:"hassan_jasim_al", n:"Hassan Jasim Al Sayed", t:2, p:60, s:"comm", roles:[
    ["q_post","Chief Executive Officer","executive","ns"]]},
  {id:"ahmad_hassan_al", n:"Ahmad Hassan Al-Obaidly", t:2, p:60, s:"industry", roles:[
    ["mowasalat","Acting Chief Executive Officer","executive","ns"]]},
  {id:"sheikh_saud_bin", n:"Sheikh Saud bin Abdulrahman bin Hassan Al Thani", t:2, p:62, s:"sovereign", roles:[
    ["daam_fund","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"abdullah_bin_eid", n:"Abdullah bin Eid Al Sulaiti", t:2, p:52, s:"sovereign", roles:[
    ["daam_fund","Member of the Board of Directors","board","v"]]},
  {id:"abdulrahman_bin_abdul", n:"Abdulrahman bin Abdul Latif Al Manaei", t:2, p:60, s:"sovereign", roles:[
    ["daam_fund","Chief Executive Officer","executive","v"]]},
  {id:"sheikh_dr_tamim", n:"Sheikh Dr. Tamim bin Mohammed Al Thani", t:2, p:52, s:"gov", roles:[
    ["qfa","Vice President","board","v"]]},
  {id:"mansoor_al_ansari", n:"Mansoor Al Ansari", t:2, p:58, s:"gov", roles:[
    ["qfa","Secretary General","executive","v"]]},
  {id:"sheikh_ali_bin_b_b_b_b", n:"Sheikh Ali bin Saud Al Thani", t:2, p:52, s:"gov", roles:[
    ["qfa","Member of the Executive Committee","board","v"]]},
  {id:"nasser_saeed_mohammed", n:"Nasser Saeed Mohammed Hamid Al Suwaidi", t:2, p:58, s:"industry", roles:[
    ["qcaa","President","executive","ns"]]},
  {id:"sheikh_mansoor_mohamed", n:"Sheikh Mansoor Mohamed J M Al-Thani", t:2, p:62, s:"consumer_stap", roles:[
    ["dandy","Chairman of the Board of Directors","board","v"]]},
  {id:"aimen_saba_azara", n:"Aimen Saba Azara", t:2, p:60, s:"finance", roles:[
    ["lst_qgri","Group Chief Executive Officer","executive","v"]]},
  {id:"sheikh_khalifa_jassim", n:"Sheikh Khalifa Jassim M J Al-Thani", t:2, p:52, s:"finance", roles:[
    ["lst_qgri","Board Member (non-independent, representing Middle East Business Development Company)","board","ns"]]},
  {id:"khalid_mohammed_asad", n:"Khalid Mohammed Asad Al-Emadi", t:2, p:60, s:"health", roles:[
    ["lst_mcgs","Chief Executive Officer","executive","ns"]]},
  {id:"jamal_abdulla_ahmad", n:"Jamal Abdulla Ahmad Al Jamal", t:2, p:62, s:"finance", roles:[
    ["lst_qisi","Chairman of the Board","board","ns"]]},
  {id:"sheikh_abdulrahman_bin_b_b_b", n:"Sheikh Abdulrahman bin Mohamed bin Jabor Al Thani", t:2, p:62, s:"materials", roles:[
    ["lst_qimd","Chairman","board","ns"]]},
  {id:"sheikh_abdulla_bin", n:"Sheikh Abdulla Bin Ahmed Al-Thani", t:2, p:62, s:"finance", roles:[
    ["lst_akhi","Chairman","board","v"]]},
  {id:"sheikh_tamim_bin_b_b", n:"Sheikh Tamim bin Hamad bin Jassim bin Jaber Al Thani", t:2, p:62, s:"finance", roles:[
    ["lst_qlmi","Chairman","board","ns"]]},
  {id:"abdulaziz_abdulla_al", n:"Abdulaziz Abdulla Al Mahmoud", t:2, p:62, s:"industry", roles:[
    ["lst_mfms","Chairman of the Board of Directors","board","ns"]]},
  {id:"mark_cooke", n:"Mark Cooke", t:2, p:60, s:"industry", roles:[
    ["lst_mfms","Chief Executive Officer","executive","ns"]]},
  {id:"sheikh_hamad_bin_b_b_b_b", n:"Sheikh Hamad bin Mohammed Al-Thani", t:2, p:60, s:"realestate", roles:[
    ["lst_mrds","Chief Executive Officer","executive","ns"]]},
  {id:"hamad_hassan_al", n:"Hamad Hassan Al Jamali", t:2, p:60, s:"finance", roles:[
    ["lst_nlcs","Chief Executive Officer","executive","ns"]]},
  {id:"alex_savva", n:"Alex Savva", t:2, p:60, s:"energy", roles:[
    ["golden_pass_lng","President and Chief Executive Officer","executive","v"]]},
  {id:"shawn_carsten", n:"Shawn Carsten", t:2, p:58, s:"energy", roles:[
    ["golden_pass_lng","Vice President of Finance and Chief Financial Officer","executive","v"]]},
  {id:"jeremy_horn", n:"Jeremy Horn", t:2, p:58, s:"energy", roles:[
    ["golden_pass_lng","Vice President of Operations","executive","v"]]},
  {id:"jeff_hammad", n:"Jeff Hammad", t:2, p:58, s:"energy", roles:[
    ["golden_pass_lng","Chief Commercial Officer","executive","ns"]]},
  {id:"tania_fares", n:"Tania Fares", t:2, p:52, s:"gov", roles:[
    ["qatar_crafts_council","Board Member","board","v"]]},
  {id:"jennie_rosen", n:"Jennie Rosen", t:2, p:52, s:"gov", roles:[
    ["qatar_crafts_council","Board Member","board","v"]]},
  {id:"sheikh_abdulaziz_bin_b", n:"Sheikh Abdulaziz bin Hamad Al Thani", t:2, p:52, s:"gov", roles:[
    ["qatar_crafts_council","Board Member","board","v"]]},
  {id:"ahmad_mohammed_al", n:"Ahmad Mohammed Al-Kuwari", t:2, p:60, s:"comm", roles:[
    ["qnbn","Chief Executive Officer","executive","v"]]},
  {id:"ghanim_nasser_al", n:"Ghanim Nasser Al Saadi", t:2, p:58, s:"finance", roles:[
    ["qatar_diamond_exchange","Director","executive","v"]]},
  {id:"jens_luehring", n:"Jens Luehring", t:2, p:60, s:"materials", roles:[
    ["basf_coatings","Chief Executive Officer (designate)","executive","v"]]},
  {id:"michael_pontzen", n:"Michael Pontzen", t:2, p:58, s:"materials", roles:[
    ["basf_coatings","Chief Financial Officer","executive","v"]]},
  {id:"ewout_van_jarwaarde", n:"Ewout van Jarwaarde", t:2, p:58, s:"materials", roles:[
    ["basf_coatings","Chief Transformation Officer","executive","v"]]},
  {id:"frank_naber", n:"Frank Naber", t:2, p:58, s:"materials", roles:[
    ["basf_coatings","Executive Vice President Surface Treatment","executive","v"]]},
  {id:"patrick_zhao", n:"Patrick Zhao", t:2, p:58, s:"materials", roles:[
    ["basf_coatings","Executive Vice President Mobility Coatings","executive","v"]]},
  {id:"steve_arndt", n:"Steve Arndt", t:2, p:58, s:"materials", roles:[
    ["basf_coatings","Executive Vice President Refinish Coatings","executive","v"]]},
  {id:"nils_lessmann", n:"Nils Lessmann", t:2, p:58, s:"materials", roles:[
    ["basf_coatings","Executive Vice President Operations Mobility/Refinish","executive","v"]]},
  {id:"vikram_sinha", n:"Vikram Sinha", t:2, p:60, s:"comm", roles:[
    ["indosat_ooredoo","President Director & CEO","executive","v"]]},
  {id:"nezar_patria", n:"Nezar Patria", t:2, p:52, s:"comm", roles:[
    ["indosat_ooredoo","President Commissioner","board","v"]]},
  {id:"ivan_bravo", n:"Ivan Bravo", t:2, p:58, s:"gov", roles:[
    ["aspire_zone","Director General - Aspire Academy","executive","v"]]},
  {id:"ali_salem_afifa", n:"Ali Salem Afifa", t:2, p:58, s:"gov", roles:[
    ["aspire_zone","Deputy Director General - Aspire Academy","executive","v"]]},
  {id:"badr_al_hay", n:"Badr Al-Hay", t:2, p:58, s:"gov", roles:[
    ["aspire_zone","Director of Education and Student Affairs - Aspire Academy","executive","v"]]},
  {id:"ali_sultan_fakhroo", n:"Ali Sultan Fakhroo", t:2, p:58, s:"gov", roles:[
    ["aspire_zone","Chief Corporate Services Officer - Aspire Academy","executive","v"]]},
  {id:"abdulla_nasser_al", n:"Abdulla Nasser Al Naemi", t:2, p:58, s:"gov", roles:[
    ["aspire_zone","Director General - Aspire Logistics","executive","v"]]},
  {id:"jassim_abdulrahman_al", n:"Jassim AbdulRahman Al Moftah", t:2, p:60, s:"finance", roles:[
    ["lst_dohi","Chief Executive Officer","executive","ns"]]},
  {id:"ali_al_abdul", n:"Ali Al Abdul Ghani", t:2, p:60, s:"finance", roles:[
    ["lst_qisi","Chief Executive Officer","executive","ns"]]},
  {id:"abdullah_bin_ali", n:"Abdullah bin Ali Al-Assiri", t:2, p:60, s:"finance", roles:[
    ["lst_akhi","Chief Executive Officer","executive","ns"]]},
  {id:"mubarak_bin_fraish", n:"Mubarak bin Fraish Al Salem", t:2, p:52, s:"gov", roles:[
    ["cmc","Vice President","board","v"]]},
  {id:"hamad_mohammed_al", n:"Hamad Mohammed Al Fahida", t:2, p:58, s:"comm", roles:[
    ["q_post","Chief Operating Officer","executive","v"]]},
  {id:"mohammed_al_hardan", n:"Mohammed Al-Hardan", t:2, p:62, s:"comm", roles:[
    ["qnbn","Vice Chairman","board","v"]]},
  {id:"nasser_rashid_al_b", n:"Nasser Rashid Al Misnad", t:2, p:60, s:"finance", roles:[
    ["lst_bema","Chief Executive Officer","executive","ns"]]},
  {id:"ghanim_al_ibrahim", n:"Ghanim Al-Ibrahim", t:2, p:62, s:"realestate", roles:[
    ["lst_mrds","Chairman of the Board of Directors","board","ns"]]},
  {id:"mohammed_bin_sultan", n:"Mohammed bin Sultan bin Mohammed Al Salmeen Al Suwaidi", t:2, p:58, s:"gov", roles:[
    ["mod_q","Commander of the Amiri Guard","executive","v"]]},
  {id:"mohammed_mubarak_al", n:"Mohammed Mubarak Al-Shahwani", t:2, p:58, s:"gov", roles:[
    ["mod_q","Commander of the Qatar Amiri Air Defence Forces","executive","ns"]]},
  {id:"abdullah_bin_hassan", n:"Abdullah bin Hassan Al-Sulaiti", t:2, p:58, s:"gov", roles:[
    ["mod_q","Commander of the Qatar Emiri Naval Forces","executive","ns"]]},
  {id:"hamad_bin_nasser_b", n:"Hamad bin Nasser bin Jassim Al Thani", t:2, p:62, s:"gov", roles:[
    ["qatar_charity","Chairman of the Board of Trustees","board","v"]]},
  {id:"yousef_al_kuwari", n:"Yousef Al-Kuwari", t:2, p:60, s:"gov", roles:[
    ["qatar_charity","Chief Executive Officer","executive","v"]]},
  {id:"mohammed_saad_al", n:"Mohammed Saad Al Kubaisi", t:2, p:60, s:"gov", roles:[
    ["education_above_all","Chief Executive Officer","executive","v"]]},
  {id:"osman_m_r", n:"Osman Ömür Tan", t:2, p:62, s:"finance", roles:[
    ["qnb_finansbank","General Manager (CEO) & Deputy Chairman of the Board","executive","v"]]},
  {id:"saleh_nofal", n:"Saleh Nofal", t:2, p:52, s:"finance", roles:[
    ["qnb_finansbank","Board Member","board","v"]]},
  {id:"ye_im_g", n:"Yeşim Güra", t:2, p:52, s:"finance", roles:[
    ["qnb_finansbank","Board Member","board","v"]]},
  {id:"essa_al_kaldari", n:"Essa Al Kaldari", t:2, p:60, s:"realestate", roles:[
    ["lusail_real_estate","Chief Executive Officer of Lusail Real Estate Development Company (until 2018)","executive","ns","former:until May 2018"]]},
  {id:"yousef_bin_ali", n:"Yousef bin Ali Al-Khater", t:2, p:62, s:"health", roles:[
    ["qatar_red_crescent","President and Chairman of the Board of Directors","board","ns"]]},
  {id:"ibrahim_bin_hashim", n:"Ibrahim bin Hashim Al-Sada", t:2, p:60, s:"health", roles:[
    ["qatar_red_crescent","Managing Director - Secretary-General","executive","ns"]]},
  {id:"abdul_latif_mohamed", n:"Abdul Latif Mohamed Al Jaidah", t:2, p:62, s:"tech", roles:[
    ["lst_tqes","Chairman of the Board of Directors","board","ns"]]},
  {id:"fahad_bin_hamad_b_b", n:"Fahad bin Hamad bin Saud Al-Thani", t:2, p:58, s:"gov", roles:[
    ["state_audit_bureau","Deputy President","executive","ns"]]},
  {id:"abdullah_mohammed_al_b", n:"Abdullah Mohammed Al Maliki", t:2, p:58, s:"gov", roles:[
    ["public_prosecution","First Attorney General and Director of the Judicial Inspection Department","executive","v"]]},
  {id:"loyan_farah", n:"Loyan Farah", t:2, p:60, s:"tech", roles:[
    ["dibsy","Chief Executive Officer and Co-Founder","executive","ns"]]},
  {id:"ahmed_isse", n:"Ahmed Isse", t:2, p:58, s:"tech", roles:[
    ["dibsy","Co-Founder","executive","ns"]]},
  {id:"anouar_el_mekki", n:"Anouar El Mekki", t:2, p:58, s:"tech", roles:[
    ["dibsy","Co-Founder","executive","ns"]]},
  {id:"ahmed_al_ahmad", n:"Ahmed Al Ahmad", t:2, p:58, s:"gov", roles:[
    ["ashghal","Director of Asset Affairs","executive","ns"]]},
  {id:"ma_n_alhamawi", n:"Ma'n Alhamawi", t:2, p:60, s:"consumer_disc", roles:[
    ["alfardan_automobiles","Chief Executive Officer","executive","ns"]]},
  {id:"saud_ali_al", n:"Saud Ali Al-Maadeed", t:2, p:58, s:"comm", roles:[
    ["qatar_media","Assistant Director, Qatar TV","executive","ns"]]},
  {id:"abdulrahman_abdullah_hassan", n:"Abdulrahman Abdullah Hassan Al Maliki", t:2, p:58, s:"gov", roles:[
    ["msy","Assistant Undersecretary for Sports Affairs","executive","ns"]]},
  {id:"ahmed_mohammed_al_b", n:"Ahmed Mohammed Al Harami", t:2, p:58, s:"gov", roles:[
    ["msy","Assistant Undersecretary for Youth Affairs","executive","ns"]]},
  {id:"bashar_al_waqfi", n:"Bashar Al Waqfi", t:2, p:60, s:"finance", roles:[
    ["alfardan_exchange","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_k_elmagarmid", n:"Ahmed K. Elmagarmid", t:2, p:58, s:"education", roles:[
    ["qcri","Executive Director","executive","v"]]},
  {id:"abdellatif_saoudi", n:"Abdellatif Saoudi", t:2, p:60, s:"education", roles:[
    ["qcri","Managing Director","executive","v"]]},
  {id:"karem_sakallah", n:"Karem Sakallah", t:2, p:58, s:"education", roles:[
    ["qcri","Chief Scientist","executive","v"]]},
  {id:"ayman_berjawi", n:"Ayman Berjawi", t:2, p:46, s:"consumer_disc", roles:[
    ["alfardan_automobiles","General Manager","executive","v"]]},
  {id:"philippe_haykal", n:"Philippe Haykal", t:2, p:58, s:"consumer_disc", roles:[
    ["alfardan_automobiles","Brand Manager (Rolls-Royce Motor Cars Doha)","executive","v"]]},
  {id:"mitesh_agrawal", n:"Mitesh Agrawal", t:2, p:60, s:"tech", roles:[
    ["positron_ai","Chief Executive Officer","executive","ns"]]},
  {id:"thomas_sohmers", n:"Thomas Sohmers", t:2, p:58, s:"tech", roles:[
    ["positron_ai","Chief Technology Officer and Co-Founder","executive","ns"]]},
  {id:"edward_kmett", n:"Edward Kmett", t:2, p:58, s:"tech", roles:[
    ["positron_ai","Chief Scientist and Co-Founder","executive","ns"]]},
  {id:"barrett_woodside", n:"Barrett Woodside", t:2, p:46, s:"tech", roles:[
    ["positron_ai","VP Sales and Business Development","executive","ns"]]},
  {id:"abdul_aziz_bin", n:"Abdul Aziz bin Falah Al Dosari", t:2, p:62, s:"comm", roles:[
    ["es_hailsat","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"khalid_neamalla_al", n:"Khalid Neamalla Al Hashmi", t:2, p:52, s:"comm", roles:[
    ["es_hailsat","Board Member","board","v"]]},
  {id:"zoubair_kachri", n:"Zoubair Kachri", t:2, p:58, s:"comm", roles:[
    ["es_hailsat","Vice President - Technical","executive","v"]]},
  {id:"maryam_alkuwari", n:"Maryam Alkuwari", t:2, p:58, s:"comm", roles:[
    ["es_hailsat","General Counsel and Board Secretary","executive","v"]]},
  {id:"mohamed_waleed_al", n:"Mohamed Waleed Al Sayed", t:2, p:58, s:"comm", roles:[
    ["es_hailsat","Acting Vice President - Commercial","executive","v"]]},
  {id:"waleed_al_saadi", n:"Waleed Al-Saadi", t:2, p:62, s:"industry", roles:[
    ["qdvc","Chairman of the Board of Directors","board","v"]]},
  {id:"patrick_kadri", n:"Patrick Kadri", t:2, p:62, s:"industry", roles:[
    ["qdvc","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"mohammed_al_marri", n:"Mohammed Al-Marri", t:2, p:52, s:"industry", roles:[
    ["qdvc","Board Member","board","v"]]},
  {id:"jean_jacques_favretto", n:"Jean-Jacques Favretto", t:2, p:52, s:"industry", roles:[
    ["qdvc","Board Member","board","v"]]},
  {id:"philippe_tavernier", n:"Philippe Tavernier", t:2, p:52, s:"industry", roles:[
    ["qdvc","Board Member","board","v"]]},
  {id:"toni_tannous", n:"Toni Tannous", t:2, p:52, s:"industry", roles:[
    ["qdvc","Board Secretary","board","v"]]},
  {id:"amr_wahid", n:"Amr Wahid", t:2, p:60, s:"industry", roles:[
    ["qdvc","Chief Executive Officer","executive","v"]]},
  {id:"abdul_rahman_al", n:"Abdul Rahman Al-Ansari", t:2, p:60, s:"materials", roles:[
    ["lst_qimd","Chief Executive Officer","executive","ns"]]},
  {id:"hassan_al_mulla", n:"Hassan Al Mulla", t:2, p:60, s:"gov", roles:[
    ["silatech","Chief Executive Officer","executive","ns"]]},
  {id:"abdul_rahman_abdul", n:"Abdul Rahman Abdul Jaleel Al-Abdul Ghani", t:2, p:62, s:"finance", roles:[
    ["lst_qisi","Deputy Chairman","board","ns"]]},
  {id:"hamad_mubarak_al", n:"Hamad Mubarak Al-Hajri", t:2, p:60, s:"finance", roles:[
    ["x2_ventures","Lead Investor of X2 Ventures (Founder & CEO of Snoonu Group)","executive","ns"]]},
  {id:"ahmed_aref", n:"Ahmed Aref", t:2, p:58, s:"gov", roles:[
    ["difi","Director, Family Research & Policy, DIFI","executive","v"]]},
  {id:"khalid_al_naama", n:"Khalid Al-Naama", t:2, p:58, s:"gov", roles:[
    ["difi","Director, Advocacy and Outreach, DIFI","executive","v"]]},
  {id:"monzer_abdel_samad", n:"Monzer Abdel Samad", t:2, p:46, s:"health", roles:[
    ["aba_medical","General Manager","executive","ns"]]},
  {id:"eyad_rashid", n:"Eyad Rashid", t:2, p:46, s:"industry", roles:[
    ["nbk_heavy_equip","General Manager","executive","ns"]]},
  {id:"ihab_el_feky", n:"Ihab El Feky", t:2, p:58, s:"industry", roles:[
    ["nbk_service_ctrs","Chief Operations Officer – Auto","executive","ns"]]},
  {id:"frank_zauner", n:"Frank Zauner", t:2, p:46, s:"consumer_disc", roles:[
    ["qatar_auto","General Manager","executive","ns"]]},
  {id:"fadi_lebbos", n:"Fadi Lebbos", t:2, p:46, s:"health", roles:[
    ["aba_medical","General Manager - Medical Division","executive","ns"]]},
  {id:"altug_okay", n:"Altug Okay", t:2, p:60, s:"industry", roles:[
    ["jaidah_heavy_equip","Managing Director","executive","ns"]]},
  {id:"erik_keskula", n:"Erik Keskula", t:2, p:60, s:"industry", roles:[
    ["urbacon","Chief Executive Officer, Qatar and International","executive","v"]]},
  {id:"nasser_bin_abdulrahman", n:"Nasser Bin Abdulrahman Al-Thani", t:2, p:62, s:"realestate", roles:[
    ["qetaifan_projects","Chairman & Managing Director of Qetaifan Projects LLC","executive","ns"]]},
  {id:"nasser_abdul_rahman", n:"Nasser Abdul Rahman Kamal", t:2, p:60, s:"industry", roles:[
    ["qpm","Chief Executive Officer of Qatar Project Management (QPM)","executive","ns"]]},
  {id:"abdul_sattar_al", n:"Abdul Sattar Al-Taie", t:2, p:58, s:"education", roles:[
    ["qnrf","Director","executive","ns"]]},
  {id:"abdulrehman_muftah_almuftah", n:"Abdulrehman Muftah Almuftah", t:2, p:62, s:"conglomerate", roles:[
    ["al_muftah","Chairman","executive","ns"]]},
  {id:"khalifa_abdulrahman_al", n:"Khalifa Abdulrahman Al Mannai", t:2, p:62, s:"conglomerate", roles:[
    ["teyseer","Chairman","executive","ns"]]},
  {id:"hussam_qasim", n:"Hussam Qasim", t:2, p:58, s:"sovereign", roles:[
    ["doha_investment","Director of Investments and Portfolio Management","executive","ns"]]},
  {id:"tareq_al_ansari", n:"Tareq Al-Ansari", t:2, p:58, s:"energy", roles:[
    ["qeeri","Executive Director","executive","v"]]},
  {id:"fahad_mohammed_al", n:"Fahad Mohammed Al Suwaidi", t:2, p:60, s:"finance", roles:[
    ["lst_qlmi","Chief Executive Officer","executive","ns"]]},
  {id:"c_sar_malav", n:"César Malavé", t:2, p:58, s:"education", roles:[
    ["tamu_qatar","Dean","executive","v"]]},
  {id:"noora_essa_al", n:"Noora Essa Al-Mannai", t:2, p:58, s:"education", roles:[
    ["sesri","Acting Director","executive","v"]]},
];

const OWNERSHIP = [
  ["qatar_holding","qia","wholly-owned direct investment subsidiary","v"],
  ["cabinet","qgov","governs under"],
  ["shura","qgov"],
  ["mofin","cabinet"],["mofa_q","cabinet"],["moi_q","cabinet"],["mod_q","cabinet"],
  ["moci","cabinet"],["mocit","cabinet"],["moph","cabinet"],
  ["momun_q","cabinet"],["mot_q","cabinet"],["moehe_q","cabinet"],["molsa_q","cabinet"],["moecc_q","cabinet"],
  ["qcb","qgov"],
  ["qfc","qgov"],
  ["qfz","cabinet"],
  ["qia","qgov"],
  ["qatariddiar","qia"],["hassad","qia"],["katarahosp","qia"],["qse","qia"],
  ["qnb","qia","50% shareholder"],
  ["qatarairways","qia","state owner"],
  ["hia","qatarairways","operated by (MATAR)"],
  ["qatarenergy","qgov","state owner"],
  ["qelng","qatarenergy"],
  ["nakilat","qatarenergy","affiliated / JV fleet","ns"],
  ["industriesqatar","qatarenergy","majority"],
  ["qafco","industriesqatar"],["qapco","industriesqatar"],["qatalum","industriesqatar","50% (with Hydro)","ns"],
  ["qewc","qatarenergy","strategic stake","ns"],
  ["nebras","qewc","majority"],
  ["kahramaa","qgov"],
  ["ooredoo","qia","state anchor shareholder","ns"],
  ["vodafoneqatar","qf","anchor shareholder","ns"],
  ["aljazeera","qgov","state-funded"],
  ["bein","qgov","state-linked","ns"],
  ["qm","qgov"],["qoc","qgov"],["qta","qgov"],
  ["qsi","qgov","state-linked sports fund","ns"],
  ["psg","qsi","owner"],
  ["scdl","qgov"],
  ["qf","qgov","state-chartered foundation","ns"],
  ["hbku","qf"],["sidra","qf"],["msheireb","qf"],
  ["qu","qgov"],
  ["hmc","moph"],
  ["mwani","qgov"],["qatarrail","qgov"],
  ["milaha","qgov","state stakes","ns"],
  ["barwa","qatariddiar","major shareholder","ns"],
  ["barzan","mod_q","defense investment arm"],
  ["baladna","pih","founded by PIH owners","ns"],
  ["aamal","alfaisal"],
  // — International North Field / LNG partners
  ["exxonmobil","qatarenergy","LNG partner"],
  ["shell","qatarenergy","LNG partner"],
  ["totalenergies","qatarenergy","North Field partner"],
  ["conocophillips","qatarenergy","North Field partner"],
  ["eni","qatarenergy","North Field partner"],
  ["sinopec","qatarenergy","North Field East stake"],
  ["cnpc","qatarenergy","North Field East stake"],
  ["lst_eres","qse","listed on QSE","ns"],
  ["masraf","qse","listed on QSE","ns"],
  ["lst_igrd","qse","listed on QSE","ns"],
  ["lst_dubk","qse","listed on QSE","ns"],
  ["lst_qiik","qse","listed on QSE","ns"],
  ["lst_mphc","qse","listed on QSE","ns"],
  ["lst_qfls","qse","listed on QSE","ns"],
  ["lst_abqk","qse","listed on QSE","ns"],
  ["lst_qamc","qse","listed on QSE","ns"],
  ["lst_qati","qse","listed on QSE","ns"],
  ["lst_zhcd","qse","listed on QSE","ns"],
  ["lst_giss","qse","listed on QSE","ns"],
  ["lst_qfbq","qse","listed on QSE","ns"],
  ["lst_mers","qse","listed on QSE","ns"],
  ["lst_qgri","qse","listed on QSE","ns"],
  ["lst_meza","qse","listed on QSE","ns"],
  ["lst_qigd","qse","listed on QSE","ns"],
  ["lst_qncd","qse","listed on QSE","ns"],
  ["lst_mcgs","qse","listed on QSE","ns"],
  ["lst_dohi","qse","listed on QSE","ns"],
  ["lst_gwcs","qse","listed on QSE","ns"],
  ["lst_qisi","qse","listed on QSE","ns"],
  ["lst_bema","qse","listed on QSE","ns"],
  ["lst_qimd","qse","listed on QSE","ns"],
  ["lst_siis","qse","listed on QSE","ns"],
  ["lst_akhi","qse","listed on QSE","ns"],
  ["lst_qlmi","qse","listed on QSE","ns"],
  ["lst_mfms","qse","listed on QSE","ns"],
  ["lst_mrds","qse","listed on QSE","ns"],
  ["lst_mhar","qse","listed on QSE","ns"],
  ["lst_nlcs","qse","listed on QSE","ns"],
  ["lst_mkdm","qse","listed on QSE","ns"],
  ["lst_dbis","qse","listed on QSE","ns"],
  ["lst_wdam","qse","listed on QSE","ns"],
  ["lst_wdam","hassad","minority shareholder (stake increased via Nov 2026 debt-to-equity capital restructuring)","ns"],
  ["lst_tqes","qse","listed on QSE","ns"],
  ["lst_qcfs","qse","listed on QSE","ns"],
  ["lst_qgmd","qse","listed on QSE","ns"],
  ["lst_ihgs","qse","listed on QSE","ns"],
  ["lst_falh","qse","listed on QSE","ns"],
  ["lst_qois","qse","listed on QSE","ns"],
  ["qatar_duty_free","qatarairways","subsidiary of Qatar Airways Group","v"],
  ["qas","qatarairways","wholly owned subsidiary","v"],
  ["qatar_executive","qatarairways","wholly owned subsidiary (private jets)","v"],
  ["al_maha_services","qatarairways","wholly owned subsidiary","v"],
  ["qr_cargo","qatarairways","wholly owned subsidiary","v"],
  ["discover_qatar","qatarairways","destination management subsidiary","v"],
  ["qacc","qatarairways","wholly owned subsidiary","v"],
  ["qafac","qatarenergy","50% joint venture","v"],
  ["oryx_gtl","qatarenergy","JV shareholder (with Sasol)","v"],
  ["laffan_refinery","qatarenergy","72% shareholder","v"],
  ["qstp","qf","part of Qatar Foundation R&D ecosystem","v"],
  ["mwani","qia","QIA portfolio company","v"],
  ["nebras","qia","QIA portfolio company","v"],
  ["lst_mphc","qatarenergy","founder and special shareholder","v"],
  ["gulf_helicopters","lst_giss","100% owned subsidiary","v"],
  ["moc_qatar","cabinet","government ministry","ns"],
  ["moj_qatar","cabinet","government ministry","ns"],
  ["grsia_daman","mofin","legal entity with direct budget under the Ministry of Finance","ns"],
  ["alrayan_investment","masraf","subsidiary","v"],
  ["north_oil","qatarenergy","JV between QatarEnergy (70%) and TotalEnergies (30%); operates Al Shaheen field","ns"],
  ["gulf_drilling_intl","lst_giss","wholly-owned subsidiary of (since May 2014)","ns"],
  ["muntajat","qatarenergy","subsidiary","ns"],
  ["qvc","lst_mphc","joint venture","v"],
  ["qatofin","qapco","joint venture","v"],
  ["doha_investment","qia","domestic investment subsidiary of QIA","v"],
  ["traffic_dept_qatar","moi_q","subsidiary of","v"],
  ["qe_renewables","qatarenergy","wholly-owned affiliate for renewable-energy investment","v"],
  ["ras_laffan_petrochem","qatarenergy","JV under construction (QatarEnergy 70% / Chevron Phillips Chemical 30%) — integrated polymers complex","v"],
  ["rloc","qatofin","JV — Q-Chem II 53.31% / Qatofin 45.69% / QatarEnergy 1%; operates ethylene cracker since 2010","v"],
  ["q_chem","lst_mphc","JV — MPHC 49% / Chevron Phillips Chemical International Qatar Holdings 49% / QatarEnergy 2%","v"],
  ["qnb_capital","qnb","wholly-owned subsidiary (investment banking & advisory arm; est. 2008)","v"],
  ["weill_cornell_qatar","qf","part of","ns"],
  ["georgetown_qatar","qf","part of","ns"],
  ["northwestern_qatar","qf","part of","ns"],
  ["qatar_natl_library","qf","part of","ns"],
  ["positron_ai","qia","portfolio","ns"],
  ["alternatifbank","cbq","subsidiary","ns"],
  ["aj_centre_studies","aljazeera","research_arm","v"],
  ["al_koot_insurance","lst_giss","wholly-owned subsidiary of","v"],
  ["qatar_biobank","qf","member of","v"],
  ["qatar_steel","industriesqatar","wholly owned subsidiary","v"],
  ["dolphin_energy","qatarenergy","subsidiary","ns"],
  ["qafco","qatarenergy","subsidiary","ns"],
  ["qapco","qatarenergy","subsidiary","ns"],
  ["gulf_helicopters","qatarenergy","subsidiary","ns"],
  ["wifaq_center","qatar_social_work","affiliated center of","ns"],
  ["qai","qia","wholly owned national AI company launched Dec 2025 to build, operate and invest in AI infrastructure in Qatar and abroad; chaired by Abdullah bin Hamad Al Misnad","v"],
  ["qatar_diamond_exchange","qfz","subsidiary","v"],
  ["qatar_crafts_council","qm","subsidiary","v"],
  ["elegancia","lst_igrd","subsidiary (100%)","ns"],
  ["basf_coatings","qia","co-investor in (via Carlyle-led consortium)","v"],
  ["qsalt","lst_mphc","new JV (MoU signed Sep 2024) to build a ~$275m industrial salt plant in Mesaieed; MPHC 40% / Qatar Industrial Manufacturing Co. 30% / Turkiye's Atlas Yatirim Planlama 30%; announced by QatarEnergy under its TAWTEEN localisation programme","v"],
  ["q_chem","qatarenergy","affiliate (via Mesaieed Petrochemical Holding)","v"],
  ["qinvest","qib","majority-owned subsidiary (65.6% per QIB's own disclosure)","v"],
  ["al_jazeera_finance","qib","affiliate (30% stake per QIB's own disclosure)","v"],
  ["assets","pih","subsidiary of Power International Holding","v"],
  ["qatarenergy_trading","qatarenergy","wholly-owned subsidiary","v"],
  ["qnbfs","qnb","subsidiary","v"],
  ["lst_bema","qib","associate","v"],
  ["lusail_real_estate","qatariddiar","subsidiary of","ns"],
  ["ras_bufontas_fz","qfz","operated by","v"],
  ["umm_alhoul_fz","qfz","operated by","ns"],
  ["vcuarts_qatar","qf","branch campus under","v"],
  ["hec_paris_qatar","qf","branch campus under","v"],
  ["cmu_qatar","qf","branch campus under","v"],
  ["difi","qf","member institution of","v"],
  ["competition_cmte","moci","regulates under","v"],
  ["q_post","mot_q","operates under","v"],
  ["qnbn","qia","combined under","v"],
  ["gbi","qia","combined under","v"],
  ["qfa","qoc","federation under","v"],
  ["qnrf","qf","research arm of","v"],
  ["civil_defence","moi_q","operates under","v"],
  ["golden_pass_lng","qatarenergy","joint venture","v"],
  ["indosat_ooredoo","ooredoo","indirect stake held via the Ooredoo Hutchison Asia Pte Ltd joint-holding company (a 50/50 JV with CK Hutchison) which is not yet its own node in the map","ns"],
  ["qewc","qatar_holding","major_shareholder_~28pct","ns"],
  ["qnb_finansbank","qnb","subsidiary","v"],
  ["alfardan_automobiles","alfardan","Alfardan Group automotive division; BMW Group distributor in Qatar since 1996","ns"],
  ["alfardan_jewellery","alfardan","Alfardan Group's founding jewellery and watches business (est. 1954)","ns"],
  ["alfardan_exchange","alfardan","Alfardan Group currency-exchange house; Qatar's first exchange house (est. 1971)","ns"],
  ["jaidah_motors","al_jaidah","Jaidah Group automotive arm; Chevrolet/Hyundai/Genesis distributor in Qatar","ns"],
  ["jaidah_energy","al_jaidah","Jaidah Group oil & gas services arm (mechanical/instrumentation","ns"],
  ["qcri","hbku","research institute operated within HBKU","v"],
  ["qdvc","qatariddiar","jv","ns"],
  ["qpm","barwa","subsidiary","ns"],
  ["es_hailsat","qia","subsidiary","ns"],
  ["al_jazi_real","alfaisal","subsidiary of Al Faisal Holding","ns"],
  ["al_farman_investment","alfaisal","subsidiary of Al Faisal Holding","ns"],
  ["intl_financial_sec","alfaisal","subsidiary of Al Faisal Holding","ns"],
  ["ucc","pih","subsidiary","v"],
  ["aura","pih","subsidiary","ns"],
  ["artic","alfaisal","subsidiary","ns"],
  ["jaidah_heavy_equip","al_jaidah","subsidiary","ns"],
  ["aba_medical","ali_bin_ali","subsidiary","v"],
  ["nbk_heavy_equip","nbk","subsidiary","ns"],
  ["nbk_service_ctrs","nbk","subsidiary","ns"],
  ["qatar_auto","nbk","subsidiary","ns"],
  ["urbacon","ucc","subsidiary","ns"],
  ["aswaq","hassad","wholly owned subsidiary; established by Hassad to manage Qatar's central markets","v"],
  ["mahaseel","hassad","subsidiary established end-2018 to market local farm produce on Hassad's behalf","v"],
  ["hassad_qatar","hassad","wholly owned subsidiary; largest local fodder/feed supplier in Qatar","v"],
  ["qetaifan_projects","katarahosp","subsidiary launched by Katara Hospitality to develop Qetaifan Island North","v"],
  ["qbri","hbku","specialized research institute","v"],
  ["qeeri","hbku","specialized research institute","v"],
  ["sesri","qu","institute under","v"],
];

const FAMILY = [
  ["hamad_bk","tamim","father–son"],
  ["hamad_bk","moza","spouses"],
  ["moza","tamim","mother–son"],
  ["moza","jassim_bh","mother–son"],
  ["moza","joaan","mother–son"],
  ["moza","mayassa","mother–daughter"],
  ["moza","hind","mother–daughter"],
  ["tamim","jassim_bh","brothers"],
  ["tamim","joaan","brothers"],
  ["tamim","khalifa_moi","brothers"],
  ["tamim","mayassa","siblings"],
  ["tamim","hind","siblings"],
  ["tamim","abdullah_dep","brothers (half)"],
  ["tamim","mbar","kin (Al Thani)"],
];

const AKA = {
  jassim_bin_seif:["Jassim bin Saif Al Sulaiti"],
  qatar_holding:["Qatar Holding","QH"],
  al_muftah:["Almuftah Group"],
  abdulrahman_bin_muftah:["Abdulrehman Muftah Almuftah"],
  saoud_diwan:["Sheikh Saoud bin Abdulrahman bin Hassan bin Ali Al Thani"],
  mbhh:["Mohammed Bin Hamad Holding","MBH Holding"],
  ahmad_helal_al_b:["Eng. Ahmed Hilal Al Mohannadi","Ahmed Hilal Al Mohannadi"],
  moi_q:["Interior Ministry"],
  moph:["Qatar Health Ministry"],
  tamim_bin_hamad:["Hamad University for Military and Technology"],
  udst:["Doha for Science and Technology"],
  lst_qati:["QATI","QIC","Qatar Insurance Group"],
  masraf:["Al Rayan Bank","MARK","AlRayan Bank"],
  qewc:["Qatar Electricity & Water Co","QEWC"],
  qdb:["Qatar Development"],
  tamim:["Tamim bin Hamad","Emir Tamim","Emir of Qatar"],
  hamad_bk:["Hamad bin Khalifa","Father Emir"],
  moza:["Sheikha Moza","Moza bint Nasser"],
  mbar:["Mohammed bin Abdulrahman","Sheikh Mohammed bin Abdulrahman","MBAR"],
  alkaabi:["Saad Al-Kaabi","Saad Al Kaabi","Al-Kaabi"],
  khelaifi:["Nasser Al-Khelaifi","Al-Khelaifi","Nasser Al Khelaifi"],
  alkuwari_fin:["Ali Al Kuwari","Ali Al-Kuwari"],
  qia:["Qatar Investment Authority","Qatar Investment"],
  qatarenergy:["Qatar Energy","Qatar Petroleum"],
  qnb:["Qatar National Bank"],
  qf:["Qatar Foundation","Education City"],
  aljazeera:["Al Jazeera","Al-Jazeera"],
  qatarairways:["Qatar Airways"],
  qelng:["Qatargas"],
  industriesqatar:["Industries Qatar","IQ"],
  mohannadi_lng:["Ahmed Al Mohannadi","Ahmed Hilal Al Mohannadi"],
  hamad_talal_diar:["Hamad bin Talal Al Thani","Sheikh Hamad bin Talal"],
  ghanim_shura:["Hassan Al Ghanim","Hassan bin Abdullah Al-Ghanim"],
  alkuwari_msheireb:["Ali Al Kuwari (Msheireb)","Ali Al Kuwairi"],
  altheyab_km:["Abdulla Al-Theyab","Abdullah bin Ali Al Theyab"],
  qafco:["Qatar Fertiliser Company","Qatar Fertilizer Company"],
  kahramaa:["Qatar General Electricity & Water Corporation","QGEWC"],
  qse:["Qatar Stock Exchange","QE"],
  hbku:["Hamad Bin Khalifa University"],
  msheireb:["Msheireb Properties","Msheireb Downtown Doha"],
  qatar_duty_free:["QDF"],
  invest_qatar:["Investment Promotion Agency Qatar"],
  ashghal:["Public Works Authority"],
  qdb:["Qatar Industrial Development Bank"],
  manateq:["Economic Zones Company"],
  gulf_helicopters:["GHC","Gulf Helicopters Company"],
  cra_qatar:["CRA"],
  moc_qatar:["MOC"],
  psa_qatar:["PSA"],
  public_prosecution:["QPP"],
  qatar_chamber:["QCCI"],
  gac_qatar:["GAC"],
  moj_qatar:["MOJ","Justice Ministry"],
  ncsa_qatar:["NCSA"],
  grsia_daman:["GRSIA","Daman"],
  gen_tax_authority:["GTA"],
  alrayan_investment:["ARI"],
  north_oil:["NOC"],
  gulf_drilling_intl:["GDI"],
  acrps_doha_inst:["ACRPS","Doha Institute"],
  al_shamlan_hldg:["MSS Holding"],
  ali_bin_ali:["ABA Holding","Ali Bin Ali Group"],
  al_attiya_motors:["AMTC"],
  qatar_media:["QMC","Qatar General Broadcasting and Television Corporation"],
  traffic_dept_qatar:["GDT","Traffic Department"],
  phcc_qatar:["PHCC","Qatar"],
  qatar_awqaf_ministry:["AWQAFM","Qatar"],
  qe_renewables:["QERS"],
  teyseer:["Teyseer Holding"],
  nbk:["Nasser Bin Khaled and Sons Holdings","NBK Automobiles"],
  weill_cornell_qatar:["WCM-Q"],
  georgetown_qatar:["GU-Q"],
  northwestern_qatar:["NU-Q"],
  qatar_natl_library:["QNL"],
  dar_al_sharq:["Al Sharq Media"],
  alternatifbank:["Alternatif Bank"],
  community_college:["CCQ"],
  aj_centre_studies:["AJCS"],
  al_raya:["Raya"],
  aspetar:["Aspetar Orthopaedic and Sports Medicine Hospital"],
  al_koot_insurance:["Al Koot"],
  qatar_steel:["QASCO"],
  insead:["European Institute of Business Administration"],
  buzwair:["Buzwair Industrial Gases"],
  qatar_social_work:["QFSW","Qatar Foundation for Social Work"],
  wifaq_center:["Wifaq Centre","Wifaq Family Counseling Center"],
  lst_qiik:["QIIB","Qatar International Islamic Bank (QIIB)","Qatar International Islamic Bank"],
  islamic_grp:["IHG Qatar"],
  qatar_diamond_exchange:["QDE"],
  qatar_leadership_centre:["QLC"],
  qatar_crafts_council:["Qatar Fashion & Crafts Council"],
  al_rayyan_tv:["Alrayyan TV","Al Rayyan Media"],
  me_council:["MECouncil"],
  basf_coatings:["Carlyle/QIA venture"],
  al_attiyah_fdn:["Al-Attiyah Foundation","ABHA Foundation"],
  al_jazeera_finance:["Al Jazeera Finance Tamweel"],
  cgb:["CSGDB"],
  qatarenergy_trading:["QP Trading"],
  cabinet_secretariat:["GSCM","Cabinet's General Secretariat"],
  state_audit_bureau:["SAB","Diwan al-Muhasaba"],
  qrdi_council:["QRDI"],
  lusail_real_estate:["LREDC"],
  vcuarts_qatar:["Virginia Commonwealth University Qatar","VCU Qatar"],
  hec_paris_qatar:["HEC Qatar"],
  cmu_qatar:["CMU-Q"],
  lusail_university:["LU"],
  katara_foundation:["Katara"],
  daam_fund:["DAAM","Social and Sports Contribution Fund"],
  qgosm:["Qatar General Organization for Standardization"],
  competition_cmte:["Competition Protection Department"],
  q_post:["Qatar Post"],
  mowasalat:["Karwa"],
  aspire_zone:["AZF"],
  civil_defence:["GDCD","Civil Defence Qatar"],
  dandy:["DNDY"],
  indosat_ooredoo:["Indosat","IOH"],
  food_safety_auth:["GAFS"],
  qatar_charity:["Qatar Charitable Society"],
  education_above_all:["EAA","EAA Foundation"],
  qatar_red_crescent:["QRCS"],
  qnb_finansbank:["Finansbank","QNBFB"],
  jaidah_motors:["JMTC"],
  jaidah_energy:["ns"],
  al_jaidah:["Jaidah Group"],
  es_hailsat:["Qatar Satellite Company"],
  aura:["AURA Lifestyle"],
  jaidah_heavy_equip:["Jaidah Equipment"],
  nbk_service_ctrs:["NBK Bosch"],
  qatar_auto:["QAC"],
  aswaq:["Aswaq for Food Facilities Management"],
  mahaseel:["Mahaseel for Marketing and Agricultural Services"],
  tamu_qatar:["TAMUQ"],
};
