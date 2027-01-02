/* ================================================================
   DUBAI POWER NETWORK — DATASET (V1 backbone)
   Tiers: 0 ruling core · 1 state & capital · 2 operators · 3 private/intl.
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
  {id:"dxbgov",    n:"Government of Dubai (Ruler's Court)", s:"gov", t:0, p:100, short:"Ruler's Court"},
  {id:"execco",    n:"Dubai Executive Council",       s:"gov", t:0, p:94, short:"Exec Council"},
  {id:"icd",       n:"Investment Corporation of Dubai", s:"sovereign", t:1, p:95, short:"ICD"},
  {id:"dubaiholding", n:"Dubai Holding",              s:"sovereign", t:1, p:90, short:"Dubai Holding"},
  {id:"difc",      n:"Dubai International Financial Centre", s:"finance", t:1, p:86, short:"DIFC"},
  {id:"vara",      n:"VARA (Virtual Assets Regulator)", s:"finance", t:2, p:70, short:"VARA"},
  {id:"det",       n:"Dept of Economy & Tourism",     s:"gov", t:1, p:82, short:"DET"},
  {id:"dof_dxb",   n:"Dubai Dept of Finance",         s:"gov", t:1, p:78, short:"DoF"},
  {id:"rta",       n:"Roads & Transport Authority",   s:"gov", t:1, p:76, short:"RTA"},
  {id:"dewa",      n:"Dubai Electricity & Water Authority", s:"utilities", t:1, p:82, short:"DEWA"},
  {id:"emirates",  n:"Emirates Group",                s:"industry", t:1, p:92, short:"Emirates"},
  {id:"flydubai",  n:"flydubai",                      s:"industry", t:2, p:72, short:"flydubai"},
  {id:"dxbairports", n:"Dubai Airports",              s:"industry", t:1, p:80, short:"Dubai Airports"},
  {id:"dpworld",   n:"DP World",                      s:"industry", t:1, p:90, short:"DP World"},
  {id:"enbd",      n:"Emirates NBD",                  s:"finance", t:1, p:84, short:"Emirates NBD"},
  {id:"dib",       n:"Dubai Islamic Bank",            s:"finance", t:2, p:76, short:"DIB"},
  {id:"mashreq",   n:"Mashreq Bank",                  s:"finance", t:2, p:74, short:"Mashreq"},
  {id:"dfm",       n:"Dubai Financial Market",        s:"finance", t:2, p:68, short:"DFM"},
  {id:"emaar",     n:"Emaar Properties",              s:"realestate", t:1, p:84, short:"Emaar"},
  {id:"nakheel",   n:"Nakheel (Dubai Holding)",       s:"realestate", t:2, p:72, short:"Nakheel"},
  {id:"damac",     n:"DAMAC Properties",              s:"realestate", t:2, p:74, short:"DAMAC"},
  {id:"tecom",     n:"TECOM Group",                   s:"realestate", t:2, p:68, short:"TECOM"},
  {id:"expocity",  n:"Expo City Dubai",               s:"realestate", t:2, p:70, short:"Expo City"},
  {id:"du",        n:"du (EITC)",                     s:"comm", t:2, p:72, short:"du"},
  {id:"dmcc",      n:"DMCC",                          s:"gov", t:2, p:70, short:"DMCC"},
  {id:"dubaichambers", n:"Dubai Chambers",            s:"gov", t:1, p:72, short:"Dubai Chambers"},
  {id:"noon",      n:"noon.com",                      s:"tech", t:2, p:66, short:"noon"},
  {id:"enoc",      n:"ENOC (Emirates National Oil Company)", s:"energy", t:1, p:74, short:"ENOC"},
  {id:"ega",       n:"Emirates Global Aluminium",     s:"materials", t:2, p:74, short:"EGA"},
  {id:"jumeirah",  n:"Jumeirah Group",                s:"consumer_disc", t:2, p:70, short:"Jumeirah"},
  {id:"spinneys",  n:"Spinneys",                      s:"consumer_stap", t:2, p:60, short:"Spinneys"},
  {id:"aster",     n:"Aster DM Healthcare",           s:"health", t:2, p:66, short:"Aster DM"},
  {id:"maf",       n:"Majid Al Futtaim Group",        s:"conglomerate", t:3, p:80, short:"Majid Al Futtaim"},
  {id:"alfuttaim", n:"Al-Futtaim Group",              s:"conglomerate", t:3, p:76, short:"Al-Futtaim"},
  {id:"alhabtoor", n:"Al Habtoor Group",              s:"conglomerate", t:3, p:72, short:"Al Habtoor"},
  {id:"alghurair", n:"Al Ghurair Group",              s:"conglomerate", t:3, p:70, short:"Al Ghurair"},
  {id:"alrostamani", n:"AW Rostamani Group",          s:"conglomerate", t:3, p:62, short:"AW Rostamani"},
  {id:"jumaalmajid", n:"Juma Al Majid Group",         s:"conglomerate", t:3, p:60, short:"Juma Al Majid"},
  {id:"lst_salik", n:"Salik Company P.J.S.C.", s:"industry", t:2, p:64, short:"Salik"},
  {id:"lst_talabat", n:"Talabat Holding plc", s:"consumer_disc", t:2, p:70, short:"talabat"},
  {id:"lst_airarabia", n:"Air Arabia PJSC", s:"industry", t:2, p:68, short:"Air Arabia"},
  {id:"lst_parkin", n:"Parkin Company P.J.S.C.", s:"industry", t:2, p:60, short:"Parkin"},
  {id:"lst_etihadenergy", n:"Etihad Energy Holding PJSC", s:"industry", t:2, p:58, short:"ETIHADENERGY"},
  {id:"lst_gfh", n:"GFH Bank B.S.C.", s:"finance", t:2, p:60, short:"GFH Bank B.S.C."},
  {id:"lst_alansari", n:"Al Ansari Financial Services PJSC", s:"finance", t:2, p:60, short:"Al Ansari Exchange"},
  {id:"lst_nind", n:"National Industries Group Holding K.P.S.C.", s:"conglomerate", t:2, p:60, short:"NIG"},
  {id:"lst_tabreed", n:"National Central Cooling Company PJSC (Tabreed)", s:"utilities", t:2, p:64, short:"Tabreed"},
  {id:"lst_alec", n:"ALEC Holdings PJSC", s:"industry", t:2, p:60, short:"ALEC Holdings"},
  {id:"lst_salambah", n:"Al Salam Bank B.S.C.", s:"finance", t:2, p:62, short:"Al Salam Bank"},
  {id:"lst_mkhzn", n:"Makhazen", s:"industry", t:2, p:50, short:"Makhazen"},
  {id:"lst_unioncoop", n:"Union Coop", s:"consumer_stap", t:2, p:60, short:"Union Coop"},
  {id:"lst_amanat", n:"Amanat Holdings PJSC", s:"health", t:2, p:58, short:"Amanat"},
  {id:"dubaiinv", n:"Dubai Investments PJSC", s:"conglomerate", t:2, p:62, short:"Dubai Investments"},
  {id:"lst_deyaar", n:"Deyaar Development PJSC", s:"realestate", t:2, p:58, short:"DEYAAR"},
  {id:"lst_taaleem", n:"Taaleem Holdings PJSC", s:"consumer_disc", t:2, p:58, short:"Taaleem"},
  {id:"lst_sukoon", n:"Sukoon Insurance PJSC", s:"finance", t:2, p:62, short:"Sukoon"},
  {id:"lst_armx", n:"Aramex PJSC", s:"industry", t:1, p:66, short:"Aramex"},
  {id:"lst_upp", n:"Union Properties PJSC", s:"realestate", t:2, p:58, short:"Union Properties"},
  {id:"lst_ifa", n:"International Financial Advisors Holding K.P.S.C.", s:"finance", t:2, p:50, short:"IFA"},
  {id:"lst_ncc", n:"National Cement Company", s:"materials", t:2, p:58, short:"NCC"},
  {id:"lst_amlak", n:"Amlak Finance PJSC", s:"finance", t:2, p:58, short:"Amlak Finance"},
  {id:"lst_salama", n:"Islamic Arab Insurance Co. (Salama) PJSC", s:"finance", t:2, p:50, short:"SALAMA"},
  {id:"lst_ngi", n:"National General Insurance Co. P.J.S.C.", s:"finance", t:2, p:56, short:"NGI"},
  {id:"lst_shuaa", n:"SHUAA Capital PSC", s:"finance", t:2, p:62, short:"SHUAA Capital PSC"},
  {id:"lst_alramz", n:"Al Ramz Corporation Investment and Development P.J.S.C.", s:"finance", t:2, p:60, short:"ALRAMZ"},
  {id:"lst_dsi", n:"Drake and Scull International P.J.S.C.", s:"industry", t:2, p:50, short:"DSI"},
  {id:"lst_nih", n:"National International Holding Company K.S.C.P.", s:"finance", t:2, p:53, short:"NIH Holding"},
  {id:"lst_mazaya", n:"Al-Mazaya Holding Company K.S.C.", s:"realestate", t:2, p:50, short:"MAZAYA"},
  {id:"lst_bhmcapital", n:"BHM Capital Financial Services PSC", s:"finance", t:2, p:50, short:"BHMCAPITAL"},
  {id:"lst_ufc", n:"United Foods Company PSC", s:"consumer_stap", t:2, p:50, short:"UFC"},
  {id:"lst_sukoontakafl", n:"Sukoon Takaful PJSC", s:"finance", t:2, p:50, short:"Sukoon Takaful PJSC"},
  {id:"lst_ithmr", n:"Ithmaar Holding B.S.C.", s:"finance", t:2, p:58, short:"Ithmaar Holding"},
  {id:"lst_unikai", n:"Unikai Foods P.J.S.C.", s:"consumer_stap", t:2, p:50, short:"UNIKAI"},
  {id:"lst_naho", n:"Naeem Holding Company For Investments", s:"finance", t:2, p:50, short:"NAHO"},
  {id:"lst_alfirdous", n:"Al Firdous Holdings P.J.S.C.", s:"consumer_disc", t:2, p:50, short:"ALFIRDOUS"},
  {id:"lst_watania", n:"Watania International Holding PJSC", s:"finance", t:2, p:54, short:"Watania Hldg"},
  {id:"lst_ekttitab", n:"Ekttitab Holding Company K.S.C.", s:"finance", t:2, p:50, short:"EKTTITAB"},
  {id:"lst_alsalamsudan", n:"Al Salam Bank - Sudan", s:"finance", t:2, p:50, short:"ALSALAMSUDAN"},
  {id:"dxbmun",    n:"Dubai Municipality",             s:"gov", t:1, p:78, short:"Dubai Municipality"},
  {id:"dxbpolice", n:"Dubai Police",                   s:"gov", t:1, p:78, short:"Dubai Police"},
  {id:"digitaldubai", n:"Digital Dubai Authority",     s:"gov", t:1, p:70, short:"Digital Dubai"},
  {id:"dha",       n:"Dubai Health Authority",         s:"health", t:1, p:74, short:"DHA"},
  {id:"khda",      n:"Knowledge & Human Development Authority", s:"education", t:1, p:68, short:"KHDA"},
  {id:"dld",       n:"Dubai Land Department",          s:"gov", t:1, p:76, short:"DLD"},
  {id:"gdmo",      n:"Government of Dubai Media Office", s:"comm", t:1, p:72, short:"Media Office"},
  {id:"dfsa",      n:"Dubai Financial Services Authority", s:"finance", t:2, p:70, short:"DFSA"},
  {id:"cbd", n:"Commercial Bank of Dubai PSC", s:"finance", t:2, p:58, short:"CBD"},
  {id:"national_bonds", n:"National Bonds Corporation", s:"finance", t:3, p:54, short:"National Bonds"},
  {id:"borse_dubai", n:"Borse Dubai Limited", s:"finance", t:2, p:60, short:"Borse Dubai"},
  {id:"nasdaq_dubai", n:"Nasdaq Dubai", s:"finance", t:3, p:55, short:"Nasdaq Dubai"},
  {id:"dnata", n:"Dnata", s:"industry", t:2, p:62, short:"Dnata"},
  {id:"dae", n:"Dubai Aerospace Enterprise", s:"industry", t:2, p:58, short:"DAE"},
  {id:"ducab", n:"Dubai Cable Company", s:"materials", t:3, p:54, short:"Ducab"},
  {id:"dubai_duty_free", n:"Dubai Duty Free", s:"consumer_disc", t:2, p:58, short:"Dubai Duty Free"},
  {id:"dwtc", n:"Dubai World Trade Centre", s:"consumer_disc", t:3, p:55, short:"DWTC"},
  {id:"ithra_dubai", n:"Ithra Dubai", s:"realestate", t:3, p:52, short:"Ithra Dubai"},
  {id:"kerzner_intl", n:"Kerzner International", s:"consumer_disc", t:2, p:58, short:"Kerzner Intl"},
  {id:"dubai_properties", n:"Dubai Properties Group", s:"realestate", t:2, p:58, short:"Dubai Properties"},
  {id:"meraas", n:"Meraas Holding", s:"realestate", t:2, p:58, short:"Meraas"},
  {id:"dubai_asset_mgmt", n:"Dubai Holding Asset Management", s:"realestate", t:3, p:54, short:"Dubai Asset Mgmt"},
  {id:"dh_entertainment", n:"Dubai Holding Entertainment", s:"consumer_disc", t:3, p:54, short:"DH Entertainment"},
  {id:"meydan", n:"Meydan Group", s:"consumer_disc", t:2, p:56, short:"Meydan Group"},
  {id:"dubai_customs", n:"Dubai Customs", s:"gov", t:2, p:58, short:"Dubai Customs"},
  {id:"dubai_courts", n:"Dubai Courts", s:"gov", t:3, p:54, short:"Dubai Courts"},
  {id:"cda_dubai", n:"Community Development Authority", s:"gov", t:3, p:52, short:"CDA Dubai"},
  {id:"dubai_culture", n:"Dubai Culture and Arts Authority", s:"gov", t:3, p:52, short:"Dubai Culture"},
  {id:"dubai_sports_council", n:"Dubai Sports Council", s:"gov", t:3, p:50, short:"Dubai Sports Council"},
  {id:"dubai_statistics", n:"Dubai Statistics Center", s:"gov", t:3, p:50, short:"Dubai Statistics"},
  {id:"desc", n:"Dubai Electronic Security Center", s:"gov", t:3, p:52, short:"DESC"},
  {id:"dubai_future_fdn", n:"Dubai Future Foundation", s:"gov", t:2, p:58, short:"Dubai Future Fdn"},
  {id:"dubai_south", n:"Dubai South", s:"gov", t:2, p:62, short:"Dubai South"},
  {id:"dsoa", n:"Dubai Silicon Oasis Authority", s:"gov", t:3, p:54, short:"DSOA"},
  {id:"dafza", n:"Dubai Airport Free Zone Authority", s:"gov", t:3, p:56, short:"DAFZA"},
  {id:"jafza", n:"Jebel Ali Free Zone Authority", s:"gov", t:2, p:60, short:"JAFZA"},
  {id:"dcaa", n:"Dubai Civil Aviation Authority", s:"gov", t:2, p:58, short:"DCAA"},
  {id:"mbr_housing", n:"Mohammed Bin Rashid Housing Establishment", s:"gov", t:3, p:54, short:"MBR Housing"},
  {id:"dubai_world", n:"Dubai World", s:"sovereign", t:1, p:65, short:"Dubai World"},
  {id:"diez", n:"Dubai Integrated Economic Zones Authority", s:"gov", t:2, p:58, short:"DIEZ"},
  {id:"gdrfa_dubai", n:"General Directorate of Residency and Foreigners Affairs Dubai", s:"gov", t:3, p:52, short:"GDRFA Dubai"},
  {id:"binghatti", n:"Binghatti Holding", s:"realestate", t:3, p:67, short:"Binghatti"},
  {id:"s_s_lootah", n:"S.S. Lootah Group", s:"conglomerate", t:3, p:66, short:"S.S. Lootah Group"},
  {id:"al_khayyat_investments", n:"Al Khayyat Investments", s:"conglomerate", t:3, p:64, short:"Al Khayyat Inv. (AKI)"},
  {id:"almulla", n:"Mohamed & Obaid Almulla Group", s:"conglomerate", t:3, p:64, short:"Almulla Group"},
  {id:"easa_saleh_al", n:"Easa Saleh Al Gurg Group", s:"conglomerate", t:3, p:62, short:"Easa Saleh Al Gurg"},
  {id:"gmg", n:"GMG (Gulf Marketing Group)", s:"consumer_disc", t:3, p:61, short:"GMG"},
  {id:"tiger", n:"Tiger Group", s:"realestate", t:3, p:61, short:"Tiger Group"},
  {id:"mag", n:"MAG Group Holding", s:"realestate", t:3, p:60, short:"MAG Group Holding"},
  {id:"chalhoub", n:"Chalhoub Group", s:"consumer_disc", t:3, p:57, short:"Chalhoub Group"},
  {id:"al_shirawi", n:"Al Shirawi Group", s:"industry", t:3, p:56, short:"Al Shirawi Group"},
  {id:"al_nabooda", n:"Khalifa Juma Al Nabooda Group", s:"conglomerate", t:3, p:56, short:"Al Nabooda Group"},
  {id:"gargash", n:"Gargash Group", s:"consumer_disc", t:3, p:56, short:"Gargash Group"},
  {id:"seddiqi", n:"Seddiqi Holding", s:"consumer_disc", t:3, p:55, short:"Seddiqi Holding"},
  {id:"al_naboodah", n:"Saeed & Mohammed Al Naboodah Holding", s:"conglomerate", t:3, p:54, short:"Al Naboodah Group"},
  {id:"mobh", n:"Mohammad Omar Bin Haider Holding Group", s:"conglomerate", t:3, p:54, short:"MOBH Holding"},
  {id:"galadari_brothers", n:"Galadari Brothers Group", s:"conglomerate", t:3, p:57, short:"Galadari Brothers"},
  {id:"careem", n:"Careem", s:"tech", t:2, p:55, short:"Careem"},
  {id:"cfi_financial", n:"CFI Financial Group", s:"finance", t:2, p:55, short:"CFI Financial Group"},
  {id:"jetex", n:"Jetex", s:"industry", t:2, p:55, short:"Jetex"},
  {id:"imtiaz_developments", n:"Imtiaz Developments", s:"realestate", t:2, p:55, short:"Imtiaz Developments"},
  {id:"anax", n:"ANAX Holding", s:"conglomerate", t:2, p:55, short:"ANAX Holding"},
  {id:"emirates_islamic", n:"Emirates Islamic Bank", s:"finance", t:2, p:58, short:"Emirates Islamic"},
  {id:"dhcc", n:"Dubai Healthcare City Authority", s:"health", t:2, p:58, short:"DHCC"},
  {id:"fakhruddin_prop", n:"Fakhruddin Properties", s:"realestate", t:3, p:52, short:"Fakhruddin Prop."},
  {id:"dubai_maritime_auth", n:"Dubai Maritime Authority", s:"gov", t:2, p:58, short:"Dubai Maritime Auth."},
  {id:"unifeeder", n:"Unifeeder", s:"industry", t:2, p:58, short:"Unifeeder"},
  {id:"p_o_ferries", n:"P&O Ferries", s:"industry", t:2, p:58, short:"P&O Ferries"},
  {id:"emaar_development", n:"Emaar Development PJSC", s:"realestate", t:2, p:62, short:"Emaar Development"},
  {id:"empower", n:"Emirates Central Cooling Systems Corporation PJSC", s:"utilities", t:3, p:58, short:"Empower"},
  {id:"driven_properties", n:"Driven Properties", s:"realestate", t:3, p:54, short:"Driven Properties"},
  {id:"al_futtaim_motors", n:"Al-Futtaim Motors", s:"consumer_disc", t:2, p:62, short:"Al-Futtaim Motors"},
  {id:"ikea_al_futtaim", n:"IKEA Al-Futtaim Trading Company LLC", s:"consumer_disc", t:2, p:58, short:"IKEA Al-Futtaim"},
  {id:"orient_insurance", n:"Orient Insurance PJSC", s:"finance", t:2, p:60, short:"Orient Insurance"},
  {id:"apparel", n:"Apparel Group", s:"consumer_disc", t:2, p:58, short:"Apparel Group"},
  {id:"univ_of_dubai", n:"University of Dubai", s:"education", t:3, p:54, short:"Univ of Dubai"},
  {id:"heriot_watt_dubai", n:"Heriot-Watt University Dubai", s:"education", t:3, p:52, short:"Heriot-Watt Dubai"},
  {id:"mbru", n:"Mohammed Bin Rashid University of Medicine and Health Sciences", s:"education", t:2, p:58, short:"MBRU"},
  {id:"mediclinic_me", n:"Mediclinic Middle East", s:"health", t:2, p:58, short:"Mediclinic ME"},
  {id:"dubai_media_inc", n:"Dubai Media Incorporated", s:"comm", t:1, p:68, short:"Dubai Media Inc"},
  {id:"economic_zones_world", n:"Economic Zones World", s:"industry", t:2, p:60, short:"Economic Zones World"},
  {id:"drydocks_world", n:"Drydocks World", s:"industry", t:2, p:58, short:"Drydocks World"},
  {id:"dutco", n:"Dutco Group", s:"conglomerate", t:3, p:56, short:"Dutco Group"},
  {id:"landmark", n:"Landmark Group", s:"consumer_disc", t:2, p:60, short:"Landmark Group"},
  {id:"al_tayer", n:"Al Tayer Group", s:"consumer_disc", t:3, p:62, short:"Al Tayer Group"},
  {id:"al_moosa_arenco", n:"A.A. Al Moosa Enterprises (Arenco Group)", s:"conglomerate", t:3, p:56, short:"Al Moosa/Arenco"},
  {id:"zulekha_healthcare", n:"Zulekha Healthcare Group", s:"health", t:3, p:54, short:"Zulekha Healthcare"},
  {id:"alfred", n:"Alfred Holdings", s:"consumer_disc", t:3, p:52, short:"Alfred Holdings"},
  {id:"noor_energy_1", n:"Noor Energy 1", s:"utilities", t:2, p:58, short:"Noor Energy 1"},
  {id:"transguard", n:"Transguard Group", s:"industry", t:2, p:58, short:"Transguard"},
  {id:"emirates_catering", n:"Emirates Flight Catering", s:"industry", t:2, p:56, short:"Emirates Catering"},
  {id:"dubai_petroleum", n:"Dubai Petroleum Establishment", s:"energy", t:2, p:58, short:"Dubai Petroleum"},
  {id:"key_mavens", n:"Key Mavens Group", s:"realestate", t:3, p:54, short:"Key Mavens Group"},
  {id:"sharaf", n:"Sharaf Group", s:"conglomerate", t:3, p:58, short:"Sharaf Group"},
  {id:"al_ghandi", n:"Al Ghandi Group", s:"consumer_disc", t:3, p:54, short:"Al Ghandi Group"},
  {id:"aud", n:"American University in Dubai", s:"education", t:3, p:54, short:"AUD"},
  {id:"sobha_realty", n:"Sobha Realty", s:"realestate", t:3, p:58, short:"Sobha Realty"},
  {id:"minor_hotels_mea", n:"Minor Hotel Group MEA DMCC", s:"consumer_disc", t:3, p:54, short:"Minor Hotels MEA"},
  {id:"dhre", n:"Dubai Holding Real Estate", s:"realestate", t:2, p:62, short:"DHRE"},
  {id:"eta_ascon", n:"ETA Ascon Group", s:"industry", t:3, p:56, short:"ETA Ascon"},
  {id:"khansaheb", n:"Khansaheb Group", s:"industry", t:3, p:55, short:"Khansaheb"},
  {id:"network_intl", n:"Network International LLC", s:"finance", t:2, p:74, short:"Network Intl"},
  {id:"prypco", n:"PRYPCO", s:"tech", t:3, p:72, short:"PRYPCO"},
  {id:"american_hospital", n:"American Hospital Dubai", s:"health", t:2, p:60, short:"American Hospital"},
  {id:"middlesex_dubai", n:"Middlesex University Dubai", s:"education", t:3, p:54, short:"Middlesex Dubai"},
  {id:"murdoch_dubai", n:"Murdoch University Dubai", s:"education", t:3, p:52, short:"Murdoch Dubai"},
  {id:"uow_dubai", n:"University of Wollongong in Dubai", s:"education", t:3, p:54, short:"UOW Dubai"},
  {id:"prime_healthcare", n:"Prime Healthcare Group", s:"health", t:3, p:56, short:"Prime Healthcare"},
  {id:"mbrsg", n:"Mohammed Bin Rashid School of Government", s:"education", t:2, p:60, short:"MBRSG"},
  {id:"imdaad", n:"Imdaad", s:"industry", t:2, p:56, short:"Imdaad"},
  {id:"dubal", n:"Dubal Holding", s:"materials", t:2, p:58, short:"Dubal Holding"},
  {id:"kpc_trading", n:"KPC Trading", s:"energy", t:2, p:58, short:"KPC Trading"},
  {id:"insead", n:"INSEAD", s:"education", t:3, p:54, short:"INSEAD"},
  {id:"gems_education", n:"GEMS Education", s:"education", t:3, p:60, short:"GEMS Education"},
  {id:"dubai_residential", n:"Dubai Residential REIT", s:"realestate", t:2, p:55, short:"Dubai Residential"},
  {id:"merex_investment", n:"Merex Investment Company", s:"realestate", t:3, p:54, short:"Merex Investment"},
  {id:"albwardy_invest", n:"Albwardy Investment", s:"conglomerate", t:3, p:58, short:"Albwardy Invest."},
  {id:"alserkal", n:"Alserkal Group", s:"conglomerate", t:3, p:54, short:"Alserkal Group"},
  {id:"al_yousuf", n:"Al Yousuf Group", s:"conglomerate", t:3, p:57, short:"Al Yousuf Group"},
  {id:"binhendi", n:"BinHendi Enterprises", s:"consumer_disc", t:3, p:54, short:"BinHendi"},
  {id:"index", n:"INDEX Holding", s:"conglomerate", t:3, p:52, short:"INDEX Holding"},
  {id:"jumbo", n:"Jumbo Electronics Company", s:"consumer_disc", t:3, p:54, short:"Jumbo"},
  {id:"bayut", n:"Bayut", s:"tech", t:3, p:54, short:"Bayut"},
  {id:"bitoasis", n:"BitOasis", s:"finance", t:3, p:52, short:"BitOasis"},
  {id:"sarwa", n:"Sarwa", s:"finance", t:3, p:52, short:"Sarwa"},
  {id:"gulf_navigation", n:"Gulf Navigation Holding", s:"industry", t:3, p:54, short:"Gulf Navigation"},
  {id:"arabtec", n:"Arabtec Holding", s:"industry", t:2, p:58, short:"Arabtec"},
  {id:"depa_united", n:"Depa United Group", s:"industry", t:3, p:54, short:"Depa United"},
  {id:"al_habtoor_motors", n:"Al Habtoor Motors LLC", s:"consumer_disc", t:3, p:54, short:"Al Habtoor Motors"},
  {id:"diamondlease", n:"Diamondlease LLC", s:"consumer_disc", t:3, p:52, short:"Diamondlease"},
  {id:"habtoor_hospitality", n:"Habtoor Hospitality L.L.C.", s:"consumer_disc", t:3, p:54, short:"Habtoor Hospitality"},
  {id:"emirates_intl_sch", n:"Emirates International School", s:"education", t:3, p:52, short:"Emirates Intl Sch"},
  {id:"al_reyami", n:"Al Reyami Group", s:"industry", t:3, p:52, short:"Al Reyami Group"},
  {id:"danube", n:"Danube Group", s:"conglomerate", t:3, p:55, short:"Danube Group"},
  {id:"arab_media", n:"Arab Media Group", s:"comm", t:2, p:58, short:"Arab Media Group"},
  {id:"itp_media", n:"ITP Media Group", s:"comm", t:3, p:54, short:"ITP Media Group"},
  {id:"canadian_univ_dubai", n:"Canadian University Dubai", s:"education", t:3, p:52, short:"Canadian Univ Dubai"},
  {id:"al_sharqi_shipping", n:"Al Sharqi Shipping Co. LLC", s:"industry", t:3, p:54, short:"Al Sharqi Shipping"},
  {id:"aither", n:"Aither", s:"tech", t:2, p:60, short:"Aither"},
  {id:"dh_investments", n:"Dubai Holding Investments", s:"finance", t:2, p:62, short:"DH Investments"},
  {id:"mbrsc", n:"Mohammed Bin Rashid Space Centre", s:"tech", t:2, p:58, short:"MBRSC"},
  {id:"emirates_leisure", n:"Emirates Leisure Retail", s:"consumer_disc", t:3, p:52, short:"Emirates Leisure"},
  {id:"al_habtoor_real", n:"Al Habtoor Real Estate", s:"realestate", t:3, p:55, short:"Al Habtoor Real Est"},
  {id:"awr_properties", n:"AWR Properties", s:"realestate", t:3, p:56, short:"AWR Properties"},
  {id:"scientechnic", n:"Scientechnic", s:"industry", t:3, p:55, short:"Scientechnic"},
  {id:"faces", n:"Faces", s:"consumer_disc", t:3, p:54, short:"Faces"},
  {id:"level_shoes", n:"Level Shoes", s:"consumer_disc", t:3, p:56, short:"Level Shoes"},
  {id:"al_majid_motors", n:"Al Majid Motors", s:"consumer_disc", t:3, p:56, short:"Al Majid Motors"},
  {id:"al_majid_property", n:"Al Majid Property Co LLC", s:"realestate", t:3, p:54, short:"Al Majid Property"},
  {id:"motivate_media", n:"Motivate Media Group", s:"comm", t:3, p:55, short:"Motivate Media"},
  {id:"khaleej_times", n:"Khaleej Times", s:"comm", t:2, p:60, short:"Khaleej Times"},
  {id:"aue", n:"American University in the Emirates", s:"education", t:3, p:54, short:"AUE"},
  {id:"denizbank", n:"DenizBank A.Ş.", s:"finance", t:2, p:62, short:"DenizBank"},
  {id:"tanfeeth", n:"Emirates NBD Global Services (formerly Tanfeeth)", s:"industry", t:3, p:54, short:"ENBD Global Svcs"},
  {id:"ellington_props", n:"Ellington Properties", s:"realestate", t:3, p:54, short:"Ellington Props"},
  {id:"dubai_taxi", n:"Dubai Taxi Company P.J.S.C.", s:"industry", t:2, p:60, short:"Dubai Taxi"},
  {id:"dubai_refreshment", n:"Dubai Refreshment P.J.S.C.", s:"consumer_stap", t:3, p:54, short:"Dubai Refreshment"},
  {id:"wasl_asset_mgmt", n:"wasl Asset Management Group", s:"realestate", t:2, p:62, short:"Wasl Asset Mgmt"},
  {id:"nfpc", n:"National Food Products Company", s:"consumer_stap", t:2, p:60, short:"NFPC"},
  {id:"asgc", n:"Al Shafar General Contracting (ASGC)", s:"industry", t:2, p:68, short:"ASGC"},
  {id:"azizi_developments", n:"Azizi Developments", s:"realestate", t:2, p:66, short:"Azizi Developments"},
  {id:"omniyat", n:"OMNIYAT", s:"realestate", t:2, p:65, short:"Omniyat"},
  {id:"select", n:"Select Group", s:"realestate", t:3, p:55, short:"Select Group"},
  {id:"birmingham_dubai", n:"University of Birmingham Dubai", s:"education", t:3, p:54, short:"Birmingham Dubai"},
  {id:"mahe_dubai", n:"Manipal Academy of Higher Education Dubai", s:"education", t:3, p:52, short:"MAHE Dubai"},
  {id:"bits_pilani_dubai", n:"BITS Pilani Dubai Campus", s:"education", t:3, p:54, short:"BITS Pilani Dubai"},
  {id:"amity_univ_dubai", n:"Amity University Dubai", s:"education", t:3, p:52, short:"Amity Univ Dubai"},
  {id:"rit_dubai", n:"Rochester Institute of Technology Dubai", s:"education", t:3, p:54, short:"RIT Dubai"},
  {id:"b_huth", n:"Dubai Public Policy Research Centre", s:"gov", t:3, p:54, short:"b'huth"},
  {id:"imperial_logistics", n:"Imperial Logistics Limited", s:"industry", t:2, p:58, short:"Imperial Logistics"},
  {id:"syncreon", n:"Syncreon International Group", s:"industry", t:2, p:56, short:"Syncreon"},
  {id:"emaar_malls_mgmt", n:"Emaar Malls Management LLC", s:"realestate", t:2, p:60, short:"Emaar Malls Mgmt"},
  {id:"emaar_hospitality", n:"Emaar Hospitality Group LLC", s:"consumer_disc", t:2, p:58, short:"Emaar Hospitality"},
  {id:"dh_community_mgmt", n:"Dubai Holding Community Management", s:"realestate", t:2, p:56, short:"DH Community Mgmt"},
  {id:"al_ghurair_dev", n:"Al Ghurair Development", s:"realestate", t:2, p:55, short:"Al Ghurair Dev."},
  {id:"palma", n:"Palma Holding", s:"realestate", t:2, p:54, short:"Palma Holding"},
  {id:"karma_developers", n:"Karma Developers", s:"realestate", t:2, p:55, short:"Karma Developers"},
  {id:"vincitore_realty", n:"Vincitore Realty", s:"realestate", t:2, p:52, short:"Vincitore Realty"},
  {id:"cbi", n:"Commercial Bank International P.J.S.C.", s:"finance", t:3, p:58, short:"CBI"},
  {id:"dubai_insurance", n:"Dubai Insurance Company P.S.C.", s:"finance", t:3, p:54, short:"Dubai Insurance Co."},
  {id:"dubai_national_ins", n:"Dubai National Insurance & Reinsurance Co. P.S.C.", s:"finance", t:3, p:52, short:"Dubai National Ins."},
  {id:"emirates_inv_bank", n:"Emirates Investment Bank P.J.S.C.", s:"finance", t:3, p:53, short:"Emirates Inv. Bank"},
  {id:"aman_insurance", n:"Dubai Islamic Insurance & Reinsurance Co. (Aman) P.J.S.C.", s:"finance", t:3, p:52, short:"Aman Insurance"},
  {id:"emirates_reem_inv", n:"Emirates Reem Investments Company P.J.S.C.", s:"consumer_stap", t:3, p:52, short:"Emirates Reem Inv."},
  {id:"dip", n:"DIP Holding", s:"realestate", t:2, p:58, short:"DIP Holding"},
  {id:"zand_bank", n:"Zand Bank", s:"finance", t:2, p:58, short:"Zand Bank"},
  {id:"beyond_developments", n:"BEYOND Developments", s:"realestate", t:3, p:54, short:"BEYOND Developments"},
  {id:"trudoc", n:"TruDoc Healthcare", s:"health", t:3, p:52, short:"TruDoc"},
  {id:"p_o_maritime", n:"P&O Maritime Logistics", s:"industry", t:3, p:54, short:"P&O Maritime Log."},
  {id:"emaar_misr", n:"Emaar Misr for Development S.A.E.", s:"realestate", t:2, p:58, short:"Emaar Misr"},
  {id:"taghleef_ind", n:"Taghleef Industries", s:"materials", t:3, p:58, short:"Taghleef Ind."},
  {id:"gulf_extrusions", n:"Gulf Extrusions", s:"materials", t:3, p:54, short:"Gulf Extrusions"},
  {id:"vox_cinemas", n:"VOX Cinemas", s:"consumer_disc", t:3, p:55, short:"VOX Cinemas"},
  {id:"emirates_snack_foods", n:"Emirates Snack Foods LLC", s:"consumer_stap", t:2, p:54, short:"Emirates Snack Foods"},
  {id:"dubai_prosecution", n:"Dubai Public Prosecution", s:"gov", t:2, p:66, short:"Dubai Prosecution"},
  {id:"diac", n:"Dubai International Arbitration Centre", s:"gov", t:2, p:60, short:"DIAC"},
  {id:"dubai_humanitarian", n:"Dubai Humanitarian (International Humanitarian City Authority)", s:"gov", t:2, p:56, short:"Dubai Humanitarian"},
  {id:"dwtca", n:"Dubai World Trade Centre Authority", s:"gov", t:2, p:58, short:"DWTCA"},
  {id:"awr_logistics", n:"AWR Logistics", s:"industry", t:2, p:56, short:"AWR Logistics"},
  {id:"gulf_news", n:"Al Nisr Publishing LLC (Gulf News)", s:"comm", t:3, p:54, short:"Gulf News"},
  {id:"mag_lifestyle", n:"MAG Lifestyle Development", s:"realestate", t:2, p:60, short:"MAG Lifestyle"},
  {id:"ahs_properties", n:"AHS Properties", s:"realestate", t:3, p:58, short:"AHS Properties"},
  {id:"one_development", n:"One Development", s:"realestate", t:3, p:55, short:"ONE Development"},
  {id:"ziina", n:"Ziina", s:"tech", t:3, p:57, short:"Ziina"},
  {id:"dh_land_estates", n:"Dubai Holding Land Estates", s:"realestate", t:2, p:58, short:"DH Land Estates"},
  {id:"dubai_retail", n:"Dubai Retail", s:"consumer_disc", t:3, p:54, short:"Dubai Retail"},
  {id:"osn", n:"OSN Group Holding", s:"comm", t:2, p:58, short:"OSN"},
  {id:"gfh_partners", n:"GFH Partners Ltd", s:"finance", t:3, p:54, short:"GFH Partners"},
  {id:"omnix_intl", n:"Omnix International", s:"tech", t:3, p:54, short:"Omnix Intl"},
  {id:"meglobal", n:"MEGlobal", s:"materials", t:3, p:54, short:"MEGlobal"},
  {id:"al_ittihad_ids", n:"Al Ittihad Drug Store (IDS)", s:"health", t:3, p:54, short:"Al Ittihad (IDS)"},
  {id:"kelix_bio", n:"Kelix Bio", s:"health", t:2, p:58, short:"Kelix Bio"},
  {id:"dubai_civil_defence", n:"Dubai Civil Defence General Command", s:"gov", t:2, p:58, short:"Dubai Civil Defence"},
  {id:"takaful_emarat", n:"Takaful Emarat Insurance PJSC", s:"finance", t:3, p:52, short:"Takaful Emarat"},
  {id:"daman_inv", n:"Daman Investments PSC", s:"finance", t:3, p:50, short:"Daman Inv"},
  {id:"al_mal_capital", n:"Al Mal Capital PSC", s:"finance", t:3, p:54, short:"Al Mal Capital"},
  {id:"natl_univ_dubai", n:"National University of Dubai", s:"education", t:2, p:64, short:"Natl Univ Dubai"},
  {id:"hbmsu", n:"Hamdan Bin Mohammed Smart University", s:"education", t:2, p:58, short:"HBMSU"},
  {id:"buid", n:"British University in Dubai", s:"education", t:3, p:56, short:"BUiD"},
  {id:"didi", n:"Dubai Institute of Design and Innovation", s:"education", t:3, p:52, short:"DIDI"},
  {id:"jumeira_univ", n:"Jumeira University", s:"education", t:3, p:50, short:"Jumeira Univ"},
  {id:"arn", n:"Arabian Radio Network", s:"comm", t:2, p:58, short:"ARN"},
  {id:"kch_dubai", n:"King's College Hospital London - Dubai", s:"health", t:3, p:56, short:"KCH Dubai"},
  {id:"saudi_german_hosp", n:"Saudi German Hospital Dubai", s:"health", t:3, p:56, short:"Saudi German Hosp"},
  {id:"mbrf", n:"Mohammed bin Rashid Al Maktoum Knowledge Foundation", s:"gov", t:2, p:58, short:"MBRF"},
  {id:"gulf_energy_maritime", n:"Gulf Energy Maritime", s:"industry", t:2, p:60, short:"Gulf Energy Maritime"},
  {id:"exscape", n:"Exscape", s:"tech", t:3, p:55, short:"Exscape"},
  {id:"ahmadyar_dev", n:"Ahmadyar Developments", s:"realestate", t:3, p:53, short:"Ahmadyar Dev."},
  {id:"aix_investment", n:"AIX Investment Group", s:"finance", t:3, p:52, short:"AIX Investment"},
  {id:"dia", n:"DIA Holding", s:"realestate", t:3, p:53, short:"DIA Holding"},
  {id:"al_ghurair_univ", n:"Al Ghurair University", s:"education", t:3, p:54, short:"Al Ghurair Univ"},
  {id:"emirates_aviation_u", n:"Emirates Aviation University", s:"education", t:2, p:58, short:"Emirates Aviation U"},
  {id:"fakeeh_univ_hosp", n:"Fakeeh University Hospital Dubai", s:"health", t:2, p:58, short:"Fakeeh Univ Hosp"},
  {id:"emirates_hosp_grp", n:"Emirates Hospital Group", s:"health", t:3, p:56, short:"Emirates Hosp Grp"},
  {id:"curtin_dubai", n:"Curtin University Dubai", s:"education", t:3, p:54, short:"Curtin Dubai"},
  {id:"sp_jain_dubai", n:"S P Jain School of Global Management Dubai", s:"education", t:3, p:54, short:"SP Jain Dubai"},
  {id:"al_aan_tv", n:"Al Aan TV", s:"comm", t:3, p:52, short:"Al Aan TV"},
];

const PEOPLE = [
  {id:"mbr", n:"H.H. Sheikh Mohammed bin Rashid Al Maktoum", t:0, p:100, s:"gov", roles:[
    ["dxbgov","Ruler of Dubai · UAE Vice President & Prime Minister","political","v"]],
    note:"Apex of Dubai. The ICD/Dubai Holding commercial empire and the emirate's global brand are his project."},
  {id:"hamdan_cp", n:"H.H. Sheikh Hamdan bin Mohammed Al Maktoum", t:0, p:96, s:"gov", roles:[
    ["dubai_future_fdn","Chairman of the Board of Trustees","board","v"],
    ["icd","Chairman","board","v"],
    ["dxbgov","Crown Prince of Dubai","political","v"],
    ["execco","Chairman","political","v"],
    ["dxbgov","UAE Deputy PM & Minister of Defence","political","v"]],
    note:"'Fazza' — runs day-to-day Dubai and took the federal defence portfolio in 2024."},
  {id:"maktoum_dep", n:"H.H. Sheikh Maktoum bin Mohammed Al Maktoum", t:0, p:94, s:"finance", roles:[
    ["wasl_asset_mgmt","Chairman","board","v"],
    ["dubai_courts","Chairman of Dubai Judicial Council","board","v"],
    ["execco","Deputy Chairman","board","v"],
    ["icd","Vice Chairman","board","v"],
    ["dxbgov","First Deputy Ruler of Dubai","political","v"],
    ["dxbgov","UAE Deputy PM & Minister of Finance","political","v"],
    ["difc","President","political","v"]],
    note:"Dubai's financial-markets czar: DIFC, the IPO program and federal finance."},
  {id:"ahmed_saeed", n:"H.H. Sheikh Ahmed bin Saeed Al Maktoum", t:0, p:92, s:"industry", roles:[
    ["buid","Chancellor / Chairman of the Board of Trustees","board","v"],
    ["natl_univ_dubai","Chairman of the Board of Trustees","board","v"],
    ["dwtca","Chairman","board","v"],
    ["dh_investments","Chairman","board","v"],
    ["dhre","Chairman","board","v"],
    ["dafza","Chairman, Dubai Integrated Economic Zones Authority (DIEZ)","board","v"],
    ["meydan","Head of Dubai Holding Group (incorporating Meydan since March 2024)","board","v"],
    ["dubai_petroleum","Chairman","board","v"],
    ["dcaa","President","board","v"],
    ["diez","Chairman","board","v"],
    ["emirates_catering","Chairman, Board of Directors","board","v"],
    ["transguard","Chairman","board","v"],
    ["mbru","Chancellor and Chairman of the Board of Trustees","board","v"],
    ["meraas","Chairman - Dubai Holding (parent of Meraas)","board","v"],
    ["dubai_duty_free","Chairman","board","v"],
    ["dae","Chairman","board","v"],
    ["dubai_south","Chairman, Dubai Aviation City Corporation","board","v"],
    ["dnata","Chairman","board","v"],
    ["dubai_world","Chairman","board","v"],
    ["execco","Deputy Chairman","board","v"],
    ["icd","Board Member","board","v"],
    ["emirates","Chairman & Chief Executive","executive","v"],
    ["enbd","Chairman","board","v"],
    ["dxbairports","Chairman","board","v"],
    ["flydubai","Chairman","board","v"],
    ["dubaiholding","Chairman","board","v"]],
    note:"The aviation patriarch — Emirates, the airport system and the emirate's biggest bank."},
  {id:"ahmed_moh", n:"H.H. Sheikh Ahmed bin Mohammed Al Maktoum", t:0, p:84, s:"comm", roles:[
    ["mbrf","Chairman","board","v"],
    ["execco","Deputy Chairman","board","v"],
    ["dxbgov","Second Deputy Ruler of Dubai","political","v"],
    ["dxbgov","Chairman, Dubai Media Council","government","v"]]},
  {id:"shaibani", n:"Mohammed Ibrahim Al Shaibani", t:1, p:90, s:"sovereign", roles:[
    ["dubai_courts","Deputy Chairman of Dubai Judicial Council","board","v"],
    ["dae","Vice Chairman","board","v"],
    ["dubai_world","Board Member","board","v"],
    ["execco","Member (Director General of HH the Ruler's Court) (–Sep 2026)","board","v","former:until Sep 2026"],
    ["dxbgov","Director-General, Ruler's Court (–Sep 2026)","government","v","former:until Sep 2026"],
    ["icd","Managing Director","executive","v"],
    ["nakheel","Chairman","board","v"],
    ["dib","Chairman (–Sep 2026)","board","v","former:until Sep 2026"]],
    note:"The Ruler's chief business fiduciary — controls the ICD holding that owns Emirates, ENBD and more."},
  {id:"altayer_dewa", n:"Saeed Mohammed Al Tayer", t:1, p:84, s:"utilities", roles:[
    ["dubal","Chairman, Dubal Holding","board","v"],
    ["empower","Chairman","board","v"],
    ["noor_energy_1","Chairman of the Board","board","v"],
    ["execco","Member (Deputy Chairman of Supreme Council of Energy)","board","v"],
    ["dewa","Managing Director & CEO","executive","v"],
    ["enoc","Chairman","board","v"]]},
  {id:"mattar_tayer", n:"Mattar Al Tayer", t:1, p:78, s:"gov", roles:[
    ["hbmsu","Chairman of the Board of Trustees/Governors","board","v"],
    ["dubai_future_fdn","Board Member (Chairman and Executive Director, RTA)","board","v"],
    ["execco","Member (Director General of RTA)","board","v"],
    ["lst_salik","Chairman","board","v"],
    ["rta","Chairman & Director-General","government","v"]]},
  {id:"essa_kazim", n:"Essa Kazim", t:1, p:82, s:"finance", roles:[
    ["nasdaq_dubai","Board Member","board","v"],
    ["borse_dubai","Chairman","board","v"],
    ["difc","Governor","executive","v"],
    ["dfm","Chairman (–Nov 2021)","board","v","former:until Nov 2021"],
    ["dpworld","Chairman","board","v"]],
    note:"Chaired DFM 2007–Nov 2021; succeeded as DFM chairman by Helal Saeed Al Marri (Dubai Media Office, 3 Nov 2021). Appointed Chairman of DP World in Feb 2026."},
  {id:"helal_marri", n:"Helal Saeed Almarri", t:1, p:78, s:"gov", roles:[
    ["dwtca","Director General","executive","v"],
    ["borse_dubai","Chairman, Dubai Financial Market","board","v"],
    ["dwtc","Director General, DWTC Authority","executive","v"],
    ["dubai_future_fdn","Board Member (Director General, Dubai Department of Economy and Tourism)","board","v"],
    ["vara","Chairman of the Executive Board","board","v"],
    ["lst_taaleem","Board Member","board","v"],
    ["execco","Member (Director General of Department of Economy and Tourism)","board","v"],
    ["icd","Board Member","board","v"],
    ["det","Director-General","government","v"],
    ["dfm","Chairman","board","v"]]},
  {id:"reem_hashimy", n:"Reem Al Hashimy", t:1, p:82, s:"gov", roles:[
    ["icd","Board Member","board","v"],
    ["dxbgov","UAE Minister of State for International Cooperation","political","v"],
    ["expocity","CEO","executive","v"]]},
  {id:"omar_olama", n:"Omar Sultan Al Olama", t:1, p:78, s:"tech", roles:[
    ["dubai_future_fdn","Deputy Managing Director / Board Member","board","v"],
    ["dxbgov","UAE Minister of State for AI, Digital Economy & Remote Work","political","v"]]},
  {id:"alabbar", n:"Mohamed Alabbar", t:1, p:88, s:"realestate", roles:[
    ["emaar_misr","Managing Director","executive","v"],
    ["zand_bank","Chairman","board","v"],
    ["emaar_development","Executive Board Member","board","v"],
    ["emaar","Founder & Managing Director","executive","v"],
    ["noon","Founder & Chairman","board","v"]],
    note:"Dubai's signature developer-entrepreneur: Burj Khalifa, Dubai Mall, noon."},
  {id:"sajwani", n:"Hussain Sajwani", t:2, p:80, s:"realestate", roles:[
    ["damac","Founder & Chairman","board","v"]]},
  {id:"tim_clark", n:"Sir Tim Clark", t:2, p:80, s:"industry", roles:[
    ["emirates","President, Emirates Airline","executive","v"]]},
  {id:"griffiths", n:"Paul Griffiths", t:2, p:74, s:"industry", roles:[
    ["dxbairports","CEO","executive","v"]]},
  {id:"ghaith", n:"Ghaith Al Ghaith", t:2, p:70, s:"industry", roles:[
    ["flydubai","CEO","executive","v"]]},
  {id:"abdulaziz_ghurair", n:"Abdul Aziz Al Ghurair", t:1, p:82, s:"finance", roles:[
    ["al_ghurair_dev","Chairman of the Board, Al Ghurair Group","board","v"],
    ["mashreq","Chairman","board","v"],
    ["dubaichambers","Chairman","board","v"]]},
  {id:"khalaf_habtoor", n:"Khalaf Al Habtoor", t:2, p:76, s:"conglomerate", roles:[
    ["habtoor_hospitality","Founding Chairman","board","v"],
    ["al_habtoor_real","Chairman","board","v"],
    ["alhabtoor","Founder & Chairman","board","v"]]},
  {id:"amit_kaushal", n:"Amit Kaushal", t:2, p:72, s:"sovereign", roles:[
    ["dh_investments","Group Chief Executive Officer","executive","v"],
    ["dhre","Group Chief Executive Officer","executive","v"],
    ["empower","Board Member","board","v"],
    ["meraas","Group Chief Executive Officer","executive","v"],
    ["tecom","Director","board","v"],
    ["dubaiholding","Group CEO","executive","v"]]},
  {id:"ismail_maf", n:"Ahmed Galal Ismail", t:2, p:74, s:"conglomerate", roles:[
    ["vox_cinemas","Chief Executive Officer of Majid Al Futtaim Holding","executive","ns"],
    ["maf","Group CEO","executive","v"]]},
  {id:"alali_maf_chair", n:"Fadel Abdulbaqi Al Ali", t:2, p:72, s:"conglomerate", roles:[
    ["dib","Chairman of the Board of Directors","board","v"],
    ["dfsa","Chairman","board","v"],
    ["maf","Chairman, Holding Board","board","v"]]},
  {id:"alsaleh_dof", n:"Abdulrahman Saleh Al Saleh", t:1, p:72, s:"gov", roles:[
    ["rit_dubai","Chairman of the Board of Directors","board","v"],
    ["dubai_world","Board Member","board","v"],
    ["execco","Member (Director General of Department of Finance)","board","v"],
    ["icd","Board Member","board","v"],
    ["dof_dxb","Director-General","political","v"],
    ["enoc","Vice Chairman","board","v"],
    ["dxbgov","Acting Director-General, Ruler's Court","government","v"]]},
  {id:"omar_alfuttaim", n:"Omar Al Futtaim", t:2, p:76, s:"conglomerate", roles:[
    ["emirates_inv_bank","Chairman of the Board","board","v"],
    ["ikea_al_futtaim","Vice Chairman and CEO - Al-Futtaim Group","board","v"],
    ["orient_insurance","Vice Chairman","board","v"],
    ["alfuttaim","Vice Chairman & CEO","executive","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"chilwan_dib", n:"Dr. Adnan Chilwan", t:2, p:74, s:"finance", roles:[
    ["lst_deyaar","Board Member","board","v"],
    ["dib","Group CEO","executive","v"]]},
  {id:"alfalasi_enoc", n:"Saif Humaid Al Falasi", t:2, p:72, s:"energy", roles:[
    ["enoc","Group CEO","executive","v"]]},
  {id:"kalban_ega", n:"Abdulnasser Bin Kalban", t:2, p:70, s:"materials", roles:[
    ["ega","Chief Executive Officer","executive","v"]]},
  {id:"alshimmari_ega", n:"Homaid Al Shimmari", t:2, p:68, s:"materials", roles:[
    ["ega","Chairman","board","v"]]},
  {id:"alhassawi_du", n:"Fahad Al Hassawi", t:2, p:70, s:"comm", roles:[
    ["du","Group CEO","executive","v"]]},
  {id:"binsulayem_dmcc", n:"Ahmed Bin Sulayem", t:2, p:74, s:"gov", roles:[
    ["dmcc","Executive Chairman & CEO","executive","v"]]},
  {id:"meier_jumeirah", n:"Thomas B. Meier", t:2, p:66, s:"consumer_disc", roles:[
    ["jumeirah","Group CEO","executive","v"],
    ["dubaiholding","Chief Executive Officer, Jumeirah","executive","v"]]},
  {id:"white_vara", n:"Matthew White", t:2, p:62, s:"finance", roles:[
    ["vara","Chief Executive Officer","executive","v"]]},
  {id:"marwan_ghalita", n:"Marwan Ahmed bin Ghalita", t:1, p:76, s:"gov", roles:[
    ["dubai_humanitarian","Chairman of the Board","board","ns"],
    ["execco","Member (Director General of Dubai Municipality)","board","v"],
    ["dxbmun","Director-General","government","v"]],
    note:"Also Director-General of DLD until May 2025, when he moved to head Dubai Municipality."},
  {id:"abdullah_almarri_police", n:"Lt. Gen. Abdullah Khalifa Al Marri", t:1, p:78, s:"gov", roles:[
    ["dubai_future_fdn","Board Member (Commander-in-Chief of Dubai Police)","board","v"],
    ["execco","Member (Commander-in-Chief of Dubai Police)","board","v"],
    ["dxbpolice","Commander-in-Chief","government","v"]]},
  {id:"hamad_almansoori_dda", n:"Hamad Obaid Al Mansoori", t:1, p:70, s:"gov", roles:[
    ["mbrsc","Chairman of the Board of Directors","board","v"],
    ["execco","Member (Director General of Dubai Digital Authority)","board","v"],
    ["digitaldubai","Director-General","government","v"]]},
  {id:"alawi_alsheikhali", n:"Dr. Alawi Alsheikh-Ali", t:1, p:72, s:"health", roles:[
    ["execco","Member (Director General of Dubai Health Authority)","board","v"],
    ["lst_parkin","Board Member","board","v"],
    ["dha","Director-General","government","v"]]},
  {id:"aisha_miran_khda", n:"Aisha Abdulla Miran", t:1, p:66, s:"education", roles:[
    ["dubai_future_fdn","Board Member (Director General, KHDA)","board","v"],
    ["tecom","Director","board","v"],
    ["execco","Member (Director General of KHDA)","board","v"],
    ["khda","Director-General","government","v"]]},
  {id:"omar_bushehab_dld", n:"Omar Hamad Bu Shehab", t:1, p:74, s:"gov", roles:[
    ["mbr_housing","Chief Executive Officer","executive","v"],
    ["dld","Director-General","government","v"]],
    note:"Also Chairman of the Board, Mohammed Bin Rashid Housing Establishment."},
  {id:"mona_almarri", n:"Mona Ghanem Al Marri", t:1, p:74, s:"comm", roles:[
    ["execco","Member (Director General of Government of Dubai Media Office)","board","v"],
    ["gdmo","Director-General","government","v"]]},
  {id:"mark_steward_dfsa", n:"Mark Steward", t:2, p:68, s:"finance", roles:[
    ["dfsa","Chief Executive","executive","v"]]},
  {id:"hesham_abdulla_al", n:"Hesham Abdulla Al Qassim", t:2, p:62, s:"finance", roles:[
    ["wasl_asset_mgmt","Vice Chairman and Chief Executive Officer","executive","v"],
    ["denizbank","Chairman of the Board of Directors","board","v"],
    ["emirates_islamic","Chairman","board","v"],
    ["lst_amlak","Board Member","board","v"],
    ["enbd","Vice Chairman & Managing Director","board","v"]]},
  {id:"mohamed_hadi_al", n:"Mohamed Hadi Al Hussaini", t:2, p:52, s:"finance", roles:[
    ["emirates_islamic","Director","board","v"],
    ["icd","Board Member","board","v"],
    ["enbd","Board Member","board","v"]]},
  {id:"buti_obaid_buti", n:"Buti Obaid Buti Al Mulla", t:2, p:52, s:"finance", roles:[
    ["dubai_insurance","Chairman","board","v"],
    ["dubai_refreshment","Board Member","board","v"],
    ["american_hospital","Chairman","board","v"],
    ["emirates_islamic","Vice Chairman","board","v"],
    ["almulla","Board Member","board","v"],
    ["enbd","Board Member","board","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"ali_humaid_al", n:"Ali Humaid Al Owais", t:2, p:52, s:"finance", roles:[
    ["lst_ufc","Chairman","board","v"],
    ["enbd","Board Member","board","v"]]},
  {id:"salem_mohammed_obaidalla", n:"Salem Mohammed Obaidalla", t:2, p:52, s:"finance", roles:[
    ["emirates_islamic","Director","board","v"],
    ["enbd","Board Member","board","v"]]},
  {id:"huda_sayed_alhashimi", n:"Huda Sayed AlHashimi", t:2, p:52, s:"finance", roles:[
    ["dubai_future_fdn","Board Member (Deputy Minister of Cabinet Affairs for Strategic Affairs)","board","v"],
    ["enbd","Board Member","board","v"]]},
  {id:"jassim_mohammed_al", n:"Jassim Mohammed Al Ali", t:2, p:52, s:"finance", roles:[
    ["emirates_islamic","Director","board","v"],
    ["enbd","Board Member","board","v"]]},
  {id:"khalid_juma_al", n:"Khalid Juma Al Majid", t:2, p:52, s:"finance", roles:[
    ["al_majid_property","Vice Chairman","board","v"],
    ["al_majid_motors","Vice Chairman","board","v"],
    ["jumaalmajid","Vice Chairman","board","v"],
    ["enbd","Board Member","board","v"]]},
  {id:"shayne_nelson", n:"Shayne Nelson", t:2, p:58, s:"finance", roles:[
    ["tanfeeth","Board Member (also Group CEO, Emirates NBD)","executive","v"],
    ["denizbank","Vice Chairman of the Board of Directors","board","v"],
    ["emirates_islamic","Director","board","v"],
    ["enbd","Group Chief Executive Officer","executive","v"]]},
  {id:"patrick_sullivan", n:"Patrick Sullivan", t:2, p:58, s:"finance", roles:[
    ["denizbank","Member of the Board of Directors","board","v"],
    ["enbd","Group Chief Financial Officer","executive","v"]]},
  {id:"ahmed_al_qassim", n:"Ahmed Al Qassim", t:2, p:58, s:"finance", roles:[
    ["denizbank","Member of the Board of Directors","board","v"],
    ["enbd","Group Head Wholesale Banking","executive","v"]]},
  {id:"marwan_hadi", n:"Marwan Hadi", t:2, p:58, s:"finance", roles:[
    ["enbd","Group Head Retail Banking & Wealth Management","executive","v"]]},
  {id:"eman_abdulrazzaq", n:"Eman Abdulrazzaq", t:2, p:58, s:"finance", roles:[
    ["tanfeeth","Group Chief Operating Officer overseeing Global Operations (incl. Tanfeeth/Emirates NBD Global Services)","executive","ns"],
    ["dubai_refreshment","Board Member","board","v"],
    ["denizbank","Member of the Board of Directors","board","v"],
    ["enbd","Group COO & Chief Human Resources Officer","executive","v"],
    ["emaar","Board Member","board","v"]]},
  {id:"manoj_chawla", n:"Manoj Chawla", t:2, p:58, s:"finance", roles:[
    ["enbd","Group Chief Risk Officer","executive","v"]]},
  {id:"farid_almulla", n:"Farid AlMulla", t:2, p:60, s:"finance", roles:[
    ["emirates_islamic","Chief Executive Officer","executive","v"],
    ["enbd","CEO, Emirates Islamic","executive","v"]]},
  {id:"miguel_rio_tinto", n:"Miguel Rio-Tinto", t:2, p:58, s:"finance", roles:[
    ["insead","MBA","alumni","v"],
    ["enbd","Group Chief Digital & Information Officer","executive","v"]]},
  {id:"jamal_majed_bin", n:"Jamal Majed Bin Thaniah", t:2, p:62, s:"realestate", roles:[
    ["emaar","Chairman","board","v"]]},
  {id:"ahmed_jamal_jawa", n:"Ahmed Jamal Jawa", t:2, p:62, s:"realestate", roles:[
    ["emaar_development","Director","board","v"],
    ["emaar","Vice Chairman","board","v"]]},
  {id:"abdullah_ali_bin", n:"Abdullah Ali bin Zayed Al-Falasi", t:2, p:52, s:"realestate", roles:[
    ["dubai_future_fdn","Board Member (Director General, Dubai Government Human Resources Department)","board","v"],
    ["emaar","Board Member","board","v"]]},
  {id:"ahmed_saeed_bin", n:"Ahmed Saeed bin Meshar", t:2, p:52, s:"realestate", roles:[
    ["emaar","Board Member","board","v"]]},
  {id:"matar_alhemeiri", n:"Matar AlHemeiri", t:2, p:52, s:"realestate", roles:[
    ["digitaldubai","Chief Executive Officer of Digital Dubai Government Establishment","executive","v"],
    ["emaar","Board Member","board","v"]]},
  {id:"omar_karim", n:"Omar Karim", t:2, p:52, s:"realestate", roles:[
    ["dh_land_estates","Chief Executive Officer, Dubai Holding Investments & Dubai Holding Land Estates","executive","ns"],
    ["merex_investment","Chairman","board","v"],
    ["dh_investments","Chief Executive Officer, Dubai Holding Investments; Group Chief Investment Officer","executive","v"],
    ["dhre","Group Chief Investment Officer","executive","ns"],
    ["tecom","Director","board","ns"],
    ["emaar","Board Member","board","v"],
    ["dubaiholding","Group Chief Investment Officer; CEO, Dubai Holding Investments","executive","v"]]},
  {id:"amit_jain", n:"Amit Jain", t:2, p:58, s:"realestate", roles:[
    ["emaar","Group Chief Executive Officer","executive","v"]]},
  {id:"ahmad_thani_al", n:"Ahmad Thani Al Matrooshi", t:2, p:58, s:"realestate", roles:[
    ["emaar_misr","Board Member","board","v"],
    ["emaar","Executive Director","executive","v"]]},
  {id:"pawan_chindalia", n:"Pawan Chindalia", t:2, p:58, s:"realestate", roles:[
    ["emaar","Group Chief Financial Officer","executive","v"]]},
  {id:"maitha_al_dossari", n:"Maitha Al Dossari", t:2, p:58, s:"realestate", roles:[
    ["emaar","Head of Central Functions","executive","v"]]},
  {id:"yahya_saeed_lootah", n:"Yahya Saeed Lootah", t:2, p:62, s:"finance", roles:[
    ["dib","Vice Chairman","board","v"],
    ["dubaichambers","Vice-Chairman of Dubai Chamber of Commerce","board","v"]]},
  {id:"hamad_mubarak_buamim", n:"Hamad Mubarak Buamim", t:2, p:52, s:"finance", roles:[
    ["lst_ngi","Chairman","board","v"],
    ["dubai_world","Board Member","board","v"],
    ["dmcc","Chairman of the Board of Directors","board","v"],
    ["dib","Board Member","board","v"]]},
  {id:"abdulaziz_ahmed_almheiri", n:"Abdulaziz Ahmed Almheiri", t:2, p:52, s:"finance", roles:[
    ["dib","Board Member","board","v"]]},
  {id:"hamad_abdulla_alshamsi", n:"Hamad Abdulla Alshamsi", t:2, p:52, s:"finance", roles:[
    ["dib","Board Member","board","v"]]},
  {id:"abdulaziz_mohammed_almulla", n:"Abdulaziz Mohammed Almulla", t:2, p:52, s:"finance", roles:[
    ["dib","Board Member","board","v"]]},
  {id:"hind_binkhirbash", n:"Hind Binkhirbash", t:2, p:52, s:"finance", roles:[
    ["dib","Board Member","board","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"bader_saeed_hareb", n:"Bader Saeed Hareb", t:2, p:52, s:"finance", roles:[
    ["dib","Board Member","board","v"]]},
  {id:"javier_marin_romano", n:"Javier Marin Romano", t:2, p:52, s:"finance", roles:[
    ["dib","Board Member","board","v"]]},
  {id:"obaid_al_shamsi", n:"Obaid Al Shamsi", t:2, p:58, s:"finance", roles:[
    ["dib","Chief Operating Officer","executive","v"]]},
  {id:"john_macedo", n:"John Macedo", t:2, p:58, s:"finance", roles:[
    ["dib","Chief Financial Officer","executive","v"]]},
  {id:"chandra_mohan_ganapathy", n:"Chandra Mohan Ganapathy", t:2, p:58, s:"finance", roles:[
    ["dib","Group Chief Risk Officer","executive","v"]]},
  {id:"musabbah_al_qaizi", n:"Musabbah Al Qaizi", t:2, p:58, s:"finance", roles:[
    ["dib","Chief Digital Officer","executive","v"]]},
  {id:"naveed_ali", n:"Naveed Ali", t:2, p:58, s:"finance", roles:[
    ["dib","Chief of Corporate Banking","executive","v"]]},
  {id:"sultan_sulayem", n:"Sultan Ahmed bin Sulayem", t:1, p:70, s:"industry", roles:[
    ["dubai_maritime_auth","Chairman","board","v"],
    ["jafza","Chairman","board","v"],
    ["dpworld","Group Chairman & CEO (2007–Feb 2026)","executive","v","former:until Feb 2026"]],
    note:"Led DP World's global expansion for nearly two decades; stepped down Feb 2026 — role split between Essa Kazim (Chairman) and Yuvraj Narayan (Group CEO)."},
  {id:"yuvraj_narayan", n:"Yuvraj Narayan", t:2, p:58, s:"industry", roles:[
    ["borse_dubai","Board Member, Dubai Financial Market","board","ns"],
    ["dfm","Board Member","board","v"],
    ["dpworld","Group Chief Executive Officer","executive","v"]]},
  {id:"deepak_parekh", n:"Deepak Parekh", t:2, p:52, s:"industry", roles:[
    ["dpworld","Senior Independent Non-Executive Director","board","v"]]},
  {id:"sultan_bin_saeed", n:"Sultan bin Saeed Al Mansoori", t:2, p:52, s:"industry", roles:[
    ["icd","Board Member","board","v"],
    ["dpworld","Board Member","board","v"],
    ["dubaichambers","Chairman of Dubai Chamber of Commerce","board","v"]]},
  {id:"mohamed_saif_al", n:"Mohamed Saif Al Suwaidi", t:2, p:52, s:"industry", roles:[
    ["dpworld","Board Member","board","v"]]},
  {id:"robert_woods", n:"Robert Woods", t:2, p:52, s:"industry", roles:[
    ["p_o_ferries","Chairman, P&O Ferries (DP World Independent Non-Executive Director)","board","v"],
    ["dpworld","Board Member","board","v"]]},
  {id:"phumzile_langeni", n:"Phumzile Langeni", t:2, p:52, s:"industry", roles:[
    ["imperial_logistics","Deputy Chairman","board","v"],
    ["dpworld","Board Member","board","v"]]},
  {id:"vijay_malhotra", n:"Vijay Malhotra", t:2, p:52, s:"industry", roles:[
    ["dpworld","Board Member","board","v"]]},
  {id:"anil_mohta", n:"Anil Mohta", t:2, p:58, s:"industry", roles:[
    ["dpworld","Group Chief Financial Officer","executive","v"]]},
  {id:"abdulla_al_hashmi", n:"Abdulla Al Hashmi", t:2, p:58, s:"industry", roles:[
    ["jafza","Chief Operating Officer","executive","v"],
    ["dpworld","Global COO, Parks & Economic Zones","executive","v"]]},
  {id:"tiemen_meester", n:"Tiemen Meester", t:2, p:58, s:"industry", roles:[
    ["dpworld","Global COO, Ports & Terminals","executive","v"]]},
  {id:"ahmad_yousef_al", n:"Ahmad Yousef Al-Hassan", t:2, p:60, s:"industry", roles:[
    ["economic_zones_world","CEO & Managing Director, DP World GCC (oversees Economic Zones portfolio incl. EZW/Jafza)","executive","v"],
    ["dpworld","CEO & Managing Director, GCC","executive","v"]]},
  {id:"rado_antolovic", n:"Rado Antolovic", t:2, p:60, s:"industry", roles:[
    ["drydocks_world","Chief Executive Officer","executive","v"]]},
  {id:"pradeep_desai", n:"Pradeep Desai", t:2, p:58, s:"industry", roles:[
    ["dpworld","Group Chief Technology Officer","executive","v"]]},
  {id:"adel_ahmad_al", n:"Adel Ahmad Al Redha", t:2, p:58, s:"industry", roles:[
    ["emirates_catering","Director, Board of Directors","board","v"],
    ["emirates","Deputy President & Chief Operations Officer","executive","v"]]},
  {id:"adnan_kazim", n:"Adnan Kazim", t:2, p:58, s:"industry", roles:[
    ["transguard","Director (Board of Directors)","board","v"],
    ["emaar_development","Chairman","board","v"],
    ["emirates","Deputy President & Chief Commercial Officer","executive","v"]]},
  {id:"ali_mubarak_al", n:"Ali Mubarak Al Soori", t:2, p:58, s:"industry", roles:[
    ["emirates","Chief Procurement and Facilities Officer","executive","v"]]},
  {id:"ahmed_safa", n:"Ahmed Safa", t:2, p:46, s:"industry", roles:[
    ["emirates","Head of Engineering and MRO","executive","v"]]},
  {id:"badr_abbas", n:"Badr Abbas", t:2, p:58, s:"industry", roles:[
    ["emirates","Divisional Senior Vice President Emirates SkyCargo","executive","v"]]},
  {id:"mark_burtonwood", n:"Mark Burtonwood", t:2, p:58, s:"industry", roles:[
    ["emirates","Divisional Senior Vice President Group Safety and Network Operations","executive","v"]]},
  {id:"mostafa_karam", n:"Mostafa Karam", t:2, p:58, s:"industry", roles:[
    ["emirates","Divisional Senior Vice President Customer Affairs and Service Audit","executive","v"]]},
  {id:"yousuf_mohammad_ali", n:"Yousuf Mohammad Ali", t:2, p:58, s:"industry", roles:[
    ["emirates","Divisional Senior Vice President Group Procurement and Logistics","executive","v"]]},
  {id:"david_broz", n:"David Broz", t:2, p:58, s:"industry", roles:[
    ["emirates","Senior Vice President Aeropolitical and Airline Industry Affairs","executive","v"]]},
  {id:"devarajan_srinivasan", n:"Devarajan Srinivasan", t:2, p:58, s:"industry", roles:[
    ["emirates","Senior Vice President Facilities and Asset Management","executive","v"]]},
  {id:"mahmood_al_khaja", n:"Mahmood Al Khaja", t:2, p:58, s:"industry", roles:[
    ["emirates","Senior Vice President Material Management and Repairs","executive","v"]]},
  {id:"will_lofberg", n:"Will Lofberg", t:2, p:58, s:"industry", roles:[
    ["emirates","Senior Vice President International and Government Affairs","executive","v"]]},
  {id:"shahreyar_nawabi", n:"Shahreyar Nawabi", t:2, p:60, s:"industry", roles:[
    ["emirates_catering","Chief Executive Officer","executive","v"],
    ["emirates","Chief Executive Officer Emirates Flight Catering","executive","v"]]},
  {id:"mahmood_ameen", n:"Mahmood Ameen", t:2, p:58, s:"industry", roles:[
    ["emirates","Divisional Senior Vice President Engineering Projects and Aircraft Procurement","executive","v"]]},
  {id:"olivier_schwartz", n:"Olivier Schwartz", t:2, p:58, s:"industry", roles:[
    ["dpworld","Group Chief Legal Officer & General Counsel","executive","v"]]},
  {id:"smael_auam", n:"Smael Auam", t:2, p:58, s:"industry", roles:[
    ["dpworld","Group Chief People Officer","executive","v"]]},
  {id:"marwan_al_jassmi", n:"Marwan Al Jassmi", t:2, p:58, s:"industry", roles:[
    ["dpworld","Executive Vice President - People & Sustainability, DP World GCC","executive","v"]]},
  {id:"daniel_van_otterdijk", n:"Daniel Van Otterdijk", t:2, p:58, s:"industry", roles:[
    ["dpworld","Group Chief Communications & Government Relations Officer","executive","v"]]},
  {id:"faisal_arekat", n:"Faisal Arekat", t:2, p:58, s:"industry", roles:[
    ["dpworld","Group Company Secretary & Chief Governance Officer","executive","v"]]},
  {id:"saoud_alshaikh", n:"Saoud Alshaikh", t:2, p:46, s:"realestate", roles:[
    ["emaar","Group Head of Internal Audit","executive","v"]]},
  {id:"mohamed_al_matrooshi", n:"Mohamed Al Matrooshi", t:2, p:46, s:"realestate", roles:[
    ["emaar_malls_mgmt","Head of Emaar Malls & Entertainment","executive","v"],
    ["emaar","Head of Emaar Malls & Entertainment","executive","v"]]},
  {id:"mohammed_al_sahlawi", n:"Mohammed Al Sahlawi", t:2, p:46, s:"realestate", roles:[
    ["emaar_malls_mgmt","Head of Finance, Emaar Malls & Entertainment","executive","v"],
    ["emaar","Head of Finance, Emaar Malls Management","executive","v"]]},
  {id:"hakan_keskin", n:"Hakan Keskin", t:2, p:46, s:"realestate", roles:[
    ["emaar_hospitality","Head of Hospitality","executive","v"],
    ["emaar","Head of Hospitality, Emaar Hospitality Group","executive","v"]]},
  {id:"elie_dibo", n:"Elie Dibo", t:2, p:58, s:"realestate", roles:[
    ["emaar","Chief Financial Officer, Emaar Hospitality Group","executive","v"]]},
  {id:"ahmed_abdelaal", n:"Ahmed Abdelaal", t:2, p:60, s:"finance", roles:[
    ["mashreq","Group Chief Executive Officer","executive","v"]]},
  {id:"norman_tambach", n:"Norman Tambach", t:2, p:58, s:"finance", roles:[
    ["mashreq","Group Chief Financial Officer","executive","v"]]},
  {id:"anuratna_chadha", n:"Anuratna Chadha", t:2, p:58, s:"finance", roles:[
    ["mashreq","Group Chief Risk Officer","executive","v"]]},
  {id:"marouf_mohamed_shweikeh", n:"Marouf Mohamed Shweikeh", t:2, p:58, s:"finance", roles:[
    ["mashreq","Group General Counsel","executive","v"]]},
  {id:"mohamed_abdel_razek", n:"Mohamed Abdel Razek", t:2, p:46, s:"finance", roles:[
    ["lst_sukoon","Vice Chairman","board","v"],
    ["mashreq","Group Head of Technology, Transformation & Information","executive","v"]]},
  {id:"vivek_batra", n:"Vivek Batra", t:2, p:46, s:"finance", roles:[
    ["mashreq","Global Head of Transaction Banking","executive","v"]]},
  {id:"jyothi_bathula", n:"Jyothi Bathula", t:2, p:60, s:"finance", roles:[
    ["mashreq","Global Head of Mashreq Global Network (MGN) & Managing Director of MGN India","executive","v"]]},
  {id:"ahmad_al_khallafi", n:"Ahmad Al Khallafi", t:2, p:52, s:"finance", roles:[
    ["mashreq","Director (Board of Directors)","board","v"]]},
  {id:"saeed_saif_al", n:"Saeed Saif Al Ghurair", t:2, p:52, s:"finance", roles:[
    ["mashreq","Director (Board of Directors)","board","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"rashed_saif_ahmed", n:"Rashed Saif Ahmed Al Ghurair", t:2, p:52, s:"finance", roles:[
    ["mashreq","Director (Board of Directors)","board","v"]]},
  {id:"mariam_ghobash", n:"Mariam Ghobash", t:2, p:52, s:"finance", roles:[
    ["mashreq","Director (Board of Directors)","board","v"]]},
  {id:"john_iossifidis", n:"John Iossifidis", t:2, p:52, s:"finance", roles:[
    ["al_ghurair_dev","Group Chief Executive Officer, Al Ghurair Group","executive","v"],
    ["mashreq","Director (Board of Directors)","board","v"]]},
  {id:"iyad_malas", n:"Iyad Malas", t:2, p:52, s:"finance", roles:[
    ["lst_ncc","Board Member","board","v"],
    ["alghurair","Group Chief Executive Officer","executive","v"],
    ["mashreq","Director (Board of Directors)","board","v"],
    ["maf","Non-Executive Director","board","v"]]},
  {id:"saleem_alblooshi", n:"Saleem Alblooshi", t:2, p:58, s:"comm", roles:[
    ["du","Chief Technology Officer","executive","v"]]},
  {id:"kais_ben_hamida", n:"Kais Ben Hamida", t:2, p:58, s:"comm", roles:[
    ["du","Chief Financial Officer","executive","v"]]},
  {id:"jasim_alawadi", n:"Jasim AlAwadi", t:2, p:58, s:"comm", roles:[
    ["du","Chief ICT Officer","executive","v"]]},
  {id:"karim_benkirane", n:"Karim Benkirane", t:2, p:58, s:"comm", roles:[
    ["du","Chief Commercial Officer","executive","v"]]},
  {id:"hanan_ahmad", n:"Hanan Ahmad", t:2, p:58, s:"comm", roles:[
    ["du","Chief Regulatory & Shared Services Officer","executive","v"]]},
  {id:"diego_camberos", n:"Diego Camberos", t:2, p:58, s:"comm", roles:[
    ["du","Chief Customer & Channels Officer","executive","v"]]},
  {id:"dimitris_lioulias", n:"Dimitris Lioulias", t:2, p:58, s:"comm", roles:[
    ["du","Chief Strategy & AI Officer","executive","v"]]},
  {id:"amna_alakraf", n:"Amna AlAkraf", t:2, p:58, s:"comm", roles:[
    ["du","Chief Internal Audit","executive","v"]]},
  {id:"fatema_al_afeefi", n:"Fatema Al Afeefi", t:2, p:58, s:"comm", roles:[
    ["du","Chief People & Impact Officer","executive","v"]]},
  {id:"justin_shields", n:"Justin Shields", t:2, p:58, s:"comm", roles:[
    ["du","Chief Information Officer","executive","v"]]},
  {id:"malek_al_malek", n:"Malek Al Malek", t:2, p:62, s:"comm", roles:[
    ["dubai_retail","Group Chief Executive Officer - Dubai Holding Asset Management","executive","v"],
    ["dubai_asset_mgmt","Group CEO","executive","v"],
    ["dubai_residential","Chairman, Investment Committee (Group CEO, Dubai Holding Asset Management)","board","v"],
    ["dhcc","Chairman","board","v"],
    ["tecom","Chairman","board","v"],
    ["du","Chairman (Independent Non-Executive)","board","v"],
    ["dubaiholding","Group CEO, Dubai Holding Asset Management","executive","v"]]},
  {id:"ahmad_julfar", n:"Ahmad Julfar", t:2, p:62, s:"comm", roles:[
    ["lst_unioncoop","Deputy Chairman","board","v"],
    ["cbd","Chairman","board","v"],
    ["du","Vice Chairman (Non-Executive)","board","v"]]},
  {id:"abdulla_al_basti", n:"Abdulla Al Basti", t:2, p:52, s:"comm", roles:[
    ["execco","Secretary General","executive","v"],
    ["du","Board Member (Independent Non-Executive)","board","v"]]},
  {id:"abdulla_belhoul", n:"Abdulla Belhoul", t:2, p:52, s:"comm", roles:[
    ["insead","Executive Development Programme","alumni","v"],
    ["tecom","Chief Executive Officer","executive","v"],
    ["du","Board Member (Independent Non-Executive)","board","v"]]},
  {id:"wesam_lootah", n:"Wesam Lootah", t:2, p:52, s:"comm", roles:[
    ["borse_dubai","Board Member, Dubai Financial Market","board","ns"],
    ["dfm","Board Member","board","v"],
    ["du","Board Member (Independent Non-Executive)","board","v"]]},
  {id:"khalifa_almheiri", n:"Khalifa AlMheiri", t:2, p:52, s:"comm", roles:[
    ["du","Board Member (Independent Non-Executive)","board","v"]]},
  {id:"ziad_galadari", n:"Ziad Galadari", t:2, p:52, s:"comm", roles:[
    ["du","Board Member (Non-Executive)","board","v"]]},
  {id:"serkan_okandan", n:"Serkan Okandan", t:2, p:52, s:"comm", roles:[
    ["du","Board Member (Independent Non-Executive)","board","v"]]},
  {id:"hassa_balouma", n:"Hassa Balouma", t:2, p:52, s:"comm", roles:[
    ["du","Board Member (Independent Non-Executive)","board","v"]]},
  {id:"matar_alblooshi", n:"Matar AlBlooshi", t:2, p:52, s:"comm", roles:[
    ["lst_airarabia","Board Member","board","v"],
    ["du","Board Member (Independent Non-Executive)","board","v"]]},
  {id:"khawla_al_mehairi", n:"Khawla Al Mehairi", t:2, p:58, s:"utilities", roles:[
    ["dewa","Executive Vice President of Strategy and Government Communications","executive","v"]]},
  {id:"maryam_al_mutaiwei", n:"Maryam Al-Mutaiwei", t:2, p:58, s:"utilities", roles:[
    ["dewa","Vice President of Human Resources","executive","v"]]},
  {id:"amal_koshak", n:"Amal Koshak", t:2, p:58, s:"utilities", roles:[
    ["dewa","Vice President of Marketing and Corporate Communications","executive","v"]]},
  {id:"nasser_lootah", n:"Nasser Lootah", t:2, p:58, s:"utilities", roles:[
    ["empower","Board Member","board","ns"],
    ["dewa","Executive Vice President of Generation (Power & Water)","executive","v"]]},
  {id:"hussain_lootah", n:"Hussain Lootah", t:2, p:58, s:"utilities", roles:[
    ["empower","Board Member","board","ns"],
    ["dewa","Executive Vice President of Transmission (Power)","executive","v"],
    ["enoc","Board Member","board","v"]]},
  {id:"waleed_bin_salman", n:"Waleed Bin Salman", t:2, p:58, s:"utilities", roles:[
    ["dewa","Executive Vice President of Business Development and Excellence","executive","v"]]},
  {id:"ali_al_muwaijei", n:"Ali Al Muwaijei", t:2, p:58, s:"utilities", roles:[
    ["dewa","Vice President of Governance, Compliance and Agility","executive","v"]]},
  {id:"dr_yousef_al", n:"Dr Yousef Al Akraf", t:2, p:58, s:"utilities", roles:[
    ["dewa","Executive Vice President of Business Support and Human Resources","executive","v"]]},
  {id:"rashid_bin_humaidan", n:"Rashid Bin Humaidan", t:2, p:58, s:"utilities", roles:[
    ["dewa","Executive Vice President of Distribution Power","executive","v"]]},
  {id:"ziad_chalhoub", n:"Ziad Chalhoub", t:2, p:58, s:"conglomerate", roles:[
    ["maf","Chief Financial Officer","executive","v"]]},
  {id:"amina_taher", n:"Amina Taher", t:2, p:58, s:"conglomerate", roles:[
    ["maf","Chief Brand and Communications Officer","executive","v"]]},
  {id:"hassan_basil_hassan", n:"Hassan Basil Hassan", t:2, p:58, s:"conglomerate", roles:[
    ["maf","Chief Legal Officer","executive","v"]]},
  {id:"saeed_almadani", n:"Saeed Almadani", t:2, p:58, s:"conglomerate", roles:[
    ["maf","Chief Audit, Risk & Compliance Officer","executive","v"]]},
  {id:"elham_al_qasim", n:"Elham Al Qasim", t:2, p:58, s:"conglomerate", roles:[
    ["lst_alramz","Board Member","board","v"],
    ["maf","Chief Data & AI Officer","executive","v"]]},
  {id:"ahmed_el_shamy", n:"Ahmed El Shamy", t:2, p:60, s:"conglomerate", roles:[
    ["maf","Chief Executive Officer - Development","executive","v"]]},
  {id:"khalifa_bin_braik", n:"Khalifa Bin Braik", t:2, p:60, s:"conglomerate", roles:[
    ["maf","Chief Executive Officer - Asset Management","executive","v"]]},
  {id:"ignace_lahoud", n:"Ignace Lahoud", t:2, p:60, s:"conglomerate", roles:[
    ["vox_cinemas","Chief Executive Officer - Majid Al Futtaim Entertainment","executive","ns"],
    ["maf","Chief Executive Officer - Entertainment & Lifestyle","executive","v"]]},
  {id:"hamed_kazim", n:"Hamed Kazim", t:2, p:52, s:"conglomerate", roles:[
    ["maf","Non-Executive Director","board","v"]]},
  {id:"zein_abdalla", n:"Zein Abdalla", t:2, p:52, s:"conglomerate", roles:[
    ["maf","Non-Executive Director","board","v"]]},
  {id:"robert_booth", n:"Robert Booth", t:2, p:52, s:"conglomerate", roles:[
    ["maf","Non-Executive Director","board","v"]]},
  {id:"khalid_al_malik", n:"Khalid Al Malik", t:2, p:60, s:"sovereign", roles:[
    ["dubai_properties","CEO, Dubai Holding Real Estate (parent of Dubai Properties); Managing Director, Dubai Holding","executive","v"],
    ["dh_investments","Group Managing Director","executive","v"],
    ["dhre","Chief Executive Officer of Dubai Holding Real Estate","executive","v"],
    ["dubai_properties","Acting Group Chief Executive Officer (pre-DHRE role, 2014)","executive","ns","former:until 2015"],
    ["meraas","Chief Executive Officer - Dubai Holding Real Estate (Meraas brand)","executive","ns"],
    ["dubaiholding","Managing Director, Dubai Holding; CEO, Dubai Holding Real Estate","executive","v"]]},
  {id:"aldrin_sequeira", n:"Aldrin Sequeira", t:2, p:58, s:"sovereign", roles:[
    ["dhre","Group Head of Internal Audit","executive","ns"],
    ["dubaiholding","Group Chief Internal Audit Officer","executive","v"]]},
  {id:"edward_sunna", n:"Edward Sunna", t:2, p:58, s:"sovereign", roles:[
    ["dhre","Group Chief Legal Officer","executive","v"],
    ["dubaiholding","Group Chief Legal Officer","executive","v"]]},
  {id:"fatma_hussain", n:"Fatma Hussain", t:2, p:58, s:"sovereign", roles:[
    ["dhre","Group Chief People Officer","executive","ns"],
    ["tecom","Director","board","ns"],
    ["dubaiholding","Group Chief People Officer","executive","v"]]},
  {id:"huda_buhumaid", n:"Huda Buhumaid", t:2, p:58, s:"sovereign", roles:[
    ["dhre","Group Chief Impact Officer","executive","ns"],
    ["dubaiholding","Group Chief Impact Officer","executive","v"]]},
  {id:"oliver_skagerlind", n:"Oliver Skagerlind", t:2, p:58, s:"sovereign", roles:[
    ["dhre","Group Chief Technology Officer","executive","ns"],
    ["dubaiholding","Group Chief Technology Officer","executive","v"]]},
  {id:"sharjil_anwar", n:"Sharjil Anwar", t:2, p:58, s:"sovereign", roles:[
    ["dhre","Group Chief Financial Officer","executive","v"],
    ["dubaiholding","Group Chief Financial Officer","executive","v"]]},
  {id:"fernando_eiroa", n:"Fernando Eiroa", t:2, p:58, s:"sovereign", roles:[
    ["dh_entertainment","Chief Executive Officer","executive","v"],
    ["dubaiholding","CEO, Dubai Holding Entertainment","executive","v"]]},
  {id:"francis_giani", n:"Francis Giani", t:2, p:58, s:"sovereign", roles:[
    ["dh_community_mgmt","Chief Executive Officer","executive","v"],
    ["dhre","Chief Executive Officer - Dubai Holding Community Management","executive","v"],
    ["dubaiholding","CEO, Dubai Holding Community Management","executive","v"]]},
  {id:"alex_davies", n:"Alex Davies", t:2, p:60, s:"realestate", roles:[
    ["nakheel","Chief Executive Officer, Ejadah Asset Management","executive","v"]]},
  {id:"zuber_dehgamia", n:"Zuber Dehgamia", t:2, p:58, s:"realestate", roles:[
    ["dubai_residential","Board Member","board","v"],
    ["nakheel","Chief Financial Officer, Dubai Holding Real Estate","executive","v"]]},
  {id:"mariam_juma", n:"Mariam Juma", t:2, p:58, s:"realestate", roles:[
    ["nakheel","Chief Operating Officer, Dubai Holding Real Estate","executive","v"]]},
  {id:"manoj_nair", n:"Manoj Nair", t:2, p:46, s:"realestate", roles:[
    ["nakheel","Head of Governance, Risk & Compliance, Dubai Holding Real Estate","executive","v"]]},
  {id:"mohammed_al_habbai", n:"Mohammed Al Habbai", t:2, p:58, s:"realestate", roles:[
    ["nakheel","Chief Real Estate Officer, Dubai Holding Real Estate","executive","v"]]},
  {id:"anuradha_harish", n:"Anuradha Harish", t:2, p:58, s:"realestate", roles:[
    ["dubai_residential","Board Member","board","v"],
    ["nakheel","Chief Commercial Officer, Dubai Holding Real Estate","executive","v"]]},
  {id:"osama_abouelenain", n:"Osama Abouelenain", t:2, p:58, s:"realestate", roles:[
    ["nakheel","Chief Development Officer, Dubai Holding Real Estate","executive","v"]]},
  {id:"osama_sabboubeh", n:"Osama Sabboubeh", t:2, p:58, s:"realestate", roles:[
    ["nakheel","Chief Project Delivery Officer, Dubai Holding Real Estate","executive","v"]]},
  {id:"ian_simmonds", n:"Ian Simmonds", t:2, p:58, s:"realestate", roles:[
    ["nakheel","Chief Contract and Procurement Officer, Dubai Holding Real Estate","executive","v"]]},
  {id:"claudia_stephens", n:"Claudia Stephens", t:2, p:46, s:"realestate", roles:[
    ["nakheel","Head of Legal and Lead Construction Lawyer, Dubai Holding Real Estate","executive","v"]]},
  {id:"ahmad_abdulbaqi", n:"Ahmad Abdulbaqi", t:2, p:46, s:"realestate", roles:[
    ["nakheel","Head of Security, Dubai Holding Real Estate","executive","v"]]},
  {id:"ali_sajwani", n:"Ali Sajwani", t:2, p:60, s:"realestate", roles:[
    ["damac","Managing Director","executive","v"]]},
  {id:"amira_sajwani", n:"Amira Sajwani", t:2, p:60, s:"realestate", roles:[
    ["prypco","Founder & CEO","executive","v"],
    ["damac","Managing Director","executive","v"]]},
  {id:"abbas_sajwani", n:"Abbas Sajwani", t:2, p:52, s:"realestate", roles:[
    ["ahs_properties","Founder and CEO","executive","v"],
    ["damac","Board Member","board","v"]]},
  {id:"sofyan_khatib", n:"Sofyan Khatib", t:2, p:58, s:"realestate", roles:[
    ["damac","Group Director","executive","v"]]},
  {id:"sandip_bhatt", n:"Sandip Bhatt", t:2, p:58, s:"realestate", roles:[
    ["damac","Chief Investment Officer","executive","v"]]},
  {id:"mp_john", n:"MP John", t:2, p:58, s:"realestate", roles:[
    ["damac","Chief Human Capital Officer","executive","v"]]},
  {id:"mohammed_tahaineh", n:"Mohammed Tahaineh", t:2, p:46, s:"realestate", roles:[
    ["damac","General Manager - Projects","executive","v"]]},
  {id:"francois_oberholzer", n:"Francois Oberholzer", t:2, p:58, s:"industry", roles:[
    ["flydubai","Chief Financial Officer","executive","v"]]},
  {id:"mick_hills", n:"Mick Hills", t:2, p:58, s:"industry", roles:[
    ["flydubai","Chief Operating Officer","executive","v"]]},
  {id:"khalid_alhumaidan", n:"Khalid Alhumaidan", t:2, p:58, s:"industry", roles:[
    ["flydubai","Senior Vice President of Compliance, Safety & Sustainability","executive","v"]]},
  {id:"daniel_kerrison", n:"Daniel Kerrison", t:2, p:58, s:"industry", roles:[
    ["flydubai","Senior Vice President of Inflight Operations","executive","v"]]},
  {id:"ahmad_bin_huzaim", n:"Ahmad Bin Huzaim", t:2, p:58, s:"industry", roles:[
    ["flydubai","Senior Vice President, Flight Operations","executive","v"]]},
  {id:"andrew_glover", n:"Andrew Glover", t:2, p:58, s:"industry", roles:[
    ["flydubai","Senior Vice President, Engineering and Maintenance","executive","v"]]},
  {id:"sudhir_sreedharan", n:"Sudhir Sreedharan", t:2, p:58, s:"industry", roles:[
    ["flydubai","Divisional Senior Vice President of Commercial Operations","executive","v"]]},
  {id:"abdulfattah_sharaf", n:"Abdulfattah Sharaf", t:2, p:52, s:"finance", roles:[
    ["difc","Board Member (DIFC Higher Board)","board","v"]]},
  {id:"wayne_martin", n:"Wayne Martin", t:2, p:52, s:"finance", roles:[
    ["difc","Board Member (DIFC Higher Board)","board","v"]]},
  {id:"arshad_ghafur", n:"Arshad Ghafur", t:2, p:52, s:"finance", roles:[
    ["difc","Board Member (DIFC Higher Board)","board","v"]]},
  {id:"abdulla_j_m", n:"Abdulla J M Kalban", t:2, p:52, s:"finance", roles:[
    ["dubal","Vice Chairman","board","ns"],
    ["difc","Board Member (DIFC Authority Board of Directors)","board","v"],
    ["ega","Managing Director","executive","v"]]},
  {id:"salem_al_sharhan", n:"Salem Al Sharhan", t:2, p:52, s:"finance", roles:[
    ["difc","Board Member (DIFC Authority Board of Directors)","board","v"]]},
  {id:"khalfan_belhoul", n:"Khalfan Belhoul", t:2, p:52, s:"finance", roles:[
    ["hbmsu","Board of Trustees Member","board","ns"],
    ["dubai_sports_council","Vice Chairman","board","v"],
    ["dubai_future_fdn","Chief Executive Officer","executive","v"],
    ["difc","Board Member (DIFC Authority Board of Directors)","board","v"]]},
  {id:"abdullah_salim_al", n:"Abdullah Salim Al Turifi Al Shamsi", t:2, p:52, s:"finance", roles:[
    ["difc","Board Member (DIFC Authority Board of Directors)","board","v"]]},
  {id:"ahmad_bin_hassan", n:"Ahmad Bin Hassan Al Shaikh", t:2, p:52, s:"finance", roles:[
    ["difc","Board Member (DIFC Authority Board of Directors)","board","v"]]},
  {id:"arif_amiri", n:"Arif Amiri", t:2, p:60, s:"finance", roles:[
    ["difc","Chief Executive Officer at DIFC Authority","executive","v"]]},
  {id:"alya_alzarouni", n:"Alya AlZarouni", t:2, p:58, s:"finance", roles:[
    ["lst_ufc","Board Member","board","v"],
    ["difc","Chief Operating Officer at DIFC Authority","executive","v"]]},
  {id:"amar_tahilani", n:"Amar Tahilani", t:2, p:58, s:"finance", roles:[
    ["difc","Chief Development and Projects Officer at DIFC Investments Ltd.","executive","v"]]},
  {id:"jacques_visser", n:"Jacques Visser", t:2, p:58, s:"finance", roles:[
    ["difc","Chief Legal Officer at DIFC Authority","executive","v"]]},
  {id:"saleh_al_akrabi", n:"Saleh Al Akrabi", t:2, p:58, s:"finance", roles:[
    ["difc","Chief Real Estate Officer at DIFC Investments Ltd.","executive","v"]]},
  {id:"salmaan_jaffery", n:"Salmaan Jaffery", t:2, p:58, s:"finance", roles:[
    ["difc","Chief Business Development Officer at DIFC Authority","executive","v"]]},
  {id:"yazan_mohamad_al", n:"Yazan Mohamad Al Nasser", t:2, p:58, s:"finance", roles:[
    ["difc","Chief Financial & Risk Officer at DIFC Authority","executive","v"]]},
  {id:"jaber_humaid_al", n:"Jaber Humaid Al Suwaidi", t:2, p:58, s:"finance", roles:[
    ["difc","Senior Vice President & Registrar of Real Property – Regulatory, DIFC Authority","executive","v"]]},
  {id:"khalid_mohamed_al", n:"Khalid Mohamed Al Zarouni", t:2, p:58, s:"finance", roles:[
    ["difc","Senior Vice President & Registrar of Companies – Regulatory, DIFC Authority","executive","v"]]},
  {id:"madeya_alktebi", n:"Madeya Alktebi", t:2, p:58, s:"finance", roles:[
    ["difc","Senior Vice President – Human Resources at DIFC Authority","executive","v"]]},
  {id:"mahmoud_nsouli", n:"Mahmoud Nsouli", t:2, p:58, s:"finance", roles:[
    ["difc","Senior Vice President - Marketing & Corporate Communications at DIFC Authority","executive","v"]]},
  {id:"mohammad_yousuf_al", n:"Mohammad Yousuf Al Najjar", t:2, p:58, s:"finance", roles:[
    ["difc","Senior Vice President - Development and Projects, Property Development, DIFC Investments Ltd.","executive","v"]]},
  {id:"ali_al_bwardy", n:"Ali Al Bwardy", t:2, p:62, s:"consumer_stap", roles:[
    ["albwardy_invest","Chairman","board","v"],
    ["spinneys","Chairman","board","v"]]},
  {id:"sunil_kumar", n:"Sunil Kumar", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_sukoontakafl","Head of Finance & Accounts","executive","v"],
    ["spinneys","Chief Executive Officer","executive","v"]]},
  {id:"dr_ali_saeed", n:"Dr. Ali Saeed Bin Harmal Aldhaheri", t:2, p:62, s:"health", roles:[
    ["lst_watania","Chairman of the Board of Directors","board","v"],
    ["lst_amanat","Chairman","board","v"]]},
  {id:"abdulla_mohammed_alhosani", n:"Abdulla Mohammed Alhosani", t:2, p:62, s:"health", roles:[
    ["lst_amanat","Vice Chairman","board","v"]]},
  {id:"h_e_dhafer", n:"H.E. Dhafer Sahmi Al Ahbabi", t:2, p:52, s:"health", roles:[
    ["lst_alramz","Chairman","board","v"],
    ["lst_amanat","Board Director","board","v"]]},
  {id:"sara_khalil_nooruddin", n:"Sara Khalil Nooruddin", t:2, p:52, s:"health", roles:[
    ["lst_amanat","Board Director","board","v"]]},
  {id:"omran_mohammedsaleh_alkhoori", n:"Omran Mohammedsaleh Alkhoori", t:2, p:52, s:"health", roles:[
    ["aman_insurance","Board Member","board","ns"],
    ["lst_amanat","Board Director","board","v"]]},
  {id:"john_ireland", n:"John Ireland", t:2, p:60, s:"health", roles:[
    ["lst_amanat","Chief Executive Officer","executive","v"]]},
  {id:"shadi_malak", n:"Shadi Malak", t:2, p:62, s:"industry", roles:[
    ["lst_armx","Chairman","board","v"]]},
  {id:"benjamin_demoge", n:"Benjamin Demoge", t:2, p:62, s:"industry", roles:[
    ["lst_armx","Vice Chairman","board","v"]]},
  {id:"antonoaldo_neves", n:"Antonoaldo Neves", t:2, p:52, s:"industry", roles:[
    ["lst_armx","Board Member","board","v"]]},
  {id:"elaine_kerr", n:"Elaine Kerr", t:2, p:52, s:"industry", roles:[
    ["lst_armx","Board Member","board","v"]]},
  {id:"ioannis_karadimitris", n:"Ioannis Karadimitris", t:2, p:52, s:"industry", roles:[
    ["lst_armx","Board Member","board","v"]]},
  {id:"mohammed_alblooshi", n:"Mohammed Alblooshi", t:2, p:52, s:"industry", roles:[
    ["lst_armx","Board Member","board","v"]]},
  {id:"reem_aldarwish", n:"Reem Aldarwish", t:2, p:52, s:"industry", roles:[
    ["lst_armx","Board Member","board","v"]]},
  {id:"renzo_calambrogio", n:"Renzo Calambrogio", t:2, p:52, s:"industry", roles:[
    ["lst_armx","Board Member","board","v"]]},
  {id:"yves_delmas", n:"Yves Delmas", t:2, p:52, s:"industry", roles:[
    ["lst_armx","Board Member","board","v"]]},
  {id:"amadou_diallo", n:"Amadou Diallo", t:2, p:60, s:"industry", roles:[
    ["lst_armx","Group Chief Executive Officer","executive","v"]]},
  {id:"nicolas_sibuet", n:"Nicolas Sibuet", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Chief Financial and Corporate Development Officer","executive","v"]]},
  {id:"lubna_shebli", n:"Lubna Shebli", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Vice President - Finance","executive","v"]]},
  {id:"faysal_el_hajjami", n:"Faysal El Hajjami", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Chief Commercial Officer","executive","v"]]},
  {id:"alaa_saoudi", n:"Alaa Saoudi", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Chief Operating Officer - Express","executive","v"]]},
  {id:"tim_martin", n:"Tim Martin", t:2, p:60, s:"industry", roles:[
    ["lst_armx","Regional CEO - West","executive","v"]]},
  {id:"ayed_tadros", n:"Ayed Tadros", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Chief Legal Officer","executive","v"]]},
  {id:"chantal_schoombie", n:"Chantal Schoombie", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Chief HR Officer","executive","v"]]},
  {id:"francoise_russo", n:"Francoise Russo", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Chief Technology Officer","executive","v"]]},
  {id:"abbas_panju", n:"Abbas Panju", t:2, p:60, s:"industry", roles:[
    ["lst_armx","Regional CEO - GCC and India","executive","v"]]},
  {id:"archer_fu", n:"Archer Fu", t:2, p:60, s:"industry", roles:[
    ["lst_armx","Regional CEO - East","executive","v"]]},
  {id:"hussam_al_baraqouni", n:"Hussam Al-Baraqouni", t:2, p:60, s:"industry", roles:[
    ["lst_armx","Regional CEO - META","executive","v"]]},
  {id:"mohammad_alhajji", n:"Mohammad Alhajji", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Chief Audit Officer","executive","v"]]},
  {id:"fadi_azzi", n:"Fadi Azzi", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Senior Director - Contract Logistics","executive","v"]]},
  {id:"nizar_zouhairi", n:"Nizar Zouhairi", t:2, p:58, s:"industry", roles:[
    ["lst_armx","Vice President - Freight","executive","v"]]},
  {id:"abdulrahman_ghanem_a", n:"Abdulrahman Ghanem A. Al Mutaiwee", t:2, p:62, s:"conglomerate", roles:[
    ["dubaiinv","Chairman","board","v"]]},
  {id:"khalid_jassim_mohamed", n:"Khalid Jassim Mohamed Bin Kalban", t:2, p:62, s:"conglomerate", roles:[
    ["dip","Chairman","board","v"],
    ["lst_ngi","Vice Chairman","board","v"],
    ["dubaiinv","Vice Chairman and Chief Executive Officer","executive","v"]]},
  {id:"ali_fardan_ali", n:"Ali Fardan Ali Al Fardan", t:2, p:52, s:"conglomerate", roles:[
    ["lst_ngi","Board Member","board","v"],
    ["cbd","Board Member","board","v"],
    ["dubaiinv","Board Member","board","v"]]},
  {id:"mohamed_saif_darwish", n:"Mohamed Saif Darwish Ahmed Al Ketbi", t:2, p:52, s:"conglomerate", roles:[
    ["lst_ngi","Board Member","board","v"],
    ["dubaiinv","Board Member","board","v"]]},
  {id:"khaled_mohammad_ali", n:"Khaled Mohammad Ali Al Kamda", t:2, p:52, s:"conglomerate", roles:[
    ["dubaiinv","Board Member","board","v"]]},
  {id:"hussain_nasser_ahmed", n:"Hussain Nasser Ahmed Lootah", t:2, p:52, s:"conglomerate", roles:[
    ["dubaiinv","Board Member","board","v"]]},
  {id:"ahmed_salem_abdulla", n:"Ahmed Salem Abdulla Salem Alhosani", t:2, p:52, s:"conglomerate", roles:[
    ["lst_upp","Board Member","board","v"],
    ["dubaiinv","Board Member","board","v"]]},
  {id:"hind_abdulrahman_alali", n:"Hind Abdulrahman AlAli", t:2, p:52, s:"conglomerate", roles:[
    ["lst_ngi","Board Member","board","v"],
    ["dubai_refreshment","Board Member","board","v"],
    ["dubaiinv","Board Member","board","v"]]},
  {id:"faisal_abdulaziz_alshaikh", n:"Faisal Abdulaziz Alshaikh Mohamed Alkhazraji", t:2, p:52, s:"conglomerate", roles:[
    ["dubaiinv","Board Member","board","v"]]},
  {id:"abdullah_ali_obaid", n:"Abdullah Ali Obaid Al Hamli", t:2, p:62, s:"realestate", roles:[
    ["lst_deyaar","Chairman","board","v"]]},
  {id:"hamad_buamim", n:"Hamad Buamim", t:2, p:62, s:"realestate", roles:[
    ["lst_deyaar","Vice Chairman","board","v"]]},
  {id:"rashid_hasan_al", n:"Rashid Hasan Al Dabboos", t:2, p:52, s:"realestate", roles:[
    ["lst_deyaar","Board Member","board","v"]]},
  {id:"mohamed_al_sharif", n:"Mohamed Al Sharif", t:2, p:52, s:"realestate", roles:[
    ["lst_deyaar","Board Member","board","v"]]},
  {id:"adnan_chilwan", n:"Adnan Chilwan", t:2, p:52, s:"realestate", roles:[
    ["lst_deyaar","Board Member","board","v"]]},
  {id:"maryam_bin_fares", n:"Maryam Bin Fares", t:2, p:52, s:"realestate", roles:[
    ["lst_deyaar","Board Member","board","v"]]},
  {id:"saeed_al_qatami", n:"Saeed Al Qatami", t:2, p:60, s:"realestate", roles:[
    ["lst_deyaar","Chief Executive Officer","executive","v"]]},
  {id:"bassam_el_ghawi", n:"Bassam El Ghawi", t:2, p:58, s:"realestate", roles:[
    ["lst_deyaar","Chief Financial Officer","executive","v"]]},
  {id:"amer_al_zubi", n:"Amer Al Zubi", t:2, p:58, s:"realestate", roles:[
    ["lst_deyaar","General Counsel","executive","v"]]},
  {id:"hamdan_al_kaitoob", n:"Hamdan Al Kaitoob", t:2, p:58, s:"realestate", roles:[
    ["lst_deyaar","Senior Vice President - Sales & Marketing","executive","v"]]},
  {id:"selim_el_zein", n:"Selim El Zein", t:2, p:58, s:"realestate", roles:[
    ["lst_deyaar","Vice President - Asset Management & Hospitality","executive","v"]]},
  {id:"hesham_shawa", n:"Hesham Shawa", t:2, p:58, s:"realestate", roles:[
    ["lst_deyaar","Chief Audit Executive","executive","v"]]},
  {id:"ali_sharif_al", n:"Ali Sharif Al Marzooqi", t:2, p:58, s:"realestate", roles:[
    ["lst_deyaar","Vice President - Property & Community Management","executive","v"]]},
  {id:"mubarik_hussain", n:"Mubarik Hussain", t:2, p:58, s:"realestate", roles:[
    ["lst_deyaar","Vice President - Information Technology","executive","v"]]},
  {id:"abdulmuhsen_ibrahim_kalbat", n:"Abdulmuhsen Ibrahim Kalbat", t:2, p:62, s:"industry", roles:[
    ["lst_salik","Vice Chairman","board","v"]]},
  {id:"h_e_mohammed", n:"H.E. Mohammed Abdulla Lengawi", t:2, p:52, s:"industry", roles:[
    ["dcaa","Director General","executive","v"],
    ["lst_salik","Board Member","board","v"]]},
  {id:"faisal_bin_juma", n:"Faisal Bin Juma Belhoul", t:2, p:52, s:"industry", roles:[
    ["lst_salik","Board Member","board","v"]]},
  {id:"moaza_saeed_al", n:"Moaza Saeed Al Marri", t:2, p:52, s:"industry", roles:[
    ["borse_dubai","Board Member, Dubai Financial Market","board","ns"],
    ["rta","Member Board of Executive Directors","board","v"],
    ["dfm","Board Member","board","v"],
    ["lst_salik","Board Member","board","v"]]},
  {id:"abdulla_ali_al", n:"Abdulla Ali Al Madani", t:2, p:52, s:"industry", roles:[
    ["lst_salik","Board Member","board","v"]]},
  {id:"sabah_salem_al", n:"Sabah Salem Al Shamsi", t:2, p:52, s:"industry", roles:[
    ["lst_salik","Board Member","board","v"]]},
  {id:"ibrahim_sultan_al", n:"Ibrahim Sultan Al Haddad", t:2, p:60, s:"industry", roles:[
    ["lst_salik","Chief Executive Officer","executive","v"]]},
  {id:"maged_ibrahim", n:"Maged Ibrahim", t:2, p:58, s:"industry", roles:[
    ["lst_salik","Chief Financial Officer","executive","v"]]},
  {id:"tariq_ismail_mohammed", n:"Tariq Ismail Mohammed", t:2, p:58, s:"industry", roles:[
    ["lst_salik","Chief Technology Officer","executive","v"]]},
  {id:"anwar_el_khatib", n:"Anwar El Khatib", t:2, p:58, s:"industry", roles:[
    ["lst_salik","Chief Legal Counsel","executive","v"]]},
  {id:"tariq_al_mutawa", n:"Tariq Al Mutawa", t:2, p:58, s:"industry", roles:[
    ["lst_salik","Director – Support Services","executive","v"]]},
  {id:"wassim_el_hayek", n:"Wassim El Hayek", t:2, p:58, s:"industry", roles:[
    ["lst_salik","Head – Investor Relations","executive","v"]]},
  {id:"jad_ziad_deaibes", n:"Jad Ziad Deaibes", t:2, p:58, s:"industry", roles:[
    ["lst_salik","Board Secretary","executive","v"]]},
  {id:"ahmed_hashem_bahrozyan", n:"Ahmed Hashem Bahrozyan", t:2, p:62, s:"industry", roles:[
    ["rta","Member Board of Executive Directors and CEO Public Transport Agency","executive","v"],
    ["lst_parkin","Chairman","board","v"]]},
  {id:"eng_ahmed_hasan", n:"Eng. Ahmed Hasan Mahboub", t:2, p:62, s:"industry", roles:[
    ["lst_parkin","Vice Chairman","board","v"]]},
  {id:"eng_muna_abdulrahman", n:"Eng. Muna Abdulrahman Alosaimi", t:2, p:52, s:"industry", roles:[
    ["rta","Member Board of Executive Directors","board","v"],
    ["lst_parkin","Board Member","board","v"]]},
  {id:"eng_nasser_hamad", n:"Eng. Nasser Hamad Abushahab", t:2, p:52, s:"industry", roles:[
    ["lst_parkin","Board Member","board","v"]]},
  {id:"mona_mohammad_bajman", n:"Mona Mohammad Bajman", t:2, p:52, s:"industry", roles:[
    ["lst_parkin","Board Member","board","v"]]},
  {id:"alunood_thabit_alameri", n:"Alunood Thabit Alameri", t:2, p:52, s:"industry", roles:[
    ["lst_parkin","Board Member","board","v"]]},
  {id:"eng_mohamed_abdulla", n:"Eng. Mohamed Abdulla Al Ali", t:2, p:60, s:"industry", roles:[
    ["lst_parkin","Chief Executive Officer","executive","v"]]},
  {id:"khattab_abu_qaoud", n:"Khattab Abu Qaoud", t:2, p:58, s:"industry", roles:[
    ["lst_parkin","Chief Financial Officer","executive","v"]]},
  {id:"eng_osama_hashim", n:"Eng. Osama Hashim Alsafi", t:2, p:58, s:"industry", roles:[
    ["lst_parkin","Chief Operating Officer","executive","v"]]},
  {id:"eng_talal_juma", n:"Eng. Talal Juma Alajmi", t:2, p:58, s:"industry", roles:[
    ["lst_parkin","Chief Technology Officer","executive","v"]]},
  {id:"naveed_arshad_khawaja", n:"Naveed Arshad Khawaja", t:2, p:58, s:"industry", roles:[
    ["lst_parkin","Director – Strategy and Business Growth","executive","v"]]},
  {id:"eng_ahmed_abdullah", n:"Eng. Ahmed Abdullah Alzaabi", t:2, p:58, s:"industry", roles:[
    ["lst_parkin","Director of Technology","executive","v"]]},
  {id:"eng_abdelrahman_alshuweihi", n:"Eng. Abdelrahman AlShuweihi", t:2, p:58, s:"industry", roles:[
    ["lst_parkin","Director of Operations","executive","v"]]},
  {id:"haitham_mohamed_el", n:"Haitham Mohamed El Gebali", t:2, p:58, s:"industry", roles:[
    ["lst_parkin","Board Secretary","executive","v"]]},
  {id:"pieter_jan_vandepitte", n:"Pieter-Jan Vandepitte", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_talabat","Chairperson","board","v"]]},
  {id:"andreas_krause", n:"Andreas Krause", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_talabat","Vice Chairperson","board","v"]]},
  {id:"marie_anne_popp", n:"Marie-Anne Popp", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_talabat","Non-Executive Director","board","v"]]},
  {id:"tomaso_rodriguez", n:"Tomaso Rodriguez", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_talabat","Non-Executive Director","board","v"]]},
  {id:"abdullah_alharoun", n:"Abdullah Alharoun", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_talabat","Independent Non-Executive Director","board","v"]]},
  {id:"abdul_wahab_al", n:"Abdul Wahab Al-Halabi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_talabat","Independent Non-Executive Director","board","v"]]},
  {id:"toon_gyssels", n:"Toon Gyssels", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_talabat","Chief Executive Officer","executive","v"]]},
  {id:"khaled_alfakesh", n:"Khaled Alfakesh", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_talabat","Chief Financial Officer","executive","v"]]},
  {id:"j_r_my", n:"Jérémy Doutté", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_talabat","Chief Operations Officer","executive","v"]]},
  {id:"sven_herzing", n:"Sven Herzing", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_talabat","Chief Technology Officer","executive","v"]]},
  {id:"wassim_makarem", n:"Wassim Makarem", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_talabat","Chief Retail Officer","executive","v"]]},
  {id:"khalifa_hassan_abdulla", n:"Khalifa Hassan Abdulla Al Daboos", t:2, p:60, s:"sovereign", roles:[
    ["ithra_dubai","Director","board","v"],
    ["national_bonds","Chairman","board","v"],
    ["dae","Managing Director and Board Member","board","ns"],
    ["icd","Deputy Chief Executive Officer","executive","v"]]},
  {id:"ahmed_buti_saeed", n:"Ahmed Buti Saeed Al Muhairbi", t:2, p:52, s:"energy", roles:[
    ["enoc","Board Member","board","v"]]},
  {id:"ahmed_mohamed_sharaf", n:"Ahmed Mohamed Sharaf", t:2, p:52, s:"energy", roles:[
    ["enoc","Board Member","board","v"]]},
  {id:"h_e_dr", n:"H.E. Dr. Abdul Rahman Al Awar", t:2, p:52, s:"energy", roles:[
    ["enoc","Board Member","board","v"]]},
  {id:"qusai_mohammed_al", n:"Qusai Mohammed Al Shared", t:2, p:52, s:"energy", roles:[
    ["enoc","Board Member","board","v"]]},
  {id:"h_e_dr_b", n:"H.E. Dr. Sultan Ahmed Al Jaber", t:2, p:52, s:"materials", roles:[
    ["ega","Board Member","board","v"]]},
  {id:"ahmed_saeed_al", n:"Ahmed Saeed Al Calily", t:2, p:62, s:"materials", roles:[
    ["ega","Board Member; Chair of the Human Capital Committee","board","v"]]},
  {id:"abdul_wahed_mohammad", n:"Abdul Wahed Mohammad Al Fahim", t:2, p:62, s:"materials", roles:[
    ["nasdaq_dubai","Chairman","board","v"],
    ["ega","Board Member; Chairman of the Audit and Risk Committee","board","v"]]},
  {id:"zouhir_regragui", n:"Zouhir Regragui", t:2, p:52, s:"materials", roles:[
    ["ega","Board Member","board","v"]]},
  {id:"dr_bakheet_al", n:"Dr. Bakheet Al Katheeri", t:2, p:52, s:"materials", roles:[
    ["lst_tabreed","Chairman","board","v"],
    ["ega","Board Member","board","v"]]},
  {id:"hilal_bin_dhaher", n:"Hilal Bin Dhaher", t:2, p:52, s:"materials", roles:[
    ["ega","Board Member","board","v"]]},
  {id:"adel_khalifa_al", n:"Adel Khalifa Al Shaer", t:2, p:52, s:"materials", roles:[
    ["ega","Board Member","board","v"]]},
  {id:"mohamed_nagib", n:"Mohamed Nagib", t:2, p:62, s:"materials", roles:[
    ["ega","Board Member; Chairman of the Technical and Projects Committee","board","v"]]},
  {id:"saif_al_qubaisi", n:"Saif Al Qubaisi", t:2, p:52, s:"materials", roles:[
    ["ega","Board Member","board","v"]]},
  {id:"kimberley_christiansen", n:"Kimberley Christiansen", t:2, p:58, s:"materials", roles:[
    ["ega","Company Secretary","executive","v"]]},
  {id:"khalid_essa_buhumaid", n:"Khalid Essa Buhumaid", t:2, p:58, s:"materials", roles:[
    ["ega","Senior Vice President, Government Relations","executive","v"]]},
  {id:"amir_al_janahi", n:"Amir Al Janahi", t:2, p:58, s:"materials", roles:[
    ["ega","Chief Internal Auditor","executive","v"]]},
  {id:"pal_kildemo", n:"Pal Kildemo", t:2, p:58, s:"materials", roles:[
    ["ega","Chief Financial Officer","executive","v"]]},
  {id:"louise_jenkins", n:"Louise Jenkins", t:2, p:58, s:"materials", roles:[
    ["ega","General Counsel and Head of Ethics & Business Integrity","executive","v"]]},
  {id:"iman_al_qasim", n:"Iman Al Qasim", t:2, p:58, s:"materials", roles:[
    ["lst_armx","Director","board","v"],
    ["ega","Executive Vice President Human Capital","executive","v"]]},
  {id:"adel_abubakar", n:"Adel Abubakar", t:2, p:58, s:"materials", roles:[
    ["ega","Chief Marketing Officer","executive","v"]]},
  {id:"sergey_akhmetov", n:"Sergey Akhmetov", t:2, p:58, s:"materials", roles:[
    ["ega","Executive Vice President Midstream","executive","v"]]},
  {id:"najeeba_hassan_al", n:"Najeeba Hassan Al Jabri", t:2, p:58, s:"materials", roles:[
    ["ega","Chief ESG & Sustainability Officer","executive","v"]]},
  {id:"dr_feras_allan", n:"Dr. Feras Allan", t:2, p:58, s:"materials", roles:[
    ["ega","Senior Vice President, Product & Casting Operations","executive","v"]]},
  {id:"zaher_abdulla_al", n:"Zaher Abdulla Al Habtari", t:2, p:58, s:"materials", roles:[
    ["ega","Executive Vice President Capital Projects, Alumina & Bauxite","executive","v"]]},
  {id:"simon_storesund", n:"Simon Storesund", t:2, p:58, s:"materials", roles:[
    ["ega","Chief Supply Chain Officer","executive","v"]]},
  {id:"marc_carette", n:"Marc Carette", t:2, p:58, s:"materials", roles:[
    ["ega","Chief Strategy and Innovation Officer","executive","v"]]},
  {id:"simon_buerk", n:"Simon Buerk", t:2, p:58, s:"materials", roles:[
    ["ega","Senior Vice President, Corporate Affairs","executive","v"]]},
  {id:"alisha_moopen", n:"Alisha Moopen", t:2, p:60, s:"health", roles:[
    ["aster","Managing Director & Group Chief Executive Officer","executive","v"]]},
  {id:"t_j_wilson", n:"T. J. Wilson", t:2, p:58, s:"health", roles:[
    ["aster","Executive Director & Group Head, Governance & Corporate Affairs","executive","v"]]},
  {id:"dr_shanila_laiju", n:"Dr. Shanila Laiju", t:2, p:60, s:"health", roles:[
    ["aster","Chief Executive Officer, Medcare Hospitals & Medical Centers","executive","v"]]},
  {id:"dr_sherbaz_bichu", n:"Dr. Sherbaz Bichu", t:2, p:60, s:"health", roles:[
    ["aster","Chief Executive Officer, Aster Hospitals & Clinics, UAE & Oman","executive","v"]]},
  {id:"n_s_balasubramanian", n:"N. S. Balasubramanian", t:2, p:60, s:"health", roles:[
    ["aster","Chief Executive Officer, Aster Pharmacy","executive","v"]]},
  {id:"dr_malathi_arshanapalai", n:"Dr. Malathi Arshanapalai", t:2, p:58, s:"health", roles:[
    ["aster","Group Chief Medical & Quality Officer","executive","v"]]},
  {id:"rahul_kadavakolu", n:"Rahul Kadavakolu", t:2, p:58, s:"health", roles:[
    ["aster","Group Chief Marketing Officer","executive","v"]]},
  {id:"nalla_karunanithy", n:"Nalla Karunanithy", t:2, p:60, s:"health", roles:[
    ["aster","Chief Executive Officer, Digital Health & eCommerce","executive","v"]]},
  {id:"jacob_jacob", n:"Jacob Jacob", t:2, p:58, s:"health", roles:[
    ["aster","Group Chief Human Resources Officer","executive","v"]]},
  {id:"amitabh_johri", n:"Amitabh Johri", t:2, p:58, s:"health", roles:[
    ["aster","Group Chief Financial Officer, GCC","executive","v"]]},
  {id:"pritpal_singh", n:"Pritpal Singh", t:2, p:58, s:"health", roles:[
    ["aster","Chief of Internal Audit, Risk & Compliance Officer","executive","v"]]},
  {id:"abdul_azeez", n:"Abdul Azeez", t:2, p:60, s:"health", roles:[
    ["aster","Group Chief Executive Officer, Revenue Cycle Management & Payor Relations","executive","v"]]},
  {id:"jake_barnard", n:"Jake Barnard", t:2, p:58, s:"health", roles:[
    ["aster","Group General Counsel","executive","v"]]},
  {id:"mohamed_alshamari", n:"Mohamed Alshamari", t:2, p:60, s:"health", roles:[
    ["aster","Chief Executive Officer, Aster Hospitals & Clinics, KSA","executive","v"]]},
  {id:"kumar_k_v", n:"Kumar K V", t:2, p:58, s:"health", roles:[
    ["bits_pilani_dubai","Associate Dean - Infrastructure & Planning","executive","ns"],
    ["aster","Group Chief Information Officer","executive","v"]]},
  {id:"faisal_juma_khalfan", n:"Faisal Juma Khalfan Belhoul", t:2, p:52, s:"gov", roles:[
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"buti_saeed_mohamed", n:"Buti Saeed Mohamed Al Ghandi", t:2, p:52, s:"gov", roles:[
    ["canadian_univ_dubai","Chairman of the Board of Trustees","board","v"],
    ["al_ghandi","Managing Director","executive","ns"],
    ["cbd","Board Member","board","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"dr_amina_abdulwahed", n:"Dr. Amina Abdulwahed Hassan Al Rustamani", t:2, p:52, s:"gov", roles:[
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"shahab_mohamed_abdulkhaliq", n:"Shahab Mohamed Abdulkhaliq Gargash", t:2, p:52, s:"gov", roles:[
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"tariq_ahmad_abdulrahim", n:"Tariq Ahmad Abdulrahim Baker", t:2, p:52, s:"gov", roles:[
    ["dutco","Chief Executive Officer","executive","ns"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"ali_saeed_juma", n:"Ali Saeed Juma Al Bawardy", t:2, p:52, s:"gov", roles:[
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"amal_mohammed_ahmad", n:"Amal Mohammed Ahmad Al Marri", t:2, p:52, s:"gov", roles:[
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"mohammad_abdulaziz_hassan", n:"Mohammad Abdulaziz Hassan Baker", t:2, p:52, s:"gov", roles:[
    ["gmg","Deputy Chairman and Chief Executive Officer","executive","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"rashed_ali_abulhassan", n:"Rashed Ali Abulhassan Al Ansari", t:2, p:52, s:"gov", roles:[
    ["lst_alansari","Group Chief Executive Officer","executive","v"],
    ["lst_alansari","Board Member","board","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"ahmad_bin_eisa", n:"Ahmad Bin Eisa Bin Nasser Alserkal", t:2, p:52, s:"gov", roles:[
    ["dubai_refreshment","Chairman of the Board of Directors","board","v"],
    ["alserkal","Chairman","board","ns"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"easa_farid_abdulla", n:"Easa Farid Abdulla Al Gurg", t:2, p:52, s:"gov", roles:[
    ["scientechnic","General Manager, Scientechnic (now Group CEO, ESAG)","executive","v"],
    ["easa_saleh_al","Group Chief Executive Officer","executive","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"swaidan_saeed_juma", n:"Swaidan Saeed Juma Al Naboodah", t:2, p:52, s:"gov", roles:[
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"thani_abdulla_mohamed", n:"Thani Abdulla Mohamed Al Shirawi", t:2, p:52, s:"gov", roles:[
    ["al_shirawi","Vice Chairman and Group Deputy Managing Director","executive","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"saif_ali_abdulla", n:"Saif Ali Abdulla Al Shafar", t:2, p:52, s:"gov", roles:[
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"mohammed_khalaf_ahmed", n:"Mohammed Khalaf Ahmed Al Habtoor", t:2, p:52, s:"gov", roles:[
    ["al_habtoor_real","Vice Chairman and Chief Executive Officer","executive","ns"],
    ["alhabtoor","Vice Chairman and CEO","executive","v"],
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"fardan_ali_fardan", n:"Fardan Ali Fardan Al Fardan", t:2, p:52, s:"gov", roles:[
    ["dubaichambers","Member of the Board","board","v"]]},
  {id:"dr_tariq_humaid", n:"Dr. Tariq Humaid Matar Al Tayer", t:2, p:62, s:"gov", roles:[
    ["dubaichambers","Chairman of the Advisory Council of Dubai Chamber of Commerce","board","v"]]},
  {id:"salem_mohamed_obaidalla", n:"Salem Mohamed Obaidalla", t:2, p:52, s:"finance", roles:[
    ["enbd","Non-executive Director","board","v"]]},
  {id:"victor_matafonav", n:"Victor Matafonav", t:2, p:58, s:"finance", roles:[
    ["enbd","Group Chief Compliance Officer","executive","v"]]},
  {id:"vijay_bains", n:"Vijay Bains", t:2, p:58, s:"finance", roles:[
    ["enbd","Chief Sustainability Officer and Group Head of ESG","executive","v"]]},
  {id:"amer_kazim", n:"Amer Kazim", t:2, p:58, s:"finance", roles:[
    ["enbd","Group Chief Audit Officer","executive","v"]]},
  {id:"vinod_ramabhadran", n:"Vinod Ramabhadran", t:2, p:58, s:"finance", roles:[
    ["enbd","Group Chief Credit Officer","executive","v"]]},
  {id:"brian_enright", n:"Brian Enright", t:2, p:60, s:"industry", roles:[
    ["syncreon","Chief Executive Officer","executive","ns"],
    ["dpworld","CEO & Managing Director, Americas","executive","v"]]},
  {id:"glen_hilton", n:"Glen Hilton", t:2, p:60, s:"industry", roles:[
    ["dpworld","CEO & Managing Director, Asia Pacific","executive","v"]]},
  {id:"joanne_traice", n:"Joanne Traice", t:2, p:58, s:"industry", roles:[
    ["dpworld","Group Chief Internal Audit Officer","executive","v"]]},
  {id:"juan_carlos_sahdala", n:"Juan Carlos Sahdala", t:2, p:58, s:"industry", roles:[
    ["dpworld","Group Chief Planning & Project Officer","executive","v"]]},
  {id:"mohammed_akoojee", n:"Mohammed Akoojee", t:2, p:60, s:"industry", roles:[
    ["imperial_logistics","Group Chief Executive Officer","executive","v"],
    ["dpworld","CEO & Managing Director, Africa","executive","v"]]},
  {id:"rashid_abdulla", n:"Rashid Abdulla", t:2, p:60, s:"industry", roles:[
    ["dpworld","CEO & Managing Director, Europe","executive","v"]]},
  {id:"rizwan_soomar", n:"Rizwan Soomar", t:2, p:60, s:"industry", roles:[
    ["dpworld","CEO & Managing Director, Subcontinent, Central Asia, Levant and Egypt","executive","v"]]},
  {id:"saif_al_nuaimi", n:"Saif Al Nuaimi", t:2, p:58, s:"industry", roles:[
    ["dpworld","Group Chief Security Officer","executive","v"]]},
  {id:"ahmed_al_khatib", n:"Ahmed Al Khatib", t:2, p:58, s:"realestate", roles:[
    ["expocity","Chief Development and Delivery Officer","executive","v"]]},
  {id:"beau_mclaren", n:"Beau McLaren", t:2, p:58, s:"realestate", roles:[
    ["expocity","Chief Legal Officer","executive","v"]]},
  {id:"marjan_faraidooni", n:"Marjan Faraidooni", t:2, p:58, s:"realestate", roles:[
    ["expocity","Chief People Officer & Chief of Education & Culture","executive","v"]]},
  {id:"mukhtar_safi", n:"Mukhtar Safi", t:2, p:58, s:"realestate", roles:[
    ["expocity","Chief Financial Officer","executive","v"]]},
  {id:"nadia_verjee", n:"Nadia Verjee", t:2, p:58, s:"realestate", roles:[
    ["expocity","Executive Director, Expo Dubai Group","executive","v"]]},
  {id:"najeeb_al_ali", n:"Najeeb Al Ali", t:2, p:58, s:"realestate", roles:[
    ["expocity","Executive Director, Expo City Dubai Authority","executive","v"]]},
  {id:"rashid_mohammed", n:"Rashid Mohammed", t:2, p:58, s:"realestate", roles:[
    ["expocity","Chief Technology Officer","executive","v"]]},
  {id:"yousuf_caires", n:"Yousuf Caires", t:2, p:58, s:"realestate", roles:[
    ["expocity","Executive Director, Expo City Dubai Foundation","executive","v"]]},
  {id:"sheikha_latifa_bint", n:"Sheikha Latifa bint Mohammed bin Rashid Al Maktoum", t:2, p:62, s:"gov", roles:[
    ["dubai_culture","Chairperson","board","v"],
    ["execco","Member (Chairperson of Dubai Culture and Arts Authority)","board","v"]]},
  {id:"dhahi_khalfan_tamim", n:"Dhahi Khalfan Tamim", t:2, p:52, s:"gov", roles:[
    ["dxbpolice","Deputy Chief of Police and General Security","executive","ns"],
    ["execco","Member (Deputy Chief of Police and Public Security)","board","v"]]},
  {id:"essam_issa_al", n:"Essam Issa Al Humaidan", t:2, p:52, s:"gov", roles:[
    ["dubai_prosecution","Attorney General of Dubai","executive","ns"],
    ["execco","Member (Attorney General of Dubai)","board","v"]]},
  {id:"mohammed_ahmed_al", n:"Mohammed Ahmed Al Marri", t:2, p:52, s:"gov", roles:[
    ["gdrfa_dubai","Director General","executive","v"],
    ["execco","Member (Director General of Identity and Foreigners Affairs)","board","v"]]},
  {id:"hessa_essa_buhumaid", n:"Hessa Essa Buhumaid", t:2, p:52, s:"gov", roles:[
    ["cda_dubai","Director General","executive","v"],
    ["execco","Member (Director General of Community Development Authority)","board","v"]]},
  {id:"abdulla_bin_damithan", n:"Abdulla bin Damithan", t:2, p:62, s:"gov", roles:[
    ["dubai_maritime_auth","Chairman - Ports Customs and Free Zone Corporation","board","v"],
    ["dubai_customs","Chairman, Ports Customs and Free Zone Corporation (Dubai Customs' parent authority)","board","ns"],
    ["dubai_future_fdn","Board Member (CEO & Managing Director, DP World GCC)","board","v"],
    ["economic_zones_world","CEO & Managing Director, DP World UAE Region / CEO, Jafza (EZW)","executive","v"],
    ["jafza","CEO and Managing Director DP World UAE Region and Jafza","executive","v"],
    ["execco","Member (Chairman of Ports Customs and Free Zone Corporation)","board","v"]]},
  {id:"hussain_nasser_lootah", n:"Hussain Nasser Lootah", t:2, p:62, s:"industry", roles:[
    ["lst_alec","Chairman","board","v"]]},
  {id:"kieron_peter_taylor", n:"Kieron Peter Taylor", t:2, p:62, s:"industry", roles:[
    ["lst_alec","Vice Chairman","board","v"]]},
  {id:"kamillia_ahmed_almarashi", n:"Kamillia Ahmed AlMarashi", t:2, p:52, s:"industry", roles:[
    ["lst_alec","Board Member","board","v"]]},
  {id:"barry_roy_lewis", n:"Barry Roy Lewis", t:2, p:52, s:"industry", roles:[
    ["lst_alec","Executive Director","board","v"]]},
  {id:"nabil_al_kindi", n:"Nabil Al Kindi", t:2, p:52, s:"industry", roles:[
    ["dubai_south","Group Chief Executive Officer","executive","v"],
    ["lst_alec","Board Member","board","v"]]},
  {id:"farah_foustok", n:"Farah Foustok", t:2, p:52, s:"industry", roles:[
    ["lst_alec","Board Member","board","v"]]},
  {id:"moustafa_fahour", n:"Moustafa Fahour", t:2, p:52, s:"industry", roles:[
    ["lst_alec","Board Member","board","v"]]},
  {id:"barry_lewis", n:"Barry Lewis", t:2, p:60, s:"industry", roles:[
    ["lst_alec","Chief Executive Officer","executive","v"]]},
  {id:"john_joseph_deeb", n:"John Joseph Deeb", t:2, p:58, s:"industry", roles:[
    ["lst_alec","Chief Financial Officer","executive","v"]]},
  {id:"kobus_dreyer", n:"Kobus Dreyer", t:2, p:58, s:"industry", roles:[
    ["lst_alec","Group Commercial Director","executive","v"]]},
  {id:"sean_mcque", n:"Sean McQue", t:2, p:60, s:"industry", roles:[
    ["lst_alec","Managing Director-Construction","executive","v"]]},
  {id:"paulo_almirante", n:"Paulo Almirante", t:2, p:62, s:"utilities", roles:[
    ["lst_tabreed","Vice Chairman","board","v"]]},
  {id:"mansoor_mohamed_al", n:"Mansoor Mohamed Al Hamed", t:2, p:52, s:"utilities", roles:[
    ["lst_tabreed","Board Member","board","v"]]},
  {id:"musabbeh_al_kaabi", n:"Musabbeh Al Kaabi", t:2, p:52, s:"utilities", roles:[
    ["lst_tabreed","Board Member","board","v"]]},
  {id:"pierre_cheyron", n:"Pierre Cheyron", t:2, p:52, s:"utilities", roles:[
    ["lst_tabreed","Board Member","board","v"]]},
  {id:"janis_rey_lozada", n:"Janis Rey Lozada", t:2, p:52, s:"utilities", roles:[
    ["lst_tabreed","Board Member","board","v"]]},
  {id:"saeed_ali_khalfan", n:"Saeed Ali Khalfan Al Dhaheri", t:2, p:52, s:"utilities", roles:[
    ["lst_tabreed","Board Member","board","v"]]},
  {id:"alyazia_ali_al", n:"Alyazia Ali Al Kuwaiti", t:2, p:52, s:"utilities", roles:[
    ["lst_tabreed","Board Member","board","v"]]},
  {id:"geert_bunkens", n:"Geert Bunkens", t:2, p:52, s:"utilities", roles:[
    ["lst_tabreed","Board Member","board","v"]]},
  {id:"yousif_al_hammadi", n:"Yousif Al Hammadi", t:2, p:60, s:"utilities", roles:[
    ["lst_tabreed","Chief Executive Officer","executive","v"]]},
  {id:"adel_salem_al", n:"Adel Salem Al Wahedi", t:2, p:58, s:"utilities", roles:[
    ["lst_tabreed","Chief Financial Officer","executive","v"]]},
  {id:"antonio_di_cecca", n:"Antonio Di Cecca", t:2, p:58, s:"utilities", roles:[
    ["lst_tabreed","Chief Operating Officer","executive","v"]]},
  {id:"atef_al_breiki", n:"Atef Al Breiki", t:2, p:58, s:"utilities", roles:[
    ["lst_tabreed","Chief Asset Management Officer","executive","v"]]},
  {id:"philippe_coquelle", n:"Philippe Coquelle", t:2, p:58, s:"utilities", roles:[
    ["lst_tabreed","Chief Development Officer","executive","v"]]},
  {id:"nadia_bardawil", n:"Nadia Bardawil", t:2, p:58, s:"utilities", roles:[
    ["lst_tabreed","Chief Legal Counsel","executive","v"]]},
  {id:"mohammad_al_ansari", n:"Mohammad Al Ansari", t:2, p:62, s:"finance", roles:[
    ["lst_alansari","Chairman","board","v"]]},
  {id:"fuad_al_ansari", n:"Fuad Al Ansari", t:2, p:62, s:"finance", roles:[
    ["lst_alansari","Vice Chairman","board","v"]]},
  {id:"eisa_al_ansari", n:"Eisa Al Ansari", t:2, p:52, s:"finance", roles:[
    ["lst_alansari","Board Member","board","v"]]},
  {id:"nitin_khanna", n:"Nitin Khanna", t:2, p:52, s:"finance", roles:[
    ["lst_alansari","Board Member","board","v"]]},
  {id:"raja_al_mazrouei", n:"Raja Al Mazrouei", t:2, p:52, s:"finance", roles:[
    ["mbrsg","Board of Trustees Member","board","v"],
    ["lst_alansari","Board Member","board","v"]]},
  {id:"marcello_baricordi", n:"Marcello Baricordi", t:2, p:52, s:"finance", roles:[
    ["lst_alansari","Board Member","board","v"]]},
  {id:"mohammad_bitar", n:"Mohammad Bitar", t:2, p:60, s:"finance", roles:[
    ["lst_alansari","Deputy Group Chief Executive Officer","executive","v"]]},
  {id:"ali_al_najjar", n:"Ali Al Najjar", t:2, p:60, s:"finance", roles:[
    ["lst_alansari","Chief Executive Officer Al Ansari Exchange","executive","v"]]},
  {id:"georgette_yousef", n:"Georgette Yousef", t:2, p:58, s:"finance", roles:[
    ["lst_alansari","Group Chief Human Resources Officer","executive","v"]]},
  {id:"ashraf_moussad", n:"Ashraf Moussad", t:2, p:58, s:"finance", roles:[
    ["lst_alansari","Group Chief Corporate Services Officer","executive","v"]]},
  {id:"sadiq_ali_ansari", n:"Sadiq Ali Ansari", t:2, p:58, s:"finance", roles:[
    ["lst_alansari","Group Chief Risk & Compliance Officer","executive","v"]]},
  {id:"viswanath_ramasubramanian", n:"Viswanath Ramasubramanian", t:2, p:58, s:"finance", roles:[
    ["lst_alansari","Group Chief Internal Auditor","executive","v"]]},
  {id:"bruno_lopes", n:"Bruno Lopes", t:2, p:58, s:"finance", roles:[
    ["lst_alansari","Group Chief Technology Officer","executive","v"]]},
  {id:"suhail_hoosain", n:"Suhail Hoosain", t:2, p:58, s:"finance", roles:[
    ["lst_alansari","Group Chief Financial Officer","executive","v"]]},
  {id:"husam_shabani", n:"Husam Shabani", t:2, p:46, s:"finance", roles:[
    ["lst_alansari","Group Head of Marketing","executive","v"]]},
  {id:"nawal_kebouri_ammor", n:"Nawal Kebouri Ammor", t:2, p:46, s:"finance", roles:[
    ["lst_alansari","Group Head of Financial Institutions","executive","v"]]},
  {id:"muhammad_haroon", n:"Muhammad Haroon", t:2, p:46, s:"finance", roles:[
    ["lst_alansari","Head of Operations of CashTrans","executive","v"]]},
  {id:"vivek_nair", n:"Vivek Nair", t:2, p:46, s:"finance", roles:[
    ["lst_alansari","Country Head of Kuwait Operations","executive","v"]]},
  {id:"omer_farooq", n:"Omer Farooq", t:2, p:60, s:"finance", roles:[
    ["lst_alansari","Chief Executive Officer of Blue Remit","executive","v"]]},
  {id:"karem_mahmoud", n:"Karem Mahmoud", t:2, p:46, s:"finance", roles:[
    ["lst_alansari","Group Head of Legal","executive","v"]]},
  {id:"khalid_al_tayer", n:"Khalid Al Tayer", t:2, p:62, s:"consumer_disc", roles:[
    ["al_tayer","Chief Executive, Al Tayer Insignia","executive","v"],
    ["lst_taaleem","Chairman","board","v"]]},
  {id:"adel_zarouni", n:"Adel Zarouni", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_taaleem","Vice Chairman","board","v"]]},
  {id:"ahmad_al_khayyat", n:"Ahmad Al Khayyat", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_taaleem","Board Member","board","v"]]},
  {id:"mohammed_abdulla_al", n:"Mohammed Abdulla Al Shaibani", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_taaleem","Board Member","board","v"]]},
  {id:"rehab_lootah", n:"Rehab Lootah", t:2, p:52, s:"consumer_disc", roles:[
    ["national_bonds","Group Deputy Chief Executive Officer","executive","ns"],
    ["lst_taaleem","Board Member","board","v"]]},
  {id:"ziad_azzam", n:"Ziad Azzam", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_taaleem","Board Member","board","v"]]},
  {id:"abdulla_al_awar", n:"Abdulla Al Awar", t:2, p:52, s:"consumer_disc", roles:[
    ["emaar_development","Director","board","v"],
    ["lst_taaleem","Board Member","board","v"]]},
  {id:"shahid_hameed", n:"Shahid Hameed", t:2, p:52, s:"consumer_disc", roles:[
    ["national_bonds","Group Chief Investment Officer","executive","ns"],
    ["lst_taaleem","Board Member","board","v"]]},
  {id:"alan_williamson", n:"Alan Williamson", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_taaleem","Chief Executive Officer","executive","v"]]},
  {id:"arnaud_prudhomme", n:"Arnaud Prudhomme", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_taaleem","Chief Financial Officer","executive","v"]]},
  {id:"samuel_truman", n:"Samuel Truman", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_taaleem","Chief Operating Officer","executive","v"]]},
  {id:"rebacca_gray", n:"Rebacca Gray", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_taaleem","Chief Education Officer","executive","v"]]},
  {id:"badr_abdulla_al", n:"Badr Abdulla Al Ghurair", t:2, p:62, s:"finance", roles:[
    ["lst_sukoontakafl","Board Member","board","v"],
    ["lst_sukoon","Chairman","board","v"]]},
  {id:"hamda_alshamali", n:"Hamda AlShamali", t:2, p:52, s:"finance", roles:[
    ["lst_sukoontakafl","Board Member","board","v"],
    ["lst_sukoon","Board Member","board","v"]]},
  {id:"abdulla_bin_habtoor", n:"Abdulla Bin Habtoor", t:2, p:52, s:"finance", roles:[
    ["lst_sukoon","Board Member","board","v"]]},
  {id:"oliver_lang", n:"Oliver Lang", t:2, p:52, s:"finance", roles:[
    ["lst_sukoon","Board Member","board","v"]]},
  {id:"paolo_de_martin", n:"Paolo De Martin", t:2, p:52, s:"finance", roles:[
    ["lst_sukoon","Board Member","board","v"]]},
  {id:"saood_abdulaziz_abdulla", n:"Saood Abdulaziz Abdulla Ahmad Al Ghurair", t:2, p:52, s:"finance", roles:[
    ["lst_sukoontakafl","Chairman","board","v"],
    ["lst_sukoon","Board Member","board","v"]]},
  {id:"hammad_khan", n:"Hammad Khan", t:2, p:60, s:"finance", roles:[
    ["lst_sukoontakafl","Board Member","board","v"],
    ["lst_sukoon","Interim Chief Executive Officer","executive","v"]]},
  {id:"aditya_kulkarni", n:"Aditya Kulkarni", t:2, p:46, s:"finance", roles:[
    ["lst_sukoontakafl","Board Member","board","v"],
    ["lst_sukoon","Head of Distribution UAE","executive","v"]]},
  {id:"celine_messerschmitt", n:"Celine Messerschmitt", t:2, p:46, s:"finance", roles:[
    ["lst_sukoon","Head of Strategy & Partnerships, Complaints, Compliance and Oman Operations","executive","v"]]},
  {id:"emmanuel_deschamps", n:"Emmanuel Deschamps", t:2, p:46, s:"finance", roles:[
    ["lst_sukoon","Head of Individual Life and Workspace Savings","executive","v"]]},
  {id:"isil_ata", n:"Isil Ata", t:2, p:46, s:"finance", roles:[
    ["lst_sukoon","Head of Human Resources, Agile and Lean Transformation","executive","v"]]},
  {id:"julien_audrerie", n:"Julien Audrerie", t:2, p:46, s:"finance", roles:[
    ["lst_sukoon","Head of Consumer Lines and Marketing","executive","v"]]},
  {id:"louise_o_donnell", n:"Louise O'Donnell", t:2, p:46, s:"finance", roles:[
    ["lst_sukoontakafl","Board Member","board","v"],
    ["lst_sukoon","Head of Claims Management and Legal","executive","v"]]},
  {id:"muhammad_danial_khan", n:"Muhammad Danial Khan", t:2, p:46, s:"finance", roles:[
    ["lst_sukoon","Head of Actuarial and Risk Management","executive","v"]]},
  {id:"shafiul_hoda", n:"Shafiul Hoda", t:2, p:46, s:"finance", roles:[
    ["lst_sukoon","Head of Employee Benefits","executive","v"]]},
  {id:"sreedhar_suragouni", n:"Sreedhar Suragouni", t:2, p:58, s:"finance", roles:[
    ["lst_sukoon","Chief Operations and Technology Officer","executive","v"]]},
  {id:"frederic_chardot", n:"Frederic Chardot", t:2, p:58, s:"consumer_disc", roles:[
    ["jumeirah","Chief Human Resources Officer","executive","v"]]},
  {id:"alexander_lee", n:"Alexander Lee", t:2, p:58, s:"consumer_disc", roles:[
    ["jumeirah","Chief Growth Officer","executive","v"]]},
  {id:"michael_grieve", n:"Michael Grieve", t:2, p:58, s:"consumer_disc", roles:[
    ["jumeirah","Chief Brand Officer","executive","v"]]},
  {id:"nasser_bin_rashid", n:"Nasser Bin Rashid Al Moalla", t:2, p:60, s:"realestate", roles:[
    ["lst_upp","Vice Chairman (Chairman until Apr 2026)","board","ns"]]},
  {id:"mohamed_fardan_ali", n:"Mohamed Fardan Ali Al Fardan", t:2, p:62, s:"realestate", roles:[
    ["lst_upp","Chairman","board","ns"]]},
  {id:"amer_khansaheb", n:"Amer Abdulaziz Khansaheb", t:2, p:60, s:"realestate", roles:[
    ["khansaheb","Managing Director","executive","v"],
    ["lst_upp","Chief Executive Officer & Board Member","executive","ns"]]},
  {id:"ahmad_bin_mohammed", n:"Ahmad Bin Mohammed Al Qassimi", t:2, p:52, s:"realestate", roles:[
    ["lst_upp","Board Member","board","v"]]},
  {id:"khaled_nasser_al", n:"Khaled Nasser Al Shamsi", t:2, p:52, s:"realestate", roles:[
    ["aue","Member, Board of Trustees","board","v"],
    ["lst_upp","Board Member","board","v"]]},
  {id:"rana_shasha_a", n:"Rana Shasha'a", t:2, p:52, s:"realestate", roles:[
    ["lst_upp","Board Member","board","v"]]},
  {id:"tania_mills", n:"Tania Mills", t:2, p:58, s:"realestate", roles:[
    ["lst_upp","Chief Sales & Marketing Officer","executive","v"]]},
  {id:"gary_reader", n:"Gary Reader", t:2, p:58, s:"realestate", roles:[
    ["lst_upp","Chief Operating Officer for Subsidiaries","executive","v"]]},
  {id:"juma_beljaflah", n:"Juma Beljaflah", t:2, p:58, s:"realestate", roles:[
    ["lst_upp","Chief Human Resource Officer","executive","v"]]},
  {id:"anthony_harrison", n:"Anthony Harrison", t:2, p:58, s:"realestate", roles:[
    ["lst_upp","Chief Experience Officer","executive","v"]]},
  {id:"mohamed_juma_alshamsi", n:"Mohamed Juma Alshamsi", t:2, p:62, s:"industry", roles:[
    ["lst_armx","Chairman of the Board","board","v"]]},
  {id:"fahad_al_qassim", n:"Fahad Al Qassim", t:2, p:52, s:"industry", roles:[
    ["lst_armx","Director","board","v"]]},
  {id:"jorge_navea", n:"Jorge Navea", t:2, p:58, s:"conglomerate", roles:[
    ["ikea_al_futtaim","President - Al-Futtaim Automotive","executive","v"],
    ["al_futtaim_motors","President of Al-Futtaim Automotive","executive","v"],
    ["alfuttaim","President, Al-Futtaim Automotive","executive","v"]]},
  {id:"tarek_tantawy", n:"Tarek Tantawy", t:2, p:60, s:"conglomerate", roles:[
    ["alfuttaim","Chief Executive Officer, Al-Futtaim Egypt","executive","v"]]},
  {id:"himanshu_shrivastava", n:"Himanshu Shrivastava", t:2, p:58, s:"conglomerate", roles:[
    ["alfuttaim","Chief Technology & Data Officer","executive","v"]]},
  {id:"p_r_stberg", n:"Pär Östberg", t:2, p:58, s:"conglomerate", roles:[
    ["alfuttaim","Group Director, Finance","executive","v"]]},
  {id:"david_henderson", n:"David Henderson", t:2, p:58, s:"conglomerate", roles:[
    ["ikea_al_futtaim","Group Chief Human Resources Officer - Al-Futtaim Group","executive","v"],
    ["alfuttaim","Chief Human Resources Officer","executive","v"]]},
  {id:"fadi_hammadeh", n:"Fadi Hammadeh", t:2, p:58, s:"conglomerate", roles:[
    ["ikea_al_futtaim","Group General Counsel - Al-Futtaim Group","executive","v"],
    ["alfuttaim","Group General Counsel","executive","v"]]},
  {id:"badr_al_olama", n:"Badr Al Olama", t:2, p:62, s:"finance", roles:[
    ["lst_shuaa","Chairman","board","v"]]},
  {id:"nabil_ramadhan", n:"Nabil Ramadhan", t:2, p:62, s:"finance", roles:[
    ["lst_shuaa","Vice Chairman","board","v"]]},
  {id:"ahmed_al_ahmadi", n:"Ahmed Al Ahmadi", t:2, p:60, s:"finance", roles:[
    ["lst_shuaa","Managing Director & Board Member","board","v"]]},
  {id:"hamda_eid_almheiri", n:"Hamda Eid AlMheiri", t:2, p:52, s:"finance", roles:[
    ["lst_shuaa","Board Member","board","v"]]},
  {id:"darwish_alketbi", n:"Darwish Alketbi", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Independent Director","board","ns"],
    ["lst_shuaa","Board Member","board","v"]]},
  {id:"issa_najieb_khoory", n:"Issa Najieb Khoory", t:2, p:52, s:"finance", roles:[
    ["lst_shuaa","Board Member","board","v"]]},
  {id:"asad_hussaini", n:"Asad Hussaini", t:2, p:52, s:"finance", roles:[
    ["lst_shuaa","Board Member","board","v"]]},
  {id:"nabil_al_rantisi", n:"Nabil Al Rantisi", t:2, p:60, s:"finance", roles:[
    ["lst_shuaa","Group Chief Executive Officer","executive","v"]]},
  {id:"maryam_mohammed_bin", n:"Maryam Mohammed Bin Faris", t:2, p:52, s:"realestate", roles:[
    ["lst_deyaar","Board Member","board","v"]]},
  {id:"mohammed_rashed_bin", n:"Mohammed Rashed Bin Dhabeah Al Ketbi", t:2, p:52, s:"realestate", roles:[
    ["lst_deyaar","Board Member","board","v"]]},
  {id:"rashid_hasan_aldaboos", n:"Rashid Hasan Aldaboos", t:2, p:52, s:"realestate", roles:[
    ["lst_deyaar","Board Member","board","v"]]},
  {id:"jamal_hamed_almarri", n:"Jamal Hamed Almarri", t:2, p:62, s:"finance", roles:[
    ["lst_amlak","Chairman","board","v"]]},
  {id:"shaker_fareed_zainal", n:"Shaker Fareed Zainal", t:2, p:62, s:"finance", roles:[
    ["lst_amlak","Vice Chairman","board","v"]]},
  {id:"khalid_salem_al", n:"Khalid Salem Al-Halyan", t:2, p:52, s:"finance", roles:[
    ["aue","Member, Board of Trustees","board","v"],
    ["lst_salambah","Board Member","board","ns"],
    ["lst_amlak","Board Member","board","v"]]},
  {id:"rashed_mohammad_al", n:"Rashed Mohammad Al Awadhi", t:2, p:52, s:"finance", roles:[
    ["lst_amlak","Board Member","board","v"]]},
  {id:"ayad_hammad_al", n:"Ayad Hammad Al Harazeen", t:2, p:52, s:"finance", roles:[
    ["emaar_misr","Board Member","board","v"],
    ["lst_amlak","Board Member","board","v"]]},
  {id:"essamuddin_galadari", n:"Essamuddin Galadari", t:2, p:52, s:"finance", roles:[
    ["lst_amlak","Board Member","board","v"]]},
  {id:"ahmad_hamdan_bin", n:"Ahmad Hamdan Bin Dalmook", t:2, p:52, s:"finance", roles:[
    ["lst_amlak","Board Member","board","v"]]},
  {id:"arif_albastaki", n:"Arif Albastaki", t:2, p:60, s:"finance", roles:[
    ["lst_amlak","Chief Executive Officer","executive","v"]]},
  {id:"ahmad_omar_salameh", n:"Ahmad Omar Salameh", t:2, p:58, s:"finance", roles:[
    ["lst_amlak","Chief Financial Officer","executive","v"]]},
  {id:"lama_takieddin", n:"Lama Takieddin", t:2, p:46, s:"finance", roles:[
    ["lst_amlak","Head of Corporate Governance and Company Secretary","executive","v"]]},
  {id:"khalid_bin_touq", n:"Khalid bin Touq", t:2, p:60, s:"gov", roles:[
    ["det","CEO of Tourism Activities Sector and Classifications","executive","ns"]]},
  {id:"hadi_el_kadi", n:"Hadi El Kadi", t:2, p:58, s:"conglomerate", roles:[
    ["alhabtoor","Chief Legal Officer","executive","v"]]},
  {id:"kamal_naamani", n:"Kamal Naamani", t:2, p:60, s:"conglomerate", roles:[
    ["alhabtoor","Managing Director - Hospitality and Leisure Projects","executive","v"]]},
  {id:"rahim_abu_omar", n:"Rahim Abu Omar", t:2, p:58, s:"conglomerate", roles:[
    ["alhabtoor","Chief Operating Officer - Hospitality Division","executive","v"]]},
  {id:"maan_halabi", n:"Maan Halabi", t:2, p:62, s:"conglomerate", roles:[
    ["al_habtoor_real","Chairman - Real Estate Division Board","board","ns"],
    ["alhabtoor","Managing Director (Chairman - Real Estate Division)","executive","ns"]]},
  {id:"k_p_rajan", n:"K.P. Rajan", t:2, p:62, s:"conglomerate", roles:[
    ["alhabtoor","Chairman - Emirates International Schools Divisional Board / Group Financial Advisor","board","ns"]]},
  {id:"ahmed_khalaf_al", n:"Ahmed Khalaf Al Habtoor", t:2, p:60, s:"conglomerate", roles:[
    ["al_habtoor_motors","Chief Executive Officer","executive","v"],
    ["alhabtoor","CEO - Al Habtoor Motors","executive","ns"]]},
  {id:"abdul_rahman_saif", n:"Abdul Rahman Saif Al Ghurair", t:2, p:62, s:"conglomerate", roles:[
    ["alghurair","Chairman","board","v"]]},
  {id:"nabeel_waheed", n:"Nabeel Waheed", t:2, p:58, s:"conglomerate", roles:[
    ["alghurair","Group Chief Financial Officer and Group Chief Operating Officer","executive","v"]]},
  {id:"turgut_yegenaga", n:"Turgut Yegenaga", t:2, p:60, s:"conglomerate", roles:[
    ["alghurair","CEO - Al Ghurair Foods","executive","v"]]},
  {id:"paul_fanning", n:"Paul Fanning", t:2, p:58, s:"conglomerate", roles:[
    ["alghurair","Head - Al Ghurair Property Management","executive","v"]]},
  {id:"claudette_marchadesch", n:"Claudette Marchadesch", t:2, p:58, s:"conglomerate", roles:[
    ["alghurair","Group Chief Human Capital Officer","executive","v"]]},
  {id:"k_jacob_john", n:"K. Jacob John", t:2, p:60, s:"conglomerate", roles:[
    ["alghurair","CEO - AG Engineering and Power Contracting (Construction and Manufacturing)","executive","ns"]]},
  {id:"feryal_ahmadi", n:"Feryal Ahmadi", t:2, p:60, s:"gov", roles:[
    ["dmcc","Deputy CEO and Chief Operating Officer","executive","v"]]},
  {id:"jignesh_sanghvi", n:"Jignesh Sanghvi", t:2, p:58, s:"gov", roles:[
    ["dmcc","Chief Financial Officer","executive","ns"]]},
  {id:"abdul_wahed_abdul", n:"Abdul Wahed Abdul Rahim Al Olama", t:2, p:62, s:"gov", roles:[
    ["dmcc","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"abdullah_saif_al", n:"Abdullah Saif Al Shamsi", t:2, p:52, s:"gov", roles:[
    ["dmcc","Board Member","board","v"]]},
  {id:"charles_george_webb", n:"Charles George Webb", t:2, p:52, s:"gov", roles:[
    ["dmcc","Board Member","board","v"]]},
  {id:"may_nasrallah_mirvel", n:"May Nasrallah Mirvel", t:2, p:52, s:"gov", roles:[
    ["dmcc","Board Member","board","v"]]},
  {id:"thierry_jean_louis", n:"Thierry Jean Louis Gimonnet", t:2, p:52, s:"gov", roles:[
    ["dmcc","Board Member","board","v"]]},
  {id:"ahmed_mohammed_aqil", n:"Ahmed Mohammed Aqil Alqassim", t:2, p:62, s:"realestate", roles:[
    ["lst_unioncoop","Board Treasurer","board","v"],
    ["tecom","Deputy Chairman","board","ns"]]},
  {id:"arif_abdulrahman_ahli", n:"Arif Abdulrahman Ahli", t:2, p:52, s:"realestate", roles:[
    ["dof_dxb","Executive Director - Budget and Planning Division","executive","ns"],
    ["tecom","Director","board","ns"]]},
  {id:"michael_wunderbaldinger", n:"Michael Wunderbaldinger", t:2, p:58, s:"realestate", roles:[
    ["tecom","Group Chief Financial Officer","executive","ns"]]},
  {id:"ahmad_al_mheiri", n:"Ahmad Al Mheiri", t:2, p:58, s:"realestate", roles:[
    ["tecom","Senior Vice President Business Services","executive","ns"]]},
  {id:"ammar_al_malik", n:"Ammar Al Malik", t:2, p:58, s:"realestate", roles:[
    ["tecom","Executive Vice President Commercial Leasing","executive","ns"]]},
  {id:"saud_abu_alshawareb", n:"Saud Abu Alshawareb", t:2, p:58, s:"realestate", roles:[
    ["tecom","Executive Vice President Industrial Leasing","executive","ns"]]},
  {id:"haif_zamzam", n:"Haif Zamzam", t:2, p:58, s:"realestate", roles:[
    ["tecom","Executive Vice President Strategy and Marketing","executive","ns"]]},
  {id:"muhammad_binghatti", n:"Muhammad Binghatti", t:2, p:62, s:"realestate", roles:[
    ["binghatti","Chairman","board","ns"]]},
  {id:"ahmed_binghatti", n:"Ahmed Binghatti", t:2, p:62, s:"realestate", roles:[
    ["binghatti","Vice Chairman","board","ns"]]},
  {id:"katralnada_binghatti", n:"Katralnada Binghatti", t:2, p:60, s:"realestate", roles:[
    ["binghatti","CEO and Managing Director","executive","v"]]},
  {id:"faraz_khalid", n:"Faraz Khalid", t:2, p:60, s:"tech", roles:[
    ["noon","Chief Executive Officer","executive","ns"]]},
  {id:"saad_al_khayyat", n:"Saad Al Khayyat", t:2, p:62, s:"conglomerate", roles:[
    ["al_khayyat_investments","Chairman","board","ns"]]},
  {id:"zaid_al_khayyat", n:"Zaid Al Khayyat", t:2, p:60, s:"conglomerate", roles:[
    ["al_khayyat_investments","Managing Director","executive","ns"]]},
  {id:"jose_alberto_esteve", n:"Jose Alberto Esteve", t:2, p:60, s:"conglomerate", roles:[
    ["al_khayyat_investments","Chief Executive Officer","executive","ns"]]},
  {id:"yahya_bin_saeed", n:"Yahya Bin Saeed Al Lootah", t:2, p:62, s:"conglomerate", roles:[
    ["s_s_lootah","Vice Chairman","board","ns"]]},
  {id:"ahmad_ali_meftah", n:"Ahmad Ali Meftah", t:2, p:58, s:"gov", roles:[
    ["dof_dxb","Executive Director Central Accounts Sector","executive","ns"]]},
  {id:"saif_muhair_al", n:"Saif Muhair Al Mazroui", t:2, p:58, s:"gov", roles:[
    ["dxbpolice","Assistant Commander-in-Chief for Operations","executive","ns"]]},
  {id:"emre_okay", n:"Emre Okay", t:2, p:58, s:"realestate", roles:[
    ["driven_properties","Group Chief Financial Officer","executive","v"]]},
  {id:"ali_rashid_lootah", n:"Ali Rashid Lootah", t:2, p:52, s:"sovereign", roles:[
    ["dubai_world","Board Member","board","v"]]},
  {id:"sherif_beshara", n:"Sherif Beshara", t:2, p:60, s:"conglomerate", roles:[
    ["american_hospital","Group Chief Executive Officer","executive","v"],
    ["almulla","Group Chief Executive Officer","executive","v"]]},
  {id:"khalid_abdul_wahid", n:"Khalid Abdul Wahid Al Rostamani", t:2, p:62, s:"conglomerate", roles:[
    ["awr_logistics","Chairman and Group CEO","board","v"],
    ["dubai_insurance","Board Member","board","v"],
    ["awr_properties","Chairman & Group CEO","board","v"],
    ["alrostamani","Chairman","board","v"]]},
  {id:"amina_al_rustamani", n:"Amina Al Rustamani", t:2, p:52, s:"conglomerate", roles:[
    ["alrostamani","Director and Chief Operating Officer","board","v"]]},
  {id:"huda_al_rostamani", n:"Huda Al Rostamani", t:2, p:52, s:"conglomerate", roles:[
    ["awr_logistics","CEO AWR Logistics","executive","v"],
    ["alrostamani","Executive Board Member","board","v"]]},
  {id:"michel_ayat", n:"Michel Ayat", t:2, p:46, s:"conglomerate", roles:[
    ["alrostamani","Head of Automotive Division","executive","v"]]},
  {id:"anil_lamba", n:"Anil Lamba", t:2, p:58, s:"conglomerate", roles:[
    ["alrostamani","Chief Corporate Services Officer","executive","v"]]},
  {id:"sebastian_samuel", n:"Sebastian Samuel", t:2, p:46, s:"conglomerate", roles:[
    ["alrostamani","Head of Technical and Product Development","executive","v"]]},
  {id:"amro_jayousi", n:"Amro Jayousi", t:2, p:46, s:"conglomerate", roles:[
    ["alrostamani","Group Head of Legal","executive","v"]]},
  {id:"nabil_sultan", n:"Nabil Sultan", t:2, p:60, s:"industry", roles:[
    ["dnata","Chief Executive Officer","executive","v"]]},
  {id:"stewart_angus", n:"Stewart Angus", t:2, p:58, s:"industry", roles:[
    ["dnata","Divisional Senior Vice President Ground Handling and Cargo","executive","v"]]},
  {id:"robin_padgett", n:"Robin Padgett", t:2, p:58, s:"industry", roles:[
    ["dnata","Divisional Senior Vice President Catering and Retail","executive","v"]]},
  {id:"john_bevan", n:"John Bevan", t:2, p:58, s:"industry", roles:[
    ["dnata","Divisional Senior Vice President Travel","executive","v"]]},
  {id:"khalifa_al_zaffin", n:"Khalifa Al Zaffin", t:2, p:62, s:"gov", roles:[
    ["dubai_south","Executive Chairman","board","v"]]},
  {id:"raja_easa_al", n:"Raja Easa Al Gurg", t:2, p:62, s:"conglomerate", roles:[
    ["hbmsu","Deputy Chairperson of the Board of Trustees","board","v"],
    ["heriot_watt_dubai","Pro-Chancellor","board","v"],
    ["scientechnic","Chairperson & Managing Director, ESAG (parent group of Scientechnic)","board","ns"],
    ["univ_of_dubai","Vice Chairperson, Board of Trustees","board","ns"],
    ["mbru","Vice Chairperson of the Board of Trustees","board","v"],
    ["easa_saleh_al","Chairperson and Managing Director","board","v"]]},
  {id:"muna_easa_al", n:"Muna Easa Al Gurg", t:2, p:62, s:"conglomerate", roles:[
    ["easa_saleh_al","Vice Chairperson and Director of Retail","board","v"]]},
  {id:"maryam_easa_al", n:"Maryam Easa Al Gurg", t:2, p:52, s:"conglomerate", roles:[
    ["easa_saleh_al","Director","board","v"]]},
  {id:"aisha_bint_butti", n:"Aisha Bint Butti Bin Bishr", t:2, p:62, s:"realestate", roles:[
    ["uow_dubai","Board Member","board","v"],
    ["emaar_development","Vice Chairman","board","v"]]},
  {id:"jamal_majid_bin", n:"Jamal Majid Bin Theniyah", t:2, p:52, s:"realestate", roles:[
    ["emaar_misr","Board Member","board","v"],
    ["emaar_development","Director","board","v"]]},
  {id:"arif_obaid_saeed", n:"Arif Obaid Saeed Al Dehail", t:2, p:52, s:"realestate", roles:[
    ["emaar_development","Director","board","v"]]},
  {id:"lucas_bellieud", n:"Lucas Bellieud", t:2, p:60, s:"consumer_disc", roles:[
    ["al_futtaim_motors","Managing Director Al-Futtaim Electric Mobility","executive","v"]]},
  {id:"saeed_bin_ahmed", n:"Saeed Bin Ahmed Al Lootah", t:2, p:62, s:"conglomerate", roles:[
    ["s_s_lootah","Founder and Chairman","board","v"]]},
  {id:"hassan_al_serkal", n:"Hassan Al Serkal", t:2, p:60, s:"finance", roles:[
    ["dfm","Chief Executive Officer","executive","v"]]},
  {id:"abdulqader_obaid_ali", n:"Abdulqader Obaid Ali", t:2, p:52, s:"finance", roles:[
    ["borse_dubai","Board Member, Dubai Financial Market","board","ns"],
    ["dfm","Board Member","board","v"]]},
  {id:"mohammed_humaid_al", n:"Mohammed Humaid Al Mari", t:2, p:52, s:"finance", roles:[
    ["dfm","Board Member","board","v"]]},
  {id:"abdulwahid_alulama", n:"Abdulwahid Alulama", t:2, p:52, s:"finance", roles:[
    ["borse_dubai","Board Member, Dubai Financial Market","board","ns"],
    ["dfm","Board Member","board","v"]]},
  {id:"adel_al_marzouqi", n:"Adel Al Marzouqi", t:2, p:60, s:"gov", roles:[
    ["dxbmun","Chief Executive Officer Waste and Sewerage Agency","executive","v"]]},
  {id:"naseem_mohammed_rafie", n:"Naseem Mohammed Rafie", t:2, p:60, s:"gov", roles:[
    ["dxbmun","Acting Chief Executive Officer Environment Health and Safety Agency","executive","v"]]},
  {id:"abdul_mohsin_ibrahim", n:"Abdul Mohsin Ibrahim Kalbat", t:2, p:52, s:"gov", roles:[
    ["rta","Member Board of Executive Directors","board","v"]]},
  {id:"abdulla_yousef_al", n:"Abdulla Yousef Al Ali", t:2, p:60, s:"gov", roles:[
    ["rta","Member Board of Executive Directors and CEO Licensing Agency","executive","v"]]},
  {id:"hussain_mohammed_al", n:"Hussain Mohammed Al Banna", t:2, p:52, s:"gov", roles:[
    ["rta","Member Board of Executive Directors","board","v"]]},
  {id:"ahmed_mahboob", n:"Ahmed Mahboob", t:2, p:52, s:"gov", roles:[
    ["rta","Member Board of Executive Directors","board","v"]]},
  {id:"shehab_bu_shehab", n:"Shehab Bu Shehab", t:2, p:52, s:"gov", roles:[
    ["dubai_taxi","Board Member","board","v"],
    ["rta","Member Board of Executive Directors","board","v"]]},
  {id:"selin_s_zer", n:"Selin Süzer", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_talabat","Chief Marketing Officer","executive","ns"]]},
  {id:"majid_saqr_abdullah", n:"Majid Saqr Abdullah Al Marri", t:2, p:58, s:"gov", roles:[
    ["dld","CEO, Real Estate Registration Sector","executive","v"]]},
  {id:"majida_ali_rashid", n:"Majida Ali Rashid", t:2, p:58, s:"gov", roles:[
    ["dld","CEO, Real Estate Development Sector","executive","v"]]},
  {id:"abdullah_ahmed_mohammed", n:"Abdullah Ahmed Mohammed Saleh Al Shehi", t:2, p:60, s:"gov", roles:[
    ["dld","Chief Executive Officer, Real Estate Regulatory Agency (RERA)","executive","v"]]},
  {id:"hind_obaid_al", n:"Hind Obaid Al Marri", t:2, p:60, s:"gov", roles:[
    ["mbr_housing","Board Member","board","v"],
    ["dld","Chief Executive Officer, Dubai Real Estate Institute","executive","ns"]]},
  {id:"mahmoud_alburai", n:"Mahmoud AlBurai", t:2, p:58, s:"gov", roles:[
    ["sobha_realty","Independent Director","board","v"],
    ["dld","Director, Real Estate Policies & Innovation","executive","ns"]]},
  {id:"hamdan_bin_rashid", n:"Hamdan bin Rashid Al Maktoum", t:2, p:52, s:"health", roles:[
    ["dwtc","Chairman, DWTC Authority","board","ns"],
    ["dha","President","board","v"]]},
  {id:"humaid_mohammed_obaid", n:"Humaid Mohammed Obaid Al Qatami", t:2, p:62, s:"health", roles:[
    ["dha","Chairman of the Board","board","v"]]},
  {id:"asma_abdullah_saad", n:"Asma Abdullah Saad Al Sherif", t:2, p:58, s:"health", roles:[
    ["dha","CEO, Health Regulatory Sector","executive","ns"]]},
  {id:"majid_sultan_al", n:"Majid Sultan Al Muhairi", t:2, p:58, s:"health", roles:[
    ["dha","CEO, Digital Health Sector","executive","ns"]]},
  {id:"mona_mohammad_bajman_b", n:"Mona Mohammad Bajman Almarzooqi", t:2, p:58, s:"health", roles:[
    ["dha","CEO, Corporate Support Sector","executive","ns"]]},
  {id:"mohamed_al_mulla", n:"Mohamed Al Mulla", t:2, p:60, s:"comm", roles:[
    ["dubai_media_inc","Chief Executive Officer","executive","v"]]},
  {id:"ahmad_abdulla_juma", n:"Ahmad Abdulla Juma Binbyat", t:2, p:62, s:"finance", roles:[
    ["cbd","Deputy Chairman","board","v"]]},
  {id:"bernd_van_linder", n:"Bernd van Linder", t:2, p:60, s:"finance", roles:[
    ["cbd","Chief Executive Officer","executive","v"]]},
  {id:"khalid_abdul_wahed", n:"Khalid Abdul Wahed Al Rostamani", t:2, p:52, s:"finance", roles:[
    ["cbd","Board Member","board","v"]]},
  {id:"sheikh_maktoum_bin", n:"Sheikh Maktoum bin Hasher Al Maktoum", t:2, p:52, s:"finance", roles:[
    ["cbd","Board Member","board","v"]]},
  {id:"saod_mohamed_ibrahim", n:"Saod Mohamed Ibrahim Obaidalla", t:2, p:52, s:"finance", roles:[
    ["cbd","Board Member","board","v"]]},
  {id:"abdulla_mohamed_al", n:"Abdulla Mohamed Al Karam", t:2, p:52, s:"finance", roles:[
    ["dubai_sports_council","Board Member","board","v"],
    ["cbd","Board Member","board","v"]]},
  {id:"abdulwahed_mohamed_al", n:"Abdulwahed Mohamed Al Fahim", t:2, p:52, s:"finance", roles:[
    ["cbd","Board Member","board","v"]]},
  {id:"moza_omar_al", n:"Moza Omar Al Futtaim", t:2, p:52, s:"finance", roles:[
    ["ikea_al_futtaim","Chief AI Officer - Al-Futtaim Group","executive","v"],
    ["cbd","Board Member","board","v"]]},
  {id:"hadi_mohammad_badri", n:"Hadi Mohammad Badri", t:2, p:52, s:"finance", roles:[
    ["cbd","Board Member","board","v"]]},
  {id:"sheikh_abdullah_bin", n:"Sheikh Abdullah Bin Mohammed Al Thani", t:2, p:62, s:"industry", roles:[
    ["lst_airarabia","Chairman","board","v"]]},
  {id:"adel_ali", n:"Adel Ali", t:2, p:60, s:"industry", roles:[
    ["lst_airarabia","Group CEO","executive","v"]]},
  {id:"issam_kazim", n:"Issam Kazim", t:2, p:60, s:"gov", roles:[
    ["empower","Board Member","board","ns"],
    ["det","Chief Executive Officer of Dubai Corporation for Tourism and Commerce Marketing","executive","v"]]},
  {id:"majed_al_joker", n:"Majed Al Joker", t:2, p:58, s:"industry", roles:[
    ["empower","Board Member","board","ns"],
    ["dxbairports","Chief Operating Officer","executive","v"]]},
  {id:"adil_al_fahim", n:"Adil Al Fahim", t:2, p:58, s:"industry", roles:[
    ["dxbairports","Chief Financial Officer","executive","v"]]},
  {id:"richard_talian", n:"Richard Talian", t:2, p:58, s:"industry", roles:[
    ["dxbairports","Chief Strategy and Development Officer","executive","v"]]},
  {id:"eugene_barry", n:"Eugene Barry", t:2, p:58, s:"industry", roles:[
    ["emirates_catering","Director, Board of Directors","board","v"],
    ["dxbairports","Chief Commercial Officer","executive","v"]]},
  {id:"meshari_al_bannai", n:"Meshari Al Bannai", t:2, p:58, s:"industry", roles:[
    ["dxbairports","Chief People Officer","executive","v"]]},
  {id:"harib_mohammed_al", n:"Harib Mohammed Al Shamsi", t:2, p:58, s:"gov", roles:[
    ["dxbpolice","Deputy Commander-in-Chief for Criminal Affairs","executive","v"]]},
  {id:"ahmed_zaal_al", n:"Ahmed Zaal Al Muhairi", t:2, p:58, s:"gov", roles:[
    ["dxbpolice","Deputy Commander-in-Chief for Administrative Affairs","executive","v"]]},
  {id:"nehal_badri", n:"Nehal Badri", t:2, p:58, s:"comm", roles:[
    ["gdmo","Secretary General of the Dubai Media Council","executive","v"]]},
  {id:"maitha_buhumaid", n:"Maitha Buhumaid", t:2, p:58, s:"comm", roles:[
    ["dubai_media_inc","CEO of Marketing and Communication","executive","v"],
    ["gdmo","Director of the Dubai Press Club","executive","v"]]},
  {id:"noora_al_abbar", n:"Noora Al Abbar", t:2, p:58, s:"comm", roles:[
    ["gdmo","Director of International Media","executive","v"]]},
  {id:"saud_al_derbi", n:"Saud Al Derbi", t:2, p:58, s:"comm", roles:[
    ["gdmo","Director of News Centre and Editor-in-Chief of Al Bayan","executive","v"]]},
  {id:"hamad_obaid_al", n:"Hamad Obaid Al Mansouri", t:2, p:58, s:"gov", roles:[
    ["digitaldubai","Director General of Dubai Digital Authority","executive","v"]]},
  {id:"younus_al_nasser", n:"Younus Al Nasser", t:2, p:60, s:"gov", roles:[
    ["dubai_statistics","Chief Executive (Dubai Data and Statistics Establishment)","executive","v"],
    ["digitaldubai","Chief Executive Officer of Dubai Data and Statistics Establishment","executive","v"]]},
  {id:"fatma_ibrahim_abdullah", n:"Fatma Ibrahim Abdullah Belrehif", t:2, p:60, s:"education", roles:[
    ["empower","Board Member","board","ns"],
    ["khda","CEO of the Quality Assurance and Compliance Establishment","executive","v"]]},
  {id:"wafi_dawood_mousa", n:"Wafi Dawood Mousa Jafar Ali", t:2, p:60, s:"education", roles:[
    ["khda","CEO of the Strategic Development Sector","executive","v"]]},
  {id:"abdulrahman_hassan_abdullah", n:"Abdulrahman Hassan Abdullah Nasser", t:2, p:60, s:"education", roles:[
    ["khda","CEO of the Institutional Support Sector","executive","v"]]},
  {id:"amina_abdullah_ibrahim", n:"Amina Abdullah Ibrahim Ghuloom Al Maazmi", t:2, p:60, s:"education", roles:[
    ["khda","CEO of the Human Development and Advancement Sector","executive","v"]]},
  {id:"saeed_mubarak_khalfan", n:"Saeed Mubarak Khalfan Kharbash Al Marri", t:2, p:60, s:"education", roles:[
    ["khda","CEO of the Policy, Research and Programmes Sector","executive","v"]]},
  {id:"rashed_ali_bin", n:"Rashed Ali bin Obood Al Falasi", t:2, p:60, s:"gov", roles:[
    ["dof_dxb","Chief Executive Officer - Public Debt Management Office","executive","v"]]},
  {id:"suad_al_sayed", n:"Suad Al Sayed Sharaf", t:2, p:58, s:"gov", roles:[
    ["dof_dxb","Director - Financial and Administrative Affairs Division","executive","v"]]},
  {id:"amna_mohammed_lootah", n:"Amna Mohammed Lootah", t:2, p:58, s:"gov", roles:[
    ["dafza","Director General, Dubai Airport Freezone (DAFZA)","executive","ns"],
    ["diez","Director General, Dubai Airport Freezone (DAFZ)","executive","ns"],
    ["dof_dxb","Director - Smart Financial Services Division","executive","v"]]},
  {id:"deepa_raja_carbon", n:"Deepa Raja Carbon", t:2, p:62, s:"finance", roles:[
    ["vara","Managing Director and Vice Chair of the Executive Board","executive","ns"]]},
  {id:"salem_belyouha", n:"Salem Belyouha", t:2, p:58, s:"comm", roles:[
    ["dubai_media_inc","CEO of Media Content Sector","executive","v"],
    ["gdmo","Media Services Director","executive","v"]]},
  {id:"omar_al_marzooqi", n:"Omar Al Marzooqi", t:2, p:58, s:"comm", roles:[
    ["gdmo","Director of the Director General's Office","executive","ns"]]},
  {id:"abdullah_sharafi", n:"Abdullah Sharafi", t:2, p:52, s:"finance", roles:[
    ["dfsa","Board Member","board","v"]]},
  {id:"rupert_keeley", n:"Rupert Keeley", t:2, p:52, s:"finance", roles:[
    ["dfsa","Board Member","board","v"]]},
  {id:"charles_flint_kc", n:"Charles Flint KC", t:2, p:52, s:"finance", roles:[
    ["dfsa","Board Member","board","v"]]},
  {id:"sock_koong_chua", n:"Sock Koong Chua", t:2, p:52, s:"finance", roles:[
    ["dfsa","Board Member","board","v"]]},
  {id:"robert_oph_le", n:"Robert Ophèle", t:2, p:52, s:"finance", roles:[
    ["dfsa","Board Member","board","v"]]},
  {id:"andrew_procter", n:"Andrew Procter", t:2, p:52, s:"finance", roles:[
    ["dfsa","Board Member","board","v"]]},
  {id:"javan_herberg", n:"Javan Herberg", t:2, p:52, s:"finance", roles:[
    ["dfsa","Board Member","board","v"]]},
  {id:"justin_baldacchino", n:"Justin Baldacchino", t:2, p:60, s:"finance", roles:[
    ["dfsa","Managing Director Supervision","executive","v"]]},
  {id:"alan_linning", n:"Alan Linning", t:2, p:60, s:"finance", roles:[
    ["dfsa","Managing Director Enforcement","executive","v"]]},
  {id:"abdulla_almansoori", n:"Abdulla Almansoori", t:2, p:60, s:"comm", roles:[
    ["dubai_media_inc","CEO of Corporate Support Sector","executive","v"]]},
  {id:"faisal_abdalla", n:"Faisal Abdalla", t:2, p:60, s:"comm", roles:[
    ["dubai_media_inc","CEO of Printing and Distribution Sector","executive","v"]]},
  {id:"ahmad", n:"Ahmad", t:2, p:60, s:"comm", roles:[
    ["dubai_media_inc","CEO of Human Resources Sector","executive","v"]]},
  {id:"saleh_saeed_lootah", n:"Saleh Saeed Lootah", t:2, p:58, s:"conglomerate", roles:[
    ["s_s_lootah","Executive Director of S.S. Lootah Group","executive","v"]]},
  {id:"yousif_bin_saeed", n:"Yousif Bin Saeed Al Lootah", t:2, p:58, s:"conglomerate", roles:[
    ["s_s_lootah","Executive Director of S.S. Lootah Group","executive","v"]]},
  {id:"yousef_almulla", n:"Yousef AlMulla", t:2, p:52, s:"conglomerate", roles:[
    ["almulla","Board Member","board","v"]]},
  {id:"hana_almulla", n:"Hana AlMulla", t:2, p:52, s:"conglomerate", roles:[
    ["almulla","Board Member","board","v"]]},
  {id:"mana_almulla", n:"Mana AlMulla", t:2, p:52, s:"conglomerate", roles:[
    ["lst_unikai","Chairman (until Oct 2026)","board","v","former:until Oct 2026"],
    ["almulla","Board Member","board","v"]]},
  {id:"tarek_al_mahjoub", n:"Tarek Al Mahjoub", t:2, p:52, s:"conglomerate", roles:[
    ["almulla","Board Member","board","v"]]},
  {id:"jasper_kateli", n:"Jasper Kateli", t:2, p:58, s:"conglomerate", roles:[
    ["almulla","Group Chief Financial Officer","executive","v"]]},
  {id:"hafsa_algargawi", n:"Hafsa Algargawi", t:2, p:58, s:"gov", roles:[
    ["dubai_south","Chief People Management Officer","executive","v"]]},
  {id:"tahnoon_saif", n:"Tahnoon Saif", t:2, p:60, s:"gov", roles:[
    ["dubai_south","Chief Executive Officer - Mohammed Bin Rashid Aerospace Hub","executive","v"]]},
  {id:"humaid_alshamsi", n:"Humaid Alshamsi", t:2, p:58, s:"gov", roles:[
    ["dubai_south","Chief Legal and Governance Officer","executive","v"]]},
  {id:"mohammad_al_zaffin", n:"Mohammad Al Zaffin", t:2, p:58, s:"gov", roles:[
    ["mbrsc","Board Member","board","ns"],
    ["dubai_south","Chief Corporate Services Officer","executive","v"]]},
  {id:"mohsen_ahmad", n:"Mohsen Ahmad", t:2, p:60, s:"gov", roles:[
    ["dubai_south","Chief Executive Officer - Logistics District","executive","v"]]},
  {id:"shahid_ahmed", n:"Shahid Ahmed", t:2, p:58, s:"gov", roles:[
    ["dubai_south","Chief Financial Officer","executive","v"]]},
  {id:"obaid_al_tayer", n:"Obaid Al Tayer", t:2, p:62, s:"consumer_disc", roles:[
    ["motivate_media","Editor-in-Chief","executive","v"],
    ["al_tayer","Chairman and Co-Founder","board","v"]]},
  {id:"jacques_brent", n:"Jacques Brent", t:2, p:60, s:"consumer_disc", roles:[
    ["al_futtaim_motors","Managing Director - Toyota and Lexus UAE","executive","v"]]},
  {id:"tariq_ali_saeed", n:"Tariq Ali Saeed Juma Al Bwardy", t:2, p:62, s:"consumer_stap", roles:[
    ["spinneys","Vice-Chairman/Non-Executive Director","board","v"]]},
  {id:"abdulla_hamad_al", n:"Abdulla Hamad Al-Futtaim", t:2, p:62, s:"finance", roles:[
    ["orient_insurance","Chairman","board","v"]]},
  {id:"omer_hassan_elamin", n:"Omer Hassan Elamin", t:2, p:60, s:"finance", roles:[
    ["orient_insurance","Chief Executive Officer","executive","v"]]},
  {id:"micky_jagtiani", n:"Micky Jagtiani", t:2, p:62, s:"consumer_disc", roles:[
    ["landmark","Founder Chairman","board","v"]]},
  {id:"renuka_jagtiani", n:"Renuka Jagtiani", t:2, p:62, s:"consumer_disc", roles:[
    ["landmark","Chairwoman","board","v"]]},
  {id:"aarti_jagtiani", n:"Aarti Jagtiani", t:2, p:52, s:"consumer_disc", roles:[
    ["landmark","Group Director; Board Member","board","v"]]},
  {id:"nisha_jagtiani", n:"Nisha Jagtiani", t:2, p:52, s:"consumer_disc", roles:[
    ["landmark","Group Director; Board Member","board","v"]]},
  {id:"kabir_lumba", n:"Kabir Lumba", t:2, p:58, s:"consumer_disc", roles:[
    ["landmark","CEO, Landmark Retail; Non-Executive Director","executive","v"]]},
  {id:"raza_beig", n:"Raza Beig", t:2, p:60, s:"consumer_disc", roles:[
    ["landmark","Director of Centrepoint and CEO of Splash","executive","v"]]},
  {id:"raj_rana", n:"Raj Rana", t:2, p:60, s:"consumer_disc", roles:[
    ["landmark","CEO of Citymax Hotels & Foodmark","executive","v"]]},
  {id:"arja_taaveniku", n:"Arja Taaveniku", t:2, p:60, s:"consumer_disc", roles:[
    ["landmark","CEO of Home Centre, Landmark Group","executive","v"]]},
  {id:"mohammed_al_zarooni", n:"Mohammed Al Zarooni", t:2, p:52, s:"industry", roles:[
    ["dsoa","Executive Chairman, Dubai Integrated Economic Zones Authority (DIEZ)","board","ns"],
    ["dafza","Executive Chairman, Dubai Integrated Economic Zones Authority (DIEZ)","board","ns"],
    ["diez","Executive Chairman","executive","v"],
    ["dae","Board Member","board","ns"]]},
  {id:"wassim_younan", n:"Wassim Younan", t:2, p:52, s:"industry", roles:[
    ["dae","Board Member","board","ns"]]},
  {id:"firoz_tarapore", n:"Firoz Tarapore", t:2, p:60, s:"industry", roles:[
    ["dae","Chief Executive Officer","executive","v"]]},
  {id:"david_houlihan", n:"David Houlihan", t:2, p:58, s:"industry", roles:[
    ["dae","President - DAE Capital","executive","ns"]]},
  {id:"sinan_kahya", n:"Sinan Kahya", t:2, p:58, s:"industry", roles:[
    ["dae","Chief Financial Officer - DAE Capital","executive","ns"]]},
  {id:"melissa_closa", n:"Melissa Closa", t:2, p:58, s:"industry", roles:[
    ["dae","Chief Accounting Officer - DAE Capital","executive","ns"]]},
  {id:"michael_dowling", n:"Michael Dowling", t:2, p:58, s:"industry", roles:[
    ["dae","Chief Risk Officer - DAE Capital","executive","ns"]]},
  {id:"jennifer_moulton", n:"Jennifer Moulton", t:2, p:46, s:"industry", roles:[
    ["dae","Global Head of Sales - DAE Capital","executive","ns"]]},
  {id:"lesley_jones", n:"Lesley Jones", t:2, p:58, s:"industry", roles:[
    ["dae","Chief Legal Officer - DAE Capital","executive","ns"]]},
  {id:"susan_bradford", n:"Susan Bradford", t:2, p:58, s:"industry", roles:[
    ["dae","Chief Human Resources Officer - DAE Capital","executive","ns"]]},
  {id:"dan_stone", n:"Dan Stone", t:2, p:58, s:"industry", roles:[
    ["dae","Executive Vice President - DAE Capital","executive","ns"]]},
  {id:"abdulla_busenad", n:"Abdulla Busenad", t:2, p:58, s:"gov", roles:[
    ["dubai_customs","Director General","executive","v"]]},
  {id:"ramesh_cidambi", n:"Ramesh Cidambi", t:2, p:60, s:"consumer_disc", roles:[
    ["dubai_duty_free","Managing Director","executive","ns"]]},
  {id:"salah_tahlak", n:"Salah Tahlak", t:2, p:60, s:"consumer_disc", roles:[
    ["dubai_duty_free","Deputy Managing Director","executive","ns"]]},
  {id:"sinead_el_sibai", n:"Sinead El Sibai", t:2, p:58, s:"consumer_disc", roles:[
    ["dubai_duty_free","Senior Vice President - Marketing","executive","ns"]]},
  {id:"munthir_al_ali", n:"Munthir Al Ali", t:2, p:62, s:"realestate", roles:[
    ["key_mavens","Chairman and Founder","board","ns"]]},
  {id:"sharafuddin_sharaf", n:"Sharafuddin Sharaf", t:2, p:62, s:"conglomerate", roles:[
    ["sharaf","Vice Chairman","board","ns"]]},
  {id:"yousuf_h_sharaf", n:"Yousuf H. Sharaf", t:2, p:60, s:"conglomerate", roles:[
    ["sharaf","Managing Director","executive","ns"]]},
  {id:"v_jayaram", n:"V. Jayaram", t:2, p:60, s:"conglomerate", roles:[
    ["sharaf","Managing Director and CEO - Sharaf Travel Group","executive","ns"]]},
  {id:"vignesh_mani", n:"Vignesh Mani", t:2, p:60, s:"conglomerate", roles:[
    ["sharaf","Chief Executive Officer - Suha Hospitality","executive","ns"]]},
  {id:"mark_jenkins", n:"Mark Jenkins", t:2, p:60, s:"consumer_disc", roles:[
    ["al_ghandi","Chief Executive Officer","executive","ns"]]},
  {id:"philippe_zuber", n:"Philippe Zuber", t:2, p:60, s:"consumer_disc", roles:[
    ["kerzner_intl","Chief Executive Officer","executive","ns"]]},
  {id:"justin_robinson", n:"Justin Robinson", t:2, p:58, s:"consumer_disc", roles:[
    ["kerzner_intl","Chief Financial Officer","executive","ns"]]},
  {id:"celine_assimon", n:"Celine Assimon", t:2, p:58, s:"consumer_disc", roles:[
    ["kerzner_intl","Chief Commercial Officer","executive","ns"]]},
  {id:"paul_baker", n:"Paul Baker", t:2, p:58, s:"consumer_disc", roles:[
    ["kerzner_intl","President - Atlantis","executive","ns"]]},
  {id:"juan_aguilar", n:"Juan Aguilar", t:2, p:58, s:"consumer_disc", roles:[
    ["kerzner_intl","President - Real Estate","executive","ns"]]},
  {id:"hakan_ozkasikci", n:"Hakan Ozkasikci", t:2, p:58, s:"consumer_disc", roles:[
    ["kerzner_intl","Executive Vice President - Design and Technical Services","executive","ns"]]},
  {id:"melissa_salibi", n:"Melissa Salibi", t:2, p:58, s:"consumer_disc", roles:[
    ["kerzner_intl","Chief Human Resources Officer","executive","ns"]]},
  {id:"alexander_knigge", n:"Alexander Knigge", t:2, p:58, s:"consumer_disc", roles:[
    ["kerzner_intl","Chief Digital and Information Officer","executive","ns"]]},
  {id:"john_oddy", n:"John Oddy", t:2, p:58, s:"consumer_disc", roles:[
    ["kerzner_intl","Chief Legal Officer","executive","ns"]]},
  {id:"mattheos_georgiou", n:"Mattheos Georgiou", t:2, p:58, s:"consumer_disc", roles:[
    ["kerzner_intl","Senior Vice President - SIRO and Rare Finds","executive","ns"]]},
  {id:"mohammad_bin_abdullah", n:"Mohammad bin Abdullah Al Gergawi", t:2, p:62, s:"gov", roles:[
    ["dubai_future_fdn","Vice Chairman of the Board of Trustees and Managing Director","board","v"]]},
  {id:"ohood_bint_khalfan", n:"Ohood bint Khalfan Al Roumi", t:2, p:52, s:"gov", roles:[
    ["dubai_future_fdn","Board Member","board","v"]]},
  {id:"saeed_al_eter", n:"Saeed Al Eter Al Dhanhani", t:2, p:52, s:"gov", roles:[
    ["dubai_future_fdn","Board Member (Director General, The Executive Office of Dubai)","board","v"]]},
  {id:"salem_humaid_al", n:"Salem Humaid Al Marri", t:2, p:52, s:"gov", roles:[
    ["mbrsc","Director General","executive","ns"],
    ["dubai_future_fdn","Board Member (Director General, Mohammed Bin Rashid Space Centre)","board","v"]]},
  {id:"amer_ahmad_sharif", n:"Amer Ahmad Sharif", t:2, p:58, s:"gov", roles:[
    ["dubai_future_fdn","Board Member (CEO, Dubai Health)","board","v"],
    ["mbru","President","executive","v"]]},
  {id:"huda_syed_naim", n:"Huda Syed Naim Al Hashimi", t:2, p:52, s:"finance", roles:[
    ["emirates_islamic","Director","board","v"]]},
  {id:"mohammad_kamran_wajid", n:"Mohammad Kamran Wajid", t:2, p:60, s:"finance", roles:[
    ["emirates_islamic","Deputy Chief Executive Officer","executive","v"]]},
  {id:"mahdi_al_kazim", n:"Mahdi Al Kazim", t:2, p:58, s:"finance", roles:[
    ["emirates_islamic","Chief Risk Officer","executive","v"]]},
  {id:"farida_mohammad_rafi", n:"Farida Mohammad Rafi", t:2, p:58, s:"finance", roles:[
    ["emirates_islamic","Chief Human Resources Officer","executive","v"]]},
  {id:"mohamed_al_hadi", n:"Mohamed Al Hadi", t:2, p:46, s:"finance", roles:[
    ["emirates_islamic","Head of Retail Banking and Wealth Management","executive","v"]]},
  {id:"vivek_shah", n:"Vivek Shah", t:2, p:46, s:"finance", roles:[
    ["emirates_islamic","Head of Corporate Banking","executive","v"]]},
  {id:"ebrahim_khalil_qayed", n:"Ebrahim Khalil Qayed", t:2, p:46, s:"finance", roles:[
    ["emirates_islamic","Head of Treasury and Markets","executive","v"]]},
  {id:"abdulsalam_kilani", n:"Abdulsalam Kilani", t:2, p:46, s:"finance", roles:[
    ["emirates_islamic","Head of Shariah","executive","v"]]},
  {id:"rasha_buhumaid", n:"Rasha Buhumaid", t:2, p:58, s:"education", roles:[
    ["mbru","Dean, College of Medicine and Graduate Medical Education","executive","v"]]},
  {id:"mohamed_jamal", n:"Mohamed Jamal", t:2, p:58, s:"education", roles:[
    ["mbru","Dean, Hind Bint Maktoum College of Nursing and Midwifery","executive","ns"]]},
  {id:"nezam_al_nsair", n:"Nezam Al Nsair", t:2, p:58, s:"education", roles:[
    ["mbru","Dean of Research and Graduate Studies","executive","ns"]]},
  {id:"stefan_du_plessis", n:"Stefan Du Plessis", t:2, p:58, s:"education", roles:[
    ["mbru","Dean of Student Affairs","executive","ns"]]},
  {id:"isabel_jennings", n:"Isabel Jennings", t:2, p:58, s:"education", roles:[
    ["mbru","Vice President, Administration and Professional Services","executive","ns"]]},
  {id:"mutairu_ezimokhai", n:"Mutairu Ezimokhai", t:2, p:58, s:"education", roles:[
    ["mbru","Senior Advisor, President's Office","executive","v"]]},
  {id:"sima_ganwani_ved", n:"Sima Ganwani Ved", t:2, p:62, s:"consumer_disc", roles:[
    ["apparel","Founder and Chairwoman","board","v"]]},
  {id:"neeraj_teckchandani", n:"Neeraj Teckchandani", t:2, p:60, s:"consumer_disc", roles:[
    ["apparel","Chief Executive Officer","executive","v"]]},
  {id:"kamal_kotak", n:"Kamal Kotak", t:2, p:58, s:"consumer_disc", roles:[
    ["apparel","Chief Business Officer","executive","v"]]},
  {id:"amit_samdaria", n:"Amit Samdaria", t:2, p:58, s:"consumer_disc", roles:[
    ["apparel","Chief Financial Officer","executive","v"]]},
  {id:"krishnan_gopi", n:"Krishnan Gopi", t:2, p:58, s:"consumer_disc", roles:[
    ["apparel","Chief Transformation Officer","executive","ns"]]},
  {id:"anda_dalati", n:"Anda Dalati", t:2, p:58, s:"consumer_disc", roles:[
    ["apparel","Chief Marketing Officer","executive","ns"]]},
  {id:"neethu_abraham", n:"Neethu Abraham", t:2, p:58, s:"consumer_disc", roles:[
    ["apparel","General Counsel - Legal","executive","ns"]]},
  {id:"rabie_atieh", n:"Rabie Atieh", t:2, p:60, s:"industry", roles:[
    ["transguard","Chief Executive Officer","executive","ns"]]},
  {id:"michael_doersam", n:"Michael Doersam", t:2, p:52, s:"industry", roles:[
    ["emirates_leisure","Board Member - MMI/Emirates Leisure Retail","board","v"],
    ["transguard","Director (Board of Directors)","board","ns"]]},
  {id:"nidal_khatib", n:"Nidal Khatib", t:2, p:52, s:"industry", roles:[
    ["transguard","Director (Board of Directors)","board","ns"]]},
  {id:"boutros_maroun_boutros", n:"Boutros Maroun Boutros", t:2, p:52, s:"industry", roles:[
    ["emirates_catering","Director, Board of Directors","board","v"]]},
  {id:"michael_franz_doersam", n:"Michael Franz Doersam", t:2, p:52, s:"industry", roles:[
    ["emirates_catering","Director, Board of Directors","board","v"]]},
  {id:"muna_abdalla_abdulrahman", n:"Muna Abdalla Abdulrahman Abdalla Alabdouli", t:2, p:52, s:"industry", roles:[
    ["emirates_catering","Director, Board of Directors","board","v"]]},
  {id:"thomas_ney", n:"Thomas Ney", t:2, p:52, s:"industry", roles:[
    ["emirates_catering","Director, Board of Directors","board","v"]]},
  {id:"salivati_subramanyam", n:"Salivati Subramanyam", t:2, p:58, s:"industry", roles:[
    ["emirates_catering","Chief Financial Officer","executive","ns"]]},
  {id:"faysal_moufarrej", n:"Faysal Moufarrej", t:2, p:58, s:"industry", roles:[
    ["emirates_catering","Chief Operating Officer","executive","ns"]]},
  {id:"rachel_woolstone", n:"Rachel Woolstone", t:2, p:58, s:"industry", roles:[
    ["emirates_catering","Senior Vice President, Human Resources","executive","ns"]]},
  {id:"hisham_mansour", n:"Hisham Mansour", t:2, p:62, s:"finance", roles:[
    ["cfi_financial","Chairman","board","v"]]},
  {id:"eduardo_fakhoury", n:"Eduardo Fakhoury", t:2, p:62, s:"finance", roles:[
    ["cfi_financial","Vice Chairman","board","v"]]},
  {id:"ziad_melhem", n:"Ziad Melhem", t:2, p:60, s:"finance", roles:[
    ["cfi_financial","Group Chief Executive Officer","executive","v"]]},
  {id:"mazen_abbas", n:"Mazen Abbas", t:2, p:58, s:"finance", roles:[
    ["cfi_financial","Chief Finance Officer and Board Member","executive","v"]]},
  {id:"karim_malas", n:"Karim Malas", t:2, p:58, s:"finance", roles:[
    ["cfi_financial","Chief Operating Officer","executive","ns"]]},
  {id:"martin_kiuru", n:"Martin Kiuru", t:2, p:58, s:"finance", roles:[
    ["cfi_financial","Chief Technology Officer","executive","v"]]},
  {id:"ahmad_khatib", n:"Ahmad Khatib", t:2, p:58, s:"finance", roles:[
    ["cfi_financial","Chief Business Development Officer","executive","v"]]},
  {id:"omar_khaled", n:"Omar Khaled", t:2, p:58, s:"finance", roles:[
    ["cfi_financial","Chief Marketing Officer","executive","ns"]]},
  {id:"zarrin_baig", n:"Zarrin Baig", t:2, p:58, s:"finance", roles:[
    ["cfi_financial","Group Executive Director, Human Resources","executive","ns"]]},
  {id:"issam_galadari", n:"Issam Galadari", t:2, p:60, s:"health", roles:[
    ["ithra_dubai","Founder, Director and CEO","executive","v"],
    ["dhcc","Chief Executive Officer","executive","v"]]},
  {id:"allae_almanini", n:"Allae Almanini", t:2, p:58, s:"health", roles:[
    ["dhcc","Chief Operating Officer","executive","v"]]},
  {id:"hein_van_eck", n:"Hein van Eck", t:2, p:60, s:"health", roles:[
    ["mediclinic_me","Chief Executive Officer","executive","v"]]},
  {id:"ahmed_ali", n:"Ahmed Ali", t:2, p:58, s:"health", roles:[
    ["mediclinic_me","Executive Director","executive","v"]]},
  {id:"michele_rosso", n:"Michele Rosso", t:2, p:58, s:"health", roles:[
    ["mediclinic_me","Chief Financial Officer","executive","v"]]},
  {id:"jacques_kobersy", n:"Jacques Kobersy", t:2, p:58, s:"health", roles:[
    ["mediclinic_me","Chief Medical Officer","executive","v"]]},
  {id:"zainab_alsaffar", n:"Zainab Alsaffar", t:2, p:58, s:"health", roles:[
    ["mediclinic_me","Chief HR Officer","executive","v"]]},
  {id:"omar_al_hassan", n:"Omar Al Hassan", t:2, p:60, s:"utilities", roles:[
    ["noor_energy_1","Executive Managing Director","executive","v"]]},
  {id:"miguel_angel_cruz", n:"Miguel Angel Cruz", t:2, p:58, s:"utilities", roles:[
    ["noor_energy_1","Chief Technical Officer","executive","v"]]},
  {id:"ranganathan_sundar", n:"Ranganathan Sundar", t:2, p:58, s:"utilities", roles:[
    ["noor_energy_1","Chief Financial Officer","executive","v"]]},
  {id:"zakaria_ramram", n:"Zakaria Ramram", t:2, p:58, s:"utilities", roles:[
    ["noor_energy_1","Chief Operating Officer","executive","v"]]},
  {id:"zakir_hossain", n:"Zakir Hossain", t:2, p:58, s:"utilities", roles:[
    ["noor_energy_1","Deputy Chief Financial Officer","executive","v"]]},
  {id:"marcelino_perez", n:"Marcelino Perez", t:2, p:58, s:"utilities", roles:[
    ["noor_energy_1","Project Director","executive","v"]]},
  {id:"bruno_pereira", n:"Bruno Pereira", t:2, p:46, s:"utilities", roles:[
    ["noor_energy_1","Head of Reliability","executive","v"]]},
  {id:"juma_al_matrooshi", n:"Juma Al Matrooshi", t:2, p:62, s:"gov", roles:[
    ["diez","Assistant Executive Chairman, Investments and Partnerships","executive","v"]]},
  {id:"badr_buhannad", n:"Badr Buhannad", t:2, p:58, s:"gov", roles:[
    ["dsoa","Director General, Dubai Silicon Oasis","executive","ns"],
    ["diez","Director General, Dubai Silicon Oasis","executive","v"]]},
  {id:"obaid_saif_mohammed", n:"Obaid Saif Mohammed Karaa Al Nuaimi", t:2, p:60, s:"gov", roles:[
    ["dcaa","Chief Executive Officer, Aviation Security and Accident Investigation","executive","v"]]},
  {id:"waleed_mohammad_al", n:"Waleed Mohammad Al Zaabi", t:2, p:62, s:"realestate", roles:[
    ["tiger","Chairman","board","v"]]},
  {id:"amer_walid_al", n:"Amer Walid Al Zoubi", t:2, p:60, s:"realestate", roles:[
    ["tiger","CEO of Tiger Properties","executive","v"]]},
  {id:"juma_al_majid", n:"Juma Al Majid", t:2, p:62, s:"conglomerate", roles:[
    ["al_majid_property","Founder & Chairman","board","v"],
    ["al_majid_motors","Founder and Chairman","board","v"],
    ["jumaalmajid","Visionary Founder and Chairman","board","v"]]},
  {id:"tarig_shalabi", n:"Tarig Shalabi", t:2, p:60, s:"conglomerate", roles:[
    ["al_majid_property","Group Chief Executive Officer","executive","v"],
    ["al_majid_motors","Group Chief Executive Officer","executive","v"],
    ["jumaalmajid","Group Chief Executive Officer","executive","v"]]},
  {id:"akef_al_attar", n:"Akef Al Attar", t:2, p:58, s:"conglomerate", roles:[
    ["jumaalmajid","Group Chief Finance Officer","executive","v"]]},
  {id:"jawad_abu_farha", n:"Jawad Abu Farha", t:2, p:58, s:"conglomerate", roles:[
    ["al_majid_motors","Group Chief Information Officer","executive","v"],
    ["jumaalmajid","Group Chief Information Officer","executive","v"]]},
  {id:"khalid_mustafa", n:"Khalid Mustafa", t:2, p:58, s:"conglomerate", roles:[
    ["jumaalmajid","Group Chief Internal Audit Officer","executive","v"]]},
  {id:"hazem_el_kholy", n:"Hazem El-kholy", t:2, p:58, s:"conglomerate", roles:[
    ["al_majid_motors","Group Chief Investment Officer","executive","v"],
    ["jumaalmajid","Chief Investment Officer","executive","v"]]},
  {id:"shaukat_ali_mir", n:"Shaukat Ali Mir", t:2, p:58, s:"conglomerate", roles:[
    ["jumaalmajid","Chief Contracting Officer","executive","v"]]},
  {id:"talib_abdulkarim_julfar", n:"Talib Abdulkarim Julfar", t:2, p:58, s:"conglomerate", roles:[
    ["jumaalmajid","Chief Project Development Officer","executive","v"]]},
  {id:"abduselam_hamde", n:"Abduselam Hamde", t:2, p:58, s:"conglomerate", roles:[
    ["al_majid_motors","Group Chief Strategy Officer and Group Chief Human Capital Officer","executive","v"],
    ["jumaalmajid","Group Chief Human Capital Officer & Group Chief Strategy Officer","executive","v"]]},
  {id:"ziyad_shahrouri", n:"Ziyad Shahrouri", t:2, p:58, s:"conglomerate", roles:[
    ["jumaalmajid","Chief Property Officer","executive","v"]]},
  {id:"moafaq_ahmad_al", n:"Moafaq Ahmad Al Gaddah", t:2, p:62, s:"realestate", roles:[
    ["mag_lifestyle","Chairman - MAG Group Holding","board","v"],
    ["mag","Chairman","board","v"]]},
  {id:"talal_moafaq_al", n:"Talal Moafaq Al Gaddah", t:2, p:62, s:"realestate", roles:[
    ["mag_lifestyle","Senior Executive Vice Chairman","board","ns"],
    ["mag","Senior Executive Vice Chairman","executive","v"]]},
  {id:"ahmad_al_gaddah", n:"Ahmad Al Gaddah", t:2, p:60, s:"realestate", roles:[
    ["mag","Chief Executive Officer","executive","v"]]},
  {id:"sheikh_saeed_bin", n:"Sheikh Saeed bin Ahmed bin Khalifa Al Maktoum", t:2, p:58, s:"gov", roles:[
    ["dubai_maritime_auth","Executive Director","executive","v"]]},
  {id:"pnc_menon", n:"PNC Menon", t:2, p:52, s:"realestate", roles:[
    ["sobha_realty","Founder","board","v"]]},
  {id:"ravi_menon", n:"Ravi Menon", t:2, p:62, s:"realestate", roles:[
    ["sobha_realty","Chairman of Sobha Group","board","v"]]},
  {id:"francis_alfred", n:"Francis Alfred", t:2, p:60, s:"realestate", roles:[
    ["sobha_realty","Managing Director","executive","v"]]},
  {id:"jyoti_kumar_agarwal", n:"Jyoti Kumar Agarwal", t:2, p:58, s:"realestate", roles:[
    ["sobha_realty","Group CFO","executive","v"]]},
  {id:"ashish_parakh", n:"Ashish Parakh", t:2, p:58, s:"realestate", roles:[
    ["sobha_realty","Group Chief Sales and Marketing Officer","executive","v"]]},
  {id:"vinit_parikh", n:"Vinit Parikh", t:2, p:58, s:"realestate", roles:[
    ["sobha_realty","Chief Sales Officer Sobha Realty","executive","v"]]},
  {id:"vipin_das", n:"Vipin Das", t:2, p:60, s:"realestate", roles:[
    ["sobha_realty","Chief Executive Officer Sobha Realty USA","executive","v"]]},
  {id:"james_marvin", n:"James Marvin", t:2, p:60, s:"realestate", roles:[
    ["sobha_realty","Chief Executive Officer PNC Architects","executive","v"]]},
  {id:"olaf_wagner", n:"Olaf Wagner", t:2, p:58, s:"realestate", roles:[
    ["sobha_realty","Head – Quality & Technology","executive","v"]]},
  {id:"patrick_chalhoub", n:"Patrick Chalhoub", t:2, p:62, s:"consumer_disc", roles:[
    ["chalhoub","Executive Chairman","executive","v"]]},
  {id:"michael_chalhoub", n:"Michael Chalhoub", t:2, p:60, s:"consumer_disc", roles:[
    ["faces","CEO, Chalhoub Group (parent company of Faces)","executive","v"],
    ["chalhoub","Chief Executive Officer","executive","v"]]},
  {id:"tracey_griffin", n:"Tracey Griffin", t:2, p:58, s:"consumer_disc", roles:[
    ["chalhoub","Chief Financial Officer","executive","v"]]},
  {id:"kamran_abbasi", n:"Kamran Abbasi", t:2, p:58, s:"consumer_disc", roles:[
    ["chalhoub","Chief Data and Technology Officer","executive","v"]]},
  {id:"marco_andreu", n:"Marco Andreu", t:2, p:58, s:"consumer_disc", roles:[
    ["chalhoub","Chief Operating Officer","executive","v"]]},
  {id:"nada_boutros", n:"Nada Boutros", t:2, p:58, s:"consumer_disc", roles:[
    ["chalhoub","Chief Legal Officer","executive","v"]]},
  {id:"amit_keswani", n:"Amit Keswani", t:2, p:58, s:"consumer_disc", roles:[
    ["chalhoub","Chief Omnichannel and AI Officer","executive","v"]]},
  {id:"wassim_eid", n:"Wassim Eid", t:2, p:58, s:"consumer_disc", roles:[
    ["chalhoub","President of People & Culture","executive","v"]]},
  {id:"david_vercruysse", n:"David Vercruysse", t:2, p:58, s:"consumer_disc", roles:[
    ["level_shoes","President, Managed Companies Vertical (incl. Level Shoes), Chalhoub Group","executive","v"],
    ["chalhoub","President of Managed Companies Vertical","executive","v"]]},
  {id:"jasmina_banda", n:"Jasmina Banda", t:2, p:58, s:"consumer_disc", roles:[
    ["chalhoub","President of Joint Ventures","executive","v"]]},
  {id:"fadi_jabbour", n:"Fadi Jabbour", t:2, p:58, s:"consumer_disc", roles:[
    ["chalhoub","Chief of Country Managers","executive","v"]]},
  {id:"mohammed_abdullatif_ibrahim", n:"Mohammed Abdullatif Ibrahim Galadari", t:2, p:62, s:"conglomerate", roles:[
    ["galadari_brothers","Co-Chairman and Group CEO","board","v"]]},
  {id:"suhail_abdullatif_ibrahim", n:"Suhail Abdullatif Ibrahim Galadari", t:2, p:62, s:"conglomerate", roles:[
    ["galadari_brothers","Co-Chairman","board","v"]]},
  {id:"ibrahim_abdullatif_ibrahim", n:"Ibrahim Abdullatif Ibrahim Galadari", t:2, p:52, s:"conglomerate", roles:[
    ["galadari_brothers","Group Chief Investment Officer and Director","board","v"]]},
  {id:"hesham_mir_hashem", n:"Hesham Mir Hashem Khoory", t:2, p:52, s:"conglomerate", roles:[
    ["galadari_brothers","Director","board","v"]]},
  {id:"mohamed_al_shirawi", n:"Mohamed Al Shirawi", t:2, p:62, s:"industry", roles:[
    ["al_shirawi","Chairman","board","v"]]},
  {id:"hisham_al_shirawi", n:"Hisham Al Shirawi", t:2, p:62, s:"industry", roles:[
    ["al_shirawi","Senior Vice Chairman and Chief Executive Officer of Oasis Enterprises","executive","v"]]},
  {id:"khalid_al_shirawi", n:"Khalid Al Shirawi", t:2, p:62, s:"industry", roles:[
    ["al_shirawi","Senior Vice Chairman","board","v"]]},
  {id:"sumeet_valrani", n:"Sumeet Valrani", t:2, p:62, s:"industry", roles:[
    ["al_shirawi","Senior Vice Chairman","board","v"]]},
  {id:"navin_valrani", n:"Navin Valrani", t:2, p:62, s:"industry", roles:[
    ["al_shirawi","Vice Chairman and Managing Director","executive","v"]]},
  {id:"kabir_valrani", n:"Kabir Valrani", t:2, p:62, s:"industry", roles:[
    ["al_shirawi","Vice Chairman and CEO of Aswan International Engineering and Modern Plastic Industry","executive","v"]]},
  {id:"abdulla_hisham_al", n:"Abdulla Hisham Al Shirawi", t:2, p:60, s:"industry", roles:[
    ["al_shirawi","Deputy CEO of Oasis Enterprises and Al Shirawi Solar","executive","v"]]},
  {id:"rohan_navin_valrani", n:"Rohan Navin Valrani", t:2, p:60, s:"industry", roles:[
    ["al_shirawi","Deputy CEO of Engineering & Healthcare Services Group","executive","v"]]},
  {id:"samir_gargash", n:"Samir Gargash", t:2, p:62, s:"consumer_disc", roles:[
    ["gargash","Group Chairman","board","v"]]},
  {id:"shehab_gargash", n:"Shehab Gargash", t:2, p:60, s:"consumer_disc", roles:[
    ["gargash","Managing Director & Group CEO","executive","v"]]},
  {id:"walid_hizaoui", n:"Walid Hizaoui", t:2, p:58, s:"consumer_disc", roles:[
    ["gargash","Group Chief Strategy Officer","executive","v"]]},
  {id:"essa_harab_khalifa", n:"Essa Harab Khalifa bin Hadher", t:2, p:60, s:"gov", roles:[
    ["det","CEO of Economic Strategy Sector","executive","v"]]},
  {id:"sahia_sajjad_ahmed", n:"Sahia Sajjad Ahmed", t:2, p:60, s:"gov", roles:[
    ["det","CEO of Regulatory Policy and Governance Sector","executive","v"]]},
  {id:"saad_mohammed_al", n:"Saad Mohammed Al Awadhi", t:2, p:60, s:"gov", roles:[
    ["det","CEO of Corporate Support Services Sector","executive","v"]]},
  {id:"khaled_hassan_mohammed", n:"Khaled Hassan Mohammed Mubasheri", t:2, p:60, s:"gov", roles:[
    ["det","CEO of Legislation and Disputes Sector","executive","v"]]},
  {id:"yousuf_ahmed_yousuf", n:"Yousuf Ahmed Yousuf Abdullah Lootah", t:2, p:60, s:"gov", roles:[
    ["det","CEO of Strategy and Corporate Performance Sector","executive","v"]]},
  {id:"salma_ali_saif", n:"Salma Ali Saif Saeed bin Hareb", t:2, p:60, s:"industry", roles:[
    ["economic_zones_world","Chief Executive Officer","executive","ns"]]},
  {id:"mudassir_sheikha", n:"Mudassir Sheikha", t:2, p:60, s:"tech", roles:[
    ["careem","Chief Executive Officer and Co-Founder","executive","ns"]]},
  {id:"martin_gaard_christiansen", n:"Martin Gaard Christiansen", t:2, p:58, s:"industry", roles:[
    ["unifeeder","CEO, Unifeeder Europe & Americas","executive","v"]]},
  {id:"j_rgen_gylling", n:"Jørgen Gylling", t:2, p:58, s:"industry", roles:[
    ["unifeeder","CFO, Unifeeder Europe & Americas","executive","v"]]},
  {id:"mie_letager_kjeldsen", n:"Mie Letager Kjeldsen", t:2, p:58, s:"industry", roles:[
    ["unifeeder","Chief Legal Officer, Unifeeder Europe & Americas","executive","v"]]},
  {id:"s_ren_heegaard", n:"Søren Heegaard", t:2, p:58, s:"industry", roles:[
    ["unifeeder","COO, Unifeeder Europe & Americas","executive","v"]]},
  {id:"s_ren_castbak", n:"Søren Castbak", t:2, p:58, s:"industry", roles:[
    ["unifeeder","Chief Commercial Officer, Unifeeder Europe & Americas","executive","v"]]},
  {id:"florian_pein", n:"Florian Pein", t:2, p:58, s:"industry", roles:[
    ["unifeeder","Chief Customer Experience Officer, Unifeeder Europe & Americas","executive","v"]]},
  {id:"lykke_saksager_svare", n:"Lykke Saksager Svare", t:2, p:58, s:"industry", roles:[
    ["unifeeder","Chief People Officer, Unifeeder Europe & Americas","executive","v"]]},
  {id:"martin_s_vs", n:"Martin Søvsø Nyhuus", t:2, p:58, s:"industry", roles:[
    ["unifeeder","Chief Information Officer, Unifeeder Europe & Americas","executive","v"]]},
  {id:"ganesh_raj", n:"Ganesh Raj", t:2, p:58, s:"industry", roles:[
    ["unifeeder","CEO, Unifeeder Asia/Middle East/Africa (AMEA); Global COO, Marine Services, DP World","executive","v"]]},
  {id:"nils_smedegaard_andersen", n:"Nils Smedegaard Andersen", t:2, p:62, s:"industry", roles:[
    ["unifeeder","Chairman of the Board","board","v"]]},
  {id:"kasper_moos", n:"Kasper Moos", t:2, p:60, s:"industry", roles:[
    ["p_o_ferries","Chief Executive Officer","executive","v"]]},
  {id:"jonathan_campbell", n:"Jonathan Campbell", t:2, p:58, s:"industry", roles:[
    ["p_o_ferries","Chief Financial Officer","executive","v"]]},
  {id:"wassim_arabi", n:"Wassim Arabi", t:2, p:58, s:"consumer_disc", roles:[
    ["ikea_al_futtaim","President - Retail Division - Al-Futtaim Group","executive","v"]]},
  {id:"marwan_shehadeh", n:"Marwan Shehadeh", t:2, p:58, s:"consumer_disc", roles:[
    ["ikea_al_futtaim","Group Director - Corporate Development - Al-Futtaim Group","executive","v"]]},
  {id:"haider_al_enzi", n:"Haider Al Enzi", t:2, p:60, s:"consumer_disc", roles:[
    ["ikea_al_futtaim","Managing Director - Al-Futtaim Health","executive","v"]]},
  {id:"naaman_atallah", n:"Naaman Atallah", t:2, p:58, s:"consumer_disc", roles:[
    ["dubai_properties","Chief Executive Officer (Dubai Properties)","executive","v"],
    ["ikea_al_futtaim","President - Al-Futtaim Real Estate","executive","v"]]},
  {id:"vinod_jayan", n:"Vinod Jayan", t:2, p:60, s:"consumer_disc", roles:[
    ["ikea_al_futtaim","Managing Director - Al-Futtaim IKEA (UAE/Oman/Qatar/Egypt)","executive","ns"]]},
  {id:"michael_heyes", n:"Michael Heyes", t:2, p:58, s:"consumer_disc", roles:[
    ["meydan","Chief Financial Officer - Dubai Holding Hospitality (owner of The Meydan Hotel)","executive","v"]]},
  {id:"ziad_sleiman", n:"Ziad Sleiman", t:2, p:46, s:"consumer_disc", roles:[
    ["meydan","General Manager - The Meydan Hotel","executive","v"]]},
  {id:"hamed_ahli", n:"Hamed Ahli", t:2, p:46, s:"consumer_disc", roles:[
    ["meydan","Head of Meydan Free Zone","executive","ns"]]},
  {id:"anisha_sagar", n:"Anisha Sagar", t:2, p:46, s:"consumer_disc", roles:[
    ["meydan","Head of Marketing and Communications - Meydan Free Zone","executive","ns"]]},
  {id:"ghanim_al_falasi", n:"Ghanim Al Falasi", t:2, p:58, s:"gov", roles:[
    ["dsoa","Senior Vice President, Director General Office","executive","ns"]]},
  {id:"jamal_bin_marghoob", n:"Jamal Bin Marghoob", t:2, p:58, s:"gov", roles:[
    ["dsoa","Vice President, Client and Community Relations","executive","ns"]]},
  {id:"ahmad_hassan_alzaabi", n:"Ahmad Hassan Alzaabi", t:2, p:58, s:"gov", roles:[
    ["dsoa","Vice President, Commercial Services","executive","ns"]]},
  {id:"khawla_saeed_alfalasi", n:"Khawla Saeed Alfalasi", t:2, p:58, s:"gov", roles:[
    ["dsoa","Vice President, Shared Services","executive","ns"]]},
  {id:"mahir_abdulkarim_julfar", n:"Mahir Abdulkarim Julfar", t:2, p:58, s:"consumer_disc", roles:[
    ["dwtc","Executive Vice President, Dubai World Trade Centre","executive","ns"]]},
  {id:"edward_s_knight", n:"Edward S. Knight", t:2, p:52, s:"finance", roles:[
    ["nasdaq_dubai","Board Member","board","ns"]]},
  {id:"george_moller", n:"George Moller", t:2, p:52, s:"finance", roles:[
    ["nasdaq_dubai","Board Member","board","ns"]]},
  {id:"jamal_nasser_lootah", n:"Jamal Nasser Lootah", t:2, p:52, s:"finance", roles:[
    ["nasdaq_dubai","Board Member","board","ns"]]},
  {id:"rashid_al_shamsi", n:"Rashid Al Shamsi", t:2, p:52, s:"finance", roles:[
    ["nasdaq_dubai","Board Member","board","ns"]]},
  {id:"hamed_ali", n:"Hamed Ali", t:2, p:60, s:"finance", roles:[
    ["borse_dubai","Chief Executive Officer, Nasdaq Dubai and Dubai Financial Market","executive","ns"],
    ["nasdaq_dubai","Chief Executive Officer","executive","ns"]]},
  {id:"abdulla_saeed_belyoahah", n:"Abdulla Saeed Belyoahah", t:2, p:52, s:"finance", roles:[
    ["national_bonds","Board Member","board","ns"]]},
  {id:"ali_rashid_al", n:"Ali Rashid Al Mazroei", t:2, p:52, s:"finance", roles:[
    ["national_bonds","Board Member","board","ns"]]},
  {id:"huraiz_almur_bin", n:"Huraiz Almur Bin Huraiz", t:2, p:52, s:"finance", roles:[
    ["cda_dubai","CEO of Regulation and Social Services Sector","executive","v"],
    ["national_bonds","Board Member","board","ns"]]},
  {id:"jamal_saeed_juma", n:"Jamal Saeed Juma bin Ghalaita", t:2, p:52, s:"finance", roles:[
    ["national_bonds","Board Member","board","ns"]]},
  {id:"mohammed_qasim_al", n:"Mohammed Qasim Al Ali", t:2, p:60, s:"finance", roles:[
    ["national_bonds","Group Chief Executive Officer","executive","ns"]]},
  {id:"saqib_mahmood", n:"Saqib Mahmood", t:2, p:58, s:"finance", roles:[
    ["national_bonds","Group Chief Commercial Officer","executive","ns"]]},
  {id:"afif_ramadan", n:"Afif Ramadan", t:2, p:58, s:"finance", roles:[
    ["national_bonds","Group Chief Financial Officer","executive","ns"]]},
  {id:"bashar_alrosan", n:"Bashar Alrosan", t:2, p:62, s:"materials", roles:[
    ["ducab","Chairman","board","ns"]]},
  {id:"khaled_lootah", n:"Khaled Lootah", t:2, p:62, s:"materials", roles:[
    ["ducab","Vice Chairman","board","ns"]]},
  {id:"gert_hoefman", n:"Gert Hoefman", t:2, p:52, s:"materials", roles:[
    ["ducab","Board Member","board","ns"]]},
  {id:"ahmad_belyouha", n:"Ahmad Belyouha", t:2, p:52, s:"materials", roles:[
    ["diac","Vice-Chairman","board","v"],
    ["ducab","Board Member","board","ns"]]},
  {id:"sami_najati", n:"Sami Najati", t:2, p:52, s:"materials", roles:[
    ["ducab","Board Member","board","ns"]]},
  {id:"matteo_bavaresco", n:"Matteo Bavaresco", t:2, p:60, s:"materials", roles:[
    ["ducab","Group Chief Executive Officer","executive","ns"]]},
  {id:"mohamed_al_ahmedi", n:"Mohamed Al Ahmedi", t:2, p:60, s:"materials", roles:[
    ["ducab","Chief Executive Officer, Ducab Metal Business","executive","ns"]]},
  {id:"charles_mellagui", n:"Charles Mellagui", t:2, p:60, s:"materials", roles:[
    ["ducab","Chief Executive Officer, Cable Business Unit","executive","ns"]]},
  {id:"ahmad_bin_shafar", n:"Ahmad Bin Shafar", t:2, p:60, s:"utilities", roles:[
    ["empower","Chief Executive Officer","executive","v"]]},
  {id:"tariq_al_yasi", n:"Tariq Al Yasi", t:2, p:58, s:"utilities", roles:[
    ["empower","Chief Operations & Maintenance Officer","executive","ns"]]},
  {id:"ramesh_ramadurai", n:"Ramesh Ramadurai", t:2, p:58, s:"utilities", roles:[
    ["empower","Chief Financial Officer","executive","ns"]]},
  {id:"samer_khoudeir", n:"Samer Khoudeir", t:2, p:58, s:"utilities", roles:[
    ["empower","Chief Sales & Marketing Officer","executive","ns"]]},
  {id:"edgar_qureshi", n:"Edgar Qureshi", t:2, p:58, s:"utilities", roles:[
    ["empower","Chief Commercial Officer","executive","ns"]]},
  {id:"mohamed_kahoor", n:"Mohamed Kahoor", t:2, p:58, s:"utilities", roles:[
    ["empower","Chief Business Support Services Officer","executive","ns"]]},
  {id:"majid_hamad_al", n:"Majid Hamad Al Shamsi", t:2, p:62, s:"education", roles:[
    ["lst_unioncoop","Chairman","board","v"],
    ["univ_of_dubai","Chairman, Board of Trustees","board","ns"]]},
  {id:"eesa_al_bastaki", n:"Eesa Al Bastaki", t:2, p:58, s:"education", roles:[
    ["univ_of_dubai","President","executive","ns"]]},
  {id:"hussain_al_ahmad", n:"Hussain Al Ahmad", t:2, p:58, s:"education", roles:[
    ["univ_of_dubai","Vice-President for Academic Affairs","executive","ns"]]},
  {id:"nasser_al_murraqab", n:"Nasser Al Murraqab", t:2, p:58, s:"education", roles:[
    ["univ_of_dubai","Director of Administration","executive","ns"]]},
  {id:"noor_mohamed_al", n:"Noor Mohamed Al-Bahar", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_talabat","Managing Director, Kuwait","executive","ns"]]},
  {id:"bader_al_ghanim", n:"Bader Al-Ghanim", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_talabat","Chief International Officer (previously Kuwait Managing Director, succeeded by Noor Al-Bahar)","executive","ns"]]},
  {id:"abdullatif_al_mulla", n:"Abdullatif Al Mulla", t:2, p:60, s:"realestate", roles:[
    ["aue","Member, Board of Trustees","board","v"],
    ["imdaad","Chairman of the Board","board","v"],
    ["dubai_properties","Group Chief Executive Officer (Dubai Properties Group) (2015–Jul 2016)","executive","v","former:until Jul 2016"]]},
  {id:"hala_badri", n:"Hala Badri", t:2, p:58, s:"gov", roles:[
    ["dubai_culture","Director General","executive","v"]]},
  {id:"abdul_hamied_seddiqi", n:"Abdul Hamied Seddiqi", t:2, p:62, s:"consumer_disc", roles:[
    ["seddiqi","Chairman (Seddiqi Holding)","board","ns"]]},
  {id:"zulekha_daud", n:"Zulekha Daud", t:2, p:62, s:"health", roles:[
    ["zulekha_healthcare","Founder and Chairperson","board","ns"]]},
  {id:"zanubia_shams", n:"Zanubia Shams", t:2, p:62, s:"health", roles:[
    ["zulekha_healthcare","Co-Chairperson","board","ns"]]},
  {id:"taher_shams", n:"Taher Shams", t:2, p:62, s:"health", roles:[
    ["zulekha_healthcare","Managing Director / Co-Chairperson","executive","ns"]]},
  {id:"murat_cagri_sozer", n:"Murat Cagri Sozer", t:2, p:60, s:"finance", roles:[
    ["network_intl","Group Chief Executive Officer","executive","v"]]},
  {id:"ashish_jain", n:"Ashish Jain", t:2, p:58, s:"finance", roles:[
    ["network_intl","Group Chief Financial Officer","executive","v"]]},
  {id:"jay_razzaq", n:"Jay Razzaq", t:2, p:58, s:"finance", roles:[
    ["network_intl","Group Chief Risk Officer and Group Company Secretary","executive","v"]]},
  {id:"gorkem_koseoglu", n:"Gorkem Koseoglu", t:2, p:58, s:"finance", roles:[
    ["network_intl","Group Chief Customer and AI Officer","executive","v"]]},
  {id:"nelly_boustany", n:"Nelly Boustany", t:2, p:58, s:"finance", roles:[
    ["network_intl","Group Chief Talent & Culture Officer","executive","v"]]},
  {id:"pinar_alpay", n:"Pinar Alpay", t:2, p:58, s:"finance", roles:[
    ["network_intl","Group Chief Product and Marketing Officer","executive","v"]]},
  {id:"soumia_majumdar_mears", n:"Soumia Majumdar-Mears", t:2, p:58, s:"finance", roles:[
    ["network_intl","Group Chief Internal Audit Officer","executive","v"]]},
  {id:"sujit_unni", n:"Sujit Unni", t:2, p:58, s:"finance", roles:[
    ["network_intl","Group Chief Technology Officer","executive","v"]]},
  {id:"abdulaziz_aldahmash", n:"Abdulaziz Aldahmash", t:2, p:60, s:"finance", roles:[
    ["network_intl","Managing Director & Country Head KSA","executive","v"]]},
  {id:"mohammed_al_rumaih", n:"Mohammed Al-Rumaih", t:2, p:52, s:"finance", roles:[
    ["network_intl","Independent Board Member","board","v"]]},
  {id:"essa_ibrahim", n:"Essa Ibrahim", t:2, p:58, s:"tech", roles:[
    ["prypco","President & Co-Founder","executive","v"]]},
  {id:"damien_drap", n:"Damien Drap", t:2, p:58, s:"tech", roles:[
    ["prypco","Chief Operating Officer","executive","v"]]},
  {id:"ana_monteiro", n:"Ana Monteiro", t:2, p:58, s:"tech", roles:[
    ["prypco","Chief Revenue Officer","executive","v"]]},
  {id:"haresh_bajaj", n:"Haresh Bajaj", t:2, p:58, s:"tech", roles:[
    ["prypco","Chief Product Officer","executive","v"]]},
  {id:"denis_agiev", n:"Denis Agiev", t:2, p:58, s:"tech", roles:[
    ["prypco","Chief Technology Officer","executive","v"]]},
  {id:"saad_khan", n:"Saad Khan", t:2, p:58, s:"tech", roles:[
    ["prypco","Chief Compliance Officer & Money Laundering Reporting Officer","executive","v"]]},
  {id:"abdulaziz_hassan_ali", n:"Abdulaziz Hassan Ali Baker", t:2, p:62, s:"consumer_disc", roles:[
    ["gmg","Chairman","board","ns"]]},
  {id:"amira_abdulaziz_baker", n:"Amira Abdulaziz Baker", t:2, p:52, s:"consumer_disc", roles:[
    ["gmg","Executive Board Member","board","ns"]]},
  {id:"kapil_sethi", n:"Kapil Sethi", t:2, p:60, s:"consumer_disc", roles:[
    ["gmg","Deputy Chief Executive Officer","executive","ns"]]},
  {id:"tanisha_govindarajan", n:"Tanisha Govindarajan", t:2, p:58, s:"consumer_disc", roles:[
    ["gmg","Chief Financial Officer","executive","ns"]]},
  {id:"kamal_sharadbhai_shah", n:"Kamal Sharadbhai Shah", t:2, p:58, s:"consumer_disc", roles:[
    ["gmg","Chief Technology Officer","executive","ns"]]},
  {id:"mohamed_humaid_almarri", n:"Mohamed Humaid Almarri", t:2, p:52, s:"finance", roles:[
    ["borse_dubai","Board Member, Dubai Financial Market","board","ns"]]},
  {id:"saeed_rashed_al", n:"Saeed Rashed Al Yateem", t:2, p:52, s:"finance", roles:[
    ["borse_dubai","Board Member, Dubai Financial Market","board","ns"]]},
  {id:"huda_sabil_abdulla", n:"Huda Sabil Abdulla", t:2, p:52, s:"finance", roles:[
    ["borse_dubai","Board Member, Dubai Financial Market","board","ns"]]},
  {id:"khalid_bin_mustahail", n:"Khalid Bin Mustahail Al Mashani", t:2, p:62, s:"finance", roles:[
    ["lst_salambah","Chairman","board","ns"]]},
  {id:"matar_mohamed_al", n:"Matar Mohamed Al Blooshi", t:2, p:62, s:"finance", roles:[
    ["lst_salambah","Deputy Chairman","board","ns"]]},
  {id:"salman_saleh_al", n:"Salman Saleh Al Mahmeed", t:2, p:52, s:"finance", roles:[
    ["lst_salambah","Board Member","board","ns"]]},
  {id:"salim_abdullah_al", n:"Salim Abdullah Al Awadi", t:2, p:52, s:"finance", roles:[
    ["lst_salambah","Independent Board Member","board","ns"]]},
  {id:"zayed_ali_al", n:"Zayed Ali Al Amin", t:2, p:52, s:"finance", roles:[
    ["lst_salambah","Board Member","board","ns"]]},
  {id:"hisham_saleh_al", n:"Hisham Saleh Al Saai", t:2, p:52, s:"finance", roles:[
    ["lst_salambah","Board Member","board","ns"]]},
  {id:"tariq_abdul_hafeedh", n:"Tariq Abdul Hafeedh Al Aujaili", t:2, p:52, s:"finance", roles:[
    ["lst_salambah","Board Member","board","ns"]]},
  {id:"al_hur_mohammed", n:"Al Hur Mohammed Al Swaidi", t:2, p:52, s:"finance", roles:[
    ["lst_salambah","Board Member","board","ns"]]},
  {id:"rafik_nayed", n:"Rafik Nayed", t:2, p:60, s:"finance", roles:[
    ["lst_salambah","Group Chief Executive Officer","executive","ns"]]},
  {id:"qassim_taqawi", n:"Qassim Taqawi", t:2, p:58, s:"finance", roles:[
    ["lst_salambah","Chief Legal Officer","executive","ns"]]},
  {id:"krishnan_hariharan", n:"Krishnan Hariharan", t:2, p:58, s:"finance", roles:[
    ["lst_salambah","Chief Risk Officer","executive","ns"]]},
  {id:"sheikh_adnan_abdullah", n:"Sheikh Adnan Abdullah Al Qattan", t:2, p:62, s:"finance", roles:[
    ["lst_salambah","Chairman, Fatwa and Shari'a Supervisory Board","board","ns"]]},
  {id:"cedwyn_fernandes", n:"Cedwyn Fernandes", t:2, p:58, s:"education", roles:[
    ["middlesex_dubai","Provost and Director","executive","v"]]},
  {id:"michael_gallimore", n:"Michael Gallimore", t:2, p:58, s:"education", roles:[
    ["murdoch_dubai","Dean and Academic President","executive","v"]]},
  {id:"mohamed_ba_matrf", n:"Mohamed Ba Matrf", t:2, p:58, s:"education", roles:[
    ["murdoch_dubai","Executive Director","executive","v"]]},
  {id:"mohamed_vall_m", n:"Mohamed-Vall M. Salem Zein", t:2, p:58, s:"education", roles:[
    ["uow_dubai","President","executive","v"]]},
  {id:"robert_ryan", n:"Robert Ryan", t:2, p:62, s:"education", roles:[
    ["uow_dubai","Chairman of the Board","board","v"]]},
  {id:"marisa_mastroianni", n:"Marisa Mastroianni", t:2, p:52, s:"education", roles:[
    ["uow_dubai","Board Member","board","v"]]},
  {id:"jamil_ahmed", n:"Jamil Ahmed", t:2, p:60, s:"health", roles:[
    ["prime_healthcare","Founder and Managing Director","executive","ns"]]},
  {id:"ali_bin_sebaa", n:"Ali Bin Sebaa Al Marri", t:2, p:58, s:"education", roles:[
    ["mbrsg","Executive President","executive","v"]]},
  {id:"zain_bashir", n:"Zain Bashir", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_talabat","Managing Director Bahrain","executive","ns"]]},
  {id:"ahmad_hamad_bin", n:"Ahmad Hamad Bin Fahad", t:2, p:60, s:"materials", roles:[
    ["dubal","CEO","executive","ns"]]},
  {id:"abdullatif_almukhaizeem", n:"Abdullatif Almukhaizeem", t:2, p:60, s:"energy", roles:[
    ["kpc_trading","Chief Executive Officer","executive","ns"]]},
  {id:"robert_johnson", n:"Robert Johnson", t:2, p:58, s:"energy", roles:[
    ["kpc_trading","Chief Financial Officer","executive","ns"]]},
  {id:"yann_elbaz", n:"Yann Elbaz", t:2, p:58, s:"energy", roles:[
    ["kpc_trading","Chief Commercial Officer","executive","ns"]]},
  {id:"sheikh_khaled_al", n:"Sheikh Khaled Al-Sabah", t:2, p:62, s:"energy", roles:[
    ["kpc_trading","Chairman","board","ns"]]},
  {id:"nasser_bushehab", n:"Nasser BuShehab", t:2, p:60, s:"gov", roles:[
    ["dxbmun","CEO - Planning & Governance Sector","executive","v"]]},
  {id:"maryam_al_muhairi", n:"Maryam Al Muhairi", t:2, p:60, s:"gov", roles:[
    ["dxbmun","CEO - Buildings Regulation and Permits Agency","executive","v"]]},
  {id:"tarek_dufan", n:"Tarek Dufan", t:2, p:58, s:"health", roles:[
    ["american_hospital","Group Medical Advisor","executive","v"]]},
  {id:"mazen_zouwayhed", n:"Mazen Zouwayhed", t:2, p:58, s:"health", roles:[
    ["american_hospital","Medical Director","executive","v"]]},
  {id:"dahlia_jabari", n:"Dahlia Jabari", t:2, p:58, s:"health", roles:[
    ["american_hospital","Group Chief of Brand and Growth","executive","v"]]},
  {id:"tayeb_amanullah_mohammed", n:"Tayeb Amanullah Mohammed Kamali", t:2, p:52, s:"education", roles:[
    ["mbrsg","Board of Trustees Member","board","v"]]},
  {id:"yasar_farouk_jarrar", n:"Yasar Farouk Jarrar", t:2, p:52, s:"education", roles:[
    ["mbrsg","Board of Trustees Member","board","v"]]},
  {id:"imran_inamdar", n:"Imran Inamdar", t:2, p:58, s:"industry", roles:[
    ["drydocks_world","Chief Operating Officer","executive","v"]]},
  {id:"radostin_popov", n:"Radostin Popov", t:2, p:58, s:"industry", roles:[
    ["drydocks_world","Director Commercial & Business Development","executive","v"]]},
  {id:"abdulla_elyas", n:"Abdulla Elyas", t:2, p:58, s:"tech", roles:[
    ["careem","Co-founder","executive","v"]]},
  {id:"magnus_olsson", n:"Magnus Olsson", t:2, p:58, s:"tech", roles:[
    ["careem","Co-founder and Chief Product Architect","executive","v"]]},
  {id:"hamdan_al_shaer", n:"Hamdan Al Shaer", t:2, p:52, s:"industry", roles:[
    ["imdaad","Board Member","board","v"]]},
  {id:"rajiv_sud", n:"Rajiv Sud", t:2, p:52, s:"industry", roles:[
    ["imdaad","Non-Executive Director","board","v"]]},
  {id:"mohammad_al_daboos", n:"Mohammad Al Daboos", t:2, p:52, s:"industry", roles:[
    ["imdaad","Board Member","board","v"]]},
  {id:"mahmood_rasheed", n:"Mahmood Rasheed", t:2, p:58, s:"industry", roles:[
    ["imdaad","Group Chief Operating Officer","executive","v"]]},
  {id:"fatma_mohammad_ahli", n:"Fatma Mohammad Ahli", t:2, p:58, s:"industry", roles:[
    ["imdaad","Chief Financial Officer","executive","v"]]},
  {id:"mohamed_elalfy", n:"Mohamed Elalfy", t:2, p:58, s:"industry", roles:[
    ["imdaad","Chief Information Officer","executive","v"]]},
  {id:"riswana_gaswan", n:"Riswana Gaswan", t:2, p:58, s:"industry", roles:[
    ["imdaad","Director of Legal & Board Secretary","executive","v"]]},
  {id:"haitham_abdelsalam", n:"Haitham Abdelsalam", t:2, p:58, s:"industry", roles:[
    ["imdaad","Executive Director - Operations","executive","v"]]},
  {id:"saeed_ahmed", n:"Saeed Ahmed", t:2, p:58, s:"industry", roles:[
    ["imdaad","Executive Director - Strategy and Assurance","executive","v"]]},
  {id:"kashif_nesar", n:"Kashif Nesar", t:2, p:58, s:"industry", roles:[
    ["imdaad","Executive Director - Subsidiaries","executive","v"]]},
  {id:"jamal_abdulla_lootah", n:"Jamal Abdulla Lootah", t:2, p:60, s:"industry", roles:[
    ["imdaad","Group Chief Executive Officer","executive","ns"]]},
  {id:"adel_mardini", n:"Adel Mardini", t:2, p:60, s:"industry", roles:[
    ["jetex","Founder and Chief Executive Officer","executive","v"]]},
  {id:"julie_goodridge", n:"Julie Goodridge", t:2, p:58, s:"industry", roles:[
    ["jetex","Vice President of Sales, USA","executive","v"]]},
  {id:"masih_imtiaz", n:"Masih Imtiaz", t:2, p:60, s:"realestate", roles:[
    ["imtiaz_developments","Founder and Chief Executive Officer","executive","ns"]]},
  {id:"satish_sanpal", n:"Satish Sanpal", t:2, p:62, s:"conglomerate", roles:[
    ["anax","Founder and Chairman","board","ns"]]},
  {id:"raja_alameddine", n:"Raja Alameddine", t:2, p:60, s:"conglomerate", roles:[
    ["anax","Chief Executive Officer, ANAX Developments","executive","ns"]]},
  {id:"sunny_varkey", n:"Sunny Varkey", t:2, p:62, s:"education", roles:[
    ["gems_education","Chairman and Founder","board","v"]]},
  {id:"dino_varkey", n:"Dino Varkey", t:2, p:60, s:"education", roles:[
    ["gems_education","Group Chief Executive Officer","executive","ns"]]},
  {id:"jay_varkey", n:"Jay Varkey", t:2, p:60, s:"education", roles:[
    ["gems_education","Deputy Chief Executive Officer","executive","ns"]]},
  {id:"lisa_crausby", n:"Lisa Crausby", t:2, p:58, s:"education", roles:[
    ["gems_education","Group Chief Education Officer","executive","v"]]},
  {id:"robert_tarn", n:"Robert Tarn", t:2, p:60, s:"education", roles:[
    ["gems_education","Chief Executive Officer - GEMS School Management","executive","v"]]},
  {id:"nicholas_soar", n:"Nicholas Soar", t:2, p:60, s:"education", roles:[
    ["gems_education","Principal and CEO - GEMS Founders School Dubai South","executive","v"]]},
  {id:"richard_jones", n:"Richard Jones", t:2, p:60, s:"education", roles:[
    ["gems_education","Principal and CEO - GEMS School of Research and Innovation","executive","v"]]},
  {id:"nabil_mohammad_ramadhan", n:"Nabil Mohammad Ramadhan Alahmadi", t:2, p:62, s:"realestate", roles:[
    ["dubai_residential","Chairman","board","v"]]},
  {id:"brigitte_zammit", n:"Brigitte Zammit", t:2, p:52, s:"realestate", roles:[
    ["dubai_residential","Board Member","board","v"]]},
  {id:"ahmad_ali_ahmad", n:"Ahmad Ali Ahmad Meftah AlMarzooqi", t:2, p:52, s:"realestate", roles:[
    ["dubai_residential","Independent Board Member","board","v"]]},
  {id:"fahed_ahmed_saeed", n:"Fahed Ahmed Saeed Mohamed AlAwadhi", t:2, p:52, s:"realestate", roles:[
    ["dubai_residential","Board Member","board","v"]]},
  {id:"badr_yousuf_mohammad", n:"Badr Yousuf Mohammad Ali AlGargawi", t:2, p:52, s:"realestate", roles:[
    ["dubai_residential","Independent Board Member","board","v"]]},
  {id:"ahmed_al_suwaidi", n:"Ahmed Al Suwaidi", t:2, p:60, s:"realestate", roles:[
    ["dubai_residential","Managing Director, DHAM REIT Management","executive","v"]]},
  {id:"umer_anwar", n:"Umer Anwar", t:2, p:58, s:"realestate", roles:[
    ["dubai_residential","Executive Director, Property Management","executive","v"]]},
  {id:"rami_abi_faraj", n:"Rami Abi Faraj", t:2, p:58, s:"realestate", roles:[
    ["dubai_residential","Executive Director, Leasing","executive","v"]]},
  {id:"amjad_abou_said", n:"Amjad Abou Said", t:2, p:46, s:"realestate", roles:[
    ["dubai_residential","Head of Business Development","executive","v"]]},
  {id:"gautam_gurnani", n:"Gautam Gurnani", t:2, p:58, s:"realestate", roles:[
    ["dubai_residential","Investment Committee Member","executive","v"]]},
  {id:"girish_kumar", n:"Girish Kumar", t:2, p:58, s:"realestate", roles:[
    ["dubai_residential","Investment Committee Member","executive","v"]]},
  {id:"deema_darwish", n:"Deema Darwish", t:2, p:58, s:"realestate", roles:[
    ["dubai_residential","Investment Committee Member","executive","v"]]},
  {id:"umar_farooq", n:"Umar Farooq", t:2, p:58, s:"realestate", roles:[
    ["dubai_residential","Investment Committee Member","executive","v"]]},
  {id:"rabah_halawani", n:"Rabah Halawani", t:2, p:58, s:"realestate", roles:[
    ["dubai_residential","Director of Risk Management and Compliance","executive","v"]]},
  {id:"osama_ibrahim_seddiqi", n:"Osama Ibrahim Seddiqi", t:2, p:62, s:"consumer_disc", roles:[
    ["seddiqi","Vice-Chairman, Group Managing Director and Chief Financial Officer","board","v"]]},
  {id:"maarten_geeraerts", n:"Maarten Geeraerts", t:2, p:60, s:"consumer_disc", roles:[
    ["seddiqi","Group Chief Executive Officer","executive","v"]]},
  {id:"mohammed_abdulmagied_seddiqi", n:"Mohammed Abdulmagied Seddiqi", t:2, p:60, s:"consumer_disc", roles:[
    ["seddiqi","Chief Executive Officer, Ahmed Seddiqi","executive","v"]]},
  {id:"hind_abdul_hamied", n:"Hind Abdul Hamied Seddiqi", t:2, p:58, s:"consumer_disc", roles:[
    ["seddiqi","Chief Marketing and Communications Officer; CEO, Dubai Watch Week","executive","v"]]},
  {id:"hassan_abdulmagied_seddiqi", n:"Hassan Abdulmagied Seddiqi", t:2, p:58, s:"consumer_disc", roles:[
    ["seddiqi","Chief Human Capital Officer; CEO, Mizzen","executive","v"]]},
  {id:"christophe_nicaise", n:"Christophe Nicaise", t:2, p:58, s:"consumer_disc", roles:[
    ["seddiqi","Chief Strategy and Business Development Officer","executive","v"]]},
  {id:"mohammed_abdul_hamied", n:"Mohammed Abdul Hamied Seddiqi", t:2, p:58, s:"consumer_disc", roles:[
    ["seddiqi","Deputy CEO, Ahmed Seddiqi; CEO, Swiss Watch Services","executive","v"]]},
  {id:"muna_mohammed_seddiqi", n:"Muna Mohammed Seddiqi", t:2, p:58, s:"consumer_disc", roles:[
    ["seddiqi","Senior Creative Director","executive","v"]]},
  {id:"mahra_abdulmagied_seddiqi", n:"Mahra Abdulmagied Seddiqi", t:2, p:58, s:"consumer_disc", roles:[
    ["seddiqi","Senior Director","executive","v"]]},
  {id:"qasim_ibrahim_seddiqi", n:"Qasim Ibrahim Seddiqi", t:2, p:58, s:"consumer_disc", roles:[
    ["seddiqi","Senior Director","executive","v"]]},
  {id:"mohamed_ghazi_khoory", n:"Mohamed Ghazi Khoory", t:2, p:58, s:"consumer_disc", roles:[
    ["seddiqi","Senior Director, Group Procurement and ICT","executive","v"]]},
  {id:"mohi_din_binhendi", n:"Mohi Din BinHendi", t:2, p:62, s:"consumer_disc", roles:[
    ["binhendi","President and Chairman","board","v"]]},
  {id:"mohammad_binhendi", n:"Mohammad BinHendi", t:2, p:62, s:"consumer_disc", roles:[
    ["binhendi","Deputy Chairman","board","v"]]},
  {id:"abdulsalam_al_madani", n:"Abdulsalam Al Madani", t:2, p:62, s:"conglomerate", roles:[
    ["index","Chairman","board","ns"]]},
  {id:"khalifa_juma_al", n:"Khalifa Juma Al Nabooda", t:2, p:62, s:"conglomerate", roles:[
    ["al_nabooda","Chairman","board","ns"]]},
  {id:"ahmed_baker", n:"Ahmed Baker", t:2, p:62, s:"conglomerate", roles:[
    ["dutco","Chairman","board","v"]]},
  {id:"abdullah_ahmed_al", n:"Abdullah Ahmed Al Moosa", t:2, p:62, s:"conglomerate", roles:[
    ["al_moosa_arenco","Founder & Chairman","board","v"]]},
  {id:"mohammad_khoori", n:"Mohammad Khoori", t:2, p:58, s:"conglomerate", roles:[
    ["al_moosa_arenco","Director - Arenco Real Estate","executive","v"]]},
  {id:"rahul_singh", n:"Rahul Singh", t:2, p:60, s:"conglomerate", roles:[
    ["al_moosa_arenco","Managing Director - Car Rental Division","executive","ns"]]},
  {id:"abdulla_ahmed_al", n:"Abdulla Ahmed Al Ghurair", t:2, p:62, s:"industry", roles:[
    ["eta_ascon","Chairman","board","ns"]]},
  {id:"syed_mohammed_salahuddin", n:"Syed Mohammed Salahuddin", t:2, p:60, s:"industry", roles:[
    ["eta_ascon","Managing Director","executive","ns"]]},
  {id:"tariq_hussain_khansaheb", n:"Tariq Hussain Khansaheb", t:2, p:62, s:"industry", roles:[
    ["khansaheb","Chairman","board","v"]]},
  {id:"abdulrahman_khansaheb", n:"Abdulrahman Khansaheb", t:2, p:60, s:"industry", roles:[
    ["khansaheb","Managing Director","executive","v"]]},
  {id:"mahir_khansaheb", n:"Mahir Khansaheb", t:2, p:60, s:"industry", roles:[
    ["khansaheb","Managing Director","executive","v"]]},
  {id:"chandra_shekhar_challa", n:"Chandra Shekhar Challa", t:2, p:58, s:"industry", roles:[
    ["khansaheb","Finance Director","executive","v"]]},
  {id:"jason_sams", n:"Jason Sams", t:2, p:60, s:"industry", roles:[
    ["khansaheb","Managing Director - Khansaheb Civil Engineering","executive","v"]]},
  {id:"stephen_flint", n:"Stephen Flint", t:2, p:58, s:"industry", roles:[
    ["khansaheb","Advisor to the Owners & Board - Khansaheb Civil Engineering","executive","v"]]},
  {id:"mark_hough", n:"Mark Hough", t:2, p:58, s:"industry", roles:[
    ["khansaheb","Chief Financial Officer - Khansaheb Civil Engineering","executive","v"]]},
  {id:"eirian_morris", n:"Eirian Morris", t:2, p:58, s:"industry", roles:[
    ["khansaheb","Commercial Director - Khansaheb Civil Engineering","executive","v"]]},
  {id:"ryan_emsley", n:"Ryan Emsley", t:2, p:46, s:"industry", roles:[
    ["khansaheb","MEP General Manager - Khansaheb Civil Engineering","executive","v"]]},
  {id:"paul_gallon", n:"Paul Gallon", t:2, p:46, s:"industry", roles:[
    ["khansaheb","Roads & Infrastructure General Manager - Khansaheb Civil Engineering","executive","v"]]},
  {id:"ross_trivett", n:"Ross Trivett", t:2, p:46, s:"industry", roles:[
    ["khansaheb","Interiors & Joinery General Manager - Khansaheb Civil Engineering","executive","v"]]},
  {id:"archie_clift", n:"Archie Clift", t:2, p:58, s:"industry", roles:[
    ["khansaheb","Joinery Divisional Manager - Khansaheb Civil Engineering","executive","v"]]},
  {id:"duncan_payne", n:"Duncan Payne", t:2, p:58, s:"industry", roles:[
    ["khansaheb","Group Support Services Manager - Khansaheb Civil Engineering","executive","v"]]},
  {id:"josegh_jason_anthony", n:"Josegh Jason Anthony", t:2, p:46, s:"industry", roles:[
    ["khansaheb","General Manager - Khansaheb Facilities Management","executive","v"]]},
  {id:"mish_al_mohamed", n:"Mish'al Mohamed Abdullah Moosa AlRaisi", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_unikai","Vice-Chairman (until Oct 2026)","board","v","former:until Oct 2026"]]},
  {id:"ahmed_saif_abdulrahman", n:"Ahmed Saif Abdulrahman AlAshram", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_unikai","Board Member (until Oct 2026)","board","v","former:until Oct 2026"]]},
  {id:"adil_saleh_mohamed", n:"Adil Saleh Mohamed Abdulla Al Ali", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_unikai","Board Member (until Oct 2026)","board","v","former:until Oct 2026"]]},
  {id:"abdulmohsen_al_rashed", n:"Abdulmohsen Al Rashed", t:2, p:62, s:"finance", roles:[
    ["lst_gfh","Chairman","board","ns"]]},
  {id:"ghazi_faisal_alhajeri", n:"Ghazi Faisal Alhajeri", t:2, p:62, s:"finance", roles:[
    ["lst_gfh","Vice Chairman","board","ns"]]},
  {id:"hisham_ahmed_alrayes", n:"Hisham Ahmed Alrayes", t:2, p:60, s:"finance", roles:[
    ["lst_gfh","Group Chief Executive Officer","executive","ns"]]},
  {id:"rajeev_gogia", n:"Rajeev Gogia", t:2, p:58, s:"finance", roles:[
    ["lst_gfh","Group CFO","executive","ns"]]},
  {id:"abdulaziz_abdulhamid_albassa", n:"Abdulaziz Abdulhamid Albassam", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Independent Non-Executive Director","board","ns"]]},
  {id:"abdulla_jehad_alzain", n:"Abdulla Jehad Alzain", t:2, p:52, s:"finance", roles:[
    ["lst_gfh","Independent Director","board","ns"]]},
  {id:"waleed_ahmed_al", n:"Waleed Ahmed Al Mokarrab Al Muhairi", t:2, p:62, s:"industry", roles:[
    ["arabtec","Chairman (2020–2022)","board","ns","former:until Oct 2022"]]},
  {id:"wail_farsakh", n:"Wail Farsakh", t:2, p:60, s:"industry", roles:[
    ["arabtec","Group Chief Executive Officer (until Feb 2021)","executive","ns","former:until Feb 2021"]]},
  {id:"abdullah_mohammed_juma", n:"Abdullah Mohammed Juma Al Naboodah", t:2, p:62, s:"conglomerate", roles:[
    ["al_naboodah","Group Chairman","board","ns"]]},
  {id:"paul_o_flaherty", n:"Paul O'Flaherty", t:2, p:60, s:"conglomerate", roles:[
    ["al_naboodah","Group Chief Executive Officer","executive","ns"]]},
  {id:"senan_abdullah_mohammed", n:"Senan Abdullah Mohammed Al Naboodah", t:2, p:60, s:"conglomerate", roles:[
    ["al_naboodah","Deputy CEO","executive","ns"]]},
  {id:"david_evans", n:"David Evans", t:2, p:60, s:"conglomerate", roles:[
    ["al_naboodah","CEO Al Naboodah Construction Group","executive","ns"]]},
  {id:"haider_ali_khan", n:"Haider Ali Khan", t:2, p:60, s:"tech", roles:[
    ["bayut","CEO of Bayut and dubizzle","executive","ns"]]},
  {id:"khalil_saket", n:"Khalil Saket", t:2, p:60, s:"industry", roles:[
    ["depa_united","Group Chief Executive Officer","executive","ns"]]},
  {id:"nader_mardini", n:"Nader Mardini", t:2, p:58, s:"industry", roles:[
    ["depa_united","Group Chief Financial Officer","executive","ns"]]},
  {id:"muteb_al_shathri", n:"Muteb Al Shathri", t:2, p:62, s:"industry", roles:[
    ["depa_united","Non-Executive Chairman","board","ns"]]},
  {id:"faisal_alareefi", n:"Faisal Alareefi", t:2, p:52, s:"industry", roles:[
    ["depa_united","Non-Executive Director","board","ns"]]},
  {id:"fouad_alrashed", n:"Fouad Alrashed", t:2, p:52, s:"industry", roles:[
    ["depa_united","Independent Non-Executive Director","board","ns"]]},
  {id:"abdulrahman_almodaimeegh", n:"Abdulrahman Almodaimeegh", t:2, p:52, s:"industry", roles:[
    ["depa_united","Non-Executive Director","board","ns"]]},
  {id:"fergus_rossiter", n:"Fergus Rossiter", t:2, p:52, s:"industry", roles:[
    ["depa_united","Independent Non-Executive Director","board","ns"]]},
  {id:"mohammed_bin_turki", n:"Mohammed bin Turki Alsudairy", t:2, p:52, s:"industry", roles:[
    ["depa_united","Non-Executive Director","board","ns"]]},
  {id:"rashid_mubarak_saif", n:"Rashid Mubarak Saif Al Reyami", t:2, p:62, s:"industry", roles:[
    ["al_reyami","Chairman","board","v"]]},
  {id:"rizwan_sajan", n:"Rizwan Sajan", t:2, p:62, s:"conglomerate", roles:[
    ["danube","Founder & Chairman","board","v"]]},
  {id:"anis_sajan", n:"Anis Sajan", t:2, p:62, s:"conglomerate", roles:[
    ["danube","Vice Chairman","board","v"]]},
  {id:"adel_sajan", n:"Adel Sajan", t:2, p:60, s:"conglomerate", roles:[
    ["danube","Group Managing Director","executive","v"]]},
  {id:"madhusudhan_rao", n:"Madhusudhan Rao", t:2, p:60, s:"conglomerate", roles:[
    ["danube","CEO","executive","v"]]},
  {id:"muhammad_rafiq", n:"Muhammad Rafiq", t:2, p:52, s:"industry", roles:[
    ["al_sharqi_shipping","Founder","board","v"]]},
  {id:"kashif_rafiq", n:"Kashif Rafiq", t:2, p:60, s:"industry", roles:[
    ["al_sharqi_shipping","Director & CEO","executive","v"]]},
  {id:"juan_pablo_freile", n:"Juan-Pablo Freile", t:2, p:46, s:"energy", roles:[
    ["dubai_petroleum","General Manager (Dubai Petroleum & Dubai Supply Authority/DUSUP)","executive","v"]]},
  {id:"mohamed_thani_murshed", n:"Mohamed Thani Murshed Al Rumaithi", t:2, p:62, s:"industry", roles:[
    ["arabtec","Chairman (FY2019 directors' report)","board","v","former:until 2020"]]},
  {id:"mohamed_hamad_al", n:"Mohamed Hamad Al Mehairi", t:2, p:62, s:"industry", roles:[
    ["arabtec","Vice Chairman & Chairman of the Executive Committee","board","v","former:until Oct 2022"]]},
  {id:"ghannam_butti_al", n:"Ghannam Butti Al Mazrouei", t:2, p:62, s:"industry", roles:[
    ["arabtec","Board Member & Chairman of the Audit Committee","board","v","former:until Oct 2022"]]},
  {id:"khaleefa_ali_mohamed", n:"Khaleefa Ali Mohamed Abdulla Al Qamzi", t:2, p:62, s:"industry", roles:[
    ["arabtec","Board Member & Chairman of the Nomination and Remuneration Committee","board","v","former:until Oct 2022"]]},
  {id:"saeed_mohamed_al", n:"Saeed Mohamed Al Mehairbi", t:2, p:52, s:"industry", roles:[
    ["arabtec","Board Member","board","v","former:until Oct 2022"]]},
  {id:"tareq_ahmed_al", n:"Tareq Ahmed Al Masaood Al Mehairbi", t:2, p:52, s:"industry", roles:[
    ["arabtec","Board Member","board","v","former:until Oct 2022"]]},
  {id:"khalifa_abdulla_al", n:"Khalifa Abdulla Al Romaithi", t:2, p:52, s:"industry", roles:[
    ["arabtec","Board Member (resigned per FY2019 filing)","board","v","former:until 2019"]]},
  {id:"najeh_awad", n:"Najeh Awad", t:2, p:58, s:"industry", roles:[
    ["arabtec","Acting Group Chief Financial Officer","executive","ns","former:until Oct 2022"]]},
  {id:"yousuf_hamad_al", n:"Yousuf Hamad Al Shaibani", t:2, p:62, s:"tech", roles:[
    ["desc","Chief Executive","executive","v"],
    ["mbrsc","Vice Chairman of the Board of Directors","board","ns"]]},
  {id:"humaid_ali_al", n:"Humaid Ali Al Mohsen", t:2, p:52, s:"tech", roles:[
    ["mbrsc","Board Member","board","ns"]]},
  {id:"mansoor_juma_bu", n:"Mansoor Juma Bu Osaiba", t:2, p:52, s:"tech", roles:[
    ["mbrsc","Board Member","board","ns"]]},
  {id:"omran_sharaf", n:"Omran Sharaf", t:2, p:58, s:"tech", roles:[
    ["mbrsc","Project Director - Emirates Mars Mission","executive","ns"]]},
  {id:"sarah_al_amiri", n:"Sarah Al Amiri", t:2, p:58, s:"tech", roles:[
    ["mbrsc","Deputy Project Manager and Science Lead - Emirates Mars Mission","executive","ns"]]},
  {id:"adnan_al_rais", n:"Adnan Al Rais", t:2, p:58, s:"tech", roles:[
    ["mbrsc","Program Manager - Mars 2117","executive","ns"]]},
  {id:"saeed_al_gergawi", n:"Saeed Al Gergawi", t:2, p:58, s:"tech", roles:[
    ["mbrsc","Program Director - UAE Mars 2117 Program","executive","ns"]]},
  {id:"vikas_chadha", n:"Vikas Chadha", t:2, p:60, s:"consumer_disc", roles:[
    ["jumbo","Chief Executive Officer","executive","ns"]]},
  {id:"vidya_chhabria", n:"Vidya Chhabria", t:2, p:62, s:"consumer_disc", roles:[
    ["jumbo","Chairperson","board","ns"]]},
  {id:"mohamed_sharaf", n:"Mohamed Sharaf", t:2, p:60, s:"comm", roles:[
    ["arn","Chief Executive Officer, Arab Media Group (parent of Arabian Radio Network)","executive","v"],
    ["arab_media","Chief Executive Officer","executive","ns"]]},
  {id:"saif_ghanem_al", n:"Saif Ghanem Al Suwaidi", t:2, p:58, s:"gov", roles:[
    ["dubai_courts","Director General of Dubai Courts","executive","v"]]},
  {id:"abdullah_saif_al_b", n:"Abdullah Saif Al-Sabousi", t:2, p:58, s:"gov", roles:[
    ["dubai_courts","Secretary General of Dubai Judicial Council","executive","v"]]},
  {id:"saif_ibrahim_alhazaimeh", n:"Saif Ibrahim Alhazaimeh", t:2, p:60, s:"industry", roles:[
    ["lst_etihadenergy","Acting Chief Executive Officer","executive","v"]]},
  {id:"charles_yardley", n:"Charles Yardley", t:2, p:60, s:"comm", roles:[
    ["khaleej_times","Chief Executive Officer","executive","v"]]},
  {id:"michael_jabri_pickett", n:"Michael Jabri-Pickett", t:2, p:58, s:"comm", roles:[
    ["khaleej_times","Editor-in-Chief","executive","v"]]},
  {id:"ted_kemp", n:"Ted Kemp", t:2, p:58, s:"comm", roles:[
    ["khaleej_times","Chief Content Officer","executive","v"]]},
  {id:"khalid_lobani", n:"Khalid Lobani", t:2, p:58, s:"comm", roles:[
    ["khaleej_times","Managing Editor (Arabic Edition)","executive","ns"]]},
  {id:"ahmed_al_otaiba", n:"Ahmed Al Otaiba", t:2, p:52, s:"realestate", roles:[
    ["al_habtoor_real","Director / Board Member","board","v"]]},
  {id:"akram_abu_elhuda", n:"Akram Abu Elhuda", t:2, p:58, s:"realestate", roles:[
    ["al_habtoor_real","General Counsel and Company Secretary","executive","v"]]},
  {id:"arun_krishnan", n:"Arun Krishnan", t:2, p:58, s:"realestate", roles:[
    ["al_habtoor_real","Chief Financial Officer (AHG) / Real Estate Division Board Member","executive","ns"]]},
  {id:"mohammed_khader", n:"Mohammed Khader", t:2, p:58, s:"consumer_disc", roles:[
    ["al_majid_motors","President - Al Majid Motors (Kia)","executive","ns"]]},
  {id:"abdullah_al_majid", n:"Abdullah Al Majid", t:2, p:58, s:"consumer_disc", roles:[
    ["al_majid_motors","Executive Director - Juma Al Majid Holding Group","executive","v"]]},
  {id:"ian_fairservice", n:"Ian Fairservice", t:2, p:58, s:"comm", roles:[
    ["motivate_media","Managing Partner and Group Editor-in-Chief","executive","v"]]},
  {id:"manish_chopra", n:"Manish Chopra", t:2, p:58, s:"comm", roles:[
    ["motivate_media","Publisher","executive","v"]]},
  {id:"thomas_woodgate", n:"Thomas Woodgate", t:2, p:58, s:"comm", roles:[
    ["motivate_media","Group Content Director","executive","ns"]]},
  {id:"carlos_pedroza_luna", n:"Carlos Pedroza Luna", t:2, p:58, s:"comm", roles:[
    ["motivate_media","Publishing Director - Luxury Media Division","executive","ns"]]},
  {id:"andrew_wingrove", n:"Andrew Wingrove", t:2, p:58, s:"comm", roles:[
    ["motivate_media","Group Director","executive","ns"]]},
  {id:"amina_al_rostamani", n:"Amina Al Rostamani", t:2, p:60, s:"realestate", roles:[
    ["awr_properties","CEO","executive","v"]]},
  {id:"fareed_aljanahi", n:"Fareed Aljanahi", t:2, p:58, s:"realestate", roles:[
    ["awr_properties","COO","executive","ns"]]},
  {id:"eqbal_al_yousuf", n:"Eqbal Al Yousuf", t:2, p:62, s:"conglomerate", roles:[
    ["al_yousuf","Vice Chairman","board","ns"]]},
  {id:"ahmed_al_yousuf", n:"Ahmed Al Yousuf", t:2, p:58, s:"conglomerate", roles:[
    ["al_yousuf","CEO, Al Yousuf LLC","executive","v"]]},
  {id:"elisa_bruno", n:"Elisa Bruno", t:2, p:60, s:"consumer_disc", roles:[
    ["level_shoes","Managing Director","executive","v"]]},
  {id:"maitha_mohammed_al", n:"Maitha Mohammed Al Shamsi", t:2, p:60, s:"gov", roles:[
    ["cda_dubai","CEO of Community Empowerment Sector","executive","v"]]},
  {id:"sheikha_ahmed_abdulrahman", n:"Sheikha Ahmed Abdulrahman Ahmed Al Jarman", t:2, p:60, s:"gov", roles:[
    ["cda_dubai","CEO of Social Development Sector","executive","v"]]},
  {id:"saeed_ahmed_thani", n:"Saeed Ahmed Thani Al Tayer", t:2, p:60, s:"gov", roles:[
    ["cda_dubai","CEO of Corporate Support Sector","executive","v"]]},
  {id:"sheikh_mansoor_bin", n:"Sheikh Mansoor bin Mohammed bin Rashid Al Maktoum", t:2, p:62, s:"gov", roles:[
    ["dubai_sports_council","Chairman","board","v"]]},
  {id:"saeed_hareb", n:"Saeed Hareb", t:2, p:58, s:"gov", roles:[
    ["dubai_sports_council","Secretary General","executive","v"]]},
  {id:"ali_al_mutawa", n:"Ali Al Mutawa", t:2, p:52, s:"gov", roles:[
    ["dubai_sports_council","Board Member","board","v"]]},
  {id:"ahmed_al_khaja", n:"Ahmed Al Khaja", t:2, p:52, s:"gov", roles:[
    ["dubai_sports_council","Board Member","board","v"]]},
  {id:"majid_al_usaimi", n:"Majid Al Usaimi", t:2, p:52, s:"gov", roles:[
    ["dubai_sports_council","Board Member","board","v"]]},
  {id:"safia_al_sayegh", n:"Safia Al Sayegh", t:2, p:52, s:"gov", roles:[
    ["dubai_sports_council","Board Member","board","v"]]},
  {id:"yousuf_fakhruddin", n:"Yousuf Fakhruddin", t:2, p:60, s:"realestate", roles:[
    ["fakhruddin_prop","CEO and Managing Partner","executive","ns"]]},
  {id:"fatema_yousuf_fakhruddin", n:"Fatema Yousuf Fakhruddin", t:2, p:58, s:"realestate", roles:[
    ["fakhruddin_prop","Chief Operating Officer","executive","ns"]]},
  {id:"mohammad_omar_bin", n:"Mohammad Omar Bin Haider", t:2, p:62, s:"conglomerate", roles:[
    ["mobh","Founder and Chairman","board","ns"]]},
  {id:"elie_naaman", n:"Elie Naaman", t:2, p:60, s:"realestate", roles:[
    ["ellington_props","Co-Founder & CEO","executive","v"]]},
  {id:"robert_d_booth", n:"Robert D. Booth", t:2, p:60, s:"realestate", roles:[
    ["ellington_props","Co-Founder & Managing Director","executive","v"]]},
  {id:"joseph_thomas", n:"Joseph Thomas", t:2, p:58, s:"realestate", roles:[
    ["ellington_props","Co-Founder","executive","v"]]},
  {id:"vamshi_krishna", n:"Vamshi Krishna", t:2, p:58, s:"realestate", roles:[
    ["ellington_props","Chief Financial Officer","executive","v"]]},
  {id:"mark_amirault", n:"Mark Amirault", t:2, p:58, s:"realestate", roles:[
    ["ellington_props","Chief Development Officer","executive","v"]]},
  {id:"kevin_yates", n:"Kevin Yates", t:2, p:58, s:"realestate", roles:[
    ["ellington_props","Chief Construction Officer","executive","v"]]},
  {id:"lawrence_martin", n:"Lawrence Martin", t:2, p:58, s:"realestate", roles:[
    ["ellington_props","Executive Director, Development","executive","v"]]},
  {id:"recep_ba_tu", n:"Recep Baştuğ", t:2, p:60, s:"finance", roles:[
    ["denizbank","Member of the Board of Directors","board","v"],
    ["denizbank","Chief Executive Officer (General Manager)","executive","v"]]},
  {id:"aazar_ali_khwaja", n:"Aazar Ali Khwaja", t:2, p:52, s:"finance", roles:[
    ["denizbank","Member of the Board of Directors","board","v"]]},
  {id:"burcu_al_kl", n:"Burcu Çalıklı", t:2, p:52, s:"finance", roles:[
    ["denizbank","Member of the Board of Directors","board","v"]]},
  {id:"erkan_do_an", n:"Erkan Doğan", t:2, p:62, s:"finance", roles:[
    ["denizbank","Member of the Board of Directors, Audit Committee Chairman","board","v"]]},
  {id:"murat_atay", n:"Murat Atay", t:2, p:58, s:"finance", roles:[
    ["denizbank","Executive Vice President, Credits Group (Deputy General Manager)","executive","v"]]},
  {id:"ahmed_ali_mohammad", n:"Ahmed Ali Mohammad Altheeb Al Kaabi", t:2, p:62, s:"industry", roles:[
    ["dubai_taxi","Vice Chairman","board","v"]]},
  {id:"abdulla_mohammed_abdulla", n:"Abdulla Mohammed Abdulla Bin Damithan Al Qemzi", t:2, p:52, s:"industry", roles:[
    ["dubai_taxi","Board Member","board","v"]]},
  {id:"essa_abdulla_khamis", n:"Essa Abdulla Khamis Bin Natoof Al Falasi", t:2, p:52, s:"industry", roles:[
    ["dubai_taxi","Board Member","board","v"]]},
  {id:"yousuf_ahmad_ali", n:"Yousuf Ahmad Ali Saeed Bin Ghulaita Almheiri", t:2, p:52, s:"industry", roles:[
    ["dubai_taxi","Board Member","board","v"]]},
  {id:"hanan_sulaiman_mohamed", n:"Hanan Sulaiman Mohamed Khalifa Al Suwaidi", t:2, p:52, s:"industry", roles:[
    ["dubai_taxi","Board Member","board","v"]]},
  {id:"vicken_khochafian", n:"Vicken Khochafian", t:2, p:58, s:"industry", roles:[
    ["dubai_taxi","Board Secretary & Governance Director","executive","v"]]},
  {id:"mansoor_rahma_alfalasi", n:"Mansoor Rahma Alfalasi", t:2, p:60, s:"industry", roles:[
    ["dubai_taxi","Chief Executive Officer","executive","v"]]},
  {id:"amit_khandelwal", n:"Amit Khandelwal", t:2, p:58, s:"industry", roles:[
    ["dubai_taxi","Chief Financial Officer","executive","ns"]]},
  {id:"abdulla_ibrahim_almeer", n:"Abdulla Ibrahim Almeer", t:2, p:58, s:"industry", roles:[
    ["dubai_taxi","Chief Business Transformation Officer","executive","ns"]]},
  {id:"ammar_rashid_al", n:"Ammar Rashid Al Braiki", t:2, p:58, s:"industry", roles:[
    ["dubai_taxi","Chief Operating Officer","executive","ns"]]},
  {id:"khalid_mohammad_gheyath", n:"Khalid Mohammad Gheyath", t:2, p:46, s:"industry", roles:[
    ["dubai_taxi","Head of Human Resources","executive","ns"]]},
  {id:"mohamed_ali_nasir", n:"Mohamed Ali Nasir Abdulla Alowais", t:2, p:52, s:"consumer_stap", roles:[
    ["dubai_refreshment","Board Member","board","v"]]},
  {id:"nawwaf_ghobash", n:"Nawwaf Ghobash", t:2, p:52, s:"consumer_stap", roles:[
    ["dubai_refreshment","Board Member","board","v"]]},
  {id:"mahmoud_el_meligy", n:"Mahmoud El-Meligy", t:2, p:60, s:"consumer_stap", roles:[
    ["dubai_refreshment","Chief Executive Officer","executive","v"]]},
  {id:"noman_nasir", n:"Noman Nasir", t:2, p:58, s:"consumer_stap", roles:[
    ["dubai_refreshment","Vice President of Finance & CFO","executive","ns"]]},
  {id:"karim_adnan_maksoud", n:"Karim Adnan Maksoud", t:2, p:60, s:"consumer_disc", roles:[
    ["al_habtoor_motors","Managing Director","executive","ns"]]},
  {id:"suhail_al_mazrouei", n:"Suhail Al Mazrouei", t:2, p:62, s:"industry", roles:[
    ["lst_etihadenergy","Chairman of the Board of Directors","board","ns"],
    ["gulf_navigation","Chairman of the Board of Directors","board","ns"]]},
  {id:"rasool_alameri", n:"Rasool Alameri", t:2, p:62, s:"industry", roles:[
    ["lst_etihadenergy","Vice Chairman of the Board of Directors","board","ns"],
    ["gulf_navigation","Vice Chairman","board","ns"]]},
  {id:"chris_phillips", n:"Chris Phillips", t:2, p:58, s:"industry", roles:[
    ["gulf_navigation","Chief Commercial and Investment Officer","executive","ns"]]},
  {id:"henning_fries", n:"Henning Fries", t:2, p:60, s:"consumer_disc", roles:[
    ["habtoor_hospitality","Managing Director - Hospitality Division","executive","ns"]]},
  {id:"kyle_long", n:"Kyle Long", t:2, p:58, s:"education", roles:[
    ["aud","President","executive","v"]]},
  {id:"assaad_farah", n:"Assaad Farah", t:2, p:58, s:"education", roles:[
    ["aud","Provost and Chief Academic Officer","executive","v"]]},
  {id:"jonathan_rigg", n:"Jonathan Rigg", t:2, p:60, s:"finance", roles:[
    ["bitoasis","Chief Executive Officer","executive","ns"]]},
  {id:"ali_dashti", n:"Ali Dashti", t:2, p:46, s:"finance", roles:[
    ["bitoasis","General Manager","executive","ns"]]},
  {id:"mohammed_saif_mohammed", n:"Mohammed Saif Mohammed bin Shafar", t:2, p:62, s:"industry", roles:[
    ["asgc","Chairman","board","ns"]]},
  {id:"emad_azmy", n:"Emad Azmy", t:2, p:62, s:"industry", roles:[
    ["asgc","Vice Chairman","board","ns"]]},
  {id:"abdul_aziz_mohamed", n:"Abdul Aziz Mohamed bin Shafar", t:2, p:58, s:"industry", roles:[
    ["asgc","Executive Director & Vice President","executive","ns"]]},
  {id:"zaher_yahya", n:"Zaher Yahya", t:2, p:60, s:"industry", roles:[
    ["asgc","Chief Executive Officer - ASGC Construction","executive","ns"]]},
  {id:"mirwais_azizi", n:"Mirwais Azizi", t:2, p:62, s:"realestate", roles:[
    ["azizi_developments","Chairman and Founder","board","v"]]},
  {id:"farhad_azizi", n:"Farhad Azizi", t:2, p:60, s:"realestate", roles:[
    ["azizi_developments","Chief Executive Officer","executive","v"]]},
  {id:"fawad_azizi", n:"Fawad Azizi", t:2, p:60, s:"realestate", roles:[
    ["azizi_developments","Deputy Chief Executive Officer","executive","ns"]]},
  {id:"matt_cooper_bradfield", n:"Matt Cooper-Bradfield", t:2, p:58, s:"realestate", roles:[
    ["azizi_developments","Chief Human Resources Officer","executive","ns"]]},
  {id:"saurabh_bakshi", n:"Saurabh Bakshi", t:2, p:58, s:"realestate", roles:[
    ["azizi_developments","Chief Operating Officer, Hospitality","executive","ns"]]},
  {id:"mahdi_amjad", n:"Mahdi Amjad", t:2, p:62, s:"realestate", roles:[
    ["omniyat","Founder and Executive Chairman","board","v"]]},
  {id:"noel_quinn", n:"Noel Quinn", t:2, p:52, s:"realestate", roles:[
    ["omniyat","Strategic Advisory Board Member","board","v"]]},
  {id:"nadhim_zahawi", n:"Nadhim Zahawi", t:2, p:52, s:"realestate", roles:[
    ["omniyat","Strategic Advisory Board Member","board","v"]]},
  {id:"mark_machin", n:"Mark Machin", t:2, p:52, s:"realestate", roles:[
    ["omniyat","Strategic Advisory Board Member","board","v"]]},
  {id:"yousef_al_assaf", n:"Yousef Al Assaf", t:2, p:58, s:"education", roles:[
    ["rit_dubai","President","executive","v"]]},
  {id:"yusra_mouzughi", n:"Yusra Mouzughi", t:2, p:58, s:"education", roles:[
    ["birmingham_dubai","Provost","executive","v"]]},
  {id:"s_sudhindra", n:"S. Sudhindra", t:2, p:58, s:"education", roles:[
    ["mahe_dubai","Pro Vice Chancellor","executive","v"]]},
  {id:"saif_al_seiari", n:"Saif Al Seiari", t:2, p:58, s:"education", roles:[
    ["amity_univ_dubai","Vice Chancellor","executive","v"]]},
  {id:"souri_banerjee", n:"Souri Banerjee", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Director","executive","v"]]},
  {id:"awad_hader_al", n:"Awad Hader Al Muhairi", t:2, p:62, s:"gov", roles:[
    ["desc","Chairman of the Board","board","v"]]},
  {id:"heather_mcgregor", n:"Heather McGregor", t:2, p:58, s:"education", roles:[
    ["heriot_watt_dubai","Provost and Vice-Principal","executive","v"]]},
  {id:"fiona_kyle", n:"Fiona Kyle", t:2, p:58, s:"education", roles:[
    ["heriot_watt_dubai","Chief Operating Officer (Dubai campus)","executive","v"]]},
  {id:"lynne_jack", n:"Lynne Jack", t:2, p:58, s:"education", roles:[
    ["heriot_watt_dubai","Deputy Vice Principal (Dubai campus)","executive","v"]]},
  {id:"amir_golbarg", n:"Amir Golbarg", t:2, p:58, s:"consumer_disc", roles:[
    ["minor_hotels_mea","Chief Operating Officer - Middle East & Africa","executive","v"]]},
  {id:"shahram_shamsaee", n:"Shahram Shamsaee", t:2, p:60, s:"realestate", roles:[
    ["merex_investment","Chief Executive Officer","executive","ns"]]},
  {id:"mark_chahwan", n:"Mark Chahwan", t:2, p:60, s:"finance", roles:[
    ["sarwa","Co-Founder and Group CEO","executive","v"]]},
  {id:"nadine_mezher", n:"Nadine Mezher", t:2, p:58, s:"finance", roles:[
    ["sarwa","Co-Founder and Chief Marketing Officer","executive","v"]]},
  {id:"jad_sayegh", n:"Jad Sayegh", t:2, p:58, s:"finance", roles:[
    ["sarwa","Co-Founder","executive","v"]]},
  {id:"farah_taheri", n:"Farah Taheri", t:2, p:46, s:"realestate", roles:[
    ["emaar_malls_mgmt","Head of Sales, Emaar Malls Management LLC","executive","v"]]},
  {id:"omar_saouab", n:"Omar Saouab", t:2, p:46, s:"consumer_disc", roles:[
    ["emaar_hospitality","Head of Operations, Emaar Hospitality Group","executive","v"]]},
  {id:"rahail_aslam", n:"Rahail Aslam", t:2, p:62, s:"realestate", roles:[
    ["select","Chairman","board","v"]]},
  {id:"israr_liaqat", n:"Israr Liaqat", t:2, p:60, s:"realestate", roles:[
    ["select","Group Chief Executive Officer","executive","v"]]},
  {id:"georges_el_hachem", n:"Georges El Hachem", t:2, p:58, s:"realestate", roles:[
    ["select","Commercial Director","executive","v"]]},
  {id:"waheed_mirza", n:"Waheed Mirza", t:2, p:58, s:"realestate", roles:[
    ["select","Director, Finance","executive","v"]]},
  {id:"thomas_main", n:"Thomas Main", t:2, p:58, s:"realestate", roles:[
    ["select","Director, Project Development","executive","v"]]},
  {id:"hossam_elsamman", n:"Hossam Elsamman", t:2, p:58, s:"realestate", roles:[
    ["select","Director, Project Development","executive","v"]]},
  {id:"manish_pratap", n:"Manish Pratap", t:2, p:46, s:"realestate", roles:[
    ["select","Head of Customer Care, Operations & Handover","executive","v"]]},
  {id:"bram_vlaanderen", n:"Bram Vlaanderen", t:2, p:46, s:"realestate", roles:[
    ["select","Head of Legal","executive","v"]]},
  {id:"gurvinder_kaur", n:"Gurvinder Kaur", t:2, p:46, s:"realestate", roles:[
    ["select","Head of Marketing","executive","v"]]},
  {id:"stephen_allsop", n:"Stephen Allsop", t:2, p:46, s:"realestate", roles:[
    ["select","Head of UK Development & Assets Management","executive","v"]]},
  {id:"asad_rehman", n:"Asad Rehman", t:2, p:46, s:"realestate", roles:[
    ["select","Head of Contracts & Procurement","executive","v"]]},
  {id:"pradeep_singh", n:"Pradeep Singh", t:2, p:62, s:"realestate", roles:[
    ["karma_developers","Founder & Chairman","board","ns"]]},
  {id:"navneet_mandhani", n:"Navneet Mandhani", t:2, p:60, s:"realestate", roles:[
    ["karma_developers","Founder & CEO","executive","ns"]]},
  {id:"s_n_saxena", n:"S.N. Saxena", t:2, p:58, s:"realestate", roles:[
    ["karma_developers","Co-Founder & Architect","executive","ns"]]},
  {id:"veer_doshi", n:"Veer Doshi", t:2, p:60, s:"realestate", roles:[
    ["vincitore_realty","CEO and Managing Director","executive","ns"]]},
  {id:"vijay_c_doshi", n:"Vijay C. Doshi", t:2, p:62, s:"realestate", roles:[
    ["vincitore_realty","Founder and Chairman","board","ns"]]},
  {id:"sultan_al_ghurair", n:"Sultan Al Ghurair", t:2, p:60, s:"realestate", roles:[
    ["lst_ncc","Board Member","board","v"],
    ["al_ghurair_dev","Chief Executive Officer","executive","v"]]},
  {id:"kareem_derbas", n:"Kareem Derbas", t:2, p:60, s:"realestate", roles:[
    ["palma","Founder & CEO","executive","ns"]]},
  {id:"omar_derbas", n:"Omar Derbas", t:2, p:58, s:"realestate", roles:[
    ["palma","Executive Director","executive","ns"]]},
  {id:"iqbal_hamzah", n:"Iqbal Hamzah", t:2, p:60, s:"consumer_stap", roles:[
    ["nfpc","Group Chief Executive Officer","executive","v"]]},
  {id:"rashid_saif_a", n:"Rashid Saif A. Al-Ghurair", t:2, p:62, s:"materials", roles:[
    ["taghleef_ind","Chairman, Taghleef Industries","board","ns"],
    ["lst_ncc","Chairman","board","v"]]},
  {id:"mohamed_abdullah_a", n:"Mohamed Abdullah A. Al Ghurair", t:2, p:60, s:"materials", roles:[
    ["lst_ncc","General Manager and CEO","executive","v"]]},
  {id:"mazin_mohammad_mohyelddin", n:"Mazin Mohammad Mohyelddin Alkhatib", t:2, p:62, s:"materials", roles:[
    ["lst_ncc","Deputy Chairman","board","v"]]},
  {id:"thani_abdullah_suhail", n:"Thani Abdullah Suhail Juma Al-Zaffin", t:2, p:52, s:"materials", roles:[
    ["lst_ncc","Board Member","board","v"]]},
  {id:"raja_m_ghanim", n:"Raja M. Ghanim Almazrouie", t:2, p:52, s:"materials", roles:[
    ["lst_ncc","Board Member","board","v"]]},
  {id:"saif_ali_al", n:"Saif Ali Al Shehhi", t:2, p:62, s:"finance", roles:[
    ["cbi","Chairman","board","v"]]},
  {id:"ali_rashid_al_b", n:"Ali Rashid Al Mohannadi", t:2, p:62, s:"finance", roles:[
    ["cbi","Vice Chairman","board","v"]]},
  {id:"mubarak_bin_fahad", n:"Mubarak Bin Fahad Al Mheiri", t:2, p:52, s:"finance", roles:[
    ["cbi","Board Member","board","v"]]},
  {id:"salaheddin_almabruk_al", n:"Salaheddin Almabruk Al Madani", t:2, p:52, s:"finance", roles:[
    ["cbi","Board Member","board","v"]]},
  {id:"maitha_saeed_al", n:"Maitha Saeed Al Falasi", t:2, p:52, s:"finance", roles:[
    ["cbi","Board Member","board","v"]]},
  {id:"fatma_ibrahim_al", n:"Fatma Ibrahim Al Baker", t:2, p:52, s:"finance", roles:[
    ["cbi","Board Member","board","v"]]},
  {id:"mohamed_ali_musabbeh", n:"Mohamed Ali Musabbeh Al Nuaimi", t:2, p:62, s:"finance", roles:[
    ["cbi","Board Member (Audit Committee Chairman)","board","v"]]},
  {id:"ghaith_hammel_al", n:"Ghaith Hammel Al Ghaith Al Qubaisi", t:2, p:52, s:"finance", roles:[
    ["cbi","Board Member","board","v"]]},
  {id:"abdulaziz_khalid_jokhdar", n:"Abdulaziz Khalid Jokhdar", t:2, p:52, s:"finance", roles:[
    ["cbi","Board Member","board","v"]]},
  {id:"ali_sultan_rakkad", n:"Ali Sultan Rakkad Al Amri", t:2, p:60, s:"finance", roles:[
    ["cbi","Chief Executive Officer","executive","v"]]},
  {id:"evren_altiok", n:"Evren Altiok", t:2, p:58, s:"finance", roles:[
    ["cbi","Chief Operating Officer","executive","v"]]},
  {id:"kumar_mahapatra", n:"Kumar Mahapatra", t:2, p:58, s:"finance", roles:[
    ["cbi","Executive Vice President - Wholesale Banking Group","executive","v"]]},
  {id:"david_pije", n:"David Pije", t:2, p:46, s:"finance", roles:[
    ["cbi","Head of Compliance","executive","v"]]},
  {id:"abdullah_mohammed_al", n:"Abdullah Mohammed Al Hariz", t:2, p:52, s:"finance", roles:[
    ["dubai_insurance","Board Member","board","v"]]},
  {id:"charbel_yazbeck", n:"Charbel Yazbeck", t:2, p:60, s:"finance", roles:[
    ["dubai_national_ins","Acting Chief Executive Officer","executive","ns"]]},
  {id:"michel_longhini", n:"Michel Longhini", t:2, p:60, s:"finance", roles:[
    ["emirates_inv_bank","Chief Executive Officer","executive","v"]]},
  {id:"imad_bou_khouzam", n:"Imad Bou Khouzam", t:2, p:58, s:"finance", roles:[
    ["emirates_inv_bank","Chief Financial Officer","executive","v"]]},
  {id:"saleh_al_hashemi", n:"Saleh Al Hashemi", t:2, p:62, s:"finance", roles:[
    ["aman_insurance","Chairman","board","v"]]},
  {id:"rached_diab", n:"Rached Diab", t:2, p:60, s:"finance", roles:[
    ["aman_insurance","Chief Executive Officer","executive","v"]]},
  {id:"mohammed_ahmed_abdulla", n:"Mohammed Ahmed Abdulla Mohammed Almalek", t:2, p:62, s:"finance", roles:[
    ["aman_insurance","Vice Chairman","board","ns"]]},
  {id:"maha_khadem_khalfan", n:"Maha Khadem Khalfan Khadem Almheiri", t:2, p:52, s:"finance", roles:[
    ["aman_insurance","Board Member","board","ns"]]},
  {id:"heddo_siebs", n:"Heddo Siebs", t:2, p:60, s:"conglomerate", roles:[
    ["albwardy_invest","Chief Executive Officer, Hospitality & Real Estate division","executive","v"]]},
  {id:"pradeep_surana", n:"Pradeep Surana", t:2, p:58, s:"conglomerate", roles:[
    ["albwardy_invest","Chief Financial Officer, Hospitality & Real Estate division","executive","v"]]},
  {id:"fatima_abdullah_al", n:"Fatima Abdullah Al Shaiba", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_unioncoop","Secretary of the Board","board","v"]]},
  {id:"mohammad_ali_lootah", n:"Mohammad Ali Lootah", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_unioncoop","Board Member","board","v"]]},
  {id:"marwan_atiq_bin", n:"Marwan Atiq Bin Thani", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_unioncoop","Board Member","board","v"]]},
  {id:"ahmed_abdulrahim_al", n:"Ahmed AbdulRahim Al Ansari", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_unioncoop","Board Member","board","v"]]},
  {id:"mohamed_al_hashemi", n:"Mohamed Al Hashemi", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_unioncoop","Chief Executive Officer","executive","v"]]},
  {id:"saleh_al_selmi", n:"Saleh Al Selmi", t:2, p:62, s:"finance", roles:[
    ["lst_ifa","Chairman","board","v"],
    ["lst_ifa","Chairman & C.E.O.","executive","v"]]},
  {id:"laila_abdulkarim_al", n:"Laila Abdulkarim Al-Ibrahim", t:2, p:52, s:"finance", roles:[
    ["lst_ifa","Board Member","board","v"]]},
  {id:"jassim_hasan_zainal", n:"Jassim Hasan Zainal", t:2, p:52, s:"finance", roles:[
    ["lst_ifa","Board Member","board","v"]]},
  {id:"waled_ahmed_al", n:"Waled Ahmed Al-Wazzan", t:2, p:52, s:"finance", roles:[
    ["lst_ifa","Board Member","board","v"]]},
  {id:"humaid_mohammad_obaid", n:"Humaid Mohammad Obaid Alqutami", t:2, p:62, s:"finance", roles:[
    ["lst_salama","Chairman","board","v"]]},
  {id:"fareed_lutfi_al", n:"Fareed Lutfi Al Harmouzi", t:2, p:62, s:"finance", roles:[
    ["lst_salama","Vice Chairman","board","v"]]},
  {id:"essa_ali_bin", n:"Essa Ali Bin Salem Alzaabi", t:2, p:52, s:"finance", roles:[
    ["lst_salama","Board Member","board","v"]]},
  {id:"buti_abdulla_mohammed", n:"Buti Abdulla Mohammed Aljumairi", t:2, p:52, s:"finance", roles:[
    ["lst_salama","Board Member","board","v"]]},
  {id:"umair_nizami", n:"Umair Nizami", t:2, p:52, s:"finance", roles:[
    ["lst_salama","Board Member","board","v"]]},
  {id:"dina_ali_saif", n:"Dina Ali Saif BelJaflah", t:2, p:52, s:"finance", roles:[
    ["lst_salama","Board Member","board","v"]]},
  {id:"walter_jopp", n:"Walter Jopp", t:2, p:60, s:"finance", roles:[
    ["lst_salama","Chief Executive Officer","executive","ns"]]},
  {id:"adel_m_saleh", n:"Adel M Saleh Al Zarouni", t:2, p:52, s:"finance", roles:[
    ["lst_ngi","Board Member","board","v"]]},
  {id:"jamal_ahmad_al", n:"Jamal Ahmad Al Matari", t:2, p:52, s:"finance", roles:[
    ["lst_ngi","Board Member","board","v"]]},
  {id:"humaid_ahmed_al", n:"Humaid Ahmed Al Tayer", t:2, p:52, s:"finance", roles:[
    ["lst_ngi","Board Member","board","v"]]},
  {id:"faisal_abdul_aziz", n:"Faisal Abdul Aziz Al Khazraji", t:2, p:52, s:"finance", roles:[
    ["lst_ngi","Board Member","board","v"]]},
  {id:"abdul_zahra_a", n:"Abdul Zahra A. Ali", t:2, p:60, s:"finance", roles:[
    ["lst_ngi","Chief Executive Officer","executive","v"]]},
  {id:"mutaz_dabbagh", n:"Mutaz Dabbagh", t:2, p:46, s:"finance", roles:[
    ["lst_ngi","General Manager","executive","v"]]},
  {id:"sunil_kumar_prabhakaran", n:"Sunil Kumar Prabhakaran", t:2, p:58, s:"finance", roles:[
    ["lst_ngi","Chief Financial Officer","executive","ns"]]},
  {id:"saif_al_hajeri", n:"Saif Al Hajeri", t:2, p:62, s:"finance", roles:[
    ["lst_alramz","Vice Chairman","board","v"]]},
  {id:"mariam_rashid_al", n:"Mariam Rashid Al Ketbi", t:2, p:52, s:"finance", roles:[
    ["lst_alramz","Board Member","board","v"]]},
  {id:"sameer_kamal_al", n:"Sameer Kamal Al Ansari", t:2, p:52, s:"finance", roles:[
    ["lst_alramz","Board Member","board","v"]]},
  {id:"hazem_ben_gacem", n:"Hazem Ben-Gacem", t:2, p:52, s:"finance", roles:[
    ["lst_alramz","Board Member","board","v"]]},
  {id:"mohammed_mortada_al", n:"Mohammed Mortada Al Dandashi", t:2, p:60, s:"finance", roles:[
    ["lst_alramz","Founder & Group Managing Director","board","v"],
    ["lst_alramz","Group Managing Director","executive","v"]]},
  {id:"haisam_odeimeh", n:"Haisam Odeimeh", t:2, p:60, s:"finance", roles:[
    ["lst_alramz","Group CEO Financial Services","executive","v"]]},
  {id:"haitham_el_hariri", n:"Haitham El Hariri", t:2, p:58, s:"finance", roles:[
    ["lst_alramz","Group Chief Audit Executive and Board Secretary","executive","v"]]},
  {id:"sheikh_theyab_bin", n:"Sheikh Theyab bin Tahnoon bin Mohammed Al Nahyan", t:2, p:62, s:"industry", roles:[
    ["lst_dsi","Chairman","board","v"]]},
  {id:"abdulla_atatreh", n:"Abdulla Atatreh", t:2, p:62, s:"industry", roles:[
    ["lst_dsi","Vice Chairman","board","v"]]},
  {id:"mustafa_kheriba", n:"Mustafa Kheriba", t:2, p:60, s:"industry", roles:[
    ["lst_dsi","Board Member","board","v"],
    ["lst_dsi","Managing Director","executive","v"],
    ["lst_bhmcapital","Member of the Board","board","v"]]},
  {id:"abdul_rahman_mahmoud", n:"Abdul Rahman Mahmoud Al Afifi", t:2, p:52, s:"industry", roles:[
    ["lst_dsi","Board Member","board","v"]]},
  {id:"abdulrahman_mohammed_alali", n:"Abdulrahman Mohammed Alali", t:2, p:52, s:"industry", roles:[
    ["lst_dsi","Board Member","board","v"]]},
  {id:"khalid_owaidat", n:"Khalid Owaidat", t:2, p:52, s:"industry", roles:[
    ["lst_dsi","Board Member","board","v"]]},
  {id:"mia_zecevic", n:"Mia Zecevic", t:2, p:52, s:"industry", roles:[
    ["lst_dsi","Board Member","board","v"]]},
  {id:"muin_el_saleh", n:"Muin El-Saleh", t:2, p:60, s:"industry", roles:[
    ["lst_dsi","Group Chief Executive Officer","executive","v"]]},
  {id:"abdulwahab_al_wazzan", n:"Abdulwahab Al Wazzan", t:2, p:62, s:"finance", roles:[
    ["lst_nih","Chairman","board","v"]]},
  {id:"bassem_al_othman", n:"Bassem Al Othman", t:2, p:62, s:"finance", roles:[
    ["lst_nih","Vice-Chairman","board","v"]]},
  {id:"mamdouh_elsherbiny", n:"Mamdouh Elsherbiny", t:2, p:60, s:"finance", roles:[
    ["lst_nih","Board Director","board","v"],
    ["lst_nih","Chief Executive Officer","executive","v"]]},
  {id:"musaed_al_usaimi", n:"Musaed Al Usaimi", t:2, p:52, s:"finance", roles:[
    ["lst_nih","Board Member","board","v"]]},
  {id:"ziad_al_omar", n:"Ziad Al Omar", t:2, p:52, s:"finance", roles:[
    ["lst_nih","Board Member","board","v"]]},
  {id:"rashid_y_al", n:"Rashid Y. Al Nafisi", t:2, p:62, s:"realestate", roles:[
    ["lst_mazaya","Chairman","board","v"]]},
  {id:"mohammad_mahmoud_yousef", n:"Mohammad Mahmoud Yousef Al Fulaij", t:2, p:62, s:"realestate", roles:[
    ["lst_mazaya","Vice Chairman","board","v"]]},
  {id:"mohammad_k_al", n:"Mohammad K. Al-Othman", t:2, p:52, s:"realestate", roles:[
    ["lst_mazaya","Board Member","board","v"]]},
  {id:"abdul_hamid_mihrez", n:"Abdul Hamid Mihrez", t:2, p:52, s:"realestate", roles:[
    ["lst_mazaya","Board Member","board","v"]]},
  {id:"fahad_a_al", n:"Fahad A. Al Nafisi", t:2, p:52, s:"realestate", roles:[
    ["lst_mazaya","Board Member","board","v"]]},
  {id:"ibrahim_al_soqabi", n:"Ibrahim Al-Soqabi", t:2, p:60, s:"realestate", roles:[
    ["lst_mazaya","Group Chief Executive Officer","executive","ns"]]},
  {id:"sheikh_ammar_nasser", n:"Sheikh Ammar Nasser Almualla", t:2, p:62, s:"finance", roles:[
    ["lst_bhmcapital","Chairman of the Board of Directors","board","v"]]},
  {id:"maryam_al_suwaidi", n:"Maryam Al Suwaidi", t:2, p:62, s:"finance", roles:[
    ["lst_bhmcapital","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"abdulrahman_al_ghurair", n:"Abdulrahman Al Ghurair", t:2, p:52, s:"finance", roles:[
    ["lst_bhmcapital","Member of the Board","board","v"]]},
  {id:"abdulrahman_al_afeefi", n:"Abdulrahman Al Afeefi", t:2, p:52, s:"finance", roles:[
    ["lst_bhmcapital","Member of the Board","board","v"]]},
  {id:"yousef_labash", n:"Yousef Labash", t:2, p:52, s:"finance", roles:[
    ["lst_bhmcapital","Member of the Board","board","v"]]},
  {id:"zaid_nassif", n:"Zaid Nassif", t:2, p:52, s:"finance", roles:[
    ["lst_bhmcapital","Member of the Board","board","v"]]},
  {id:"abdel_hadi_al", n:"Abdel Hadi Al Sadi", t:2, p:60, s:"finance", roles:[
    ["lst_bhmcapital","Chief Executive Officer","executive","ns"]]},
  {id:"mohamed_salim_rashid", n:"Mohamed Salim Rashid Alowais", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_ufc","Vice Chairman","board","v"]]},
  {id:"mohamed_abdelaziz_alowais", n:"Mohamed Abdelaziz Alowais", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_ufc","Executive Vice Chairman","board","v"]]},
  {id:"ahmed_abdalla_alowais", n:"Ahmed Abdalla Alowais", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_ufc","Board Member","board","v"]]},
  {id:"abdullah_mohammed_alhuraiz", n:"Abdullah Mohammed AlHuraiz", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_ufc","Board Member","board","v"]]},
  {id:"hashem_salem_hashem", n:"Hashem Salem Hashem Aldash", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_ufc","Board Member","board","v"]]},
  {id:"mohamed_itani", n:"Mohamed Itani", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_ufc","Chief Executive Officer","executive","ns"]]},
  {id:"ravi_kamra", n:"Ravi Kamra", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_ufc","Chief Financial Officer","executive","ns"]]},
  {id:"salem_saif_salem", n:"Salem Saif Salem AlShamsi", t:2, p:62, s:"finance", roles:[
    ["lst_sukoontakafl","Vice Chairman","board","v"]]},
  {id:"ahmed_abushanab", n:"Ahmed Abushanab", t:2, p:60, s:"finance", roles:[
    ["lst_sukoontakafl","Chief Executive Officer","executive","v"]]},
  {id:"faisal_jamil_sultan", n:"Faisal Jamil Sultan", t:2, p:62, s:"industry", roles:[
    ["lst_mkhzn","Chairman","board","ns"]]},
  {id:"khaled_faisal_al", n:"Khaled Faisal Al-Ghais", t:2, p:62, s:"industry", roles:[
    ["lst_mkhzn","Vice Chairman","board","ns"]]},
  {id:"saqer_mohammed_alrashoud", n:"Saqer Mohammed Alrashoud", t:2, p:52, s:"industry", roles:[
    ["lst_mkhzn","Board Member","board","ns"]]},
  {id:"abdulaziz_nader_al", n:"Abdulaziz Nader Al-Essa", t:2, p:52, s:"industry", roles:[
    ["lst_mkhzn","Board Member","board","ns"]]},
  {id:"naser_mohammad_fahad", n:"Naser Mohammad Fahad Al-Rashed", t:2, p:52, s:"industry", roles:[
    ["lst_mkhzn","Board Member","board","ns"]]},
  {id:"sultan_anwar_al", n:"Sultan Anwar Al-Essa", t:2, p:52, s:"industry", roles:[
    ["lst_mkhzn","Board Member","board","ns"]]},
  {id:"abdulmajeed_al_shatti", n:"Abdulmajeed Al Shatti", t:2, p:52, s:"industry", roles:[
    ["lst_mkhzn","Board Member","board","ns"]]},
  {id:"ahmad_al_banna", n:"Ahmad Al-Banna", t:2, p:60, s:"industry", roles:[
    ["lst_mkhzn","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_nasser_al", n:"Ahmed Nasser Al Raisi", t:2, p:62, s:"education", roles:[
    ["aue","Chairman of the Board of Trustees","board","v"]]},
  {id:"mirza_al_sayegh", n:"Mirza Al Sayegh", t:2, p:62, s:"education", roles:[
    ["aue","Deputy Chairman of the Board of Trustees","board","v"]]},
  {id:"muthanna_g_abdul", n:"Muthanna G. Abdul Razzaq", t:2, p:60, s:"education", roles:[
    ["aue","President and CEO","executive","v"]]},
  {id:"suzanne_trager_ortega", n:"Suzanne Trager Ortega", t:2, p:52, s:"education", roles:[
    ["aue","Member, Board of Trustees","board","v"]]},
  {id:"matthew_d_shank", n:"Matthew D. Shank", t:2, p:52, s:"education", roles:[
    ["aue","Member, Board of Trustees","board","v"]]},
  {id:"frank_islam", n:"Frank Islam", t:2, p:52, s:"education", roles:[
    ["aue","Member, Board of Trustees","board","v"]]},
  {id:"m_jean_keller", n:"M. Jean Keller", t:2, p:52, s:"education", roles:[
    ["aue","Member, Board of Trustees","board","v"]]},
  {id:"khalaf_al_qubaisi", n:"Khalaf Al Qubaisi", t:2, p:52, s:"education", roles:[
    ["aue","Member, Board of Trustees","board","v"]]},
  {id:"amin_al_amiri", n:"Amin Al Amiri", t:2, p:52, s:"education", roles:[
    ["aue","Member, Board of Trustees","board","v"]]},
  {id:"abdullah_ahmed_mohammed_b", n:"Abdullah Ahmed Mohammed Al Saleh", t:2, p:52, s:"education", roles:[
    ["aue","Member, Board of Trustees","board","v"]]},
  {id:"karim_chelli", n:"Karim Chelli", t:2, p:58, s:"education", roles:[
    ["canadian_univ_dubai","President and Vice-Chancellor","executive","v"]]},
  {id:"sheila_copps", n:"Sheila Copps", t:2, p:52, s:"education", roles:[
    ["canadian_univ_dubai","Member, Board of Trustees","board","v"]]},
  {id:"aldea_landry", n:"Aldea Landry", t:2, p:52, s:"education", roles:[
    ["canadian_univ_dubai","Member, Board of Trustees","board","v"]]},
  {id:"adam_fenech", n:"Adam Fenech", t:2, p:58, s:"education", roles:[
    ["canadian_univ_dubai","Provost","executive","v"]]},
  {id:"atul_chauhan", n:"Atul Chauhan", t:2, p:58, s:"education", roles:[
    ["amity_univ_dubai","Chancellor","executive","v"]]},
  {id:"rafid_alkhaddar", n:"Rafid Alkhaddar", t:2, p:58, s:"education", roles:[
    ["amity_univ_dubai","Pro Vice Chancellor","executive","v"]]},
  {id:"fazal_malik", n:"Fazal Malik", t:2, p:58, s:"education", roles:[
    ["amity_univ_dubai","Pro Vice Chancellor","executive","ns"]]},
  {id:"avinash_babur", n:"Avinash Babur", t:2, p:62, s:"consumer_disc", roles:[
    ["alfred","Founder and Chairman","executive","ns"]]},
  {id:"ameet_lakhiani", n:"Ameet Lakhiani", t:2, p:60, s:"consumer_disc", roles:[
    ["alfred","Group Managing Director","executive","ns"]]},
  {id:"mohamed_haji_abdulla", n:"Mohamed Haji Abdulla Husain Al Khoori", t:2, p:62, s:"consumer_stap", roles:[
    ["emirates_reem_inv","Chairman","board","v"]]},
  {id:"jasim_hussain_ahmed", n:"Jasim Hussain Ahmed Al Ali", t:2, p:62, s:"consumer_stap", roles:[
    ["emirates_reem_inv","Vice Chairman","board","v"]]},
  {id:"falal_ameen", n:"Falal Ameen", t:2, p:52, s:"consumer_stap", roles:[
    ["emirates_reem_inv","Director","board","v"]]},
  {id:"rashed_m_a", n:"Rashed M.A. Alkaabi", t:2, p:52, s:"consumer_stap", roles:[
    ["emirates_reem_inv","Director","board","v"]]},
  {id:"eman_kapoor", n:"Eman Kapoor", t:2, p:52, s:"consumer_stap", roles:[
    ["emirates_reem_inv","Director","board","v"]]},
  {id:"charlotte_cijffers", n:"Charlotte Cijffers", t:2, p:58, s:"comm", roles:[
    ["itp_media","Chief Digital Officer","executive","ns"]]},
  {id:"michael_chan", n:"Michael Chan", t:2, p:60, s:"finance", roles:[
    ["zand_bank","Chief Executive Officer","executive","v"]]},
  {id:"sheikh_khalid_bin", n:"Sheikh Khalid Bin Isam Al Qassimi", t:2, p:52, s:"industry", roles:[
    ["lst_airarabia","Board Member","board","v"]]},
  {id:"waleed_ibrahim_al", n:"Waleed Ibrahim Al Sayegh", t:2, p:52, s:"industry", roles:[
    ["lst_airarabia","Board Member","board","v"]]},
  {id:"ohoud_ali_al", n:"Ohoud Ali Al Shuhail", t:2, p:52, s:"industry", roles:[
    ["lst_airarabia","Independent Board Member","board","v"]]},
  {id:"khan_akhlaq_mohammed", n:"Khan Akhlaq Mohammed", t:2, p:52, s:"industry", roles:[
    ["lst_airarabia","Independent Board Member","board","v"]]},
  {id:"amer_waleed_al", n:"Amer Waleed Al Zaabi", t:2, p:60, s:"realestate", roles:[
    ["tiger","Chief Executive Officer (Tiger Properties","executive","ns"]]},
  {id:"tarek_turk", n:"Tarek Turk", t:2, p:60, s:"health", roles:[
    ["trudoc","Chief Executive Officer","executive","ns"]]},
  {id:"faraj_ali_bin", n:"Faraj Ali Bin Hamoodah", t:2, p:62, s:"consumer_stap", roles:[
    ["nfpc","Chairman","board","ns"]]},
  {id:"mohammed_abdullah_al", n:"Mohammed Abdullah Al Tawhidi", t:2, p:62, s:"gov", roles:[
    ["mbr_housing","Vice Chairman of the Board","board","v"]]},
  {id:"nasser_abdullah_bin", n:"Nasser Abdullah bin Kharbash", t:2, p:52, s:"gov", roles:[
    ["mbr_housing","Board Member","board","v"]]},
  {id:"ali_mohammed_al", n:"Ali Mohammed Al Mutawa", t:2, p:52, s:"gov", roles:[
    ["mbr_housing","Board Member","board","v"]]},
  {id:"hamdan_khalifa_al", n:"Hamdan Khalifa Al Shaer", t:2, p:52, s:"gov", roles:[
    ["mbr_housing","Board Member","board","v"]]},
  {id:"jumaa_saeed_khalaf", n:"Jumaa Saeed Khalaf Al Ghaith", t:2, p:52, s:"gov", roles:[
    ["mbr_housing","Board Member","board","v"]]},
  {id:"abdulaziz_mohammed_bin", n:"Abdulaziz Mohammed bin Shafar Al Marri", t:2, p:52, s:"gov", roles:[
    ["mbr_housing","Board Member","board","v"]]},
  {id:"mohammed_hassan_al", n:"Mohammed Hassan Al Shehhi", t:2, p:60, s:"gov", roles:[
    ["mbr_housing","Chief Executive Officer","executive","v"]]},
  {id:"noura_mohammed_bakheet", n:"Noura Mohammed Bakheet Al Madawi Al Rumaithi", t:2, p:60, s:"gov", roles:[
    ["mbr_housing","Assistant CEO of Housing Sector","executive","v"]]},
  {id:"tasneem_jamil", n:"Tasneem Jamil", t:2, p:60, s:"health", roles:[
    ["prime_healthcare","Deputy Managing Director and Director Medical Affairs","executive","v"]]},
  {id:"singaram_annamalai", n:"Singaram Annamalai", t:2, p:58, s:"health", roles:[
    ["prime_healthcare","Chief Financial Officer","executive","v"]]},
  {id:"mohammed_faiz", n:"Mohammed Faiz", t:2, p:58, s:"health", roles:[
    ["prime_healthcare","Director of Operations","executive","v"]]},
  {id:"ssi_quadrie", n:"SSI Quadrie", t:2, p:58, s:"health", roles:[
    ["prime_healthcare","Director of Revenue Management and Business Development","executive","v"]]},
  {id:"ahmed_salah", n:"Ahmed Salah", t:2, p:58, s:"health", roles:[
    ["prime_healthcare","Director of Corporate Medical Services and PRIME Digital","executive","v"]]},
  {id:"antony_thomas", n:"Antony Thomas", t:2, p:58, s:"health", roles:[
    ["prime_healthcare","Director of Diagnostic Division","executive","v"]]},
  {id:"jyothish_george", n:"Jyothish George", t:2, p:58, s:"health", roles:[
    ["prime_healthcare","Director of Home Care Services","executive","v"]]},
  {id:"shatrujeet_kumar_rai", n:"Shatrujeet Kumar Rai", t:2, p:58, s:"health", roles:[
    ["prime_healthcare","Hospital Director - Prime Hospital","executive","v"]]},
  {id:"mohamed_rafique", n:"Mohamed Rafique", t:2, p:58, s:"health", roles:[
    ["prime_healthcare","Medical Director - Prime Hospital","executive","v"]]},
  {id:"adel_al_sisi", n:"Adel Al Sisi", t:2, p:58, s:"health", roles:[
    ["prime_healthcare","Chief Medical Officer - Prime Hospital","executive","v"]]},
  {id:"omar_al_mesmar", n:"Omar Al Mesmar", t:2, p:60, s:"realestate", roles:[
    ["dip","Chief Executive Officer","executive","v"]]},
  {id:"mohamed_eid", n:"Mohamed Eid", t:2, p:52, s:"realestate", roles:[
    ["emaar_misr","Executive Director","board","v"]]},
  {id:"khaled_badawi", n:"Khaled Badawi", t:2, p:52, s:"realestate", roles:[
    ["emaar_misr","Board Member","board","v"]]},
  {id:"ali_ahmed_al", n:"Ali Ahmed Al Frayhat", t:2, p:52, s:"realestate", roles:[
    ["emaar_misr","Board Member","board","v"]]},
  {id:"mennan_awadallah", n:"Mennan Awadallah", t:2, p:52, s:"realestate", roles:[
    ["emaar_misr","Board Member","board","v"]]},
  {id:"hadir_helal", n:"Hadir Helal", t:2, p:52, s:"realestate", roles:[
    ["emaar_misr","Board Member","board","v"]]},
  {id:"ali_akawi", n:"Ali Akawi", t:2, p:60, s:"comm", roles:[
    ["itp_media","Chief Executive Officer","executive","ns"]]},
  {id:"mohammed_baharoon", n:"Mohammed Baharoon", t:2, p:58, s:"gov", roles:[
    ["b_huth","Director General","executive","ns"]]},
  {id:"rashed_mohammed_omar", n:"Rashed Mohammed Omar Bin Haider", t:2, p:62, s:"conglomerate", roles:[
    ["mobh","Deputy Chairman","board","ns"]]},
  {id:"adil_taqi", n:"Adil Taqi", t:2, p:60, s:"realestate", roles:[
    ["beyond_developments","Chief Executive Officer","executive","ns"]]},
  {id:"partha_barua", n:"Partha Barua", t:2, p:60, s:"consumer_disc", roles:[
    ["diamondlease","Managing Director","executive","ns"]]},
  {id:"pratibha_rao", n:"Pratibha Rao", t:2, p:58, s:"education", roles:[
    ["emirates_intl_sch","School Principal - Emirates International School Jumeirah","executive","v"]]},
  {id:"ian_ward", n:"Ian Ward", t:2, p:58, s:"education", roles:[
    ["emirates_intl_sch","School Principal - Emirates International School Meadows","executive","v"]]},
  {id:"janine_badawy", n:"Janine Badawy", t:2, p:58, s:"education", roles:[
    ["emirates_intl_sch","Director of Schools","executive","v"]]},
  {id:"tyrone_reid", n:"Tyrone Reid", t:2, p:60, s:"consumer_disc", roles:[
    ["emirates_leisure","Group Chief Executive Officer - MMI & Emirates Leisure Retail","executive","ns"]]},
  {id:"christian_witsch", n:"Christian Witsch", t:2, p:60, s:"materials", roles:[
    ["gulf_extrusions","Chief Executive Officer","executive","ns"]]},
  {id:"martin_helweg", n:"Martin Helweg", t:2, p:60, s:"industry", roles:[
    ["p_o_maritime","Chief Executive Officer","executive","v"]]},
  {id:"khaled_bin_zayed", n:"Khaled Bin Zayed Al Nahyan", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_alfirdous","Chairman of the Board","board","v"]]},
  {id:"hussein_shobokshi", n:"Hussein Shobokshi", t:2, p:62, s:"finance", roles:[
    ["lst_naho","Chairman of the Board","board","v"]]},
  {id:"youssef_mohamed_medhat", n:"Youssef Mohamed Medhat Elfar", t:2, p:62, s:"finance", roles:[
    ["lst_naho","Vice Chairman and Chief Executive Officer","executive","v"]]},
  {id:"anuj_agarwal", n:"Anuj Agarwal", t:2, p:60, s:"finance", roles:[
    ["lst_watania","Chief Executive Officer","executive","v"]]},
  {id:"matar_hamdan_sultan", n:"Matar Hamdan Sultan Al Ameri", t:2, p:62, s:"finance", roles:[
    ["lst_watania","Vice Chairman","board","v"]]},
  {id:"mohamed_bahaa_khairy", n:"Mohamed Bahaa Khairy Al Qaseer", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_alfirdous","Board Member (nominated to vacant seat; AGM confirmation not independently verified)","board","ns"]]},
  {id:"olivier_harnisch", n:"Olivier Harnisch", t:2, p:60, s:"consumer_disc", roles:[
    ["emaar_hospitality","Chief Executive Officer","executive","v"]]},
  {id:"christoph_mares", n:"Christoph Mares", t:2, p:58, s:"consumer_disc", roles:[
    ["emaar_hospitality","Chief Operating Officer","executive","ns"]]},
  {id:"feda_saimua", n:"Feda Saimua", t:2, p:58, s:"consumer_stap", roles:[
    ["emirates_snack_foods","Managing Partner","executive","ns"]]},
  {id:"nicole_nitschke", n:"Nicole Nitschke", t:2, p:60, s:"consumer_disc", roles:[
    ["faces","Managing Director, Faces","executive","v"]]},
  {id:"amin_baqer_habib", n:"Amin Baqer Habib", t:2, p:62, s:"materials", roles:[
    ["taghleef_ind","Deputy Chairman, Taghleef Industries","board","ns"]]},
  {id:"khalifa_al_reyami", n:"Khalifa Al Reyami", t:2, p:62, s:"industry", roles:[
    ["al_reyami","Vice Chairman, Al Reyami Group","board","ns"]]},
  {id:"abdelmonem_bin_eisa", n:"Abdelmonem Bin Eisa Alserkal", t:2, p:52, s:"conglomerate", roles:[
    ["alserkal","Founder, Alserkal Group / Alserkal Avenue / Alserkal Initiatives","board","ns"]]},
  {id:"basmah_el_bittar", n:"Basmah El-Bittar", t:2, p:58, s:"conglomerate", roles:[
    ["alserkal","Director, Alserkal Avenue","executive","ns"]]},
  {id:"pablo_londono", n:"Pablo Londono", t:2, p:58, s:"tech", roles:[
    ["bayut","CFO, Dubizzle Group (Bayut's parent group)","executive","ns"]]},
  {id:"mohammed_majid", n:"Mohammed Majid", t:2, p:52, s:"tech", roles:[
    ["bayut","General Counsel and Board Member, Dubizzle Group","board","ns"]]},
  {id:"tarik_humaid_al", n:"Tarik Humaid Al Tayer", t:2, p:62, s:"gov", roles:[
    ["diac","Chairman of the Board of Directors","board","ns"]]},
  {id:"tamim_mohammed_al", n:"Tamim Mohammed Al Muhairi", t:2, p:62, s:"gov", roles:[
    ["desc","Vice Chairman of the Board","board","v"]]},
  {id:"youssef_hassan_al", n:"Youssef Hassan Al-Mutawa", t:2, p:58, s:"gov", roles:[
    ["dubai_prosecution","Assistant Attorney General","executive","v"]]},
  {id:"jehad_kazim", n:"Jehad Kazim", t:2, p:58, s:"gov", roles:[
    ["diac","Executive Director","executive","v"]]},
  {id:"giuseppe_saba", n:"Giuseppe Saba", t:2, p:60, s:"gov", roles:[
    ["dubai_humanitarian","CEO","executive","v"]]},
  {id:"k_rajaram", n:"K. Rajaram", t:2, p:60, s:"conglomerate", roles:[
    ["al_nabooda","CEO Al Nabooda Automobiles","executive","ns"]]},
  {id:"abdullah_alajaji", n:"Abdullah Alajaji", t:2, p:60, s:"realestate", roles:[
    ["driven_properties","Founder and CEO","executive","v"]]},
  {id:"hadi_hamra", n:"Hadi Hamra", t:2, p:58, s:"realestate", roles:[
    ["driven_properties","Managing Partner","executive","ns"]]},
  {id:"abhishek_pal", n:"Abhishek Pal", t:2, p:58, s:"realestate", roles:[
    ["driven_properties","Partner","executive","v"]]},
  {id:"ahmed_elsheikh", n:"Ahmed Elsheikh", t:2, p:58, s:"realestate", roles:[
    ["driven_properties","Partner","executive","v"]]},
  {id:"ali_awada", n:"Ali Awada", t:2, p:58, s:"realestate", roles:[
    ["driven_properties","Partner","executive","v"]]},
  {id:"dillip_rajakarier", n:"Dillip Rajakarier", t:2, p:60, s:"consumer_disc", roles:[
    ["minor_hotels_mea","CEO Minor Hotels","executive","v"]]},
  {id:"anas_al_madani", n:"Anas Al Madani", t:2, p:62, s:"conglomerate", roles:[
    ["index","Vice Chairman and Group CEO","executive","ns"]]},
  {id:"shaker_alowainati", n:"Shaker AlOwainati", t:2, p:58, s:"conglomerate", roles:[
    ["index","Chief Technology Officer","executive","ns"]]},
  {id:"ben_bailey", n:"Ben Bailey", t:2, p:58, s:"education", roles:[
    ["birmingham_dubai","Chief Operating Officer","executive","v"]]},
  {id:"chris_collins", n:"Chris Collins", t:2, p:58, s:"education", roles:[
    ["birmingham_dubai","Deputy Provost","executive","v"]]},
  {id:"saleh_yammout", n:"Saleh Yammout", t:2, p:58, s:"education", roles:[
    ["rit_dubai","Vice President of Finance and Administration","executive","v"]]},
  {id:"sheikha_najla_al", n:"Sheikha Najla Al Qassimi", t:2, p:58, s:"gov", roles:[
    ["b_huth","Director of the Global Affairs Division","executive","ns"]]},
  {id:"mark_thompson", n:"Mark Thompson", t:2, p:58, s:"comm", roles:[
    ["gulf_news","Editor-in-Chief","executive","v"]]},
  {id:"ashfaq_ahmed", n:"Ashfaq Ahmed", t:2, p:58, s:"comm", roles:[
    ["gulf_news","Managing Editor","executive","v"]]},
  {id:"mohammad_ali_meraj", n:"Mohammad Ali Meraj", t:2, p:58, s:"education", roles:[
    ["middlesex_dubai","Senior Management Team - Academic Professional Services and Quality","executive","v"]]},
  {id:"nikhil_ahluwalia", n:"Nikhil Ahluwalia", t:2, p:58, s:"industry", roles:[
    ["p_o_maritime","Chief Operating Officer - Port Services & Bulk Modalities","executive","v"]]},
  {id:"sudhindra_shamanna", n:"Sudhindra Shamanna", t:2, p:58, s:"education", roles:[
    ["mahe_dubai","Pro Vice Chancellor - MAHE Dubai Campus","executive","v"]]},
  {id:"elsa_mathew", n:"Elsa Mathew", t:2, p:58, s:"education", roles:[
    ["mahe_dubai","Dean - Manipal Institute of Liberal Arts (MILA)","executive","v"]]},
  {id:"saad_mohammed_abdullah", n:"Saad Mohammed Abdullah Al-Saad", t:2, p:62, s:"conglomerate", roles:[
    ["lst_nind","Chairman","board","v"]]},
  {id:"sulaiman_hamad_al", n:"Sulaiman Hamad Al-Dalali", t:2, p:62, s:"conglomerate", roles:[
    ["lst_nind","Vice Chairman","board","v"]]},
  {id:"abdul_aziz_al", n:"Abdul Aziz Al-Rabiaah", t:2, p:52, s:"conglomerate", roles:[
    ["lst_nind","Board Member","board","v"]]},
  {id:"ali_behbehani", n:"Ali Behbehani", t:2, p:52, s:"conglomerate", roles:[
    ["lst_nind","Board Member","board","v"]]},
  {id:"hussam_fawzi_al", n:"Hussam Fawzi Al-Kharafi", t:2, p:52, s:"conglomerate", roles:[
    ["lst_nind","Board Member","board","v"]]},
  {id:"abdulaziz_al_rashed", n:"Abdulaziz Al-Rashed", t:2, p:52, s:"conglomerate", roles:[
    ["lst_nind","Board Member","board","v"]]},
  {id:"mohammed_a_al", n:"Mohammed A. Al-Asfour", t:2, p:52, s:"conglomerate", roles:[
    ["lst_nind","Board Member","board","v"]]},
  {id:"ahmed_hassan", n:"Ahmed Hassan", t:2, p:60, s:"conglomerate", roles:[
    ["lst_nind","Chief Executive Officer National Industries Group Holding","executive","ns"]]},
  {id:"prince_amr_mohammed", n:"Prince Amr Mohammed Al-Faisal", t:2, p:62, s:"finance", roles:[
    ["lst_ithmr","Chairman Ithmaar Holding B.S.C.","board","v"]]},
  {id:"tunku_yaacob_khyra", n:"Tunku Yaacob Khyra", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Director Ithmaar Holding B.S.C.","board","v"]]},
  {id:"amani_khaled_bouresli", n:"Amani Khaled Bouresli", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Director Ithmaar Holding B.S.C.","board","v"]]},
  {id:"sheikh_mohamed_abdullah", n:"Sheikh Mohamed Abdullah El Khereiji", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Director Ithmaar Holding B.S.C.","board","v"]]},
  {id:"elham_ebrahim_hasan", n:"Elham Ebrahim Hasan", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Director Ithmaar Holding B.S.C.","board","v"]]},
  {id:"maysan_faisal_almaskati", n:"Maysan Faisal Almaskati", t:2, p:60, s:"finance", roles:[
    ["lst_ithmr","Chief Executive Officer Ithmaar Holding","executive","ns"]]},
  {id:"neeraj_vohra", n:"Neeraj Vohra", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_unikai","Chief Executive Officer Unikai Foods P.J.S.C.","executive","ns"]]},
  {id:"emad_hussein_neama", n:"Emad Hussein Neama Abdulrahman", t:2, p:62, s:"finance", roles:[
    ["lst_ekttitab","Chairman Ekttitab Holding Company","board","ns"]]},
  {id:"saleh_naser_saleh", n:"Saleh Naser Saleh Al-Saleh", t:2, p:62, s:"finance", roles:[
    ["lst_ekttitab","Vice Chairman and Chief Executive Officer Ekttitab Holding Company","executive","ns"]]},
  {id:"mohammed_bin_omair", n:"Mohammed bin Omair Al-Muhairi", t:2, p:62, s:"finance", roles:[
    ["lst_alsalamsudan","Chairman Al Salam Bank - Sudan","board","ns"]]},
  {id:"mohammed_ali_khamis", n:"Mohammed Ali Khamis Al-Hosani", t:2, p:52, s:"finance", roles:[
    ["lst_alsalamsudan","Board Member Al Salam Bank - Sudan","board","ns"]]},
  {id:"abdulrahman_ahmed_abdullah", n:"Abdulrahman Ahmed Abdullah Sinan", t:2, p:52, s:"finance", roles:[
    ["lst_alsalamsudan","Board Member Al Salam Bank - Sudan","board","ns"]]},
  {id:"abdullah_saad_salem", n:"Abdullah Saad Salem Omar Al-Khanbashi", t:2, p:52, s:"finance", roles:[
    ["lst_alsalamsudan","Board Member Al Salam Bank - Sudan","board","ns"]]},
  {id:"abbas_al_bakheet", n:"Abbas Al Bakheet Musa Mudawi", t:2, p:52, s:"finance", roles:[
    ["lst_alsalamsudan","Board Member Al Salam Bank - Sudan","board","ns"]]},
  {id:"mohammed_el_amin", n:"Mohammed El Amin", t:2, p:60, s:"finance", roles:[
    ["lst_alsalamsudan","Chief Executive Officer Al Salam Bank - Sudan","executive","ns"]]},
  {id:"nawal_saleh_ahmed", n:"Nawal Saleh Ahmed Ma'ally", t:2, p:58, s:"finance", roles:[
    ["lst_watania","Secretary to the Board of Directors","executive","v"]]},
  {id:"shehab_mahmoud_lotfi", n:"Shehab Mahmoud Lotfi", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_alfirdous","General Manager and Chief Executive Officer","executive","ns"]]},
  {id:"amal_yousef", n:"Amal Yousef", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_alfirdous","Head of Investor Relations","executive","ns"]]},
  {id:"saeed_khalifa_al", n:"Saeed Khalifa Al Rumaithi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_alfirdous","Board Member nominee for 2026-2029 term (AGM confirmation not independently verified)","board","ns"]]},
  {id:"hamda_khaled_bin", n:"Hamda Khaled Bin Zayed", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_alfirdous","Board Member nominee for 2026-2029 term (AGM confirmation not independently verified)","board","ns"]]},
  {id:"adel_ahmed_khalifa", n:"Adel Ahmed Khalifa Mohammed Al Falasi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_alfirdous","Board Member nominee for 2026-2029 term (AGM confirmation not independently verified)","board","ns"]]},
  {id:"omnia_kelig", n:"Omnia Kelig", t:2, p:60, s:"finance", roles:[
    ["lst_naho","Group Deputy Chief Executive Officer","executive","ns"]]},
  {id:"nasser_abdullah_bin_b", n:"Nasser Abdullah bin Nasser Al-Mohawes", t:2, p:52, s:"finance", roles:[
    ["lst_naho","Co-Founder and Board Member","board","ns"]]},
  {id:"fahd_ben_faleh", n:"Fahd Ben Faleh Al-Damer", t:2, p:52, s:"finance", roles:[
    ["lst_naho","Board Member","board","ns"]]},
  {id:"alvaro_benevides", n:"Alvaro Benevides", t:2, p:58, s:"industry", roles:[
    ["lst_etihadenergy","Board Secretary","executive","v"]]},
  {id:"sheikha_dana_nasser", n:"Sheikha Dana Nasser Al-Sabah", t:2, p:62, s:"comm", roles:[
    ["osn","Chairperson","board","v"]]},
  {id:"abdulaziz_bin_shafar", n:"Abdulaziz Bin Shafar", t:2, p:52, s:"gov", roles:[
    ["diac","Board Member","board","v"]]},
  {id:"ahmed_al_rasheed", n:"Ahmed Al Rasheed", t:2, p:52, s:"gov", roles:[
    ["diac","Board Member","board","v"]]},
  {id:"faisal_toukan", n:"Faisal Toukan", t:2, p:60, s:"tech", roles:[
    ["ziina","Co-Founder & CEO","executive","ns"]]},
  {id:"sarah_toukan", n:"Sarah Toukan", t:2, p:58, s:"tech", roles:[
    ["ziina","Co-Founder & Chief Product Officer","executive","ns"]]},
  {id:"talal_toukan", n:"Talal Toukan", t:2, p:58, s:"tech", roles:[
    ["ziina","Co-Founder","executive","ns"]]},
  {id:"alex_salter", n:"Alex Salter", t:2, p:58, s:"realestate", roles:[
    ["dh_land_estates","Vice President of Human Resources","executive","ns"]]},
  {id:"julian_mordaunt", n:"Julian Mordaunt", t:2, p:58, s:"industry", roles:[
    ["syncreon","Chief Information Officer & EVP","executive","ns"]]},
  {id:"michael_neumann", n:"Michael Neumann", t:2, p:58, s:"industry", roles:[
    ["syncreon","Director & President - Automotive","executive","ns"]]},
  {id:"marc_boonen", n:"Marc Boonen", t:2, p:58, s:"industry", roles:[
    ["syncreon","Chief Commercial Officer","executive","ns"]]},
  {id:"ali_al_gebely", n:"Ali Al Gebely", t:2, p:62, s:"realestate", roles:[
    ["one_development","Founder and Chairman","board","ns"]]},
  {id:"ahmad_ayyoub", n:"Ahmad Ayyoub", t:2, p:62, s:"realestate", roles:[
    ["one_development","Co-Founder & Vice Chairman","board","ns"]]},
  {id:"fareed_abdelrahman", n:"Fareed Abdelrahman", t:2, p:60, s:"consumer_disc", roles:[
    ["dubai_retail","Managing Director - Retail Destinations - Dubai Holding Asset Management","executive","v"]]},
  {id:"nael_mustafa", n:"Nael Mustafa", t:2, p:60, s:"finance", roles:[
    ["gfh_partners","Chief Executive Officer - GFH Partners Ltd","executive","v"]]},
  {id:"nabeel_kanoo", n:"Nabeel Kanoo", t:2, p:52, s:"finance", roles:[
    ["gfh_partners","Board of Directors","board","ns"]]},
  {id:"ali_humaid_ali", n:"Ali Humaid Ali bin Khatam", t:2, p:60, s:"gov", roles:[
    ["dubai_prosecution","Chief Executive Officer - Criminal Cases Sector","executive","ns"]]},
  {id:"khalifa_rashid_bin", n:"Khalifa Rashid bin Deemas Al Suwaidi", t:2, p:60, s:"gov", roles:[
    ["dubai_prosecution","Chief Executive Officer - Judicial Sector","executive","ns"]]},
  {id:"wedad_abdullah_musabbah", n:"Wedad Abdullah Musabbah Buhannad Al Muhairi", t:2, p:60, s:"gov", roles:[
    ["dubai_prosecution","Chief Executive Officer - Corporate Support Sector","executive","ns"]]},
  {id:"tariq_hamid_al", n:"Tariq Hamid Al Tayer", t:2, p:52, s:"consumer_disc", roles:[
    ["al_tayer","Board Member","board","ns"]]},
  {id:"adel_al_suwaidi", n:"Adel Al Suwaidi", t:2, p:58, s:"gov", roles:[
    ["dubai_customs","Director - Strategy and Corporate Excellence Department","executive","v"]]},
  {id:"mohammed_al_ghaffari", n:"Mohammed Al Ghaffari", t:2, p:58, s:"gov", roles:[
    ["dubai_customs","Executive Director - Human Resources Division","executive","v"]]},
  {id:"frederic_chemin", n:"Frederic Chemin", t:2, p:46, s:"energy", roles:[
    ["dubai_petroleum","General Manager","executive","ns"]]},
  {id:"walid_helou", n:"Walid Helou", t:2, p:60, s:"tech", roles:[
    ["omnix_intl","Acting Chief Executive Officer","executive","ns"]]},
  {id:"meshal_abdullah_mohammad", n:"Meshal Abdullah Mohammad Ali", t:2, p:60, s:"comm", roles:[
    ["osn","Interim Chief Executive Officer, OSN Group","executive","ns"]]},
  {id:"hocine_sidi_said", n:"Hocine Sidi-Said", t:2, p:60, s:"health", roles:[
    ["kelix_bio","Chief Executive Officer and Co-founder","executive","v"]]},
  {id:"rashid_thani_al", n:"Rashid Thani Al Matrooshi", t:2, p:58, s:"gov", roles:[
    ["dubai_civil_defence","Commander-in-Chief of Dubai Civil Defence","executive","v"]]},
  {id:"jamal_bin_aded", n:"Jamal bin Aded Al Muhairi", t:2, p:58, s:"gov", roles:[
    ["dubai_civil_defence","Deputy Commander-in-Chief of Dubai Civil Defence","executive","v"]]},
  {id:"mohamed_ali_bouabane", n:"Mohamed Ali Bouabane", t:2, p:60, s:"finance", roles:[
    ["lst_salama","Group Chief Executive Officer","executive","v"]]},
  {id:"alhadi_alwazir", n:"Alhadi Alwazir", t:2, p:58, s:"health", roles:[
    ["kelix_bio","Co-Founder","executive","ns"]]},
  {id:"francisco_veloso", n:"Francisco Veloso", t:2, p:58, s:"education", roles:[
    ["insead","Dean of INSEAD","executive","v"]]},
  {id:"mark_mortensen", n:"Mark Mortensen", t:2, p:58, s:"education", roles:[
    ["insead","Associate Dean, INSEAD Middle East Campus","executive","v"]]},
  {id:"noor_aldeen_atatreh", n:"Noor Aldeen Atatreh", t:2, p:62, s:"finance", roles:[
    ["takaful_emarat","Chairman of the Board","board","ns"]]},
  {id:"hisham_hammoud", n:"Hisham Hammoud", t:2, p:62, s:"finance", roles:[
    ["takaful_emarat","Vice Chairman of the Board of Directors","board","ns"]]},
  {id:"adnan_sab_a", n:"Adnan Sab'a El Aish", t:2, p:60, s:"finance", roles:[
    ["takaful_emarat","Chief Executive Officer","executive","ns"]]},
  {id:"sanjay_vig", n:"Sanjay Vig", t:2, p:60, s:"finance", roles:[
    ["al_mal_capital","Chief Executive Officer","executive","v"]]},
  {id:"naser_al_nabulsi", n:"Naser Al Nabulsi", t:2, p:62, s:"finance", roles:[
    ["al_mal_capital","Vice Chairman and Chief Executive Officer (2003–April 2026)","executive","ns","former:until Apr 2026"]]},
  {id:"ahmed_khizer_khan", n:"Ahmed Khizer Khan", t:2, p:60, s:"finance", roles:[
    ["daman_inv","Chief Executive Officer","executive","ns"]]},
  {id:"essam_mohamed", n:"Essam Mohamed", t:2, p:60, s:"health", roles:[
    ["al_ittihad_ids","Group Chief Executive Officer, Mubadala Bio","executive","v"]]},
  {id:"hamad_husein_al", n:"Hamad Husein Al Marzooqi", t:2, p:60, s:"health", roles:[
    ["al_ittihad_ids","Deputy Chief Executive Officer, Mubadala Bio","executive","v"]]},
  {id:"atif_azeem", n:"Atif Azeem", t:2, p:58, s:"health", roles:[
    ["al_ittihad_ids","Chief Financial Officer, Mubadala Bio","executive","v"]]},
  {id:"khalid_abdallah_al", n:"Khalid Abdallah Al-Kaf", t:2, p:46, s:"health", roles:[
    ["al_ittihad_ids","General Manager, Pharma Logistics (incl. IDS)","executive","v"]]},
  {id:"majid_saif_al", n:"Majid Saif Al Ghurair", t:2, p:60, s:"materials", roles:[
    ["gulf_extrusions","Managing Director","executive","v"]]},
  {id:"swarnalatha_rajaguru", n:"Swarnalatha Rajaguru", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Associate Dean - Admissions & Marketing","executive","ns"]]},
  {id:"shashank_khurana", n:"Shashank Khurana", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Associate Dean, International Programmes and Collaboration Division","executive","ns"]]},
  {id:"r_karthikeyan", n:"R. Karthikeyan", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Associate Dean, Faculty Affairs Division","executive","ns"]]},
  {id:"prakash_kumar_b", n:"Prakash Kumar B.G.", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Associate Dean - Administration","executive","ns"]]},
  {id:"trupti_swarup_gokhale", n:"Trupti Swarup Gokhale", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Associate Dean, Alumni Relations","executive","ns"]]},
  {id:"s_ramachandran", n:"S. Ramachandran", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Associate Dean, Academic Graduate Studies and Research","executive","ns"]]},
  {id:"a_somasundaram", n:"A. Somasundaram", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Associate Dean, Academic Undergraduate Studies Division","executive","ns"]]},
  {id:"gomathi_bhavani_rajagopalan", n:"Gomathi Bhavani Rajagopalan", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Associate Dean, Practice School and Industry Engagement","executive","ns"]]},
  {id:"geetha_kannan", n:"Geetha Kannan", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Associate Dean, Student Welfare Division","executive","ns"]]},
  {id:"v_ramgopal_rao", n:"V. Ramgopal Rao", t:2, p:58, s:"education", roles:[
    ["bits_pilani_dubai","Group Vice-Chancellor, BITS Pilani","executive","ns"]]},
  {id:"kumar_mangalam_birla", n:"Kumar Mangalam Birla", t:2, p:52, s:"education", roles:[
    ["bits_pilani_dubai","Chancellor, BITS Pilani","board","ns"]]},
  {id:"victor_van_der", n:"Victor Van der Chijs", t:2, p:58, s:"education", roles:[
    ["natl_univ_dubai","President (inaugural)","executive","v"]]},
  {id:"mansoor_al_awar", n:"Mansoor Al Awar", t:2, p:58, s:"education", roles:[
    ["hbmsu","Chancellor","executive","v"]]},
  {id:"jamal_bin_huwaireb", n:"Jamal bin Huwaireb", t:2, p:60, s:"gov", roles:[
    ["mbrf","Chief Executive Officer / Managing Director","executive","v"]]},
  {id:"dereck_wate", n:"Dereck Wate", t:2, p:60, s:"industry", roles:[
    ["gulf_energy_maritime","Chief Executive Officer","executive","ns"]]},
  {id:"abdullah_alshamsi", n:"Abdullah Alshamsi", t:2, p:58, s:"education", roles:[
    ["buid","Vice Chancellor","executive","v"]]},
  {id:"sheikha_hind_ali", n:"Sheikha Hind Ali Rashid Al Mualla", t:2, p:52, s:"education", roles:[
    ["buid","Board of Trustees Member","board","v"]]},
  {id:"muna_faisal_al", n:"Muna Faisal Al Gurg", t:2, p:52, s:"education", roles:[
    ["buid","Board of Trustees Member","board","v"]]},
  {id:"kimberley_pierce", n:"Kimberley Pierce", t:2, p:60, s:"health", roles:[
    ["kch_dubai","Chief Executive Officer","executive","v"]]},
  {id:"ahmed_humaid_al", n:"Ahmed Humaid Al Tayer", t:2, p:62, s:"health", roles:[
    ["kch_dubai","Chairman","board","ns"]]},
  {id:"mohammed_saeed_al", n:"Mohammed Saeed Al Raqbani", t:2, p:62, s:"health", roles:[
    ["kch_dubai","Vice Chairman","board","ns"]]},
  {id:"ahmed_eissa", n:"Ahmed Eissa", t:2, p:60, s:"health", roles:[
    ["saudi_german_hosp","Group CEO Saudi German Health UAE (Dubai/Sharjah/Ajman)","executive","ns"]]},
  {id:"faisal_zaidi", n:"Faisal Zaidi", t:2, p:58, s:"tech", roles:[
    ["exscape","President","executive","v"]]},
  {id:"mario_p_rez", n:"Mario Pérez Guerreira", t:2, p:58, s:"tech", roles:[
    ["exscape","Chief Growth Officer","executive","v"]]},
  {id:"ahmad_al_ali", n:"Ahmad Al Ali", t:2, p:58, s:"education", roles:[
    ["emirates_aviation_u","Vice-Chancellor","executive","v"]]},
  {id:"mohaymen_abdelghany", n:"Mohaymen Abdelghany", t:2, p:60, s:"health", roles:[
    ["fakeeh_univ_hosp","Chief Executive Officer","executive","v"]]},
  {id:"christian_schuhmacher", n:"Christian Schuhmacher", t:2, p:62, s:"health", roles:[
    ["emirates_hosp_grp","Executive Chairman","board","v"]]},
  {id:"prosenjit_bhattacharya", n:"Prosenjit Bhattacharya", t:2, p:58, s:"health", roles:[
    ["emirates_hosp_grp","Chief Restructuring Officer & Chief Financial Officer","executive","v"]]},
  {id:"ammar_kaka", n:"Ammar Kaka", t:2, p:58, s:"education", roles:[
    ["curtin_dubai","Pro Vice-Chancellor and President","executive","v"]]},
];

const OWNERSHIP = [
  ["lst_amlak","emaar","majority shareholder (~45%)","ns"],
  ["execco","dxbgov","governs under"],
  ["icd","dxbgov","the Ruler's investment arm"],
  ["dubaiholding","dxbgov","the Ruler's private holding"],
  ["difc","dxbgov"],["vara","dxbgov"],["det","execco"],["dof_dxb","execco"],
  ["rta","dxbgov"],["dewa","dxbgov"],["dmcc","dxbgov"],["dubaichambers","dxbgov"],
  ["emirates","icd","state owner"],
  ["flydubai","dxbgov","state owner","ns"],
  ["dxbairports","dxbgov"],
  ["dpworld","dxbgov","majority (via Dubai World)","ns"],
  ["enbd","icd","majority"],
  ["dib","icd","anchor stake","ns"],
  ["dfm","dxbgov","majority (Borse Dubai)","ns"],
  ["emaar","dxbgov","state anchor stake (ICD)","ns"],
  ["nakheel","dubaiholding","merged into (2024)"],
  ["tecom","dubaiholding"],
  ["expocity","dxbgov"],
  ["du","dxbgov","state stakes (EIA/Mubadala/Dubai Holding)","ns"],
  ["noon","icd","co-investor","ns"],
  ["enoc","dxbgov","state owner"],
  ["ega","icd","50% (with Mubadala)"],
  ["jumeirah","dubaiholding"],
  ["lst_salik","dfm","listed on DFM","ns"],
  ["lst_salik","dxbgov","majority shareholder – Government of Dubai via Dubai Investment Fund (~75%)","ns"],
  ["lst_talabat","dfm","listed on DFM","ns"],
  ["lst_airarabia","dfm","listed on DFM","ns"],
  ["lst_parkin","dfm","listed on DFM","ns"],
  ["lst_parkin","dxbgov","majority shareholder – Government of Dubai via Dubai Investment Fund (~75%)","ns"],
  ["lst_etihadenergy","dfm","listed on DFM","ns"],
  ["lst_gfh","dfm","listed on DFM","ns"],
  ["lst_alansari","dfm","listed on DFM","ns"],
  ["lst_nind","dfm","listed on DFM","ns"],
  ["lst_tabreed","dfm","listed on DFM","ns"],
  ["lst_alec","dfm","listed on DFM","ns"],
  ["lst_salambah","dfm","listed on DFM","ns"],
  ["lst_mkhzn","dfm","listed on DFM","ns"],
  ["lst_unioncoop","dfm","listed on DFM","ns"],
  ["lst_amanat","dfm","listed on DFM","ns"],
  ["lst_deyaar","dfm","listed on DFM","ns"],
  ["lst_taaleem","dfm","listed on DFM","ns"],
  ["lst_sukoon","dfm","listed on DFM","ns"],
  ["lst_armx","dfm","listed on DFM","ns"],
  ["lst_upp","dfm","listed on DFM","ns"],
  ["lst_ifa","dfm","listed on DFM","ns"],
  ["lst_ncc","dfm","listed on DFM","ns"],
  ["lst_amlak","dfm","listed on DFM","ns"],
  ["lst_salama","dfm","listed on DFM","ns"],
  ["lst_ngi","dfm","listed on DFM","ns"],
  ["lst_ngi","dubaiinv","~48.3% shareholder","v"],
  ["lst_shuaa","dfm","listed on DFM","ns"],
  ["lst_alramz","dfm","listed on DFM","ns"],
  ["lst_dsi","dfm","listed on DFM","ns"],
  ["lst_nih","dfm","listed on DFM","ns"],
  ["lst_mazaya","dfm","listed on DFM","ns"],
  ["lst_bhmcapital","dfm","listed on DFM","ns"],
  ["lst_ufc","dfm","listed on DFM","ns"],
  ["lst_sukoontakafl","dfm","listed on DFM","ns"],
  ["lst_ithmr","dfm","listed on DFM","ns"],
  ["lst_unikai","dfm","listed on DFM","ns"],
  ["lst_naho","dfm","listed on DFM","ns"],
  ["lst_alfirdous","dfm","listed on DFM","ns"],
  ["lst_watania","dfm","listed on DFM","ns"],
  ["lst_ekttitab","dfm","listed on DFM","ns"],
  ["lst_alsalamsudan","dfm","listed on DFM","ns"],
  ["dxbmun","execco"],
  ["dxbpolice","dxbgov"],
  ["digitaldubai","dxbgov"],
  ["dha","execco"],
  ["khda","execco"],
  ["dld","execco"],
  ["gdmo","dxbgov"],
  ["dfsa","difc","regulatory arm of"],
  ["cbd","icd","ICD portfolio company","ns"],
  ["national_bonds","icd","ICD portfolio company","ns"],
  ["borse_dubai","icd","ICD portfolio company","ns"],
  ["nasdaq_dubai","icd","portfolio company (via Borse Dubai)","ns"],
  ["dnata","icd","portfolio company (via Emirates Group)","ns"],
  ["dae","icd","ICD portfolio company","ns"],
  ["ducab","icd","ICD portfolio company","ns"],
  ["dubai_duty_free","icd","portfolio company (via Emirates Group)","ns"],
  ["dwtc","icd","ICD portfolio company","ns"],
  ["ithra_dubai","icd","ICD portfolio company","ns"],
  ["kerzner_intl","icd","ICD portfolio company","ns"],
  ["dubai_properties","dubaiholding","wholly owned","v"],
  ["meraas","dubaiholding","wholly owned","v"],
  ["dubai_asset_mgmt","dubaiholding","wholly owned","v"],
  ["dh_entertainment","dubaiholding","wholly owned","v"],
  ["meydan","dubaiholding","wholly owned","v"],
  ["dubai_customs","dxbgov","government entity","v"],
  ["dubai_courts","dxbgov","government entity","v"],
  ["cda_dubai","dxbgov","government entity","v"],
  ["dubai_culture","dxbgov","government entity","v"],
  ["dubai_sports_council","dxbgov","government entity","v"],
  ["dubai_statistics","dxbgov","government entity","v"],
  ["desc","dxbgov","government entity","v"],
  ["dubai_future_fdn","dxbgov","government entity","v"],
  ["dubai_south","dxbgov","government entity","v"],
  ["dsoa","dxbgov","government entity","v"],
  ["dafza","dxbgov","government entity","v"],
  ["jafza","dxbgov","government entity","v"],
  ["dcaa","dxbgov","government entity","v"],
  ["mbr_housing","dxbgov","government entity","ns"],
  ["dubai_world","dxbgov","government entity","v"],
  ["diez","dxbgov","government entity","ns"],
  ["gdrfa_dubai","dxbgov","government entity","v"],
  ["dfm","icd","portfolio company (via Borse Dubai)","ns"],
  ["flydubai","icd","ICD portfolio company","ns"],
  ["enoc","icd","ICD portfolio company","ns"],
  ["lst_alec","icd","ICD portfolio company (80% retained post-IPO)","v"],
  ["emaar","icd","ICD portfolio company","ns"],
  ["dxbmun","dxbgov","government entity","v"],
  ["dld","dxbgov","government entity","v"],
  ["dha","dxbgov","government entity","v"],
  ["khda","dxbgov","government entity","v"],
  ["dpworld","dubai_world","wholly owned","ns"],
  ["emirates_islamic","enbd","subsidiary","ns"],
  ["emirates_islamic","dib","to be acquired by DIB for newly-issued DIB shares (Dh585bn combined entity), signed 25 Nov 2026; DIB shareholders approved at EGM 19 Dec 2026 (ratio 0.642 DIB sh./EI sh., ENBD to hold ~32.5% of enlarged DIB); still pending UAE Central Bank/SCA approval, not yet closed","ns"],
  ["unifeeder","dpworld","wholly-owned subsidiary (acquired 2018)","v"],
  ["p_o_ferries","dpworld","wholly-owned subsidiary (acquired 2019 for $421m)","v"],
  ["emaar_development","emaar","majority-owned subsidiary — Emaar Properties launched a Dh15/share cash offer (Nov 2026) for the remaining ~19.84% stake, aiming to take it private and delist from DFM (board-backed, shareholder deadline 10 Dec 2026, not yet closed)","v"],
  ["empower","dewa","subsidiary","v"],
  ["al_futtaim_motors","alfuttaim","subsidiary of; exclusive Toyota/Lexus/Hino distributor in UAE since 1955","ns"],
  ["ikea_al_futtaim","alfuttaim","franchise subsidiary of; operates IKEA stores in UAE/Egypt/Oman/Qatar","ns"],
  ["orient_insurance","alfuttaim","subsidiary of (100% owned; immediate holding entity is Al Futtaim Development Services Company)","ns"],
  ["mbru","dha","part of","v"],
  ["economic_zones_world","dpworld","subsidiary","v"],
  ["drydocks_world","dpworld","subsidiary","v"],
  ["dubai_media_inc","dxbgov","under","v"],
  ["noor_energy_1","dewa","project company (51% DEWA/25% ACWA Power/24% Silk Road Fund)","v"],
  ["transguard","emirates","wholly-owned subsidiary (security, cash & aviation support services)","ns"],
  ["emirates_catering","emirates","wholly-owned subsidiary (in-flight & institutional catering)","ns"],
  ["dubai_petroleum","dxbgov","Dubai government oil & gas concession operator (offshore fields, historically with ConocoPhillips as operator)","ns"],
  ["dhre","dubaiholding","subsidiary","ns"],
  ["eta_ascon","alghurair","joint venture / portfolio company","ns"],
  ["imdaad","icd","subsidiary (facilities management group)","ns"],
  ["dubal","icd","subsidiary (holds ICD's 50% stake in EGA)","v"],
  ["dubai_residential","dubaiholding","subsidiary","v"],
  ["merex_investment","dubaiholding","joint venture","v"],
  ["al_habtoor_motors","alhabtoor","subsidiary","v"],
  ["diamondlease","alhabtoor","subsidiary","v"],
  ["habtoor_hospitality","alhabtoor","subsidiary","v"],
  ["emirates_intl_sch","alhabtoor","subsidiary","v"],
  ["arab_media","dubaiholding","subsidiary","v"],
  ["aither","dubaiholding","AI joint venture with Palantir Technologies launched 4 Nov 2025 (Palantir's first UAE JV) to lead AI-driven transformation across Dubai Holding's businesses, under the Dubai Economic Agenda D33","v"],
  ["dh_investments","dubaiholding","core operating company (global/cross-asset-class investment arm)","v"],
  ["mbrsc","dxbgov","Dubai Government entity (est. by Dubai Law No. 17 of 2015)","v"],
  ["emirates_leisure","emirates","subsidiary","v"],
  ["dnata","emirates","wholly owned subsidiary","v"],
  ["al_habtoor_real","alhabtoor","real estate division","v"],
  ["awr_properties","alrostamani","real estate subsidiary (rebranded 2024)","v"],
  ["scientechnic","easa_saleh_al","portfolio company (engineering solutions since 1972)","v"],
  ["faces","chalhoub","retail subsidiary (beauty retailer est. 1986)","v"],
  ["level_shoes","chalhoub","retail subsidiary (launched 2012)","v"],
  ["al_majid_motors","jumaalmajid","automotive subsidiary (Kia distributor since 1988)","v"],
  ["al_majid_property","jumaalmajid","wholly-owned real estate subsidiary founded 1997","v"],
  ["khaleej_times","galadari_brothers","published by Galadari Printing & Publishing, part of Galadari Brothers Group","ns"],
  ["denizbank","enbd","wholly-owned subsidiary (99.85%) - Turkey","v"],
  ["tanfeeth","enbd","wholly-owned subsidiary (shared/back-office services)","v"],
  ["imperial_logistics","dpworld","wholly-owned subsidiary (100% acquired 2022)","v"],
  ["syncreon","dpworld","wholly-owned subsidiary (100% acquired 2021)","v"],
  ["emaar_malls_mgmt","emaar","wholly-owned subsidiary (post-2021 merger of Emaar Malls PJSC)","v"],
  ["emaar_hospitality","emaar","wholly-owned subsidiary","v"],
  ["dh_community_mgmt","dubaiholding","subsidiary (community management division)","v"],
  ["al_ghurair_dev","alghurair","real estate development arm/subsidiary of Al Ghurair Group","v"],
  ["dip","dubaiinv","subsidiary (listed; parent retains ~80% stake post-IPO)","v"],
  ["beyond_developments","omniyat","subsidiary of","ns"],
  ["p_o_maritime","dpworld","subsidiary","ns"],
  ["emaar_misr","emaar","majority-owned subsidiary (~84%)","ns"],
  ["taghleef_ind","alghurair","subsidiary","v"],
  ["gulf_extrusions","alghurair","subsidiary","v"],
  ["vox_cinemas","maf","subsidiary","v"],
  ["dubai_prosecution","dxbgov","reports to","v"],
  ["awr_logistics","alrostamani","subsidiary","ns"],
  ["mag_lifestyle","mag","real estate development arm / subsidiary","v"],
  ["dh_land_estates","dubaiholding","wholly owned","ns"],
  ["dubai_retail","dubai_asset_mgmt","subsidiary","v"],
  ["gfh_partners","lst_gfh","wholly owned","ns"],
  ["dubaiinv","dubaiholding","wholly owned","v"],
  ["dubai_residential","dubai_asset_mgmt","subsidiary","v"],
  ["al_mal_capital","dubaiinv","majority-owned subsidiary (83.95%)","v"],
  ["natl_univ_dubai","dxbgov","founded_by","v"],
  ["hbmsu","dxbgov","founded_by","v"],
  ["buid","dxbgov","founded_by","v"],
  ["didi","tecom","subsidiary","v"],
  ["arn","arab_media","subsidiary","v"],
  ["kch_dubai","al_tayer","subsidiary","v"],
  ["mbrf","dxbgov","founded_by","v"],
  ["emirates_aviation_u","emirates","education arm / subsidiary","v"],
];

const FAMILY = [
  ["mbr","hamdan_cp","father–son"],
  ["mbr","maktoum_dep","father–son"],
  ["mbr","ahmed_moh","father–son"],
  ["hamdan_cp","maktoum_dep","brothers"],
  ["mbr","ahmed_saeed","uncle–nephew (Al Maktoum)"],
];

const AKA = {
  driven_properties:["Forbes Global Properties"],
  tecom:["Dubai Science Park"],
  tanfeeth:["Tanfeeth"],
  lst_etihadenergy:["Gulf Navigation Holding", "GULFNAV"],
  lst_gfh:["GFH Bank","GFH Financial Group","GFH Financial Group B.S.C."],
  dxbairports:["Dubai Airport"],
  emirates:["Emirates Airlines","Emirates Airline"],
  dh_entertainment:["Dubai Parks and Resorts","DXB Entertainments"],
  mbr:["Mohammed bin Rashid","Sheikh Mohammed","MBR"],
  hamdan_cp:["Hamdan bin Mohammed","Fazza"],
  maktoum_dep:["Maktoum bin Mohammed"],
  ahmed_saeed:["Ahmed bin Saeed"],
  alabbar:["Mohamed Alabbar","Mohammed Alabbar"],
  icd:["Investment Corporation of Dubai"],
  enbd:["Emirates NBD"],
  dpworld:["DP World"],
  sultan_sulayem:["Sultan bin Sulayem","bin Sulayem"],
  difc:["Dubai International Financial Centre"],
  dewa:["Dubai Electricity"],
  maf:["Majid Al Futtaim"],
  alfuttaim:["Al-Futtaim","Al Futtaim Group"],
  dib:["Dubai Islamic Bank"],
  ega:["EGA","Emirates Global Aluminium"],
  dmcc:["DMCC","Dubai Multi Commodities Centre"],
  du:["du","EITC"],
  vara:["VARA"],
  omar_alfuttaim:["Omar Al-Futtaim"],
  chilwan_dib:["Adnan Chilwan"],
  binsulayem_dmcc:["Ahmed bin Sulayem"],
  digitaldubai:["Dubai Digital Authority","DDA"],
  dxbpolice:["Dubai Police"],
  gdmo:["Government of Dubai Media Office","Dubai Media Office"],
  mona_almarri:["Mona Al Marri"],
  dld:["Dubai Land Department"],
  khda:["Knowledge and Human Development Authority"],
  dha:["Dubai Health Authority"],
  dfsa:["DFSA","Dubai Financial Services Authority"],
  dnata:["Dubai National Air Travel Agency"],
  dubai_duty_free:["DDF"],
  kerzner_intl:["Atlantis","One&Only"],
  dubai_properties:["DP Group"],
  dubai_asset_mgmt:["Dubai Asset Management"],
  meydan:["Meydan"],
  cda_dubai:["CDA"],
  dubai_statistics:["DSC"],
  dubai_future_fdn:["DFF"],
  dubai_south:["Dubai Aviation City Corporation"],
  mbr_housing:["MBRHE"],
  gdrfa_dubai:["GDRFA"],
  al_khayyat_investments:["AKI"],
  gmg:["Gulf Marketing Group"],
  al_shirawi:["Oasis Investment Company"],
  seddiqi:["Ahmed Seddiqi & Sons"],
  mobh:["MOBH"],
  dhcc:["DHCA","Dubai Healthcare City"],
  fakhruddin_prop:["Fakhruddin Properties LLC"],
  dubai_maritime_auth:["DMA","Dubai Maritime City Authority"],
  emaar_development:["EMAARDEV"],
  al_futtaim_motors:["Al-Futtaim Automotive"],
  ikea_al_futtaim:["Al-Futtaim IKEA"],
  univ_of_dubai:["UD"],
  heriot_watt_dubai:["HW Dubai"],
  dubai_media_inc:["DMI"],
  economic_zones_world:["EZW"],
  al_tayer:["Al Tayer Insignia","Al Tayer Motors"],
  al_moosa_arenco:["Arenco Group","AA Al Moosa"],
  zulekha_healthcare:["Zulekha Hospital","Zulekha Group"],
  alfred:["InsuranceMarket.ae","CreditMarket.ae","HolidayMarket.ae","myAlfred"],
  emirates_catering:["EFC"],
  dubai_petroleum:["DPE"],
  key_mavens:["KeyMavens","Key Mavens Investments Group"],
  sharaf:["Sharaf HQ Investment"],
  al_ghandi:["Al Ghandi Auto","Al Ghandi Auto Group"],
  sobha_realty:["Sobha Group","Sobha Limited"],
  minor_hotels_mea:["Minor Hotels"],
  eta_ascon:["ETA Star","ETA-ASCON-STAR Group","ETA Engineering"],
  khansaheb:["Khansaheb Investments"],
  network_intl:["Network International Holdings plc","NI"],
  american_hospital:["AHD"],
  middlesex_dubai:["MDX Dubai"],
  murdoch_dubai:["MUD"],
  uow_dubai:["UOWD"],
  prime_healthcare:["Prime Health Holdings"],
  mbrsg:["Dubai School of Government"],
  kpc_trading:["KPC International trading arm"],
  insead:["European Institute of Business Administration"],
  albwardy_invest:["Albwardy Investments"],
  alserkal:["Al Serkal Group"],
  al_yousuf:["Al Yousuf LLC"],
  binhendi:["Bin Hendi Enterprises"],
  jumbo:["Jumbo Group"],
  bayut:["Bayut.com"],
  sarwa:["Sarwa Digital Wealth"],
  gulf_navigation:["GulfNav"],
  depa_united:["Depa"],
  habtoor_hospitality:["Metropolitan Hotels"],
  danube:["Danube Building Materials","Danube Home","Danube Properties"],
  arab_media:["AMG"],
  itp_media:["ITP"],
  canadian_univ_dubai:["CUD"],
  mbrsc:["EIAST"],
  emirates_leisure:["ELR"],
  scientechnic:["ESAG Scientechnic"],
  motivate_media:["Motivate Publishing"],
  denizbank:["Deniz Bank"],
  emaar_malls_mgmt:["Emaar Malls"],
  dh_community_mgmt:["DHCM"],
  al_ghurair_dev:["Al Ghurair Collection"],
  palma:["Palma Development","Palma Homes Real Estate Development LLC"],
  karma_developers:["Karma Group"],
  vincitore_realty:["Vincitore Real Estate Development LLC"],
  dubai_insurance:["DIN"],
  dubai_national_ins:["DNIR"],
  emirates_inv_bank:["EIBANK"],
  aman_insurance:["AMAN","Dubai Islamic Insurance","Aman"],
  emirates_reem_inv:["ERC","Emirates Refreshments"],
  dip:["DIP","Dubai Investments Park"],
  zand_bank:["Zand"],
  trudoc:["TruDoc 24x7"],
  p_o_maritime:["P&O Maritime"],
  taghleef_ind:["Ti Films"],
  emirates_snack_foods:["ESF"],
  dubai_prosecution:["DPP"],
  dubai_humanitarian:["IHC","International Humanitarian City","International Humanitarian City Authority"],
  awr_logistics:["AWR"],
  gulf_news:["Al Nisr Publishing"],
  mag_lifestyle:["MAG Property Development","MAG PD"],
  one_development:["One Real Estate Development"],
  al_ittihad_ids:["IDS"],
  kelix_bio:["KELIX bio"],
  dubai_civil_defence:["CDGC","DCD"],
  daman_inv:["Daman"],
  natl_univ_dubai:["NUD","Dubai National University"],
  hbmsu:["Hamdan Bin Mohammed e-University"],
  jumeira_univ:["Jumeira - The Professions University"],
  saudi_german_hosp:["SGH Dubai"],
  mbrf:["Mohammed bin Rashid Al Maktoum Foundation"],
  gulf_energy_maritime:["GEM"],
  ahmadyar_dev:["Ahmadyar Group"],
  aix_investment:["AIX","AIX Financial Consultations"],
  dia:["DIA Properties","DIA Development"],
  al_ghurair_univ:["AGU"],
  emirates_aviation_u:["EAU","Dubai Aviation College"],
  fakeeh_univ_hosp:["FUH"],
  emirates_hosp_grp:["EHG"],
  sp_jain_dubai:["SP Jain","S P Jain"],
  al_aan_tv:["Al Aan"],
};
