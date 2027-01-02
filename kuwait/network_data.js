/* ================================================================
   KUWAIT POWER NETWORK — DATASET (V1 backbone)
   "v" established public fact · "ns" needs source check.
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
  {id:"kwgov",     n:"Amiri Diwan of Kuwait (Al Sabah)", s:"gov", t:0, p:100, short:"Amiri Diwan"},
  {id:"cabinet_kw", n:"Council of Ministers",        s:"gov", t:0, p:86, short:"Cabinet"},
  {id:"mof_kw",    n:"Ministry of Finance",          s:"gov", t:1, p:80, short:"MoF"},
  {id:"mofa_kw",   n:"Ministry of Foreign Affairs",  s:"gov", t:1, p:78, short:"MoFA"},
  {id:"moo_kw",    n:"Ministry of Oil",              s:"energy", t:1, p:80, short:"MoO"},
  {id:"moci_kw",   n:"Ministry of Commerce & Industry", s:"gov", t:1, p:72, short:"MoCI"},
  {id:"moinfo_kw", n:"Ministry of Information & Culture", s:"gov", t:1, p:64, short:"MoInfo"},
  {id:"mopw_kw",   n:"Ministry of Public Works",      s:"gov", t:1, p:66, short:"MoPW"},
  {id:"kwmun",     n:"Kuwait Municipality",           s:"gov", t:1, p:64, short:"Kuwait Municipality"},
  {id:"cbk",       n:"Central Bank of Kuwait",       s:"finance", t:1, p:78, short:"CBK"},
  {id:"kia",       n:"Kuwait Investment Authority",  s:"sovereign", t:1, p:92, short:"KIA"},
  {id:"kpc",       n:"Kuwait Petroleum Corporation", s:"energy", t:1, p:88, short:"KPC"},
  {id:"koc",       n:"Kuwait Oil Company",           s:"energy", t:2, p:74, short:"KOC"},
  {id:"knpc",      n:"KNPC (refining)",              s:"energy", t:2, p:68, short:"KNPC"},
  {id:"kufpec",    n:"KUFPEC (international E&P)",   s:"energy", t:2, p:62, short:"KUFPEC"},
  {id:"nbk",       n:"National Bank of Kuwait",      s:"finance", t:1, p:80, short:"NBK"},
  {id:"kfh",       n:"Kuwait Finance House",         s:"finance", t:1, p:78, short:"KFH"},
  {id:"gulfbank",  n:"Gulf Bank",                    s:"finance", t:2, p:60, short:"Gulf Bank"},
  {id:"boursa",    n:"Boursa Kuwait",                s:"finance", t:2, p:62, short:"Boursa"},
  {id:"zain",      n:"Zain Group",                   s:"comm", t:1, p:74, short:"Zain"},
  {id:"agility",   n:"Agility / Agility Global",     s:"industry", t:1, p:72, short:"Agility"},
  {id:"kuwaitairways", n:"Kuwait Airways",           s:"industry", t:2, p:62, short:"Kuwait Airways"},
  {id:"jazeera",   n:"Jazeera Airways",              s:"industry", t:2, p:60, short:"Jazeera Airways"},
  {id:"equate",    n:"EQUATE Petrochemicals",        s:"materials", t:2, p:66, short:"EQUATE"},
  {id:"mezzan",    n:"Mezzan Holding",               s:"consumer_stap", t:2, p:60, short:"Mezzan"},
  {id:"daralshifa", n:"Dar Al Shifa Hospital",       s:"health", t:2, p:56, short:"Dar Al Shifa"},
  {id:"knet",      n:"KNET (payments network)",      s:"tech", t:2, p:60, short:"KNET"},
  {id:"shamalazzour", n:"Shamal Az-Zour Al-Oula (IWPP)", s:"utilities", t:2, p:58, short:"Az-Zour"},
  {id:"mabanee",   n:"Mabanee (The Avenues)",        s:"realestate", t:2, p:64, short:"Mabanee"},
  {id:"alshaya",   n:"Alshaya Group",                s:"consumer_disc", t:3, p:72, short:"Alshaya"},
  {id:"alghanim",  n:"Alghanim Industries",          s:"conglomerate", t:3, p:68, short:"Alghanim"},
  {id:"kharafi",   n:"M.A. Kharafi & Sons",          s:"conglomerate", t:3, p:66, short:"Al Kharafi"},
  {id:"alsayer",   n:"Al Sayer Group",               s:"conglomerate", t:3, p:58, short:"Al Sayer"},
  {id:"kipco",     n:"KIPCO",                        s:"sovereign", t:2, p:66, short:"KIPCO"},
  {id:"lst_abk", n:"Al Ahli Bank of Kuwait K.S.C.P.", s:"finance", t:2, p:62, short:"ABK"},
  {id:"lst_kib", n:"Kuwait International Bank", s:"finance", t:2, p:58, short:"KIB"},
  {id:"lst_burg", n:"Burgan Bank K.P.S.C.", s:"finance", t:2, p:64, short:"Burgan Bank"},
  {id:"lst_boubyan", n:"Boubyan Bank K.S.C.P.", s:"finance", t:2, p:64, short:"Boubyan Bank"},
  {id:"lst_ifa", n:"International Financial Advisors Holding", s:"finance", t:2, p:50, short:"IFA"},
  {id:"lst_ninv", n:"National Investments Co", s:"finance", t:2, p:56, short:"NINV"},
  {id:"lst_arzan", n:"Arzan Financial Group for Financing and Investment K.P.S.C.", s:"finance", t:2, p:53, short:"ARZAN"},
  {id:"lst_aayan", n:"Aayan Leasing and Investment", s:"finance", t:2, p:60, short:"AAYAN"},
  {id:"lst_kre", n:"Kuwait Real Estate Co KSC", s:"realestate", t:2, p:58, short:"KRE"},
  {id:"lst_urc", n:"United Real Estate K.S.C", s:"realestate", t:2, p:61, short:"URC"},
  {id:"lst_sre", n:"Salhia Real Estate Company K.S.C.P.", s:"realestate", t:2, p:56, short:"Salhia Real Estate"},
  {id:"lst_altijaria", n:"The Commercial Real Estate Company K.S.C.", s:"realestate", t:2, p:56, short:"Al Tijaria"},
  {id:"lst_nind", n:"National Industries Group Holding", s:"finance", t:2, p:64, short:"NIND"},
  {id:"lst_cable", n:"Gulf Cables and Electrical Industries Group Co. K.S.C.P", s:"industry", t:2, p:54, short:"Gulf Cables"},
  {id:"lst_ship", n:"Heavy Engineering Industries and Shipbuilding", s:"industry", t:2, p:60, short:"HEISCO"},
  {id:"lst_bpcc", n:"Boubyan Petrochemical Company K.S.C.P.", s:"materials", t:2, p:58, short:"Boubyan Petrochem"},
  {id:"lst_humansoft", n:"Human Soft Holding", s:"industry", t:2, p:58, short:"Human Soft Hldg"},
  {id:"lst_ifahr", n:"IFA Hotels and Resorts", s:"consumer_disc", t:2, p:54, short:"IFAHR"},
  {id:"lst_cgc", n:"Combined Group Contracting KSCP", s:"industry", t:2, p:58, short:"CGC"},
  {id:"lst_oulafuel", n:"Oula Fuel Marketing Company K.S.C.P.", s:"consumer_disc", t:2, p:62, short:"Oula Fuel"},
  {id:"lst_gfh", n:"GFH Bank B.S.C.", s:"finance", t:2, p:60, short:"GFH Bank B.S.C."},
  {id:"lst_warbabank", n:"Warba Bank K.S.C.P.", s:"finance", t:2, p:60, short:"Warba Bank"},
  {id:"lst_stc", n:"Kuwait Telecommunications Company K.S.C.P. (stc)", s:"comm", t:2, p:60, short:"stc Kuwait"},
  {id:"lst_integrated", n:"Integrated Holding Co KSC", s:"industry", t:2, p:50, short:"INTEGRATED"},
  {id:"lst_beyout", n:"Beyout Holding Company K.P.S.C", s:"finance", t:2, p:56, short:"Beyout Holding"},
  {id:"lst_alftaqa", n:"Action Energy Company K.S.C.P", s:"energy", t:2, p:58, short:"ALFTAQA"},
  {id:"lst_trolley", n:"Trolley General Trading Company K.S.C.P", s:"consumer_disc", t:2, p:58, short:"TROLLEY"},
  {id:"lst_cbk", n:"Commercial Bank of Kuwait (Al-Tijari)", s:"finance", t:2, p:62, short:"Al-Tijari"},
  {id:"lst_facil", n:"Commercial Facilities Co S.A.K", s:"finance", t:2, p:58, short:"FACIL"},
  {id:"lst_coast", n:"Coast Investment and Development", s:"finance", t:2, p:50, short:"COAST"},
  {id:"lst_sech", n:"The Securities House K.S.C", s:"finance", t:2, p:55, short:"SECH"},
  {id:"lst_markaz", n:"Kuwait Financial Centre", s:"finance", t:2, p:60, short:"Markaz"},
  {id:"lst_kmefic", n:"Kuwait and Middle East Financial Investment Company K.S.C.P.", s:"finance", t:2, p:54, short:"KMEFIC"},
  {id:"lst_alola", n:"First Investment", s:"finance", t:2, p:50, short:"First Investment"},
  {id:"lst_gih", n:"Gulf Investment House", s:"finance", t:2, p:58, short:"GIH"},
  {id:"lst_bayaninv", n:"Bayan Investment Holding Co.", s:"finance", t:2, p:50, short:"BAYANINV"},
  {id:"lst_osoul", n:"Osoul Investment", s:"finance", t:2, p:50, short:"Osoul Investment"},
  {id:"lst_kfic", n:"KFIC Invest K.S.C.P", s:"finance", t:2, p:56, short:"KFIC Invest K.S.C.P"},
  {id:"lst_kamco", n:"KAMCO Investment", s:"finance", t:2, p:66, short:"KAMCO Invest"},
  {id:"lst_nih", n:"National International Holding K.S.C", s:"finance", t:2, p:50, short:"NIH"},
  {id:"lst_unicap", n:"Unicap Investment and Finance", s:"finance", t:2, p:50, short:"UNICAP"},
  {id:"lst_madar", n:"Al Madar Kuwait Holding Co.", s:"finance", t:2, p:50, short:"MADAR"},
  {id:"lst_aldeera", n:"Al Deera Holding", s:"finance", t:2, p:50, short:"Al Deera Holding"},
  {id:"lst_alsafat", n:"Al Safat Investment Company K.S.C.C", s:"finance", t:2, p:50, short:"ALSAFAT"},
  {id:"lst_ekttitab", n:"Ekttitab Holding", s:"finance", t:2, p:50, short:"Ekttitab Holding"},
  {id:"lst_sokouk", n:"Sokouk Holding", s:"realestate", t:2, p:50, short:"Sokouk Holding"},
  {id:"lst_noor", n:"Noor Financial Investment Co", s:"finance", t:2, p:58, short:"Noor Invest"},
  {id:"lst_taminv", n:"Tamdeen Investment Co KPSC", s:"finance", t:2, p:62, short:"TAMINV"},
  {id:"lst_emirates", n:"Kuwait Emirates Holding Company K.S.C.P", s:"finance", t:2, p:50, short:"EMIRATES"},
  {id:"lst_asiya", n:"Asiya Capital Investments Co", s:"finance", t:2, p:50, short:"ASIYA"},
  {id:"lst_rasiyat", n:"Rasiyat Holding Company K.P.S.C.", s:"finance", t:2, p:50, short:"RASIYAT"},
  {id:"lst_alimtiaz", n:"Al Imtiaz Group Holding Company K.S.C.P", s:"finance", t:2, p:57, short:"ALIMTIAZ"},
  {id:"lst_kins", n:"Kuwait Insurance Co S.A.K", s:"finance", t:2, p:50, short:"KINS"},
  {id:"lst_gins", n:"Gulf Insurance Group", s:"finance", t:2, p:62, short:"Gulf Insurance Group"},
  {id:"lst_ains", n:"Al Ahleia Insurance Co S.A.K.P.", s:"finance", t:2, p:50, short:"AINS"},
  {id:"lst_winsre", n:"Warba Insurance and Reinsurance Company K.S.C.P", s:"finance", t:2, p:50, short:"WINSRE"},
  {id:"lst_kuwaitre", n:"Kuwait Reinsurance Co K.S.P.C", s:"finance", t:2, p:50, short:"KUWAITRE"},
  {id:"lst_fti", n:"First Takaful Insurance", s:"finance", t:2, p:50, short:"FTI"},
  {id:"lst_wethaq", n:"Wethaq Takaful Insurance", s:"finance", t:2, p:50, short:"WETHAQ"},
  {id:"lst_nre", n:"National Real Estate Co K.S.C", s:"realestate", t:2, p:58, short:"NRE"},
  {id:"lst_tam", n:"Tamdeen Real Estate Co KSC", s:"realestate", t:2, p:50, short:"TAM"},
  {id:"lst_areec", n:"Ajial Real Estate Entertainment", s:"realestate", t:2, p:50, short:"AREEC"},
  {id:"lst_arabrec", n:"Al Arabiya Real Estate Co KSC", s:"realestate", t:2, p:50, short:"ARABREC"},
  {id:"lst_alenma", n:"Al Enma'a Real Estate Co. K.S.C.P", s:"realestate", t:2, p:59, short:"ALENMA"},
  {id:"lst_injazzat", n:"Injazzat Real Estate Development", s:"realestate", t:2, p:50, short:"INJAZZAT"},
  {id:"lst_sanam", n:"Sanam Group Holding Company K.P.S.C", s:"realestate", t:2, p:56, short:"SANAM"},
  {id:"lst_aayanre", n:"Aayan Real Estate Co KSCP", s:"realestate", t:2, p:50, short:"AAYANRE"},
  {id:"lst_aqar", n:"Aqar Real Estate Investments", s:"realestate", t:2, p:50, short:"AQAR"},
  {id:"lst_mazaya", n:"Al Mazaya Holding", s:"realestate", t:2, p:50, short:"Al Mazaya Holding"},
  {id:"lst_tijara", n:"Tijara and Real Estate Investment", s:"realestate", t:2, p:50, short:"TIJARA"},
  {id:"lst_argan", n:"Alargan International Real Estate", s:"realestate", t:2, p:50, short:"ARGAN"},
  {id:"lst_munshaat", n:"Munshaat Real Estate Projects", s:"realestate", t:2, p:50, short:"MUNSHAAT"},
  {id:"lst_kbt", n:"Kuwait Business Town Real Estate", s:"realestate", t:2, p:50, short:"KBT"},
  {id:"lst_manazel", n:"Manazel Holding", s:"finance", t:2, p:50, short:"Manazel Holding"},
  {id:"lst_mena", n:"Mena Real Estate", s:"realestate", t:2, p:50, short:"Mena Real Estate"},
  {id:"lst_marakez", n:"Marakez Real Estate Development Company K.P.S.C", s:"realestate", t:2, p:50, short:"MARAKEZ"},
  {id:"lst_kcem", n:"Kuwait Cement K.P.S.C.", s:"materials", t:2, p:50, short:"KCEM"},
  {id:"lst_pcem", n:"Kuwait Portland Cement", s:"materials", t:2, p:50, short:"PCEM"},
  {id:"lst_shuaiba", n:"Shuaiba Industrial Co. K.S.P.C", s:"materials", t:2, p:50, short:"SHUAIBA"},
  {id:"lst_mrc", n:"Metal and Recycling", s:"materials", t:2, p:50, short:"Metal and Recycling"},
  {id:"lst_kfouc", n:"Kuwait Foundry", s:"materials", t:2, p:50, short:"Kuwait Foundry"},
  {id:"lst_acico", n:"Acico Industries", s:"materials", t:2, p:58, short:"Acico Industries"},
  {id:"lst_alkout", n:"Al Kout Industrial Projects", s:"materials", t:2, p:57, short:"ALKOUT"},
  {id:"lst_equipment", n:"Equipment Holding", s:"industry", t:2, p:50, short:"Equipment Holding"},
  {id:"lst_ncci", n:"National Consumer Holding Co", s:"finance", t:2, p:50, short:"NCCI"},
  {id:"lst_warbacap", n:"Warba Capital Holding Co", s:"finance", t:2, p:50, short:"WARBACAP"},
  {id:"lst_kcin", n:"Kuwait National Cinema", s:"consumer_disc", t:2, p:50, short:"KCIN"},
  {id:"lst_khot", n:"Kuwait Hotels Co KSCP", s:"consumer_disc", t:2, p:50, short:"KHOT"},
  {id:"lst_senergy", n:"Senergy Holding Co", s:"energy", t:2, p:50, short:"Senergy Holding Co"},
  {id:"lst_ipg", n:"Independent Petroleum Group KSCP", s:"energy", t:2, p:58, short:"IPG"},
  {id:"lst_cleaning", n:"National Cleaning Co KSCP", s:"industry", t:2, p:50, short:"CLEANING"},
  {id:"lst_asc", n:"Automated Systems Co KPSC", s:"tech", t:2, p:50, short:"ASC"},
  {id:"lst_napesco", n:"National Petroleum Services", s:"energy", t:2, p:50, short:"NAPESCO"},
  {id:"lst_kcpc", n:"Kuwait Company for Process Plant Construction and Contracting", s:"industry", t:2, p:50, short:"KCPC"},
  {id:"lst_phc", n:"Privatization Holding", s:"finance", t:2, p:50, short:"PHC"},
  {id:"lst_energyh", n:"The Energy House Holding", s:"energy", t:2, p:50, short:"ENERGYH"},
  {id:"lst_gfc", n:"Gulf Franchising Holding", s:"finance", t:2, p:50, short:"GFC"},
  {id:"lst_tahssilat", n:"Credit Rating and Collection", s:"finance", t:2, p:50, short:"TAHSSILAT"},
  {id:"lst_abar", n:"Burgan Company for Well Drilling, Trading and Maintenance", s:"energy", t:2, p:50, short:"ABAR"},
  {id:"lst_papco", n:"Palms Agro Production", s:"consumer_stap", t:2, p:50, short:"PAPCO"},
  {id:"lst_osos", n:"Osos Holding Group Co", s:"realestate", t:2, p:50, short:"OSOS"},
  {id:"lst_upac", n:"United Projects Co for Aviation Services", s:"industry", t:2, p:50, short:"UPAC"},
  {id:"lst_mashaer", n:"Mashaer Holding", s:"realestate", t:2, p:50, short:"Mashaer Holding"},
  {id:"lst_digitus", n:"Digitus Group for Digital Infrastructure Data Centers & Communications KSCP", s:"comm", t:2, p:50, short:"DIGITUS"},
  {id:"lst_mubarrad", n:"Mubarrad Holding Company", s:"industry", t:2, p:50, short:"MUBARRAD"},
  {id:"lst_muntazahat", n:"Kuwait Resorts", s:"consumer_disc", t:2, p:50, short:"Kuwait Resorts"},
  {id:"lst_atc", n:"Advanced Technology", s:"health", t:2, p:50, short:"Advanced Technology"},
  {id:"lst_soor", n:"Soor Fuel Marketing", s:"consumer_disc", t:2, p:50, short:"Soor Fuel Marketing"},
  {id:"lst_futurekid", n:"Future Kid Entertainment and Real Estate", s:"consumer_disc", t:2, p:50, short:"FUTUREKID"},
  {id:"lst_cattl", n:"Livestock Transport and Trading Co KSC", s:"consumer_stap", t:2, p:50, short:"CATTL"},
  {id:"lst_qic", n:"Umm Al Qaiwain General Investment Co PSC", s:"finance", t:2, p:50, short:"QIC"},
  {id:"lst_valmore", n:"Valmore Holding", s:"finance", t:2, p:60, short:"Valmore Holding"},
  {id:"lst_bkikwt", n:"Bahrain Kuwaiti Insurance Co B.S.C.", s:"finance", t:2, p:50, short:"BKIKWT"},
  {id:"lst_inovest", n:"Inovest BSC", s:"finance", t:2, p:50, short:"Inovest BSC"},
  {id:"lst_almanar", n:"Al Manar Financing and Leasing Co KSCP", s:"finance", t:2, p:50, short:"ALMANAR"},
  {id:"lst_jtc", n:"JTC Logistics Transportation & Stevedoring Company K.S.C.P", s:"industry", t:2, p:50, short:"JTC"},
  {id:"lst_spec", n:"Specialities Group Holding", s:"industry", t:2, p:50, short:"SPEC"},
  {id:"lst_masaken", n:"Al Masaken International Real Estate Development", s:"realestate", t:2, p:50, short:"MASAKEN"},
  {id:"lst_dalqanre", n:"Dalqan Real Estate Co K.S.C", s:"realestate", t:2, p:50, short:"DALQANRE"},
  {id:"lst_midan", n:"Al Maidan Clinic for Oral Health Services Co KSC", s:"health", t:2, p:50, short:"MIDAN"},
  {id:"lst_thuraya", n:"Dar Al Thuraya Real Estate", s:"realestate", t:2, p:50, short:"THURAYA"},
  {id:"lst_amar", n:"Amar for Finance and Leasing", s:"finance", t:2, p:50, short:"AMAR"},
  {id:"pic", n:"Petrochemical Industries Company", s:"materials", t:2, p:64, short:"PIC"},
  {id:"kotc", n:"Kuwait Oil Tanker Company", s:"industry", t:2, p:58, short:"KOTC"},
  {id:"kgoc", n:"Kuwait Gulf Oil Company", s:"energy", t:2, p:58, short:"KGOC"},
  {id:"q8", n:"Kuwait Petroleum International", s:"energy", t:2, p:64, short:"Q8"},
  {id:"kdipa", n:"Kuwait Direct Investment Promotion Authority", s:"gov", t:2, p:62, short:"KDIPA"},
  {id:"kfaed", n:"Kuwait Fund for Arab Economic Development", s:"sovereign", t:2, p:62, short:"KFAED"},
  {id:"pifss", n:"Public Institution for Social Security", s:"sovereign", t:2, p:68, short:"PIFSS"},
  {id:"cma_kuwait", n:"Capital Markets Authority", s:"gov", t:2, p:62, short:"CMA Kuwait"},
  {id:"pahw", n:"Public Authority for Housing Welfare", s:"gov", t:2, p:58, short:"PAHW"},
  {id:"kpa", n:"Kuwait Ports Authority", s:"industry", t:2, p:60, short:"KPA"},
  {id:"national_fund_sme", n:"National Fund for SME Development", s:"sovereign", t:2, p:56, short:"National Fund SME"},
  {id:"pam", n:"Public Authority for Manpower", s:"gov", t:3, p:54, short:"PAM"},
  {id:"pai", n:"Public Authority for Industry", s:"industry", t:2, p:58, short:"PAI"},
  {id:"boodaicorp", n:"BoodaiCorp", s:"conglomerate", t:3, p:61, short:"BoodaiCorp"},
  {id:"al_mulla", n:"Al Mulla Group", s:"conglomerate", t:3, p:59, short:"Al Mulla Group"},
  {id:"bukhamseen", n:"Bukhamseen Group Holding Company", s:"conglomerate", t:3, p:58, short:"Bukhamseen Group"},
  {id:"alghanim_sons_grp", n:"Alghanim Sons Group", s:"conglomerate", t:3, p:54, short:"Alghanim Sons Grp"},
  {id:"al_babtain", n:"Al Babtain Group", s:"industry", t:3, p:57, short:"Al Babtain Group"},
  {id:"kafco", n:"Kuwait Aviation Fuelling Company", s:"industry", t:3, p:52, short:"KAFCO"},
  {id:"q8_aviation", n:"Q8 Aviation", s:"industry", t:3, p:54, short:"Q8 Aviation"},
  {id:"q8oils", n:"Q8Oils", s:"materials", t:3, p:52, short:"Q8Oils"},
  {id:"wafra", n:"Wafra International Investment Company", s:"finance", t:3, p:56, short:"Wafra"},
  {id:"ooredoo_kuwait", n:"Ooredoo Kuwait", s:"comm", t:2, p:58, short:"Ooredoo Kuwait"},
  {id:"moi_kuwait", n:"Ministry of Interior", s:"gov", t:1, p:70, short:"MoI Kuwait"},
  {id:"moh_kuwait", n:"Ministry of Health", s:"health", t:1, p:68, short:"MoH Kuwait"},
  {id:"mew_kuwait", n:"Ministry of Electricity Water and Renewable Energy", s:"utilities", t:1, p:66, short:"MEW Kuwait"},
  {id:"mod_kuwait", n:"Ministry of Defence", s:"gov", t:1, p:72, short:"MoD Kuwait"},
  {id:"citra", n:"Communication and Information Technology Regulatory Authority", s:"comm", t:2, p:56, short:"CITRA"},
  {id:"epa_kuwait", n:"Environment Public Authority", s:"gov", t:2, p:54, short:"EPA Kuwait"},
  {id:"paafr", n:"Public Authority for Agriculture Affairs and Fish Resources", s:"consumer_stap", t:2, p:52, short:"PAAFR"},
  {id:"part_kuwait", n:"Public Authority for Roads and Transportation (abolished Dec 2025 — departments transferred to Ministry of Public Works & Ministry of Interior per Amiri Decree)", s:"industry", t:2, p:62, short:"PART Kuwait (former)"},
  {id:"csc_kuwait", n:"Civil Service Commission", s:"gov", t:2, p:54, short:"CSC Kuwait"},
  {id:"kuna", n:"Kuwait News Agency", s:"comm", t:2, p:56, short:"KUNA"},
  {id:"xcite_electronics", n:"Xcite Alghanim Electronics", s:"consumer_disc", t:2, p:58, short:"Xcite Electronics"},
  {id:"gust", n:"Gulf University for Science and Technology", s:"education", t:3, p:54, short:"GUST"},
  {id:"kipic", n:"Kuwait Integrated Petroleum Industries Company", s:"energy", t:2, p:70, short:"KIPIC"},
  {id:"kic", n:"Kuwait Investment Company", s:"finance", t:2, p:62, short:"KIC"},
  {id:"kgl", n:"Kuwait and Gulf Link Transport Company", s:"industry", t:3, p:55, short:"KGL Holding"},
  {id:"behbehani", n:"Morad Yousuf Behbehani Group", s:"conglomerate", t:3, p:54, short:"Behbehani Group"},
  {id:"marafie", n:"Marafie Group", s:"conglomerate", t:3, p:52, short:"Marafie Group"},
  {id:"kout_food", n:"Kout Food Group", s:"consumer_disc", t:3, p:54, short:"Kout Food"},
  {id:"maqasa_kcc", n:"Kuwait Clearing Company", s:"finance", t:2, p:56, short:"Maqasa (KCC)"},
  {id:"ali_alghanim_sons", n:"Ali Alghanim & Sons Group", s:"consumer_disc", t:3, p:56, short:"Ali Alghanim&Sons"},
  {id:"al_sagar", n:"Al Sagar Group", s:"conglomerate", t:3, p:54, short:"Al Sagar Group"},
  {id:"al_yaqout", n:"Al Yaqout Group", s:"conglomerate", t:3, p:52, short:"Al Yaqout Group"},
  {id:"amiri_hospital", n:"Al-Amiri Hospital", s:"health", t:2, p:58, short:"Amiri Hospital"},
  {id:"ntec", n:"National Technology Enterprises Company", s:"tech", t:2, p:60, short:"NTEC"},
  {id:"enertech", n:"EnerTech Holding Company", s:"energy", t:3, p:54, short:"EnerTech Holding"},
  {id:"khafji_jo", n:"Al-Khafji Joint Operations", s:"energy", t:3, p:56, short:"Khafji JO"},
  {id:"wafra_jo", n:"Wafra Joint Operations", s:"energy", t:3, p:54, short:"Wafra JO"},
  {id:"kcci", n:"Kuwait Chamber of Commerce and Industry", s:"gov", t:2, p:58, short:"KCCI"},
  {id:"kuwait_university", n:"Kuwait University", s:"education", t:2, p:64, short:"Kuwait University"},
  {id:"auk", n:"American University of Kuwait", s:"education", t:3, p:54, short:"AUK"},
  {id:"kisr", n:"Kuwait Institute for Scientific Research", s:"education", t:2, p:58, short:"KISR"},
  {id:"al_qabas", n:"Al-Qabas (Dar Al Qabas Press Printing & Publishing)", s:"comm", t:3, p:52, short:"Al-Qabas"},
  {id:"new_mowasat", n:"New Mowasat Hospital", s:"health", t:2, p:56, short:"New Mowasat"},
  {id:"al_anba", n:"Al-Anba", s:"comm", t:2, p:56, short:"Al-Anba"},
  {id:"box_hill_kuwait", n:"Box Hill College Kuwait", s:"education", t:3, p:51, short:"Box Hill Kuwait"},
  {id:"australian_univ_kw", n:"Australian University (Kuwait)", s:"education", t:2, p:55, short:"Australian Univ KW"},
  {id:"kuwait_tech_college", n:"Kuwait Technical College", s:"education", t:3, p:51, short:"Kuwait Tech College"},
  {id:"al_rai_media", n:"Al Rai Media Group", s:"comm", t:2, p:57, short:"Al Rai Media"},
  {id:"national_assembly", n:"National Assembly", s:"gov", t:1, p:72, short:"National Assembly"},
  {id:"mk", n:"AlMudhaf & AlKulaib Group (MK Group)", s:"conglomerate", t:3, p:55, short:"MK Group"},
  {id:"jaber_hospital", n:"Jaber Al-Ahmad Al-Sabah Hospital", s:"health", t:2, p:58, short:"Jaber Hospital"},
  {id:"insead", n:"INSEAD", s:"education", t:3, p:54, short:"INSEAD"},
  {id:"dgca_kuwait", n:"Public Authority for Civil Aviation", s:"gov", t:2, p:64, short:"PACA Kuwait"},
  {id:"aaw", n:"Ali Abdulwahab Al Mutawa Commercial Co.", s:"consumer_disc", t:3, p:55, short:"AAW"},
  {id:"ekuity", n:"Ekuity Holding", s:"finance", t:3, p:52, short:"Ekuity Holding"},
  {id:"qurain_petrochem", n:"Qurain Petrochemical Industries Company", s:"materials", t:2, p:58, short:"Qurain Petrochem"},
  {id:"kharafi_national", n:"Kharafi National", s:"industry", t:3, p:56, short:"Kharafi National"},
  {id:"al_yousifi_sons", n:"Easa Husain Al-Yousifi & Sons Group", s:"conglomerate", t:3, p:54, short:"Al-Yousifi & Sons"},
  {id:"amer_univ_mid", n:"American University of the Middle East", s:"education", t:2, p:58, short:"Amer Univ Mid East"},
  {id:"royale_hayat_hosp", n:"Royale Hayat Hospital", s:"health", t:3, p:54, short:"Royale Hayat Hosp"},
  {id:"st_martins_prop", n:"St. Martins Property Corporation", s:"realestate", t:2, p:58, short:"St. Martins Prop."},
  {id:"pafn", n:"Public Authority for Food and Nutrition", s:"gov", t:2, p:56, short:"PAFN"},
  {id:"arkan_al_kuwait", n:"Arkan Al Kuwait Real Estate Company", s:"realestate", t:2, p:54, short:"Arkan Al Kuwait"},
  {id:"osn", n:"OSN Group", s:"comm", t:2, p:56, short:"OSN Group"},
  {id:"kirby_building_sys", n:"Kirby Building Systems", s:"materials", t:3, p:57, short:"Kirby Building Sys"},
  {id:"al_sabah_hospital", n:"Al-Sabah Hospital", s:"health", t:2, p:58, short:"Al-Sabah Hospital"},
  {id:"mubarak_al_kabeer", n:"Mubarak Al-Kabeer Hospital", s:"health", t:2, p:58, short:"Mubarak Al-Kabeer"},
  {id:"dar_al_seyassah", n:"Dar Al-Seyassah", s:"comm", t:3, p:54, short:"Dar Al-Seyassah"},
  {id:"al_thekair", n:"Al-Thekair General Trading Co.", s:"finance", t:3, p:54, short:"Al-Thekair"},
  {id:"kuwait_customs", n:"General Administration of Customs", s:"gov", t:2, p:58, short:"Kuwait Customs"},
  {id:"paci", n:"Public Authority for Civil Information", s:"gov", t:2, p:62, short:"PACI"},
  {id:"awqaf_kuwait", n:"Kuwait Awqaf Public Foundation", s:"sovereign", t:2, p:58, short:"Awqaf Kuwait"},
  {id:"scpd_kuwait", n:"General Secretariat of the Supreme Council for Planning and Development", s:"gov", t:1, p:62, short:"SCPD Kuwait"},
  {id:"arab_open_univ", n:"Arab Open University", s:"education", t:2, p:58, short:"Arab Open Univ"},
  {id:"farwaniya_hosp", n:"Farwaniya Hospital", s:"health", t:2, p:58, short:"Farwaniya Hosp"},
  {id:"adan_hospital", n:"Adan Hospital", s:"health", t:2, p:58, short:"Adan Hospital"},
  {id:"al_jarida", n:"Al-Jarida (Dar Al Jarida Press Printing and Publishing)", s:"comm", t:2, p:55, short:"Al-Jarida"},
  {id:"kfas", n:"Kuwait Foundation for the Advancement of Sciences", s:"gov", t:1, p:66, short:"KFAS"},
  {id:"kuwait_cancer_ctr", n:"Kuwait Cancer Control Center", s:"health", t:2, p:58, short:"Kuwait Cancer Ctr"},
  {id:"hadi_clinic", n:"Hadi Clinic", s:"health", t:3, p:52, short:"Hadi Clinic"},
  {id:"kcst", n:"Kuwait College of Science and Technology", s:"education", t:3, p:52, short:"KCST"},
  {id:"kuwait_times", n:"Kuwait Times", s:"comm", t:2, p:54, short:"Kuwait Times"},
  {id:"dasman_diabetes_inst", n:"Dasman Diabetes Institute", s:"health", t:2, p:58, short:"Dasman Diabetes Inst"},
  {id:"oca", n:"Olympic Council of Asia", s:"gov", t:2, p:56, short:"OCA"},
  {id:"boubyan_takaful", n:"Boubyan Takaful Insurance Company", s:"finance", t:3, p:52, short:"Boubyan Takaful"},
  {id:"min_of_education", n:"Ministry of Education", s:"education", t:1, p:66, short:"Min. of Education"},
  {id:"ministry_of_justice", n:"Ministry of Justice", s:"gov", t:1, p:64, short:"Ministry of Justice"},
  {id:"min_social_affairs", n:"Ministry of Social Affairs", s:"gov", t:1, p:60, short:"Min. Social Affairs"},
  {id:"min_awqaf_affairs", n:"Ministry of Awqaf and Islamic Affairs", s:"gov", t:2, p:56, short:"Min. Awqaf Affairs"},
  {id:"public_auth_sport", n:"Public Authority for Sport", s:"gov", t:3, p:54, short:"Public Auth. Sport"},
  {id:"ossc", n:"Oil Sector Services Company", s:"industry", t:3, p:50, short:"OSSC"},
  {id:"odc", n:"Oil Development Company", s:"energy", t:3, p:52, short:"ODC"},
  {id:"dhaman", n:"Health Assurance Hospitals Company (Dhaman)", s:"health", t:2, p:58, short:"Dhaman"},
  {id:"paaet", n:"Public Authority for Applied Education and Training", s:"education", t:2, p:64, short:"PAAET"},
  {id:"cait", n:"Central Agency for Information Technology", s:"tech", t:2, p:58, short:"CAIT"},
  {id:"capt", n:"Central Agency for Public Tenders", s:"gov", t:2, p:60, short:"CAPT"},
  {id:"sab_kuwait", n:"State Audit Bureau", s:"gov", t:1, p:64, short:"SAB Kuwait"},
  {id:"zakat_house", n:"Kuwait Zakat House", s:"sovereign", t:2, p:56, short:"Zakat House"},
  {id:"nccal", n:"National Council for Culture Arts and Letters", s:"comm", t:2, p:56, short:"NCCAL"},
  {id:"pama", n:"Public Authority for Minors Affairs", s:"gov", t:2, p:56, short:"PAMA"},
  {id:"kuwait_credit_bank", n:"Kuwait Credit Bank", s:"finance", t:2, p:56, short:"Kuwait Credit Bank"},
  {id:"paac", n:"Public Authority for Assessment of Compensation", s:"gov", t:2, p:54, short:"PAAC"},
  {id:"pada", n:"Public Authority for Disability Affairs", s:"gov", t:2, p:54, short:"PADA"},
  {id:"iru_kuwait", n:"Insurance Regulatory Unit", s:"finance", t:2, p:58, short:"IRU Kuwait"},
  {id:"spc_kuwait", n:"Supreme Petroleum Council", s:"energy", t:1, p:72, short:"SPC Kuwait"},
  {id:"kng", n:"Kuwait National Guard", s:"gov", t:1, p:68, short:"KNG"},
  {id:"jordan_kuwait_bk", n:"Jordan Kuwait Bank", s:"finance", t:3, p:54, short:"Jordan Kuwait Bk"},
  {id:"n_africa", n:"North Africa Holding Company", s:"finance", t:3, p:53, short:"N Africa Holding"},
  {id:"kfsd", n:"Kuwait Fire Service Directorate", s:"gov", t:2, p:56, short:"KFSD"},
  {id:"gulf_cryo", n:"Gulf Cryo Holding Co. K.S.C.C.", s:"materials", t:3, p:56, short:"Gulf Cryo"},
  {id:"al_mulla_exchange", n:"Al Mulla Exchange Company", s:"finance", t:3, p:52, short:"Al Mulla Exchange"},
  {id:"al_mulla_behbehani", n:"Al Mulla & Behbehani Motor Company", s:"consumer_disc", t:3, p:52, short:"Al Mulla&Behbehani Mtr"},
  {id:"kfh_capital", n:"KFH Capital Investment Company", s:"finance", t:2, p:58, short:"KFH Capital"},
  {id:"gulf_invest", n:"Gulf Investment Corporation", s:"finance", t:2, p:62, short:"Gulf Invest Corp"},
  {id:"wafra_inc", n:"Wafra Inc.", s:"finance", t:3, p:53, short:"Wafra Inc"},
  {id:"jahra_hospital", n:"Jahra Hospital", s:"health", t:3, p:53, short:"Jahra Hospital"},
  {id:"nbk_capital", n:"NBK Capital", s:"finance", t:2, p:57, short:"NBK Capital"},
  {id:"kio", n:"Kuwait Investment Office", s:"finance", t:2, p:58, short:"KIO"},
  {id:"tap_payments", n:"Tap Payments", s:"tech", t:2, p:60, short:"Tap Payments"},
  {id:"behbehani_motors", n:"Behbehani Motors", s:"consumer_disc", t:3, p:52, short:"Behbehani Motors"},
  {id:"afesd", n:"Arab Fund for Economic and Social Development", s:"sovereign", t:2, p:62, short:"AFESD"},
  {id:"kuwait_cpa", n:"Kuwait Competition Protection Authority", s:"gov", t:2, p:58, short:"Kuwait CPA"},
  {id:"ikarus_petroleum", n:"Ikarus Petroleum Industries Company", s:"energy", t:3, p:53, short:"Ikarus Petroleum"},
  {id:"scientific_center", n:"The Scientific Center", s:"education", t:3, p:52, short:"Scientific Center"},
  {id:"nazaha", n:"Kuwait Anti-Corruption Authority (Nazaha)", s:"gov", t:2, p:62, short:"Nazaha"},
  {id:"fouad_alghanim_sons", n:"Fouad Alghanim & Sons Group of Companies", s:"conglomerate", t:3, p:60, short:"Fouad Alghanim Sons"},
  {id:"tamdeen", n:"Tamdeen Group", s:"realestate", t:3, p:56, short:"Tamdeen Group"},
  {id:"al_wazzan", n:"Al-Wazzan Holding Group Co.", s:"conglomerate", t:3, p:53, short:"Al-Wazzan Holding"},
  {id:"kuwait_soc_engineers", n:"Kuwait Society of Engineers", s:"gov", t:3, p:52, short:"Kuwait Soc Engineers"},
  {id:"kuwait_banking_assn", n:"Kuwait Banking Association", s:"finance", t:2, p:58, short:"Kuwait Banking Assn"},
  {id:"kuwait_insurance_fed", n:"Kuwait Insurance Federation", s:"finance", t:3, p:56, short:"Kuwait Insurance Fed"},
  {id:"kims", n:"Kuwait Institute for Medical Specializations", s:"education", t:2, p:56, short:"KIMS"},
];

const PEOPLE = [
  {id:"meshal", n:"H.H. Sheikh Meshal Al-Ahmad Al-Jaber Al-Sabah", t:0, p:100, s:"gov", roles:[
    ["kfas","Chairman of the Board of Trustees","board","v"],
    ["kwgov","Emir of Kuwait","political","v"]]},
  {id:"sabah_khaled", n:"H.H. Sheikh Sabah Al-Khaled Al-Sabah", t:0, p:88, s:"gov", roles:[
    ["kwgov","Crown Prince","political","v"]]},
  {id:"pm_kw", n:"H.H. Sheikh Ahmad Abdullah Al-Ahmad Al-Sabah", t:0, p:86, s:"gov", roles:[
    ["cabinet_kw","Prime Minister","political","v"]]},
  {id:"fahad_yousef", n:"Sheikh Fahad Yousef Al-Sabah", t:0, p:82, s:"gov", roles:[
    ["paci","Chairman of the Board of Directors","board","ns"],
    ["pam","Chairman of the Board","board","v"],
    ["moi_kuwait","First Deputy Prime Minister and Minister of Interior","executive","v"],
    ["cabinet_kw","First Deputy PM · Minister of Interior","political","v"]]},
  {id:"yahya_fm", n:"H.E. Sheikh Jarrah Jaber Al-Ahmad Al-Sabah", t:1, p:76, s:"gov", roles:[
    ["kfaed","Chairman of the Board","board","v"],
    ["mofa_kw","Minister of Foreign Affairs","political","v"]],
    note:"Appointed in the 1 February 2026 Amiri Decree cabinet reshuffle, succeeding Abdullah Ali Al-Yahya; son of the late Emir Jaber III."},
  {id:"noora_fin", n:"Dr. Yaqoub Al-Sayyid Yusuf Al-Rifai", t:1, p:74, s:"finance", roles:[
    ["mof_kw","Minister of Finance","political","v"]],
    note:"Appointed in the 1 February 2026 Amiri Decree cabinet reshuffle, succeeding Noora Al-Fassam."},
  {id:"haroon", n:"Basel Al-Haroon", t:1, p:74, s:"finance", roles:[
    ["cbk","Governor & Chairman of the Board","executive","v"]]},
  {id:"ghenaiman", n:"Ghanem Al-Ghenaiman", t:1, p:78, s:"sovereign", roles:[
    ["kia","Managing Director (2021–Jan 2025)","executive","v","former:until Jan 2025"]],
    note:"Stepped down as KIA Managing Director Jan 2025 in a smooth handover to Sheikh Saoud Salem Al-Sabah; died Apr 2025.",
    note:"KIA is the world's oldest sovereign fund — and one of its most secretive."},
  {id:"nawaf_kpc", n:"Sheikh Nawaf Al-Saud Al-Sabah", t:1, p:82, s:"energy", roles:[
    ["kpc","Deputy Chairman & CEO","executive","v"]]},
  {id:"sager", n:"Isam Al-Sager", t:2, p:74, s:"finance", roles:[
    ["nbk","Group Vice Chairman & CEO","executive","v"]]},
  {id:"bader_kharafi", n:"Bader Nasser Al-Kharafi", t:1, p:78, s:"comm", roles:[
    ["lst_ship","Vice Chairman of the Board (–2025)","board","ns","former:until 2025"],
    ["lst_ninv","Vice Chairman of the Board","board","v"],
    ["zain","Vice Chairman & Group CEO","executive","v"],
    ["boursa","Chairman of the Board (2025-2027 term)","board","v"],
    ["kharafi","Family principal","board","ns"]],
    note:"Bridges the Kharafi family empire and Kuwait's most international listed company."},
  {id:"tarek_sultan", n:"Tarek Sultan", t:1, p:74, s:"industry", roles:[
    ["agility","Vice Chairman (Agility) · Chairman, Agility Global","executive","v"]]},
  {id:"mohammed_alshaya", n:"Mohammed Alshaya", t:2, p:74, s:"conglomerate", roles:[
    ["alshaya","Executive Chairman","board","v"]],
    note:"Franchise king of the Middle East — Starbucks to H&M across the region."},
  {id:"omar_alghanim", n:"Omar Kutayba Alghanim", t:2, p:68, s:"conglomerate", roles:[
    ["alghanim","Chief Executive Officer (2005–2019)","executive","ns","former:until 2019"]]},
  {id:"boodai", n:"Marwan Boodai", t:2, p:64, s:"industry", roles:[
    ["boodaicorp","Vice Chairman","board","v"],
    ["jazeera","Chairman","board","v"]]},
  {id:"alshamlan_kfh", n:"Khaled Yousef Alshamlan", t:2, p:72, s:"finance", roles:[
    ["kfh_capital","Vice Chairman","board","v"],
    ["kfh","Group Chief Executive Officer","executive","v"]]},
  {id:"aleidan_koc", n:"Ahmad Jaber Al-Eidan", t:2, p:68, s:"energy", roles:[
    ["koc","Chief Executive Officer","executive","v"]]},
  {id:"alkhateeb_knpc", n:"Wadha Ahmed Al-Khateeb", t:2, p:66, s:"energy", roles:[
    ["kipic","Chief Executive Officer","executive","v"],
    ["knpc","Chief Executive Officer","executive","v"]]},
  {id:"aldousari_equate", n:"Nasser Mohamad Al-Dousari", t:2, p:62, s:"materials", roles:[
    ["equate","Chief Executive Officer","executive","v"]]},
  {id:"dana_alsabah_kipco", n:"Sheikha Dana Naser Al-Sabah", t:1, p:66, s:"sovereign", roles:[
    ["jordan_kuwait_bk","Chairperson of the Board of Directors","board","v"],
    ["auk","Founder and Chair of the Board of Trustees","board","v"],
    ["kipco","Group Chief Executive Officer","executive","v"]]},
  {id:"alsharian_mabanee", n:"Waleed Khaled Alsharian", t:2, p:62, s:"realestate", roles:[
    ["mabanee","Chief Executive Officer","executive","v"]]},
  {id:"alhaimer_kufpec", n:"Mohammad Salem Al-Haimer", t:2, p:60, s:"energy", roles:[
    ["kufpec","Chief Executive Officer","executive","v"]]},

  // ===== ADDED SEP 2026 — KEY MINISTRIES PREVIOUSLY MISSING FROM THE MAP =====
  {id:"alroumi_oil", n:"Tareq Al-Roumi", t:1, p:76, s:"energy", roles:[
    ["spc_kuwait","Minister of Oil and Chairman of Kuwait Petroleum Corporation","board","v"],
    ["moo_kw","Minister of Oil","political","v"],
    ["kpc","Chairman of the Board","board","v"]],
    note:"Appointed Minister of Oil on 29 October 2024; the portfolio carries the ex officio KPC board chairmanship."},
  {id:"boodai_moci_kw", n:"Osama Khaled Boodai", t:1, p:70, s:"gov", roles:[
    ["moci_kw","Minister of Commerce & Industry (Feb–Sep 2026)","political","v","former:until Sep 2026"]],
    note:"Appointed in the 1 February 2026 Amiri Decree cabinet reshuffle; resignation accepted ~14 Sep 2026, succeeded on an acting basis by Abdulaziz Nasser Al-Marzouq."},
  {id:"buftain_info", n:"Abdullah Sabeeh Buftain", t:1, p:62, s:"gov", roles:[
    ["moinfo_kw","Minister of Information & Culture","political","v"]],
    note:"Appointed in the 1 February 2026 Amiri Decree cabinet reshuffle."},
  {id:"almashaan_pw", n:"Noura Mohammed Al-Mashaan", t:1, p:64, s:"gov", roles:[
    ["kpa","Chairperson (Minister of Public Works)","board","v"],
    ["mopw_kw","Minister of Public Works","political","v"]]},
  {id:"alasfour_mun", n:"Manal Mohammed Al-Asfour", t:2, p:58, s:"gov", roles:[
    ["kwmun","Director-General","executive","v"]],
    note:"Appointed Director-General of Kuwait Municipality with the rank of Undersecretary by Amiri decree, December 2025."},
  {id:"hamad_mohamed_al", n:"Hamad Mohamed Al-Bahar", t:2, p:62, s:"finance", roles:[
    ["nbk","Chairman","board","v"]]},
  {id:"isam_jasem_al", n:"Isam Jasem Al-Sager", t:2, p:62, s:"finance", roles:[
    ["kuwait_banking_assn","Vice Chairman","board","v"],
    ["nbk","Vice-Chairman & Group CEO","board","v"]]},
  {id:"yacoub_yousef_al", n:"Yacoub Yousef Al-Fulaij", t:2, p:52, s:"finance", roles:[
    ["nbk","Board Member","board","v"]]},
  {id:"muthana_mohamed_al", n:"Muthana Mohamed Al-Hamad", t:2, p:52, s:"finance", roles:[
    ["nbk","Board Member","board","v"]]},
  {id:"haitham_sulaiman_al", n:"Haitham Sulaiman Al-Khaled", t:2, p:52, s:"finance", roles:[
    ["lst_argan","Chairman","board","ns"],
    ["nbk","Board Member","board","v"]]},
  {id:"emad_mohamed_al", n:"Emad Mohamed Al-Bahar", t:2, p:52, s:"finance", roles:[
    ["lst_ains","Deputy Chairman","board","ns"],
    ["nbk","Board Member","board","v"]]},
  {id:"huda_mohammad_al", n:"Huda Mohammad Al-Refaei", t:2, p:52, s:"finance", roles:[
    ["nbk","Board Member","board","v"]]},
  {id:"abdulwahab_ahmad_al", n:"Abdulwahab Ahmad Al-Bader", t:2, p:52, s:"finance", roles:[
    ["nbk","Independent Board Member","board","v"]]},
  {id:"farouq_ali_akbar", n:"Farouq Ali Akbar Bastaki", t:2, p:52, s:"finance", roles:[
    ["nbk","Independent Board Member","board","v"]]},
  {id:"anas_khaled_alsaleh", n:"Anas Khaled AlSaleh", t:2, p:52, s:"finance", roles:[
    ["lst_ninv","Board Member","board","v"],
    ["nbk","Independent Board Member","board","v"]]},
  {id:"shaikha_k_al", n:"Shaikha K. Al-Bahar", t:2, p:58, s:"finance", roles:[
    ["nbk","Deputy Group Chief Executive Officer","executive","v"]]},
  {id:"salah_y_al", n:"Salah Y. Al-Fulaij", t:2, p:60, s:"finance", roles:[
    ["nbk","CEO - Kuwait","executive","v"]]},
  {id:"faisal_abdulatif_al", n:"Faisal Abdulatif Al-Hamad", t:2, p:60, s:"finance", roles:[
    ["nbk","CEO - NBK Wealth Group","executive","v"]]},
  {id:"sujit_ronghe", n:"Sujit Ronghe", t:2, p:58, s:"finance", roles:[
    ["nbk","Group Chief Financial Officer","executive","v"]]},
  {id:"mohammed_al_othman", n:"Mohammed Al-Othman", t:2, p:60, s:"finance", roles:[
    ["lst_mazaya","Independent Director","board","ns"],
    ["knet","Chairman of the Board","board","v"],
    ["nbk","CEO - Consumer & Digital Banking","executive","v"]]},
  {id:"mohammad_yousef_al", n:"Mohammad Yousef Al-Kharafi", t:2, p:58, s:"finance", roles:[
    ["nbk","Group Chief Operating Officer","executive","v"]]},
  {id:"hamad_abdulmohsen_al", n:"Hamad Abdulmohsen Al-Marzouq", t:2, p:62, s:"finance", roles:[
    ["kuwait_banking_assn","Chairman","board","v"],
    ["kfh","Chairman","board","v"]]},
  {id:"abdulaziz_yacoub_al", n:"Abdulaziz Yacoub Al-Nafisi", t:2, p:62, s:"finance", roles:[
    ["kfh","Vice Chairman","board","v"]]},
  {id:"khalid_salem_al", n:"Khalid Salem Al-Nisf", t:2, p:52, s:"finance", roles:[
    ["kfh","Board Member","board","v"]]},
  {id:"muad_saoud_al", n:"Muad Saoud Al-Osaimi", t:2, p:52, s:"finance", roles:[
    ["kfh","Board Member","board","v"]]},
  {id:"fahad_ali_al", n:"Fahad Ali Al-Ghanim", t:2, p:52, s:"finance", roles:[
    ["lst_aayan","Vice Chairman of the Board","board","v"],
    ["kfh","Board Member","board","v"]]},
  {id:"mohammad_naser_al", n:"Mohammad Naser Al-Fouzan", t:2, p:52, s:"finance", roles:[
    ["lst_integrated","Deputy Chairman","board","ns"],
    ["kfh","Board Member","board","v"]]},
  {id:"sheikh_salem_abdulaziz", n:"Sheikh Salem Abdulaziz Al-Saud Al-Sabah", t:2, p:52, s:"finance", roles:[
    ["kfh","Independent Board Member","board","v"]]},
  {id:"rasheed_mohamed_almaraj", n:"Rasheed Mohamed Almaraj", t:2, p:52, s:"finance", roles:[
    ["kfh","Independent Board Member","board","v"]]},
  {id:"hanan_fares_al", n:"Hanan Fares Al-Fares", t:2, p:52, s:"finance", roles:[
    ["kuwaitairways","Board Member (former)","board","ns","former:until 2026"],
    ["kfh","Board Member (KIA Representative)","board","v"]]},
  {id:"naser_abdullateef_al", n:"Naser Abdullateef Al-Rodhan", t:2, p:52, s:"finance", roles:[
    ["kfh","Board Member (KIA Representative)","board","v"]]},
  {id:"haitham_abdulaziz_al", n:"Haitham Abdulaziz Al-Terkait", t:2, p:60, s:"finance", roles:[
    ["kfh","Deputy Group CEO, Technology & Operations","executive","v"]]},
  {id:"abdulkarim_abdullah_alsamdan", n:"Abdulkarim Abdullah AlSamdan", t:2, p:58, s:"finance", roles:[
    ["kfh","Group Chief Financial Officer","executive","v"]]},
  {id:"nour_nael_al", n:"Nour Nael Al-Jassim", t:2, p:62, s:"comm", roles:[
    ["zain","Chairperson","board","v"]]},
  {id:"mishari_asi_al", n:"Mishari Asi Al-Hajri", t:2, p:52, s:"comm", roles:[
    ["zain","Board Member","board","v"]]},
  {id:"abdulrahman_mohammad_al", n:"Abdulrahman Mohammad Al-Asfour", t:2, p:52, s:"comm", roles:[
    ["zain","Board Member","board","v"]]},
  {id:"dr_saad_ahmed", n:"Dr. Saad Ahmed Al-Nahedh", t:2, p:52, s:"comm", roles:[
    ["zain","Board Member","board","v"]]},
  {id:"ossama_michel_matta", n:"Ossama Michel Matta", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Financial Officer","executive","v"]]},
  {id:"henadi_al_saleh", n:"Henadi Al-Saleh", t:2, p:60, s:"industry", roles:[
    ["agility","CEO & Board Member","executive","v"]]},
  {id:"faisal_jamil_sultan", n:"Faisal Jamil Sultan Al-Essa", t:2, p:52, s:"industry", roles:[
    ["lst_nre","Vice Chairman and Chief Executive Officer","executive","v"],
    ["agility","Board Member","board","v"]]},
  {id:"essa_al_saleh", n:"Essa Al-Saleh", t:2, p:52, s:"industry", roles:[
    ["lst_alsafat","Chief Operating Officer","executive","ns"],
    ["agility","Board Member","board","v"]]},
  {id:"ehab_aziz", n:"Ehab Aziz", t:2, p:58, s:"industry", roles:[
    ["agility","Chief Financial Officer","executive","v"]]},
  {id:"hassan_el_houry", n:"Hassan El-Houry", t:2, p:60, s:"industry", roles:[
    ["agility","Group CEO, Menzies Aviation","executive","v"]]},
  {id:"bader_abdullah_al", n:"Bader Abdullah Al-Kandari", t:2, p:62, s:"finance", roles:[
    ["boursa","Vice Chairman","board","v"]]},
  {id:"talal_jassim_al", n:"Talal Jassim Al-Bahar", t:2, p:52, s:"finance", roles:[
    ["lst_aldeera","Chairman","board","v"],
    ["lst_ifahr","Vice Chairman","board","v"],
    ["lst_arzan","Chairman of the Board of Directors","board","v"],
    ["lst_kre","Vice Chairman & CEO","board","v"],
    ["boursa","Board Member","board","v"]]},
  {id:"khaled_waleed_al", n:"Khaled Waleed Al-Falah", t:2, p:52, s:"finance", roles:[
    ["lst_ninv","Chairman of the Board","board","v"],
    ["boursa","Board Member","board","v"]]},
  {id:"yousef_faisal_al", n:"Yousef Faisal Al-Mannai", t:2, p:52, s:"finance", roles:[
    ["boursa","Board Member","board","v"]]},
  {id:"jassem_hassan_zainal", n:"Jassem Hassan Zainal", t:2, p:52, s:"finance", roles:[
    ["boursa","Board Member","board","v"]]},
  {id:"raed_jawad_bukhamseen", n:"Raed Jawad Bukhamseen", t:2, p:52, s:"finance", roles:[
    ["bukhamseen","Managing Director","executive","v"],
    ["lst_kib","Vice-Chairman and Chief Executive Officer","board","v"],
    ["boursa","Board Member","board","v"]]},
  {id:"dalal_jafaar_behbehani", n:"Dalal Jafaar Behbehani", t:2, p:52, s:"finance", roles:[
    ["insead","MBA","alumni","ns"],
    ["boursa","Independent Board Member","board","v"]]},
  {id:"mohammad_saud_al", n:"Mohammad Saud Al-Osaimi", t:2, p:58, s:"finance", roles:[
    ["boursa","Chief Executive Officer","executive","v"]]},
  {id:"naim_azad_din", n:"Naim Azad Din", t:2, p:58, s:"finance", roles:[
    ["boursa","Chief Financial Officer","executive","v"]]},
  {id:"shaikh_khaled_ahmad", n:"Shaikh Khaled Ahmad Al-Sabah", t:2, p:60, s:"energy", roles:[
    ["kotc","Acting Chief Executive Officer","executive","v"],
    ["kpc","Managing Director - International Marketing","executive","v"]]},
  {id:"hesham_ahmad_al", n:"Hesham Ahmad Al-Refae", t:2, p:60, s:"energy", roles:[
    ["kpc","Managing Director - Human Resources and Corporate Services","executive","v"]]},
  {id:"bader_ebrahim_al", n:"Bader Ebrahim Al-Attar", t:2, p:60, s:"energy", roles:[
    ["kpc","Managing Director - Planning & Finance","executive","v"]]},
  {id:"shaikh_saoud_salem", n:"Shaikh Saoud Salem Al-Sabah", t:2, p:52, s:"energy", roles:[
    ["kpc","Board Member","board","v"]]},
  {id:"aseel_suleiman_al", n:"Aseel Suleiman Al-Munifi", t:2, p:52, s:"energy", roles:[
    ["kpc","Board Member","board","v"]]},
  {id:"wafa_ahmed_al", n:"Wafa Ahmed Al-Qatami", t:2, p:52, s:"energy", roles:[
    ["kdipa","Deputy Chairman of the Board of Directors","board","v"],
    ["kpc","Board Member","board","v"]]},
  {id:"yousef_abdullah_al", n:"Yousef Abdullah Al-Yateem", t:2, p:52, s:"energy", roles:[
    ["kipic","Deputy Chairman","board","v"],
    ["kpc","Board Member","board","v"]]},
  {id:"yousef_khaled_al", n:"Yousef Khaled Al-Qabandi", t:2, p:52, s:"energy", roles:[
    ["kpc","Board Member","board","v"]]},
  {id:"ameena_rajab_saleh", n:"Ameena Rajab Saleh", t:2, p:60, s:"energy", roles:[
    ["koc","Deputy CEO - Gas & Environment","executive","v"]]},
  {id:"khaled_al_mulla", n:"Khaled Al-Mulla", t:2, p:60, s:"energy", roles:[
    ["koc","Deputy CEO - Exploration & Drilling","executive","v"]]},
  {id:"hamad_rashid_al", n:"Hamad Rashid Al-Zuwayer", t:2, p:60, s:"energy", roles:[
    ["koc","Deputy CEO - North & West Kuwait","executive","v"]]},
  {id:"mohammad_khalifa_al", n:"Mohammad Khalifa Al-AbdulJaleel", t:2, p:60, s:"energy", roles:[
    ["koc","Deputy CEO - Planning & Innovation","executive","v"]]},
  {id:"waleed_khaled_al", n:"Waleed Khaled Al-Rubaian", t:2, p:60, s:"energy", roles:[
    ["lst_oulafuel","Board Member","board","v"],
    ["koc","Deputy CEO - Admin & Finance","executive","v"]]},
  {id:"fuad_mohammad_al", n:"Fuad Mohammad Al-Shaikh", t:2, p:60, s:"energy", roles:[
    ["koc","Deputy CEO - South & East Kuwait","executive","v"]]},
  {id:"musaed_sulaiman_al", n:"Musaed Sulaiman Al-Rasheed", t:2, p:60, s:"energy", roles:[
    ["koc","Deputy CEO - Commercial & Projects Engineering","executive","v"]]},
  {id:"khaled_ali_al", n:"Khaled Ali Al-Khayyat", t:2, p:60, s:"energy", roles:[
    ["kipic","Deputy CEO - Planning and Finance","executive","v"],
    ["knpc","Deputy CEO - Planning & Finance","executive","v"]]},
  {id:"ghanim_naser_al", n:"Ghanim Naser Al-Otaibi", t:2, p:60, s:"energy", roles:[
    ["knpc","Deputy CEO - Projects","executive","v"],
    ["kufpec","Board Member","board","v"]]},
  {id:"shujaa_salem_al", n:"Shujaa Salem Al-Ajmi", t:2, p:60, s:"energy", roles:[
    ["kipic","Board Member","board","v"],
    ["knpc","Deputy CEO - Mina Al-Ahmadi Refinery","executive","v"]]},
  {id:"abdullah_shaker_al", n:"Abdullah Shaker Al-Otaibi", t:2, p:60, s:"energy", roles:[
    ["qurain_petrochem","Board Member","board","v"],
    ["knpc","Deputy CEO - Mina Abdullah Refinery","executive","v"]]},
  {id:"bandar_mahdi_al", n:"Bandar Mahdi Al-Qahtani", t:2, p:60, s:"energy", roles:[
    ["kipic","Deputy CEO - Administration and Commercial Affairs","executive","v"],
    ["knpc","Deputy CEO - Admin & Commercial","executive","v"]]},
  {id:"khuloud_saad_al", n:"Khuloud Saad Al-Mutairi", t:2, p:60, s:"energy", roles:[
    ["knpc","Deputy CEO - Support Services","executive","v"]]},
  {id:"fahad_saad_al", n:"Fahad Saad Al-Mutairi", t:2, p:60, s:"energy", roles:[
    ["q8","Board Member","board","v"],
    ["knpc","Deputy CEO - Al-Zour Operations","executive","v"]]},
  {id:"sheikh_hamad_sabah", n:"Sheikh Hamad Sabah Al Ahmad Al Sabah", t:2, p:62, s:"sovereign", roles:[
    ["kipco","Chairman","board","v"]]},
  {id:"sheikh_abdullah_naser", n:"Sheikh Abdullah Naser Sabah Al Ahmad Al Sabah", t:2, p:62, s:"sovereign", roles:[
    ["kipco","Vice Chairman","board","v"]]},
  {id:"sheikha_bibi_naser", n:"Sheikha Bibi Naser Sabah Al Ahmad Al Sabah", t:2, p:52, s:"sovereign", roles:[
    ["kipco","Non-Executive Board Member","board","v"]]},
  {id:"abdullah_yacoub_bishara", n:"Abdullah Yacoub Bishara", t:2, p:52, s:"sovereign", roles:[
    ["kipco","Independent Board Member","board","v"]]},
  {id:"samer_khanachet", n:"Samer Khanachet", t:2, p:60, s:"sovereign", roles:[
    ["auk","Board Member, Board of Trustees","board","v"],
    ["kipco","Deputy Group Chief Executive Officer","executive","v"]]},
  {id:"sheikh_sabah_mohammad", n:"Sheikh Sabah Mohammad Abdulaziz Al Sabah", t:2, p:58, s:"sovereign", roles:[
    ["qurain_petrochem","Vice Chairman and CEO","board","v"],
    ["kipco","Group Chief Investment Officer","executive","v"]]},
  {id:"moustapha_samir_chami", n:"Moustapha Samir Chami", t:2, p:58, s:"sovereign", roles:[
    ["kipco","Group Chief Financial Officer","executive","v"]]},
  {id:"khaled_abdul_jabbar", n:"Khaled Abdul Jabbar Al Sharrad", t:2, p:58, s:"sovereign", roles:[
    ["kipco","Group Chief HR & Admin Officer and Board Secretary","executive","v"]]},
  {id:"samer_abbouchi", n:"Samer Abbouchi", t:2, p:58, s:"sovereign", roles:[
    ["kipco","Deputy Group Chief Investment Officer","executive","v"]]},
  {id:"adel_jasem_al", n:"Adel Jasem Al Waqayan", t:2, p:58, s:"sovereign", roles:[
    ["kipco","Group Treasurer","executive","v"]]},
  {id:"mohammad_abdullah_al", n:"Mohammad Abdullah Al Hubail", t:2, p:58, s:"sovereign", roles:[
    ["n_africa","Vice Chairman & Chief Executive Officer","executive","ns"],
    ["kipco","Group Chief Corporate Affairs and Government Relations Officer","executive","v"]]},
  {id:"eman_mohammad_al", n:"Eman Mohammad Al Awadhi", t:2, p:46, s:"sovereign", roles:[
    ["kipco","Group SVP - Corporate Communications & Investor Relations","executive","v"]]},
  {id:"riyad_mohammed_hanbali", n:"Riyad Mohammed Hanbali", t:2, p:46, s:"sovereign", roles:[
    ["kipco","Group VP - Internal Audit","executive","v"]]},
  {id:"mohammad_al_marshed", n:"Mohammad Al-Marshed", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Technology Officer","executive","v"]]},
  {id:"kamil_hilali", n:"Kamil Hilali", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Strategy Officer","executive","v"]]},
  {id:"mohammad_abdal", n:"Mohammad Abdal", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Corporate Affairs & Communications Officer","executive","v"]]},
  {id:"nawal_h_bourisli", n:"Nawal H. Bourisli", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Purpose & HR Officer","executive","v"]]},
  {id:"malek_hammoud", n:"Malek Hammoud", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Investment & Digital Transformation Officer","executive","v"]]},
  {id:"firas_oggar", n:"Firas Oggar", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Legal Officer","executive","v"]]},
  {id:"dr_andrew_arowojolu", n:"Dr. Andrew Arowojolu", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Regulatory Officer","executive","v"]]},
  {id:"jennifer_suleiman", n:"Jennifer Suleiman", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Sustainability Officer","executive","v"]]},
  {id:"abdul_ghaffar_setareh", n:"Abdul Ghaffar Setareh", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Risk Officer","executive","v"]]},
  {id:"javier_garcia_cuadrado", n:"Javier Garcia Cuadrado", t:2, p:58, s:"comm", roles:[
    ["zain","Group Chief Internal Auditor","executive","v"]]},
  {id:"ahmad_mohammad_al", n:"Ahmad Mohammad Al Bahar", t:2, p:62, s:"finance", roles:[
    ["gulfbank","Chairman of the Board of Directors","board","v"]]},
  {id:"ali_morad_yusuf", n:"Ali Morad Yusuf Behbehani", t:2, p:62, s:"finance", roles:[
    ["lst_kins","Chairman of the Board of Directors","board","ns"],
    ["behbehani_motors","President","executive","v"],
    ["behbehani","Company President","executive","v"],
    ["gulfbank","Deputy Chairman of the Board of Directors","board","v"]]},
  {id:"omar_hamad_youssef", n:"Omar Hamad Youssef Al-Essa", t:2, p:62, s:"finance", roles:[
    ["gulfbank","Deputy Chairman of the Board","board","v"]]},
  {id:"abdullah_sayer_bader", n:"Abdullah Sayer Bader AlSayer", t:2, p:62, s:"finance", roles:[
    ["gulfbank","Deputy Chairman of the Board","board","v"]]},
  {id:"dr_fawaz_mohammad", n:"Dr. Fawaz Mohammad Alawadhi", t:2, p:52, s:"finance", roles:[
    ["alghanim_sons_grp","Chief Legal Officer","executive","v"],
    ["gulfbank","Board Member","board","v"],
    ["alghanim","Chief Legal Officer","executive","v"]]},
  {id:"muath_saleh_alrayes", n:"Muath Saleh AlRayes", t:2, p:52, s:"finance", roles:[
    ["gulfbank","Board Member","board","v"]]},
  {id:"dalal_hisham_alrayes", n:"Dalal Hisham AlRayes", t:2, p:52, s:"finance", roles:[
    ["gulfbank","Board Member","board","v"]]},
  {id:"dr_abdulrahman_mohammad", n:"Dr. AbdulRahman Mohammad Al-Taweel", t:2, p:52, s:"finance", roles:[
    ["gulfbank","Independent Board Member","board","v"]]},
  {id:"talal_ali_nasser", n:"Talal Ali Nasser Al-Sayegh", t:2, p:52, s:"finance", roles:[
    ["gulfbank","Independent Board Member","board","v"]]},
  {id:"majed_essa_al", n:"Majed Essa Al-Ajeel", t:2, p:52, s:"finance", roles:[
    ["gulfbank","Independent Board Member","board","v"]]},
  {id:"eid_naser_alshehri", n:"Eid Naser AlShehri", t:2, p:52, s:"finance", roles:[
    ["gulfbank","Independent Board Member","board","v"]]},
  {id:"sami_mahfouz", n:"Sami Mahfouz", t:2, p:60, s:"finance", roles:[
    ["gulfbank","Acting Chief Executive Officer","executive","v"]]},
  {id:"faisal_aladsani", n:"Faisal AlAdsani", t:2, p:60, s:"finance", roles:[
    ["gulfbank","Deputy Chief Executive Officer","executive","v"]]},
  {id:"david_challinor", n:"David Challinor", t:2, p:58, s:"finance", roles:[
    ["gulfbank","Chief Financial Officer","executive","v"]]},
  {id:"soly_mathew", n:"Soly Mathew", t:2, p:58, s:"finance", roles:[
    ["gulfbank","Acting Chief Risk Officer","executive","v"]]},
  {id:"ali_alfaras", n:"Ali AlFaras", t:2, p:58, s:"finance", roles:[
    ["gulfbank","Chief Internal Auditor","executive","v"]]},
  {id:"faisal_algharabally", n:"Faisal AlGharabally", t:2, p:46, s:"finance", roles:[
    ["insead","Executive MBA","alumni","v"],
    ["gulfbank","General Manager Corporate and International Banking","executive","v"]]},
  {id:"lamia_karam", n:"Lamia Karam", t:2, p:46, s:"finance", roles:[
    ["gulfbank","General Manager Treasury","executive","v"]]},
  {id:"mona_mansour", n:"Mona Mansour", t:2, p:46, s:"finance", roles:[
    ["gulfbank","General Manager Customer Service Delivery","executive","v"]]},
  {id:"dari_albader", n:"Dari AlBader", t:2, p:46, s:"finance", roles:[
    ["gulfbank","General Manager Corporate Affairs","executive","v"]]},
  {id:"hamed_altamimi", n:"Hamed AlTamimi", t:2, p:58, s:"finance", roles:[
    ["gulfbank","Chief Human Resources Officer","executive","v"]]},
  {id:"meshal_alwazzan", n:"Meshal AlWazzan", t:2, p:58, s:"finance", roles:[
    ["lst_sech","Board Member","board","v"],
    ["gulfbank","Chief Strategy Officer","executive","v"]]},
  {id:"tarek_ragab", n:"Tarek Ragab", t:2, p:46, s:"finance", roles:[
    ["gulfbank","Acting General Manager Consumer Banking","executive","v"]]},
  {id:"najla_aleisa", n:"Najla Aleisa", t:2, p:58, s:"finance", roles:[
    ["gulfbank","Chief Marketing Officer","executive","v"]]},
  {id:"marwan_marzouk_boodai", n:"Marwan Marzouk Boodai", t:2, p:62, s:"industry", roles:[
    ["jazeera","Chairman","board","v"]]},
  {id:"mohamed_al_mousa", n:"Mohamed Al-Mousa", t:2, p:62, s:"industry", roles:[
    ["jazeera","Vice Chairman","board","v"]]},
  {id:"marzouk_jassim_boodai", n:"Marzouk Jassim Boodai", t:2, p:52, s:"industry", roles:[
    ["jazeera","Board Member","board","v"]]},
  {id:"hany_shawky", n:"Hany Shawky", t:2, p:52, s:"industry", roles:[
    ["boodaicorp","Chief Investment Officer","executive","v"],
    ["jazeera","Board Member","board","v"]]},
  {id:"dermot_mannion", n:"Dermot Mannion", t:2, p:52, s:"industry", roles:[
    ["jazeera","Board Member","board","v"]]},
  {id:"mishaal_al_usaimi", n:"Mishaal Al-Usaimi", t:2, p:52, s:"industry", roles:[
    ["boodaicorp","Chief Executive Officer","executive","v"],
    ["jazeera","Board Member","board","v"]]},
  {id:"seham_alhusaini", n:"Seham AlHusaini", t:2, p:52, s:"industry", roles:[
    ["jazeera","Independent Board Member","board","v"]]},
  {id:"bertrand_grabowski", n:"Bertrand Grabowski", t:2, p:52, s:"industry", roles:[
    ["jazeera","Independent Board Member","board","v"]]},
  {id:"ahmad_abdalla", n:"Ahmad Abdalla", t:2, p:58, s:"industry", roles:[
    ["boodaicorp","Chief Operating Officer","executive","v"],
    ["jazeera","Chief Operating Officer and Board Member","executive","v"]]},
  {id:"mohammed_a_alshaya", n:"Mohammed A. Alshaya", t:2, p:62, s:"realestate", roles:[
    ["mabanee","Chairman of the Board of Directors","board","v"]]},
  {id:"mohammed_a_latif", n:"Mohammed A. Latif Alshaya", t:2, p:62, s:"realestate", roles:[
    ["mabanee","Vice-Chairman","board","v"]]},
  {id:"humood_abdullah_alshaya", n:"Humood Abdullah Alshaya", t:2, p:52, s:"realestate", roles:[
    ["mabanee","Board Member","board","v"]]},
  {id:"ayman_a_latif", n:"Ayman A. Latif Alshaya", t:2, p:52, s:"realestate", roles:[
    ["mabanee","Board Member","board","v"]]},
  {id:"azzam_a_al", n:"Azzam A. Al Fulaij", t:2, p:52, s:"realestate", roles:[
    ["mabanee","Board Member","board","v"]]},
  {id:"mohammed_rashid_al", n:"Mohammed Rashid Al-Mutairi", t:2, p:52, s:"realestate", roles:[
    ["mabanee","Board Member","board","v"]]},
  {id:"khalifah_abdullah_alajeel", n:"Khalifah Abdullah Alajeel", t:2, p:52, s:"realestate", roles:[
    ["cma_kuwait","Commissioner","board","v"],
    ["mabanee","Board Member","board","v"]]},
  {id:"tareq_abdulwahab_aladsani", n:"Tareq Abdulwahab AlAdsani", t:2, p:60, s:"realestate", roles:[
    ["mabanee","Deputy Chief Executive Officer","executive","v"]]},
  {id:"saud_abdulmohsin_al", n:"Saud Abdulmohsin Al Zabin", t:2, p:58, s:"realestate", roles:[
    ["mabanee","Chief Administrative Officer","executive","v"]]},
  {id:"waleed_khaled_al_b", n:"Waleed Khaled Al Fahad", t:2, p:58, s:"realestate", roles:[
    ["mabanee","Chief Operating Officer","executive","v"]]},
  {id:"sulaiman_mohammed_alrubaie", n:"Sulaiman Mohammed Alrubaie", t:2, p:58, s:"realestate", roles:[
    ["mabanee","Chief Investment Officer","executive","v"]]},
  {id:"abhishek_rastogi", n:"Abhishek Rastogi", t:2, p:58, s:"realestate", roles:[
    ["mabanee","Chief Financial Officer","executive","v"]]},
  {id:"muntaser_jassim_mohammed", n:"Muntaser Jassim Mohammed Al-Wazzan", t:2, p:62, s:"consumer_stap", roles:[
    ["mezzan","Chairman","board","v"]]},
  {id:"sulaiman_khaled_jassim", n:"Sulaiman Khaled Jassim Al-Wazzan", t:2, p:62, s:"consumer_stap", roles:[
    ["mezzan","Vice Chairman","board","v"]]},
  {id:"mohammed_ahmad_al", n:"Mohammed Ahmad Al-Sayed Omar", t:2, p:52, s:"consumer_stap", roles:[
    ["mezzan","Independent Director","board","v"]]},
  {id:"thamer_ahmad_abdullah", n:"Thamer Ahmad Abdullah Al-Saleh", t:2, p:52, s:"consumer_stap", roles:[
    ["mezzan","Independent Director","board","v"]]},
  {id:"ali_abdulrahman_jassim", n:"Ali Abdulrahman Jassim Al-Wazzan", t:2, p:52, s:"consumer_stap", roles:[
    ["mezzan","Board Member","board","v"]]},
  {id:"khaled_taher_jassim", n:"Khaled Taher Jassim Al-Wazzan", t:2, p:52, s:"consumer_stap", roles:[
    ["mezzan","Board Member","board","v"]]},
  {id:"mohammed_khaled_jassim", n:"Mohammed Khaled Jassim Al-Wazzan", t:2, p:52, s:"consumer_stap", roles:[
    ["mezzan","Board Member","board","v"]]},
  {id:"amr_farghal", n:"Amr Farghal", t:2, p:60, s:"consumer_stap", roles:[
    ["mezzan","Group Chief Executive Officer","executive","v"]]},
  {id:"omar_samoud", n:"Omar Samoud", t:2, p:58, s:"consumer_stap", roles:[
    ["mezzan","Group Chief Financial Officer","executive","v"]]},
  {id:"jassim_mohammed_jassim", n:"Jassim Mohammed Jassim Al Wazzan", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_kib","Board Member","board","v"],
    ["mezzan","Deputy CEO for Food and FMCG","executive","v"]]},
  {id:"dr_rashed_reyadh", n:"Dr. Rashed Reyadh Khazaal", t:2, p:60, s:"consumer_stap", roles:[
    ["mezzan","Chief Executive Officer Healthcare","executive","v"]]},
  {id:"timothy_drury", n:"Timothy Drury", t:2, p:58, s:"consumer_stap", roles:[
    ["mezzan","Chief Supply Chain Officer","executive","v"]]},
  {id:"h_e_abdulaziz", n:"H.E. Abdulaziz AlMarzooq", t:2, p:62, s:"sovereign", roles:[
    ["lst_aayan","Board Member","board","ns"],
    ["kia","State Minister for Economic Affairs and Investment and Chairman of the Board","board","v"]]},
  {id:"h_e_tareq", n:"H.E. Tareq Al-Roumi", t:2, p:52, s:"sovereign", roles:[
    ["kia","Board Member (Minister of Oil)","board","v"]]},
  {id:"h_e_basel", n:"H.E. Basel Al-Haroon", t:2, p:52, s:"sovereign", roles:[
    ["kia","Board Member (Governor of the Central Bank of Kuwait)","board","v"]]},
  {id:"aseel_al_munifi", n:"Aseel Al-Munifi", t:2, p:52, s:"sovereign", roles:[
    ["mof_kw","Undersecretary of the Ministry of Finance","executive","v"],
    ["cbk","Board Member (Undersecretary Ministry of Finance)","board","v"],
    ["kia","Board Member (Undersecretary of the Ministry of Finance)","board","v"]]},
  {id:"h_e_sheikh", n:"H.E. Sheikh Dr. Meshaal Jaber Al-Ahmad Al-Sabah", t:2, p:52, s:"sovereign", roles:[
    ["kdipa","Director General","executive","v"],
    ["kia","Board Member","board","v"]]},
  {id:"sheikh_saoud_salem", n:"Sheikh Saoud Salem Abdulaziz Al-Sabah", t:2, p:60, s:"sovereign", roles:[
    ["kio","Managing Director Kuwait Investment Authority","executive","v"],
    ["kia","Board Member and Managing Director","board","v"]]},
  {id:"mahmoud_al_marzouq", n:"Mahmoud Al-Marzouq", t:2, p:52, s:"sovereign", roles:[
    ["kia","Board Member","board","v"]]},
  {id:"danah_al_mulla", n:"Danah Al-Mulla", t:2, p:52, s:"sovereign", roles:[
    ["royale_hayat_hosp","Deputy Chairperson","board","v"],
    ["al_mulla","Chief Strategy Officer","executive","v"],
    ["kia","Board Member","board","v"]]},
  {id:"salah_al_fouzan", n:"Salah Al-Fouzan", t:2, p:52, s:"sovereign", roles:[
    ["kia","Board Member","board","v"]]},
  {id:"abdulmohsen_almukhaizeem", n:"Abdulmohsen Almukhaizeem", t:2, p:60, s:"sovereign", roles:[
    ["kio","President and CEO Kuwait Investment Office - London","executive","v"],
    ["kuwaitairways","Vice Chairman of the Board (former)","board","ns","former:until 2026"],
    ["kia","President and CEO Kuwait Investment Office London","executive","v"]]},
  {id:"abdulaziz_alhudaib", n:"Abdulaziz Alhudaib", t:2, p:58, s:"sovereign", roles:[
    ["kia","Acting Executive Director Planning & Senior Management Support","executive","v"]]},
  {id:"rana_almuzaini", n:"Rana Almuzaini", t:2, p:58, s:"sovereign", roles:[
    ["kia","Acting Executive Director Operations & Administration","executive","v"]]},
  {id:"hadeel_boukhadour", n:"Hadeel Boukhadour", t:2, p:58, s:"sovereign", roles:[
    ["kia","Acting Executive Director Alternative Investments","executive","v"]]},
  {id:"huda_almousa", n:"Huda Almousa", t:2, p:58, s:"sovereign", roles:[
    ["kia","Acting Executive Director General Reserve","executive","v"]]},
  {id:"sarah_al_sane", n:"Sarah Al-Sane", t:2, p:58, s:"sovereign", roles:[
    ["kia","Acting Executive Director Marketable Securities","executive","v"]]},
  {id:"abdulrazaq_al_buaijan", n:"Abdulrazaq Al-Buaijan", t:2, p:58, s:"sovereign", roles:[
    ["kia","Chief Representative Kuwait Investment Office Shanghai","executive","v"]]},
  {id:"omar_alamiri", n:"Omar Alamiri", t:2, p:58, s:"sovereign", roles:[
    ["kia","Acting President Debt Settlement Office","executive","v"]]},
  {id:"yousif_al_roumi", n:"Yousif Al-Roumi", t:2, p:58, s:"sovereign", roles:[
    ["kia","Acting Director Board of Directors Office","executive","v"]]},
  {id:"waleed_alansari", n:"Waleed Alansari", t:2, p:58, s:"sovereign", roles:[
    ["kia","Acting Director Legal Affairs","executive","v"]]},
  {id:"eiman_hasan", n:"Eiman Hasan", t:2, p:58, s:"sovereign", roles:[
    ["kia","Acting Director Internal Audit Office","executive","v"]]},
  {id:"abdullah_nasser_sabah", n:"Abdullah Nasser Sabah Al Ahmad Al Sabah", t:2, p:62, s:"finance", roles:[
    ["lst_kamco","Vice Chairman","board","v"],
    ["lst_burg","Chairman","board","v"]]},
  {id:"faisal_m_sarkhou", n:"Faisal M. Sarkhou", t:2, p:62, s:"finance", roles:[
    ["lst_kamco","Chief Executive Officer","executive","v"],
    ["kdipa","Board Member","board","v"],
    ["lst_burg","Vice Chairman","board","v"]]},
  {id:"abdulkareem_el_kabariti", n:"Abdulkareem El-Kabariti", t:2, p:52, s:"finance", roles:[
    ["lst_burg","Board Member","board","v"]]},
  {id:"fouad_husni_douglas", n:"Fouad Husni Douglas", t:2, p:52, s:"finance", roles:[
    ["lst_burg","Non-Executive Board Member","board","v"]]},
  {id:"sager_abdullah_al", n:"Sager Abdullah Al Sharhan", t:2, p:52, s:"finance", roles:[
    ["lst_burg","Independent Non-Executive Board Member","board","v"]]},
  {id:"michel_a_accad", n:"Michel A. Accad", t:2, p:52, s:"finance", roles:[
    ["lst_burg","Independent Non-Executive Board Member","board","v"]]},
  {id:"abdullah_mohammed_alsharekh", n:"Abdullah Mohammed AlSharekh", t:2, p:52, s:"finance", roles:[
    ["lst_kamco","Managing Director - Markets and Investment Banking","executive","v"],
    ["lst_burg","Board Member","board","v"]]},
  {id:"jamal_abdullah_dashti", n:"Jamal Abdullah Dashti", t:2, p:52, s:"finance", roles:[
    ["lst_burg","Board Member","board","v"]]},
  {id:"abdulaziz_saad_al", n:"Abdulaziz Saad Al Rashed", t:2, p:52, s:"finance", roles:[
    ["lst_burg","Independent Non-Executive Board Member","board","v"]]},
  {id:"osama_rashed_saqer", n:"Osama Rashed Saqer Al Armeli", t:2, p:52, s:"finance", roles:[
    ["lst_kfic","Independent Board Member","board","v"],
    ["lst_burg","Independent Non-Executive Board Member","board","v"]]},
  {id:"abdullah_alosta", n:"Abdullah Alosta", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - Board Secretariat and Corporate Governance","executive","v"]]},
  {id:"antoine_jean_daher", n:"Antoine Jean Daher", t:2, p:60, s:"finance", roles:[
    ["lst_burg","Group Chief Executive Officer","executive","v"]]},
  {id:"fadel_mahmoud_abdullah", n:"Fadel Mahmoud Abdullah", t:2, p:60, s:"finance", roles:[
    ["lst_burg","Chief Executive Officer - Kuwait","executive","v"]]},
  {id:"khalid_fahed_al", n:"Khalid Fahed Al Zouman", t:2, p:58, s:"finance", roles:[
    ["lst_burg","Group Chief Financial Officer","executive","v"]]},
  {id:"andrew_christopher_singh", n:"Andrew Christopher Singh", t:2, p:58, s:"finance", roles:[
    ["lst_burg","Chief Risk Officer","executive","v"]]},
  {id:"venkatakrishnan_menon", n:"Venkatakrishnan Menon", t:2, p:58, s:"finance", roles:[
    ["lst_burg","Chief Operating Services Officer","executive","v"]]},
  {id:"naqeeb_hamed_amin", n:"Naqeeb Hamed Amin", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - Human Resources Group","executive","v"]]},
  {id:"mahmoud_mohamed_ezzat", n:"Mahmoud Mohamed Ezzat", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - Legal Group","executive","v"]]},
  {id:"danah_faisal_aljasem", n:"Danah Faisal AlJasem", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager of Corporate Communications","executive","v"]]},
  {id:"mohammad_najeeb_al", n:"Mohammad Najeeb Al-Zanki", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - Corporate Banking","executive","v"]]},
  {id:"abdullah_abdulmajeed_marafie", n:"Abdullah Abdulmajeed Marafie", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - Treasury and Financial Institutions","executive","v"]]},
  {id:"meshari_abduljalil_ahmad", n:"Meshari Abduljalil Ahmad", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - Private Banking and Wealth Management","executive","v"]]},
  {id:"manaf_khaled_almenaifi", n:"Manaf Khaled AlMenaifi", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - Strategic Planning and Monitoring","executive","v"]]},
  {id:"mohammad_abdullah_alzayed", n:"Mohammad Abdullah AlZayed", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - Operations","executive","v"]]},
  {id:"barrak_jassem_almattar", n:"Barrak Jassem AlMattar", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - Information Technology","executive","v"]]},
  {id:"amro_mohamed_elbanna", n:"Amro Mohamed ElBanna", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - International Banks Office","executive","v"]]},
  {id:"saud_al_hadbah", n:"Saud Al Hadbah", t:2, p:46, s:"finance", roles:[
    ["lst_burg","General Manager - General Services Administration","executive","v"]]},
  {id:"reham_essa_sultan", n:"Reham Essa Sultan", t:2, p:46, s:"finance", roles:[
    ["lst_burg","Deputy General Manager - Compliance Group","executive","v"]]},
  {id:"hamad_abdulhadi_mohammad", n:"Hamad Abdulhadi Mohammad", t:2, p:46, s:"finance", roles:[
    ["lst_burg","Deputy General Manager - Anti Financial Crimes Group","executive","v"]]},
  {id:"omar_khaled_khalifouh", n:"Omar Khaled Khalifouh", t:2, p:46, s:"finance", roles:[
    ["lst_burg","Deputy General Manager - Digital Transformation","executive","v"]]},
  {id:"mishary_yousef_alessa", n:"Mishary Yousef AlEssa", t:2, p:46, s:"finance", roles:[
    ["lst_burg","Deputy General Manager - Investments","executive","v"]]},
  {id:"abdulaziz_abdullah_dakheel", n:"Abdulaziz Abdullah Dakheel Al-Shaya", t:2, p:62, s:"finance", roles:[
    ["lst_boubyan","Chairman","board","v"]]},
  {id:"adel_abdul_wahab", n:"Adel Abdul Wahab Al-Majed", t:2, p:62, s:"finance", roles:[
    ["lst_boubyan","Vice-Chairman and Group Chief Executive Officer","executive","v"]]},
  {id:"hazim_ali_al", n:"Hazim Ali Al-Mutairi", t:2, p:52, s:"finance", roles:[
    ["lst_boubyan","Director - Non-Executive","board","v"]]},
  {id:"mohamed_yousef_al", n:"Mohamed Yousef Al-Saqer", t:2, p:52, s:"finance", roles:[
    ["lst_boubyan","Director - Non-Executive","board","v"]]},
  {id:"waleed_mishari_al", n:"Waleed Mishari Al-Hamad", t:2, p:52, s:"finance", roles:[
    ["lst_boubyan","Director - Non-Executive","board","v"]]},
  {id:"fahad_ahmad_al", n:"Fahad Ahmad Al-Fouzan", t:2, p:52, s:"finance", roles:[
    ["boubyan_takaful","Vice Chairman - Boubyan Takaful (Kuwait)","board","v"],
    ["lst_boubyan","Director - Non-Executive","board","v"]]},
  {id:"waleed_khalid_al", n:"Waleed Khalid Al-Yaqout", t:2, p:52, s:"finance", roles:[
    ["lst_boubyan","Director - Non-Executive","board","v"]]},
  {id:"khalid_ahmad_al", n:"Khalid Ahmad Al-Mudhaf", t:2, p:52, s:"finance", roles:[
    ["pifss","Director General (Acting)","executive","v"],
    ["lst_boubyan","Director - Independent","board","v"]]},
  {id:"abdullah_saud_al", n:"Abdullah Saud Al-Bader", t:2, p:52, s:"finance", roles:[
    ["lst_boubyan","Director - Independent","board","v"]]},
  {id:"amani_khaled_bouresli", n:"Amani Khaled Bouresli", t:2, p:60, s:"finance", roles:[
    ["lst_boubyan","Director - Independent","board","v"],
    ["kuwaitairways","Vice Chairman of the Board","board","v"]]},
  {id:"rabah_abdulrahman_alrabah", n:"Rabah Abdulrahman AlRabah", t:2, p:52, s:"finance", roles:[
    ["lst_boubyan","Director - Independent","board","v"]]},
  {id:"jean_cloutier", n:"Jean Cloutier", t:2, p:52, s:"finance", roles:[
    ["lst_gins","Board Member","board","v"]]},
  {id:"quinn_mclean", n:"Quinn McLean", t:2, p:52, s:"finance", roles:[
    ["lst_gins","Board Member","board","v"]]},
  {id:"yousef_hamad_al", n:"Yousef Hamad Al-Ebraheem", t:2, p:52, s:"finance", roles:[
    ["lst_gins","Board Member (Independent)","board","v"]]},
  {id:"moudi_al_humoud", n:"Moudi Al-Humoud", t:2, p:52, s:"finance", roles:[
    ["lst_gins","Board Member (Independent)","board","v"]]},
  {id:"farid_joseph_saber", n:"Farid Joseph Saber", t:2, p:58, s:"finance", roles:[
    ["lst_gins","Group Chief Operations Officer","executive","v"]]},
  {id:"osama_kamel_mostafa", n:"Osama Kamel Mostafa Aly Kishk", t:2, p:58, s:"finance", roles:[
    ["lst_gins","Group Chief Financial Officer","executive","v"]]},
  {id:"ahmed_ragab", n:"Ahmed Ragab", t:2, p:58, s:"finance", roles:[
    ["lst_gins","Chief Actuarial Officer - Group Actuarial","executive","v"]]},
  {id:"sundaresan_sridharan", n:"Sundaresan Sridharan", t:2, p:58, s:"finance", roles:[
    ["lst_gins","Group Technical Head, Reinsurance","executive","v"]]},
  {id:"ghazi_fahed_alnafisi", n:"Ghazi Fahed Alnafisi", t:2, p:62, s:"realestate", roles:[
    ["lst_sre","Chairman","board","v"]]},
  {id:"faisal_abdul_mohsen", n:"Faisal Abdul Mohsen AlKhatrash", t:2, p:62, s:"realestate", roles:[
    ["lst_sre","Vice Chairman","board","v"]]},
  {id:"abdulaziz_ghazi_alnafisi", n:"Abdulaziz Ghazi Alnafisi", t:2, p:60, s:"realestate", roles:[
    ["lst_sre","Chief Executive Officer, Board Member","executive","v"]]},
  {id:"anwar_abdulaziz_alusaimi", n:"Anwar Abdulaziz AlUsaimi", t:2, p:52, s:"realestate", roles:[
    ["lst_sre","Board Member","board","v"]]},
  {id:"yousef_eissa_alothman", n:"Yousef Eissa AlOthman", t:2, p:52, s:"realestate", roles:[
    ["lst_sre","Board Member","board","v"]]},
  {id:"abdulrahman_abdul_aziz", n:"Abdulrahman Abdul Aziz AlBabtain", t:2, p:52, s:"realestate", roles:[
    ["lst_sre","Board Member","board","v"]]},
  {id:"marzouq_fijhan_almutairi", n:"Marzouq Fijhan AlMutairi", t:2, p:52, s:"realestate", roles:[
    ["lst_sre","Board Member","board","v"]]},
  {id:"saud_ahmad_alzabin", n:"Saud Ahmad AlZabin", t:2, p:52, s:"realestate", roles:[
    ["lst_sre","Board Member","board","v"]]},
  {id:"ali_jassim_abul", n:"Ali Jassim Abul", t:2, p:58, s:"realestate", roles:[
    ["lst_sre","Group Human Resources & Administration Manager","executive","v"]]},
  {id:"faisal_khalid_binsalamah", n:"Faisal Khalid Binsalamah", t:2, p:58, s:"realestate", roles:[
    ["lst_sre","Group Property Manager","executive","v"]]},
  {id:"abulyazid_eladly", n:"Abulyazid Eladly", t:2, p:58, s:"realestate", roles:[
    ["lst_sre","Group Accounting Manager","executive","v"]]},
  {id:"mohammad_iskandar_alam", n:"Mohammad Iskandar Alam", t:2, p:58, s:"realestate", roles:[
    ["lst_sre","Group Property Facilities Manager","executive","v"]]},
  {id:"mr_hamad_musaed", n:"Mr. Hamad Musaed Al-Sayer", t:2, p:62, s:"finance", roles:[
    ["lst_warbabank","Chairman","board","v"]]},
  {id:"mr_bader_khaled", n:"Mr. Bader Khaled Al-Shalfan", t:2, p:62, s:"finance", roles:[
    ["lst_warbabank","Vice Chairman","board","v"]]},
  {id:"mr_mohammad_hamed", n:"Mr. Mohammad Hamed Al-Shalfan", t:2, p:52, s:"finance", roles:[
    ["lst_warbabank","Non-Executive Board Member","board","v"]]},
  {id:"mr_mubarak_nasser", n:"Mr. Mubarak Nasser Al-Sayer", t:2, p:52, s:"finance", roles:[
    ["lst_warbabank","Non-Executive Board Member","board","v"]]},
  {id:"mr_khaldoun_shaker", n:"Mr. Khaldoun Shaker Al-Tabtabaie", t:2, p:52, s:"finance", roles:[
    ["lst_warbabank","Independent Board Member","board","v"]]},
  {id:"mr_mohammad_abdulaziz", n:"Mr. Mohammad Abdulaziz Al-Bahar", t:2, p:52, s:"finance", roles:[
    ["lst_warbabank","Independent Board Member","board","v"]]},
  {id:"mr_mohammad_ahmad", n:"Mr. Mohammad Ahmad Al-Ruwayeh", t:2, p:52, s:"finance", roles:[
    ["lst_warbabank","Independent Board Member","board","v"]]},
  {id:"mrs_may_mohalhal", n:"Mrs. May Mohalhal Al-Mudhaf", t:2, p:52, s:"finance", roles:[
    ["lst_warbabank","Independent Board Member","board","v"]]},
  {id:"mrs_basma_h", n:"Mrs. Basma H. AlSanea", t:2, p:52, s:"finance", roles:[
    ["lst_warbabank","Non-Executive Board Member","board","v"]]},
  {id:"mr_abdullah_yousef", n:"Mr. Abdullah Yousef Al-Shaijie", t:2, p:52, s:"finance", roles:[
    ["lst_warbabank","Board Member","board","v"]]},
  {id:"mr_mishari_fahad", n:"Mr. Mishari Fahad AlMusallam", t:2, p:52, s:"finance", roles:[
    ["lst_warbabank","Board Member","board","v"]]},
  {id:"mr_shaheen_hamad", n:"Mr. Shaheen Hamad Al-Ghanem", t:2, p:60, s:"finance", roles:[
    ["lst_warbabank","Chief Executive Officer","executive","v"]]},
  {id:"mr_anwar_bader", n:"Mr. Anwar Bader Al-Ghaith", t:2, p:60, s:"finance", roles:[
    ["lst_warbabank","Deputy Chief Executive Officer – Digital Transformation & Operations","executive","v"]]},
  {id:"mr_faisal_abdulrazaq", n:"Mr. Faisal Abdulrazaq Al-Nassar", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Corporate Banking Officer","executive","v"]]},
  {id:"ms_maali_abdullah", n:"Ms. Maali Abdullah AlRasheed", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Human Resources & General Services Officer","executive","v"]]},
  {id:"mr_mohamed_sabry", n:"Mr. Mohamed Sabry Eissa", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Financial Officer","executive","v"]]},
  {id:"mr_abdullah_mahmoud", n:"Mr. Abdullah Mahmoud Allanqawi", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Treasury Officer","executive","v"]]},
  {id:"ms_layali_mostafa", n:"Ms. Layali Mostafa Al-Fahad", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Operations Officer","executive","v"]]},
  {id:"mr_hamad_fouzan", n:"Mr. Hamad Fouzan Al-Fouzan", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Strategic Planning Officer","executive","v"]]},
  {id:"mr_ahmad_faisal", n:"Mr. Ahmad Faisal Al-Qatami", t:2, p:58, s:"finance", roles:[
    ["lst_kre","Board Member","board","v"],
    ["lst_warbabank","Chief Retail Banking Officer","executive","v"]]},
  {id:"mr_naser_maher", n:"Mr. Naser Maher Al-Mutawaa", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Digital Officer","executive","v"]]},
  {id:"dr_mohamed_barakat", n:"Dr. Mohamed Barakat", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Marketing & Corporate Communication Officer","executive","v"]]},
  {id:"ms_najat_mohammad", n:"Ms. Najat Mohammad Saleh", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Risk Officer","executive","v"]]},
  {id:"mr_mohammed_bader", n:"Mr. Mohammed Bader AlGhanim", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Technology Officer","executive","v"]]},
  {id:"mr_soud_salah", n:"Mr. Soud Salah Al-Rashed", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Compliance Officer","executive","v"]]},
  {id:"mr_mohammad_musaed", n:"Mr. Mohammad Musaed Mandani", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Legal Officer","executive","v"]]},
  {id:"ms_hanan_ghanim", n:"Ms. Hanan Ghanim Hamadah", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Chief Internal Auditor","executive","v"]]},
  {id:"yusuf_chorghay", n:"Yusuf Chorghay", t:2, p:58, s:"finance", roles:[
    ["lst_warbabank","Acting Chief Investment Banking Officer","executive","v"]]},
  {id:"talal_mohammed_reza", n:"Talal Mohammed Reza Behbehani", t:2, p:62, s:"finance", roles:[
    ["lst_abk","Chairman","board","v"]]},
  {id:"salah_ahmed_al", n:"Salah Ahmed Al Serhan", t:2, p:62, s:"finance", roles:[
    ["lst_abk","Deputy Chairman","board","v"]]},
  {id:"ali_ebrahim_hejji", n:"Ali Ebrahim Hejji Hussain Marafi", t:2, p:62, s:"finance", roles:[
    ["lst_abk","Board Member – Chairman of ABK-Egypt","board","v"]]},
  {id:"khaled_othman_abdulwahab", n:"Khaled Othman Abdulwahab Al Othman", t:2, p:52, s:"finance", roles:[
    ["lst_abk","Board Member","board","v"]]},
  {id:"adel_ibrahim_yali", n:"Adel Ibrahim Yali Ahmed Behbehani", t:2, p:52, s:"finance", roles:[
    ["lst_abk","Board Member","board","v"]]},
  {id:"raed_abdulkareem_al", n:"Raed Abdulkareem Al Moamen", t:2, p:52, s:"finance", roles:[
    ["lst_abk","Board Member","board","v"]]},
  {id:"ghazi_abdulrahman_hamad", n:"Ghazi Abdulrahman Hamad Alsanea", t:2, p:52, s:"finance", roles:[
    ["shamalazzour","Board Member","board","v"],
    ["lst_abk","Board Member","board","v"]]},
  {id:"ahmed_abdullah_mohammed", n:"Ahmed Abdullah Mohammed Al-Baghli", t:2, p:52, s:"finance", roles:[
    ["lst_abk","Independent Board Member","board","v"]]},
  {id:"tarek_fareed_abdulrahman", n:"Tarek Fareed Abdulrahman Al Othman", t:2, p:52, s:"finance", roles:[
    ["lst_abk","Independent Board Member","board","v"]]},
  {id:"dr_mohammad_munther", n:"Dr. Mohammad Munther Abdulkareem Al-Zuhair", t:2, p:52, s:"finance", roles:[
    ["lst_abk","Independent Board Member","board","v"]]},
  {id:"dr_mahdi_ismael", n:"Dr. Mahdi Ismael Ali Al Jazzaf", t:2, p:52, s:"finance", roles:[
    ["lst_abk","Independent Board Member","board","v"]]},
  {id:"giel_jan_m", n:"Giel-Jan M. Van Der Tol", t:2, p:60, s:"finance", roles:[
    ["lst_abk","Group Chief Executive Officer","executive","v"]]},
  {id:"abdulla_m_al", n:"Abdulla M. Al Sumait", t:2, p:60, s:"finance", roles:[
    ["lst_abk","Deputy Group Chief Executive Officer","executive","v"]]},
  {id:"ahmad_al_duwaisan", n:"Ahmad Al-Duwaisan", t:2, p:60, s:"finance", roles:[
    ["lst_abk","Acting Chief Executive Officer – Kuwait and General Manager – Corporate Banking","executive","v"]]},
  {id:"khaled_el_salawy", n:"Khaled El Salawy", t:2, p:60, s:"finance", roles:[
    ["lst_abk","Chief Executive Officer and Managing Director – ABK-Egypt","executive","v"]]},
  {id:"omar_wahby", n:"Omar Wahby", t:2, p:60, s:"finance", roles:[
    ["lst_abk","Chief Executive Officer – UAE","executive","v"]]},
  {id:"amjad_siddique", n:"Amjad Siddique", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Group Chief Internal Auditor","executive","v"]]},
  {id:"sana_al_saqabi", n:"Sana Al Saqabi", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Group Chief Compliance Officer","executive","v"]]},
  {id:"ammar_al_jazzaf", n:"Ammar Al Jazzaf", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Group Chief AML & CFT Officer","executive","v"]]},
  {id:"gaurav_dhingra", n:"Gaurav Dhingra", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Group Chief Risk Officer","executive","v"]]},
  {id:"dr_ayman_al", n:"Dr. Ayman Al Buloushi", t:2, p:46, s:"finance", roles:[
    ["lst_abk","Group Head of Corporate Governance","executive","v"]]},
  {id:"dr_abdulaziz_jawad", n:"Dr. Abdulaziz Jawad", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Chief Strategy Officer","executive","v"]]},
  {id:"shiamak_soonawalla", n:"Shiamak Soonawalla", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Group Chief Finance Officer","executive","v"]]},
  {id:"noura_abdulmohsen_alduweesh", n:"Noura Abdulmohsen Alduweesh", t:2, p:46, s:"finance", roles:[
    ["lst_abk","General Manager – Treasury and Investment","executive","v"]]},
  {id:"mohammad_alqattan", n:"Mohammad AlQattan", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Chief Consumer Officer","executive","v"]]},
  {id:"shahzad_anjum", n:"Shahzad Anjum", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Chief Technology & Transformation Officer","executive","v"]]},
  {id:"yasmine_salamah", n:"Yasmine Salamah", t:2, p:46, s:"finance", roles:[
    ["lst_abk","General Manager – Multinational Corporates and Structured Finance","executive","v"]]},
  {id:"counselor_dr_nawaf", n:"Counselor Dr. Nawaf AlShuraiaan", t:2, p:58, s:"finance", roles:[
    ["lst_abk","General Counsel – Legal Division","executive","v"]]},
  {id:"mohammad_al_bloushi", n:"Mohammad Al Bloushi", t:2, p:46, s:"finance", roles:[
    ["lst_abk","General Manager – Operations","executive","v"]]},
  {id:"salem_al_sarraf", n:"Salem Al Sarraf", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Chief Information Officer","executive","v"]]},
  {id:"afrah_alarbash", n:"Afrah Alarbash", t:2, p:46, s:"finance", roles:[
    ["lst_abk","General Manager – Human Resources","executive","v"]]},
  {id:"johair_marafi", n:"Johair Marafi", t:2, p:46, s:"finance", roles:[
    ["lst_abk","General Manager – Retail Banking","executive","v"]]},
  {id:"khalil_al_qattan", n:"Khalil Al Qattan", t:2, p:58, s:"finance", roles:[
    ["lst_abk","Chief Digital Transformation and Innovation Officer","executive","v"]]},
  {id:"fawzy_t_al", n:"Fawzy T. Al Thunayan", t:2, p:46, s:"finance", roles:[
    ["lst_abk","General Manager – Board Affairs","executive","v"]]},
  {id:"mohammed_r_jasem", n:"Mohammed R. Jasem", t:2, p:62, s:"energy", roles:[
    ["kufpec","Chairman","board","v"]]},
  {id:"ghada_y_alamer", n:"Ghada Y. Alamer", t:2, p:62, s:"energy", roles:[
    ["kufpec","Vice Chairman","board","v"]]},
  {id:"eisa_al_maraghi", n:"Eisa Al-Maraghi", t:2, p:52, s:"energy", roles:[
    ["kufpec","Board Member","board","v"]]},
  {id:"waleed_kh_almukhaizim", n:"Waleed Kh. Almukhaizim", t:2, p:52, s:"energy", roles:[
    ["kufpec","Board Member","board","v"]]},
  {id:"fahad_s_al", n:"Fahad S. Al Kharqawi", t:2, p:52, s:"energy", roles:[
    ["kufpec","Board Member","board","v"]]},
  {id:"hazem_shawki", n:"Hazem Shawki", t:2, p:62, s:"conglomerate", roles:[
    ["alghanim","Vice Chairman","board","v"]]},
  {id:"mahmoud_samara", n:"Mahmoud Samara", t:2, p:60, s:"conglomerate", roles:[
    ["xcite_electronics","Chief Executive Officer","executive","v"],
    ["alghanim_sons_grp","Chief Executive Officer","executive","v"],
    ["alghanim","Chief Executive Officer","executive","v"]]},
  {id:"waleed_alghanim", n:"Waleed Alghanim", t:2, p:60, s:"conglomerate", roles:[
    ["kirby_building_sys","Chief Executive Officer (Kirby International)","executive","v"],
    ["alghanim_sons_grp","Chief Strategy Initiatives Officer","executive","v"],
    ["alghanim","Chief Executive Officer - Kirby","executive","v"]]},
  {id:"yousef_behbehani", n:"Yousef Behbehani", t:2, p:58, s:"conglomerate", roles:[
    ["alghanim_sons_grp","Senior Vice President - Automotive Group","executive","v"],
    ["alghanim","Senior Vice President - Automotive Group","executive","v"]]},
  {id:"dirk_kahl", n:"Dirk Kahl", t:2, p:58, s:"conglomerate", roles:[
    ["alghanim_sons_grp","Chief Financial Officer","executive","v"],
    ["alghanim","Chief Financial Officer","executive","v"]]},
  {id:"rajul_batra", n:"Rajul Batra", t:2, p:58, s:"consumer_disc", roles:[
    ["alshaya","Chief Financial Officer","executive","v"]]},
  {id:"steve_vickerstaff", n:"Steve Vickerstaff", t:2, p:58, s:"consumer_disc", roles:[
    ["alshaya","Chief Operating Officer","executive","v"]]},
  {id:"minu_alexander", n:"Minu Alexander", t:2, p:58, s:"consumer_disc", roles:[
    ["alshaya","President - H&M and Apparel","executive","v"]]},
  {id:"saleh_alshaya", n:"Saleh Alshaya", t:2, p:58, s:"consumer_disc", roles:[
    ["alshaya","President - Starbucks","executive","v"]]},
  {id:"jeff_kellen", n:"Jeff Kellen", t:2, p:58, s:"consumer_disc", roles:[
    ["alshaya","President - Hospitality","executive","v"]]},
  {id:"rebecca_jobo", n:"Rebecca Jobo", t:2, p:58, s:"consumer_disc", roles:[
    ["alshaya","President - Wellness","executive","v"]]},
  {id:"graeme_cook", n:"Graeme Cook", t:2, p:58, s:"consumer_disc", roles:[
    ["alshaya","Chief People Officer","executive","v"]]},
  {id:"paul_morris", n:"Paul Morris", t:2, p:58, s:"consumer_disc", roles:[
    ["alshaya","Chief Customer & Technology Officer","executive","v"]]},
  {id:"sahar_a_al", n:"Sahar A. Al-Rumaih", t:2, p:58, s:"finance", roles:[
    ["cbk","Deputy Governor","executive","v"]]},
  {id:"abdullwahab_r_al", n:"Abdullwahab R. Al-Haroon", t:2, p:52, s:"finance", roles:[
    ["cbk","Board Member (Private Sector)","board","v"]]},
  {id:"hana_a_razzouqi", n:"Hana A. Razzouqi", t:2, p:52, s:"finance", roles:[
    ["cbk","Board Member (Private Sector)","board","v"]]},
  {id:"merza_h_hasan", n:"Merza H. Hasan", t:2, p:52, s:"finance", roles:[
    ["cbk","Board Member (Private Sector)","board","v"]]},
  {id:"fatma_m_al", n:"Fatma M. Al-Bader", t:2, p:52, s:"finance", roles:[
    ["cbk","Board Member (Private Sector)","board","v"]]},
  {id:"sheikh_mohammed_jarrah", n:"Sheikh Mohammed Jarrah Al-Sabah", t:2, p:62, s:"finance", roles:[
    ["lst_kib","Chairman","board","v"]]},
  {id:"anwar_jawad_bukhamseen", n:"Anwar Jawad Bukhamseen", t:2, p:52, s:"finance", roles:[
    ["lst_winsre","Chairman","board","ns"],
    ["bukhamseen","Managing Director","executive","v"],
    ["lst_kib","Board Member","board","v"]]},
  {id:"jassim_hassan_zainal", n:"Jassim Hassan Zainal", t:2, p:52, s:"finance", roles:[
    ["lst_kib","Board Member","board","v"]]},
  {id:"abdullah_abdul_samad", n:"Abdullah Abdul Samad Marafi", t:2, p:52, s:"finance", roles:[
    ["lst_kib","Board Member","board","v"]]},
  {id:"saleh_suleiman_al", n:"Saleh Suleiman Al-Tarad", t:2, p:52, s:"finance", roles:[
    ["lst_kib","Board Member","board","v"]]},
  {id:"marzouq_khaled_yousef", n:"Marzouq Khaled Yousef Al-Marzouq", t:2, p:52, s:"finance", roles:[
    ["lst_kib","Board Member","board","v"]]},
  {id:"abdul_razzaq_salah", n:"Abdul Razzaq Salah Al-Mutawa", t:2, p:52, s:"finance", roles:[
    ["lst_kib","Board Member","board","v"]]},
  {id:"salem_falah_al", n:"Salem Falah Al-Hajraf", t:2, p:52, s:"finance", roles:[
    ["lst_kib","Board Member","board","v"]]},
  {id:"jihad_mohammed_ahmed", n:"Jihad Mohammed Ahmed Al-Qabandi", t:2, p:52, s:"finance", roles:[
    ["lst_kib","Board Member","board","v"]]},
  {id:"ahmad_duaij_jaber", n:"Ahmad Duaij Jaber Al-Sabah", t:2, p:62, s:"finance", roles:[
    ["maqasa_kcc","Non-executive Board Member","board","v"],
    ["lst_cbk","Chairman","board","v"]]},
  {id:"abdulrahman_abdullah_al", n:"Abdulrahman Abdullah Al-Ali", t:2, p:62, s:"finance", roles:[
    ["lst_cbk","Vice Chairman","board","v"]]},
  {id:"sheikh_talal_mohammad", n:"Sheikh Talal Mohammad AlSabah", t:2, p:52, s:"finance", roles:[
    ["lst_cbk","Board Member","board","v"]]},
  {id:"manaf_mohamed_al", n:"Manaf Mohamed Al-Muhanna", t:2, p:52, s:"finance", roles:[
    ["lst_cbk","Board Member","board","v"]]},
  {id:"mohammad_abdulrazzaq_al", n:"Mohammad Abdulrazzaq Al-Kandari", t:2, p:52, s:"finance", roles:[
    ["lst_cbk","Board Member","board","v"]]},
  {id:"yousef_yaqoub_al", n:"Yousef Yaqoub Al-Awadhi", t:2, p:52, s:"finance", roles:[
    ["lst_cbk","Board Member","board","v"]]},
  {id:"dhari_ali_al", n:"Dhari Ali Al-Mudhaf", t:2, p:52, s:"finance", roles:[
    ["lst_cbk","Board Member","board","v"]]},
  {id:"tareq_ahmad_al", n:"Tareq Ahmad Al Jassim", t:2, p:52, s:"finance", roles:[
    ["lst_cbk","Board Member","board","v"]]},
  {id:"fahad_zuhair_al", n:"Fahad Zuhair Al-Bader", t:2, p:52, s:"finance", roles:[
    ["lst_cbk","Board Member","board","v"]]},
  {id:"ahmad_bader_wahedi", n:"Ahmad Bader Wahedi", t:2, p:52, s:"finance", roles:[
    ["lst_cbk","Board Member","board","v"]]},
  {id:"husam_abdulrahman_al", n:"Husam Abdulrahman Al-Bassam", t:2, p:52, s:"finance", roles:[
    ["lst_cbk","Board Member","board","v"]]},
  {id:"elham_yousry_mahfouz", n:"Elham Yousry Mahfouz", t:2, p:60, s:"finance", roles:[
    ["lst_cbk","Chief Executive Officer","executive","v"]]},
  {id:"nouf_salem_al", n:"Nouf Salem Al-Ali Al-Sabah", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - Corporate Communications Division","executive","v"]]},
  {id:"hussain_ali_al", n:"Hussain Ali Al-Aryan", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - Treasury & Investment Division","executive","v"]]},
  {id:"bader_mohammed_musleh", n:"Bader Mohammed Musleh Qamhieh", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - Information Technology Division","executive","v"]]},
  {id:"masud_ul_hassan", n:"Masud Ul Hassan Khalid", t:2, p:58, s:"finance", roles:[
    ["lst_cbk","Chief Financial Officer","executive","v"]]},
  {id:"amr_mohamed_el", n:"Amr Mohamed El Kasaby", t:2, p:58, s:"finance", roles:[
    ["lst_cbk","Chief Internal Auditor","executive","v"]]},
  {id:"mona_hussain_al", n:"Mona Hussain Al-Abdulrazzaq", t:2, p:58, s:"finance", roles:[
    ["lst_cbk","Secretary to the Board","executive","v"]]},
  {id:"abdulaziz_saleh_al", n:"Abdulaziz Saleh Al-Zaabi", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - Retail Banking Division","executive","v"]]},
  {id:"ahmad_khaled_al", n:"Ahmad Khaled Al Khudhur", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - Operations Division","executive","v"]]},
  {id:"kunal_singh", n:"Kunal Singh", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - International Banking Division","executive","v"]]},
  {id:"tan_tat_thong", n:"Tan Tat Thong", t:2, p:58, s:"finance", roles:[
    ["lst_cbk","Chief Risk Officer","executive","v"]]},
  {id:"ebtissam_baqer_al", n:"Ebtissam Baqer Al-Haddad", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - Strategic Planning & Follow-up","executive","v"]]},
  {id:"sadeq_jaafar_al", n:"Sadeq Jaafar Al Abdullah", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - Human Resources Division","executive","v"]]},
  {id:"tamim_khaled_al", n:"Tamim Khaled Al Meaan", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - Compliance & Corporate Governance Division","executive","v"]]},
  {id:"talal_reyadh_al", n:"Talal Reyadh Al-Nassar", t:2, p:58, s:"finance", roles:[
    ["lst_cbk","Head - General Services Division","executive","v"]]},
  {id:"sarah_mohammed_mansour", n:"Sarah Mohammed Mansour", t:2, p:46, s:"finance", roles:[
    ["lst_cbk","General Manager - Legal Division","executive","v"]]},
  {id:"mohammed_bader_alhaid", n:"Mohammed Bader AlHaid", t:2, p:58, s:"finance", roles:[
    ["lst_cbk","Chief Digital Officer","executive","v"]]},
  {id:"abdulaziz_mustafa_ali", n:"Abdulaziz Mustafa Ali", t:2, p:58, s:"finance", roles:[
    ["lst_cbk","Head - Anti-Money Laundering and Combating Terrorism Department","executive","v"]]},
  {id:"kholoud_basam_almousa", n:"Kholoud Basam AlMousa", t:2, p:58, s:"finance", roles:[
    ["lst_cbk","Head - Customer Complaints & Protection Department","executive","v"]]},
  {id:"ibrahim_s_al", n:"Ibrahim S. Al-Therban", t:2, p:62, s:"realestate", roles:[
    ["lst_kre","Chairman","board","v"]]},
  {id:"naser_abdullatif_al", n:"Naser Abdullatif Al-Manea", t:2, p:52, s:"realestate", roles:[
    ["lst_kre","Board Member","board","v"]]},
  {id:"mohammad_issam_al", n:"Mohammad Issam Al-Bahar", t:2, p:52, s:"realestate", roles:[
    ["lst_kre","Board Member","board","v"]]},
  {id:"khaled_saeed_esbaita", n:"Khaled Saeed Esbaita", t:2, p:52, s:"realestate", roles:[
    ["lst_kre","Board Member","board","v"]]},
  {id:"marzouq_jassim_al", n:"Marzouq Jassim Al-Bahar", t:2, p:52, s:"realestate", roles:[
    ["lst_kre","Board Member","board","v"]]},
  {id:"mishari_abdullah_al", n:"Mishari Abdullah Al-Dakhil", t:2, p:52, s:"realestate", roles:[
    ["lst_kre","Board Member","board","v"]]},
  {id:"bader_al_hajri", n:"Bader Al Hajri", t:2, p:46, s:"realestate", roles:[
    ["lst_arzan","Board Member","board","v"],
    ["lst_kre","Head of Property Management","executive","v"]]},
  {id:"fahad_al_shamlan", n:"Fahad Al-Shamlan", t:2, p:46, s:"realestate", roles:[
    ["lst_kre","Head of Investment & Acquisitions","executive","v"]]},
  {id:"mohammed_n_al", n:"Mohammed N. Al-Hamad", t:2, p:46, s:"realestate", roles:[
    ["lst_kre","Head of Human Resources","executive","v"]]},
  {id:"maher_samer_khalaf", n:"Maher Samer Khalaf", t:2, p:46, s:"realestate", roles:[
    ["lst_kre","Head of Finance","executive","v"]]},
  {id:"abdul_aziz_al", n:"Abdul Aziz Al-Meajel", t:2, p:46, s:"realestate", roles:[
    ["lst_kre","Head of Real Estate Development","executive","v"]]},
  {id:"naser_al_bader", n:"Naser Al-Bader", t:2, p:46, s:"realestate", roles:[
    ["lst_kre","Head of Facilities Management","executive","v"]]},
  {id:"naji_abou_malek", n:"Naji Abou Malek", t:2, p:46, s:"realestate", roles:[
    ["lst_kre","Head of Information Technology","executive","v"]]},
  {id:"awrad_al_enezi", n:"Awrad Al-Enezi", t:2, p:46, s:"realestate", roles:[
    ["lst_kre","Head of Investor Relations","executive","v"]]},
  {id:"diraar_yusuf_alghanim", n:"Diraar Yusuf Alghanim", t:2, p:62, s:"finance", roles:[
    ["lst_markaz","Chairman","board","v"]]},
  {id:"faisal_abdulaziz_al", n:"Faisal AbdulAziz Al-Jallal", t:2, p:62, s:"finance", roles:[
    ["lst_markaz","Vice Chairman","board","ns"]]},
  {id:"ayman_abdulatif_al", n:"Ayman Abdulatif Al-Shaya", t:2, p:52, s:"finance", roles:[
    ["lst_markaz","Board Member","board","ns"]]},
  {id:"fahad_yaqoub_al", n:"Fahad Yaqoub Al-Jouan", t:2, p:52, s:"finance", roles:[
    ["lst_markaz","Board Member","board","ns"]]},
  {id:"adel_mohammed_alghannam", n:"Adel Mohammed AlGhannam", t:2, p:52, s:"finance", roles:[
    ["lst_markaz","Board Member","board","ns"]]},
  {id:"omran_habib_hayat", n:"Omran Habib Hayat", t:2, p:52, s:"finance", roles:[
    ["lst_markaz","Board Member","board","ns"]]},
  {id:"fahad_sulaiman_aldalali", n:"Fahad Sulaiman Aldalali", t:2, p:52, s:"finance", roles:[
    ["lst_markaz","Board Member","board","ns"]]},
  {id:"ali_h_khalil", n:"Ali H. Khalil", t:2, p:60, s:"finance", roles:[
    ["insead","MBA","alumni","v"],
    ["lst_markaz","Chief Executive Officer","executive","v"]]},
  {id:"abdullatif_w_al", n:"Abdullatif W. Al-Nusif", t:2, p:58, s:"finance", roles:[
    ["lst_markaz","Executive Vice President - Wealth Management and Business Development","executive","ns"]]},
  {id:"maha_al_kadi", n:"Maha Al-Kadi", t:2, p:58, s:"finance", roles:[
    ["lst_markaz","Senior Vice President - Support Services","executive","ns"]]},
  {id:"anu_abraham", n:"Anu Abraham", t:2, p:58, s:"finance", roles:[
    ["lst_markaz","Senior Vice President - Compliance","executive","ns"]]},
  {id:"asaad_al_banwan", n:"Asaad Al-Banwan", t:2, p:62, s:"industry", roles:[
    ["lst_cable","Chairman","board","ns"]]},
  {id:"bader_naser_al", n:"Bader Naser Al-Kharafi", t:2, p:62, s:"industry", roles:[
    ["lst_cable","Vice Chairman","board","ns"]]},
  {id:"juhail_mohammad_abdul", n:"Juhail Mohammad Abdul-Rahman", t:2, p:52, s:"industry", roles:[
    ["lst_cable","Board Member","board","ns"]]},
  {id:"bader_mohammad_abdul", n:"Bader Mohammad Abdul-Wahab", t:2, p:52, s:"industry", roles:[
    ["lst_cable","Board Member","board","ns"]]},
  {id:"sabah_khalid_saleh", n:"Sabah Khalid Saleh Al-Ghunaim", t:2, p:52, s:"industry", roles:[
    ["lst_cable","Board Member","board","ns"]]},
  {id:"jamal_naser_hamad", n:"Jamal Naser Hamad Al Falah", t:2, p:52, s:"industry", roles:[
    ["lst_cable","Board Member","board","ns"]]},
  {id:"yousef_ibrahim_yousef", n:"Yousef Ibrahim Yousef Al-Raqm", t:2, p:52, s:"industry", roles:[
    ["lst_cable","Board Member","board","ns"]]},
  {id:"mohammad_saad_mohammad", n:"Mohammad Saad Mohammad", t:2, p:52, s:"industry", roles:[
    ["lst_cable","Board Member","board","ns"]]},
  {id:"basel_omran_kanaan", n:"Basel Omran Kanaan", t:2, p:60, s:"industry", roles:[
    ["lst_cable","Chief Executive Officer","executive","v"]]},
  {id:"tareq_fahad_alothman", n:"Tareq Fahad AlOthman", t:2, p:62, s:"industry", roles:[
    ["lst_humansoft","Chairman","board","v"]]},
  {id:"hassan_al_ali", n:"Hassan Al-Ali", t:2, p:52, s:"industry", roles:[
    ["lst_humansoft","Board Member","board","v"]]},
  {id:"abdulrazzaq_mohammed", n:"Abdulrazzaq Mohammed", t:2, p:52, s:"industry", roles:[
    ["lst_humansoft","Independent Board Member","board","v"]]},
  {id:"atef_bin_saeed", n:"Atef bin Saeed bin Rashid Al-Siyabi", t:2, p:52, s:"comm", roles:[
    ["zain","Board Member","board","v"]]},
  {id:"shukri_abdulaziz_al", n:"Shukri Abdulaziz Al-Mahrous", t:2, p:52, s:"energy", roles:[
    ["kipic","Chairman of the Board","board","v"],
    ["q8","Board Member","board","v"]]},
  {id:"areej_yousef_al", n:"Areej Yousef Al-Bahr", t:2, p:52, s:"energy", roles:[
    ["q8","Board Member","board","v"]]},
  {id:"shafi_taleb_al", n:"Shafi Taleb Al-Ajmi", t:2, p:60, s:"energy", roles:[
    ["q8oils","President & CEO of Kuwait Petroleum International (KPI)","executive","v"],
    ["q8","Chief Executive Officer","executive","v"]]},
  {id:"waleed_al_ben", n:"Waleed Al Ben Ali", t:2, p:58, s:"energy", roles:[
    ["q8","Executive Vice President - Planning & Finance","executive","v"]]},
  {id:"imad_a_al", n:"Imad A. Al-Hadlaq", t:2, p:58, s:"energy", roles:[
    ["q8oils","Executive Vice President of Manufacturing at KPI","executive","v"],
    ["q8","Executive Vice President - Manufacturing","executive","v"]]},
  {id:"nadia_bader_al", n:"Nadia Bader Al-Hajji", t:2, p:60, s:"materials", roles:[
    ["equate","Board Chairperson","board","v"],
    ["pic","Chief Executive Officer","executive","v"]]},
  {id:"feras_alawwad", n:"Feras Alawwad", t:2, p:60, s:"materials", roles:[
    ["equate","Board Member","board","v"],
    ["pic","Deputy CEO - Projects & Business Development","executive","v"]]},
  {id:"mohammed_saqr_al", n:"Mohammed Saqr Al-Ghanim", t:2, p:62, s:"industry", roles:[
    ["kotc","Deputy Chairman","board","v"]]},
  {id:"ahmed_youssef_al", n:"Ahmed Youssef Al-Rashdan", t:2, p:52, s:"industry", roles:[
    ["kotc","Board Member","board","v"]]},
  {id:"kholoud_saad_al", n:"Kholoud Saad Al-Mutairi", t:2, p:52, s:"industry", roles:[
    ["kotc","Board Member","board","v"]]},
  {id:"hisham_ahmed_al", n:"Hisham Ahmed Al-Rifai", t:2, p:52, s:"industry", roles:[
    ["kotc","Board Member","board","v"]]},
  {id:"anwar_abdulla_al", n:"Anwar Abdulla Al Mulla", t:2, p:62, s:"conglomerate", roles:[
    ["al_mulla","Chairman","board","v"]]},
  {id:"talal_anwar_al", n:"Talal Anwar Al Mulla", t:2, p:60, s:"conglomerate", roles:[
    ["al_mulla_behbehani","Chairman","board","v"],
    ["al_mulla","Chief Executive Officer","executive","v"]]},
  {id:"abdulla_najeeb_almulla", n:"Abdulla Najeeb Almulla", t:2, p:58, s:"conglomerate", roles:[
    ["al_mulla_exchange","Chairman","board","v"],
    ["al_mulla","Chief Administrative Officer","executive","v"]]},
  {id:"rohit_bhasin", n:"Rohit Bhasin", t:2, p:58, s:"conglomerate", roles:[
    ["al_mulla","Chief Financial Officer","executive","v"]]},
  {id:"kutayba_y_alghanim", n:"Kutayba Y. Alghanim", t:2, p:62, s:"conglomerate", roles:[
    ["alghanim","Executive Chairman","board","v"],
    ["xcite_electronics","Executive Chairman","board","v"],
    ["alghanim_sons_grp","Executive Chairman","board","v"]]},
  {id:"robert_etman", n:"Robert Etman", t:2, p:62, s:"conglomerate", roles:[
    ["alghanim_sons_grp","Advisor to the Chairman","executive","v"]]},
  {id:"george_lambros", n:"George Lambros", t:2, p:58, s:"conglomerate", roles:[
    ["alghanim_sons_grp","Chief Human Resource Officer","executive","v"]]},
  {id:"hashim_gillani", n:"Hashim Gillani", t:2, p:58, s:"conglomerate", roles:[
    ["alghanim_sons_grp","President - Industrial Group and Corporate Business Development","executive","v"]]},
  {id:"sabeeh_abdulaziz_al", n:"Sabeeh Abdulaziz Al-Mukhaizeem", t:2, p:62, s:"gov", roles:[
    ["mew_kuwait","Minister of Electricity, Water and Renewable Energy","executive","v"],
    ["kdipa","Chairman of the Board of Directors","board","v"]]},
  {id:"muhannad_al_sane", n:"Muhannad Al-Sane", t:2, p:52, s:"gov", roles:[
    ["kdipa","Board Member","board","v"]]},
  {id:"zyad_al_najm", n:"Zyad Al-Najm", t:2, p:52, s:"gov", roles:[
    ["kdipa","Board Member","board","v"]]},
  {id:"nimer_fahd_al", n:"Nimer Fahd Al-Malik Al-Sabah", t:2, p:58, s:"energy", roles:[
    ["moo_kw","Undersecretary of the Ministry of Oil","executive","ns"]]},
  {id:"isam_shomaly", n:"Isam Shomaly", t:2, p:62, s:"materials", roles:[
    ["equate","Board Deputy Chairman","board","v"]]},
  {id:"luis_antuna", n:"Luis Antuna", t:2, p:52, s:"materials", roles:[
    ["equate","Board Member","board","v"]]},
  {id:"dabbous_aldabbous", n:"Dabbous AlDabbous", t:2, p:52, s:"materials", roles:[
    ["lst_bpcc","Chairman of the Board","board","v"],
    ["equate","Board Member","board","v"]]},
  {id:"asma_alqallaf", n:"Asma Alqallaf", t:2, p:52, s:"materials", roles:[
    ["equate","Board Member","board","v"]]},
  {id:"ahmad_alrashdan", n:"Ahmad Alrashdan", t:2, p:52, s:"materials", roles:[
    ["equate","Board Member","board","v"]]},
  {id:"wafa_al_othman", n:"Wafa Al Othman", t:2, p:52, s:"materials", roles:[
    ["equate","Board Member","board","v"]]},
  {id:"stephanie_kalil", n:"Stephanie Kalil", t:2, p:52, s:"materials", roles:[
    ["equate","Board Member","board","v"]]},
  {id:"luciano_poli", n:"Luciano Poli", t:2, p:52, s:"materials", roles:[
    ["equate","Board Member","board","v"]]},
  {id:"jack_broodo", n:"Jack Broodo", t:2, p:52, s:"materials", roles:[
    ["equate","Board Member","board","v"]]},
  {id:"naser_aldousari", n:"Naser Aldousari", t:2, p:60, s:"materials", roles:[
    ["equate","President & CEO","executive","v"]]},
  {id:"phisanu_sermchaiwong", n:"Phisanu Sermchaiwong", t:2, p:58, s:"materials", roles:[
    ["equate","Chief Financial Officer","executive","v"]]},
  {id:"salman_alajmi", n:"Salman Alajmi", t:2, p:58, s:"materials", roles:[
    ["equate","Vice President, Technical Services","executive","v"]]},
  {id:"sudhir_shenoy", n:"Sudhir Shenoy", t:2, p:58, s:"materials", roles:[
    ["equate","Senior Vice President","executive","v"]]},
  {id:"issam_lazraq", n:"Issam Lazraq", t:2, p:58, s:"materials", roles:[
    ["equate","Senior Vice President","executive","v"]]},
  {id:"ned_issa", n:"Ned Issa", t:2, p:58, s:"materials", roles:[
    ["equate","Vice President, Operations","executive","v"]]},
  {id:"loay_jassim_al", n:"Loay Jassim Al-Kharafi", t:2, p:58, s:"conglomerate", roles:[
    ["lst_valmore","Board Member (former Chairman)","board","ns"],
    ["kharafi","CEO, Mohamed Abdul Mohsen Al-Kharafi & Sons Company","executive","v"]]},
  {id:"noor_al_jassem", n:"Noor Al-Jassem", t:2, p:52, s:"industry", roles:[
    ["kuwaitairways","Board Member (former)","board","ns","former:until 2026"]]},
  {id:"mishari_al_hunaidi", n:"Mishari Al-Hunaidi", t:2, p:52, s:"industry", roles:[
    ["kuwaitairways","Board Member (former)","board","ns","former:until 2026"]]},
  {id:"abdul_wahab_al", n:"Abdul Wahab Al-Shatti", t:2, p:60, s:"industry", roles:[
    ["kuwaitairways","Chief Executive Officer (2025–Dec 2026)","executive","ns","former:until Dec 2026"]]},
  {id:"con_korfiatis", n:"Con Korfiatis", t:2, p:60, s:"industry", roles:[
    ["kuwaitairways","Chief Executive Officer","executive","v"]]},
  {id:"faisal_bader_al", n:"Faisal Bader Al-Sayer", t:2, p:62, s:"conglomerate", roles:[
    ["alsayer","Chairman","board","v"]]},
  {id:"musaed_bader_al", n:"Musaed Bader Al-Sayer", t:2, p:62, s:"conglomerate", roles:[
    ["lst_facil","Board Member","board","ns"],
    ["alsayer","Vice Chairman","board","ns"]]},
  {id:"mohamed_naser_al", n:"Mohamed Naser Al-Sayer", t:2, p:52, s:"conglomerate", roles:[
    ["alsayer","Executive Board Member","board","ns"]]},
  {id:"mubarak_naser_al", n:"Mubarak Naser Al-Sayer", t:2, p:60, s:"conglomerate", roles:[
    ["alsayer","Chief Executive Officer","executive","v"]]},
  {id:"othman_tawfiqi", n:"Othman Tawfiqi", t:2, p:62, s:"tech", roles:[
    ["knet","Vice Chairman of the Board","board","ns"]]},
  {id:"esam_alkheshnam", n:"Esam Alkheshnam", t:2, p:60, s:"tech", roles:[
    ["knet","Chief Executive Officer","executive","v"]]},
  {id:"khalid_sulaiman_al", n:"Khalid Sulaiman Al Jarrallah", t:2, p:58, s:"gov", roles:[
    ["mofa_kw","Deputy Minister of Foreign Affairs","executive","ns"]]},
  {id:"abdulmohsen_j_al", n:"Abdulmohsen J. Al-Zaid", t:2, p:58, s:"gov", roles:[
    ["mofa_kw","Assistant Foreign Minister for Protocol Affairs","executive","ns"]]},
  {id:"meshal_salem_alhubail", n:"Meshal Salem AlHubail", t:2, p:58, s:"gov", roles:[
    ["mofa_kw","Deputy Assistant Foreign Minister for the Office of the Deputy Minister","executive","ns"]]},
  {id:"khaled_tuwaim_al", n:"Khaled Tuwaim Al-Ajmi", t:2, p:58, s:"gov", roles:[
    ["mofa_kw","Deputy Assistant Foreign Minister for Protocol Affairs","executive","ns"]]},
  {id:"salama_ibrahim_salama", n:"Salama Ibrahim Salama", t:2, p:58, s:"sovereign", roles:[
    ["pifss","Deputy Director General for Insurance Affairs and Automated Systems","executive","ns"]]},
  {id:"abdullah_al_mudayris", n:"Abdullah Al-Mudayris", t:2, p:58, s:"sovereign", roles:[
    ["pifss","Deputy Director General for Investment, Financial and Administrative Affairs","executive","ns"]]},
  {id:"omar_saud_abdulaziz", n:"Omar Saud Abdulaziz Al-Omar", t:2, p:58, s:"gov", roles:[
    ["moinfo_kw","Minister of State for Communications and Information Technology Affairs and Acting Minister of Information and Culture","executive","v"]]},
  {id:"saad_mohammed_abdullah", n:"Saad Mohammed Abdullah Al Saad", t:2, p:62, s:"finance", roles:[
    ["lst_nind","Chairman of the Board","board","v"]]},
  {id:"sulaiman_hamad_mohammed", n:"Sulaiman Hamad Mohammed Al Dalali", t:2, p:62, s:"finance", roles:[
    ["lst_nind","Vice Chairman of the Board","board","v"]]},
  {id:"abdulaziz_ibrahim_al", n:"Abdulaziz Ibrahim Al-Rabiah", t:2, p:52, s:"finance", roles:[
    ["lst_nind","Board Member","board","v"]]},
  {id:"hussam_fawzi_mohammed", n:"Hussam Fawzi Mohammed Al-Kharafi", t:2, p:52, s:"finance", roles:[
    ["lst_nind","Board Member","board","v"]]},
  {id:"maha_khalid_al", n:"Maha Khalid Al-Ghunaim", t:2, p:52, s:"finance", roles:[
    ["lst_nind","Independent Board Member","board","v"]]},
  {id:"ahmed_mohammed_hassan", n:"Ahmed Mohammed Hassan", t:2, p:60, s:"finance", roles:[
    ["lst_nind","Chief Executive Officer","executive","v"]]},
  {id:"mubasher_sheikh", n:"Mubasher Sheikh", t:2, p:58, s:"finance", roles:[
    ["lst_nind","Chief Financial Officer","executive","ns"]]},
  {id:"khalid_al_saad", n:"Khalid Al Saad", t:2, p:58, s:"finance", roles:[
    ["lst_nind","Executive Manager - Direct Investment Department","executive","ns"]]},
  {id:"fadi_abdel_salam", n:"Fadi Abdel Salam", t:2, p:58, s:"finance", roles:[
    ["lst_nind","Group Risk and Compliance Manager","executive","ns"]]},
  {id:"khaled_ali_al_b", n:"Khaled Ali Al-Ghanim", t:2, p:62, s:"materials", roles:[
    ["lst_bpcc","Vice Chairman of the Board","board","v"]]},
  {id:"saud_abdulaziz_al", n:"Saud Abdulaziz Al-Babtain", t:2, p:52, s:"materials", roles:[
    ["lst_bpcc","Board Member","board","v"]]},
  {id:"khaled_abdulaziz_al", n:"Khaled Abdulaziz Al-Muraikhi", t:2, p:52, s:"materials", roles:[
    ["lst_bpcc","Board Member","board","v"]]},
  {id:"ahmad_al_gumar", n:"Ahmad Al Gumar", t:2, p:58, s:"materials", roles:[
    ["lst_bpcc","Chief Investment Officer","executive","ns"]]},
  {id:"mohammad_al_bahar", n:"Mohammad Al Bahar", t:2, p:58, s:"materials", roles:[
    ["lst_bpcc","Secretary of the Board of Directors","executive","ns"]]},
  {id:"abdulrahman_mousa_al", n:"Abdulrahman Mousa Al Ma'rouf", t:2, p:62, s:"industry", roles:[
    ["lst_cgc","Chairman (Non-Executive)","board","v"]]},
  {id:"raad_khalaf_al", n:"Raad Khalaf Al Abdullah", t:2, p:62, s:"industry", roles:[
    ["lst_cgc","Vice Chairman (Executive)","board","v"]]},
  {id:"bader_meshari_al", n:"Bader Meshari Al Homaizi", t:2, p:52, s:"industry", roles:[
    ["lst_cgc","Independent Board Member","board","v"]]},
  {id:"jasem_a_m", n:"Jasem A M Ramadhan", t:2, p:52, s:"industry", roles:[
    ["lst_cgc","Independent Board Member","board","v"]]},
  {id:"sulaiman_abdulrahman_al", n:"Sulaiman Abdulrahman Al Ma'rouf", t:2, p:60, s:"industry", roles:[
    ["lst_cgc","Board Member & Chief Executive Officer","executive","v"]]},
  {id:"mousa_ahmad_al", n:"Mousa Ahmad Al Ma'rouf", t:2, p:52, s:"industry", roles:[
    ["lst_cgc","Board Member (Executive)","board","v"]]},
  {id:"ahmad_ali_al", n:"Ahmad Ali Al-Oklah", t:2, p:58, s:"industry", roles:[
    ["lst_cgc","Secretary of the Board of Directors","executive","ns"]]},
  {id:"taibah_mohammad_al", n:"Taibah Mohammad Al Qatami", t:2, p:52, s:"finance", roles:[
    ["lst_ninv","Board Member","board","v"]]},
  {id:"fahad_abdulrahman_al", n:"Fahad Abdulrahman Al Mukhaizim", t:2, p:60, s:"finance", roles:[
    ["maqasa_kcc","Chairman","board","v"],
    ["lst_ninv","Board Member & Chief Executive Officer","executive","v"]]},
  {id:"almuthana_m_al", n:"AlMuthana M. Al Maktoum", t:2, p:60, s:"finance", roles:[
    ["lst_ninv","Managing Director - Wealth Management Sector","executive","ns"]]},
  {id:"shahnaz_bachai", n:"Shahnaz Bachai", t:2, p:60, s:"finance", roles:[
    ["lst_ninv","Managing Director - Operations & Settlements Sector","executive","ns"]]},
  {id:"abdulaziz_nasser_al", n:"Abdulaziz Nasser Al-Marzouq", t:2, p:58, s:"gov", roles:[
    ["cabinet_kw","Minister of State for Economic Affairs and Investment","executive","v"],
    ["moci_kw","Acting Minister of Commerce & Industry","executive","ns"]]},
  {id:"marwa_badah_musallam", n:"Marwa Badah Musallam Al-Juaidan", t:2, p:58, s:"gov", roles:[
    ["moci_kw","Assistant Undersecretary","executive","ns"]]},
  {id:"farqad_abdullah_al", n:"Farqad Abdullah Al Sane", t:2, p:62, s:"finance", roles:[
    ["lst_gins","Group Chairman","board","v"]]},
  {id:"khaled_saoud_al", n:"Khaled Saoud Al Hasan", t:2, p:60, s:"finance", roles:[
    ["kuwait_insurance_fed","Chairman","board","ns"],
    ["lst_bkikwt","Vice-Chairman","board","v"],
    ["lst_gins","Group Chief Executive Officer","executive","v"]]},
  {id:"abdullah_ali_abdullah", n:"Abdullah Ali Abdullah Al-Salem Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["mod_kuwait","Minister of Defence","executive","v"]]},
  {id:"abdullah_mishal_mubarak", n:"Abdullah Mishal Mubarak Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["mod_kuwait","Undersecretary of the Ministry of Defence","executive","ns"]]},
  {id:"wael_nasser_hamoud", n:"Wael Nasser Hamoud Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["mod_kuwait","Assistant Undersecretary of the Ministry of Defence","executive","ns"]]},
  {id:"anoud_saleh_abdullah", n:"Anoud Saleh Abdullah Al-Turaiman", t:2, p:58, s:"gov", roles:[
    ["mod_kuwait","Assistant Undersecretary of the Ministry of Defence","executive","ns"]]},
  {id:"salem_nawaf_al", n:"Salem Nawaf Al-Ahmad Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["moi_kuwait","Undersecretary of the Ministry of Interior","executive","v"]]},
  {id:"ali_musfir_al", n:"Ali Musfir Al-Adwani", t:2, p:58, s:"gov", roles:[
    ["moi_kuwait","Assistant Undersecretary for Support Security Services (Ministry of Interior)","executive","ns"]]},
  {id:"ahmad_abdulwahab_ahmad", n:"Ahmad Abdulwahab Ahmad Al-Awadhi", t:2, p:58, s:"health", roles:[
    ["moh_kuwait","Minister of Health","executive","v"]]},
  {id:"salman_khalifa_abdullah", n:"Salman Khalifa Abdullah Al-Sabah", t:2, p:58, s:"health", roles:[
    ["moh_kuwait","Undersecretary of the Ministry of Health","executive","v"]]},
  {id:"fatima_abdulrahman_al", n:"Fatima Abdulrahman Al-Najjar", t:2, p:58, s:"health", roles:[
    ["moh_kuwait","Assistant Undersecretary (Ministry of Health)","executive","ns"]]},
  {id:"abdulrahman_faraj_mazi", n:"Abdulrahman Faraj Mazi Al-Mutairi", t:2, p:58, s:"health", roles:[
    ["moh_kuwait","Assistant Undersecretary (Ministry of Health)","executive","ns"]]},
  {id:"sabih_abdulaziz_abdulmohsen", n:"Sabih Abdulaziz Abdulmohsen Al-Mukhaizeem", t:2, p:58, s:"utilities", roles:[
    ["mew_kuwait","Minister of Electricity Water and Renewable Energy","executive","v"]]},
  {id:"adel_mohammed_abdullah", n:"Adel Mohammed Abdullah Al-Zamel", t:2, p:58, s:"utilities", roles:[
    ["mew_kuwait","Undersecretary of the Ministry of Electricity Water and Renewable Energy","executive","v"]]},
  {id:"eid_al_rashidi", n:"Eid Al-Rashidi", t:2, p:58, s:"gov", roles:[
    ["mopw_kw","Acting Undersecretary of the Ministry of Public Works","executive","ns"]]},
  {id:"abdullah_al_mahri", n:"Abdullah Al-Mahri", t:2, p:62, s:"gov", roles:[
    ["kwmun","Chairman of the Municipal Council","board","ns"]]},
  {id:"jassem_hasan_zainal", n:"Jassem Hasan Zainal", t:2, p:62, s:"finance", roles:[
    ["lst_arzan","Vice Chairman and Chief Executive Officer","executive","v"]]},
  {id:"ibrahim_saleh_al", n:"Ibrahim Saleh Al Tharban", t:2, p:52, s:"finance", roles:[
    ["lst_arzan","Board Member","board","v"]]},
  {id:"emad_abdullah_al", n:"Emad Abdullah Al Essa", t:2, p:52, s:"finance", roles:[
    ["lst_acico","Chairman of the Board","board","v"],
    ["lst_arzan","Board Member","board","v"]]},
  {id:"issa_abdullah_al", n:"Issa Abdullah Al Muzaini", t:2, p:52, s:"finance", roles:[
    ["lst_arzan","Board Member","board","v"]]},
  {id:"sulaiman_tareq_al", n:"Sulaiman Tareq Al-Abduljader", t:2, p:52, s:"finance", roles:[
    ["lst_sanam","Vice Chairman & Chief Executive Officer","executive","v"],
    ["lst_arzan","Board Member","board","v"]]},
  {id:"sheikha_bibi_nasser", n:"Sheikha Bibi Nasser Al-Sabah", t:2, p:62, s:"realestate", roles:[
    ["lst_urc","Chairperson of the Board","board","v"]]},
  {id:"mishary_sulaiman_saleh", n:"Mishary Sulaiman Saleh Al Muhailan", t:2, p:60, s:"realestate", roles:[
    ["lst_urc","Group Chief Executive Officer","executive","v"]]},
  {id:"qusai_nasser_al", n:"Qusai Nasser Al-Amer", t:2, p:52, s:"energy", roles:[
    ["kipic","Board Member","board","v"]]},
  {id:"waleed_s_al", n:"Waleed S. Al-Bahar", t:2, p:58, s:"sovereign", roles:[
    ["kfaed","Acting Director General","executive","v"]]},
  {id:"othman_i_al", n:"Othman I. Al-Issa", t:2, p:62, s:"gov", roles:[
    ["maqasa_kcc","Independent Board Member","board","v"],
    ["cma_kuwait","Chairman of the Board of Commissioners","board","v"]]},
  {id:"abdulaziz_f_almarzouq", n:"Abdulaziz F. AlMarzouq", t:2, p:52, s:"gov", roles:[
    ["cma_kuwait","Commissioner","board","v"]]},
  {id:"abdulmohsen_h_al", n:"Abdulmohsen H. Al-Mazidi", t:2, p:52, s:"gov", roles:[
    ["cma_kuwait","Commissioner","board","v"]]},
  {id:"ahmad_a_al", n:"Ahmad A. Al-Qadhi", t:2, p:52, s:"gov", roles:[
    ["cma_kuwait","Commissioner","board","v"]]},
  {id:"fawaz_al_ahmad", n:"Fawaz Al-Ahmad", t:2, p:60, s:"finance", roles:[
    ["kic","Chief Executive Officer","executive","v"]]},
  {id:"faisal_y_almeshari", n:"Faisal Y. AlMeshari", t:2, p:60, s:"finance", roles:[
    ["kic","Deputy CEO - Direct Investment and Corporate Finance","executive","v"]]},
  {id:"imad_a_tifouni", n:"Imad A. Tifouni", t:2, p:60, s:"finance", roles:[
    ["kic","Deputy CEO - Asset Management","executive","v"]]},
  {id:"hany_a_elnowaihy", n:"Hany A. Elnowaihy", t:2, p:58, s:"finance", roles:[
    ["kic","Chief Financial Officer","executive","v"]]},
  {id:"amer_faisal_al", n:"Amer Faisal Al Bader", t:2, p:62, s:"industry", roles:[
    ["kpa","Vice Chairman","board","v"]]},
  {id:"khaled_salem_al", n:"Khaled Salem Al Sabah", t:2, p:58, s:"industry", roles:[
    ["kpa","Director General and Board Member","executive","v"]]},
  {id:"bashayer_salah_al", n:"Bashayer Salah Al Ghanim", t:2, p:52, s:"industry", roles:[
    ["kpa","Board Member","board","v"]]},
  {id:"atef_ali_al", n:"Atef Ali Al Habishi", t:2, p:52, s:"industry", roles:[
    ["kpa","Board Member (Assistant Undersecretary","board","ns"]]},
  {id:"yousef_khaled_al_b", n:"Yousef Khaled Al Nuwaiyef", t:2, p:52, s:"industry", roles:[
    ["kpa","Board Member (Director General","board","ns"]]},
  {id:"aliyah_abdulsamad_al", n:"Aliyah Abdulsamad Al Ariyan", t:2, p:52, s:"industry", roles:[
    ["kpa","Board Member","board","v"]]},
  {id:"musaed_abdulsalam_al", n:"Musaed Abdulsalam Al Shatty", t:2, p:52, s:"industry", roles:[
    ["kpa","Board Member","board","v"]]},
  {id:"fatima_ahmad_al", n:"Fatima Ahmad Al Kandari", t:2, p:58, s:"industry", roles:[
    ["kpa","Acting Assistant Director General - Administrative and Financial Affairs and Doha Port","executive","v"]]},
  {id:"ahmad_almujalham", n:"Ahmad Almujalham", t:2, p:62, s:"utilities", roles:[
    ["shamalazzour","Chairman of the Board","board","v"]]},
  {id:"balwinder_panesar", n:"Balwinder Panesar", t:2, p:62, s:"utilities", roles:[
    ["shamalazzour","Vice Chairman","board","v"]]},
  {id:"paul_l_floyd", n:"Paul L. Floyd", t:2, p:60, s:"utilities", roles:[
    ["shamalazzour","Chief Executive Officer and Director","executive","v"]]},
  {id:"samson_fernando", n:"Samson Fernando", t:2, p:58, s:"utilities", roles:[
    ["shamalazzour","Chief Financial Officer","executive","v"]]},
  {id:"abdulaziz_al_hedaib", n:"Abdulaziz Al-Hedaib", t:2, p:52, s:"utilities", roles:[
    ["shamalazzour","Board Member","board","v"]]},
  {id:"john_h_clark", n:"John H. Clark", t:2, p:52, s:"utilities", roles:[
    ["shamalazzour","Board Member","board","v"]]},
  {id:"eyad_al_falah", n:"Eyad Al-Falah", t:2, p:52, s:"utilities", roles:[
    ["lst_beyout","Chairman","board","v"],
    ["shamalazzour","Board Member","board","v"]]},
  {id:"fatima_a_al", n:"Fatima A. Al-Homaidan", t:2, p:52, s:"utilities", roles:[
    ["shamalazzour","Board Member","board","v"]]},
  {id:"taizo_matsuda", n:"Taizo Matsuda", t:2, p:52, s:"utilities", roles:[
    ["shamalazzour","Board Member","board","v"]]},
  {id:"julien_diaz", n:"Julien Diaz", t:2, p:52, s:"utilities", roles:[
    ["shamalazzour","Non-Executive Director","board","v"]]},
  {id:"khaled_mohammad_abdullah", n:"Khaled Mohammad Abdullah Al-Zamel", t:2, p:62, s:"comm", roles:[
    ["citra","Chairman of the Board of Directors","board","v"]]},
  {id:"manal_khaled_saleh", n:"Manal Khaled Saleh Al-Mazyad", t:2, p:62, s:"comm", roles:[
    ["citra","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"waleed_issa_abdullah", n:"Waleed Issa Abdullah Al-Hasawi", t:2, p:52, s:"comm", roles:[
    ["citra","Executive Board Member","board","v"]]},
  {id:"dhari_adel_abdulrahman", n:"Dhari Adel Abdulrahman Al-Huwail", t:2, p:52, s:"comm", roles:[
    ["citra","Executive Board Member","board","v"]]},
  {id:"muneerah_saleh_namsh", n:"Muneerah Saleh Namsh Al-Namsh", t:2, p:52, s:"comm", roles:[
    ["citra","Non-Executive Board Member","board","v"]]},
  {id:"zainab_monjed_al", n:"Zainab Monjed Al-Bader Al-Qenaei", t:2, p:52, s:"comm", roles:[
    ["citra","Non-Executive Board Member","board","v"]]},
  {id:"abdullah_fahad_abdullah", n:"Abdullah Fahad Abdullah Al-Khuzam", t:2, p:52, s:"comm", roles:[
    ["citra","Non-Executive Board Member","board","v"]]},
  {id:"khaled_mahmoud_alqurawi", n:"Khaled Mahmoud AlQurawi", t:2, p:58, s:"comm", roles:[
    ["citra","Head of Corporate Services Sector (Acting)","executive","v"]]},
  {id:"layali_abdullah_almanasouri", n:"Layali Abdullah AlManasouri", t:2, p:58, s:"comm", roles:[
    ["citra","Head of Policies and Regulations Sector (Acting)","executive","v"]]},
  {id:"athbi_jaber_alsabah", n:"Athbi Jaber AlSabah", t:2, p:58, s:"comm", roles:[
    ["citra","Head of Supervision Sector (Acting)","executive","v"]]},
  {id:"jarrah_ibrahim_alsaleh", n:"Jarrah Ibrahim Alsaleh", t:2, p:58, s:"comm", roles:[
    ["citra","Head of Strategy Planning and Governance Management Sector (Acting)","executive","v"]]},
  {id:"nasser_bin_hamad", n:"Nasser Bin Hamad Bin Nasser Al Thani", t:2, p:62, s:"comm", roles:[
    ["ooredoo_kuwait","Chairman of the Board","board","v"]]},
  {id:"hamad_yehia_al", n:"Hamad Yehia Al-Nuaimi", t:2, p:62, s:"comm", roles:[
    ["ooredoo_kuwait","Vice Chairman of the Board","board","v"]]},
  {id:"hilal_mohammed_al", n:"Hilal Mohammed Al Khulifi", t:2, p:52, s:"comm", roles:[
    ["ooredoo_kuwait","Board Member","board","v"]]},
  {id:"nael_abdulla_al", n:"Nael Abdulla Al Awadi", t:2, p:52, s:"comm", roles:[
    ["ooredoo_kuwait","Board Member","board","v"]]},
  {id:"mohammed_sabri_al", n:"Mohammed Sabri Al Zaidan", t:2, p:52, s:"comm", roles:[
    ["ooredoo_kuwait","Board Member","board","v"]]},
  {id:"yousuf_mubrak_al", n:"Yousuf Mubrak Al-Sellili", t:2, p:52, s:"comm", roles:[
    ["ooredoo_kuwait","Board Member","board","v"]]},
  {id:"hassan_ismail_al", n:"Hassan Ismail Al Emadi", t:2, p:52, s:"comm", roles:[
    ["ooredoo_kuwait","Board Member","board","v"]]},
  {id:"nasser_issa_al", n:"Nasser Issa Al Hitmi", t:2, p:52, s:"comm", roles:[
    ["ooredoo_kuwait","Board Member","board","v"]]},
  {id:"fatena_abdel_al", n:"Fatena Abdel Al Ahmed", t:2, p:52, s:"comm", roles:[
    ["ooredoo_kuwait","Board Secretary","board","v"]]},
  {id:"abdulaziz_al_babtain", n:"Abdulaziz Al-Babtain", t:2, p:60, s:"comm", roles:[
    ["ooredoo_kuwait","Chief Executive Officer","executive","v"]]},
  {id:"htar_thant_zin", n:"Htar Thant Zin", t:2, p:58, s:"comm", roles:[
    ["ooredoo_kuwait","Chief Commercial Officer","executive","v"]]},
  {id:"fadi_kawar", n:"Fadi Kawar", t:2, p:58, s:"comm", roles:[
    ["ooredoo_kuwait","Chief Finance Officer","executive","v"]]},
  {id:"omar_al_bassam", n:"Omar Al-Bassam", t:2, p:58, s:"comm", roles:[
    ["ooredoo_kuwait","Chief Human Resources & Administration Services Officer","executive","v"]]},
  {id:"issa_haidar", n:"Issa Haidar", t:2, p:58, s:"comm", roles:[
    ["ooredoo_kuwait","Chief Technology Officer","executive","v"]]},
  {id:"basel_ramadan", n:"Basel Ramadan", t:2, p:58, s:"comm", roles:[
    ["ooredoo_kuwait","Chief Legal and Regulatory Officer","executive","v"]]},
  {id:"ahmad_al_khamees", n:"Ahmad Al-Khamees", t:2, p:58, s:"comm", roles:[
    ["ooredoo_kuwait","Chief Audit Executive","executive","v"]]},
  {id:"amadou_ndiaye", n:"Amadou Ndiaye", t:2, p:58, s:"comm", roles:[
    ["ooredoo_kuwait","Senior Director - Corporate Security","executive","v"]]},
  {id:"saud_abdulaziz_al_b", n:"Saud Abdulaziz Al-Duaij", t:2, p:46, s:"comm", roles:[
    ["ooredoo_kuwait","Head of Enterprise Risk Management","executive","v"]]},
  {id:"fahad_ali_alghanem", n:"Fahad Ali Alghanem", t:2, p:62, s:"health", roles:[
    ["daralshifa","Chairman","board","v"]]},
  {id:"abdullah_muhammed_alshatti", n:"Abdullah Muhammed Alshatti", t:2, p:62, s:"health", roles:[
    ["lst_aayan","Chief Executive Officer","executive","ns"],
    ["daralshifa","Vice Chairman","board","v"]]},
  {id:"bader_jeraq", n:"Bader Jeraq", t:2, p:52, s:"health", roles:[
    ["daralshifa","Board Member","board","v"]]},
  {id:"bader_al_hosaini", n:"Bader Al-Hosaini", t:2, p:52, s:"health", roles:[
    ["daralshifa","Board Member","board","v"]]},
  {id:"qais_al_ghanem", n:"Qais Al Ghanem", t:2, p:52, s:"health", roles:[
    ["daralshifa","Board Member","board","v"]]},
  {id:"abdullah_khalaf_abo", n:"Abdullah Khalaf Abo-Hadeda", t:2, p:52, s:"health", roles:[
    ["daralshifa","Board Member","board","v"]]},
  {id:"ahmad_nasrallah", n:"Ahmad Nasrallah", t:2, p:60, s:"health", roles:[
    ["daralshifa","Chief Executive Officer","executive","v"]]},
  {id:"yousif_alzafiri", n:"Yousif Alzafiri", t:2, p:58, s:"health", roles:[
    ["daralshifa","Chief Medical Officer","executive","v"]]},
  {id:"rashid_al_enezi", n:"Rashid Al-Enezi", t:2, p:46, s:"gov", roles:[
    ["pahw","Acting General Manager","executive","v"]]},
  {id:"amina_abdul_karim", n:"Amina Abdul Karim Al-Awadi", t:2, p:58, s:"gov", roles:[
    ["pahw","Deputy Director General for Control and Information Systems Affairs","executive","v"]]},
  {id:"fatima_hamza_abbas", n:"Fatima Hamza Abbas Naqi", t:2, p:46, s:"gov", roles:[
    ["pahw","Deputy General Manager for Applications and Allocation Affairs","executive","v"]]},
  {id:"omar_mohammed_abdul", n:"Omar Mohammed Abdul Rahman Al-Ruwaih", t:2, p:46, s:"gov", roles:[
    ["pahw","Deputy General Manager for Implementation Affairs","executive","v"]]},
  {id:"ahmed_mohammed_al", n:"Ahmed Mohammed Al-Ansari", t:2, p:58, s:"gov", roles:[
    ["pahw","Deputy General Manager for Investment Affairs and Private Sector Projects","executive","v"]]},
  {id:"bader_al_subaie", n:"Bader Al-Subaie", t:2, p:46, s:"gov", roles:[
    ["pahw","Deputy General Manager for Distribution and Documentation Affairs","executive","v"]]},
  {id:"nasser_adel_ibrahim", n:"Nasser Adel Ibrahim Khraibet", t:2, p:46, s:"gov", roles:[
    ["pahw","Deputy General Manager for Planning and Design Affairs","executive","v"]]},
  {id:"ali_muhammad_al", n:"Ali Muhammad Al-Bannai", t:2, p:58, s:"gov", roles:[
    ["pahw","Deputy Director General for Finance and Personnel Affairs","executive","v"]]},
  {id:"fahad_mutlaq_al", n:"Fahad Mutlaq Al-Shariaan", t:2, p:62, s:"industry", roles:[
    ["pai","Chairman of the Board (Minister of Trade and Industry)","board","v"]]},
  {id:"fahad_yaqoub_al_b", n:"Fahad Yaqoub Al Joaan", t:2, p:52, s:"industry", roles:[
    ["pai","Board Member","board","v"]]},
  {id:"abdul_karim_taqi", n:"Abdul Karim Taqi Abdul Karim", t:2, p:52, s:"industry", roles:[
    ["pai","Board Member","board","v"]]},
  {id:"suleiman_abdulaziz_al", n:"Suleiman Abdulaziz Al-Fahd", t:2, p:52, s:"industry", roles:[
    ["pai","Board Member","board","v"]]},
  {id:"shamlan_humoud_omar", n:"Shamlan Humoud Omar Al-Gehadely", t:2, p:58, s:"industry", roles:[
    ["pai","General Director (Assigned)","executive","v"]]},
  {id:"jarallah_falah_tani", n:"Jarallah Falah Tani Al-Dousari", t:2, p:58, s:"industry", roles:[
    ["pai","Deputy General Director of Administration and Financial Affairs","executive","v"]]},
  {id:"fahad_al_humaidi", n:"Fahad Al Humaidi Al Daihani", t:2, p:62, s:"materials", roles:[
    ["pic","Chairman","board","v"]]},
  {id:"mona_jassim_al", n:"Mona Jassim Al Obaid", t:2, p:52, s:"materials", roles:[
    ["pic","Board Member","board","v"]]},
  {id:"nadia_bader_alhaji", n:"Nadia Bader Alhaji", t:2, p:60, s:"materials", roles:[
    ["pic","Chief Executive Officer","executive","v"]]},
  {id:"nawaf_a_arhamah", n:"Nawaf A. Arhamah", t:2, p:62, s:"education", roles:[
    ["gust","Chairman of the Board of Trustees","board","v"]]},
  {id:"sobolik_kristin", n:"Sobolik Kristin", t:2, p:52, s:"education", roles:[
    ["gust","Board of Trustees Member","board","v"]]},
  {id:"nader_a_aljalal", n:"Nader A. AlJalal", t:2, p:52, s:"education", roles:[
    ["gust","Board of Trustees Member","board","v"]]},
  {id:"abdullah_al_ahmad", n:"Abdullah Al-Ahmad Al-Humoud Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["epa_kuwait","Director General","executive","v"]]},
  {id:"mohammed_al_yousef", n:"Mohammed Al-Yousef", t:2, p:46, s:"consumer_stap", roles:[
    ["paafr","Head of the Public Authority for Agriculture Affairs and Fish Resources","executive","v"]]},
  {id:"samer_sayegh", n:"Samer Sayegh", t:2, p:58, s:"consumer_disc", roles:[
    ["xcite_electronics","President – Retail Distribution F&B and Customer Engagement","executive","v"]]},
  {id:"mahmoud_ahmad_abdulrahman", n:"Mahmoud Ahmad Abdulrahman", t:2, p:62, s:"comm", roles:[
    ["lst_stc","Chairman of the Board","board","v"]]},
  {id:"moaeed_huwaij_alsaloom", n:"Moaeed Huwaij Alsaloom", t:2, p:62, s:"comm", roles:[
    ["lst_stc","Vice Chairman of the Board (representing stc group)","board","v"]]},
  {id:"abdulaziz_abdullah_al", n:"Abdulaziz Abdullah Al Ghamdi", t:2, p:52, s:"comm", roles:[
    ["lst_stc","Board Member (Representative of Saudi Telecom Company)","board","v"]]},
  {id:"bader_saleh_r", n:"Bader Saleh R. Al-Anazi", t:2, p:52, s:"comm", roles:[
    ["lst_stc","Board Member (Representative of stc Gulf Holding)","board","v"]]},
  {id:"turki_a_al", n:"Turki A. Al Naim", t:2, p:52, s:"comm", roles:[
    ["lst_stc","Board Member (Representative of stc Gulf Holding 1)","board","v"]]},
  {id:"zaid_hamad_a", n:"Zaid Hamad A. AlHasson", t:2, p:52, s:"comm", roles:[
    ["lst_stc","Board Member (Representative of stc Gulf Holding 3)","board","v"]]},
  {id:"mohammed_salman_hamoud", n:"Mohammed Salman Hamoud Al-Sabah", t:2, p:52, s:"comm", roles:[
    ["lst_stc","Board Member (Representative of Kuwait Investment Authority)","board","v"]]},
  {id:"mithqal_sartawi", n:"Mithqal Sartawi", t:2, p:52, s:"comm", roles:[
    ["lst_stc","Independent Board Member","board","v"]]},
  {id:"hamad_abdulrahman_al", n:"Hamad Abdulrahman Al Sanea", t:2, p:52, s:"comm", roles:[
    ["lst_stc","Board Member","board","v"]]},
  {id:"muataz_abdullah_aldharrab", n:"Muataz Abdullah Aldharrab", t:2, p:60, s:"comm", roles:[
    ["lst_stc","Chief Executive Officer","executive","v"]]},
  {id:"khalid_fahad_almayouf", n:"Khalid Fahad Almayouf", t:2, p:58, s:"comm", roles:[
    ["lst_stc","Chief Financial Officer","executive","v"]]},
  {id:"dhari_dawood_al", n:"Dhari Dawood Al-Quraishi", t:2, p:58, s:"comm", roles:[
    ["lst_stc","Chief Technology Officer","executive","v"]]},
  {id:"khalid_alsudairy", n:"Khalid AlSudairy", t:2, p:58, s:"comm", roles:[
    ["lst_stc","Chief Strategy Officer","executive","v"]]},
  {id:"issam_issa_al", n:"Issam Issa Al Asousi", t:2, p:58, s:"comm", roles:[
    ["lst_stc","Chief Corporate Affairs Officer","executive","v"]]},
  {id:"amer_essam_atoui", n:"Amer Essam Atoui", t:2, p:58, s:"comm", roles:[
    ["lst_stc","Chief Consumer Officer","executive","v"]]},
  {id:"abdulaziz_saud_al", n:"Abdulaziz Saud Al-Mathkoor", t:2, p:58, s:"comm", roles:[
    ["lst_stc","Chief Human Resources Officer","executive","v"]]},
  {id:"mohammad_fadhel_al", n:"Mohammad Fadhel Al-Sabea", t:2, p:58, s:"comm", roles:[
    ["lst_stc","Chief Audit Executive","executive","v"]]},
  {id:"anowd_hamad_muthaib", n:"Anowd Hamad Muthaib", t:2, p:58, s:"comm", roles:[
    ["lst_stc","Chief Transformation and Synergies Officer","executive","v"]]},
  {id:"farouk_bastaki", n:"Farouk Bastaki", t:2, p:62, s:"tech", roles:[
    ["ntec","Chairman of the Board of Directors","board","v"]]},
  {id:"aliah_al_tameemi", n:"Aliah Al Tameemi", t:2, p:62, s:"tech", roles:[
    ["ntec","Vice Chairman","board","v"]]},
  {id:"fahed_mohammed_al", n:"Fahed Mohammed Al-Rashed", t:2, p:52, s:"tech", roles:[
    ["ntec","Board Member","board","v"]]},
  {id:"adnan_shihab_eldin", n:"Adnan Shihab-Eldin", t:2, p:52, s:"tech", roles:[
    ["ntec","Board Member","board","v"]]},
  {id:"fouzi_al_sultan", n:"Fouzi Al-Sultan", t:2, p:52, s:"tech", roles:[
    ["ntec","Board Member","board","v"]]},
  {id:"anas_meerza", n:"Anas Meerza", t:2, p:60, s:"tech", roles:[
    ["ntec","Group Chief Executive Officer","executive","v"]]},
  {id:"munawar_mohammed", n:"Munawar Mohammed", t:2, p:58, s:"tech", roles:[
    ["ntec","Chief Financial Officer","executive","v"]]},
  {id:"jasem_alsalman", n:"Jasem AlSalman", t:2, p:58, s:"tech", roles:[
    ["ntec","Group Chief Human Resources Officer","executive","ns"]]},
  {id:"bader_ahmad_al", n:"Bader Ahmad Al-Munaifi", t:2, p:60, s:"energy", roles:[
    ["wafra_jo","Deputy Chief Executive Officer - Joint Operations (Kuwait Gulf Oil Company)","executive","v"],
    ["khafji_jo","Chief Executive Officer (Kuwait Gulf Oil Company - KGOC)","executive","ns"],
    ["kgoc","Chief Executive Officer","executive","ns"]]},
  {id:"abdulaziz_sulaiman_al", n:"Abdulaziz Sulaiman Al-Humaidi", t:2, p:46, s:"energy", roles:[
    ["kgoc","Head of Quality Assurance Team","executive","ns"]]},
  {id:"fawaz_khalid_al", n:"Fawaz Khalid Al-Hajri", t:2, p:58, s:"energy", roles:[
    ["kgoc","Head of Personnel and Training Team - Joint Operations Directorate","executive","ns"]]},
  {id:"suhaib_al_sumait", n:"Suhaib Al-Sumait", t:2, p:46, s:"energy", roles:[
    ["kgoc","Head of Power Supply and Distribution Team","executive","ns"]]},
  {id:"saud_al_rashed", n:"Saud Al-Rashed", t:2, p:58, s:"energy", roles:[
    ["kgoc","Head of Workforce and Recruitment Team - Finance and Administration Directorate","executive","ns"]]},
  {id:"sara_al_ayoub", n:"Sara Al-Ayoub", t:2, p:46, s:"energy", roles:[
    ["kgoc","Head of Personnel and Industrial Relations Team","executive","ns"]]},
  {id:"ghazi_al_shammari", n:"Ghazi Al-Shammari", t:2, p:46, s:"energy", roles:[
    ["kgoc","Head of Operations Planning and Capital Budgeting Team","executive","ns"]]},
  {id:"salem_al_juaidi", n:"Salem Al-Juaidi", t:2, p:46, s:"energy", roles:[
    ["kgoc","Head of Performance Management Team","executive","ns"]]},
  {id:"aisha_abdullah", n:"Aisha Abdullah", t:2, p:46, s:"energy", roles:[
    ["kgoc","Head of Strategic Planning Team","executive","ns"]]},
  {id:"nasser_bader_al", n:"Nasser Bader Al-Abd Al-Jader", t:2, p:46, s:"energy", roles:[
    ["kgoc","Head of Commercial Affairs Team for Joint Operations","executive","ns"]]},
  {id:"jawad_ahmed_bukhamseen", n:"Jawad Ahmed Bukhamseen", t:2, p:62, s:"conglomerate", roles:[
    ["bukhamseen","Founder & Chairman","board","v"]]},
  {id:"emad_bukhamseen", n:"Emad Bukhamseen", t:2, p:62, s:"conglomerate", roles:[
    ["bukhamseen","Vice Chairman & Managing Director","executive","v"]]},
  {id:"osama_bukhamseen", n:"Osama Bukhamseen", t:2, p:60, s:"conglomerate", roles:[
    ["bukhamseen","Managing Director","executive","v"]]},
  {id:"areej_al_kandari", n:"Areej Al-Kandari", t:2, p:58, s:"health", roles:[
    ["amiri_hospital","Hospital Director","executive","ns"]]},
  {id:"abdulaziz_saud_al_b", n:"Abdulaziz Saud Al Babtain", t:2, p:62, s:"industry", roles:[
    ["al_babtain","Chairman","board","v"]]},
  {id:"mohammad_abdulaziz_al", n:"Mohammad Abdulaziz Al Babtain", t:2, p:60, s:"industry", roles:[
    ["al_babtain","Board Member","board","v"],
    ["al_babtain","Group CEO","executive","v"]]},
  {id:"ahmad_abdulaziz_al", n:"Ahmad Abdulaziz Al Babtain", t:2, p:52, s:"industry", roles:[
    ["al_babtain","Board Member","board","v"]]},
  {id:"abhishek_mundra", n:"Abhishek Mundra", t:2, p:58, s:"industry", roles:[
    ["al_babtain","Group CFO","executive","v"]]},
  {id:"sameh_darwish", n:"Sameh Darwish", t:2, p:58, s:"industry", roles:[
    ["al_babtain","Group Legal Counsel","executive","v"]]},
  {id:"edrees_al_mansour", n:"Edrees Al Mansour", t:2, p:46, s:"industry", roles:[
    ["al_babtain","Group Human Resource General Manager","executive","v"]]},
  {id:"mustafa_taj", n:"Mustafa Taj", t:2, p:46, s:"industry", roles:[
    ["al_babtain","Switch General Manager","executive","v"]]},
  {id:"hani_rabih_merhi", n:"Hani Rabih Merhi", t:2, p:60, s:"industry", roles:[
    ["al_babtain","FMCG CEO","executive","v"]]},
  {id:"taher_gheewala", n:"Taher Gheewala", t:2, p:58, s:"industry", roles:[
    ["al_babtain","Group IT Manager","executive","v"]]},
  {id:"abdullah_faisal_abdullah", n:"Abdullah Faisal Abdullah Al-Khuzam", t:2, p:62, s:"sovereign", roles:[
    ["national_fund_sme","Vice Chairman","board","v"]]},
  {id:"salma_farqad_abdullah", n:"Salma Farqad Abdullah Al-Sanea", t:2, p:52, s:"sovereign", roles:[
    ["national_fund_sme","Board Member","board","v"]]},
  {id:"eid_naser_alshehri_b", n:"Eid Naser Alshehri Al-Rasheedi", t:2, p:52, s:"sovereign", roles:[
    ["national_fund_sme","Board Member","board","v"]]},
  {id:"nawaf_naser_eid", n:"Nawaf Naser Eid Al-Barrak Al-Rasheedi", t:2, p:52, s:"sovereign", roles:[
    ["national_fund_sme","Board Member","board","v"]]},
  {id:"mohammad_eid_ali", n:"Mohammad Eid Ali Al Adwani", t:2, p:52, s:"sovereign", roles:[
    ["national_fund_sme","Board Member","board","v"]]},
  {id:"musaed_saleh_al", n:"Musaed Saleh Al Mutairi", t:2, p:52, s:"sovereign", roles:[
    ["national_fund_sme","Board Member","board","v"]]},
  {id:"adel_alhasawi", n:"Adel AlHasawi", t:2, p:46, s:"sovereign", roles:[
    ["national_fund_sme","General Manager","executive","ns"]]},
  {id:"sheikh_mubarak_al", n:"Sheikh Mubarak Al-Duaij Al-Ibrahim Al-Sabah", t:2, p:62, s:"comm", roles:[
    ["kuna","Chairman of the Board and Director-General","board","v"]]},
  {id:"mohammad_al_mannai", n:"Mohammad Al-Mannai", t:2, p:58, s:"comm", roles:[
    ["kuna","Acting Director General","executive","v"]]},
  {id:"talal_bader_albahar", n:"Talal Bader AlBahar", t:2, p:62, s:"finance", roles:[
    ["maqasa_kcc","Vice Chairman","board","v"]]},
  {id:"bader_mohammed_alqattan", n:"Bader Mohammed AlQattan", t:2, p:52, s:"finance", roles:[
    ["maqasa_kcc","Non-executive Board Member","board","v"]]},
  {id:"salah_ahmad_alwuhaib", n:"Salah Ahmad AlWuhaib", t:2, p:52, s:"finance", roles:[
    ["lst_kamco","Managing Director - Equity and Fixed Income","executive","v"],
    ["maqasa_kcc","Board Member","board","v"]]},
  {id:"abdullah_hamad_alterkait", n:"Abdullah Hamad AlTerkait", t:2, p:52, s:"finance", roles:[
    ["lst_alsafat","Chairman","board","v"],
    ["maqasa_kcc","Board Member","board","v"]]},
  {id:"izzat_aziz_abouamarah", n:"Izzat Aziz AbouAmarah", t:2, p:52, s:"finance", roles:[
    ["maqasa_kcc","Board Member","board","v"]]},
  {id:"emad_jawad_bukhamseen", n:"Emad Jawad BuKhamseen", t:2, p:52, s:"finance", roles:[
    ["maqasa_kcc","Non-executive Board Member","board","v"]]},
  {id:"nouf_ali_behbehani", n:"Nouf Ali Behbehani", t:2, p:58, s:"gov", roles:[
    ["epa_kuwait","Acting Director General","executive","ns"]]},
  {id:"faisal_al_hasawi", n:"Faisal Al-Hasawi", t:2, p:62, s:"consumer_stap", roles:[
    ["paafr","Chairman","board","v"]]},
  {id:"asmaa_murshid_al", n:"Asmaa Murshid Al-Otaibi", t:2, p:58, s:"consumer_stap", roles:[
    ["paafr","Director General","executive","ns"]]},
  {id:"ghanem_al_ghunaiman", n:"Ghanem Al-Ghunaiman", t:2, p:58, s:"sovereign", roles:[
    ["kfaed","Deputy Director-General","executive","ns"]]},
  {id:"nedhal_al_olayan", n:"Nedhal Al Olayan", t:2, p:58, s:"sovereign", roles:[
    ["kfaed","Deputy Director General","executive","ns"]]},
  {id:"dina_musaed_al", n:"Dina Musaed Al-Mailem", t:2, p:58, s:"education", roles:[
    ["kuwait_university","President","executive","v"]]},
  {id:"abdullah_jawad_ali", n:"Abdullah Jawad Ali Sultan", t:2, p:58, s:"education", roles:[
    ["kuwait_university","Vice President for Research","executive","ns"]]},
  {id:"nourah_al_suwaih", n:"Nourah Al-Suwaih", t:2, p:58, s:"education", roles:[
    ["kuwait_university","Vice President for Health Sciences","executive","ns"]]},
  {id:"anwar_al_rashed", n:"Anwar Al-Rashed", t:2, p:58, s:"health", roles:[
    ["amiri_hospital","Deputy Director of Al-Amiri Hospital","executive","ns"]]},
  {id:"mohammed_hussain_al", n:"Mohammed Hussain Al-Feili", t:2, p:62, s:"gov", roles:[
    ["kcci","Chairman, Transitional Committee exercising the powers of the Board of Directors","board","v"]]},
  {id:"faisal_salman_al", n:"Faisal Salman Al-Humaidan", t:2, p:58, s:"education", roles:[
    ["kisr","Director General","executive","v"]]},
  {id:"fergus_healy", n:"Fergus Healy", t:2, p:60, s:"finance", roles:[
    ["wafra","Interim Chief Executive Officer and Chief Operating Officer","executive","v"]]},
  {id:"adel_a_alderbas", n:"Adel A. Alderbas", t:2, p:58, s:"finance", roles:[
    ["wafra_inc","Chief Investment Officer","executive","v"],
    ["wafra","Chief Investment Officer","executive","v"]]},
  {id:"david_w_hamm", n:"David W. Hamm", t:2, p:60, s:"finance", roles:[
    ["wafra","Senior Managing Director, Head of Real Estate","executive","v"]]},
  {id:"richard_safranek", n:"Richard Safranek", t:2, p:60, s:"finance", roles:[
    ["wafra","Senior Managing Director, Head of Executive, Advisory & Research","executive","v"]]},
  {id:"lauren_rich", n:"Lauren Rich", t:2, p:60, s:"finance", roles:[
    ["wafra","Managing Director, Co-Head of Strategic Partnerships","executive","v"]]},
  {id:"edward_tsai", n:"Edward Tsai", t:2, p:60, s:"finance", roles:[
    ["wafra","Managing Director","executive","v"]]},
  {id:"abdulamir_qasem_jafar", n:"Abdulamir Qasem Jafar Ali", t:2, p:52, s:"realestate", roles:[
    ["lst_urc","Independent Board Member","board","v"]]},
  {id:"faisal_a_s", n:"Faisal A.S. Al-Abdul Razzaq", t:2, p:52, s:"realestate", roles:[
    ["lst_urc","Independent Board Member","board","v"]]},
  {id:"fadel_al_sabah", n:"Fadel Al-Sabah", t:2, p:52, s:"realestate", roles:[
    ["lst_urc","Board Member","board","v"]]},
  {id:"santhosh_kumar_unnikrishnan", n:"Santhosh Kumar Unnikrishnan", t:2, p:58, s:"realestate", roles:[
    ["lst_urc","Group Chief Financial Officer","executive","v"]]},
  {id:"manal_mohammad_al", n:"Manal Mohammad Al-Osfour", t:2, p:58, s:"gov", roles:[
    ["kwmun","Director General of Kuwait Municipality (Acting)","executive","v"]]},
  {id:"mishal_fahad_al", n:"Mishal Fahad Al-Azmi", t:2, p:58, s:"gov", roles:[
    ["kwmun","Deputy Director General for Services Sector Affairs (Acting)","executive","v"]]},
  {id:"adel_y_alghanim", n:"Adel Y. Alghanim", t:2, p:62, s:"consumer_disc", roles:[
    ["ali_alghanim_sons","Group Chairman","board","v"]]},
  {id:"marzooq_adel_alghanim", n:"Marzooq Adel Alghanim", t:2, p:58, s:"consumer_disc", roles:[
    ["ali_alghanim_sons","Group President","executive","v"]]},
  {id:"nasser_adel_alghanim", n:"Nasser Adel Alghanim", t:2, p:58, s:"consumer_disc", roles:[
    ["ali_alghanim_sons","Group Vice President","executive","v"]]},
  {id:"ahmed_adel_alghanim", n:"Ahmed Adel Alghanim", t:2, p:58, s:"consumer_disc", roles:[
    ["ali_alghanim_sons","Group Vice President","executive","v"]]},
  {id:"reem_ghazi_al", n:"Reem Ghazi Al-Fulaij", t:2, p:58, s:"gov", roles:[
    ["pafn","Director General and Chairman of the Board","executive","ns"],
    ["cabinet_kw","Minister of State for Development and Sustainability Affairs","executive","v"]]},
  {id:"tareq_hamad_al", n:"Tareq Hamad Al-Jalahma", t:2, p:58, s:"gov", roles:[
    ["public_auth_sport","Minister of State for Youth and Sports Affairs; Chairman, Public Authority for Sport Board","board","v"],
    ["cabinet_kw","Minister of State for Youth and Sport Affairs","executive","v"]]},
  {id:"hussein_morad_behbehani", n:"Hussein Morad Behbehani", t:2, p:58, s:"conglomerate", roles:[
    ["behbehani","Company Vice President","executive","v"]]},
  {id:"aseel_alawadhi", n:"Aseel AlAwadhi", t:2, p:58, s:"education", roles:[
    ["auk","President","executive","v"]]},
  {id:"abdullah_a_al", n:"Abdullah A. Al-Mutairi", t:2, p:60, s:"energy", roles:[
    ["enertech","Chief Executive Officer","executive","ns"]]},
  {id:"rabab_al_osaimi", n:"Rabab Al-Osaimi", t:2, p:58, s:"gov", roles:[
    ["pam","Director General","executive","v"]]},
  {id:"abdul_ilah_rafie", n:"Abdul Ilah Rafie Marafie", t:2, p:62, s:"conglomerate", roles:[
    ["marafie","Chairman","board","v"]]},
  {id:"abdulhakim_marafie", n:"Abdulhakim Marafie", t:2, p:58, s:"conglomerate", roles:[
    ["marafie","General Director","executive","v"]]},
  {id:"abdul_munaf_marafie", n:"Abdul Munaf Marafie", t:2, p:58, s:"conglomerate", roles:[
    ["marafie","Executive Director","executive","v"]]},
  {id:"waleed_al_nisf", n:"Waleed Al-Nisf", t:2, p:58, s:"comm", roles:[
    ["al_qabas","Editor-in-Chief","executive","v"]]},
  {id:"ahmad_khaled_al_b", n:"Ahmad Khaled Al-Jassar", t:2, p:62, s:"gov", roles:[
    ["csc_kuwait","Chairman","board","v"]]},
  {id:"abeer_abdul_latif", n:"Abeer Abdul Latif Abdul Wahab Al-Fares", t:2, p:58, s:"gov", roles:[
    ["csc_kuwait","Assistant Undersecretary","executive","v"]]},
  {id:"ibrahim_ali_muayyed", n:"Ibrahim Ali Muayyed Al-Hajeri", t:2, p:58, s:"gov", roles:[
    ["csc_kuwait","Assistant Undersecretary","executive","v"]]},
  {id:"narges_yahya_abdul", n:"Narges Yahya Abdul Rasool Hassan", t:2, p:58, s:"gov", roles:[
    ["csc_kuwait","Assistant Undersecretary","executive","v"]]},
  {id:"mohammed_jassem_al", n:"Mohammed Jassem Al-Sager", t:2, p:62, s:"gov", roles:[
    ["kcci","Chairman","board","v"]]},
  {id:"abdul_wahab_mohammed", n:"Abdul Wahab Mohammed Al-Wazzan", t:2, p:62, s:"gov", roles:[
    ["kcci","1st Vice Chairman","board","v"]]},
  {id:"fahd_yacoub_youssef", n:"Fahd Yacoub Youssef Al-Jouan", t:2, p:62, s:"gov", roles:[
    ["kcci","2nd Vice Chairman","board","v"]]},
  {id:"houssam_f_m", n:"Houssam F.M. Abdul Mohsin Al Kharafi", t:2, p:62, s:"conglomerate", roles:[
    ["kharafi","Chairman of Mak Investment Holding","executive","ns"]]},
  {id:"yousuf_abdullah_al", n:"Yousuf Abdullah Al Majran Al Roumy", t:2, p:58, s:"conglomerate", roles:[
    ["kharafi","Public Relations Manager","executive","ns"]]},
  {id:"ali_mohammad_al", n:"Ali Mohammad Al-Radwan", t:2, p:62, s:"energy", roles:[
    ["lst_ipg","Chairman","board","ns"]]},
  {id:"ghazi_fahd_abdul", n:"Ghazi Fahd Abdul Aziz Al Nafisi", t:2, p:62, s:"energy", roles:[
    ["lst_ipg","Deputy Chairman","board","ns"]]},
  {id:"ibrahim_yousef_ibrahim", n:"Ibrahim Yousef Ibrahim Al Ghanim", t:2, p:52, s:"energy", roles:[
    ["lst_sech","Chairman of the Board","board","v"],
    ["lst_ipg","Board Member","board","ns"]]},
  {id:"abdul_aziz_sultan", n:"Abdul Aziz Sultan Al Essa", t:2, p:52, s:"energy", roles:[
    ["lst_ipg","Board Member","board","ns"]]},
  {id:"abdulaziz_al_sanad", n:"Abdulaziz Al Sanad", t:2, p:62, s:"finance", roles:[
    ["lst_gih","Chairman of the Board","board","v"]]},
  {id:"ali_al_anbi", n:"Ali Al Anbi", t:2, p:62, s:"finance", roles:[
    ["lst_gih","Vice Chairman of the Board","board","v"]]},
  {id:"mohammad_salah_al", n:"Mohammad Salah Al Ayoub", t:2, p:60, s:"finance", roles:[
    ["lst_gih","Chief Executive Officer","executive","v"]]},
  {id:"mohamed_gamal_eldin", n:"Mohamed Gamal Eldin El-Afghani", t:2, p:58, s:"health", roles:[
    ["new_mowasat","Medical Director","executive","v"]]},
  {id:"ibrahim_qaddoura", n:"Ibrahim Qaddoura", t:2, p:58, s:"health", roles:[
    ["new_mowasat","Chief Financial Officer","executive","v"]]},
  {id:"khaled_helaly", n:"Khaled Helaly", t:2, p:58, s:"health", roles:[
    ["new_mowasat","HR Director","executive","v"]]},
  {id:"alexander_varghese", n:"Alexander Varghese", t:2, p:58, s:"health", roles:[
    ["new_mowasat","Hospital Director","executive","v"]]},
  {id:"isam_zabalawi", n:"Isam Zabalawi", t:2, p:58, s:"education", roles:[
    ["australian_univ_kw","President","executive","v"]]},
  {id:"sa_ad_hadi", n:"Sa'ad Hadi Al-Omari", t:2, p:62, s:"education", roles:[
    ["australian_univ_kw","Chairman of the Board of Trustees","board","v"]]},
  {id:"mohammad_al_sayed", n:"Mohammad Al Sayed A. Al-Refai", t:2, p:62, s:"education", roles:[
    ["australian_univ_kw","Deputy Chairman of the Board of Trustees","board","v"]]},
  {id:"jassim_mohammad_al", n:"Jassim Mohammad Al-Refai", t:2, p:52, s:"education", roles:[
    ["australian_univ_kw","Founder / Trustee","board","v"]]},
  {id:"sheikha_hessah_sabah", n:"Sheikha Hessah Sabah Al-Sabah", t:2, p:52, s:"education", roles:[
    ["australian_univ_kw","Trustee","board","v"]]},
  {id:"faten_dawoud_al", n:"Faten Dawoud Al-Bader", t:2, p:52, s:"education", roles:[
    ["australian_univ_kw","Trustee","board","v"]]},
  {id:"meshari_ayman_boodai", n:"Meshari Ayman Boodai", t:2, p:62, s:"education", roles:[
    ["kuwait_tech_college","Chairman of the Board of Trustees","board","v"]]},
  {id:"dr_ayman_suleiman", n:"Dr. Ayman Suleiman Al Zayed", t:2, p:58, s:"education", roles:[
    ["kuwait_tech_college","President","executive","v"]]},
  {id:"othman_ayman_boodai", n:"Othman Ayman Boodai", t:2, p:52, s:"education", roles:[
    ["kuwait_tech_college","Trustee","board","v"]]},
  {id:"faisal_adel_alwazzan", n:"Faisal Adel Alwazzan", t:2, p:52, s:"education", roles:[
    ["kuwait_tech_college","Trustee","board","v"]]},
  {id:"james_smith", n:"James Smith", t:2, p:52, s:"education", roles:[
    ["kuwait_tech_college","Trustee","board","v"]]},
  {id:"abdulrahman_abdulqader_al", n:"Abdulrahman Abdulqader Al Ajeel", t:2, p:58, s:"education", roles:[
    ["kuwait_tech_college","Vice President / Board Secretary","executive","v"]]},
  {id:"ali_s_arifa", n:"Ali S. Arifa", t:2, p:58, s:"education", roles:[
    ["box_hill_kuwait","President","executive","v"]]},
  {id:"abdulrahman_k_al", n:"Abdulrahman K. Al-Shaiji", t:2, p:62, s:"education", roles:[
    ["box_hill_kuwait","Chairman of the Board","board","v"]]},
  {id:"rashed_ali_al", n:"Rashed Ali Al-Ameeri", t:2, p:60, s:"comm", roles:[
    ["al_rai_media","Chief Executive Officer","executive","v"]]},
  {id:"yousuf_khalid_al", n:"Yousuf Khalid Al Marzouq", t:2, p:58, s:"comm", roles:[
    ["al_anba","Editor-in-Chief","executive","v"]]},
  {id:"walid_abdullatif_al", n:"Walid Abdullatif Al-Nisf", t:2, p:58, s:"comm", roles:[
    ["al_qabas","Editor-in-Chief","executive","ns"]]},
  {id:"waleed_al_jassim", n:"Waleed Al-Jassim", t:2, p:58, s:"comm", roles:[
    ["al_rai_media","Editor-in-Chief","executive","ns"]]},
  {id:"fadwa_al_homaizi", n:"Fadwa Al Homaizi", t:2, p:62, s:"consumer_disc", roles:[
    ["kout_food","Chairwoman","board","ns"]]},
  {id:"faisal_al_osaimi", n:"Faisal Al Osaimi", t:2, p:62, s:"consumer_disc", roles:[
    ["kout_food","Vice Chairman","board","ns"]]},
  {id:"antoine_al_hamchaoui", n:"Antoine Al Hamchaoui", t:2, p:52, s:"consumer_disc", roles:[
    ["kout_food","Board Member","board","ns"]]},
  {id:"imad_al_sagar", n:"Imad Al Sagar", t:2, p:52, s:"consumer_disc", roles:[
    ["kout_food","Board Member","board","ns"]]},
  {id:"ahmad_al_humaidhi", n:"Ahmad Al Humaidhi", t:2, p:52, s:"consumer_disc", roles:[
    ["kout_food","Board Member","board","ns"]]},
  {id:"amin_mohamed", n:"Amin Mohamed", t:2, p:60, s:"consumer_disc", roles:[
    ["kout_food","CEO","executive","ns"]]},
  {id:"mazen_alchaleh", n:"Mazen Alchaleh", t:2, p:58, s:"consumer_disc", roles:[
    ["kout_food","COO","executive","ns"]]},
  {id:"hussein_zabin", n:"Hussein Zabin", t:2, p:58, s:"consumer_disc", roles:[
    ["kout_food","Senior Director of Development","executive","ns"]]},
  {id:"tariq_suleiman_al", n:"Tariq Suleiman Al-Rumi", t:2, p:58, s:"energy", roles:[
    ["moo_kw","Minister of Oil","executive","v"]]},
  {id:"faisal_al_hamdan", n:"Faisal Al-Hamdan", t:2, p:58, s:"education", roles:[
    ["kisr","Director General","executive","v"]]},
  {id:"yousef_khalid_al", n:"Yousef Khalid Al-Marzouq", t:2, p:58, s:"comm", roles:[
    ["al_anba","Editor-in-Chief","executive","v"]]},
  {id:"gaurav_oberoi", n:"Gaurav Oberoi", t:2, p:60, s:"consumer_stap", roles:[
    ["mezzan","Deputy CEO - Industrial","executive","ns"]]},
  {id:"naif_al_sulami", n:"Naif Al-Sulami", t:2, p:60, s:"energy", roles:[
    ["khafji_jo","President and Chief Executive Officer (Aramco Gulf Operations Company - AGOC)","executive","ns"]]},
  {id:"tariq_al_masoud", n:"Tariq Al-Masoud", t:2, p:58, s:"energy", roles:[
    ["khafji_jo","Executive Director - Khafji Joint Operations Department","executive","ns"]]},
  {id:"ali_bin_saleh", n:"Ali bin Saleh Al-Ajmi", t:2, p:62, s:"energy", roles:[
    ["khafji_jo","Chairman - Joint Operations Committee (Khafji)","board","ns"]]},
  {id:"maher_abdullah_marafi", n:"Maher Abdullah Marafi", t:2, p:62, s:"industry", roles:[
    ["kgl","Non-Executive Chairman","board","ns"]]},
  {id:"fadhel_abdullah_al", n:"Fadhel Abdullah Al Baghli", t:2, p:62, s:"industry", roles:[
    ["kgl","Non-Executive Vice Chairman","board","ns"]]},
  {id:"emad_jumaah_ali", n:"Emad Jumaah Ali Al Salem", t:2, p:52, s:"industry", roles:[
    ["kgl","Independent Director","board","ns"]]},
  {id:"mohamad_ahmad_al", n:"Mohamad Ahmad Al Kandari", t:2, p:52, s:"industry", roles:[
    ["kgl","Independent Director","board","ns"]]},
  {id:"ali_esmail_dashti", n:"Ali Esmail Dashti", t:2, p:52, s:"industry", roles:[
    ["kgl","Director","board","ns"]]},
  {id:"yousef_saeed_dashti", n:"Yousef Saeed Dashti", t:2, p:52, s:"industry", roles:[
    ["kgl","Director","board","ns"]]},
  {id:"hameed_m_abul", n:"Hameed M. Abul", t:2, p:52, s:"industry", roles:[
    ["kgl","Board Member","board","ns"]]},
  {id:"krishnan_mahesh", n:"Krishnan Mahesh", t:2, p:52, s:"industry", roles:[
    ["kgl","Board Member","board","ns"]]},
  {id:"yaqoub_abdullah_yaqoub", n:"Yaqoub Abdullah Yaqoub Al-Wazzan", t:2, p:60, s:"industry", roles:[
    ["kgl","Chief Executive Officer","executive","ns"]]},
  {id:"ali_dashti", n:"Ali Dashti", t:2, p:62, s:"industry", roles:[
    ["kgl","Chairman - KGL Holding Co. KSCC","board","ns"]]},
  {id:"abdullah_al_mudaf", n:"Abdullah Al Mudaf", t:2, p:62, s:"conglomerate", roles:[
    ["mk","Chairman","board","v"]]},
  {id:"bader_al_kulaib", n:"Bader Al Kulaib", t:2, p:60, s:"conglomerate", roles:[
    ["mk","Chief Executive Officer","executive","v"]]},
  {id:"omar_al_yaqout", n:"Omar Al-Yaqout", t:2, p:62, s:"conglomerate", roles:[
    ["al_yaqout","Group Chairman","board","ns"]]},
  {id:"meshal_al_tanaib", n:"Meshal Al-Tanaib", t:2, p:46, s:"industry", roles:[
    ["kafco","General Manager","executive","v"]]},
  {id:"basim_alrowaih", n:"Basim Alrowaih", t:2, p:58, s:"energy", roles:[
    ["wafra_jo","Group Manager - Assets Management (Wafra)","executive","v"]]},
  {id:"marzouq_nasser_al", n:"Marzouq Nasser Al-Kharafi", t:2, p:62, s:"industry", roles:[
    ["lst_ship","Chairman of the Board","board","ns"]]},
  {id:"malik_maher_marafie", n:"Malik Maher Abdallah Marafie", t:2, p:52, s:"industry", roles:[
    ["lst_ship","Vice Chairman of the Board","board","v"]]},
  {id:"samir_sami_hermez", n:"Samir Sami Hermez", t:2, p:60, s:"industry", roles:[
    ["lst_ship","Chief Executive Officer","executive","ns"]]},
  {id:"abdulrahman_mohammad_al_b", n:"Abdulrahman Mohammad Al-Khannah", t:2, p:60, s:"finance", roles:[
    ["lst_beyout","Group Chief Executive Officer","executive","ns"]]},
  {id:"saleh_saleh_naser", n:"Saleh Saleh Naser Al-Selmi", t:2, p:62, s:"finance", roles:[
    ["lst_fti","Deputy Chairman","board","ns"],
    ["lst_ifa","Chairman of the Board","board","ns"]]},
  {id:"ramy_habli", n:"Ramy Habli", t:2, p:62, s:"finance", roles:[
    ["lst_ifa","Deputy Chairman","board","ns"]]},
  {id:"waleed_ahmed_mohamed", n:"Waleed Ahmed Mohamed Al-Wazzan", t:2, p:52, s:"finance", roles:[
    ["lst_ifa","Board Member","board","ns"]]},
  {id:"layla_abdulkarem_ali", n:"Layla Abdulkarem Ali Al-Ebrahim", t:2, p:52, s:"finance", roles:[
    ["lst_ifa","Board Member","board","ns"]]},
  {id:"mansour_hamad_mansour", n:"Mansour Hamad Mansour Al-Mubarak", t:2, p:62, s:"finance", roles:[
    ["lst_aayan","Chairman of the Board","board","ns"]]},
  {id:"abdulmohsen_rashed_al", n:"Abdulmohsen Rashed Al-Rashed", t:2, p:62, s:"finance", roles:[
    ["lst_gfh","Board Chairman","board","v"]]},
  {id:"hisham_alrayes", n:"Hisham Alrayes", t:2, p:60, s:"finance", roles:[
    ["lst_gfh","Group Chief Executive Officer","executive","v"]]},
  {id:"jassim_mustafa_boodai", n:"Jassim Mustafa Boodai", t:2, p:62, s:"industry", roles:[
    ["boodaicorp","Chairman of the Board","board","v"],
    ["lst_integrated","Chairman of the Board","board","ns"]]},
  {id:"abdul_aziz_boodai", n:"Abdul Aziz Boodai", t:2, p:60, s:"industry", roles:[
    ["lst_integrated","Chief Executive Officer","executive","ns"]]},
  {id:"mubarak_abdullah_al", n:"Mubarak Abdullah Al-Mubarak Al-Sabah", t:2, p:62, s:"energy", roles:[
    ["lst_alftaqa","Chairman","board","v"]]},
  {id:"rawaf_bourisli", n:"Rawaf Bourisli", t:2, p:62, s:"energy", roles:[
    ["lst_alftaqa","Vice Chairman","board","v"]]},
  {id:"ahmad_mohammad_al_b", n:"Ahmad Mohammad Al-Ajlan", t:2, p:60, s:"energy", roles:[
    ["lst_alftaqa","Board Member and Chief Executive Officer","executive","v"]]},
  {id:"issa_khalid_al", n:"Issa Khalid Al-Issa", t:2, p:52, s:"energy", roles:[
    ["lst_alftaqa","Independent Board Member","board","v"]]},
  {id:"walid_khalid_mandani", n:"Walid Khalid Mandani", t:2, p:52, s:"energy", roles:[
    ["lst_alftaqa","Independent Board Member","board","v"]]},
  {id:"ali_ibrahim_haji", n:"Ali Ibrahim Haji Maarafi", t:2, p:62, s:"finance", roles:[
    ["lst_facil","Chairman of the Board","board","ns"]]},
  {id:"abdallah_saud_al", n:"Abdallah Saud Al-Humaidhi", t:2, p:62, s:"finance", roles:[
    ["lst_facil","Vice Chairman and Chief Executive Officer","executive","ns"]]},
  {id:"basim_abdullah_al", n:"Basim Abdullah Al-Othman", t:2, p:62, s:"finance", roles:[
    ["lst_nih","Vice Chairman","board","ns"],
    ["lst_coast","Chairman of the Board","board","v"]]},
  {id:"osama_abdullah_al", n:"Osama Abdullah Al-Ayoub", t:2, p:52, s:"finance", roles:[
    ["lst_coast","Board Member","board","ns"]]},
  {id:"abdulwahab_ali_al", n:"Abdulwahab Ali Al-Wazzan", t:2, p:52, s:"finance", roles:[
    ["lst_nih","Chairman","board","ns"],
    ["lst_coast","Board Member","board","ns"]]},
  {id:"ayad_abdullah_sumait", n:"Ayad Abdullah Sumait", t:2, p:52, s:"finance", roles:[
    ["lst_coast","Board Member","board","ns"]]},
  {id:"yousef_ibrahim_al", n:"Yousef Ibrahim Al Ghanim", t:2, p:60, s:"finance", roles:[
    ["lst_sech","Chief Executive Officer","executive","v"]]},
  {id:"abdul_rahman_al", n:"Abdul Rahman Al-Terkait", t:2, p:62, s:"finance", roles:[
    ["lst_osoul","Chairman of the Board","board","ns"]]},
  {id:"faisal_abas_maarafi", n:"Faisal Abas Maarafi", t:2, p:62, s:"finance", roles:[
    ["lst_osoul","Deputy Chairman","board","ns"]]},
  {id:"sulaiman_ahmad_hamad", n:"Sulaiman Ahmad Hamad Al-Ameeri", t:2, p:60, s:"finance", roles:[
    ["lst_osoul","Chief Executive Officer","executive","ns"]]},
  {id:"jassim_marzouq_boodai", n:"Jassim Marzouq Boodai", t:2, p:62, s:"comm", roles:[
    ["al_rai_media","Chairman of the Board","board","ns"]]},
  {id:"walid_jasem_al", n:"Walid Jasem Al-Jasem", t:2, p:58, s:"comm", roles:[
    ["al_rai_media","Editor-in-Chief","executive","v"]]},
  {id:"abdullah_almudhaf", n:"Abdullah AlMudhaf", t:2, p:52, s:"conglomerate", roles:[
    ["mk","Co-Founder","board","ns"]]},
  {id:"sheikha_dana_nasser", n:"Sheikha Dana Nasser Sabah Al-Ahmad Al-Sabah", t:2, p:62, s:"education", roles:[
    ["osn","Chairperson of the Board","board","v"],
    ["lst_kamco","Board Member","board","v"],
    ["auk","Founder & Chair, Board of Trustees","board","v"]]},
  {id:"ghada_e_khalaf", n:"Ghada E. Khalaf", t:2, p:62, s:"education", roles:[
    ["auk","Vice Chair, Board of Trustees","board","v"]]},
  {id:"meshal_ali", n:"Meshal Ali", t:2, p:62, s:"education", roles:[
    ["auk","Co-Founder & Vice Chair, Board of Trustees","board","v"]]},
  {id:"adel_al_manea", n:"Adel Al-Manea", t:2, p:62, s:"education", roles:[
    ["kisr","Chairman of the Board of Trustees; Minister of Education and Minister of Higher Education and Scientific Research","board","ns"]]},
  {id:"nada_al_hassan", n:"Nada Al-Hassan", t:2, p:58, s:"health", roles:[
    ["jaber_hospital","Hospital Director","executive","ns"]]},
  {id:"tariq_al_roumi", n:"Tariq Al-Roumi", t:2, p:58, s:"energy", roles:[
    ["moo_kw","Minister","executive","v"]]},
  {id:"sheikh_nimr_fahad", n:"Sheikh Nimr Fahad Al-Malik Al-Sabah", t:2, p:58, s:"energy", roles:[
    ["moo_kw","Undersecretary","executive","v"]]},
  {id:"khaled_walid_al", n:"Khaled Walid Al-Din", t:2, p:58, s:"energy", roles:[
    ["moo_kw","Assistant Undersecretary for Technical Affairs","executive","v"]]},
  {id:"sheikh_hamoud_mubarak", n:"Sheikh Hamoud Mubarak Al-Hamoud Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["dgca_kuwait","Director General","executive","ns"]]},
  {id:"sheikh_humoud_mubarak", n:"Sheikh Humoud Mubarak Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["dgca_kuwait","President of Civil Aviation","executive","v"]]},
  {id:"saad_mohammad_al", n:"Saad Mohammad Al-Otaibi", t:2, p:58, s:"gov", roles:[
    ["dgca_kuwait","Deputy Director General for Planning Affairs and Projects","executive","v"]]},
  {id:"duaij_khalaf_alotaibi", n:"Duaij Khalaf Alotaibi", t:2, p:58, s:"gov", roles:[
    ["dgca_kuwait","Deputy Director General for Air Navigation Services Affairs","executive","v"]]},
  {id:"saleh_abdullah_al", n:"Saleh Abdullah Al-Fadaghi", t:2, p:58, s:"gov", roles:[
    ["dgca_kuwait","Deputy Director General for Airport Affairs","executive","v"]]},
  {id:"osama_m_al", n:"Osama M. Al-Qatari", t:2, p:58, s:"gov", roles:[
    ["dgca_kuwait","Director for Administrative Affairs","executive","v"]]},
  {id:"fahad_alobaidly", n:"Fahad Alobaidly", t:2, p:58, s:"gov", roles:[
    ["dgca_kuwait","Director for Financial Affairs","executive","v"]]},
  {id:"mohammed_saleh_al", n:"Mohammed Saleh Al-Shuaibi", t:2, p:58, s:"gov", roles:[
    ["dgca_kuwait","Director of Information Systems Department","executive","v"]]},
  {id:"ahmed_hussain", n:"Ahmed Hussain", t:2, p:58, s:"gov", roles:[
    ["dgca_kuwait","Director of Planning and Control Department","executive","v"]]},
  {id:"faisal_ali_abdulwahab", n:"Faisal Ali Abdulwahab Al Mutawa", t:2, p:62, s:"consumer_disc", roles:[
    ["aaw","Chairman and CEO","executive","v"]]},
  {id:"khalid_faisal_ali", n:"Khalid Faisal Ali Abdulwahab Al Mutawa", t:2, p:60, s:"consumer_disc", roles:[
    ["aaw","Deputy CEO","executive","v"]]},
  {id:"sheikh_talal_ali", n:"Sheikh Talal Ali Abdullah Al Jaber Al Sabah", t:2, p:62, s:"finance", roles:[
    ["lst_kamco","Chairman","board","v"]]},
  {id:"masaud_mahmoud_jawhar", n:"Masaud Mahmoud Jawhar Hayat", t:2, p:52, s:"finance", roles:[
    ["lst_kamco","Board Member","board","v"]]},
  {id:"entisar_abdul_raheem", n:"Entisar Abdul Raheem Al-Suwaidi", t:2, p:52, s:"finance", roles:[
    ["lst_kamco","Independent Board Member","board","v"]]},
  {id:"altaf_abdullah_al", n:"Altaf Abdullah Al-Ghanim", t:2, p:52, s:"finance", roles:[
    ["lst_sech","Board Member","board","v"]]},
  {id:"zyad_abdullah_alnajem", n:"Zyad Abdullah Alnajem", t:2, p:58, s:"gov", roles:[
    ["moci_kw","Undersecretary","executive","ns"]]},
  {id:"mohammad_al_jalal", n:"Mohammad Al-Jalal", t:2, p:58, s:"gov", roles:[
    ["moci_kw","Assistant Undersecretary for Legal Affairs, Companies and Commercial Licenses","executive","v"]]},
  {id:"yaqoub_al_sayed", n:"Yaqoub Al-Sayed Yousef Al-Rifai", t:2, p:52, s:"gov", roles:[
    ["mof_kw","Minister of Finance","board","v"]]},
  {id:"abdulwahab_al_wuhaib", n:"Abdulwahab Al-Wuhaib", t:2, p:58, s:"gov", roles:[
    ["moi_kuwait","Undersecretary of the Ministry of Interior","executive","ns"]]},
  {id:"hamad_ahmad_suleiman", n:"Hamad Ahmad Suleiman Al-Munaifi", t:2, p:58, s:"gov", roles:[
    ["moi_kuwait","Assistant Undersecretary for Public Security Affairs","executive","ns"]]},
  {id:"fawaz_al_roumi", n:"Fawaz Al-Roumi", t:2, p:58, s:"gov", roles:[
    ["moi_kuwait","Assistant Undersecretary for Support Security Services","executive","ns"]]},
  {id:"subaih_al_mukhaizeem", n:"Subaih Al-Mukhaizeem", t:2, p:58, s:"utilities", roles:[
    ["mew_kuwait","Minister of Electricity Water and Renewable Energy","executive","ns"]]},
  {id:"turki_abdullah_al", n:"Turki Abdullah Al-Mutairi", t:2, p:58, s:"gov", roles:[
    ["moinfo_kw","Assistant Undersecretary for Radio and Television Sector","executive","ns"]]},
  {id:"elia_saber_hanna", n:"Elia Saber Hanna", t:2, p:58, s:"industry", roles:[
    ["kharafi_national","Executive Director (Kharafi National Egypt)","executive","v"]]},
  {id:"mayank_hasmukhlal_baxi", n:"Mayank Hasmukhlal Baxi", t:2, p:62, s:"industry", roles:[
    ["lst_humansoft","Vice Chairman","board","v"]]},
  {id:"dalal_hasan_al", n:"Dalal Hasan Al Sabti", t:2, p:52, s:"industry", roles:[
    ["lst_humansoft","Board Member","board","v"]]},
  {id:"hasan_qasim_al", n:"Hasan Qasim Al Ali", t:2, p:52, s:"industry", roles:[
    ["lst_humansoft","Board Member","board","v"]]},
  {id:"abdulrazaq_abdulla_mohammad", n:"Abdulrazaq Abdulla Mohammad Ahmed", t:2, p:52, s:"industry", roles:[
    ["lst_humansoft","Independent Board Member","board","v"]]},
  {id:"georges_yahchouchi", n:"Georges Yahchouchi", t:2, p:60, s:"industry", roles:[
    ["amer_univ_mid","University President","executive","v"],
    ["lst_humansoft","CEO and President of AUM","executive","v"]]},
  {id:"anup_dhand", n:"Anup Dhand", t:2, p:58, s:"industry", roles:[
    ["lst_humansoft","Chief Financial Officer","executive","v"]]},
  {id:"mohaned_hassanin", n:"Mohaned Hassanin", t:2, p:58, s:"industry", roles:[
    ["lst_humansoft","President of ACM","executive","v"]]},
  {id:"nisreen_rasheed", n:"Nisreen Rasheed", t:2, p:46, s:"industry", roles:[
    ["lst_humansoft","VP Compliance and Administration","executive","v"]]},
  {id:"vijay_gopal", n:"Vijay Gopal", t:2, p:46, s:"industry", roles:[
    ["lst_humansoft","Head of Risk Management Office","executive","v"]]},
  {id:"sadoun_a_ali", n:"Sadoun A. Ali", t:2, p:62, s:"materials", roles:[
    ["qurain_petrochem","Chairman","board","v"]]},
  {id:"atallah_rashid_al", n:"Atallah Rashid Al-Mutairi", t:2, p:52, s:"materials", roles:[
    ["qurain_petrochem","Independent Board Member","board","v"]]},
  {id:"mohamed_fahad_mohamed", n:"Mohamed Fahad Mohamed Al Othman", t:2, p:52, s:"materials", roles:[
    ["qurain_petrochem","Board Member","board","v"]]},
  {id:"tanweer_a_khalfay", n:"Tanweer A. Khalfay", t:2, p:58, s:"materials", roles:[
    ["qurain_petrochem","Chief Financial Officer","executive","v"]]},
  {id:"fuad_a_akbar", n:"Fuad A. Akbar", t:2, p:58, s:"materials", roles:[
    ["qurain_petrochem","Chief Projects Officer","executive","v"]]},
  {id:"mickey_zacharia", n:"Mickey Zacharia", t:2, p:58, s:"materials", roles:[
    ["qurain_petrochem","Chief Investment Officer","executive","v"]]},
  {id:"ahmed_a_al", n:"Ahmed A. Al-Masqati", t:2, p:46, s:"materials", roles:[
    ["qurain_petrochem","Head of HR Admin and IT","executive","v"]]},
  {id:"ammar_g_omeiri", n:"Ammar G. Omeiri", t:2, p:58, s:"materials", roles:[
    ["qurain_petrochem","Chief Audit Executive","executive","v"]]},
  {id:"abdullah_easa_husain", n:"Abdullah Easa Husain Al-Yousifi", t:2, p:62, s:"conglomerate", roles:[
    ["al_yousifi_sons","Chairman","board","ns"]]},
  {id:"aref_easa_husain", n:"Aref Easa Husain Al-Yousifi", t:2, p:62, s:"conglomerate", roles:[
    ["al_yousifi_sons","Vice Chairman","board","ns"],
    ["al_yousifi_sons","Chief Executive Officer","executive","ns"]]},
  {id:"adel_al_yousifi", n:"Adel Al-Yousifi", t:2, p:58, s:"conglomerate", roles:[
    ["al_yousifi_sons","Senior Vice President","executive","ns"]]},
  {id:"hamad_abdul_aziz", n:"Hamad Abdul Aziz Al-Hamad Al-Sager", t:2, p:58, s:"conglomerate", roles:[
    ["al_sagar","Managing Partner","executive","ns"]]},
  {id:"aref_al_ajmi", n:"Aref Al Ajmi", t:2, p:58, s:"consumer_disc", roles:[
    ["aaw","Chief Officer - Human Capital & Administration","executive","ns"]]},
  {id:"fahad_alothman", n:"Fahad AlOthman", t:2, p:62, s:"education", roles:[
    ["amer_univ_mid","Chairman of the Board of Trustees","board","v"]]},
  {id:"shqipe_gerguri_rashiti", n:"Shqipe Gerguri-Rashiti", t:2, p:58, s:"education", roles:[
    ["amer_univ_mid","Provost","executive","v"]]},
  {id:"audil_rashid_khaki", n:"Audil Rashid Khaki", t:2, p:58, s:"education", roles:[
    ["amer_univ_mid","Dean of the College of Business Administration","executive","v"]]},
  {id:"taha_beyrouthy", n:"Taha Beyrouthy", t:2, p:58, s:"education", roles:[
    ["amer_univ_mid","Dean of the College of Engineering and Technology","executive","v"]]},
  {id:"rami_alkhudari", n:"Rami AlKhudari", t:2, p:58, s:"education", roles:[
    ["amer_univ_mid","Dean of Admissions and Registration","executive","v"]]},
  {id:"nasser_elkanj", n:"Nasser Elkanj", t:2, p:58, s:"education", roles:[
    ["amer_univ_mid","Deputy Dean of the College of Business Administration","executive","v"]]},
  {id:"sarp_erkir", n:"Sarp Erkir", t:2, p:58, s:"education", roles:[
    ["amer_univ_mid","Associate Dean of the Liberal Arts Department","executive","v"]]},
  {id:"fahmi_m_el", n:"Fahmi M. El-Sayed", t:2, p:58, s:"education", roles:[
    ["amer_univ_mid","Deputy Dean of Academic Affairs for Engineering and Technology","executive","v"]]},
  {id:"pradeep_k_handa", n:"Pradeep K Handa", t:2, p:62, s:"health", roles:[
    ["royale_hayat_hosp","Chairman of Executive Board","board","ns"]]},
  {id:"shaima_al_asfour", n:"Shaima Al-Asfour", t:2, p:58, s:"gov", roles:[
    ["pafn","Director General (on secondment)","executive","ns"]]},
  {id:"saud_al_jalal", n:"Saud Al-Jalal", t:2, p:58, s:"gov", roles:[
    ["pafn","Deputy Director General for Inspection and Control Affairs","executive","ns"]]},
  {id:"youssef_khaled_al", n:"Youssef Khaled Al-Marzouq", t:2, p:58, s:"comm", roles:[
    ["al_anba","Editor-in-Chief","executive","v"]]},
  {id:"muhammad_al_jarallah", n:"Muhammad Al-Jarallah", t:2, p:46, s:"health", roles:[
    ["amiri_hospital","Head of Medical Staff","executive","ns"]]},
  {id:"abdulrahman_al_fares", n:"Abdulrahman Al-Fares", t:2, p:46, s:"health", roles:[
    ["amiri_hospital","Head of Intensive Care Unit","executive","ns"]]},
  {id:"nader_al_awadi", n:"Nader Al-Awadi", t:2, p:58, s:"health", roles:[
    ["jaber_hospital","Director of Jaber Hospital","executive","ns"]]},
  {id:"fatima_saud_abdulaziz", n:"Fatima Saud Abdulaziz Al-Salem", t:2, p:58, s:"comm", roles:[
    ["kuna","Director General","executive","ns"]]},
  {id:"kefaya_muhammad_ibrahim", n:"Kefaya Muhammad Ibrahim Al-Najdi", t:2, p:58, s:"gov", roles:[
    ["mopw_kw","Assistant Undersecretary","executive","ns"]]},
  {id:"abdullah_ahmad_al", n:"Abdullah Ahmad Al-Humoud Al-Sabah", t:2, p:62, s:"gov", roles:[
    ["epa_kuwait","Chairman of the Board and Director General","executive","ns"]]},
  {id:"abdulrahman_hamad_al", n:"Abdulrahman Hamad Al-Terkait", t:2, p:62, s:"realestate", roles:[
    ["arkan_al_kuwait","Vice Chairman and Chief Executive Officer","executive","ns"]]},
  {id:"fahad_al_mukhaizeem", n:"Fahad Al-Mukhaizeem", t:2, p:62, s:"realestate", roles:[
    ["arkan_al_kuwait","Chairman of the Board","board","ns"]]},
  {id:"mashaal_abdullah_mohammed", n:"Mashaal Abdullah Mohammed Al-Ansari", t:2, p:52, s:"realestate", roles:[
    ["arkan_al_kuwait","Board Member","board","ns"]]},
  {id:"mohammed_ghaith_al", n:"Mohammed Ghaith Al-Tayar", t:2, p:52, s:"realestate", roles:[
    ["arkan_al_kuwait","Board Member","board","ns"]]},
  {id:"waleed_ahmed_abdul", n:"Waleed Ahmed Abdul Aziz Al-Moutawa", t:2, p:52, s:"realestate", roles:[
    ["arkan_al_kuwait","Board Member","board","ns"]]},
  {id:"meshal_abdulrahman_khalaf", n:"Meshal Abdulrahman Khalaf Al-Enezi", t:2, p:52, s:"realestate", roles:[
    ["lst_senergy","Non-Executive Chairman","board","ns"],
    ["arkan_al_kuwait","Board Member","board","ns"]]},
  {id:"ahmed_suleiman_abdul", n:"Ahmed Suleiman Abdul Aziz Al-Furaih", t:2, p:52, s:"realestate", roles:[
    ["arkan_al_kuwait","Independent Board Member","board","ns"]]},
  {id:"nayef_al_harbi", n:"Nayef Al-Harbi", t:2, p:58, s:"health", roles:[
    ["al_sabah_hospital","Hospital Director","executive","ns"]]},
  {id:"iman_al_anezi", n:"Iman Al-Anezi", t:2, p:46, s:"health", roles:[
    ["al_sabah_hospital","Head of Medical Body (Ministry of Health appointment)","executive","ns"]]},
  {id:"mahdi_al_fadhli", n:"Mahdi Al-Fadhli", t:2, p:58, s:"health", roles:[
    ["mubarak_al_kabeer","Hospital Director","executive","ns"]]},
  {id:"ahmed_al_jarallah", n:"Ahmed Al-Jarallah", t:2, p:62, s:"comm", roles:[
    ["dar_al_seyassah","Editor-in-Chief (also Chairman/Owner of Dar Al-Seyassah Press, Publishing, Printing & Distribution Co.)","executive","v"]]},
  {id:"elie_habib", n:"Elie Habib", t:2, p:52, s:"comm", roles:[
    ["osn","Independent Board Member","board","v"]]},
  {id:"michael_johnson", n:"Michael Johnson", t:2, p:52, s:"comm", roles:[
    ["osn","Board Member (representing Mawarid Holding Co.)","board","v"]]},
  {id:"joe_kawkabani", n:"Joe Kawkabani", t:2, p:52, s:"comm", roles:[
    ["osn","Group CEO (2022–Jul 2025)","executive","ns","former:until Jul 2025"]]},
  {id:"adel_mohammad_al", n:"Adel Mohammad Al-Awadi", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_oulafuel","Vice Chairman and Chief Executive Officer","executive","v"]]},
  {id:"abdulhussain_saleh_al", n:"Abdulhussain Saleh Al-Sultan", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_oulafuel","Chairman (2010–2024)","board","v","former:until 2024"]]},
  {id:"ahmad_mohammed_karim", n:"Ahmad Mohammed Karim", t:2, p:60, s:"finance", roles:[
    ["lst_kmefic","Acting Chief Executive Officer / Head of Financial Brokerage","executive","v"]]},
  {id:"abdulmutaleb_a_m", n:"Abdulmutaleb A. M. Marafie", t:2, p:60, s:"realestate", roles:[
    ["lst_altijaria","Chief Executive Officer","executive","v"]]},
  {id:"ahmed_al_saadoun", n:"Ahmed Al-Saadoun", t:1, p:52, s:"gov", roles:[
    ["national_assembly","Speaker of the National Assembly (2023–Feb 2024; Assembly dissolved and suspended by Amiri Decree since 10 May 2024)","board","ns","former:until Feb 2024"]]},
  {id:"mohammed_al_mutair", n:"Mohammed Al-Mutair", t:1, p:52, s:"gov", roles:[
    ["national_assembly","Deputy Speaker of the National Assembly (2023–Feb 2024; Assembly dissolved and suspended by Amiri Decree since 10 May 2024)","board","ns","former:until Feb 2024"]]},
  {id:"abdullah_dashti", n:"Abdullah Dashti", t:2, p:58, s:"health", roles:[
    ["mubarak_al_kabeer","Assistant Hospital Director","executive","ns"]]},
  {id:"riyadh_salem_ali", n:"Riyadh Salem Ali Edrees", t:2, p:62, s:"finance", roles:[
    ["lst_noor","Chairman","board","v"]]},
  {id:"abdulghani_mohammad_saleh", n:"Abdulghani Mohammad Saleh Behbehani", t:2, p:62, s:"finance", roles:[
    ["lst_noor","Deputy Chairman","board","ns"]]},
  {id:"rashid_ahmad_al", n:"Rashid Ahmad Al-Haroun", t:2, p:52, s:"finance", roles:[
    ["lst_noor","Board Member","board","ns"]]},
  {id:"abdullatif_al_ibrahim", n:"Abdullatif Al-Ibrahim", t:2, p:52, s:"finance", roles:[
    ["lst_noor","Board Member","board","ns"]]},
  {id:"gururaj_narasimha_rao", n:"Gururaj Narasimha Rao", t:2, p:60, s:"finance", roles:[
    ["lst_noor","Chief Executive Officer","executive","ns"]]},
  {id:"yousef_khaled_al_b_b", n:"Yousef Khaled Al-Nuwaif", t:2, p:58, s:"gov", roles:[
    ["kuwait_customs","Director General (rank of Undersecretary; Amiri Decree No. 162/2025)","executive","ns"]]},
  {id:"jaber_al_kandari", n:"Jaber Al-Kandari", t:2, p:58, s:"gov", roles:[
    ["paci","Director General (Acting)","executive","ns"]]},
  {id:"janan_al_zamel", n:"Janan Al-Zamel", t:2, p:58, s:"sovereign", roles:[
    ["awqaf_kuwait","Secretary-General (Acting)","executive","ns"]]},
  {id:"khaled_a_mahdi", n:"Khaled A. Mahdi", t:2, p:58, s:"gov", roles:[
    ["scpd_kuwait","Secretary-General (–2024)","executive","ns","former:until Jun 2024"]]},
  {id:"marzouk_al_kharafi", n:"Marzouk Al-Kharafi", t:2, p:62, s:"industry", roles:[
    ["kharafi_national","Chairman","board","ns"]]},
  {id:"samer_younis", n:"Samer Younis", t:2, p:62, s:"industry", roles:[
    ["kharafi_national","Vice Chairman and Managing Director","executive","ns"]]},
  {id:"james_minato", n:"James Minato", t:2, p:58, s:"materials", roles:[
    ["kirby_building_sys","Vice President - Middle East & Africa","executive","v"]]},
  {id:"abdulfatah_m_r", n:"Abdulfatah M. R. Marafie", t:2, p:62, s:"realestate", roles:[
    ["lst_altijaria","Chairman","board","v"]]},
  {id:"adwan_m_aladwani", n:"Adwan M. Aladwani", t:2, p:62, s:"realestate", roles:[
    ["lst_altijaria","Vice Chairman","board","v"]]},
  {id:"saleh_mohammed_al", n:"Saleh Mohammed Al-Omar", t:2, p:58, s:"gov", roles:[
    ["kuwait_customs","Deputy Director General for Customs Investigation and Investigation Affairs","executive","ns"]]},
  {id:"fatima_hamza_al", n:"Fatima Hamza Al-Qallaf", t:2, p:58, s:"gov", roles:[
    ["kuwait_customs","Deputy Director General for Administrative Affairs","executive","ns"]]},
  {id:"mohammad_al_wasmi", n:"Mohammad Al-Wasmi", t:2, p:62, s:"sovereign", roles:[
    ["zakat_house","Minister of Awqaf and Islamic Affairs / Chairman of the Board of Directors","board","v"],
    ["min_awqaf_affairs","Minister of Awqaf and Islamic Affairs","board","v"],
    ["awqaf_kuwait","Minister of Awqaf and Islamic Affairs, Chairman of the Awqaf Affairs Board","board","ns"]]},
  {id:"ahmed_al_jinahi", n:"Ahmed Al-Jinahi", t:2, p:58, s:"gov", roles:[
    ["scpd_kuwait","Secretary-General (Acting)","executive","v"]]},
  {id:"nadia_al_homlan", n:"Nadia Al-Homlan", t:2, p:58, s:"gov", roles:[
    ["scpd_kuwait","Assistant Secretary-General for Planning, Follow-up and Future Forecasting (Acting)","executive","v"]]},
  {id:"salah_al_hammadi", n:"Salah Al-Hammadi", t:2, p:58, s:"education", roles:[
    ["arab_open_univ","Director","executive","v"]]},
  {id:"ali_al_mutairi", n:"Ali Al-Mutairi", t:2, p:58, s:"health", roles:[
    ["farwaniya_hosp","Director of Farwaniya Hospital","executive","ns"]]},
  {id:"sherif_abdel_aal", n:"Sherif Abdel Aal", t:2, p:58, s:"sovereign", roles:[
    ["kipco","Group Senior Vice President - Investments","executive","ns"]]},
  {id:"naveen_kumar_rajanala", n:"Naveen Kumar Rajanala", t:2, p:58, s:"sovereign", roles:[
    ["kipco","Group Senior Vice President - Financial Control","executive","ns"]]},
  {id:"heba_nasser_al", n:"Heba Nasser Al-Kharafi", t:2, p:62, s:"finance", roles:[
    ["lst_valmore","Chairperson","board","ns"]]},
  {id:"adel_moataz_al", n:"Adel Moataz Al-Alfi", t:2, p:62, s:"finance", roles:[
    ["lst_valmore","Vice Chairman","board","ns"]]},
  {id:"jon_rokk", n:"Jon Rokk", t:2, p:60, s:"finance", roles:[
    ["lst_valmore","Chief Executive Officer","executive","ns"]]},
  {id:"andrew_westmoreland", n:"Andrew Westmoreland", t:2, p:60, s:"industry", roles:[
    ["q8_aviation","Managing Director, Q8Aviation","executive","v"]]},
  {id:"fadel_al_faraj", n:"Fadel Al Faraj", t:2, p:58, s:"industry", roles:[
    ["q8_aviation","Supply and Operations Director, Q8Aviation","executive","v"]]},
  {id:"richard_crowe", n:"Richard Crowe", t:2, p:58, s:"industry", roles:[
    ["q8_aviation","Technical Director, Q8Aviation","executive","v"]]},
  {id:"toby_simmons", n:"Toby Simmons", t:2, p:58, s:"industry", roles:[
    ["q8_aviation","Sales and Marketing Manager, Q8Aviation","executive","v"]]},
  {id:"naser_ben_butain", n:"Naser Ben Butain", t:2, p:46, s:"industry", roles:[
    ["q8_aviation","General Manager, Q8Aviation","executive","v"]]},
  {id:"nasser_lafi_al", n:"Nasser Lafi Al-Otaibi", t:2, p:58, s:"comm", roles:[
    ["al_jarida","Editor-in-Chief, Al-Jarida","executive","v"]]},
  {id:"bashar_al_sayegh", n:"Bashar Al-Sayegh", t:2, p:46, s:"comm", roles:[
    ["al_jarida","General Manager, Al-Jarida (Dar Al Jarida Press Printing and Publishing)","executive","v"]]},
  {id:"ammar_al_baroun", n:"Ammar Al-Baroun", t:2, p:58, s:"health", roles:[
    ["adan_hospital","Director, Adan Hospital (as reported 2019; current status unconfirmed)","executive","ns"]]},
  {id:"ali_mohammad_al_b", n:"Ali Mohammad Al-Ajmi", t:2, p:52, s:"industry", roles:[
    ["kafco","Board Member, KAFCO","board","v"]]},
  {id:"abeer_ali_al", n:"Abeer Ali Al-Qadeeri", t:2, p:58, s:"industry", roles:[
    ["kafco","Manager, Finance, Admin & Support Services Department","executive","v"]]},
  {id:"abdulaziz_mubarak_al", n:"Abdulaziz Mubarak Al-Mushaileh", t:2, p:58, s:"industry", roles:[
    ["kafco","Manager, Operations, Maintenance & Technical Services Department","executive","v"]]},
  {id:"mukhtar_ahmed_redha", n:"Mukhtar Ahmed Redha", t:2, p:58, s:"industry", roles:[
    ["kafco","Team Leader, Management Support","executive","v"]]},
  {id:"tareq_abdulqader_al", n:"Tareq Abdulqader Al-Kanderi", t:2, p:58, s:"industry", roles:[
    ["kafco","Team Leader, Operations","executive","v"]]},
  {id:"abdullatif_mubarak_al", n:"Abdullatif Mubarak Al-Fahad", t:2, p:58, s:"industry", roles:[
    ["kafco","Team Leader, Engineering Projects & Business Development","executive","v"]]},
  {id:"mohammed_bin_ibrahim", n:"Mohammed bin Ibrahim Al-Zakari", t:2, p:62, s:"education", roles:[
    ["arab_open_univ","Chairman, Arab Open University Council","board","v"]]},
  {id:"naif_almutairi", n:"Naif Almutairi", t:2, p:58, s:"education", roles:[
    ["arab_open_univ","Vice President for Academic Affairs and Scientific Research (former Director, Kuwait Branch)","executive","v"]]},
  {id:"mahmood_akbar", n:"Mahmood Akbar", t:2, p:52, s:"education", roles:[
    ["arab_open_univ","Representative of Teaching Staff - Kuwait","board","v"]]},
  {id:"muhammad_alloughani", n:"Muhammad Alloughani", t:2, p:58, s:"education", roles:[
    ["arab_open_univ","Dean of Business Studies, Kuwait Branch","executive","v"]]},
  {id:"bader_al_qattan", n:"Bader Al-Qattan", t:2, p:60, s:"materials", roles:[
    ["gulf_invest","Board Member (Kuwait; Chair","board","ns"],
    ["lst_alola","Chairman","board","v"],
    ["lst_acico","Chief Executive Officer (Acico Industries)","executive","ns"]]},
  {id:"hussain_al_halabi", n:"Hussain Al-Halabi", t:2, p:52, s:"realestate", roles:[
    ["st_martins_prop","Director","board","v"]]},
  {id:"richard_gordon_ratcliffe", n:"Richard Gordon Ratcliffe", t:2, p:52, s:"realestate", roles:[
    ["st_martins_prop","Director","board","v"]]},
  {id:"murad_ali_murad", n:"Murad Ali Murad", t:2, p:62, s:"finance", roles:[
    ["lst_bkikwt","Chairman","board","v"]]},
  {id:"abdulla_sultan", n:"Abdulla Sultan", t:2, p:60, s:"finance", roles:[
    ["lst_bkikwt","CEO","executive","ns"]]},
  {id:"mohammad_al_salem", n:"Mohammad Al Salem", t:2, p:62, s:"energy", roles:[
    ["lst_senergy","Vice Chairman and CEO","executive","ns"]]},
  {id:"ameenah_rajab_farhan", n:"Ameenah Rajab Farhan", t:2, p:58, s:"gov", roles:[
    ["kfas","Director General","executive","v"]]},
  {id:"khaled_hilal_eidan", n:"Khaled Hilal Eidan Al-Khaled", t:2, p:58, s:"health", roles:[
    ["kuwait_cancer_ctr","Director","executive","ns"]]},
  {id:"fahad_mulfi_mufleh", n:"Fahad Mulfi Mufleh Al-Rasheedi", t:2, p:46, s:"health", roles:[
    ["kuwait_cancer_ctr","Head of Medical Committee","executive","ns"]]},
  {id:"jasim_yousif_alabbad", n:"Jasim Yousif Alabbad", t:2, p:58, s:"health", roles:[
    ["dasman_diabetes_inst","Director General","executive","ns"]]},
  {id:"m_ziad_al", n:"M Ziad Al-Alyan", t:2, p:58, s:"comm", roles:[
    ["kuwait_times","Editor-in-Chief","executive","v"]]},
  {id:"jana_alnaqeeb", n:"Jana Alnaqeeb", t:2, p:58, s:"comm", roles:[
    ["kuwait_times","Deputy Editor-in-Chief","executive","ns"]]},
  {id:"khaled_saeed_al", n:"Khaled Saeed Al-Abd Esbaitah", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_ifahr","Chairman","board","v"]]},
  {id:"faisal_yaqoub_boodai", n:"Faisal Yaqoub Boodai", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_trolley","Chairman","board","v"]]},
  {id:"mohammad_yaqoub_boodai", n:"Mohammad Yaqoub Boodai", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_trolley","CEO","executive","ns"]]},
  {id:"husain_al_musallam", n:"Husain Al Musallam", t:2, p:58, s:"gov", roles:[
    ["oca","Director General","executive","v"]]},
  {id:"amal_abdulaziz_aleisa", n:"Amal Abdulaziz AlEisa", t:2, p:62, s:"health", roles:[
    ["dasman_diabetes_inst","Chairman","board","v"]]},
  {id:"sayed_jalal_al", n:"Sayed Jalal Al-Tabtabaei", t:2, p:52, s:"education", roles:[
    ["min_of_education","Minister of Education","board","v"]]},
  {id:"nasser_yousef_mohammed", n:"Nasser Yousef Mohammed Al-Sumait", t:2, p:52, s:"gov", roles:[
    ["pama","Chairman of the Board","board","ns"],
    ["ministry_of_justice","Minister of Justice","board","v"]]},
  {id:"amthal_hadi_al", n:"Amthal Hadi Al-Huwailah", t:2, p:52, s:"gov", roles:[
    ["min_social_affairs","Minister of Social Affairs, Family and Childhood Affairs","board","v"]]},
  {id:"mubarak_almailem", n:"Mubarak AlMailem", t:2, p:46, s:"health", roles:[
    ["hadi_clinic","General Manager","executive","ns"]]},
  {id:"zaid_almailem", n:"Zaid AlMailem", t:2, p:46, s:"health", roles:[
    ["hadi_clinic","Deputy General Manager","executive","ns"]]},
  {id:"khalid_al_begain", n:"Khalid Al-Begain", t:2, p:58, s:"education", roles:[
    ["kcst","President","executive","v"]]},
  {id:"ali_j_chamkha", n:"Ali J. Chamkha", t:2, p:58, s:"education", roles:[
    ["kcst","Dean of Engineering","executive","v"]]},
  {id:"hamad_saleh_hamad", n:"Hamad Saleh Hamad Al Thekair", t:2, p:62, s:"finance", roles:[
    ["al_thekair","Chairman","board","v"]]},
  {id:"khaled_al_rasheed", n:"Khaled Al-Rasheed", t:2, p:58, s:"education", roles:[
    ["min_of_education","Undersecretary of the Ministry of Education","executive","ns"]]},
  {id:"hamad_abdullah_al", n:"Hamad Abdullah Al-Hamad", t:2, p:58, s:"education", roles:[
    ["min_of_education","Assistant Undersecretary for Educational Affairs","executive","ns"]]},
  {id:"awatif_abdullatif_al", n:"Awatif Abdullatif Al-Sanad", t:2, p:58, s:"gov", roles:[
    ["ministry_of_justice","Undersecretary of the Ministry of Justice","executive","ns"]]},
  {id:"khaled_jassim_almudhaf", n:"Khaled Jassim AlMudhaf", t:2, p:58, s:"sovereign", roles:[
    ["pifss","Acting Director General","executive","v"]]},
  {id:"khaled_amer_alajmi", n:"Khaled Amer AlAjmi", t:2, p:62, s:"sovereign", roles:[
    ["min_social_affairs","Undersecretary of Social Affairs","executive","ns"],
    ["pifss","Board Member; Chairman, Audit and Risk Committee","board","v"]]},
  {id:"khaled_yousef_alhajri", n:"Khaled Yousef AlHajri", t:2, p:62, s:"sovereign", roles:[
    ["pifss","Vice Chairman, Investment Committee","board","v"]]},
  {id:"khaled_ali_al_b_b", n:"Khaled Ali Al-Fadhel", t:2, p:58, s:"gov", roles:[
    ["kfas","Director General","executive","v"]]},
  {id:"abdullah_yousef_al", n:"Abdullah Yousef Al-Ghunaim", t:2, p:52, s:"gov", roles:[
    ["kfas","Member, Board of Directors","board","v"]]},
  {id:"ahmad_aldekheel", n:"Ahmad Aldekheel", t:2, p:52, s:"gov", roles:[
    ["kfas","Member, Board of Directors","board","v"]]},
  {id:"amani_sulaiman_buqammaz", n:"Amani Sulaiman Buqammaz", t:2, p:52, s:"gov", roles:[
    ["kfas","Member, Board of Directors","board","v"]]},
  {id:"ibrahim_rashid_al", n:"Ibrahim Rashid Al Rashdan", t:2, p:52, s:"gov", roles:[
    ["kfas","Member, Board of Directors","board","v"]]},
  {id:"sheikh_meshaal_jaber", n:"Sheikh Meshaal Jaber Al-Ahmed Al-Sabah", t:2, p:52, s:"gov", roles:[
    ["kfas","Member, Board of Directors","board","v"]]},
  {id:"jihad_al_hmaidhi", n:"Jihad Al-Hmaidhi", t:2, p:62, s:"tech", roles:[
    ["knet","Vice Chairman, Board of Directors","board","v"]]},
  {id:"dalal_al_yaqout", n:"Dalal Al-Yaqout", t:2, p:58, s:"tech", roles:[
    ["knet","Chief Operating Officer","executive","v"]]},
  {id:"noura_al_bader", n:"Noura Al-Bader", t:2, p:58, s:"tech", roles:[
    ["knet","Chief Financial Officer","executive","v"]]},
  {id:"salwa_shaheen", n:"Salwa Shaheen", t:2, p:58, s:"tech", roles:[
    ["knet","Chief Risk Officer","executive","v"]]},
  {id:"talal_al_fadhli", n:"Talal Al-Fadhli", t:2, p:58, s:"tech", roles:[
    ["knet","Chief Information Officer","executive","v"]]},
  {id:"naser_mohammad_alhamad", n:"Naser Mohammad Alhamad", t:2, p:58, s:"sovereign", roles:[
    ["awqaf_kuwait","Secretary General (Acting)","executive","v"]]},
  {id:"amal_hussain_al", n:"Amal Hussain Al-Dallal", t:2, p:58, s:"sovereign", roles:[
    ["awqaf_kuwait","Deputy Secretary General for Administrative and Support Services (Acting)","executive","v"]]},
  {id:"hanan_al_kandari", n:"Hanan Al-Kandari", t:2, p:58, s:"sovereign", roles:[
    ["awqaf_kuwait","Deputy Secretary General for Resource Development and Investment (Acting)","executive","v"]]},
  {id:"ammar_muharib_sultan", n:"Ammar Muharib Sultan Al-Fadhli", t:2, p:58, s:"health", roles:[
    ["adan_hospital","Hospital Director","executive","ns"]]},
  {id:"aseel_mohammed_al", n:"Aseel Mohammed Al-Awadhi", t:2, p:46, s:"health", roles:[
    ["jaber_hospital","Head of Medical Body","executive","ns"]]},
  {id:"shuja_dhali_al", n:"Shuja Dhali Al-Anzi", t:2, p:58, s:"health", roles:[
    ["mubarak_al_kabeer","Hospital Director","executive","ns"]]},
  {id:"khaled_hilal_eidan_b", n:"Khaled Hilal Eidan Al-Khalidi", t:2, p:58, s:"health", roles:[
    ["kuwait_cancer_ctr","Center Director","executive","ns"]]},
  {id:"fahad_malfi_muflih", n:"Fahad Malfi Muflih Al-Rashidi", t:2, p:46, s:"health", roles:[
    ["kuwait_cancer_ctr","Head of Medical Body","executive","ns"]]},
  {id:"vengadeswaran_yoganathan", n:"Vengadeswaran Yoganathan", t:2, p:52, s:"realestate", roles:[
    ["st_martins_prop","Director","board","v"]]},
  {id:"ghazi_faisal_alhajeri", n:"Ghazi Faisal Alhajeri", t:2, p:62, s:"finance", roles:[
    ["lst_gfh","Vice Chairman","board","v"]]},
  {id:"darwish_abdulla_alketbi", n:"Darwish Abdulla Alketbi", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Member, Board of Directors","board","v"]]},
  {id:"fawaz_al_tamimi", n:"Fawaz Al Tamimi", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Member, Board of Directors","board","v"]]},
  {id:"ali_murad", n:"Ali Murad", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Member, Board of Directors","board","v"]]},
  {id:"rashid_nasser_al", n:"Rashid Nasser Al Kaabi", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Member, Board of Directors","board","v"]]},
  {id:"abdulla_jehad_alzain", n:"Abdulla Jehad Alzain", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Member, Board of Directors","board","v"]]},
  {id:"minwa_ali_khalifa", n:"Minwa Ali Khalifa Alkhalifa", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Member, Board of Directors","board","v"]]},
  {id:"abdulaziz_abdulhamid_albassa", n:"Abdulaziz Abdulhamid AlBassam", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Member, Board of Directors","board","v"]]},
  {id:"abdulaziz_mohammed_al", n:"Abdulaziz Mohammed Al-Attal", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_oulafuel","Chairman","board","v"]]},
  {id:"zaid_aqab_al", n:"Zaid Aqab Al-Khatib", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_oulafuel","Board Member","board","v"]]},
  {id:"fatima_ahmad_al_b", n:"Fatima Ahmad Al-Humaidan", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_oulafuel","Board Member","board","v"]]},
  {id:"hashem_samir_behbehani", n:"Hashem Samir Behbehani", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_oulafuel","Board Member","board","v"]]},
  {id:"ali_ahmed_al", n:"Ali Ahmed Al-Amerri", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_oulafuel","Board Member","board","v"]]},
  {id:"saad_ahmed_maarefi", n:"Saad Ahmed Maarefi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_oulafuel","Board Member","board","v"]]},
  {id:"waleed_khaled_mandani", n:"Waleed Khaled Mandani", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_oulafuel","Board Member","board","v"]]},
  {id:"sanjay_b_tari", n:"Sanjay B Tari", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_oulafuel","Chief Financial Officer","executive","v"]]},
  {id:"amr_abdul_samad", n:"Amr Abdul Samad", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_oulafuel","Investor Relations Officer","executive","v"]]},
  {id:"ibrahim_ali_mohamed", n:"Ibrahim Ali Mohamed Qurneh", t:2, p:60, s:"finance", roles:[
    ["lst_kmefic","Chief Executive Officer","executive","v"]]},
  {id:"yahya_mohammed_el", n:"Yahya Mohammed El-Roby", t:2, p:46, s:"finance", roles:[
    ["lst_kmefic","Senior Executive - Head of Central Operations Department","executive","v"]]},
  {id:"medhat_kamel_abd", n:"Medhat Kamel Abd Elmasih", t:2, p:58, s:"finance", roles:[
    ["lst_kmefic","Executive Vice President - Finance Division","executive","v"]]},
  {id:"saleh_al_ghul", n:"Saleh Al-Ghul", t:2, p:46, s:"finance", roles:[
    ["lst_kmefic","Head of Risk Management Division","executive","v"]]},
  {id:"john_zakaria_habib", n:"John Zakaria Habib", t:2, p:58, s:"finance", roles:[
    ["lst_kmefic","Manager - Compliance Division","executive","v"]]},
  {id:"tariq_mansour_al", n:"Tariq Mansour Al-Mutairi", t:2, p:60, s:"finance", roles:[
    ["lst_kmefic","Deputy Chief Executive Officer - Customer Services","executive","v"]]},
  {id:"sulaiman_al_suwailem", n:"Sulaiman Al-Suwailem", t:2, p:58, s:"gov", roles:[
    ["min_awqaf_affairs","Acting Undersecretary of the Ministry of Awqaf and Islamic Affairs","executive","ns"]]},
  {id:"waleed_al_mukhzaizim", n:"Waleed Al-Mukhzaizim", t:2, p:58, s:"materials", roles:[
    ["q8oils","Executive Vice President of Kuwait Petroleum International (KPI)","executive","v"]]},
  {id:"ebrahim_al_khuzam", n:"Ebrahim Al Khuzam", t:2, p:60, s:"finance", roles:[
    ["boubyan_takaful","Chief Executive Officer","executive","v"]]},
  {id:"thamer_arab", n:"Thamer Arab", t:2, p:60, s:"health", roles:[
    ["dhaman","CEO","executive","ns"]]},
  {id:"faten_al_mailam", n:"Faten Al-Mailam", t:2, p:46, s:"health", roles:[
    ["hadi_clinic","Deputy General Manager","executive","ns"]]},
  {id:"abdul_wahid_baluch", n:"Abdul Wahid Baluch", t:2, p:58, s:"health", roles:[
    ["hadi_clinic","Medical Director","executive","ns"]]},
  {id:"bashar_abdullah", n:"Bashar Abdullah", t:2, p:58, s:"gov", roles:[
    ["public_auth_sport","Acting Director General","executive","ns"]]},
  {id:"abdul_aziz_al_b", n:"Abdul Aziz Al-Yaqout", t:2, p:62, s:"conglomerate", roles:[
    ["al_yaqout","Group Vice Chairman","board","v"]]},
  {id:"shahid_khan", n:"Shahid Khan", t:2, p:60, s:"conglomerate", roles:[
    ["al_yaqout","Group CEO","executive","v"]]},
  {id:"mohib_ali", n:"Mohib Ali", t:2, p:58, s:"conglomerate", roles:[
    ["al_yaqout","Group CFO","executive","v"]]},
  {id:"sheikh_joaan_bin", n:"Sheikh Joaan bin Hamad Al Thani", t:2, p:58, s:"gov", roles:[
    ["oca","President","executive","v"]]},
  {id:"walid_abdul_latif", n:"Walid Abdul Latif Al-Nusif", t:2, p:58, s:"comm", roles:[
    ["al_qabas","Editor-in-Chief","executive","v"]]},
  {id:"hassan_mohammed_al", n:"Hassan Mohammed Al-Fajjam", t:2, p:58, s:"education", roles:[
    ["paaet","Director General","executive","v"]]},
  {id:"esam_al_roumi", n:"Esam Al-Roumi", t:2, p:58, s:"gov", roles:[
    ["sab_kuwait","President","executive","v"]]},
  {id:"majed_al_azmi", n:"Majed Al-Azmi", t:2, p:58, s:"sovereign", roles:[
    ["zakat_house","Acting Director General","executive","ns"]]},
  {id:"sheikh_mubarak_hamoud", n:"Sheikh Mubarak Hamoud Al-Jaber Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["kng","Chief of the National Guard","executive","ns"]]},
  {id:"najat_ibrahim", n:"Najat Ibrahim", t:2, p:58, s:"tech", roles:[
    ["cait","Acting Director General","executive","ns"]]},
  {id:"mohammad_al_jassar", n:"Mohammad Al-Jassar", t:2, p:58, s:"comm", roles:[
    ["nccal","Secretary-General","executive","ns"]]},
  {id:"alia_al_saqer", n:"Alia Al-Saqer", t:2, p:58, s:"gov", roles:[
    ["pama","Acting Director General","executive","ns"]]},
  {id:"nasser_al_sheikh", n:"Nasser Al-Sheikh", t:2, p:58, s:"gov", roles:[
    ["public_auth_sport","Acting Director General (until ~Oct 2025)","executive","ns","former:until Oct 2025"]]},
  {id:"dalal_al_othman", n:"Dalal Al-Othman", t:2, p:58, s:"gov", roles:[
    ["pada","Director General","executive","ns"]]},
  {id:"mohammad_suleiman_al", n:"Mohammad Suleiman Al-Otaibi", t:2, p:46, s:"finance", roles:[
    ["iru_kuwait","Head of the Insurance Regulatory Unit","executive","ns"]]},
  {id:"sheikh_ahmad_al", n:"Sheikh Ahmad Al-Abdullah Al-Ahmad Al-Sabah", t:2, p:62, s:"energy", roles:[
    ["spc_kuwait","Prime Minister and Chairman of the Supreme Petroleum Council","board","ns"]]},
  {id:"hamad_salem_al", n:"Hamad Salem Al-Barjas", t:2, p:58, s:"gov", roles:[
    ["kng","Undersecretary of the National Guard","executive","v"]]},
  {id:"sheikh_faisal_nawaf", n:"Sheikh Faisal Nawaf Al-Ahmad Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["kng","Deputy Chief of the National Guard","executive","v"]]},
  {id:"ahmed_ghassan_al", n:"Ahmed Ghassan Al-Khaled", t:2, p:62, s:"materials", roles:[
    ["lst_acico","Vice Chairman of the Board","board","v"]]},
  {id:"waleed_mohammad_al", n:"Waleed Mohammad Al Sager", t:2, p:62, s:"finance", roles:[
    ["lst_kfic","Chairman (representing Al Mustaqbal Investment Co.)","board","v"]]},
  {id:"eisa_alhasawi", n:"Eisa AlHasawi", t:2, p:62, s:"finance", roles:[
    ["lst_kfic","Vice Chairman and Chief Executive Officer","board","v"]]},
  {id:"ali_abdulrahman_al", n:"Ali Abdulrahman Al Wazzan", t:2, p:52, s:"finance", roles:[
    ["lst_kfic","Independent Board Member","board","v"]]},
  {id:"mohammed_mustafa_al", n:"Mohammed Mustafa Al Marzouq", t:2, p:60, s:"finance", roles:[
    ["lst_taminv","CEO of Investment","executive","v"]]},
  {id:"marwan_jamil_muasher", n:"Marwan Jamil Muasher", t:2, p:62, s:"finance", roles:[
    ["jordan_kuwait_bk","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"haethum_samih_buttikhi", n:"Haethum Samih Buttikhi", t:2, p:60, s:"finance", roles:[
    ["jordan_kuwait_bk","Chief Executive Officer","executive","v"]]},
  {id:"khalil_anis_khalil", n:"Khalil Anis Khalil Nasr", t:2, p:52, s:"finance", roles:[
    ["jordan_kuwait_bk","Board Member","board","v"]]},
  {id:"rashid_yaqoub_al", n:"Rashid Yaqoub Al-Nafisi", t:2, p:62, s:"realestate", roles:[
    ["lst_mazaya","Chairman of the Board of Directors","board","v"]]},
  {id:"hassan_bassam_al", n:"Hassan Bassam Al-Houry", t:2, p:52, s:"realestate", roles:[
    ["lst_nre","Independent Board Member","board","ns"]]},
  {id:"christopher_michael_gordon", n:"Christopher Michael Gordon", t:2, p:52, s:"realestate", roles:[
    ["lst_nre","Independent Board Member","board","ns"]]},
  {id:"tarek_abdulaziz_sultan", n:"Tarek Abdulaziz Sultan Al-Essa", t:2, p:52, s:"realestate", roles:[
    ["lst_nre","Non-Executive Board Member (representing The Sultan Center Food Products Co.)","board","ns"]]},
  {id:"hamed_mohamed_alaiban", n:"Hamed Mohamed Alaiban", t:2, p:62, s:"finance", roles:[
    ["lst_fti","Chairman of the Board of Directors","board","ns"]]},
  {id:"bader_fahed_al", n:"Bader Fahed Al-Rezaihan", t:2, p:62, s:"comm", roles:[
    ["lst_digitus","Vice Chairman and Chief Executive Officer","executive","ns"]]},
  {id:"ahmad_abdulrazaq_al", n:"Ahmad Abdulrazaq Al-Bahar", t:2, p:62, s:"finance", roles:[
    ["lst_madar","Chairman","board","v"]]},
  {id:"hamad_saleh_al", n:"Hamad Saleh Al-Thekeir", t:2, p:62, s:"finance", roles:[
    ["lst_madar","Vice Chairman","board","v"]]},
  {id:"ayman_abdullatif_al", n:"Ayman Abdullatif Al-Shaya", t:2, p:62, s:"finance", roles:[
    ["lst_ains","Chairman","board","ns"]]},
  {id:"sami_sharif", n:"Sami Sharif", t:2, p:60, s:"finance", roles:[
    ["lst_kins","Chief Executive Officer","executive","ns"]]},
  {id:"anwar_al_tawari", n:"Anwar Al-Tawari", t:2, p:58, s:"gov", roles:[
    ["capt","Acting Secretary General","executive","ns"]]},
  {id:"abdullatif_al_mishari", n:"Abdullatif Al-Mishari", t:2, p:62, s:"finance", roles:[
    ["kuwait_credit_bank","Chairman of the Board of Directors","board","ns"]]},
  {id:"sultan_al_dabbous", n:"Sultan Al-Dabbous", t:2, p:46, s:"finance", roles:[
    ["kuwait_credit_bank","Acting General Manager","executive","ns"]]},
  {id:"abdullah_zayed_al", n:"Abdullah Zayed Al-Fahad", t:2, p:52, s:"finance", roles:[
    ["iru_kuwait","Acting Deputy Head of the Insurance Regulatory Unit","board","ns"]]},
  {id:"khaled_al_mashaan", n:"Khaled Al-Mashaan", t:2, p:62, s:"realestate", roles:[
    ["lst_argan","Vice Chairman and Chief Executive Officer","board","ns"]]},
  {id:"magdy_al_jubaili", n:"Magdy Al-Jubaili", t:2, p:60, s:"materials", roles:[
    ["lst_shuaiba","Chief Executive Officer","executive","ns"]]},
  {id:"mohammed_jassim_al", n:"Mohammed Jassim Al Marzouq", t:2, p:62, s:"realestate", roles:[
    ["tamdeen","Chairman","board","v"],
    ["lst_tam","Chairman","board","v"]]},
  {id:"abdulwahab_marzouq_al", n:"Abdulwahab Marzouq Al Marzouq", t:2, p:62, s:"realestate", roles:[
    ["lst_tam","Vice Chairman","board","v"]]},
  {id:"meshal_jassim_al", n:"Meshal Jassim Al Marzouq", t:2, p:62, s:"realestate", roles:[
    ["lst_tam","Vice Chairman","board","v"]]},
  {id:"mahmoud_dawood_al", n:"Mahmoud Dawood Al Marzouq", t:2, p:60, s:"realestate", roles:[
    ["lst_tam","CEO - Real Estate","executive","v"]]},
  {id:"talal_al_roumi", n:"Talal Al-Roumi", t:2, p:58, s:"gov", roles:[
    ["kfsd","Director General","executive","ns"]]},
  {id:"khaled_ali_al_b_b_b", n:"Khaled Ali Al-Kandari", t:2, p:52, s:"sovereign", roles:[
    ["zakat_house","Board Member","board","v"]]},
  {id:"hanan_al_sayed", n:"Hanan Al-Sayed Taleb Al-Rifai", t:2, p:52, s:"sovereign", roles:[
    ["zakat_house","Board Member","board","v"]]},
  {id:"maj_gen_talal", n:"Maj. Gen. Talal Al-Roumi", t:2, p:58, s:"gov", roles:[
    ["kfsd","Chief of Kuwait Fire Force (Kuwait Fire Service Directorate)","executive","v"]]},
  {id:"fuad_abdel_rahim", n:"Fuad Abdel Rahim Akbar", t:2, p:62, s:"finance", roles:[
    ["n_africa","Chairman","board","ns"]]},
  {id:"mohammad_g_al", n:"Mohammad G. Al-Tayyar", t:2, p:62, s:"finance", roles:[
    ["lst_alola","Vice Chairman","board","v"]]},
  {id:"mohammad_a_al", n:"Mohammad A. Al-Kanderi", t:2, p:52, s:"finance", roles:[
    ["lst_alola","Board Member","board","v"]]},
  {id:"noura_b_al", n:"Noura B. Al-Ghanim", t:2, p:52, s:"finance", roles:[
    ["lst_alola","Board Member","board","v"]]},
  {id:"abdulmohsen_s_al", n:"Abdulmohsen S. Al-Tukhaim", t:2, p:52, s:"finance", roles:[
    ["lst_alola","Board Member","board","v"]]},
  {id:"mohammed_z_al", n:"Mohammed Z. Al-Alyaan", t:2, p:52, s:"finance", roles:[
    ["lst_alola","Board Member","board","v"]]},
  {id:"hamad_a_al", n:"Hamad A. Al-Asfour", t:2, p:52, s:"finance", roles:[
    ["lst_alola","Board Member","board","v"]]},
  {id:"mohammad_hamad_al", n:"Mohammad Hamad Al-Mutawa", t:2, p:62, s:"finance", roles:[
    ["lst_bayaninv","Vice Chairman","board","v"]]},
  {id:"yousef_mohammad_al", n:"Yousef Mohammad Al-Essa", t:2, p:60, s:"finance", roles:[
    ["lst_bayaninv","Board Member & Chief Executive Officer","executive","v"]]},
  {id:"fawaz_ali_a", n:"Fawaz Ali A. Al-Mutawa", t:2, p:52, s:"finance", roles:[
    ["lst_bayaninv","Board Member","board","v"]]},
  {id:"abdulaziz_nader_al", n:"Abdulaziz Nader Al-Essa", t:2, p:52, s:"finance", roles:[
    ["lst_bayaninv","Independent Board Member","board","v"]]},
  {id:"bader_jassim_abdullah", n:"Bader Jassim Abdullah Al-Hajri", t:2, p:62, s:"finance", roles:[
    ["lst_aldeera","Vice Chairman","board","v"]]},
  {id:"rami_habli", n:"Rami Habli", t:2, p:60, s:"finance", roles:[
    ["lst_aldeera","Chief Executive Officer and Board Member","executive","v"]]},
  {id:"khaled_essam_al", n:"Khaled Essam Al-Marzouq", t:2, p:62, s:"finance", roles:[
    ["lst_taminv","Chairman","board","v"]]},
  {id:"abdulaziz_abdullah_al_b", n:"Abdulaziz Abdullah Al-Ghanim", t:2, p:62, s:"finance", roles:[
    ["lst_taminv","Vice Chairman","board","v"]]},
  {id:"abdulaziz_saud_al_b_b", n:"Abdulaziz Saud Al-Mutawa", t:2, p:52, s:"finance", roles:[
    ["lst_taminv","Independent Board Member","board","v"]]},
  {id:"marzouq_abdulwahab_al", n:"Marzouq Abdulwahab Al-Marzouq", t:2, p:52, s:"finance", roles:[
    ["lst_taminv","Board Member","board","v"]]},
  {id:"khaled_mishal_al", n:"Khaled Mishal Al-Marzouq", t:2, p:52, s:"finance", roles:[
    ["lst_taminv","Board Member","board","v"]]},
  {id:"amer_huneidi", n:"Amer Huneidi", t:2, p:62, s:"materials", roles:[
    ["gulf_cryo","Executive Chairman","board","v"]]},
  {id:"ranjith_nair", n:"Ranjith Nair", t:2, p:60, s:"materials", roles:[
    ["gulf_cryo","Chief Executive Officer","executive","v"]]},
  {id:"abdulrahman_al_mutairi", n:"Abdulrahman Al-Mutairi", t:2, p:62, s:"comm", roles:[
    ["nccal","Minister of Information and Culture, Minister of State for Youth Affairs, and Chairman of the National Council for Culture Arts and Letters","board","ns"]]},
  {id:"issa_al_ansari", n:"Issa Al-Ansari", t:2, p:58, s:"comm", roles:[
    ["nccal","Assistant Secretary General for the Culture Sector","executive","ns"]]},
  {id:"suleiman_al_jarallah", n:"Suleiman Al-Jarallah", t:2, p:58, s:"comm", roles:[
    ["dar_al_seyassah","Deputy Editor-in-Chief","executive","ns"]]},
  {id:"philip_koshy", n:"Philip Koshy", t:2, p:46, s:"finance", roles:[
    ["al_mulla_exchange","General Manager - Al Mulla Exchange","executive","v"]]},
  {id:"joseph_newton", n:"Joseph Newton", t:2, p:46, s:"finance", roles:[
    ["al_mulla_exchange","Assistant General Manager - Al Mulla Exchange","executive","v"]]},
  {id:"georges_fouad_moussa", n:"Georges Fouad Moussa", t:2, p:58, s:"consumer_disc", roles:[
    ["al_mulla_behbehani","Director - Automotive (Stellantis) at Al Mulla & Behbehani Motor Company","executive","v"]]},
  {id:"abdullah_sulaiman_al", n:"Abdullah Sulaiman Al-Haddad", t:2, p:60, s:"finance", roles:[
    ["kfh_capital","Chief Executive Officer","executive","v"]]},
  {id:"fawaz_al_mubaraki", n:"Fawaz Al-Mubaraki", t:2, p:60, s:"finance", roles:[
    ["wafra_inc","Chief Executive Officer","executive","ns"]]},
  {id:"turki_bin_ibrahim", n:"Turki bin Ibrahim Al-Malik", t:2, p:62, s:"finance", roles:[
    ["gulf_invest","Chairman of the Board","board","v"]]},
  {id:"abdulsalam_mohammed_al", n:"Abdulsalam Mohammed Al-Murshidi", t:2, p:62, s:"finance", roles:[
    ["gulf_invest","Deputy Chairman of the Board & Chairman of the Executive Committee (also President","executive","ns"]]},
  {id:"mazen_ibrahim_abdulkarim", n:"Mazen Ibrahim Abdulkarim", t:2, p:52, s:"finance", roles:[
    ["gulf_invest","Board Member (Bahrain)","board","v"]]},
  {id:"thuraiya_ahmed_al", n:"Thuraiya Ahmed Al-Balushi", t:2, p:52, s:"finance", roles:[
    ["gulf_invest","Board Member (Oman)","board","v"]]},
  {id:"manaf_al_hajeri", n:"Manaf Al-Hajeri", t:2, p:52, s:"finance", roles:[
    ["gulf_invest","Board Member (Kuwait)","board","v"]]},
  {id:"saeed_al_yateem", n:"Saeed Al-Yateem", t:2, p:62, s:"finance", roles:[
    ["gulf_invest","Board Member (UAE; Chair","board","ns"]]},
  {id:"younis_al_khoori", n:"Younis Al-Khoori", t:2, p:52, s:"finance", roles:[
    ["gulf_invest","Board Member (UAE)","board","v"]]},
  {id:"hesham_khonji", n:"Hesham Khonji", t:2, p:52, s:"finance", roles:[
    ["gulf_invest","Board Member (Bahrain)","board","v"]]},
  {id:"waleed_al_humaid", n:"Waleed Al-Humaid", t:2, p:52, s:"finance", roles:[
    ["gulf_invest","Board Member (Saudi Arabia)","board","v"]]},
  {id:"ibrahim_a_alqadhi", n:"Ibrahim A. AlQadhi", t:2, p:60, s:"finance", roles:[
    ["gulf_invest","Chief Executive Officer","executive","v"]]},
  {id:"meshary_m_al", n:"Meshary M. Al-Judaimi", t:2, p:46, s:"finance", roles:[
    ["gulf_invest","Group Head of Principal Investment","executive","v"]]},
  {id:"talal_al_tawari", n:"Talal Al-Tawari", t:2, p:46, s:"finance", roles:[
    ["gulf_invest","Group Head of Global Markets","executive","v"]]},
  {id:"hani_al_shakhs", n:"Hani Al-Shakhs", t:2, p:46, s:"finance", roles:[
    ["gulf_invest","Group Head of Support","executive","v"]]},
  {id:"nabil_maroof", n:"Nabil Maroof", t:2, p:60, s:"finance", roles:[
    ["nbk_capital","Chief Executive Officer NBK Capital","executive","ns"]]},
  {id:"abdulrahman_al_shammari", n:"Abdulrahman Al-Shammari", t:2, p:46, s:"health", roles:[
    ["jahra_hospital","Head of Medical Staff Al-Jahra Hospital","executive","ns"]]},
  {id:"ghaleb_al_busais", n:"Ghaleb Al-Busais", t:2, p:58, s:"health", roles:[
    ["jahra_hospital","Director Jahra Hospital","executive","ns"]]},
  {id:"abdulrahman_mohamed_al", n:"Abdulrahman Mohamed Al-Koheji", t:2, p:62, s:"finance", roles:[
    ["lst_unicap","Chairman Unicap Investment and Finance Company","board","ns"]]},
  {id:"mohammed_moneim", n:"Mohammed Moneim", t:2, p:60, s:"finance", roles:[
    ["lst_unicap","Chief Executive Officer Unicap Investment and Finance Company","executive","ns"]]},
  {id:"emad_hussein_neama", n:"Emad Hussein Neama Abdulrahman", t:2, p:62, s:"finance", roles:[
    ["lst_ekttitab","Chairman Ekttitab Holding Company","board","ns"]]},
  {id:"saleh_naser_saleh", n:"Saleh Naser Saleh Al-Saleh", t:2, p:62, s:"finance", roles:[
    ["lst_ekttitab","Vice Chairman and Chief Executive Officer Ekttitab Holding Company","executive","ns"]]},
  {id:"ahmad_mohammad_al_b_b", n:"Ahmad Mohammad Al-Qraishi", t:2, p:60, s:"realestate", roles:[
    ["lst_sokouk","Chief Executive Officer Sokouk Holding Company","executive","ns"]]},
  {id:"ali_abulhasan", n:"Ali Abulhasan", t:2, p:60, s:"tech", roles:[
    ["tap_payments","Co-Founder and CEO","executive","v"]]},
  {id:"nasser_adel_mohammed", n:"Nasser Adel Mohammed Behbehani", t:2, p:52, s:"finance", roles:[
    ["lst_facil","Independent Board Member","board","ns"]]},
  {id:"al_hareth_abdul", n:"Al-Hareth Abdul Razzak Al-Khaled", t:2, p:52, s:"finance", roles:[
    ["lst_facil","Non-Executive Director","board","ns"]]},
  {id:"khaled_al_ali", n:"Khaled Al-Ali", t:2, p:58, s:"finance", roles:[
    ["lst_facil","Executive Vice President","executive","ns"]]},
  {id:"muhannad_mohamed_abdullah", n:"Muhannad Mohamed Abdullah Al-Sanee", t:2, p:52, s:"finance", roles:[
    ["lst_aayan","Board Member","board","ns"]]},
  {id:"nasser_ibrahim_borosli", n:"Nasser Ibrahim Borosli", t:2, p:52, s:"finance", roles:[
    ["lst_aayan","Board Member","board","ns"]]},
  {id:"ali_abduljaleel_behbehani", n:"Ali Abduljaleel Behbehani", t:2, p:52, s:"finance", roles:[
    ["lst_aayan","Board Member","board","ns"]]},
  {id:"sayyid_mohammad_al", n:"Sayyid Mohammad Al-Sayyid Abdul Razzaq Al-Tabtaba'e", t:2, p:62, s:"finance", roles:[
    ["lst_aayan","Chairman of the Fatwa and Sharia Supervisory Board","board","ns"]]},
  {id:"mamdouh_abdul_ghani", n:"Mamdouh Abdul Ghani El-Sherbini", t:2, p:60, s:"finance", roles:[
    ["lst_nih","Chief Executive Officer","executive","ns"]]},
  {id:"yousef_sultan_majed", n:"Yousef Sultan Majed Al-Majid", t:2, p:52, s:"finance", roles:[
    ["lst_nih","Board Member","board","ns"]]},
  {id:"naser_abdul_mohsen", n:"Naser Abdul Mohsen Ali Al-Merri", t:2, p:52, s:"finance", roles:[
    ["lst_nih","Board Member","board","ns"]]},
  {id:"zeyad_tareq_abdulmohsen", n:"Zeyad Tareq Abdulmohsen Al-Mukhaizeem", t:2, p:60, s:"finance", roles:[
    ["lst_alsafat","Chief Executive Officer","executive","ns"]]},
  {id:"abdul_muhsen_al", n:"Abdul Muhsen Al-Meshaan", t:2, p:52, s:"finance", roles:[
    ["lst_alsafat","Non-Executive Director","board","ns"]]},
  {id:"anwar_al_naqi", n:"Anwar Al Naqi", t:2, p:52, s:"finance", roles:[
    ["lst_alsafat","Independent Director","board","ns"]]},
  {id:"mishaal_al_jareki", n:"Mishaal Al Jareki", t:2, p:52, s:"finance", roles:[
    ["lst_alsafat","Independent Director","board","ns"]]},
  {id:"fawaz_al_bader", n:"Fawaz Al-Bader", t:2, p:52, s:"finance", roles:[
    ["lst_bayaninv","Board Member","board","ns"]]},
  {id:"walid_kamel_ahmed", n:"Walid Kamel Ahmed", t:2, p:58, s:"finance", roles:[
    ["lst_bayaninv","Group Chief Financial Officer","executive","ns"]]},
  {id:"heba_ereiqat", n:"Heba Ereiqat", t:2, p:46, s:"finance", roles:[
    ["lst_bayaninv","Head of Investor Relations","executive","ns"]]},
  {id:"michleen_nahas", n:"Michleen Nahas", t:2, p:46, s:"finance", roles:[
    ["lst_bayaninv","Group Senior Manager - HR and Administration","executive","ns"]]},
  {id:"mohamad_hanafi_mohamad", n:"Mohamad Hanafi Mohamad", t:2, p:46, s:"finance", roles:[
    ["lst_bayaninv","Group Head of Legal and Compliance","executive","ns"]]},
  {id:"ibtissam_mekkaoui", n:"Ibtissam Mekkaoui", t:2, p:46, s:"finance", roles:[
    ["lst_bayaninv","Group Head of Risk Management","executive","ns"]]},
  {id:"abdulkarim_faisal_al", n:"Abdulkarim Faisal Al Tameemi", t:2, p:46, s:"finance", roles:[
    ["lst_bayaninv","Group Head of IT","executive","ns"]]},
  {id:"hussain_morad_behbehani", n:"Hussain Morad Behbehani", t:2, p:58, s:"consumer_disc", roles:[
    ["behbehani_motors","Vice President","executive","v"]]},
  {id:"abdulmohsen_behbehani", n:"Abdulmohsen Behbehani", t:2, p:52, s:"consumer_disc", roles:[
    ["behbehani_motors","Director","board","v"]]},
  {id:"sheikh_hamad_jaber", n:"Sheikh Hamad Jaber Al-Ali Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["kwgov","Minister of Amiri Diwan Affairs","executive","v"]]},
  {id:"sheikh_abdulaziz_mishal", n:"Sheikh Abdulaziz Mishal Mubarak Al-Ahmad Al-Sabah", t:2, p:58, s:"gov", roles:[
    ["kwgov","Undersecretary of the Amiri Diwan","executive","v"]]},
  {id:"jamal_al_theyab", n:"Jamal Al-Theyab", t:2, p:58, s:"gov", roles:[
    ["kwgov","Director of the Office of His Highness the Amir","executive","v"]]},
  {id:"ahmed_al_hunayan", n:"Ahmed Al-Hunayan", t:2, p:58, s:"education", roles:[
    ["paaet","Deputy Director General for Applied Education and Research (Acting)","executive","ns"]]},
  {id:"saud_al_zamanan", n:"Saud Al-Zamanan", t:2, p:58, s:"gov", roles:[
    ["sab_kuwait","Acting Assistant Undersecretary for Administrative Financial and Legal Affairs and Prior Audit","executive","ns"]]},
  {id:"faisal_alharoun", n:"Faisal Alharoun", t:2, p:62, s:"tech", roles:[
    ["tap_payments","Vice Chairman and Managing Director Kuwait","executive","v"]]},
  {id:"fawzi_yousef_alhunaif", n:"Fawzi Yousef Alhunaif", t:2, p:62, s:"sovereign", roles:[
    ["afesd","Director General","executive","v"],
    ["afesd","Chairman of the Board of Directors","board","v"]]},
  {id:"khalid_sultan_al", n:"Khalid Sultan Al Essa", t:2, p:62, s:"finance", roles:[
    ["lst_alimtiaz","Chairman - Non Executive","board","v"]]},
  {id:"ahmad_mohammad_boodai", n:"Ahmad Mohammad Boodai", t:2, p:62, s:"finance", roles:[
    ["lst_alimtiaz","Deputy Chairman","board","v"]]},
  {id:"fouzi_khalid_al", n:"Fouzi Khalid Al Essa", t:2, p:60, s:"finance", roles:[
    ["lst_alimtiaz","Chief Executive Officer","executive","v"]]},
  {id:"bandar_sulaiman_al", n:"Bandar Sulaiman Al-Jarallah", t:2, p:62, s:"realestate", roles:[
    ["lst_sanam","Chairman of the Board (Non-Executive)","board","v"]]},
  {id:"ahmad_abdullah_al", n:"Ahmad Abdullah Al Muzaini", t:2, p:52, s:"realestate", roles:[
    ["lst_sanam","Independent Board Member","board","v"]]},
  {id:"saleh_turki_al", n:"Saleh Turki Al Khamees", t:2, p:62, s:"realestate", roles:[
    ["lst_alenma","Chairman of the Board","board","v"]]},
  {id:"abdullah_sulaiman_al_b", n:"Abdullah Sulaiman Al-Ghurair", t:2, p:62, s:"realestate", roles:[
    ["lst_alenma","Vice Chairman of the Board","board","v"]]},
  {id:"abdul_aziz_mutlaq", n:"Abdul Aziz Mutlaq Al-Osseimi", t:2, p:60, s:"realestate", roles:[
    ["lst_alenma","Chief Executive Officer","executive","ns"]]},
  {id:"meshari_al_hajri", n:"Meshari Al-Hajri", t:2, p:62, s:"health", roles:[
    ["dhaman","Chairman of the Board of Directors","board","ns"]]},
  {id:"fares_hammami", n:"Fares Hammami", t:2, p:58, s:"finance", roles:[
    ["nbk_capital","Executive Director, Investment Banking","executive","v"]]},
  {id:"hazem_rasbeih", n:"Hazem Rasbeih", t:2, p:60, s:"finance", roles:[
    ["nbk_capital","Managing Director, Structured Investments & Advisory","executive","v"]]},
  {id:"tariq_al_shehab", n:"Tariq Al-Shehab", t:2, p:58, s:"finance", roles:[
    ["nbk_capital","Executive Director, Brokerage","executive","v"]]},
  {id:"rashid_al_ajmi", n:"Rashid Al-Ajmi", t:2, p:62, s:"gov", roles:[
    ["kuwait_cpa","Chairman of the Board of Directors","board","ns"]]},
  {id:"abdulaziz_rashed_al", n:"Abdulaziz Rashed Al Rashed", t:2, p:62, s:"materials", roles:[
    ["lst_kcem","Chairman of the Board of Directors","board","ns"]]},
  {id:"mishal_abdul_mohsen", n:"Mishal Abdul Mohsen Al-Rashed", t:2, p:60, s:"materials", roles:[
    ["lst_kcem","Chief Executive Officer","executive","ns"]]},
  {id:"riyadh_salem_ali_b", n:"Riyadh Salem Ali Ahmed Al-Edrissi", t:2, p:62, s:"energy", roles:[
    ["ikarus_petroleum","Chairman & Chief Executive Officer","board","ns"]]},
  {id:"khaled_ahmad_al", n:"Khaled Ahmad Al-Saad", t:2, p:62, s:"energy", roles:[
    ["ikarus_petroleum","Deputy Chairman","board","ns"]]},
  {id:"abdulla_mohamad_naser", n:"Abdulla Mohamad Naser Al-Hajery", t:2, p:52, s:"energy", roles:[
    ["ikarus_petroleum","Board Member","board","ns"]]},
  {id:"eid_abdullah_ryes", n:"Eid Abdullah Ryes Al Rasheedi", t:2, p:62, s:"realestate", roles:[
    ["lst_mazaya","Vice Chairman","board","ns"]]},
  {id:"yousef_saad_al", n:"Yousef Saad Al-Saad", t:2, p:60, s:"finance", roles:[
    ["lst_ains","Chief Executive Officer","executive","ns"]]},
  {id:"abdul_aziz_abdurazzak", n:"Abdul Aziz Abdurazzak Al Jassar", t:2, p:52, s:"finance", roles:[
    ["lst_ains","Board Member","board","ns"]]},
  {id:"abdullah_mohamad_abdullah", n:"Abdullah Mohamad Abdullah Al Saad", t:2, p:52, s:"finance", roles:[
    ["lst_ains","Board Member","board","ns"]]},
  {id:"ahmed_yousef_ebrahim", n:"Ahmed Yousef Ebrahim Al Ghanim", t:2, p:52, s:"finance", roles:[
    ["lst_ains","Board Member","board","ns"]]},
  {id:"adel_mohamed_ahmed", n:"Adel Mohamed Ahmed Al Ghanam", t:2, p:52, s:"finance", roles:[
    ["lst_ains","Board Member","board","ns"]]},
  {id:"imad_gasem_hamad", n:"Imad Gasem Hamad Al Saqar", t:2, p:52, s:"finance", roles:[
    ["lst_ains","Board Member","board","ns"]]},
  {id:"barrak_abdulmohsen_barrak", n:"Barrak Abdulmohsen Barrak Al-Sabeeh", t:2, p:52, s:"finance", roles:[
    ["lst_kins","Independent Director / Board Member","board","ns"]]},
  {id:"anwar_fozan_abdullah", n:"Anwar Fozan Abdullah Al-Sabej", t:2, p:60, s:"finance", roles:[
    ["lst_winsre","Chief Executive Officer","executive","ns"]]},
  {id:"meshari_al_nasheet", n:"Meshari Al-Nasheet", t:2, p:60, s:"finance", roles:[
    ["lst_winsre","Deputy Chief Executive Officer","executive","ns"]]},
  {id:"mohammed_al_mubaraki", n:"Mohammed Al-Mubaraki", t:2, p:52, s:"finance", roles:[
    ["lst_winsre","Independent Non-Executive Director","board","ns"]]},
  {id:"rafid_al_rifai", n:"Rafid Al-Rifai", t:2, p:52, s:"finance", roles:[
    ["lst_winsre","Director/Board Member","board","ns"]]},
  {id:"abdulmajeed_h_al", n:"AbdulMajeed H. Al Shatti", t:2, p:52, s:"realestate", roles:[
    ["lst_argan","Independent Director","board","ns"]]},
  {id:"mark_mortensen", n:"Mark Mortensen", t:2, p:58, s:"education", roles:[
    ["insead","Associate Dean, Middle East Campus","executive","v"]]},
  {id:"musaed_al_yaseen", n:"Musaed Al-Yaseen", t:2, p:46, s:"education", roles:[
    ["scientific_center","General Manager","executive","v"]]},
  {id:"mohammad_al_sanousi", n:"Mohammad Al Sanousi", t:2, p:46, s:"education", roles:[
    ["scientific_center","Deputy General Manager","executive","v"]]},
  {id:"rakan_al_ajmi", n:"Rakan Al-Ajmi", t:2, p:58, s:"gov", roles:[
    ["kuwait_cpa","Acting Executive Director","executive","ns"]]},
  {id:"abdulaziz_al_ibrahim", n:"Abdulaziz Al-Ibrahim", t:2, p:62, s:"gov", roles:[
    ["nazaha","Chairman","board","ns"]]},
  {id:"faisal_youssef_malallah", n:"Faisal Youssef Malallah", t:2, p:60, s:"materials", roles:[
    ["lst_alkout","Chief Executive Officer","executive","ns"]]},
  {id:"mohamed_abdullah_al", n:"Mohamed Abdullah Al Sayegh", t:2, p:62, s:"finance", roles:[
    ["lst_unicap","Chairman","board","ns"]]},
  {id:"saleh_abulmohsen_ahmed", n:"Saleh Abulmohsen Ahmed Al Saleh", t:2, p:62, s:"finance", roles:[
    ["lst_unicap","Deputy Chairman","board","ns"]]},
  {id:"ahmed_abdulrazzaq_ahmad", n:"Ahmed Abdulrazzaq Ahmad Al-Bahar", t:2, p:62, s:"finance", roles:[
    ["lst_madar","Chairman","board","ns"]]},
  {id:"fawaz_al_mazroei", n:"Fawaz Al Mazroei", t:2, p:60, s:"finance", roles:[
    ["lst_madar","Chief Executive Officer","executive","ns"]]},
  {id:"emad_neama", n:"Emad Neama", t:2, p:62, s:"finance", roles:[
    ["lst_ekttitab","Chairman","board","ns"]]},
  {id:"ibrahim_abdurrahman_al", n:"Ibrahim Abdurrahman Al-Soqabi", t:2, p:60, s:"realestate", roles:[
    ["lst_mazaya","Chief Executive Officer","executive","ns"]]},
  {id:"mohammad_mubarak_rashed", n:"Mohammad Mubarak Rashed Al-Hajri", t:2, p:62, s:"realestate", roles:[
    ["lst_sokouk","Chairman","board","ns"]]},
  {id:"abdullateef_mohammad_alothma", n:"Abdullateef Mohammad Alothman", t:2, p:62, s:"realestate", roles:[
    ["lst_sokouk","Vice Chairman","board","ns"]]},
  {id:"hussain_ali_mohammed", n:"Hussain Ali Mohammed Al-Attal", t:2, p:62, s:"finance", roles:[
    ["lst_fti","Executive Vice Chairman and Chief Executive Officer","executive","ns"]]},
  {id:"fouad_m_t", n:"Fouad M.T. Alghanim", t:2, p:62, s:"conglomerate", roles:[
    ["fouad_alghanim_sons","Chairman","board","ns"]]},
  {id:"mohammed_fahid_al", n:"Mohammed Fahid Al-Subaie", t:2, p:62, s:"gov", roles:[
    ["kuwait_soc_engineers","Chairman","board","ns"]]},
  {id:"rashid_al_atal", n:"Rashid Al-Atal", t:2, p:62, s:"gov", roles:[
    ["kuwait_soc_engineers","Vice Chairman","board","ns"]]},
  {id:"bibi_hamad_al", n:"Bibi Hamad Al-Omairi", t:2, p:58, s:"gov", roles:[
    ["pada","Director General","executive","ns"]]},
];

const OWNERSHIP = [
  ["lst_alkout","lst_bpcc","controlling shareholder (~54%, since 2018 mandatory offer)","ns"],
  ["lst_alenma","kfh","majority shareholder (~55.67%, per Al Enma'a's own financial statements)","v"],
  ["lst_oulafuel","knpc","2 of 9 board seats represent KNPC (per Oula annual report)","v"],
  ["lst_kcem","lst_nind","largest shareholder (~27.4%, per financial-data aggregator, not an official filing)","ns"],
  ["lst_taminv","lst_tam","majority shareholder (~80.09%, per financial-data aggregator, not an official filing)","ns"],
  ["lst_kmefic","al_thekair","majority owner (74.33%, acquired from Ahli United Bank Sept 2019)","v"],
  ["lst_urc","kipco","majority/controlling shareholder","v"],
  ["lst_boubyan","nbk","majority shareholder","v"],
  ["lst_burg","kipco","majority shareholder","v"],
  ["lst_kamco","kipco","KIPCO Group subsidiary (majority held via Burgan Bank/United Gulf Bank, 62.92%)","v"],
  ["lst_nre","agility","cross-shareholder, ~20% stake held by Agility Investment","v"],
  ["cabinet_kw","kwgov","governs under"],
  ["mof_kw","cabinet_kw"],["mofa_kw","cabinet_kw"],
  ["moo_kw","cabinet_kw"],["moci_kw","cabinet_kw"],["moinfo_kw","cabinet_kw"],["mopw_kw","cabinet_kw"],["kwmun","cabinet_kw"],
  ["cbk","kwgov"],
  ["kia","kwgov","sovereign fund"],
  ["kpc","kwgov","state oil holding"],
  ["koc","kpc"],["knpc","kpc"],["kufpec","kpc"],
  ["kuwaitairways","kwgov","state owner"],
  ["boursa","kwgov","state stakes","ns"],
  ["kfh","kia","anchor state stakes","ns"],
  ["zain","kia","anchor state stake","ns"],
  ["kipco","kwgov","Al Sabah family-linked","ns"],
  ["equate","kpc","PIC joint venture","ns"],
  ["equate","lst_bpcc","9% shareholder","ns"],
  ["knet","cbk","bank consortium under CBK oversight","ns"],
  ["lst_abk","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kib","boursa","listed on Boursa Kuwait","ns"],
  ["lst_burg","boursa","listed on Boursa Kuwait","ns"],
  ["lst_boubyan","boursa","listed on Boursa Kuwait","ns"],
  ["lst_ifa","boursa","listed on Boursa Kuwait","ns"],
  ["lst_ninv","boursa","listed on Boursa Kuwait","ns"],
  ["kipco","boursa","listed on Boursa Kuwait","ns"],
  ["lst_arzan","boursa","listed on Boursa Kuwait","ns"],
  ["lst_aayan","boursa","listed on Boursa Kuwait","ns"],
  ["lst_aayan","kfh","~17% shareholder per market-data aggregator (Mubasher)","ns"],
  ["lst_kre","boursa","listed on Boursa Kuwait","ns"],
  ["lst_urc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_sre","boursa","listed on Boursa Kuwait","ns"],
  ["lst_altijaria","boursa","listed on Boursa Kuwait","ns"],
  ["lst_nind","boursa","listed on Boursa Kuwait","ns"],
  ["lst_cable","boursa","listed on Boursa Kuwait","ns"],
  ["lst_ship","boursa","listed on Boursa Kuwait","ns"],
  ["lst_bpcc","boursa","listed on Boursa Kuwait","ns"],
  ["zain","boursa","listed on Boursa Kuwait","ns"],
  ["lst_humansoft","boursa","listed on Boursa Kuwait","ns"],
  ["lst_ifahr","boursa","listed on Boursa Kuwait","ns"],
  ["lst_cgc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_oulafuel","boursa","listed on Boursa Kuwait","ns"],
  ["lst_gfh","boursa","listed on Boursa Kuwait","ns"],
  ["lst_warbabank","boursa","listed on Boursa Kuwait","ns"],
  ["lst_stc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_integrated","boursa","listed on Boursa Kuwait","ns"],
  ["lst_beyout","boursa","listed on Boursa Kuwait","ns"],
  ["lst_alftaqa","boursa","listed on Boursa Kuwait","ns"],
  ["lst_trolley","boursa","listed on Boursa Kuwait","ns"],
  ["lst_cbk","boursa","listed on Boursa Kuwait","ns"],
  ["lst_facil","boursa","listed on Boursa Kuwait","ns"],
  ["lst_coast","boursa","listed on Boursa Kuwait","ns"],
  ["lst_sech","boursa","listed on Boursa Kuwait","ns"],
  ["lst_markaz","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kmefic","boursa","listed on Boursa Kuwait","ns"],
  ["lst_alola","boursa","listed on Boursa Kuwait","ns"],
  ["lst_gih","boursa","listed on Boursa Kuwait","ns"],
  ["lst_bayaninv","boursa","listed on Boursa Kuwait","ns"],
  ["lst_osoul","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kfic","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kamco","boursa","listed on Boursa Kuwait","ns"],
  ["lst_nih","boursa","listed on Boursa Kuwait","ns"],
  ["lst_unicap","boursa","listed on Boursa Kuwait","ns"],
  ["lst_madar","boursa","listed on Boursa Kuwait","ns"],
  ["lst_aldeera","boursa","listed on Boursa Kuwait","ns"],
  ["lst_alsafat","boursa","listed on Boursa Kuwait","ns"],
  ["lst_ekttitab","boursa","listed on Boursa Kuwait","ns"],
  ["lst_sokouk","boursa","listed on Boursa Kuwait","ns"],
  ["lst_noor","boursa","listed on Boursa Kuwait","ns"],
  ["lst_taminv","boursa","listed on Boursa Kuwait","ns"],
  ["lst_emirates","boursa","listed on Boursa Kuwait","ns"],
  ["lst_asiya","boursa","listed on Boursa Kuwait","ns"],
  ["lst_rasiyat","boursa","listed on Boursa Kuwait","ns"],
  ["lst_alimtiaz","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kins","boursa","listed on Boursa Kuwait","ns"],
  ["lst_gins","boursa","listed on Boursa Kuwait","ns"],
  ["lst_ains","boursa","listed on Boursa Kuwait","ns"],
  ["lst_winsre","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kuwaitre","boursa","listed on Boursa Kuwait","ns"],
  ["lst_fti","boursa","listed on Boursa Kuwait","ns"],
  ["lst_wethaq","boursa","listed on Boursa Kuwait","ns"],
  ["lst_nre","boursa","listed on Boursa Kuwait","ns"],
  ["lst_tam","boursa","listed on Boursa Kuwait","ns"],
  ["lst_areec","boursa","listed on Boursa Kuwait","ns"],
  ["lst_arabrec","boursa","listed on Boursa Kuwait","ns"],
  ["lst_alenma","boursa","listed on Boursa Kuwait","ns"],
  ["lst_injazzat","boursa","listed on Boursa Kuwait","ns"],
  ["lst_sanam","boursa","listed on Boursa Kuwait","ns"],
  ["lst_aayanre","boursa","listed on Boursa Kuwait","ns"],
  ["lst_aqar","boursa","listed on Boursa Kuwait","ns"],
  ["lst_mazaya","boursa","listed on Boursa Kuwait","ns"],
  ["lst_tijara","boursa","listed on Boursa Kuwait","ns"],
  ["lst_argan","boursa","listed on Boursa Kuwait","ns"],
  ["lst_munshaat","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kbt","boursa","listed on Boursa Kuwait","ns"],
  ["lst_manazel","boursa","listed on Boursa Kuwait","ns"],
  ["lst_mena","boursa","listed on Boursa Kuwait","ns"],
  ["lst_marakez","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kcem","boursa","listed on Boursa Kuwait","ns"],
  ["lst_pcem","boursa","listed on Boursa Kuwait","ns"],
  ["lst_shuaiba","boursa","listed on Boursa Kuwait","ns"],
  ["lst_mrc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kfouc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_acico","boursa","listed on Boursa Kuwait","ns"],
  ["lst_alkout","boursa","listed on Boursa Kuwait","ns"],
  ["lst_equipment","boursa","listed on Boursa Kuwait","ns"],
  ["lst_ncci","boursa","listed on Boursa Kuwait","ns"],
  ["lst_warbacap","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kcin","boursa","listed on Boursa Kuwait","ns"],
  ["lst_khot","boursa","listed on Boursa Kuwait","ns"],
  ["lst_senergy","boursa","listed on Boursa Kuwait","ns"],
  ["lst_ipg","boursa","listed on Boursa Kuwait","ns"],
  ["lst_cleaning","boursa","listed on Boursa Kuwait","ns"],
  ["lst_asc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_napesco","boursa","listed on Boursa Kuwait","ns"],
  ["lst_kcpc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_phc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_energyh","boursa","listed on Boursa Kuwait","ns"],
  ["lst_gfc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_tahssilat","boursa","listed on Boursa Kuwait","ns"],
  ["lst_abar","boursa","listed on Boursa Kuwait","ns"],
  ["lst_papco","boursa","listed on Boursa Kuwait","ns"],
  ["lst_osos","boursa","listed on Boursa Kuwait","ns"],
  ["lst_upac","boursa","listed on Boursa Kuwait","ns"],
  ["lst_mashaer","boursa","listed on Boursa Kuwait","ns"],
  ["lst_digitus","boursa","listed on Boursa Kuwait","ns"],
  ["lst_mubarrad","boursa","listed on Boursa Kuwait","ns"],
  ["lst_muntazahat","boursa","listed on Boursa Kuwait","ns"],
  ["lst_atc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_soor","boursa","listed on Boursa Kuwait","ns"],
  ["lst_futurekid","boursa","listed on Boursa Kuwait","ns"],
  ["lst_cattl","boursa","listed on Boursa Kuwait","ns"],
  ["lst_qic","boursa","listed on Boursa Kuwait","ns"],
  ["lst_valmore","boursa","listed on Boursa Kuwait","ns"],
  ["lst_valmore","kharafi","family-linked (Al-Kharafi family holding vehicle)","ns"],
  ["lst_bkikwt","boursa","listed on Boursa Kuwait","ns"],
  ["lst_inovest","boursa","listed on Boursa Kuwait","ns"],
  ["lst_almanar","boursa","listed on Boursa Kuwait","ns"],
  ["lst_jtc","boursa","listed on Boursa Kuwait","ns"],
  ["lst_spec","boursa","listed on Boursa Kuwait","ns"],
  ["lst_masaken","boursa","listed on Boursa Kuwait","ns"],
  ["lst_dalqanre","boursa","listed on Boursa Kuwait","ns"],
  ["lst_midan","boursa","listed on Boursa Kuwait","ns"],
  ["lst_thuraya","boursa","listed on Boursa Kuwait","ns"],
  ["lst_amar","boursa","listed on Boursa Kuwait","ns"],
  ["pic","kpc","KPC subsidiary","v"],
  ["kotc","kpc","transportation arm of KPC","v"],
  ["kgoc","kpc","wholly owned subsidiary","v"],
  ["q8","kpc","international refining/marketing arm","v"],
  ["kdipa","mof_kw","board chaired by Minister of Finance","v"],
  ["q8_aviation","q8","subsidiary","v"],
  ["q8oils","q8","subsidiary","v"],
  ["wafra","pifss","wholly owned subsidiary of PIFSS","v"],
  ["equate","pic","joint venture (PIC founding shareholder)","v"],
  ["kafco","knpc","wholly owned subsidiary","ns"],
  ["moi_kuwait","cabinet_kw","government ministry","ns"],
  ["moh_kuwait","cabinet_kw","government ministry","ns"],
  ["mew_kuwait","cabinet_kw","government ministry","ns"],
  ["mod_kuwait","cabinet_kw","government ministry","ns"],
  ["kuna","moinfo_kw","operates as a branch of the Ministry of Information","ns"],
  ["xcite_electronics","alghanim","subsidiary of","ns"],
  ["kipic","kpc","subsidiary","v"],
  ["kic","kia","majority shareholder (62%)","v"],
  ["amiri_hospital","moh_kuwait","under","v"],
  ["ntec","kia","wholly owned subsidiary","ns"],
  ["enertech","kia","indirect subsidiary (via NTEC)","ns"],
  ["khafji_jo","kgoc","50/50 JV with Saudi Aramco's Aramco Gulf Operations Co. operating the offshore Khafji field in the Divided (Neutral) Zone","ns"],
  ["wafra_jo","kgoc","50/50 JV with Saudi Arabian Chevron operating the onshore Wafra field in the Divided (Neutral) Zone","ns"],
  ["ekuity","kia","wholly owned subsidiary - KIA's dedicated investment arm for Egypt, established 2011 with EGP 1bn capital; holds ~50% of Arab African International Bank and a 30% stake in AluNile","ns"],
  ["kharafi_national","kharafi","subsidiary","ns"],
  ["amer_univ_mid","lst_humansoft","operating unit","v"],
  ["royale_hayat_hosp","al_mulla","subsidiary","v"],
  ["st_martins_prop","kia","wholly-owned subsidiary of","ns"],
  ["osn","kipco","subsidiary","v"],
  ["kirby_building_sys","alghanim","wholly-owned subsidiary (pre-engineered buildings manufacturer since 1976)","v"],
  ["al_sabah_hospital","moh_kuwait","government hospital operated by the Ministry of Health","ns"],
  ["mubarak_al_kabeer","moh_kuwait","government teaching hospital operated by the Ministry of Health","ns"],
  ["kuwait_customs","mof_kw","customs administration operates under the Ministry of Finance","ns"],
  ["scpd_kuwait","cabinet_kw","secretariat of the cabinet-chaired Supreme Council for Planning and Development","ns"],
  ["farwaniya_hosp","moh_kuwait","government hospital operating under Kuwait's Ministry of Health","ns"],
  ["adan_hospital","moh_kuwait","government hospital operating under Kuwait's Ministry of Health","ns"],
  ["kfas","kwgov","chaired by the Amir of Kuwait; established by Amiri Decree (1976)","ns"],
  ["kuwait_cancer_ctr","moh_kuwait","governmental centre affiliated to MOH","ns"],
  ["dasman_diabetes_inst","kfas","founded by / center of KFAS","ns"],
  ["boubyan_takaful","lst_boubyan","subsidiary of","v"],
  ["ossc","kpc","subsidiary of","ns"],
  ["odc","kpc","subsidiary of","ns"],
  ["dhaman","moh_kuwait","public-private partnership with","v"],
  ["paaet","min_of_education","supervised by","v"],
  ["cait","cabinet_kw","chaired by Minister of Cabinet Affairs","ns"],
  ["capt","cabinet_kw","operates under jurisdiction of","ns"],
  ["sab_kuwait","national_assembly","reports annual accounts review to","v"],
  ["pama","ministry_of_justice","board chaired by Minister of Justice","ns"],
  ["kng","kwgov","independent command under the Amir as Supreme Commander","ns"],
  ["jordan_kuwait_bk","kipco","subsidiary","v"],
  ["n_africa","kipco","subsidiary","v"],
  ["kfsd","moi_kuwait","operates under","v"],
  ["al_mulla_exchange","al_mulla","subsidiary","v"],
  ["al_mulla_behbehani","al_mulla","joint venture subsidiary (with Behbehani family)","v"],
  ["kfh_capital","kfh","subsidiary","v"],
  ["wafra_inc","wafra","subsidiary","ns"],
  ["nbk_capital","nbk","subsidiary","ns"],
  ["kio","kia","subsidiary (London-based overseas investment office)","v"],
  ["shamalazzour","kia","portfolio company (5% anchor shareholder alongside PIFSS at IPO)","ns"],
  ["lst_kamco","lst_burg","subsidiary","v"],
  ["behbehani_motors","behbehani","automotive arm of the Morad Yousuf Behbehani Group; formed a 2006 joint venture with Al Mulla Group creating Al Mulla & Behbehani Motor Company","ns"],
  ["kuwait_cpa","moci_kw","supervised by","ns"],
  ["ikarus_petroleum","lst_nind","72% owned subsidiary","ns"],
  ["scientific_center","kfas","subsidiary","ns"],
  ["lst_jtc","kipco","portfolio company","v"],
];

const FAMILY = [
  ["meshal","sabah_khaled","kin (Al Sabah)"],
  ["meshal","pm_kw","kin (Al Sabah)"],
];

const AKA = {
  dgca_kuwait:["Directorate General of Civil Aviation","DGCA"],
  moinfo_kw:["Information Ministry"],
  zain:["Mobile Telecommunications Company","MTC"],
  meshal:["Meshal Al-Ahmad","Emir Meshal"],
  kia:["Kuwait Investment Authority"],
  kpc:["Kuwait Petroleum"],
  nbk:["National Bank of Kuwait"],
  kfh:["Kuwait Finance House"],
  bader_kharafi:["Bader Al-Kharafi"],
  alshaya:["Alshaya"],
  dana_alsabah_kipco:["Dana Al Sabah"],
  kipco:["Kuwait Projects Company (Holding)","Kuwait Projects Holding","KPROJ"],
  alkhateeb_knpc:["Wadha Al-Khateeb"],
  q8:["KPI"],
  kfaed:["Kuwait Fund"],
  alghanim_sons_grp:["ASG"],
  wafra:["WIIC"],
  ooredoo_kuwait:["Wataniya Telecom"],
  moi_kuwait:["MOI"],
  moh_kuwait:["MOH"],
  mew_kuwait:["MEW","Ministry of Electricity and Water"],
  mod_kuwait:["MOD"],
  epa_kuwait:["EPA"],
  paafr:["PAAF"],
  part_kuwait:["PART"],
  csc_kuwait:["CSC"],
  xcite_electronics:["X-cite","Xcite"],
  kgl:["KGL"],
  maqasa_kcc:["Maqasa"],
  ali_alghanim_sons:["Ali Alghanim Group"],
  al_yaqout:["Al-Yaqout Holding Company"],
  amiri_hospital:["Al Amiri Hospital"],
  enertech:["EnerTech"],
  khafji_jo:["KJO"],
  wafra_jo:["WJO"],
  kuwait_university:["KU"],
  al_qabas:["Dar Al Qabas Press Printing & Publishing"],
  new_mowasat:["Mowasat Hospital"],
  al_anba:["Alanba"],
  box_hill_kuwait:["BHCK"],
  australian_univ_kw:["Australian College of Kuwait","ACK","AU","Kuwait"],
  kuwait_tech_college:["Ktech"],
  al_rai_media:["Alrai","Al Rai TV"],
  national_assembly:["Majlis Al-Ummah"],
  mk:["Al-Mudhaf & Al-Kulaib Group","AlMudhaf AlKulaib Group"],
  jaber_hospital:["Jaber Al-Ahmad Hospital"],
  insead:["European Institute of Business Administration"],
  dgca_kuwait:["DGCA"],
  ekuity:["Ekuity Capital"],
  lst_humansoft:["ILSC","Humansoft Holding Company","Humansoft"],
  qurain_petrochem:["QPIC"],
  al_yousifi_sons:["Al-Yousifi Group"],
  amer_univ_mid:["AUM"],
  st_martins_prop:["St. Martins Property Group"],
  arkan_al_kuwait:["ARKAN"],
  osn:["OSN+","OSNtv"],
  dar_al_seyassah:["Al-Seyassah","Arab Times"],
  kuwait_customs:["Customs Authority","Customs Administration"],
  paci:["Civil Information Authority"],
  awqaf_kuwait:["KAPF","Awqaf Public Foundation"],
  scpd_kuwait:["GSSCPD","Supreme Council for Planning and Development","SCPD"],
  arab_open_univ:["AOU"],
  al_jarida:["Dar Al Jarida","Dar Al Jarida Press Printing and Publishing"],
  kuwait_cancer_ctr:["KCCC"],
  dasman_diabetes_inst:["DDI"],
  boubyan_takaful:["Boubyan Takaful Insurance Co. KSC"],
  min_social_affairs:["MOSAL","Ministry of Social Affairs and Labour"],
  min_awqaf_affairs:["MOIAI"],
  public_auth_sport:["PAS","Public Authority for Youth and Sport","Public Authority for Youth"],
  dhaman:["DHAMAN"],
  sab_kuwait:["SAB"],
  kuwait_credit_bank:["KCB","Credit and Savings Bank"],
  iru_kuwait:["IRU"],
  spc_kuwait:["SPC"],
  jordan_kuwait_bk:["JKB"],
  n_africa:["NAHC"],
  kfsd:["Kuwait Fire Force","KFF"],
  gulf_cryo:["Kuwait Oxygen & Acetylene Company","KOAC"],
  kfh_capital:["KFH-Capital"],
  gulf_invest:["GIC"],
  wafra_inc:["Wafra Investment Advisory Group"],
  jahra_hospital:["Al-Jahra Hospital","New Jahra Hospital Medical City"],
  nbk_capital:["NBK Capital Investment Co"],
  kio:["Kuwait Investment Office - London"],
  tap_payments:["Tap Company"],
  afesd:["Arab Fund"],
  kuwait_cpa:["CPA"],
  ikarus_petroleum:["Ikarus"],
  scientific_center:["TSCK"],
  fouad_alghanim_sons:["FAS Group"],
  al_wazzan:["Al Wazzan Group"],
  kuwait_soc_engineers:["KSE"],
  kuwait_banking_assn:["KBA"],
  kuwait_insurance_fed:["KIF"],
};
