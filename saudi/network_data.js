/* ================================================================
   SAUDI ARABIA POWER NETWORK — DATASET (V1 backbone)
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
  {id:"royalcourt", n:"Royal Court (Al Saud)",       s:"gov", t:0, p:100, short:"Royal Court"},
  {id:"com",       n:"Council of Ministers",         s:"gov", t:0, p:92,  short:"Cabinet"},
  {id:"mof_sa",    n:"Ministry of Finance",          s:"gov", t:1, p:86,  short:"MoF"},
  {id:"mofa_sa",   n:"Ministry of Foreign Affairs",  s:"gov", t:1, p:86,  short:"MoFA"},
  {id:"mod_sa",    n:"Ministry of Defense",          s:"gov", t:1, p:88,  short:"MoD"},
  {id:"moenergy",  n:"Ministry of Energy",           s:"energy", t:1, p:90, short:"Min. Energy"},
  {id:"misa",      n:"Ministry of Investment",       s:"gov", t:1, p:82,  short:"MISA"},
  {id:"mcit_sa",   n:"Ministry of Communications & IT", s:"tech", t:1, p:78, short:"MCIT"},
  {id:"moc_sa",    n:"Ministry of Commerce",         s:"gov", t:1, p:74,  short:"Min. Commerce"},
  {id:"moind",     n:"Ministry of Industry & Mineral Resources", s:"gov", t:1, p:74, short:"Min. Industry"},
  {id:"mot_sa",    n:"Ministry of Tourism",          s:"gov", t:1, p:74, short:"Min. Tourism"},
  {id:"moi_sa",    n:"Ministry of Interior",         s:"gov", t:1, p:86, short:"MoI"},
  {id:"mep_sa",    n:"Ministry of Economy & Planning", s:"gov", t:1, p:80, short:"MEP"},
  {id:"moh_sa",    n:"Ministry of Health",           s:"health", t:1, p:76, short:"MoH"},
  {id:"mos_sa",    n:"Ministry of Sport",            s:"gov", t:1, p:72, short:"Min. Sport"},
  {id:"momedia_sa", n:"Ministry of Media",           s:"comm", t:1, p:72, short:"Min. Media"},
  {id:"momah_sa",  n:"Ministry of Municipalities & Housing", s:"realestate", t:1, p:76, short:"MoMAH"},
  {id:"moe_sa",    n:"Ministry of Education",        s:"education", t:1, p:74, short:"MoE"},
  {id:"gaca_sa",   n:"General Authority of Civil Aviation", s:"gov", t:1, p:70, short:"GACA"},
  {id:"sama",      n:"Saudi Central Bank (SAMA)",    s:"finance", t:1, p:84, short:"SAMA"},
  {id:"sdaia",     n:"SDAIA (Data & AI Authority)",  s:"tech", t:1, p:74,  short:"SDAIA"},
  {id:"gea",       n:"General Entertainment Authority", s:"gov", t:1, p:74, short:"GEA"},
  {id:"pif",       n:"Public Investment Fund",       s:"sovereign", t:1, p:97, short:"PIF"},
  {id:"aramco",    n:"Saudi Aramco",                 s:"energy", t:1, p:96, short:"Aramco"},
  {id:"sabic",     n:"SABIC",                        s:"materials", t:1, p:80, short:"SABIC"},
  {id:"maaden",    n:"Ma'aden",                      s:"materials", t:2, p:76, short:"Ma'aden"},
  {id:"stc",       n:"stc Group",                    s:"comm", t:1, p:78, short:"stc"},
  {id:"sec",       n:"Saudi Electricity Company",    s:"utilities", t:2, p:70, short:"SEC"},
  {id:"acwa",      n:"ACWA Power",                   s:"utilities", t:1, p:78, short:"ACWA Power"},
  {id:"snb",       n:"Saudi National Bank",          s:"finance", t:1, p:78, short:"SNB"},
  {id:"alrajhi",   n:"Al Rajhi Bank",                s:"finance", t:1, p:78, short:"Al Rajhi"},
  {id:"sab",       n:"Saudi Awwal Bank",             s:"finance", t:2, p:66, short:"SAB"},
  {id:"tadawul",   n:"Saudi Exchange (Tadawul)",     s:"finance", t:2, p:70, short:"Tadawul"},
  {id:"neom",      n:"NEOM",                         s:"realestate", t:1, p:80, short:"NEOM"},
  {id:"redsea",    n:"Red Sea Global",               s:"realestate", t:2, p:70, short:"Red Sea Global"},
  {id:"qiddiya",   n:"Qiddiya",                      s:"consumer_disc", t:2, p:66, short:"Qiddiya"},
  {id:"diriyah",   n:"Diriyah Company",              s:"consumer_disc", t:2, p:70, short:"Diriyah"},
  {id:"roshn",     n:"ROSHN",                        s:"realestate", t:2, p:68, short:"ROSHN"},
  {id:"humain",    n:"HUMAIN (PIF AI company)",      s:"tech", t:2, p:72, short:"HUMAIN"},
  {id:"alat",      n:"Alat",                         s:"tech", t:2, p:70, short:"Alat"},
  {id:"saudia",    n:"Saudia",                       s:"industry", t:2, p:70, short:"Saudia"},
  {id:"riyadhair", n:"Riyadh Air",                   s:"industry", t:2, p:72, short:"Riyadh Air"},
  {id:"sami",      n:"SAMI (Saudi Arabian Military Industries)", s:"industry", t:2, p:70, short:"SAMI"},
  {id:"srmg",      n:"SRMG",                         s:"comm", t:2, p:64, short:"SRMG"},
  {id:"mbcgroup",  n:"MBC Group",                    s:"comm", t:2, p:68, short:"MBC"},
  {id:"almarai",   n:"Almarai",                      s:"consumer_stap", t:2, p:66, short:"Almarai"},
  {id:"habib",     n:"Dr. Sulaiman Al Habib Medical Group", s:"health", t:2, p:70, short:"Al Habib Medical"},
  {id:"kingdomholding", n:"Kingdom Holding",         s:"conglomerate", t:3, p:72, short:"Kingdom Holding"},
  {id:"olayan",    n:"Olayan Group",                 s:"conglomerate", t:3, p:70, short:"Olayan"},
  {id:"alfaisaliah", n:"Al Faisaliah Group",         s:"conglomerate", t:3, p:60, short:"Al Faisaliah"},
  {id:"ajlan",     n:"Ajlan & Bros",                 s:"conglomerate", t:3, p:62, short:"Ajlan & Bros"},
  {id:"lst_2030", n:"Saudi Arabia Refineries Co.", s:"energy", t:2, p:66, short:"SARCO"},
  {id:"lst_2380", n:"Rabigh Refining and Petrochemical Co. (Petro Rabigh)", s:"energy", t:2, p:68, short:"Petro Rabigh"},
  {id:"lst_4030", n:"The National Shipping Company of Saudi Arabia (Bahri)", s:"energy", t:2, p:64, short:"Bahri"},
  {id:"lst_2381", n:"Arabian Drilling Co.", s:"energy", t:2, p:60, short:"Arabian Drilling"},
  {id:"lst_2382", n:"ADES Holding Co.", s:"energy", t:2, p:64, short:"ADES"},
  {id:"lst_1201", n:"Takween Advanced Industries Co.", s:"materials", t:2, p:55, short:"Takween"},
  {id:"lst_1202", n:"Middle East Paper Co. (Mepco)", s:"materials", t:2, p:56, short:"1202"},
  {id:"lst_1210", n:"Basic Chemical Industries Co. (BCI)", s:"materials", t:2, p:57, short:"BCI"},
  {id:"lst_1301", n:"Aslak Co.", s:"materials", t:2, p:50, short:"Aslak Co."},
  {id:"lst_1304", n:"Al Yamamah Steel Industries Co.", s:"materials", t:2, p:58, short:"Al Yamamah Steel"},
  {id:"lst_1320", n:"Saudi Steel Pipe Co.", s:"materials", t:2, p:56, short:"Saudi Steel Pipe Co."},
  {id:"lst_2001", n:"Chemanol (National Methanol Co.)", s:"materials", t:2, p:50, short:"2001"},
  {id:"lst_2090", n:"National Gas and Industrialization Company (GASCO)", s:"materials", t:2, p:62, short:"GASCO"},
  {id:"lst_2150", n:"Zoujaj Industrial Co.", s:"materials", t:2, p:50, short:"2150"},
  {id:"lst_2170", n:"Alujain Corporation", s:"materials", t:2, p:56, short:"Alujain Corp."},
  {id:"lst_2180", n:"Filling and Packing Materials Manufacturing Co. (FIPCO)", s:"materials", t:2, p:50, short:"2180"},
  {id:"lst_2200", n:"Arabian Pipes Co.", s:"materials", t:2, p:50, short:"Arabian Pipes Co."},
  {id:"lst_2210", n:"Nama Chemicals Co.", s:"materials", t:2, p:50, short:"Nama Chemicals Co."},
  {id:"lst_2220", n:"National Metal Manufacturing and Casting Co. (Maadaniyah)", s:"materials", t:2, p:50, short:"2220"},
  {id:"lst_2240", n:"Zamil Industrial Investment Co.", s:"materials", t:2, p:59, short:"Zamil Industrial"},
  {id:"lst_2250", n:"Saudi Industrial Investment Group (SIIG)", s:"materials", t:2, p:60, short:"SIIG"},
  {id:"lst_2290", n:"Yanbu National Petrochemical Co. (Yansab)", s:"materials", t:2, p:66, short:"Yansab"},
  {id:"lst_2300", n:"Saudi Paper Manufacturing Co.", s:"materials", t:2, p:50, short:"2300"},
  {id:"lst_2310", n:"Sahara International Petrochemical Co. (Sipchem)", s:"materials", t:2, p:62, short:"Sipchem"},
  {id:"lst_2330", n:"Advanced Petrochemical Co.", s:"materials", t:2, p:64, short:"Advanced Petrochem"},
  {id:"lst_2350", n:"Saudi Kayan Petrochemical Co.", s:"materials", t:2, p:60, short:"Saudi Kayan"},
  {id:"lst_2360", n:"Saudi Vitrified Clay Pipes Co.", s:"materials", t:2, p:50, short:"2360"},
  {id:"lst_3002", n:"Najran Cement Co.", s:"materials", t:2, p:50, short:"Najran Cement Co."},
  {id:"lst_3003", n:"City Cement Co.", s:"materials", t:2, p:50, short:"City Cement Co."},
  {id:"lst_3004", n:"Northern Region Cement Co.", s:"materials", t:2, p:55, short:"Northern Cement"},
  {id:"lst_3005", n:"Umm Al-Qura Cement Company", s:"materials", t:2, p:50, short:"3005"},
  {id:"lst_3007", n:"Zahrat Al Waha for Trading Co.", s:"materials", t:2, p:50, short:"3007"},
  {id:"lst_3008", n:"Al Kathiri Holding Co.", s:"materials", t:2, p:50, short:"3008"},
  {id:"lst_3010", n:"Arabian Cement Co.", s:"materials", t:2, p:50, short:"Arabian Cement Co."},
  {id:"lst_3020", n:"Yamama Cement Co.", s:"materials", t:2, p:50, short:"Yamama Cement Co."},
  {id:"lst_3030", n:"Saudi Cement Co.", s:"materials", t:2, p:50, short:"Saudi Cement Co."},
  {id:"lst_3040", n:"Qassim Cement Co.", s:"materials", t:2, p:59, short:"Qassim Cement"},
  {id:"lst_3050", n:"Southern Province Cement Co.", s:"materials", t:2, p:50, short:"3050"},
  {id:"lst_3060", n:"Yanbu Cement Co.", s:"materials", t:2, p:50, short:"Yanbu Cement Co."},
  {id:"lst_3080", n:"Eastern Province Cement Co.", s:"materials", t:2, p:50, short:"3080"},
  {id:"lst_3090", n:"Tabuk Cement Co.", s:"materials", t:2, p:50, short:"Tabuk Cement Co."},
  {id:"lst_3091", n:"Jouf Cement Co.", s:"materials", t:2, p:50, short:"Jouf Cement Co."},
  {id:"lst_3092", n:"Riyadh Cement Co.", s:"materials", t:2, p:50, short:"Riyadh Cement Co."},
  {id:"lst_2060", n:"National Industrialization Co. (Tasnee)", s:"materials", t:2, p:62, short:"Tasnee"},
  {id:"lst_1321", n:"East Pipes Integrated Co.", s:"materials", t:2, p:50, short:"1321"},
  {id:"lst_1322", n:"Amak International Holding Co.", s:"materials", t:2, p:50, short:"1322"},
  {id:"lst_1323", n:"United Carton Industries Co.", s:"materials", t:2, p:50, short:"1323"},
  {id:"lst_1324", n:"Saleh Abdulaziz Al Rashed and Sons Co.", s:"materials", t:2, p:50, short:"1324"},
  {id:"lst_1212", n:"Astra Industrial Group", s:"industry", t:2, p:60, short:"1212"},
  {id:"lst_1302", n:"Bawan Co.", s:"industry", t:2, p:56, short:"Bawan Co."},
  {id:"lst_1303", n:"Electrical Industries Co.", s:"industry", t:2, p:50, short:"1303"},
  {id:"lst_1214", n:"Shaker Group", s:"industry", t:2, p:50, short:"Shaker Group"},
  {id:"lst_2040", n:"Saudi Ceramics Co.", s:"industry", t:2, p:57, short:"Saudi Ceramics Co."},
  {id:"lst_2110", n:"Saudi Cable Co.", s:"industry", t:2, p:50, short:"Saudi Cable Co."},
  {id:"lst_2160", n:"Amiantit (Saudi Arabian Amiantit Co.)", s:"industry", t:2, p:50, short:"2160"},
  {id:"lst_2320", n:"Al Babtain Power and Telecommunication Co.", s:"industry", t:2, p:50, short:"2320"},
  {id:"lst_2370", n:"Middle East Specialized Cables Co. (MESC)", s:"industry", t:2, p:50, short:"2370"},
  {id:"lst_4110", n:"Batic Investments and Logistics Co.", s:"industry", t:2, p:50, short:"4110"},
  {id:"lst_4140", n:"Saudi Industrial Export Co. (SIECO)", s:"industry", t:2, p:50, short:"4140"},
  {id:"lst_4141", n:"Al Omran Industrial Trading Co.", s:"industry", t:2, p:50, short:"4141"},
  {id:"lst_4142", n:"Riyadh Cables Group Co.", s:"industry", t:2, p:64, short:"Riyadh Cables"},
  {id:"lst_4144", n:"Raoom Trading Co.", s:"industry", t:2, p:50, short:"Raoom Trading Co."},
  {id:"lst_4145", n:"Obeikan Glass Co. (OGC)", s:"industry", t:2, p:50, short:"4145"},
  {id:"lst_4146", n:"Gulf Applied Solutions Co. (Gas Arabian Services)", s:"industry", t:2, p:50, short:"4146"},
  {id:"lst_4147", n:"Canar Telecommunication Co.", s:"industry", t:2, p:50, short:"4147"},
  {id:"lst_4148", n:"Alwasail Industrial Co.", s:"industry", t:2, p:50, short:"4148"},
  {id:"lst_1831", n:"Maharah Human Resources Co.", s:"industry", t:2, p:56, short:"Maharah"},
  {id:"lst_1832", n:"Saudi Distribution and Logistics Co. (SADR)", s:"industry", t:2, p:50, short:"1832"},
  {id:"lst_1833", n:"Al Mawarid Manpower Co.", s:"industry", t:2, p:50, short:"1833"},
  {id:"lst_1834", n:"Saudi Manpower Solutions Co. (SMASCO)", s:"industry", t:2, p:55, short:"SMASCO"},
  {id:"lst_1835", n:"Tamkeen Human Resources Co.", s:"industry", t:2, p:50, short:"1835"},
  {id:"lst_4270", n:"Saudi Printing and Packaging Co. (SPPC)", s:"industry", t:2, p:50, short:"4270"},
  {id:"lst_6004", n:"Catrion Catering Holding Co.", s:"industry", t:2, p:50, short:"6004"},
  {id:"lst_2190", n:"Saudi Industrial Services Co. (SISCO Holding)", s:"industry", t:2, p:50, short:"2190"},
  {id:"lst_4031", n:"Saudi Ground Services Co.", s:"industry", t:2, p:50, short:"4031"},
  {id:"lst_4040", n:"Saudi Public Transport Co. (SAPTCO)", s:"industry", t:2, p:66, short:"SAPTCO"},
  {id:"lst_4260", n:"Budget Saudi Rent a Car Co.", s:"industry", t:2, p:50, short:"4260"},
  {id:"lst_4261", n:"Theeb Rent a Car Co.", s:"industry", t:2, p:50, short:"Theeb Rent a Car Co."},
  {id:"lst_4262", n:"Lumi Rental Co.", s:"industry", t:2, p:50, short:"Lumi Rental Co."},
  {id:"lst_4263", n:"SAL Saudi Logistics Services Co.", s:"industry", t:2, p:50, short:"4263"},
  {id:"lst_4264", n:"flynas Company", s:"industry", t:2, p:65, short:"flynas"},
  {id:"lst_4265", n:"Cherry Trading Co.", s:"industry", t:2, p:50, short:"Cherry Trading Co."},
  {id:"lst_1213", n:"Naseej International Trading Co.", s:"consumer_disc", t:2, p:50, short:"1213"},
  {id:"lst_2130", n:"Saudi Industrial Development Co. (SIDC)", s:"consumer_disc", t:2, p:50, short:"2130"},
  {id:"lst_2340", n:"Artex Industrial Investment Co.", s:"consumer_disc", t:2, p:50, short:"2340"},
  {id:"lst_4011", n:"Lazurde Co. for Jewelry", s:"consumer_disc", t:2, p:50, short:"4011"},
  {id:"lst_4012", n:"Al Aseel Co.", s:"consumer_disc", t:2, p:50, short:"Al Aseel Co."},
  {id:"lst_4180", n:"Fitaihi Holding Group", s:"consumer_disc", t:2, p:54, short:"Fitaihi"},
  {id:"lst_1810", n:"Seera Group Holding", s:"consumer_disc", t:2, p:60, short:"Seera Group"},
  {id:"lst_1820", n:"Baan Holding Group Co.", s:"consumer_disc", t:2, p:50, short:"1820"},
  {id:"lst_1830", n:"Leejam Sports Co.", s:"consumer_disc", t:2, p:58, short:"Leejam Sports"},
  {id:"lst_4170", n:"Tourism Enterprise Co. (Shams)", s:"consumer_disc", t:2, p:50, short:"Shams"},
  {id:"lst_4290", n:"Alkhaleej Training and Education Co.", s:"consumer_disc", t:2, p:50, short:"4290"},
  {id:"lst_4291", n:"National Company for Learning and Education (NCLE)", s:"consumer_disc", t:2, p:50, short:"4291"},
  {id:"lst_4292", n:"Ataa Educational Co.", s:"consumer_disc", t:2, p:50, short:"Ataa Educational Co."},
  {id:"lst_6002", n:"Herfy Food Services Co.", s:"consumer_disc", t:2, p:58, short:"Herfy"},
  {id:"lst_6012", n:"Raydan Food Co.", s:"consumer_disc", t:2, p:50, short:"Raydan Food Co."},
  {id:"lst_6013", n:"Development Works Food Co.", s:"consumer_disc", t:2, p:50, short:"6013"},
  {id:"lst_6014", n:"Alamar Foods Co.", s:"consumer_disc", t:2, p:50, short:"Alamar Foods Co."},
  {id:"lst_6015", n:"Americana Restaurants International PLC", s:"consumer_disc", t:2, p:65, short:"Americana"},
  {id:"adeptio", n:"Adeptio AD Investments Ltd", s:"conglomerate", t:3, p:54, short:"Adeptio"},
  {id:"lst_6016", n:"Burgerizzr Co.", s:"consumer_disc", t:2, p:50, short:"Burgerizzr Co."},
  {id:"lst_6017", n:"Jahez International Company for Information Systems Technology", s:"consumer_disc", t:2, p:58, short:"Jahez"},
  {id:"lst_6018", n:"Sport Clubs Co.", s:"consumer_disc", t:2, p:50, short:"Sport Clubs Co."},
  {id:"lst_6019", n:"Almasar Alshamil Education Co.", s:"consumer_disc", t:2, p:50, short:"6019"},
  {id:"lst_6022", n:"Armah Sports Co.", s:"consumer_disc", t:2, p:50, short:"Armah Sports Co."},
  {id:"lst_4070", n:"Arriyadh Development Co. (TAPRCO)", s:"comm", t:2, p:50, short:"4070"},
  {id:"lst_4071", n:"Arabian Contracting Services Co.", s:"consumer_disc", t:3, p:50, short:"Arabian Contracting"},
  {id:"lst_4003", n:"United Electronics Co. (eXtra)", s:"consumer_disc", t:2, p:57, short:"eXtra"},
  {id:"lst_4008", n:"Saudi Co. for Hardware (SACO)", s:"consumer_disc", t:2, p:50, short:"4008"},
  {id:"lst_4050", n:"Saudi Automotive Services Co. (SASCO)", s:"consumer_disc", t:2, p:50, short:"4050"},
  {id:"lst_4051", n:"Baazeem Trading Co.", s:"consumer_disc", t:2, p:50, short:"Baazeem Trading Co."},
  {id:"lst_4190", n:"Jarir Marketing Co.", s:"consumer_disc", t:2, p:60, short:"Jarir"},
  {id:"lst_4191", n:"Abo Moati Bookstores Co.", s:"consumer_disc", t:2, p:50, short:"4191"},
  {id:"lst_4192", n:"Alsaif Gallery Co.", s:"consumer_disc", t:2, p:50, short:"Alsaif Gallery Co."},
  {id:"lst_4193", n:"Nice One Beauty Digital Marketing Co.", s:"consumer_disc", t:2, p:62, short:"Nice One"},
  {id:"lst_4194", n:"Build Station Trading Co.", s:"consumer_disc", t:2, p:50, short:"4194"},
  {id:"lst_4200", n:"Aldrees Petroleum and Transport Services Co.", s:"consumer_disc", t:2, p:58, short:"Aldrees"},
  {id:"lst_4240", n:"Cenomi Retail (Fawaz Abdulaziz Alhokair Co.)", s:"consumer_disc", t:2, p:63, short:"Cenomi Retail",
    note:"Dubai's Al-Futtaim Group acquired 49.95% directly from the founding Alhokair family for SAR 2.5bn (signed Jul 2025, approved Aug/Sep 2025) -- no Al-Futtaim node in this region file to carry a same-file OWNERSHIP edge; see dubai map (id alfuttaim) for the counterpart."},
  {id:"lst_4001", n:"Abdullah Al Othaim Markets Co.", s:"consumer_stap", t:2, p:60, short:"Al Othaim Markets"},
  {id:"lst_4006", n:"Farm Superstores Co.", s:"consumer_stap", t:2, p:50, short:"Farm Superstores Co."},
  {id:"lst_4061", n:"Anaam International Holding Group", s:"consumer_stap", t:2, p:50, short:"4061"},
  {id:"lst_4160", n:"Thimar Development Holding Co.", s:"consumer_stap", t:2, p:50, short:"4160"},
  {id:"lst_4161", n:"BinDawood Holding Company", s:"consumer_stap", t:2, p:60, short:"BinDawood"},
  {id:"lst_4162", n:"Almunajem Foods Co.", s:"consumer_stap", t:2, p:50, short:"Almunajem Foods Co."},
  {id:"lst_4163", n:"Aldawaa Medical Services Co.", s:"consumer_stap", t:2, p:50, short:"4163"},
  {id:"lst_4164", n:"Nahdi Medical Co.", s:"consumer_stap", t:2, p:58, short:"Nahdi Medical"},
  {id:"lst_2050", n:"Savola Group", s:"consumer_stap", t:2, p:66, short:"Savola Group"},
  {id:"lst_2100", n:"Wafrah for Industry and Development Co.", s:"consumer_stap", t:2, p:50, short:"2100"},
  {id:"lst_2281", n:"Tanmiah Food Co.", s:"consumer_stap", t:2, p:50, short:"Tanmiah Food Co."},
  {id:"lst_2282", n:"Naqi Water Co.", s:"consumer_stap", t:2, p:50, short:"Naqi Water Co."},
  {id:"lst_2283", n:"First Milling Co.", s:"consumer_stap", t:2, p:50, short:"First Milling Co."},
  {id:"lst_2284", n:"Modern Mills Co.", s:"consumer_stap", t:2, p:50, short:"Modern Mills Co."},
  {id:"lst_2285", n:"Arabian Mills for Food Products Co.", s:"consumer_stap", t:2, p:50, short:"2285"},
  {id:"lst_2286", n:"Fourth Milling Co.", s:"consumer_stap", t:2, p:50, short:"Fourth Milling Co."},
  {id:"lst_2287", n:"Entaj Co.", s:"consumer_stap", t:2, p:50, short:"Entaj Co."},
  {id:"lst_2288", n:"Nofoth Food Products Co.", s:"consumer_stap", t:2, p:50, short:"2288"},
  {id:"lst_4080", n:"Sinad Holding Co.", s:"consumer_stap", t:2, p:50, short:"Sinad Holding Co."},
  {id:"lst_6001", n:"Halwani Bros Co. (HB)", s:"consumer_stap", t:2, p:50, short:"6001"},
  {id:"lst_6010", n:"National Agriculture Development Co. (Nadec)", s:"consumer_stap", t:2, p:50, short:"6010"},
  {id:"lst_6020", n:"Gulf Agriculture and Food Company Co. (GACO)", s:"consumer_stap", t:2, p:50, short:"6020"},
  {id:"lst_6040", n:"Tabuk Agricultural Development Co. (TADCO)", s:"consumer_stap", t:2, p:50, short:"6040"},
  {id:"lst_6050", n:"Saudi Fisheries Co. (SFICO)", s:"consumer_stap", t:2, p:50, short:"6050"},
  {id:"lst_6060", n:"Sharqiyah Development Co.", s:"consumer_stap", t:2, p:50, short:"6060"},
  {id:"lst_6070", n:"Al Jouf Agricultural Development Co. (ALJOUF)", s:"consumer_stap", t:2, p:50, short:"6070"},
  {id:"lst_6090", n:"Jazan Development Co. (JAZADCO)", s:"consumer_stap", t:2, p:50, short:"6090"},
  {id:"lst_2140", n:"Ayyan Investment Co.", s:"health", t:2, p:50, short:"Ayyan Investment Co."},
  {id:"lst_2230", n:"Saudi Chemical Co.", s:"health", t:2, p:50, short:"Saudi Chemical Co."},
  {id:"lst_4002", n:"Mouwasat Medical Services Co.", s:"health", t:2, p:60, short:"Mouwasat"},
  {id:"lst_4004", n:"Dallah Healthcare Holding Co.", s:"health", t:2, p:58, short:"4004"},
  {id:"lst_4005", n:"Care National Medical and Rehabilitation Center Co.", s:"health", t:2, p:50, short:"4005"},
  {id:"lst_4007", n:"Al Hammadi Holding Co.", s:"health", t:2, p:50, short:"4007"},
  {id:"lst_4009", n:"Saudi German Health", s:"health", t:2, p:58, short:"Saudi German Health"},
  {id:"lst_4014", n:"Middle East Healthcare Co. (Equipment House)", s:"health", t:2, p:50, short:"4014"},
  {id:"lst_4017", n:"Fakeeh Care Group", s:"health", t:2, p:58, short:"Fakeeh Care"},
  {id:"lst_4018", n:"Almoosa Health Co.", s:"health", t:2, p:50, short:"Almoosa Health Co."},
  {id:"lst_4019", n:"SMC Healthcare Co.", s:"health", t:2, p:50, short:"SMC Healthcare Co."},
  {id:"lst_4021", n:"Canadian Medical Center Co. (CMCER)", s:"health", t:2, p:50, short:"4021"},
  {id:"lst_2070", n:"Saudi Pharmaceutical Industries and Medical Appliances Corp. (SPIMACO)", s:"health", t:2, p:60, short:"SPIMACO"},
  {id:"lst_4015", n:"Jamjoom Pharmaceuticals Factory Co.", s:"health", t:2, p:58, short:"Jamjoom Pharma"},
  {id:"lst_4016", n:"Avalon Pharma (Middle East Pharmaceutical Industries Co.)", s:"health", t:2, p:50, short:"4016"},
  {id:"lst_1010", n:"Riyad Bank", s:"finance", t:2, p:70, short:"Riyad Bank"},
  {id:"lst_1020", n:"Bank Aljazira", s:"finance", t:2, p:50, short:"Bank Aljazira"},
  {id:"lst_1030", n:"Saudi Investment Bank (SAIB)", s:"finance", t:2, p:60, short:"SAIB"},
  {id:"lst_1050", n:"Banque Saudi Fransi", s:"finance", t:2, p:64, short:"Banque Saudi Fransi"},
  {id:"lst_1080", n:"Arab National Bank", s:"finance", t:2, p:60, short:"Arab National Bank"},
  {id:"lst_1140", n:"Bank Albilad", s:"finance", t:2, p:58, short:"Bank Albilad"},
  {id:"lst_1150", n:"Alinma Bank", s:"finance", t:2, p:69, short:"Alinma Bank"},
  {id:"lst_1182", n:"Amlak International Finance Co.", s:"finance", t:2, p:50, short:"1182"},
  {id:"lst_1183", n:"SHL Finance Co.", s:"finance", t:2, p:50, short:"SHL Finance Co."},
  {id:"lst_2120", n:"Saudi Investment Recycling Co. (SAIC)", s:"finance", t:2, p:50, short:"2120"},
  {id:"lst_4081", n:"Nayifat Finance Co.", s:"finance", t:2, p:50, short:"Nayifat Finance Co."},
  {id:"lst_4082", n:"Marn (MRNA) Financial Co.", s:"finance", t:2, p:50, short:"4082"},
  {id:"lst_4083", n:"Tasheel Finance Co.", s:"finance", t:2, p:50, short:"Tasheel Finance Co."},
  {id:"lst_4084", n:"Derayah Financial Co.", s:"finance", t:2, p:50, short:"4084"},
  {id:"lst_4130", n:"Saudi Darb Investment Co.", s:"finance", t:2, p:50, short:"4130"},
  {id:"lst_8010", n:"Company for Cooperative Insurance (Tawuniya)", s:"finance", t:2, p:60, short:"Tawuniya"},
  {id:"lst_8012", n:"Aljazira Takaful Taawuni Co.", s:"finance", t:2, p:50, short:"8012"},
  {id:"lst_8030", n:"Mediterranean and Gulf Insurance and Reinsurance Co. (MEDGULF)", s:"finance", t:2, p:50, short:"8030"},
  {id:"lst_8040", n:"Al Sagr Cooperative Insurance Co. (Mutakamela)", s:"finance", t:2, p:50, short:"8040"},
  {id:"lst_8050", n:"Salama Cooperative Insurance Co.", s:"finance", t:2, p:50, short:"8050"},
  {id:"lst_8060", n:"Walaa Cooperative Insurance Co.", s:"finance", t:2, p:50, short:"8060"},
  {id:"lst_8070", n:"Arabian Shield Cooperative Insurance Co.", s:"finance", t:2, p:50, short:"8070"},
  {id:"lst_8100", n:"Saudi Arabian Cooperative Insurance Co. (SAICO)", s:"finance", t:2, p:50, short:"8100"},
  {id:"lst_8120", n:"Gulf Union Alahlia Cooperative Insurance Co.", s:"finance", t:2, p:50, short:"8120"},
  {id:"lst_8150", n:"Allied Cooperative Insurance Group (ACIG)", s:"finance", t:2, p:50, short:"8150"},
  {id:"lst_8160", n:"Al Alamiya for Cooperative Insurance Co. (AICC)", s:"finance", t:2, p:50, short:"8160"},
  {id:"lst_8170", n:"Al Etihad Cooperative Insurance Co.", s:"finance", t:2, p:50, short:"8170"},
  {id:"lst_8190", n:"United Cooperative Assurance Co. (UCA)", s:"finance", t:2, p:50, short:"8190"},
  {id:"lst_8200", n:"Saudi Reinsurance Co. (Saudi Re)", s:"finance", t:2, p:50, short:"8200"},
  {id:"lst_8210", n:"Bupa Arabia for Cooperative Insurance Co.", s:"finance", t:2, p:62, short:"Bupa Arabia"},
  {id:"lst_8240", n:"Chubb Arabia Cooperative Insurance Co.", s:"finance", t:2, p:50, short:"8240"},
  {id:"lst_8260", n:"Gulf General Cooperative Insurance Co.", s:"finance", t:2, p:50, short:"8260"},
  {id:"lst_8280", n:"LIVA Insurance (Saudi Enaya/AXA Cooperative)", s:"finance", t:2, p:50, short:"8280"},
  {id:"lst_8300", n:"Wataniya Insurance Co.", s:"finance", t:2, p:50, short:"8300"},
  {id:"lst_8310", n:"Amana Cooperative Insurance Co.", s:"finance", t:2, p:50, short:"8310"},
  {id:"lst_8311", n:"Enaya Cooperative Insurance Co.", s:"finance", t:2, p:50, short:"8311"},
  {id:"lst_8313", n:"Rasan Information Technology Co.", s:"finance", t:2, p:74, short:"Rasan"},
  {id:"lst_7030", n:"Zain Saudi Arabia", s:"comm", t:2, p:66, short:"Zain Saudi Arabia"},
  {id:"lst_7040", n:"GO Telecom (Etihad Atheeb Telecommunication Co.)", s:"comm", t:2, p:56, short:"GO Telecom"},
  {id:"lst_2081", n:"Alkhorayef Water and Power Technologies Co.", s:"utilities", t:2, p:50, short:"2081"},
  {id:"lst_2083", n:"Marafiq (Power and Water Utility Company for Jubail and Yanbu)", s:"utilities", t:2, p:65, short:"Marafiq"},
  {id:"lst_2084", n:"Miahona Company Limited", s:"utilities", t:2, p:58, short:"Miahona"},
  {id:"lst_4020", n:"Saudi Real Estate Co. (Alakaria)", s:"realestate", t:2, p:63, short:"Al Akaria"},
  {id:"lst_4090", n:"Taiba Investments Co.", s:"realestate", t:2, p:50, short:"4090"},
  {id:"lst_4100", n:"Makkah Construction and Development Co. (MCDC)", s:"realestate", t:2, p:50, short:"4100"},
  {id:"lst_4150", n:"Arriyadh Development Co. (ARDCO)", s:"realestate", t:2, p:60, short:"ARDCO"},
  {id:"lst_4230", n:"Red Sea International Co.", s:"realestate", t:2, p:50, short:"4230"},
  {id:"lst_4250", n:"Jabal Omar Development Co.", s:"realestate", t:2, p:58, short:"Jabal Omar"},
  {id:"lst_4300", n:"Dar Al Arkan Real Estate Development Co.", s:"realestate", t:2, p:60, short:"Dar Al Arkan"},
  {id:"lst_4310", n:"Knowledge Economic City (KEC)", s:"realestate", t:2, p:50, short:"4310"},
  {id:"lst_4320", n:"Al Andalus Property Co.", s:"realestate", t:2, p:50, short:"4320"},
  {id:"lst_4321", n:"Cenomi Centers (Arabian Centres Company)", s:"realestate", t:2, p:64, short:"Cenomi Centers"},
  {id:"lst_4322", n:"Retal Urban Development Co.", s:"realestate", t:2, p:58, short:"4322"},
  {id:"lst_4323", n:"Sumou Real Estate Co.", s:"realestate", t:2, p:50, short:"4323"},
  {id:"lst_4324", n:"Banan Real Estate Co.", s:"realestate", t:2, p:50, short:"4324"},
  {id:"lst_4325", n:"Masar Al Jazira Real Estate Development Co.", s:"realestate", t:2, p:50, short:"4325"},
  {id:"lst_4326", n:"Almajdiah Real Estate Co.", s:"realestate", t:2, p:50, short:"4326"},
  {id:"lst_4327", n:"Al Ramz Real Estate Co.", s:"realestate", t:2, p:50, short:"4327"},
  {id:"lst_4328", n:"Ladun Investment Co.", s:"realestate", t:2, p:50, short:"Ladun Investment Co."},
  {id:"lst_4330", n:"Riyad REIT Fund", s:"realestate", t:2, p:50, short:"Riyad REIT Fund"},
  {id:"lst_4331", n:"Aljazira REIT Fund", s:"realestate", t:2, p:50, short:"Aljazira REIT Fund"},
  {id:"lst_4332", n:"Jadwa REIT Al Haramain Fund", s:"realestate", t:2, p:50, short:"4332"},
  {id:"lst_4333", n:"Taleem REIT Fund", s:"realestate", t:2, p:50, short:"Taleem REIT Fund"},
  {id:"lst_4334", n:"Al Maather REIT Fund", s:"realestate", t:2, p:50, short:"Al Maather REIT Fund"},
  {id:"lst_4335", n:"Musharaka REIT Fund", s:"realestate", t:2, p:50, short:"Musharaka REIT Fund"},
  {id:"lst_4336", n:"Mulkia Gulf REIT Fund", s:"realestate", t:2, p:50, short:"4336"},
  {id:"lst_4337", n:"Al Aziziah REIT Fund", s:"realestate", t:2, p:50, short:"Al Aziziah REIT Fund"},
  {id:"lst_4338", n:"SNB Capital Diversified REIT Fund (Alahli REIT 1)", s:"realestate", t:2, p:50, short:"4338"},
  {id:"lst_4339", n:"Derayah REIT Fund", s:"realestate", t:2, p:50, short:"Derayah REIT Fund"},
  {id:"lst_4342", n:"Jadwa REIT Saudi Fund", s:"realestate", t:2, p:50, short:"4342"},
  {id:"lst_4344", n:"Sedco Capital REIT Fund", s:"realestate", t:2, p:50, short:"4344"},
  {id:"lst_4345", n:"Alinma Retail REIT Fund", s:"realestate", t:2, p:50, short:"4345"},
  {id:"lst_4346", n:"MEFIC REIT Fund", s:"realestate", t:2, p:50, short:"MEFIC REIT Fund"},
  {id:"lst_4347", n:"Bonyan REIT Fund", s:"realestate", t:2, p:50, short:"Bonyan REIT Fund"},
  {id:"lst_4348", n:"Alkhabeer REIT Fund", s:"realestate", t:2, p:50, short:"Alkhabeer REIT Fund"},
  {id:"lst_4349", n:"Alinma Hospitality REIT Fund", s:"realestate", t:2, p:50, short:"4349"},
  {id:"lst_4350", n:"Alistithmar REIT Fund (AREIC Diversified REIT)", s:"realestate", t:2, p:50, short:"4350"},
  {id:"lst_7200", n:"Middle East Internet Services Co. (MIS)", s:"tech", t:2, p:50, short:"7200"},
  {id:"lst_7201", n:"Arab Sea Information Systems Co.", s:"tech", t:2, p:50, short:"7201"},
  {id:"lst_7202", n:"Al Moammar Information Systems Co. (Solutions)", s:"tech", t:2, p:50, short:"7202"},
  {id:"lst_7203", n:"Elm Co.", s:"tech", t:2, p:66, short:"Elm Co."},
  {id:"lst_7204", n:"2P Perfect Presentation for Commercial Services Co.", s:"tech", t:2, p:50, short:"7204"},
  {id:"lst_7205", n:"Al-Dawaa Business Solutions Co. (DBS)", s:"tech", t:2, p:50, short:"7205"},
  {id:"lst_7211", n:"Saudi Azm for Communication and Information Technology Co.", s:"tech", t:2, p:50, short:"7211"},
  {id:"lst_4165", n:"Almajed for Oud Co.", s:"consumer_stap", t:2, p:50, short:"Almajed for Oud Co."},
  {id:"new_murabba", n:"New Murabba", s:"realestate", t:1, p:72, short:"New Murabba"},
  {id:"soudah_dev", n:"Soudah Development", s:"consumer_disc", t:2, p:64, short:"Soudah Dev"},
  {id:"alula_dev", n:"AlUla Development Company", s:"realestate", t:2, p:62, short:"AlUla Dev Co"},
  {id:"jeddah_central", n:"Jeddah Central Development Company", s:"realestate", t:2, p:62, short:"Jeddah Central"},
  {id:"ksia", n:"King Salman International Airport", s:"industry", t:2, p:64, short:"KSIA"},
  {id:"kafd", n:"King Abdullah Financial District", s:"realestate", t:2, p:60, short:"KAFD"},
  {id:"kaec", n:"King Abdullah Economic City", s:"realestate", t:2, p:62, short:"KAEC"},
  {id:"saudi_downtown", n:"Saudi Downtown Company", s:"realestate", t:2, p:58, short:"Saudi Downtown"},
  {id:"rua_al_madinah", n:"Rua Al Madinah Holding Company", s:"realestate", t:2, p:58, short:"Rua Al Madinah"},
  {id:"expo_2030", n:"Expo 2030 Riyadh Company", s:"gov", t:1, p:70, short:"Expo 2030"},
  {id:"king_salman_park", n:"King Salman Park Foundation", s:"realestate", t:1, p:70, short:"King Salman Park"},
  {id:"sar", n:"Saudi Arabia Railways", s:"industry", t:1, p:66, short:"SAR"},
  {id:"avilease", n:"AviLease", s:"finance", t:2, p:60, short:"AviLease"},
  {id:"thc", n:"The Helicopter Company", s:"industry", t:2, p:58, short:"THC"},
  {id:"ceer", n:"Ceer", s:"industry", t:1, p:68, short:"Ceer"},
  {id:"savvy_games", n:"Savvy Games Group", s:"consumer_disc", t:1, p:68, short:"Savvy Games"},
  {id:"surj_sports", n:"SURJ Sports Investment", s:"consumer_disc", t:2, p:62, short:"SURJ Sports"},
  {id:"iot_squared", n:"iot squared", s:"tech", t:2, p:58, short:"iot squared"},
  {id:"neo_space", n:"Neo Space Group", s:"tech", t:2, p:58, short:"Neo Space Group"},
  {id:"tahakom", n:"Tahakom Investments Company", s:"tech", t:2, p:56, short:"Tahakom"},
  {id:"taqnia", n:"Saudi Technology Development and Investment Company", s:"tech", t:2, p:58, short:"TAQNIA"},
  {id:"nupco", n:"National Unified Procurement Company", s:"health", t:2, p:58, short:"NUPCO"},
  {id:"saudi_global_ports", n:"Saudi Global Ports Company", s:"industry", t:2, p:58, short:"Saudi Global Ports"},
  {id:"badeel", n:"Water and Electricity Holding Company", s:"utilities", t:2, p:60, short:"Badeel"},
  {id:"tarshid", n:"National Energy Services Company", s:"energy", t:2, p:58, short:"Tarshid"},
  {id:"taqa_saudi", n:"Industrialization and Energy Services Company", s:"energy", t:2, p:58, short:"TAQA Saudi"},
  {id:"manara_minerals", n:"Manara Minerals Investment Company", s:"materials", t:2, p:62, short:"Manara Minerals"},
  {id:"saudi_coffee", n:"Saudi Coffee Company", s:"consumer_stap", t:2, p:56, short:"Saudi Coffee Co"},
  {id:"hpdc", n:"Halal Products Development Company", s:"consumer_stap", t:2, p:56, short:"HPDC"},
  {id:"src", n:"Saudi Real Estate Refinancing Company", s:"finance", t:2, p:58, short:"SRC"},
  {id:"dussur", n:"Saudi Arabian Industrial Investments Company", s:"industry", t:2, p:56, short:"Dussur"},
  {id:"sanabil", n:"Saudi Arabian Investment Company", s:"sovereign", t:1, p:66, short:"Sanabil"},
  {id:"jada", n:"Jada Fund of Funds", s:"sovereign", t:2, p:58, short:"Jada"},
  {id:"eviq", n:"Electric Vehicle Infrastructure Company", s:"utilities", t:2, p:56, short:"EVIQ"},
  {id:"gib_ksa", n:"Gulf International Bank KSA", s:"finance", t:2, p:58, short:"GIB KSA"},
  {id:"d360_bank", n:"D360 Bank", s:"finance", t:2, p:54, short:"D360 Bank"},
  {id:"cruise_saudi", n:"Cruise Saudi", s:"consumer_disc", t:2, p:56, short:"Cruise Saudi"},
  {id:"sela", n:"Sela Sport Company", s:"consumer_disc", t:2, p:56, short:"Sela"},
  {id:"safe", n:"National Security Service Company", s:"industry", t:3, p:54, short:"SAFE"},
  {id:"noon", n:"Noon Investment", s:"consumer_disc", t:2, p:56, short:"Noon"},
  {id:"hadeed", n:"Saudi Iron and Steel Company", s:"materials", t:2, p:56, short:"Hadeed"},
  {id:"hmmme", n:"Hyundai Motor Manufacturing Middle East", s:"industry", t:2, p:58, short:"HMMME"},
  {id:"cma", n:"Capital Market Authority", s:"gov", t:1, p:70, short:"CMA"},
  {id:"zatca", n:"Zakat Tax and Customs Authority", s:"gov", t:1, p:68, short:"ZATCA"},
  {id:"gastat", n:"General Authority for Statistics", s:"gov", t:2, p:60, short:"GASTAT"},
  {id:"saso", n:"Saudi Standards Metrology and Quality Organization", s:"gov", t:2, p:58, short:"SASO"},
  {id:"gami", n:"General Authority of Military Industries", s:"gov", t:2, p:62, short:"GAMI"},
  {id:"rcjy", n:"Royal Commission for Jubail and Yanbu", s:"gov", t:2, p:62, short:"RCJY"},
  {id:"rcu", n:"Royal Commission for AlUla", s:"gov", t:1, p:68, short:"RCU"},
  {id:"rcrc", n:"Royal Commission for Riyadh City", s:"gov", t:2, p:62, short:"RCRC"},
  {id:"mawani", n:"Saudi Ports Authority", s:"gov", t:2, p:62, short:"Mawani"},
  {id:"tga", n:"Transport General Authority", s:"gov", t:2, p:58, short:"TGA"},
  {id:"ndf", n:"National Development Fund", s:"gov", t:1, p:68, short:"NDF"},
  {id:"monshaat", n:"Small and Medium Enterprises General Authority", s:"gov", t:2, p:58, short:"Monshaat"},
  {id:"sta", n:"Saudi Tourism Authority", s:"gov", t:2, p:60, short:"STA"},
  {id:"ssa", n:"Saudi Space Agency", s:"gov", t:2, p:56, short:"SSA"},
  {id:"cst", n:"Communications Space and Technology Commission", s:"gov", t:1, p:64, short:"CST"},
  {id:"sfd", n:"Saudi Fund for Development", s:"gov", t:1, p:66, short:"SFD"},
  {id:"hajj_umrah_min", n:"Ministry of Hajj and Umrah", s:"gov", t:1, p:62, short:"Hajj & Umrah Min"},
  {id:"swa", n:"Saudi Water Authority", s:"gov", t:2, p:58, short:"SWA"},
  {id:"swpc", n:"Saudi Water Partnership Company", s:"utilities", t:2, p:58, short:"SWPC"},
  {id:"wera", n:"Water and Electricity Regulatory Authority", s:"gov", t:2, p:58, short:"WERA"},
  {id:"k_a_care", n:"King Abdullah City for Atomic and Renewable Energy", s:"gov", t:2, p:58, short:"K.A.CARE"},
  {id:"gosi", n:"General Organization for Social Insurance", s:"gov", t:1, p:62, short:"GOSI"},
  {id:"ppa", n:"Public Pension Agency", s:"gov", t:2, p:58, short:"PPA"},
  {id:"ncp", n:"National Center for Privatization and PPP", s:"gov", t:2, p:58, short:"NCP"},
  {id:"gaft", n:"General Authority of Foreign Trade", s:"gov", t:2, p:56, short:"GAFT"},
  {id:"nwc", n:"National Water Company", s:"utilities", t:2, p:58, short:"NWC"},
  {id:"sago", n:"Saudi Grains Organization", s:"gov", t:3, p:54, short:"SAGO"},
  {id:"awqaf_authority", n:"General Authority for Awqaf", s:"gov", t:3, p:52, short:"Awqaf Authority"},
  {id:"al_muhaidib", n:"Al Muhaidib Group", s:"conglomerate", t:3, p:78, short:"Al Muhaidib"},
  {id:"abdul_latif_jameel", n:"Abdul Latif Jameel", s:"conglomerate", t:3, p:77, short:"Abdul Latif Jameel"},
  {id:"sedco", n:"SEDCO Holding", s:"finance", t:3, p:69, short:"SEDCO Holding"},
  {id:"al_othaim", n:"Al Othaim Holding Company", s:"consumer_stap", t:3, p:69, short:"Al Othaim"},
  {id:"naghi", n:"Yousuf M.A. Naghi & Sons Group", s:"conglomerate", t:3, p:69, short:"Naghi Group"},
  {id:"alnahla", n:"AlNahla Group", s:"conglomerate", t:3, p:67, short:"AlNahla Group"},
  {id:"juffali", n:"E.A. Juffali and Brothers", s:"conglomerate", t:3, p:67, short:"Juffali"},
  {id:"zamil", n:"Zamil Group Holding Company", s:"conglomerate", t:3, p:66, short:"Zamil Group"},
  {id:"zahid", n:"Zahid Group", s:"consumer_disc", t:3, p:64, short:"Zahid Group"},
  {id:"al_sagri", n:"Hamad Al Sagri Holding Company", s:"conglomerate", t:3, p:60, short:"Al Sagri Holding"},
  {id:"bait_al_batterjee", n:"Bait Al Batterjee Group", s:"health", t:3, p:64, short:"Bait Al Batterjee"},
  {id:"hsa", n:"HSA Group", s:"conglomerate", t:3, p:63, short:"HSA Group"},
  {id:"rawabi", n:"Rawabi Holding", s:"energy", t:3, p:63, short:"Rawabi Holding"},
  {id:"obeikan", n:"Obeikan Investment Group", s:"industry", t:3, p:62, short:"Obeikan Group"},
  {id:"sumou", n:"Sumou Holding Company", s:"realestate", t:3, p:62, short:"Sumou Holding"},
  {id:"alkhorayef_2", n:"Alkhorayef Group Company", s:"industry", t:3, p:61, short:"Alkhorayef Group"},
  {id:"assila_investments", n:"Assila Investments", s:"finance", t:3, p:61, short:"Assila Investments"},
  {id:"rajhi_invest", n:"Rajhi Invest", s:"finance", t:3, p:60, short:"Rajhi Invest"},
  {id:"al_nahdi_family", n:"Al Nahdi Family Office", s:"finance", t:3, p:60, short:"Al Nahdi Family Office"},
  {id:"naif_alrajhi_inv", n:"Naif Alrajhi Investment", s:"realestate", t:3, p:58, short:"Naif Alrajhi Inv."},
  {id:"xenel", n:"Xenel Industries", s:"industry", t:3, p:58, short:"Xenel"},
  {id:"masic", n:"MASIC", s:"finance", t:3, p:58, short:"MASIC"},
  {id:"alturki", n:"Alturki Holding", s:"conglomerate", t:3, p:57, short:"Alturki Holding"},
  {id:"alesayi", n:"Alesayi Holding", s:"conglomerate", t:3, p:57, short:"Alesayi Holding"},
  {id:"almajdouie", n:"Almajdouie Group", s:"industry", t:3, p:56, short:"Almajdouie Group"},
  {id:"sultan", n:"Sultan Holding Company", s:"conglomerate", t:3, p:56, short:"Sultan Holding"},
  {id:"tamer", n:"Tamer Group", s:"health", t:3, p:55, short:"Tamer Group"},
  {id:"al_othman", n:"Al Othman Holding", s:"conglomerate", t:3, p:55, short:"Al Othman Holding"},
  {id:"al_jomaih", n:"Al Jomaih Holding", s:"conglomerate", t:3, p:55, short:"Al Jomaih Holding"},
  {id:"al_qahtani", n:"Al-Qahtani Holding", s:"conglomerate", t:3, p:54, short:"Al-Qahtani Holding"},
  {id:"al_rushaid", n:"Al Rushaid Group", s:"energy", t:3, p:54, short:"Al Rushaid Group"},
  {id:"al_rashed_rar", n:"Rashed Abdul Rahman Al Rashed & Sons Group", s:"conglomerate", t:3, p:56, short:"Al Rashed (RAR)"},
  {id:"saudi_exim", n:"Saudi EXIM Bank", s:"finance", t:2, p:60, short:"Saudi EXIM"},
  {id:"sidf", n:"Saudi Industrial Development Fund", s:"finance", t:2, p:62, short:"SIDF"},
  {id:"redf", n:"Real Estate Development Fund", s:"finance", t:2, p:60, short:"REDF"},
  {id:"tdf", n:"Tourism Development Fund", s:"finance", t:2, p:58, short:"TDF"},
  {id:"adf", n:"Agricultural Development Fund", s:"finance", t:2, p:56, short:"ADF"},
  {id:"hrdf", n:"Human Resources Development Fund", s:"gov", t:2, p:58, short:"HRDF"},
  {id:"snb_capital", n:"SNB Capital", s:"finance", t:2, p:58, short:"SNB Capital"},
  {id:"axelerated_sol", n:"Axelerated Solutions", s:"tech", t:3, p:52, short:"Axelerated Sol."},
  {id:"gulf_coast_dev", n:"Gulf Coast Development Company", s:"realestate", t:2, p:58, short:"Gulf Coast Dev."},
  {id:"bsf_capital", n:"BSF Capital", s:"finance", t:2, p:55, short:"BSF Capital"},
  {id:"mwspc", n:"Ma'aden Wa'ad Al Shamal Phosphate Company", s:"materials", t:2, p:58, short:"MWSPC"},
  {id:"jabal_sayid", n:"Ma'aden Barrick Copper Company", s:"materials", t:2, p:56, short:"Jabal Sayid"},
  {id:"center3", n:"Center3", s:"tech", t:2, p:58, short:"Center3"},
  {id:"idj", n:"International Dairy & Juice Limited", s:"consumer_stap", t:2, p:56, short:"IDJ"},
  {id:"gib_capital", n:"GIB Capital", s:"finance", t:2, p:56, short:"GIB Capital"},
  {id:"solutions_by_stc", n:"Specialized Business Solutions Company", s:"tech", t:3, p:55, short:"solutions by stc"},
  {id:"al_habib_real", n:"Mohammed Al-Habib Real Estate & Investment Company", s:"realestate", t:3, p:58, short:"Al Habib Real Estate"},
  {id:"yanpet", n:"Saudi Yanbu Petrochemical Company", s:"materials", t:2, p:62, short:"YANPET"},
  {id:"kemya", n:"Al-Jubail Petrochemical Company", s:"materials", t:2, p:58, short:"KEMYA"},
  {id:"sadaf", n:"Saudi Petrochemical Company", s:"materials", t:2, p:58, short:"SADAF"},
  {id:"prince_sultan_uni", n:"Prince Sultan University", s:"education", t:3, p:54, short:"Prince Sultan Uni"},
  {id:"alfaisal_university", n:"Alfaisal University", s:"education", t:2, p:58, short:"Alfaisal University"},
  {id:"kfshrc", n:"King Faisal Specialist Hospital and Research Centre", s:"health", t:2, p:66, short:"KFSHRC"},
  {id:"rotana_media", n:"Rotana Media Group", s:"comm", t:2, p:58, short:"Rotana Media"},
  {id:"kapsarc", n:"King Abdullah Petroleum Studies and Research Center", s:"education", t:2, p:62, short:"KAPSARC"},
  {id:"specialized_by_stc", n:"Public Telecommunications Company (Specialized)", s:"tech", t:2, p:54, short:"Specialized by stc"},
  {id:"intigral", n:"Gulf Digital Media Model Company (Intigral)", s:"comm", t:2, p:54, short:"Intigral"},
  {id:"stc_bank", n:"Saudi Digital Payments Company (stc Bank)", s:"finance", t:2, p:58, short:"stc Bank"},
  {id:"western_bakeries", n:"Western Bakeries Company", s:"consumer_stap", t:3, p:52, short:"Western Bakeries"},
  {id:"modern_food_industries", n:"Modern Food Industries Company", s:"consumer_stap", t:3, p:50, short:"Modern Food Industries"},
  {id:"binzagr", n:"Binzagr Company", s:"consumer_stap", t:3, p:54, short:"Binzagr Co."},
  {id:"nesma_partners", n:"Nesma & Partners", s:"industry", t:2, p:58, short:"Nesma & Partners"},
  {id:"salic", n:"Saudi Agricultural and Livestock Investment Company", s:"consumer_stap", t:2, p:60, short:"SALIC"},
  {id:"gdc_middle_east", n:"GDC Middle East", s:"industry", t:2, p:56, short:"GDC Middle East"},
  {id:"site", n:"Saudi Information Technology Company", s:"tech", t:2, p:58, short:"SITE"},
  {id:"saudi_binladin_grp", n:"Saudi Binladin Group", s:"industry", t:2, p:62, short:"Saudi Binladin Grp"},
  {id:"ahab", n:"Ahmad Hamad Al Gosaibi & Brothers", s:"conglomerate", t:3, p:52, short:"AHAB"},
  {id:"al_dabbagh", n:"Al-Dabbagh Group", s:"conglomerate", t:3, p:60, short:"Al-Dabbagh Group"},
  {id:"saudi_bugshan", n:"Saudi Bugshan Company", s:"conglomerate", t:3, p:58, short:"Saudi Bugshan Co"},
  {id:"al_fozan", n:"Al Fozan Holding", s:"conglomerate", t:3, p:56, short:"Al Fozan Holding"},
  {id:"kaust", n:"King Abdullah University of Science and Technology", s:"education", t:1, p:74, short:"KAUST"},
  {id:"kfcris", n:"King Faisal Center for Research and Islamic Studies", s:"education", t:2, p:58, short:"KFCRIS"},
  {id:"red_sea_hospital", n:"The Red Sea Hospital", s:"health", t:3, p:52, short:"Red Sea Hospital"},
  {id:"jadwa_investment", n:"Jadwa Investment Company", s:"finance", t:2, p:58, short:"Jadwa Investment"},
  {id:"mobily", n:"Etihad Etisalat Company (Mobily)", s:"comm", t:2, p:66, short:"Mobily"},
  {id:"tawal", n:"TAWAL", s:"comm", t:2, p:64, short:"TAWAL"},
  {id:"stc_channels", n:"Saudi Telecom Channels Company", s:"comm", t:3, p:52, short:"stc Channels"},
  {id:"aramco_trading", n:"Aramco Trading Company", s:"energy", t:2, p:60, short:"Aramco Trading"},
  {id:"agoc", n:"Aramco Gulf Operations Company", s:"energy", t:3, p:54, short:"AGOC"},
  {id:"alpha_capital", n:"Alpha Capital", s:"finance", t:3, p:54, short:"Alpha Capital"},
  {id:"fsc", n:"Federation of Saudi Chambers", s:"gov", t:2, p:58, short:"FSC"},
  {id:"sa_af_capital", n:"SA'AF Capital", s:"finance", t:3, p:54, short:"SA'AF Capital"},
  {id:"anb_capital", n:"ANB Capital (Arab National Investment Company)", s:"finance", t:2, p:58, short:"ANB Capital"},
  {id:"king_saud_university", n:"King Saud University", s:"education", t:2, p:70, short:"King Saud University"},
  {id:"king_abdulaziz_univ", n:"King Abdulaziz University", s:"education", t:2, p:68, short:"King Abdulaziz Univ"},
  {id:"kfupm", n:"King Fahd University of Petroleum and Minerals", s:"education", t:2, p:70, short:"KFUPM"},
  {id:"imam_islamic_univ", n:"Imam Muhammad ibn Saud Islamic University", s:"education", t:3, p:58, short:"Imam Islamic Univ"},
  {id:"princess_nourah_univ", n:"Princess Nourah bint Abdulrahman University", s:"education", t:2, p:62, short:"Princess Nourah Univ"},
  {id:"umm_al_qura", n:"Umm Al-Qura University", s:"education", t:2, p:60, short:"Umm Al-Qura Univ"},
  {id:"king_faisal_univ", n:"King Faisal University", s:"education", t:3, p:58, short:"King Faisal Univ"},
  {id:"islamic_univ_madinah", n:"Islamic University of Madinah", s:"education", t:2, p:60, short:"Islamic Univ Madinah"},
  {id:"king_khalid_univ", n:"King Khalid University", s:"education", t:3, p:58, short:"King Khalid Univ"},
  {id:"effat_university", n:"Effat University", s:"education", t:3, p:54, short:"Effat University"},
  {id:"taibah_university", n:"Taibah University", s:"education", t:3, p:56, short:"Taibah University"},
  {id:"dar_al_hekma", n:"Dar Al-Hekma University", s:"education", t:3, p:52, short:"Dar Al-Hekma Univ"},
  {id:"mngha", n:"Ministry of National Guard Health Affairs", s:"health", t:2, p:68, short:"MNGHA"},
  {id:"kfmc", n:"King Fahd Medical City", s:"health", t:2, p:62, short:"KFMC"},
  {id:"jhah", n:"Johns Hopkins Aramco Healthcare", s:"health", t:2, p:58, short:"JHAH"},
  {id:"saudi_press_agency", n:"Saudi Press Agency", s:"comm", t:1, p:64, short:"Saudi Press Agency"},
  {id:"thmanyah", n:"Thmanyah", s:"comm", t:3, p:52, short:"Thmanyah"},
  {id:"fii_institute", n:"FII Institute", s:"education", t:2, p:60, short:"FII Institute"},
  {id:"lucid", n:"Lucid Group, Inc.", s:"consumer_disc", t:2, p:62, short:"Lucid Group"},
  {id:"seven", n:"Saudi Entertainment Ventures", s:"consumer_disc", t:2, p:60, short:"SEVEN"},
  {id:"tawrid", n:"Tawrid", s:"finance", t:3, p:52, short:"Tawrid"},
  {id:"watani_steel", n:"Watani Steel", s:"materials", t:3, p:54, short:"Watani Steel"},
  {id:"satorp", n:"Saudi Aramco Total Refining and Petrochemical Company", s:"energy", t:2, p:60, short:"SATORP"},
  {id:"sadara", n:"Sadara Chemical Company", s:"materials", t:2, p:60, short:"Sadara"},
  {id:"yasref", n:"Yanbu Aramco Sinopec Refining Company", s:"energy", t:2, p:58, short:"YASREF"},
  {id:"luberef", n:"Saudi Aramco Base Oil Company", s:"materials", t:2, p:58, short:"Luberef"},
  {id:"yaqeen_capital", n:"Yaqeen Capital", s:"finance", t:3, p:52, short:"Yaqeen Capital"},
  {id:"alfanar", n:"Alfanar Group", s:"industry", t:3, p:58, short:"Alfanar"},
  {id:"fas", n:"Saudi FAS Holding Company", s:"consumer_disc", t:3, p:60, short:"FAS Holding"},
  {id:"dallah_al_baraka", n:"Dallah Al-Baraka Group", s:"conglomerate", t:2, p:62, short:"Dallah Al-Baraka"},
  {id:"matarat", n:"Matarat Holding Company", s:"gov", t:1, p:64, short:"Matarat Holding"},
  {id:"jeddah_economic", n:"Jeddah Economic Company", s:"realestate", t:2, p:56, short:"Jeddah Economic Co."},
  {id:"riyadh_airports", n:"Riyadh Airports Company", s:"industry", t:2, p:58, short:"Riyadh Airports Co."},
  {id:"shura_council", n:"Shura Council", s:"gov", t:1, p:66, short:"Shura Council"},
  {id:"riyad_capital", n:"Riyad Capital", s:"finance", t:2, p:58, short:"Riyad Capital"},
  {id:"tabby", n:"Tabby", s:"finance", t:3, p:76, short:"Tabby"},
  {id:"hhc", n:"Health Holding Company", s:"health", t:1, p:72, short:"HHC"},
  {id:"ia", n:"Insurance Authority", s:"finance", t:2, p:66, short:"IA"},
  {id:"riyadh_chamber", n:"Riyadh Chamber of Commerce and Industry", s:"gov", t:2, p:64, short:"Riyadh Chamber"},
  {id:"jeddah_chamber", n:"Jeddah Chamber of Commerce and Industry", s:"gov", t:2, p:62, short:"Jeddah Chamber"},
  {id:"sabic_agri_nutr", n:"SABIC Agri-Nutrients Company", s:"materials", t:3, p:58, short:"SABIC Agri-Nutr"},
  {id:"hadco", n:"Hail Agricultural Development Company", s:"consumer_stap", t:3, p:58, short:"HADCO"},
  {id:"maaden_aluminium", n:"Ma'aden Aluminium Company", s:"materials", t:3, p:60, short:"Maaden Aluminium"},
  {id:"maaden_bauxite", n:"Ma'aden Bauxite and Alumina Company", s:"materials", t:3, p:57, short:"Maaden Bauxite"},
  {id:"maaden_gold_base", n:"Ma'aden Gold and Base Metals Company", s:"materials", t:3, p:58, short:"Maaden Gold&Base"},
  {id:"united_sugar", n:"United Sugar Company", s:"consumer_stap", t:3, p:53, short:"United Sugar Co"},
  {id:"enowa", n:"ENOWA", s:"utilities", t:2, p:60, short:"ENOWA"},
  {id:"kayanee", n:"Kayanee Company", s:"consumer_disc", t:2, p:56, short:"Kayanee"},
  {id:"sawani", n:"Sawani Company", s:"consumer_stap", t:2, p:54, short:"Sawani"},
  {id:"aseer_invest", n:"Aseer Investment Company", s:"finance", t:2, p:56, short:"Aseer Invest. Co"},
  {id:"insead", n:"INSEAD", s:"education", t:3, p:54, short:"INSEAD"},
  {id:"tamara", n:"Tamara", s:"tech", t:3, p:56, short:"Tamara"},
  {id:"qiddiya_investment", n:"Qiddiya Investment Company", s:"realestate", t:2, p:57, short:"Qiddiya Investment"},
  {id:"sirar_by_stc", n:"Advanced Technology and Cybersecurity Company", s:"tech", t:3, p:53, short:"sirar by stc"},
  {id:"rezayat", n:"Rezayat Group", s:"industry", t:3, p:52, short:"Rezayat Group"},
  {id:"basamh", n:"Basamh Group", s:"consumer_stap", t:3, p:52, short:"Basamh Group"},
  {id:"daco", n:"Dammam Airports Company", s:"industry", t:2, p:58, short:"DACO"},
  {id:"aljazira_capital", n:"AlJazira Capital", s:"finance", t:3, p:56, short:"AlJazira Capital"},
  {id:"kkh_al_majmaah", n:"King Khalid Hospital - Al Majma'ah", s:"health", t:3, p:60, short:"KKH Al-Majmaah"},
  {id:"mdlbeast", n:"MDLBeast", s:"consumer_disc", t:3, p:54, short:"MDLBeast"},
  {id:"tahaluf", n:"Tahaluf", s:"consumer_disc", t:3, p:54, short:"Tahaluf"},
  {id:"stv", n:"Saudi Technology Ventures (STV)", s:"finance", t:2, p:58, short:"STV"},
  {id:"panda_retail", n:"Panda Retail Company", s:"consumer_stap", t:2, p:56, short:"Panda Retail"},
  {id:"l_azurde", n:"L'azurde Company for Jewelry", s:"consumer_disc", t:3, p:52, short:"L'azurde"},
  {id:"paytabs", n:"PayTabs Group", s:"finance", t:3, p:54, short:"PayTabs"},
  {id:"hyperpay", n:"HyperPay", s:"finance", t:3, p:54, short:"HyperPay"},
  {id:"geidea", n:"Geidea", s:"finance", t:3, p:54, short:"Geidea"},
  {id:"foodics", n:"Foodics", s:"tech", t:3, p:54, short:"Foodics"},
  {id:"lean_technologies", n:"Lean Technologies", s:"tech", t:3, p:52, short:"Lean Technologies"},
  {id:"floward", n:"Floward", s:"consumer_disc", t:3, p:52, short:"Floward"},
  {id:"mrsool", n:"Mrsool Company", s:"consumer_disc", t:3, p:54, short:"Mrsool"},
  {id:"aseer_municipality", n:"Aseer Municipality", s:"gov", t:2, p:58, short:"Aseer Municipality"},
  {id:"reda_gulf", n:"REDA Gulf Holding", s:"industry", t:3, p:57, short:"REDA Gulf Holding"},
  {id:"al_bayroni", n:"Jubail Fertilizer Company", s:"materials", t:3, p:54, short:"Al-Bayroni"},
  {id:"ibn_al_baytar", n:"National Chemical Fertilizer Company", s:"materials", t:3, p:54, short:"Ibn Al-Baytar"},
  {id:"al_quraishi_bros", n:"Ali Zaid Al Quraishi & Brothers Company", s:"conglomerate", t:3, p:54, short:"Al Quraishi & Bros"},
  {id:"tamimi", n:"Tamimi Group", s:"conglomerate", t:3, p:55, short:"Tamimi Group"},
  {id:"arasco", n:"Arabian Agricultural Services Company", s:"consumer_stap", t:3, p:55, short:"ARASCO"},
  {id:"qassim_university", n:"Qassim University", s:"education", t:2, p:62, short:"Qassim University"},
  {id:"najran_university", n:"Najran University", s:"education", t:3, p:54, short:"Najran University"},
  {id:"univ_of_jeddah", n:"University of Jeddah", s:"education", t:2, p:58, short:"Univ of Jeddah"},
  {id:"prince_mbf_univ", n:"Prince Mohammad Bin Fahd University", s:"education", t:3, p:54, short:"Prince MBF Univ"},
  {id:"saudi_broadcasting", n:"Saudi Broadcasting Authority", s:"comm", t:2, p:60, short:"Saudi Broadcasting"},
  {id:"gulf_research_ctr", n:"Gulf Research Center", s:"education", t:2, p:58, short:"Gulf Research Ctr"},
  {id:"al_hilal_fc", n:"Al Hilal Saudi Football Club", s:"consumer_disc", t:2, p:58, short:"Al-Hilal FC"},
  {id:"al_nassr_fc", n:"Al Nassr Saudi Club", s:"consumer_disc", t:2, p:58, short:"Al-Nassr FC"},
  {id:"al_ittihad_club", n:"Al Ittihad Saudi Club", s:"consumer_disc", t:2, p:56, short:"Al-Ittihad Club"},
  {id:"al_ahli_fc", n:"Al Ahli Saudi Football Club", s:"consumer_disc", t:2, p:56, short:"Al-Ahli FC"},
  {id:"esl_faceit", n:"ESL FACEIT Group", s:"tech", t:2, p:58, short:"ESL FACEIT"},
  {id:"scopely", n:"Scopely, Inc.", s:"tech", t:2, p:60, short:"Scopely"},
  {id:"saip", n:"Saudi Authority for Intellectual Property", s:"gov", t:2, p:56, short:"SAIP"},
  {id:"rega", n:"Real Estate General Authority", s:"realestate", t:2, p:58, short:"REGA"},
  {id:"ncm", n:"National Center for Meteorology", s:"gov", t:2, p:54, short:"NCM"},
  {id:"alawwal_capital", n:"Alawwal Capital Company", s:"finance", t:3, p:54, short:"Alawwal Capital"},
  {id:"lst_4072", n:"MBC Group", s:"comm", t:2, p:75, short:"MBC Group"},
  {id:"sasref", n:"Saudi Aramco Jubail Refinery Company (SASREF)", s:"energy", t:2, p:60, short:"SASREF"},
  {id:"amanat_riyadh", n:"Riyadh Municipality (Amanat Riyadh)", s:"gov", t:2, p:62, short:"Amanat Riyadh"},
  {id:"kingdom_hospital", n:"Kingdom Hospital", s:"health", t:3, p:54, short:"Kingdom Hospital"},
  {id:"zamil_steel", n:"Zamil Steel Holding Company", s:"materials", t:2, p:59, short:"Zamil Steel"},
  {id:"gulf_insulation_grp", n:"Gulf Insulation Group", s:"materials", t:3, p:55, short:"Gulf Insulation Grp"},
  {id:"mayar_foods", n:"Mayar Foods Company", s:"consumer_stap", t:3, p:54, short:"Mayar Foods"},
  {id:"aljomaih_automotive", n:"Aljomaih Automotive Company", s:"consumer_disc", t:3, p:56, short:"Aljomaih Automotive"},
  {id:"advanced_metals", n:"Advanced Metals Company", s:"materials", t:3, p:53, short:"Advanced Metals Co"},
  {id:"psmmc", n:"Prince Sultan Military Medical City", s:"health", t:2, p:64, short:"PSMMC"},
  {id:"saudi_electronic_u", n:"Saudi Electronic University", s:"education", t:3, p:55, short:"Saudi Electronic U"},
  {id:"ksau_hs", n:"King Saud bin Abdulaziz University for Health Sciences", s:"education", t:2, p:62, short:"KSAU-HS"},
  {id:"king_abdullah_mc", n:"King Abdullah Medical City", s:"health", t:2, p:60, short:"King Abdullah MC"},
  {id:"alireza", n:"Haji Abdullah Alireza & Co. Ltd.", s:"conglomerate", t:3, p:52, short:"Alireza & Co."},
  {id:"h_alireza", n:"Haji Husein Alireza & Co. Ltd.", s:"consumer_disc", t:3, p:50, short:"H. Alireza & Co."},
  {id:"petrokemya", n:"Arabian Petrochemical Company", s:"materials", t:2, p:58, short:"PETROKEMYA"},
  {id:"barclays_saudi", n:"Barclays Saudi Arabia", s:"finance", t:3, p:50, short:"Barclays Saudi"},
  {id:"bahamdan", n:"Bahamdan Group", s:"conglomerate", t:3, p:54, short:"Bahamdan Group"},
  {id:"sedco_capital", n:"SEDCO Capital Company", s:"finance", t:3, p:55, short:"SEDCO Capital"},
  {id:"arabsat", n:"Arab Satellite Communications Organization", s:"comm", t:2, p:62, short:"Arabsat"},
  {id:"amsa_hospitality", n:"Amsa Hospitality", s:"consumer_disc", t:2, p:52, short:"Amsa Hospitality"},
  {id:"malath_insurance", n:"Malath Cooperative Insurance Company", s:"finance", t:3, p:54, short:"Malath Insurance"},
  {id:"al_rajhi_capital", n:"Al Rajhi Capital", s:"finance", t:2, p:58, short:"Al Rajhi Capital"},
  {id:"alinma_capital", n:"Alinma Capital Company", s:"finance", t:3, p:52, short:"Alinma Capital"},
  {id:"adeera", n:"Adeera", s:"consumer_disc", t:3, p:58, short:"Adeera"},
  {id:"aljomaih_energy_and", n:"Aljomaih Energy and Water Company", s:"energy", t:3, p:56, short:"Aljomaih Energy & Wa…"},
  {id:"makkah_chamber", n:"Makkah Chamber of Commerce and Industry", s:"gov", t:2, p:60, short:"Makkah Chamber"},
  {id:"eastern_province_chamber", n:"Eastern Province Chamber of Commerce and Industry", s:"gov", t:2, p:58, short:"Eastern Province Cha…"},
  {id:"madinah_chamber", n:"Madinah Chamber of Commerce and Industry", s:"gov", t:2, p:55, short:"Madinah Chamber"},
  {id:"magrabi_hospitals", n:"Magrabi Hospitals and Centers", s:"health", t:3, p:56, short:"Magrabi Hospitals"},
  {id:"andalusia_hosp", n:"Andalusia Hospitals Group", s:"health", t:3, p:54, short:"Andalusia Hosp"},
  {id:"psau", n:"Prince Sattam bin Abdulaziz University", s:"education", t:2, p:58, short:"PSAU"},
  {id:"al_arabiya", n:"Al Arabiya Network", s:"comm", t:2, p:64, short:"Al Arabiya"},
  {id:"misk_foundation", n:"Misk Foundation", s:"education", t:2, p:60, short:"Misk Foundation"},
  {id:"taif_university", n:"Taif University", s:"education", t:2, p:56, short:"Taif University"},
  {id:"ar_razi", n:"Saudi Methanol Company (Ar-Razi)", s:"materials", t:3, p:54, short:"Ar-Razi"},
  {id:"dar_albalad", n:"Dar Albalad for Business Solutions Co.", s:"tech", t:2, p:52, short:"Dar Albalad"},
  {id:"itmam_consulting", n:"Itmam Consulting Co.", s:"industry", t:3, p:50, short:"Itmam Consulting"},
  {id:"neom_green_h2", n:"NEOM Green Hydrogen Company", s:"energy", t:2, p:58, short:"NEOM Green H2"},
  {id:"gulf_coast_gv", n:"Gulf Coast Growth Ventures", s:"materials", t:2, p:58, short:"Gulf Coast GV"},
  {id:"sarcc", n:"Smart Accommodation for Residential Complexes Company", s:"realestate", t:2, p:58, short:"SARCC"},
  {id:"red_sea_aluminium", n:"Red Sea Aluminium Industrial Company", s:"materials", t:2, p:54, short:"Red Sea Aluminium"},
  {id:"al_waha", n:"Al Waha Duty-Free Company", s:"consumer_disc", t:2, p:56, short:"Al Waha"},
  {id:"tasama", n:"Tasama", s:"industry", t:2, p:56, short:"Tasama"},
  {id:"samref", n:"Saudi Aramco Mobil Refinery Company Ltd.", s:"energy", t:2, p:56, short:"SAMREF"},
  {id:"aramco_digital", n:"Aramco Digital Company", s:"tech", t:2, p:60, short:"Aramco Digital"},
  {id:"tonomus", n:"NEOM Tech & Digital Holding Company", s:"tech", t:2, p:64, short:"Tonomus"},
  {id:"nif", n:"NEOM Investment Fund", s:"finance", t:2, p:56, short:"NIF"},
  {id:"sports_boulevard", n:"Sports Boulevard Foundation", s:"realestate", t:1, p:66, short:"Sports Boulevard"},
  {id:"ma_aden_phosphate", n:"Ma'aden Phosphate Company", s:"materials", t:2, p:56, short:"Ma'aden Phosphate"},
  {id:"united_jubail", n:"Jubail United Petrochemical Company", s:"materials", t:2, p:54, short:"UNITED (Jubail)"},
  {id:"ibn_zahr", n:"Saudi European Petrochemical Company", s:"materials", t:3, p:52, short:"Ibn Zahr"},
  {id:"motiva", n:"Motiva Enterprises LLC", s:"energy", t:2, p:58, short:"Motiva"},
  {id:"s_oil", n:"S-Oil Corporation", s:"energy", t:2, p:60, short:"S-Oil"},
  {id:"rafal", n:"RAFAL Real Estate Development Company", s:"realestate", t:3, p:56, short:"RAFAL"},
  {id:"daman_projects", n:"Daman Projects Real Estate Company", s:"realestate", t:3, p:54, short:"Daman Projects"},
  {id:"rikaz", n:"Rikaz Properties", s:"realestate", t:2, p:58, short:"RIKAZ"},
  {id:"hdb", n:"HDB Group", s:"realestate", t:2, p:57, short:"HDB Group"},
  {id:"dar_global", n:"Dar Global PLC", s:"realestate", t:2, p:60, short:"Dar Global"},
  {id:"lendo", n:"Lendo", s:"tech", t:2, p:59, short:"Lendo"},
  {id:"lamaa_tech", n:"Lamaa for Information Technology", s:"tech", t:3, p:55, short:"Lamaa Tech"},
  {id:"wadaie", n:"Wadaie", s:"tech", t:3, p:54, short:"Wadaie"},
  {id:"gfh_capital_ksa", n:"GFH Capital Saudi Arabia", s:"finance", t:3, p:52, short:"GFH Capital KSA"},
  {id:"juffali_automotive", n:"Juffali Automotive Company", s:"consumer_disc", t:2, p:60, short:"Juffali Automotive"},
  {id:"saudi_bus_machines", n:"Saudi Business Machines", s:"tech", t:2, p:58, short:"Saudi Bus. Machines"},
  {id:"zamil_air_cond", n:"Zamil Air Conditioners", s:"industry", t:2, p:58, short:"Zamil Air Cond."},
  {id:"alesayi_electronics", n:"Alesayi Electronics", s:"consumer_disc", t:3, p:52, short:"Alesayi Electronics"},
  {id:"initial_saudi", n:"Initial Saudi Group", s:"industry", t:2, p:56, short:"Initial Saudi Group"},
  {id:"erada_adv_projects", n:"Erada Advanced Projects", s:"tech", t:3, p:52, short:"Erada Adv. Projects"},
  {id:"nhc", n:"National Housing Company", s:"gov", t:2, p:54, short:"NHC"},
  {id:"sadafco", n:"Saudia Dairy and Foodstuff Company", s:"consumer_stap", t:3, p:58, short:"SADAFCO"},
  {id:"al_rajhi_takaful", n:"Al Rajhi Company for Cooperative Insurance", s:"finance", t:3, p:54, short:"Al Rajhi Takaful"},
  {id:"mebco", n:"Middle East Batteries Company", s:"industry", t:3, p:56, short:"MEBCO"},
  {id:"zamil_offshore_svcs", n:"Zamil Offshore Services Company", s:"energy", t:3, p:57, short:"Zamil Offshore Svcs"},
  {id:"zamil_plastic", n:"Zamil Plastic Industries", s:"materials", t:3, p:56, short:"Zamil Plastic"},
  {id:"arabian_amines", n:"Arabian Amines Company", s:"materials", t:3, p:55, short:"Arabian Amines Co"},
  {id:"jaco_chemicals", n:"Juffali Arabian Chemical Company", s:"materials", t:3, p:58, short:"JACO Chemicals"},
  {id:"jteco", n:"Juffali Technical Equipment Company", s:"industry", t:3, p:55, short:"JTECO"},
  {id:"juffali_electro_mech", n:"Juffali Electro Mechanical", s:"industry", t:3, p:54, short:"Juffali Electro Mech"},
  {id:"juffali_rental", n:"Juffali Rental Company", s:"consumer_disc", t:3, p:53, short:"Juffali Rental Co"},
  {id:"al_jomaih_beverages", n:"Al Jomaih Beverages Company", s:"consumer_stap", t:3, p:57, short:"Al Jomaih Beverages"},
  {id:"uci_al_jomaih", n:"United Company for Industry", s:"materials", t:3, p:56, short:"UCI (Al Jomaih)"},
  {id:"al_jomaih_cans", n:"Al Jomaih Cans and Ends Making Plants Company", s:"materials", t:3, p:54, short:"Al Jomaih Cans&Ends"},
  {id:"binzagr_logistics", n:"Binzagr Logistics Company", s:"industry", t:3, p:55, short:"Binzagr Logistics"},
  {id:"naghi_motors", n:"Mohamed Yousuf Naghi Motors", s:"consumer_disc", t:3, p:58, short:"Naghi Motors"},
  {id:"zodcon", n:"Advanced Construction Solutions Company for Projects (ZODCON)", s:"materials", t:3, p:55, short:"ZODCON"},
  {id:"abdulla_fouad", n:"Abdulla Fouad Group", s:"conglomerate", t:3, p:60, short:"Abdulla Fouad Group"},
  {id:"iau", n:"Imam Abdulrahman Bin Faisal University", s:"education", t:2, p:60, short:"IAU"},
  {id:"jazan_university", n:"Jazan University", s:"education", t:3, p:56, short:"Jazan University"},
  {id:"university_of_tabuk", n:"University of Tabuk", s:"education", t:3, p:54, short:"University of Tabuk"},
  {id:"university_of_hail", n:"University of Hail", s:"education", t:3, p:54, short:"University of Hail"},
  {id:"jouf_university", n:"Jouf University", s:"education", t:3, p:54, short:"Jouf University"},
  {id:"nbu", n:"Northern Border University", s:"education", t:3, p:52, short:"NBU"},
  {id:"shaqra_university", n:"Shaqra University", s:"education", t:3, p:52, short:"Shaqra University"},
  {id:"rasanah", n:"Rasanah - International Institute for Iranian Studies", s:"education", t:3, p:52, short:"Rasanah"},
  {id:"asharq_news", n:"Asharq News", s:"comm", t:2, p:58, short:"Asharq News"},
];

const PEOPLE = [
  {id:"kingsalman", n:"King Salman bin Abdulaziz Al Saud", t:0, p:94, s:"gov", roles:[
    ["royalcourt","King of Saudi Arabia · Custodian of the Two Holy Mosques","political","v"]]},
  {id:"mbs", n:"Crown Prince Mohammed bin Salman Al Saud", t:0, p:100, s:"gov", roles:[
    ["sports_boulevard","Chairman","board","v"],
    ["royalcourt","Crown Prince","political","v"],
    ["com","Prime Minister","political","v"],
    ["pif","Chairman","board","v"],
    ["redsea","Chairman","board","v"],
    ["qiddiya","Chairman","board","v"],
    ["ndf","Chairman of the Board","board","v"],
    ["rcu","Chairman of the Board","board","v"]],
    note:"'MBS' — runs the state, the sovereign fund and Vision 2030. Every giga-project chain ends here."},
  {id:"kbs", n:"Prince Khalid bin Salman Al Saud", t:0, p:88, s:"gov", roles:[
    ["mod_sa","Minister of Defense","political","v"]],
    note:"MBS's full brother."},
  {id:"abs", n:"Prince Abdulaziz bin Salman Al Saud", t:0, p:90, s:"energy", roles:[
    ["kapsarc","Chair, Board of Trustees","board","v"],
    ["kaust","Chairman of the Board of Trustees","board","v"],
    ["moenergy","Minister of Energy","political","v"],
    ["moind","Minister of Industry & Mineral Resources","political","v"]],
    note:"Half-brother of MBS; OPEC+ strategy runs through him. Also named Minister of Industry & Mineral Resources 11 Jul 2026, succeeding Bandar Alkhorayef — now holds both energy and industry portfolios."},
  {id:"faisal_farhan", n:"Prince Faisal bin Farhan Al Saud", t:0, p:86, s:"gov", roles:[
    ["mofa_sa","Minister of Foreign Affairs","political","v"]]},
  {id:"abdulaziz_naif", n:"Prince Abdulaziz bin Saud bin Naif Al Saud", t:0, p:84, s:"gov", roles:[
    ["moi_sa","Minister of Interior","political","v"]],
    note:"Minister of Interior since June 2017; also chairs the Higher Hajj Committee."},
  {id:"abdulaziz_turki_faisal", n:"Prince Abdulaziz bin Turki Al-Faisal Al Saud", t:0, p:74, s:"gov", roles:[
    ["sports_boulevard","Board Member (Minister of Sports)","board","v"],
    ["qiddiya","Board Member","board","v"],
    ["mos_sa","Minister of Sport","political","v"]],
    note:"Grandson of King Faisal; also chairs the Saudi Olympic & Paralympic Committee."},
  {id:"alwaleed", n:"Prince Alwaleed bin Talal Al Saud", t:0, p:78, s:"conglomerate", roles:[
    ["kingdomholding","Chairman","board","v"]]},
  {id:"rumayyan", n:"Yasir Al-Rumayyan", t:1, p:92, s:"sovereign", roles:[
    ["ksia","Board Member (since 2022)","board","v"],
    ["qiddiya_investment","Board Member, Governor of the Public Investment Fund","board","v"],
    ["maaden","Chairman","board","v"],
    ["sanabil","Chairman","board","v"],
    ["fii_institute","Chairman of the Board of Trustees","board","v"],
    ["qiddiya","Board Member","board","v"],
    ["alat","Board Member; Governor of the Public Investment Fund","board","v"],
    ["riyadhair","Chairman","board","v"],
    ["pif","Governor","executive","v"],
    ["aramco","Chairman","board","v"],
    ["redsea","Chairman of the Board","board","v"]],
    note:"MBS's chief capital allocator — PIF, Aramco board, Newcastle United, LIV Golf."},
  {id:"nasser_aramco", n:"Amin Nasser", t:1, p:88, s:"energy", roles:[
    ["kaust","Board Member; President and CEO of Saudi Aramco","board","v"],
    ["aramco","President & CEO","executive","v"]]},
  {id:"jadaan", n:"Mohammed Al-Jadaan", t:1, p:86, s:"finance", roles:[
    ["awqaf_authority","Chairman of the Board of Directors (Minister of Finance)","board","v"],
    ["ncp","Chairman of the Board","board","v"],
    ["rcrc","Board Member (Minister of Finance)","board","v"],
    ["gosi","Minister of Finance / Chairman of the Board","board","v"],
    ["zatca","Chairman of the Board","board","v"],
    ["mof_sa","Minister of Finance","political","v"]]},
  {id:"falih", n:"Khalid Al-Falih", t:1, p:78, s:"gov", roles:[
    ["kaust","Board Member; Minister of State and Member of the Council of Ministers","board","v"],
    ["alat","Board Member; Minister of State and Member of the Council of Ministers","board","v"],
    ["com","Minister of State, Member of the Council of Ministers","political","v"],
    ["misa","Minister of Investment (2019–Feb 2026)","political","v","former:until Feb 2026"]],
    note:"Relieved as Minister of Investment on 12 Feb 2026 (royal decree); retained cabinet rank as Minister of State. Succeeded at MISA by Fahd Al-Saif."},
  {id:"alsaif_misa", n:"Fahd Al-Saif", t:1, p:80, s:"gov", roles:[
    ["misa","Minister of Investment","political","v"]],
    note:"Appointed 12 Feb 2026, succeeding Khalid Al-Falih; ex-PIF Investment Strategy head."},
  {id:"alswaha", n:"Abdullah Alswaha", t:1, p:78, s:"tech", roles:[
    ["tonomus","Chairman of the Board (also Minister of Communications & IT, Chairman of CST)","board","v"],
    ["ssa","Chairman of the Board","board","v"],
    ["cst","Minister of Communications and Information Technology / Chairman of the Board","board","v"],
    ["savvy_games","Non-Executive Board Member","board","v"],
    ["kaust","Board Member; Minister of Communications and Information Technology","board","v"],
    ["alat","Board Member; Minister of Communications and Information Technology","board","v"],
    ["mcit_sa","Minister of Communications & IT","political","v"]]},
  {id:"khateeb", n:"Ahmed Al-Khateeb", t:1, p:76, s:"gov", roles:[
    ["tdf","Chairman of the Board (Minister of Tourism)","board","v"],
    ["sta","Chairman of the Board of Directors (ex officio as Minister of Tourism)","board","ns"],
    ["jeddah_central","Board Member (Minister of Tourism)","board","v"],
    ["qiddiya","Board Member","board","v"],
    ["sfd","Chairman of the Board of Directors","board","v"],
    ["diriyah","Board Member","board","v"],
    ["mot_sa","Minister of Tourism","political","v"],
    ["redsea","Board Member","board","v"]]},
  {id:"alkhorayef", n:"Bandar Alkhorayef", t:1, p:72, s:"industry", roles:[
    ["saudi_exim","Chairman of the Board of Directors (ex officio as Minister of Industry and Mineral Resources)","board","ns"],
    ["rcrc","Board Member (Minister of Industry and Mineral Resources)","board","v"],
    ["gami","Acting Governor","executive","v"],
    ["rcjy","Minister of Industry and Mineral Resources / Chairman of the Board","board","v"],
    ["moind","Minister of Industry and Mineral Resources","executive","v"],
    ["sidf","Chairman of the Board of Directors","board","v"],
    ["sami","Board Member","board","v"],
    ["alat","Board Member; Minister of State and Member of the Council of Ministers","board","v"],
    ["com","Minister of State, Member of the Council of Ministers","political","v"],
    ["moind","Minister of Industry & Mineral Resources (2019–Jul 2026)","political","v","former:until Jul 2026"]],
    note:"Relieved as Minister of Industry & Mineral Resources on 11 Jul 2026 (royal order); reassigned as Minister of State and Governor of GAMI (General Authority for Military Industries). Succeeded at Industry by Abdulaziz bin Salman."},
  {id:"qasabi", n:"Majid Al-Qasabi", t:1, p:76, s:"gov", roles:[
    ["monshaat","Chairman of the Board of Directors","board","v"],
    ["moc_sa","Minister of Commerce","political","v"]]},
  {id:"alibrahim", n:"Faisal Alibrahim", t:1, p:80, s:"gov", roles:[
    ["rcrc","Board Member (Minister of Economy and Planning)","board","v"],
    ["gastat","Minister of Economy and Planning / Chairman of the Board","board","v"],
    ["gosi","Minister of Economy and Planning / Board Member","board","v"],
    ["mep_sa","Minister of Economy & Planning","political","v"]],
    note:"Also general supervisor of the Council of Economic and Development Affairs (CEDA) secretariat."},
  {id:"aljalajel", n:"Fahad Al-Jalajel", t:1, p:76, s:"health", roles:[
    ["moh_sa","Minister of Health","political","v"]]},
  {id:"aldossary", n:"Salman Al-Dossary", t:1, p:72, s:"comm", roles:[
    ["saudi_press_agency","Chairman of the Board of Directors","board","v"],
    ["momedia_sa","Minister of Media","political","v"]],
    note:"Appointed 5 Mar 2023; former editor-in-chief of Asharq Al-Awsat."},
  {id:"alhogail", n:"Majed Al-Hogail", t:1, p:76, s:"realestate", roles:[
    ["src","Chairman of the Board of Directors","board","v"],
    ["rega","Chairman of the Board of Directors (Minister of Municipal, Rural Affairs and Housing)","board","v"],
    ["qiddiya_investment","Board Member, Minister of Municipalities and Housing","board","v"],
    ["roshn","Board Member","board","v"],
    ["qiddiya","Board Member","board","v"],
    ["momah_sa","Minister of Municipalities & Housing","political","v"],
    ["redsea","Board Member","board","v"]]},
  {id:"albenyan", n:"Yousef Al-Benyan", t:1, p:74, s:"education", roles:[
    ["ksau_hs","Chief of the University Council (Minister of Education)","board","v"],
    ["alat","Board Member; Minister of Education","board","v"],
    ["moe_sa","Minister of Education","political","v"]],
    note:"Appointed Sep 2022; former Chairman/CEO of SABIC."},
  {id:"alduailej", n:"Abdulaziz Al-Duailej", t:1, p:68, s:"gov", roles:[
    ["matarat","Chairman of the Board of Directors","board","v"],
    ["sami","Board Member","board","v"],
    ["gaca_sa","President","government","v"]],
    note:"Re-elected chairman of the Arab Civil Aviation Organization's Executive Council for a second term, 2026."},
  {id:"alsayari", n:"Ayman Al-Sayari", t:1, p:78, s:"finance", roles:[
    ["sama","Governor","executive","v"]]},
  {id:"alalshikh", n:"Turki Alalshikh", t:1, p:82, s:"gov", roles:[
    ["gea","Chairman","government","v"]],
    note:"Entertainment, boxing and events czar; one of the most visible operators of the MBS era."},
  {id:"alghamdi_sdaia", n:"Abdullah Al-Ghamdi", t:2, p:70, s:"tech", roles:[
    ["sdaia","President","government","v"]]},
  {id:"fageeh", n:"Abdulrahman Al-Fageeh", t:2, p:72, s:"materials", roles:[
    ["sabic_agri_nutr","Chairman","board","v"],
    ["sabic","CEO (until Apr 2026)","executive","v","former:until Apr 2026"]],
    note:"Retired; succeeded by Faisal Al-Faqeer."},
  {id:"alfaqeer", n:"Faisal Al-Faqeer", t:2, p:72, s:"materials", roles:[
    ["sabic","CEO","executive","v"]]},
  {id:"wilt", n:"Bob Wilt", t:2, p:68, s:"materials", roles:[
    ["manara_minerals","Non-Executive Director","board","v"],
    ["maaden","CEO","executive","v"]]},
  {id:"alwetaid", n:"Olayan Mohammed Alwetaid", t:2, p:70, s:"comm", roles:[
    ["stc","Group CEO","executive","v"]]},
  {id:"abunayyan", n:"Mohammad Abunayyan", t:2, p:76, s:"utilities", roles:[
    ["acwa","Founder & Chairman","board","v"]]},
  {id:"tareq_amin", n:"Tareq Amin", t:2, p:72, s:"tech", roles:[
    ["kaust","Board Member; Chief Executive Officer of HUMAIN","board","v"],
    ["humain","CEO","executive","v"]]},
  {id:"amit_midha", n:"Amit Midha", t:2, p:64, s:"tech", roles:[
    ["alat","Founding CEO (2024–2026)","executive","v","former:until 2026"]]},
  {id:"tony_douglas", n:"Tony Douglas", t:2, p:70, s:"industry", roles:[
    ["riyadhair","CEO","executive","v"]]},
  {id:"pagano", n:"John Pagano", t:2, p:64, s:"realestate", roles:[
    ["kafd","Managing Director","executive","v"],
    ["alula_dev","Managing Director","executive","v"],
    ["rcu","Member of the Board of Directors (CEO, Red Sea Global)","board","v"],
    ["redsea","Group CEO","executive","v"]]},
  {id:"inzerillo", n:"Jerry Inzerillo", t:2, p:66, s:"consumer_disc", roles:[
    ["diriyah","Group CEO","executive","v"]]},
  {id:"almudaifer", n:"Aiman Al-Mudaifer", t:2, p:68, s:"realestate", roles:[
    ["soudah_dev","Board Member","board","v"],
    ["new_murabba","Board Member - Non Executive","board","v"],
    ["neom","Managing Director & CEO","executive","v"]]},
  {id:"waleed_ibrahim", n:"Waleed Al Ibrahim", t:2, p:72, s:"comm", roles:[
    ["al_arabiya","Chairman of MBC Group and Al Arabiya Network","board","v"],
    ["lst_4072","Chairman","board","v"],
    ["mbcgroup","Founder & Chairman","board","v"]]},
  {id:"lubna", n:"Lubna Olayan", t:2, p:76, s:"finance", roles:[
    ["olayan","Chair, Olayan Financing","board","v"],
    ["sab","Chairman (term 2026–2028)","board","v"]]},
  {id:"alsadhan", n:"Tareq Al-Sadhan", t:2, p:72, s:"finance", roles:[
    ["snb","Group CEO","executive","v"]]},
  {id:"saeed_alghamdi", n:"Saeed Al-Ghamdi", t:2, p:72, s:"finance", roles:[
    ["sadara","Vice President, Industrial Relations","executive","v"],
    ["snb","Chairman","board","v"]]},
  {id:"almogbel", n:"Waleed Al-Mogbel", t:2, p:72, s:"finance", roles:[
    ["alrajhi","CEO & Managing Director","executive","v"]]},
  {id:"alghonon", n:"Khalid Al-Ghonon", t:2, p:60, s:"utilities", roles:[
    ["sec","CEO (–Sep 2025)","executive","v","former:until Sep 2025"]]},
  {id:"alghamdi_sec", n:"Khalid bin Salem AlGhamdi", t:2, p:66, s:"utilities", roles:[
    ["sec","CEO","executive","v"]]},
  {id:"alhussan", n:"Khalid Al-Hussan", t:2, p:70, s:"finance", roles:[
    ["tadawul","Group CEO, Saudi Tadawul Group","executive","v"]]},
  {id:"alomar_saudia", n:"Ibrahim Al-Omar", t:2, p:68, s:"industry", roles:[
    ["saudia","Director General, Saudia Group","executive","v"]]},
  {id:"almuhid", n:"Thamer AlMuhid", t:2, p:68, s:"industry", roles:[
    ["sami","CEO","executive","v"]]},
  {id:"sulaiman_alhabib", n:"Sulaiman Al Habib", t:2, p:74, s:"health", roles:[
    ["habib","Founder & Chairman","board","v"]]},
  {id:"atallah", n:"Noman Atallah", t:2, p:64, s:"realestate", roles:[
    ["roshn","Group CEO","executive","v"]]},
  {id:"aldawood", n:"Abdullah Aldawood", t:2, p:68, s:"consumer_disc", roles:[
    ["lst_4072","Director - Independent Non-Executive","board","v"],
    ["qiddiya_investment","Board Member and Managing Director","board","v"],
    ["qiddiya","CEO & Managing Director","executive","v"]]},
  {id:"aljasser", n:"Fawaz Al-Jasser", t:2, p:64, s:"consumer_stap", roles:[
    ["almarai","CEO","executive","v"]]},
  {id:"jomana", n:"Jomana Al-Rashid", t:2, p:68, s:"comm", roles:[
    ["srmg","CEO","executive","v"]]},
  {id:"alajlan", n:"Ajlan bin Abdulaziz Al Ajlan", t:2, p:68, s:"conglomerate", roles:[
    ["riyadh_chamber","Chairman of the Board of Directors (2020-Sep 2024)","board","v","former:until Sep 2024"],
    ["ajlan","Founder & Chairman","board","v"]],
    note:"Succeeded as Riyadh Chamber Chairman by Abdullah bin Abdulrahman Al-Obaikan, elected 2 Sep 2024."},
  {id:"yasir_o_al", n:"Yasir O. Al-Rumayyan", t:2, p:62, s:"energy", roles:[
    ["aramco","Chairman","board","v"]]},
  {id:"ibrahim_a_al", n:"Ibrahim A. Al-Assaf", t:2, p:62, s:"energy", roles:[
    ["aramco","Deputy Chairman","board","v"]]},
  {id:"mohammed_a_al", n:"Mohammed A. Al-Jadaan", t:2, p:52, s:"energy", roles:[
    ["aramco","Director","board","v"]]},
  {id:"faisal_f_alibrahim", n:"Faisal F. Alibrahim", t:2, p:52, s:"energy", roles:[
    ["aramco","Director","board","v"]]},
  {id:"khalid_h_al", n:"Khalid H. Al-Dabbagh", t:2, p:52, s:"energy", roles:[
    ["aramco","Director","board","v"]]},
  {id:"amin_h_nasser", n:"Amin H. Nasser", t:2, p:60, s:"energy", roles:[
    ["aramco","Director, President & CEO","board","v"]]},
  {id:"robert_w_dudley", n:"Robert W. Dudley", t:2, p:52, s:"energy", roles:[
    ["aramco","Director","board","v"]]},
  {id:"lynn_laverty_elsenhans", n:"Lynn Laverty Elsenhans", t:2, p:52, s:"energy", roles:[
    ["aramco","Director","board","v"]]},
  {id:"stuart_t_gulliver", n:"Stuart T. Gulliver", t:2, p:52, s:"energy", roles:[
    ["aramco","Director","board","v"]]},
  {id:"andrew_n_liveris", n:"Andrew N. Liveris", t:2, p:52, s:"energy", roles:[
    ["lucid","Board Member","board","v"],
    ["alat","Board Member","board","v"],
    ["aramco","Director","board","v"]]},
  {id:"mark_a_weinberger", n:"Mark A. Weinberger", t:2, p:52, s:"energy", roles:[
    ["aramco","Director","board","v"]]},
  {id:"khalid_hashim_al", n:"Khalid Hashim Al-Dabbagh", t:2, p:62, s:"materials", roles:[
    ["sabic","Chairman","board","v"]]},
  {id:"mohammed_yahya_al", n:"Mohammed Yahya Al-Qahtani", t:2, p:62, s:"materials", roles:[
    ["sabic","Vice Chairman","board","v"]]},
  {id:"faisal_mohammed_al", n:"Faisal Mohammed Al-Faqeer", t:2, p:58, s:"materials", roles:[
    ["sabic","Board Member","board","v"],
    ["sabic","Chief Executive Officer","executive","v"]]},
  {id:"ziad_thamer_al", n:"Ziad Thamer Al-Murshed", t:2, p:52, s:"materials", roles:[
    ["sabic","Board Member","board","v"]]},
  {id:"yousef_abdulrahman_al", n:"Yousef Abdulrahman Al-Zamel", t:2, p:52, s:"materials", roles:[
    ["sabic","Board Member","board","v"]]},
  {id:"lucr_ce_foufopoulos", n:"Lucrèce Foufopoulos-De Ridder", t:2, p:52, s:"materials", roles:[
    ["sabic","Board Member","board","v"]]},
  {id:"mohammed_al_subaie", n:"Mohammed Al-Subaie", t:2, p:52, s:"materials", roles:[
    ["sabic","Board Member","board","v"]]},
  {id:"ramesh_ramachandran", n:"Ramesh Ramachandran", t:2, p:52, s:"materials", roles:[
    ["sabic","Board Member","board","v"]]},
  {id:"ibrahim_qassim_al", n:"Ibrahim Qassim Al-Buainain", t:2, p:52, s:"materials", roles:[
    ["sabic","Board Member","board","v"]]},
  {id:"salah_al_hareky", n:"Salah Al-Hareky", t:2, p:58, s:"materials", roles:[
    ["sabic","Executive Vice President, Corporate Finance","executive","v"]]},
  {id:"saleh_al_amer", n:"Saleh Al-Amer", t:2, p:58, s:"materials", roles:[
    ["sabic","Secretary General, Board of Directors","executive","v"]]},
  {id:"mohammed_k_a", n:"Mohammed K. A. Al-Faisal", t:2, p:62, s:"comm", roles:[
    ["alfaisaliah","Group President","board","ns"],
    ["stc","Chairman","board","v"]]},
  {id:"yazeed_a_al", n:"Yazeed A. Al-Humied", t:2, p:62, s:"comm", roles:[
    ["savvy_games","Non-Executive Board Member","board","v"],
    ["stc","Vice Chairman","board","v"],
    ["acwa","Vice Chairman","board","v"]]},
  {id:"khaled_h_biyari", n:"Khaled H. Biyari", t:2, p:52, s:"comm", roles:[
    ["stc","Board Member","board","v"]]},
  {id:"rania_m_nashar", n:"Rania M. Nashar", t:2, p:52, s:"comm", roles:[
    ["stc","Board Member","board","v"]]},
  {id:"ahmed_m_al", n:"Ahmed M. Al-Omran", t:2, p:52, s:"comm", roles:[
    ["stc","Board Member","board","v"]]},
  {id:"ibrahim_s_al", n:"Ibrahim S. Al-Mojel", t:2, p:52, s:"comm", roles:[
    ["stc","Board Member","board","v"]]},
  {id:"sanjay_kapoor", n:"Sanjay Kapoor", t:2, p:52, s:"comm", roles:[
    ["stc","Board Member","board","v"]]},
  {id:"arndt_rautenberg", n:"Arndt Rautenberg", t:2, p:52, s:"comm", roles:[
    ["stc","Board Member","board","v"]]},
  {id:"sarah_j_al", n:"Sarah J. Al-Suhaimi", t:2, p:52, s:"comm", roles:[
    ["saudia","Board Member","board","v"],
    ["stc","Board Member","board","v"]]},
  {id:"jameel_a_al", n:"Jameel A. Al-Molhem", t:2, p:52, s:"comm", roles:[
    ["stc","Board Member","board","v"]]},
  {id:"walid_i_shukri", n:"Walid I. Shukri", t:2, p:52, s:"comm", roles:[
    ["lst_1202","Vice Chairman","board","ns"],
    ["stc","Board Member","board","v"]]},
  {id:"saeed_mohammed_al", n:"Saeed Mohammed Al-Ghamdi", t:2, p:62, s:"finance", roles:[
    ["snb","Chairman","board","v"]]},
  {id:"yazeed_abdulrahman_al", n:"Yazeed Abdulrahman Al-Humied", t:2, p:62, s:"finance", roles:[
    ["matarat","Board Member","board","v"],
    ["snb","Vice Chairman","board","v"]]},
  {id:"tareq_abdulrahman_al", n:"Tareq Abdulrahman Al-Sadhan", t:2, p:60, s:"finance", roles:[
    ["snb","Director & CEO","board","v"]]},
  {id:"ziad_al_tunisi", n:"Ziad Al-Tunisi", t:2, p:52, s:"finance", roles:[
    ["alfaisaliah","Group Chief Executive Officer","executive","ns"],
    ["snb","Board Member","board","v"]]},
  {id:"huda_ghoson", n:"Huda Ghoson", t:2, p:52, s:"finance", roles:[
    ["snb","Board Member","board","v"]]},
  {id:"ibrahim_almojel", n:"Ibrahim Almojel", t:2, p:52, s:"finance", roles:[
    ["snb","Board Member","board","v"]]},
  {id:"abdullah_al_rowais", n:"Abdullah Al-Rowais", t:2, p:52, s:"finance", roles:[
    ["snb","Board Member","board","v"]]},
  {id:"faisal_al_sakkaf", n:"Faisal Al-Sakkaf", t:2, p:52, s:"finance", roles:[
    ["snb","Board Member","board","ns"]]},
  {id:"deemah_yahya_al", n:"Deemah Yahya Al-Yahya", t:2, p:52, s:"finance", roles:[
    ["snb","Board Member","board","ns"]]},
  {id:"rashed_sherif", n:"Rashed Sherif", t:2, p:52, s:"finance", roles:[
    ["snb","Board Member","board","ns"]]},
  {id:"ahmed_aldhabi", n:"Ahmed Aldhabi", t:2, p:58, s:"finance", roles:[
    ["snb","Group CFO (2021–Apr 2025)","executive","ns","former:until Apr 2025"]]},
  {id:"hussein_hassan_eid", n:"Hussein Hassan Eid", t:2, p:58, s:"finance", roles:[
    ["snb","Group Chief Financial Officer","executive","v"]]},
  {id:"sara_abdullatif_nugali", n:"Sara Abdullatif Nugali", t:2, p:58, s:"finance", roles:[
    ["snb","Chief Operating Officer","executive","ns"]]},
  {id:"abdullah_bin_sulaiman", n:"Abdullah bin Sulaiman Al Rajhi", t:2, p:62, s:"finance", roles:[
    ["al_rajhi_capital","Chairman","board","v"],
    ["alrajhi","Chairman","board","v"]]},
  {id:"ibrahim_bin_mohammed", n:"Ibrahim bin Mohammed Al Romaih", t:2, p:62, s:"finance", roles:[
    ["sanabil","Board Member","board","v"],
    ["alrajhi","Deputy Chairman","board","v"]]},
  {id:"abdulaziz_bin_khalid", n:"Abdulaziz bin Khalid Al Ghufaily", t:2, p:52, s:"finance", roles:[
    ["alrajhi","Board Member","board","v"]]},
  {id:"badr_bin_mohammed", n:"Badr bin Mohammed Al Rajhi", t:2, p:52, s:"finance", roles:[
    ["rajhi_invest","Managing Director","executive","v"],
    ["rajhi_invest","Board Vice Chairman","board","v"],
    ["alrajhi","Board Member","board","v"]]},
  {id:"khalid_bin_abdulrahman", n:"Khalid bin Abdulrahman Al Gwaiz", t:2, p:52, s:"finance", roles:[
    ["lst_4142","Chairman of the Board","board","v"],
    ["saudi_binladin_grp","CEO (Binladin International Holding Group)","executive","ns"],
    ["alrajhi","Board Member","board","v"]]},
  {id:"hamza_bin_othman", n:"Hamza bin Othman Khushaim", t:2, p:52, s:"finance", roles:[
    ["alrajhi","Board Member","board","v"]]},
  {id:"faisal_salah_aba", n:"Faisal Salah Aba Alkhail", t:2, p:52, s:"finance", roles:[
    ["alrajhi","Board Member","board","v"]]},
  {id:"raeed_bin_abdullah", n:"Raeed bin Abdullah Al Tamimi", t:2, p:52, s:"finance", roles:[
    ["alrajhi","Board Member","board","v"]]},
  {id:"mansour_bin_abdulaziz", n:"Mansour bin Abdulaziz Al Bosaily", t:2, p:52, s:"finance", roles:[
    ["alrajhi","Board Member","board","v"]]},
  {id:"motassim_bin_abdulaziz", n:"Motassim bin Abdulaziz Al Ma'ashouq", t:2, p:52, s:"finance", roles:[
    ["lst_2380","Board Member","board","v"],
    ["alrajhi","Board Member","board","v"]]},
  {id:"waleed_abdullah_al", n:"Waleed Abdullah Al-Mogbel", t:2, p:60, s:"finance", roles:[
    ["alrajhi","Director & Managing Director","board","v"]]},
  {id:"khalid_al_mudaifer", n:"Khalid Al-Mudaifer", t:2, p:62, s:"materials", roles:[
    ["moind","Vice Minister of Industry and Mineral Resources for Mining Affairs","executive","v"],
    ["maaden","Vice Chairman","board","v"]]},
  {id:"richard_o_brien", n:"Richard O'Brien", t:2, p:52, s:"materials", roles:[
    ["maaden","Board Member","board","v"]]},
  {id:"sofia_bianchi", n:"Sofia Bianchi", t:2, p:52, s:"materials", roles:[
    ["manara_minerals","Non-Executive Director","board","v"],
    ["maaden","Board Member","board","v"]]},
  {id:"ganesh_kishore", n:"Ganesh Kishore", t:2, p:52, s:"materials", roles:[
    ["maaden","Board Member","board","v"]]},
  {id:"mohammed_al_qahtani", n:"Mohammed Al-Qahtani", t:2, p:52, s:"materials", roles:[
    ["motiva","Chairman","board","v"],
    ["s_oil","Non-standing Director","board","v"],
    ["aramco_trading","Chairman","board","v"],
    ["maaden","Board Member","board","v"]]},
  {id:"robert_wilt", n:"Robert Wilt", t:2, p:60, s:"materials", roles:[
    ["maaden","Director, President & CEO","board","v"]]},
  {id:"ahmed_alhakbani", n:"Ahmed Alhakbani", t:2, p:52, s:"materials", roles:[
    ["insead","MBA","alumni","v"],
    ["maaden","Board Member","board","v"],
    ["acwa","Board Member (Independent)","board","v"]]},
  {id:"abdallah_bin_jum", n:"Abdallah bin Jum'ah", t:2, p:52, s:"materials", roles:[
    ["maaden","Board Member","board","v"]]},
  {id:"nabilah_al_tunisi", n:"Nabilah Al-Tunisi", t:2, p:52, s:"materials", roles:[
    ["maaden","Board Member","board","v"]]},
  {id:"manar_al_moneef", n:"Manar Al-Moneef", t:2, p:52, s:"materials", roles:[
    ["maaden","Board Member","board","v"]]},
  {id:"mohammad_abdullah_abunayyan", n:"Mohammad Abdullah Abunayyan", t:2, p:62, s:"utilities", roles:[
    ["acwa","Chairman","board","v"]]},
  {id:"raad_esmat_al", n:"Raad Esmat Al-Saady", t:2, p:60, s:"utilities", roles:[
    ["gaft","Independent Board Member","board","v"],
    ["acwa","Managing Director","board","v"]]},
  {id:"prince_sultan_bin", n:"Prince Sultan bin Khalid bin Faisal Al Saud", t:2, p:52, s:"utilities", roles:[
    ["sidf","Chief Executive Officer","executive","v"],
    ["acwa","Board Member","board","v"]]},
  {id:"ibrahim_al_rajhi", n:"Ibrahim Al Rajhi", t:2, p:52, s:"utilities", roles:[
    ["acwa","Board Member","board","v"]]},
  {id:"omar_al_madhi", n:"Omar Al-Madhi", t:2, p:52, s:"utilities", roles:[
    ["jada","Chairman of the Board","board","v"],
    ["sami","Board Member","board","v"],
    ["acwa","Board Member","board","v"]]},
  {id:"omar_almidani", n:"Omar Almidani", t:2, p:52, s:"utilities", roles:[
    ["lst_2084","Vice Chairman","board","v"],
    ["acwa","Board Member","board","v"]]},
  {id:"esmail_alsallom", n:"Esmail Alsallom", t:2, p:52, s:"utilities", roles:[
    ["acwa","Board Member","board","v"]]},
  {id:"abdullah_abduljabbar", n:"Abdullah Abduljabbar", t:2, p:52, s:"utilities", roles:[
    ["snb_capital","Chairman","board","v"],
    ["sanabil","Chief Executive Officer","executive","v"],
    ["acwa","Board Member","board","v"]]},
  {id:"sheila_khama", n:"Sheila Khama", t:2, p:52, s:"utilities", roles:[
    ["acwa","Board Member (Independent)","board","v"]]},
  {id:"liming_chen", n:"Liming Chen", t:2, p:52, s:"utilities", roles:[
    ["acwa","Board Member (Independent)","board","v"]]},
  {id:"najm_abdullah_al", n:"Najm Abdullah Al-Zaid", t:2, p:62, s:"utilities", roles:[
    ["sec","Chairman","board","v"]]},
  {id:"raed_al_rayes", n:"Raed Al-Rayes", t:2, p:62, s:"utilities", roles:[
    ["sec","Vice Chairman","board","v"]]},
  {id:"walid_shukri", n:"Walid Shukri", t:2, p:52, s:"utilities", roles:[
    ["sec","Board Member","board","v"]]},
  {id:"scott_prochazka", n:"Scott Prochazka", t:2, p:52, s:"utilities", roles:[
    ["sec","Board Member","board","v"]]},
  {id:"abdulaziz_al_naim", n:"Abdulaziz Al-Naim", t:2, p:52, s:"utilities", roles:[
    ["sec","Board Member","board","v"]]},
  {id:"cheong_seung_il", n:"Cheong Seung-il", t:2, p:52, s:"utilities", roles:[
    ["sec","Board Member","board","v"]]},
  {id:"khalid_al_rowais", n:"Khalid Al-Rowais", t:2, p:52, s:"utilities", roles:[
    ["sec","Board Member","board","v"]]},
  {id:"mohammed_owayedh", n:"Mohammed Owayedh", t:2, p:52, s:"utilities", roles:[
    ["sec","Board Member","board","v"]]},
  {id:"mohammed_al_balaihed", n:"Mohammed Al-Balaihed", t:2, p:52, s:"utilities", roles:[
    ["nwc","Board Member","board","v"],
    ["sec","Board Member","board","v"]]},
  {id:"khalid_bin_hamad", n:"Khalid bin Hamad Al-Ghonon", t:2, p:58, s:"utilities", roles:[
    ["sec","Chief Executive Officer","executive","v"]]},
  {id:"nayef_bin_sultan", n:"Nayef bin Sultan bin Mohammed bin Saud Al Kabeer", t:2, p:62, s:"consumer_stap", roles:[
    ["almarai","Chairman","board","v"]]},
  {id:"sulaiman_bin_abdulkadir", n:"Sulaiman bin Abdulkadir Almuhaidib", t:2, p:62, s:"consumer_stap", roles:[
    ["almarai","Vice Chairman","board","v"]]},
  {id:"abdulrahman_abdulmohsen_al", n:"Abdulrahman Abdulmohsen Al Fadley", t:2, p:52, s:"consumer_stap", roles:[
    ["adf","Chairman of the Board","board","v"],
    ["sago","Chairman of the Board","board","v"],
    ["nwc","Chairman of the Board (Minister of Environment","board","v"],
    ["swa","Board Chairman (Minister of Environment, Water and Agriculture)","board","v"],
    ["salic","Chairman of the Board","board","v"],
    ["enowa","Chairman","board","ns"],
    ["almarai","Board Member","board","v"],
    ["redsea","Board Member","board","v"]]},
  {id:"saud_bin_sultan", n:"Saud bin Sultan bin Mohammed bin Saud Al Kabeer", t:2, p:52, s:"consumer_stap", roles:[
    ["almarai","Board Member","board","v"]]},
  {id:"georges_schorderet", n:"Georges Schorderet", t:2, p:52, s:"consumer_stap", roles:[
    ["almarai","Board Member","board","v"]]},
  {id:"ammar_bin_abdulwahid", n:"Ammar bin Abdulwahid Alkhudairy", t:2, p:52, s:"consumer_stap", roles:[
    ["almarai","Board Member","board","v"]]},
  {id:"salman_bin_abdelmuhsin", n:"Salman bin Abdelmuhsin Alsudeary", t:2, p:52, s:"consumer_stap", roles:[
    ["almarai","Board Member","board","v"]]},
  {id:"sulaiman_alrumaih", n:"Sulaiman Alrumaih", t:2, p:52, s:"consumer_stap", roles:[
    ["salic","Group Chief Executive Officer","executive","v"],
    ["almarai","Board Member","board","v"]]},
  {id:"bader_bin_abdullah", n:"Bader bin Abdullah Al Issa", t:2, p:52, s:"consumer_stap", roles:[
    ["assila_investments","Chief Executive Officer","executive","v"],
    ["almarai","Board Member","board","v"]]},
  {id:"hosam_ali_alqurashi", n:"Hosam Ali Alqurashi", t:2, p:52, s:"consumer_stap", roles:[
    ["almarai","Board Member","board","v"]]},
  {id:"waleed_khalid_fatani", n:"Waleed Khalid Fatani", t:2, p:52, s:"consumer_stap", roles:[
    ["riyad_capital","Chairman of the Board and Chairman of the Executive Committee","board","v"],
    ["lst_6002","Vice Chairman","board","ns"],
    ["almarai","Board Member","board","v"]]},
  {id:"mohammed_mansour_almousa", n:"Mohammed Mansour Almousa", t:2, p:52, s:"consumer_stap", roles:[
    ["salic","Chief International Investment Officer","executive","v"],
    ["almarai","Board Member","board","v"]]},
  {id:"sulaiman_abdulrahman_algwaiz", n:"Sulaiman Abdulrahman Algwaiz", t:2, p:62, s:"finance", roles:[
    ["mobily","Chairman of the Board (Non-Executive)","board","v"],
    ["sab","Vice Chairman","board","v"]]},
  {id:"tony_cripps", n:"Tony Cripps", t:2, p:60, s:"finance", roles:[
    ["sab","Director, CEO & Managing Director","board","v"]]},
  {id:"stuart_gulliver", n:"Stuart Gulliver", t:2, p:52, s:"finance", roles:[
    ["sab","Board Member","board","ns"]]},
  {id:"mohammed_al_omran", n:"Mohammed Al-Omran", t:2, p:52, s:"finance", roles:[
    ["tdf","Vice Chairman of the Board","board","v"],
    ["sab","Board Member","board","ns"]]},
  {id:"surendra_rosha", n:"Surendra Rosha", t:2, p:52, s:"finance", roles:[
    ["sab","Board Member","board","ns"]]},
  {id:"samir_assaf", n:"Samir Assaf", t:2, p:52, s:"finance", roles:[
    ["sab","Board Member","board","ns"]]},
  {id:"khalid_bin_abdullah", n:"Khalid bin Abdullah Al-Molhem", t:2, p:52, s:"finance", roles:[
    ["lst_3092","Vice Chairman of the Board","board","v"],
    ["lst_4072","Director - Independent Non-Executive","board","v"],
    ["sab","Board Member","board","ns"]]},
  {id:"saad_abdulmuhsin_al", n:"Saad Abdulmuhsin Al-Fadly", t:2, p:62, s:"finance", roles:[
    ["sab","Deputy Chairman (GOSI representative)","board","ns"]]},
  {id:"lama_ghazzaoui", n:"Lama Ghazzaoui", t:2, p:58, s:"finance", roles:[
    ["sab","Group CFO","executive","ns"]]},
  {id:"ghada_al_jarbou", n:"Ghada Al Jarbou", t:2, p:58, s:"finance", roles:[
    ["gosi","Board Member (Expert in Mergers, Institutional Structures Design and Governance)","board","v"],
    ["sab","Chief Operating Officer","executive","ns"]]},
  {id:"nasir_k_al", n:"Nasir K. Al-Naimi", t:2, p:58, s:"energy", roles:[
    ["aramco","Upstream President","executive","v"]]},
  {id:"mohammed_y_al", n:"Mohammed Y. Al Qahtani", t:2, p:58, s:"energy", roles:[
    ["aramco","Downstream President","executive","v"]]},
  {id:"ziad_t_al", n:"Ziad T. Al-Murshed", t:2, p:58, s:"energy", roles:[
    ["aramco_digital","Board Director","board","v"],
    ["aramco","Executive Vice President & Chief Financial Officer","executive","v"]]},
  {id:"wail_a_al", n:"Wail A. Al Jaafari", t:2, p:58, s:"energy", roles:[
    ["aramco","Executive Vice President, Technical Services","executive","v"]]},
  {id:"nabeel_a_al", n:"Nabeel A. Al Mansour", t:2, p:58, s:"energy", roles:[
    ["aramco","Executive Vice President, General Counsel & Corporate Secretary","executive","v"]]},
  {id:"nabeel_a_al_b", n:"Nabeel A. Al-Jama'", t:2, p:58, s:"energy", roles:[
    ["jhah","Chairman of the Board","board","v"],
    ["aramco","Executive Vice President, Human Resources & Corporate Services","executive","v"]]},
  {id:"ashraf_a_al", n:"Ashraf A. Al Ghazzawi", t:2, p:58, s:"energy", roles:[
    ["sadara","Chairman","board","v"],
    ["aramco","Executive Vice President, Strategy & Corporate Development","executive","v"]]},
  {id:"ahmad_o_al", n:"Ahmad O. Al-Khowaiter", t:2, p:58, s:"energy", roles:[
    ["aramco","Executive Vice President, Technology & Innovation","executive","v"]]},
  {id:"abdul_hameed_a", n:"Abdul Hameed A. Al Dughaither", t:2, p:58, s:"energy", roles:[
    ["aramco","Business Line Executive Vice President, Exploration, Petroleum Engineering & Drilling","executive","v"]]},
  {id:"abdulkarim_a_al", n:"Abdulkarim A. Al Ghamdi", t:2, p:58, s:"energy", roles:[
    ["aramco","Business Line Executive Vice President, Gas","executive","v"]]},
  {id:"ibrahim_q_al", n:"Ibrahim Q. Al Buainain", t:2, p:58, s:"energy", roles:[
    ["lst_2380","Chairman","board","v"],
    ["aramco","Business Line Executive Vice President, Global Manufacturing","executive","v"]]},
  {id:"yasser_m_mufti", n:"Yasser M. Mufti", t:2, p:58, s:"energy", roles:[
    ["yasref","Chairman","board","v"],
    ["luberef","Chairman of the Board (non-executive; appointed 24 May 2026)","board","v"],
    ["aramco_trading","Board Member","board","v"],
    ["aramco","Business Line Executive Vice President, Products & Customers","executive","v"]]},
  {id:"mohammed_k_al", n:"Mohammed K. Al-Mulhim", t:2, p:58, s:"energy", roles:[
    ["aramco_trading","President & CEO","executive","v"],
    ["aramco","Senior Vice President, Aramco; President & CEO, Aramco Trading Company","executive","v"]]},
  {id:"sulaiman_m_ababtain", n:"Sulaiman M. Ababtain", t:2, p:58, s:"energy", roles:[
    ["aramco","Senior Vice President, Aramco (leading SOFON Holding)","executive","v"]]},
  {id:"yahya_a_abu", n:"Yahya A. Abu Shal", t:2, p:58, s:"energy", roles:[
    ["satorp","Board Member","board","v"],
    ["aramco","Senior Vice President, Aramco","executive","v"]]},
  {id:"meshari_m_alshaikhmubarak", n:"Meshari M. Alshaikhmubarak", t:2, p:62, s:"energy", roles:[
    ["aramco","Senior Vice President, Office of the Chairman","executive","v"]]},
  {id:"abdullah_s_al", n:"Abdullah S. Al-Suwailem", t:2, p:58, s:"energy", roles:[
    ["luberef","Member of the Project Execution Committee","board","v"],
    ["satorp","President and CEO","executive","v"],
    ["lst_2380","Board Member","board","v"],
    ["aramco","Senior Vice President, Aramco; President & CEO, SATORP","executive","v"]]},
  {id:"ernesto_occhiello", n:"Ernesto Occhiello", t:2, p:58, s:"materials", roles:[
    ["sabic","Executive Vice President, T&I and Sustainability","executive","v"]]},
  {id:"abdulaziz_al_oudan", n:"Abdulaziz Al-Oudan", t:2, p:58, s:"materials", roles:[
    ["sabic","Executive Vice President, Shared Services","executive","v"]]},
  {id:"ahmed_al_shaikh", n:"Ahmed Al-Shaikh", t:2, p:58, s:"materials", roles:[
    ["sabic","Executive Vice President, Engineering & Project Management","executive","v"]]},
  {id:"abdulrahman_shamsaddin", n:"Abdulrahman Shamsaddin", t:2, p:58, s:"materials", roles:[
    ["yanpet","Chairman of the Board","board","v"],
    ["sabic","Executive Vice President, Petrochemicals","executive","v"]]},
  {id:"nawaf_al_anazi", n:"Nawaf Al-Anazi", t:2, p:58, s:"materials", roles:[
    ["sabic","Executive Vice President (Acting), Manufacturing","executive","v"]]},
  {id:"ali_ahmed_al", n:"Ali Ahmed Al Ghamdi", t:2, p:58, s:"materials", roles:[
    ["sabic","Executive Vice President (Acting), Corporate Human Resources","executive","v"]]},
  {id:"fahad_m_al", n:"Fahad M. Al-Battar", t:2, p:60, s:"materials", roles:[
    ["sabic_agri_nutr","Chief Executive Officer","executive","ns"],
    ["sabic","Chief Executive Officer, SABIC Agri-Nutrients Company","executive","v"]]},
  {id:"olivier_gerard_thorel", n:"Olivier Gerard Thorel", t:2, p:58, s:"materials", roles:[
    ["sabic","Executive Vice President, Chemicals SBU","executive","v"]]},
  {id:"nader_ibrahim_al", n:"Nader Ibrahim Al-Wehibi", t:2, p:62, s:"materials", roles:[
    ["sabic","Member of the Board of Directors; Chairman, Audit Committee","board","v"]]},
  {id:"ameen_fahad_alshiddi", n:"Ameen Fahad Alshiddi", t:2, p:58, s:"comm", roles:[
    ["tawal","Chairman of the Board","board","v"],
    ["stc","Group Chief Financial Officer","executive","v"]]},
  {id:"faisal_saeed_alsaber", n:"Faisal Saeed Alsaber", t:2, p:58, s:"comm", roles:[
    ["stc","Group Chief Commercial Officer","executive","v"]]},
  {id:"riyadh_saeed_muawad", n:"Riyadh Saeed Muawad", t:2, p:58, s:"comm", roles:[
    ["iot_squared","Chairman","board","v"],
    ["solutions_by_stc","Chairman of the Board","board","v"],
    ["sirar_by_stc","Chairman of the Board","board","v"],
    ["stc","Group Chief Business Officer","executive","v"]]},
  {id:"mohammed_abdullah_alabbadi", n:"Mohammed Abdullah Alabbadi", t:2, p:58, s:"comm", roles:[
    ["center3","Chairman of the Board of Directors","board","v"],
    ["stc","Group Chief Carrier & Wholesale Officer","executive","v"]]},
  {id:"moaeed_alsaloom", n:"Moaeed Alsaloom", t:2, p:58, s:"comm", roles:[
    ["matarat","Board Member","board","v"],
    ["stc","Group Chief New Markets Officer","executive","v"]]},
  {id:"tariq_saud_alhuzaimi", n:"Tariq Saud Alhuzaimi", t:2, p:58, s:"comm", roles:[
    ["stc","Group Chief Technology Officer","executive","v"]]},
  {id:"abdullah_abdulrahman_alkanhl", n:"Abdullah Abdulrahman Alkanhl", t:2, p:58, s:"comm", roles:[
    ["stc","Group Chief Strategy Officer","executive","v"]]},
  {id:"ahmad_musfer_alghamdi", n:"Ahmad Musfer Alghamdi", t:2, p:58, s:"comm", roles:[
    ["stc","Group Chief Human Resources Officer","executive","v"]]},
  {id:"motaz_alangari", n:"Motaz Alangari", t:2, p:58, s:"comm", roles:[
    ["tawal","Chief Financial Officer","executive","v"],
    ["stc","Group Chief Investment Officer","executive","v"]]},
  {id:"abdullah_sail_alanizi", n:"Abdullah Sail Alanizi", t:2, p:58, s:"comm", roles:[
    ["stc","Group Chief Internal Audit Officer","executive","v"]]},
  {id:"mathad_faisal_alajmi", n:"Mathad Faisal Alajmi", t:2, p:58, s:"comm", roles:[
    ["tawal","Vice President of Corporate Finance","executive","v"],
    ["stc","Group Chief Legal and Risk Officer and General Counsel","executive","v"]]},
  {id:"emad_aoudah_alaoudah", n:"Emad Aoudah Alaoudah", t:2, p:58, s:"comm", roles:[
    ["stc","Group Chief Shared Services Officer","executive","v"]]},
  {id:"amir_abdulaziz_algibreen", n:"Amir Abdulaziz Algibreen", t:2, p:58, s:"comm", roles:[
    ["stc","Group Chief Regulatory and Compliance Officer","executive","v"]]},
  {id:"ibrahim_alsuwail", n:"Ibrahim Alsuwail", t:2, p:58, s:"comm", roles:[
    ["iot_squared","Board Member","board","v"],
    ["center3","Board Member","board","v"],
    ["stc","Group Chief of Staff","executive","v"]]},
  {id:"omer_abdullah_alnomany", n:"Omer Abdullah Alnomany", t:2, p:60, s:"comm", roles:[
    ["stc","Chief Executive Officer, solutions by stc","executive","v"]]},
  {id:"saleh_ibrahim_almutawa", n:"Saleh Ibrahim Almutawa", t:2, p:62, s:"comm", roles:[
    ["stc_bank","Board Chairman","board","v"]]},
  {id:"mazin_bin_abdulrazzaq", n:"Mazin bin Abdulrazzaq AlRomaih", t:2, p:62, s:"finance", roles:[
    ["kfshrc","Chairman of the Board","board","v"],
    ["tadawul","Chairman of the Board of Directors","board","v"]]},
  {id:"yazeed_abdulrahman_ibrahim", n:"Yazeed Abdulrahman Ibrahim Al Humaid", t:2, p:62, s:"finance", roles:[
    ["tadawul","Vice-Chairman of the Board of Directors","board","v"]]},
  {id:"rania_mahmoud_nashar", n:"Rania Mahmoud Nashar", t:2, p:52, s:"finance", roles:[
    ["tadawul","Member of the Board of Directors","board","v"]]},
  {id:"olayan_m_alwetaid", n:"Olayan M. Alwetaid", t:2, p:52, s:"finance", roles:[
    ["tadawul","Member of the Board of Directors","board","v"]]},
  {id:"sabty_sulaiman_al", n:"Sabty Sulaiman Al-Sabty", t:2, p:52, s:"finance", roles:[
    ["snb_capital","Independent Member","board","v"],
    ["jeddah_central","Board Member (ZATCA Board Member)","board","v"],
    ["tadawul","Member of the Board of Directors","board","v"]]},
  {id:"xavier_r_rolet", n:"Xavier R. Rolet", t:2, p:52, s:"finance", roles:[
    ["tadawul","Member of the Board of Directors","board","v"]]},
  {id:"abdullah_fahad_alabduljabbar", n:"Abdullah Fahad AlAbduljabbar", t:2, p:52, s:"finance", roles:[
    ["tadawul","Member of the Board of Directors","board","v"]]},
  {id:"mohammed_saeed_alshammasi", n:"Mohammed Saeed AlShammasi", t:2, p:52, s:"finance", roles:[
    ["tadawul","Member of the Board of Directors","board","v"]]},
  {id:"abdulaziz_abalkhail", n:"Abdulaziz Abalkhail", t:2, p:58, s:"finance", roles:[
    ["tadawul","Group Chief Internal Audit Officer","executive","v"]]},
  {id:"abdullah_al_elshaikh", n:"Abdullah Al Elshaikh", t:2, p:58, s:"finance", roles:[
    ["tadawul","Group Chief Legal Officer","executive","v"]]},
  {id:"alhasan_ashram", n:"AlHasan Ashram", t:2, p:58, s:"finance", roles:[
    ["tadawul","Group Chief Operations Officer","executive","v"]]},
  {id:"khalid_al_gheriri", n:"Khalid Al Gheriri", t:2, p:58, s:"finance", roles:[
    ["tadawul","Group Chief Regulatory Oversight & Authorization Officer","executive","v"]]},
  {id:"lee_hodgkinson", n:"Lee Hodgkinson", t:2, p:58, s:"finance", roles:[
    ["tadawul","Group Chief Strategy Officer","executive","v"]]},
  {id:"maha_al_besher", n:"Maha Al Besher", t:2, p:58, s:"finance", roles:[
    ["tadawul","Group Chief Human Resources Officer","executive","v"]]},
  {id:"nayef_saleh_al", n:"Nayef Saleh Al Athel", t:2, p:58, s:"finance", roles:[
    ["tadawul","Group Chief Sales and Marketing Officer","executive","v"]]},
  {id:"shahrukh_qureshi", n:"Shahrukh Qureshi", t:2, p:58, s:"finance", roles:[
    ["tadawul","Group Chief Financial Officer","executive","v"]]},
  {id:"yazeed_hamad_al", n:"Yazeed Hamad Al Eidi", t:2, p:58, s:"finance", roles:[
    ["tadawul","Group Chief Risk & Security Officer","executive","v"]]},
  {id:"khalid_bin_salem", n:"Khalid bin Salem AlGhamdi", t:2, p:60, s:"utilities", roles:[
    ["sec","Chief Executive Officer","executive","v"]]},
  {id:"abdulaziz_al_muhaiza", n:"Abdulaziz Al-Muhaiza", t:2, p:58, s:"utilities", roles:[
    ["sec","Executive Vice President & Group Chief Financial Officer","executive","v"]]},
  {id:"manish_manchandya", n:"Manish Manchandya", t:2, p:58, s:"utilities", roles:[
    ["sec","Executive Vice President Strategic Planning and Chief Investment Officer","executive","v"]]},
  {id:"ibrahim_mohammed_i", n:"Ibrahim Mohammed I Alkhenizan", t:2, p:58, s:"utilities", roles:[
    ["sec","Executive Vice President, Distribution & Customer Services","executive","v"]]},
  {id:"abdulkarim_bin_abdulaziz", n:"Abdulkarim bin Abdulaziz Al-Rasheed", t:2, p:58, s:"utilities", roles:[
    ["sec","Executive Vice President Human Resources and Corporate Services","executive","v"]]},
  {id:"abdullah_mubarak_alsubaii", n:"Abdullah Mubarak AlSubaii", t:2, p:58, s:"utilities", roles:[
    ["sec","Vice President, Network Operation (National Grid SA)","executive","v"]]},
  {id:"rashid_abdullah_al", n:"Rashid Abdullah Al-Shehri", t:2, p:58, s:"utilities", roles:[
    ["sec","Vice President, Maintenance (National Grid SA)","executive","v"]]},
  {id:"ahmed_saleh_al", n:"Ahmed Saleh Al-Zahrani", t:2, p:58, s:"utilities", roles:[
    ["sec","Vice President, System Planning (National Grid SA)","executive","v"]]},
  {id:"mohammed_saleh_m", n:"Mohammed Saleh M Alotaibi", t:2, p:58, s:"utilities", roles:[
    ["sec","Vice President, Network Operation (National Grid SA)","executive","v"]]},
  {id:"turqi_a_al", n:"Turqi A. Al-Nowaiser", t:2, p:58, s:"sovereign", roles:[
    ["lucid","Chairman of the Board","board","v"],
    ["site","Board Member (representing PIF)","board","v"],
    ["manara_minerals","Chairman of the Board","board","v"],
    ["pif","Deputy Governor, Head of International Investments Division and Acting Head of Shared Services Division","executive","v"]]},
  {id:"saad_alkroud", n:"Saad Alkroud", t:2, p:46, s:"sovereign", roles:[
    ["gulf_coast_dev","Chairman","board","ns"],
    ["lst_3050","Chairman","board","v"],
    ["lst_1150","Vice Chairman of the Board (also Chief of Staff","executive","ns"],
    ["qiddiya_investment","Board Member","board","v"],
    ["kafd","Chairman of the Board of Directors","board","v"],
    ["kfshrc","Board Member","board","v"],
    ["qiddiya","Board Member","board","v"],
    ["pif","Head of Local Real Estate Investments Division","executive","v"]]},
  {id:"yasir_a_alsalman", n:"Yasir A. AlSalman", t:2, p:58, s:"sovereign", roles:[
    ["kafd","Vice Chairman","board","v"],
    ["tawal","Chief Transformation Officer","executive","v"],
    ["sami","Board Member","board","v"],
    ["pif","Chief Financial Officer and Head of Finance Division and Acting Head of Global Capital Finance","executive","v"]]},
  {id:"bander_a_mogren", n:"Bander A. Mogren", t:2, p:58, s:"sovereign", roles:[
    ["kafd","Board Member","board","v"],
    ["pif","Advisor to His Excellency the Governor","executive","v"]]},
  {id:"rania_nashar", n:"Rania Nashar", t:2, p:46, s:"sovereign", roles:[
    ["pif","Head of Compliance & Governance Division","executive","v"]]},
  {id:"maram_al_johani", n:"Maram Al Johani", t:2, p:58, s:"sovereign", roles:[
    ["pif","Chief of Staff and Secretary General to the Board and Board Committees","executive","v"]]},
  {id:"kevin_foster", n:"Kevin Foster", t:2, p:46, s:"sovereign", roles:[
    ["pif","Head of Corporate Affairs Division","executive","v"]]},
  {id:"jerry_todd", n:"Jerry Todd", t:2, p:46, s:"sovereign", roles:[
    ["pif","Head of National Development Division and Acting Head of Investment Strategy and Economic Insights Division","executive","v"]]},
  {id:"mike_cheng", n:"Mike Cheng", t:2, p:46, s:"sovereign", roles:[
    ["pif","Head of Internal Audit Division","executive","v"]]},
  {id:"feta_zabeli", n:"Feta Zabeli", t:2, p:46, s:"sovereign", roles:[
    ["pif","Head of Risk Division","executive","v"]]},
  {id:"rayan_fayez", n:"Rayan Fayez", t:2, p:60, s:"realestate", roles:[
    ["alula_dev","Vice Chairman & Board Member","board","v"],
    ["neom","Deputy CEO","executive","v"]]},
  {id:"jassir_al_jassir", n:"Jassir Al-Jassir", t:2, p:58, s:"realestate", roles:[
    ["neom","Chief Governance, Risk and Compliance Officer","executive","v"]]},
  {id:"dr_manar_al", n:"Dr Manar Al Moneef", t:2, p:58, s:"realestate", roles:[
    ["neom","Chief Investment Officer","executive","v"]]},
  {id:"dr_mahmoud_alyamani", n:"Dr Mahmoud Alyamani", t:2, p:58, s:"realestate", roles:[
    ["neom","Health and Wellbeing Sector Head","executive","v"]]},
  {id:"nader_ashoor", n:"Nader Ashoor", t:2, p:58, s:"realestate", roles:[
    ["lst_8210","Board Member","board","v"],
    ["neom","Chief Financial and Strategy Officer","executive","v"]]},
  {id:"denis_hickey", n:"Denis Hickey", t:2, p:58, s:"realestate", roles:[
    ["neom","Chief Development Officer","executive","v"]]},
  {id:"dr_paul_marshall", n:"Dr Paul Marshall", t:2, p:46, s:"realestate", roles:[
    ["neom","Head of Nature Region","executive","v"]]},
  {id:"majid_mufti", n:"Majid Mufti", t:2, p:60, s:"realestate", roles:[
    ["nif","NEOM Investment Fund CEO","executive","v"],
    ["neom","NEOM Investment Fund CEO","executive","v"]]},
  {id:"vishal_wanchoo", n:"Vishal Wanchoo", t:2, p:60, s:"realestate", roles:[
    ["neom","OXAGON CEO","executive","v"]]},
  {id:"michael_k_young", n:"Michael K. Young", t:2, p:58, s:"realestate", roles:[
    ["neom","Chancellor of the NEOM Education, Research, and Innovation sector","executive","v"]]},
  {id:"wesam_y_alghamdi", n:"Wesam Y. Alghamdi", t:2, p:60, s:"realestate", roles:[
    ["neom_green_h2","CEO","executive","ns"],
    ["neom","CEO of NEOM Green Hydrogen Company","executive","v"]]},
  {id:"gilberto_antoniazzi", n:"Gilberto Antoniazzi", t:2, p:58, s:"materials", roles:[
    ["maaden","Executive Vice President and Chief Financial Officer","executive","v"]]},
  {id:"hassan_madani_m", n:"Hassan Madani M. AlAli", t:2, p:58, s:"materials", roles:[
    ["mwspc","Chairman, Board of Managers","board","v"],
    ["maaden","Executive Vice President, Phosphate Business Unit","executive","v"]]},
  {id:"ahmad_al_alshaikh", n:"Ahmad Al-AlShaikh", t:2, p:58, s:"materials", roles:[
    ["lst_3040","Vice Chairman","board","v"],
    ["maaden","Executive Vice President, Aluminum Business Unit","executive","v"]]},
  {id:"jim_north", n:"Jim North", t:2, p:58, s:"materials", roles:[
    ["maaden","Executive Vice President, Gold & Growth Metals","executive","v"]]},
  {id:"dr_darryl_clark", n:"Dr. Darryl Clark", t:2, p:58, s:"materials", roles:[
    ["maaden","Executive Vice President, Exploration & Resource Development","executive","v"]]},
  {id:"abdulrahman_as_sadlan", n:"Abdulrahman As-Sadlan", t:2, p:58, s:"materials", roles:[
    ["maaden","Senior Vice President, Project Development & Engineering","executive","v"]]},
  {id:"donovan_waller", n:"Donovan Waller", t:2, p:58, s:"materials", roles:[
    ["maaden","Chief Technology Officer (Technology & Innovation)","executive","v"]]},
  {id:"mohammed_marwahi", n:"Mohammed Marwahi", t:2, p:58, s:"materials", roles:[
    ["mwspc","Board Member, Board of Managers","board","v"],
    ["maaden","Chief Strategy & Corporate Affairs Officer","executive","v"]]},
  {id:"assaf_alquraishi", n:"Assaf AlQuraishi", t:2, p:58, s:"materials", roles:[
    ["maaden","Chief Human Resources Officer","executive","v"]]},
  {id:"mashael_alshebaiky", n:"Mashael Alshebaiky", t:2, p:58, s:"materials", roles:[
    ["maaden","Chief Legal Officer","executive","v"]]},
  {id:"abdullah_al_osaimi", n:"Abdullah Al Osaimi", t:2, p:46, s:"materials", roles:[
    ["maaden","EVP, Safety and Business Support","executive","v"]]},
  {id:"tariq_amro", n:"Tariq Amro", t:2, p:58, s:"materials", roles:[
    ["maaden","Chief Audit Executive","executive","v"]]},
  {id:"effat_s_badeeb", n:"Effat S. Badeeb", t:2, p:58, s:"materials", roles:[
    ["maaden","Senior Vice President, Board Secretary & Corporate Governance","executive","v"]]},
  {id:"dr_samir_j", n:"Dr. Samir J Serhan", t:2, p:60, s:"utilities", roles:[
    ["acwa","Chief Executive Officer","executive","v"]]},
  {id:"abdulhameed_al_muhaidib", n:"Abdulhameed Al Muhaidib", t:2, p:58, s:"utilities", roles:[
    ["acwa","Chief Financial Officer (–Dec 2026)","executive","ns","former:until Dec 2026"],
    ["acwa","President, Saudi Arabia and Middle East","executive","ns"]]},
  {id:"atanu_das", n:"Atanu Das", t:2, p:58, s:"utilities", roles:[
    ["acwa","Group Chief Financial Officer","executive","ns"]]},
  {id:"faisal_jadu", n:"Faisal Jadu", t:2, p:58, s:"utilities", roles:[
    ["nwc","Board Member (Independent)","board","v"],
    ["acwa","Chief People and Culture Officer","executive","v"]]},
  {id:"tahir_mahmood", n:"Tahir Mahmood", t:2, p:58, s:"utilities", roles:[
    ["acwa","Chief Risk Officer","executive","v"]]},
  {id:"furqan_kamlani", n:"Furqan Kamlani", t:2, p:58, s:"utilities", roles:[
    ["acwa","Chief Audit Officer","executive","v"]]},
  {id:"shahnaz_yusof", n:"Shahnaz Yusof", t:2, p:58, s:"utilities", roles:[
    ["acwa","Chief Legal & Governance Officer","executive","v"]]},
  {id:"riad_sadikhov", n:"Riad Sadikhov", t:2, p:58, s:"utilities", roles:[
    ["acwa","Chief Health Safety Security & Environment Officer","executive","v"]]},
  {id:"matthew_york", n:"Matthew York", t:2, p:58, s:"utilities", roles:[
    ["acwa","President ACWA Operations","executive","v"]]},
  {id:"yasir_mahmoud", n:"Yasir Mahmoud", t:2, p:58, s:"utilities", roles:[
    ["acwa","Executive Vice President Water Global Product Line","executive","v"]]},
  {id:"driss_berraho", n:"Driss Berraho", t:2, p:58, s:"utilities", roles:[
    ["acwa","Executive Vice President Global Green Hydrogen Product Line","executive","v"]]},
  {id:"alfons_juan", n:"Alfons Juan", t:2, p:58, s:"utilities", roles:[
    ["acwa","Executive Vice President Project Delivery","executive","v"]]},
  {id:"abdulrahman_abdullah_al", n:"Abdulrahman Abdullah Al-Fadda", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Financial Officer","executive","v"]]},
  {id:"abdullah_saleh_al", n:"Abdullah Saleh Al-Omari", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Operating Officer","executive","v"]]},
  {id:"ahmed_saleh_al_b", n:"Ahmed Saleh Al-Sudais", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Human Resources Officer","executive","v"]]},
  {id:"majed_saleh_al", n:"Majed Saleh Al-Rajhi", t:2, p:46, s:"finance", roles:[
    ["rajhi_invest","Board Member","board","v"],
    ["alrajhi","General Manager Retail Banking","executive","v"]]},
  {id:"hussein_talal_bayari", n:"Hussein Talal Bayari", t:2, p:46, s:"finance", roles:[
    ["alrajhi","General Manager Corporate Banking Group","executive","v"]]},
  {id:"abdulrahman_al_ajaji", n:"Abdulrahman Al-Ajaji", t:2, p:46, s:"finance", roles:[
    ["alrajhi","General Manager Treasury Group","executive","v"]]},
  {id:"saed_basheer_basseet", n:"Saed Basheer Basseet", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Marketing and Customer Experience Officer","executive","v"]]},
  {id:"faisal_abdullah_al", n:"Faisal Abdullah Al-Sheref", t:2, p:46, s:"finance", roles:[
    ["alrajhi","General Manager Sharia","executive","v"]]},
  {id:"hamad_ibrahim_al", n:"Hamad Ibrahim Al-Washmi", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Compliance Officer","executive","v"]]},
  {id:"thamer_abdullah_al", n:"Thamer Abdullah Al-Humud", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Governance and Legal Officer","executive","v"]]},
  {id:"dhary_mohali_al", n:"Dhary Mohali Al-Shammry", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Internal Auditor","executive","v"]]},
  {id:"abid_shakeel", n:"Abid Shakeel", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Strategy Officer","executive","v"]]},
  {id:"turki_mohammed_al", n:"Turki Mohammed Al-Dhfayan", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Strategic Projects and Acting Chief Digital Officer","executive","v"]]},
  {id:"salim_hamad_musallam", n:"Salim Hamad Musallam", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Credit Officer","executive","v"]]},
  {id:"hani_abdullah_al", n:"Hani Abdullah Al Meghem", t:2, p:58, s:"finance", roles:[
    ["alrajhi","Chief Private Banking Officer","executive","v"]]},
  {id:"fawaz_abdullah_al", n:"Fawaz Abdullah Al Thumairi", t:2, p:58, s:"finance", roles:[
    ["snb","Head Treasury Business Group","executive","v"]]},
  {id:"wael_abdulaziz_raies", n:"Wael Abdulaziz Raies", t:2, p:58, s:"finance", roles:[
    ["snb","Head Group Strategy and Innovation","executive","v"]]},
  {id:"saleh_mohammed_saleh", n:"Saleh Mohammed Saleh", t:2, p:58, s:"finance", roles:[
    ["snb","Head Group Shared Services (Group Chief Operating Officer)","executive","v"]]},
  {id:"hasan_faisal_hammad", n:"Hasan Faisal Hammad", t:2, p:58, s:"finance", roles:[
    ["snb","Group Chief Human Resources Officer","executive","v"]]},
  {id:"waleed_hassan_abdulshakoor", n:"Waleed Hassan Abdulshakoor", t:2, p:58, s:"finance", roles:[
    ["snb","Group Chief Legal Counsel","executive","v"]]},
  {id:"abdulaziz_fahed_al", n:"Abdulaziz Fahed Al Fayez", t:2, p:58, s:"finance", roles:[
    ["snb","Group Chief Risk Officer","executive","v"]]},
  {id:"fuad_abdullah_alharbi", n:"Fuad Abdullah Alharbi", t:2, p:58, s:"finance", roles:[
    ["snb","Group Chief Compliance Officer","executive","v"]]},
  {id:"ali_mushabbab_alqahtani", n:"Ali Mushabbab Alqahtani", t:2, p:58, s:"finance", roles:[
    ["snb","Group Chief Audit Officer","executive","v"]]},
  {id:"nasser_sulaiman_al", n:"Nasser Sulaiman Al Fraih", t:2, p:58, s:"finance", roles:[
    ["snb","Head Corporate Business Group","executive","v"]]},
  {id:"saud_abdulaziz_bajbair", n:"Saud Abdulaziz Bajbair", t:2, p:58, s:"finance", roles:[
    ["snb_capital","Vice Chairman","board","v"],
    ["snb","Head Retail Business Group","executive","v"]]},
  {id:"eng_abdullah_mohammed", n:"Eng. Abdullah Mohammed Al-Issa", t:2, p:62, s:"finance", roles:[
    ["assila_investments","Chairman of the Board","board","v"],
    ["mobily","Independent Vice Chairman","board","v"],
    ["alpha_capital","Board Member","board","v"],
    ["lst_1010","Chairman of the Board","board","v"]]},
  {id:"eng_mutaz_kusai", n:"Eng. Mutaz Kusai AlAzzawi", t:2, p:62, s:"finance", roles:[
    ["lst_3010","Chairman","board","ns"],
    ["panda_retail","Board Member","board","v"],
    ["lst_1010","Vice-Chairman of the Board","board","v"]]},
  {id:"ibrahim_hassan_sharbatly", n:"Ibrahim Hassan Sharbatly", t:2, p:52, s:"finance", roles:[
    ["lst_1010","Board Member","board","v"]]},
  {id:"eng_abdulrahman_ismail", n:"Eng. Abdulrahman Ismail Tarabzouni", t:2, p:52, s:"finance", roles:[
    ["stv","Founder & Chief Executive Officer","executive","v"],
    ["lst_1010","Board Member","board","v"]]},
  {id:"eng_omar_hamad", n:"Eng. Omar Hamad Al-Madhi", t:2, p:52, s:"finance", roles:[
    ["lst_1010","Board Member","board","v"]]},
  {id:"mona_mohammed_al", n:"Mona Mohammed Al-Tawil", t:2, p:52, s:"finance", roles:[
    ["lst_1010","Board Member","board","v"]]},
  {id:"hani_abdullah_al_b", n:"Hani Abdullah Al-Jehani", t:2, p:52, s:"finance", roles:[
    ["lst_1010","Board Member","board","v"]]},
  {id:"dr_mansoor_al", n:"Dr. Mansoor Al-Mansoor", t:2, p:52, s:"finance", roles:[
    ["lst_4072","Director - Independent Non-Executive","board","v"],
    ["lst_1010","Board Member","board","v"]]},
  {id:"yasir_abdullah_al", n:"Yasir Abdullah Al-Salman", t:2, p:52, s:"finance", roles:[
    ["lst_1010","Board Member","board","v"]]},
  {id:"nadir_s_al", n:"Nadir S Al-Koraya", t:2, p:60, s:"finance", roles:[
    ["riyad_capital","Board Member (also President and CEO, Riyad Bank)","board","v"],
    ["lst_1010","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_ali_al", n:"Abdullah Ali Al-Oraini", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Financial Officer","executive","v"]]},
  {id:"majed_hamdan_al", n:"Majed Hamdan Al-Ghamdi", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Wholesale Officer","executive","v"]]},
  {id:"omar_alsaffaf", n:"Omar AlSaffaf", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief of Retail Banking Officer","executive","v"]]},
  {id:"mohammed_abo_al", n:"Mohammed Abo Al-Naja", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Corporate Banking Officer","executive","v"]]},
  {id:"enji_ahmed_al", n:"Enji Ahmed Al-Ghazzawi", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Human Capital Officer","executive","v"]]},
  {id:"abdulaziz_abdullah_al", n:"Abdulaziz Abdullah Al-Askar", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Risk Officer","executive","v"]]},
  {id:"abdullah_saad_aljabr", n:"Abdullah Saad Aljabr", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Marketing and Customer Experience Officer","executive","v"]]},
  {id:"hanadi_abdulrahman_al", n:"Hanadi Abdulrahman Al-Sheikh", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Transformation Officer","executive","v"]]},
  {id:"houssam_humaidan_alhumaidan", n:"Houssam Humaidan Alhumaidan", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Compliance Officer","executive","v"]]},
  {id:"ahmed_rabie_al", n:"Ahmed Rabie Al-Rowaili", t:2, p:58, s:"finance", roles:[
    ["lst_1010","General Counsel","executive","v"]]},
  {id:"fawaz_naif_al", n:"Fawaz Naif Al-Kassar", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Internal Auditor","executive","v"]]},
  {id:"abdulmohsen_altwaijri", n:"Abdulmohsen Altwaijri", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Treasury & Investment Officer","executive","v"]]},
  {id:"abdulrahman_al_huthail", n:"Abdulrahman Al-Huthail", t:2, p:58, s:"finance", roles:[
    ["lst_1010","Chief Operating Officer","executive","v"]]},
  {id:"sulaiman_a_k", n:"Sulaiman A. K. Al-Muhaidib", t:2, p:62, s:"consumer_stap", roles:[
    ["panda_retail","Chairman of the Board","board","v"],
    ["al_muhaidib","Chairman","board","v"],
    ["lst_2050","Chairman","board","v"]]},
  {id:"bader_abdullah_alissa", n:"Bader Abdullah Alissa", t:2, p:62, s:"consumer_stap", roles:[
    ["panda_retail","Vice Chairman of the Board","board","v"],
    ["lst_2050","Vice Chairman of the Board","board","v"]]},
  {id:"ahmed_abdulrhman_al", n:"Ahmed Abdulrhman Al Humaidan", t:2, p:52, s:"consumer_stap", roles:[
    ["panda_retail","Board Member","board","v"],
    ["lst_2050","Board Member","board","v"]]},
  {id:"ahmed_waza_al", n:"Ahmed Waza Al Qahtani", t:2, p:52, s:"consumer_stap", roles:[
    ["panda_retail","Board Member","board","v"],
    ["lst_2050","Board Member","board","v"]]},
  {id:"issam_majed_al", n:"Issam Majed Al-Muhaidib", t:2, p:52, s:"consumer_stap", roles:[
    ["panda_retail","Board Member","board","v"],
    ["lst_2050","Board Member","board","v"]]},
  {id:"waled_abdullah_al", n:"Waled Abdullah Al Ghreri", t:2, p:52, s:"consumer_stap", roles:[
    ["tarshid","Board Member and Chief Executive Officer, Tarshid (National Energy Services Company)","executive","v"],
    ["panda_retail","Board Member","board","v"],
    ["lst_2050","Board Member","board","v"]]},
  {id:"mutaz_qusai_alazzawi", n:"Mutaz Qusai AlAzzawi", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_2050","Board Member","board","v"]]},
  {id:"fahad_abdullah_alkassim", n:"Fahad Abdullah ALKassim", t:2, p:52, s:"consumer_stap", roles:[
    ["panda_retail","Board Member","board","v"],
    ["lst_2050","Board Member","board","v"]]},
  {id:"basel_mohammed_binjabr", n:"Basel Mohammed Binjabr", t:2, p:52, s:"consumer_stap", roles:[
    ["panda_retail","Board Member","board","v"],
    ["lst_2050","Board Member","board","v"]]},
  {id:"bader_hamad_al", n:"Bader Hamad Al-Rabiah", t:2, p:52, s:"consumer_stap", roles:[
    ["panda_retail","Board Member","board","v"],
    ["lst_2050","Board Member","board","v"]]},
  {id:"rakan_abdulaziz_al", n:"Rakan Abdulaziz Al Fadl", t:2, p:52, s:"consumer_stap", roles:[
    ["panda_retail","Board Member","board","v"],
    ["lst_2050","Board Member","board","v"]]},
  {id:"sameh_mahmoud_hassan", n:"Sameh Mahmoud Hassan", t:2, p:60, s:"consumer_stap", roles:[
    ["panda_retail","Group Chief Executive Officer","executive","v"],
    ["lst_2050","Group Chief Executive Officer","executive","v"]]},
  {id:"bander_talaat_hamooh", n:"Bander Talaat Hamooh", t:2, p:60, s:"consumer_stap", roles:[
    ["panda_retail","Chief Executive Officer - Panda Retail Company","executive","v"],
    ["lst_2050","CEO - Panda Retail Company (Retail Sector)","executive","v"]]},
  {id:"wajid_usman_khan", n:"Wajid Usman Khan", t:2, p:58, s:"consumer_stap", roles:[
    ["panda_retail","Group Chief Financial Officer","executive","v"],
    ["lst_2050","Group Chief Financial Officer","executive","v"]]},
  {id:"adeeb_ibrahim_moodi", n:"Adeeb Ibrahim Moodi", t:2, p:58, s:"consumer_stap", roles:[
    ["panda_retail","Chief Human Capital Officer","executive","v"],
    ["lst_2050","Chief Human Capital Officer","executive","v"]]},
  {id:"mohammad_nasr", n:"Mohammad Nasr", t:2, p:58, s:"consumer_stap", roles:[
    ["panda_retail","Chief Investment Officer","executive","v"],
    ["lst_2050","Chief Investment Officer","executive","v"]]},
  {id:"elnour_ali_saad", n:"Elnour Ali Saad", t:2, p:58, s:"consumer_stap", roles:[
    ["panda_retail","Chief Corporate Governance and Legal Affairs Officer & Group Board Secretary","executive","v"],
    ["lst_2050","Chief Corporate Governance and Legal Affairs Officer and Group Board Secretary","executive","v"]]},
  {id:"hazim_al_ahmadi", n:"Hazim Al Ahmadi", t:2, p:46, s:"consumer_stap", roles:[
    ["lst_2050","General Manager - Information Technology","executive","v"]]},
  {id:"sarah_jammaz_alsuhaimi", n:"Sarah Jammaz Alsuhaimi", t:2, p:62, s:"energy", roles:[
    ["lst_4030","Chairwoman","board","v"]]},
  {id:"abdulla_mohammed_alzamil", n:"Abdulla Mohammed Alzamil", t:2, p:62, s:"energy", roles:[
    ["lst_2240","Chairman (non-executive)","board","v"],
    ["zamil_steel","Chairman","board","ns"],
    ["saudi_global_ports","Chairman of the Board","board","v"],
    ["lst_4030","Vice Chairman","board","v"]]},
  {id:"ahmed_ali_alsubaey", n:"Ahmed Ali Alsubaey", t:2, p:60, s:"energy", roles:[
    ["hmmme","Chairman of the Board","board","v"],
    ["lst_4030","Chief Executive Officer & Board Member","executive","v"]]},
  {id:"saleh_abdullah_aldebasi", n:"Saleh Abdullah Aldebasi", t:2, p:52, s:"energy", roles:[
    ["lst_4030","Board Member","board","v"]]},
  {id:"said_abdullatif_alhadrami", n:"Said Abdullatif Alhadrami", t:2, p:52, s:"energy", roles:[
    ["lst_2250","Board Member","board","v"],
    ["lst_4030","Board Member","board","v"]]},
  {id:"ahmed_mohammed_alkhunaini", n:"Ahmed Mohammed Alkhunaini", t:2, p:52, s:"energy", roles:[
    ["lst_4030","Board Member","board","v"]]},
  {id:"mohammed_khalifa_almulhim", n:"Mohammed Khalifa Almulhim", t:2, p:52, s:"energy", roles:[
    ["lst_4030","Board Member","board","v"]]},
  {id:"yasser_suliman_aldawood", n:"Yasser Suliman Aldawood", t:2, p:52, s:"energy", roles:[
    ["lst_8313","Board Member","board","v"],
    ["lst_4030","Board Member","board","v"]]},
  {id:"baker_abdulrahman_almohana", n:"Baker Abdulrahman Almohana", t:2, p:52, s:"energy", roles:[
    ["lst_4030","Board Member","board","v"]]},
  {id:"wan_chee_foong", n:"Wan Chee Foong", t:2, p:52, s:"energy", roles:[
    ["lst_4030","Board Member","board","v"]]},
  {id:"hisham_al_nughaimish", n:"Hisham Al Nughaimish", t:2, p:58, s:"energy", roles:[
    ["lst_4030","President, Bahri Oil","executive","v"]]},
  {id:"faisal_al_husseini", n:"Faisal Al Husseini", t:2, p:58, s:"energy", roles:[
    ["lst_4030","President, Bahri Chemicals","executive","v"]]},
  {id:"khalid_alhammad", n:"Khalid Alhammad", t:2, p:58, s:"energy", roles:[
    ["lst_4030","President, Bahri Ship Management","executive","v"]]},
  {id:"mohammed_bin_battal", n:"Mohammed Bin Battal", t:2, p:58, s:"energy", roles:[
    ["lst_4030","Chief of Integrated Planning","executive","v"]]},
  {id:"mohit_sibal", n:"Mohit Sibal", t:2, p:58, s:"energy", roles:[
    ["lst_4030","President, Bahri Marine Services","executive","v"]]},
  {id:"basil_abulhamayel", n:"Basil Abulhamayel", t:2, p:58, s:"energy", roles:[
    ["lst_4030","Chief Financial Officer","executive","v"]]},
  {id:"hisham_al_khaldi", n:"Hisham Al-Khaldi", t:2, p:58, s:"energy", roles:[
    ["lst_4030","Chief Support Officer","executive","v"]]},
  {id:"motasim_alaskar", n:"Motasim Alaskar", t:2, p:58, s:"energy", roles:[
    ["lst_4030","Chief Internal Auditor","executive","v"]]},
  {id:"abdullah_almosa", n:"Abdullah AlMosa", t:2, p:58, s:"energy", roles:[
    ["lst_4030","General Legal Counsel & Board Secretary","executive","v"]]},
  {id:"alexandre_joseph", n:"Alexandre Joseph", t:2, p:58, s:"energy", roles:[
    ["lst_4030","Acting President, Bahri Integrated Logistics","executive","v"]]},
  {id:"abdullah_bin_eid", n:"Abdullah Bin Eid", t:2, p:58, s:"energy", roles:[
    ["lst_4030","Acting President, Bahri Dry Bulk","executive","v"]]},
  {id:"mazin_abdulrazzak_alromaih", n:"Mazin Abdulrazzak AlRomaih", t:2, p:62, s:"finance", roles:[
    ["lst_1050","Chairman","board","v"]]},
  {id:"talal_ibrahim_al", n:"Talal Ibrahim Al Maiman", t:2, p:62, s:"finance", roles:[
    ["lst_4264","Vice Chairman (Non-Executive)","board","v"],
    ["lst_1050","Vice Chairman","board","v"]]},
  {id:"abdulrahman_rashed_al", n:"Abdulrahman Rashed Al-Rashed", t:2, p:52, s:"finance", roles:[
    ["lst_1050","Board Member","board","v"]]},
  {id:"abdullatif_ahmed_al", n:"Abdullatif Ahmed Al Othman", t:2, p:52, s:"finance", roles:[
    ["lst_1050","Board Member","board","v"]]},
  {id:"khaled_omran_al", n:"Khaled Omran Al Omran", t:2, p:52, s:"finance", roles:[
    ["lst_1050","Board Member","board","v"]]},
  {id:"rayan_mohammad_fayez", n:"Rayan Mohammad Fayez", t:2, p:52, s:"finance", roles:[
    ["sports_boulevard","Board Member (Deputy CEO of NEOM)","board","v"],
    ["lst_1050","Board Member","board","v"]]},
  {id:"khalid_malik_al", n:"Khalid Malik Al Sharif", t:2, p:52, s:"finance", roles:[
    ["abdul_latif_jameel","CEO, Abdul Latif Jameel Finance","executive","v"],
    ["lst_1050","Board Member","board","v"]]},
  {id:"abdulaziz_mohammed_al", n:"Abdulaziz Mohammed Al Gudaimi", t:2, p:52, s:"finance", roles:[
    ["lst_1050","Board Member","board","v"]]},
  {id:"abdulmajid_ahmed_al", n:"Abdulmajid Ahmed Al Hagbani", t:2, p:52, s:"finance", roles:[
    ["lst_1050","Board Member","board","v"]]},
  {id:"abdulatif_ali_alseif", n:"Abdulatif Ali Alseif", t:2, p:62, s:"finance", roles:[
    ["lst_4164","Member of the Board of Directors","board","v"],
    ["lst_1030","Chairman of the Board","board","v"]]},
  {id:"mohammed_saleh_alkhalil", n:"Mohammed Saleh AlKhalil", t:2, p:62, s:"finance", roles:[
    ["lst_2170","Chairman","board","ns"],
    ["lst_1030","Vice Chairman of the Board","board","v"]]},
  {id:"yasser_mohammed_al", n:"Yasser Mohammed Al-Jarallah", t:2, p:52, s:"finance", roles:[
    ["lst_1030","Board Member","board","v"]]},
  {id:"mohammed_salem_mussa", n:"Mohammed Salem Mussa", t:2, p:52, s:"finance", roles:[
    ["lst_1030","Board Member","board","v"]]},
  {id:"khaled_salem_al", n:"Khaled Salem Al-Rowais", t:2, p:52, s:"finance", roles:[
    ["lst_1030","Board Member","board","v"]]},
  {id:"ghazi_abdulrahim_alrawi", n:"Ghazi Abdulrahim AlRawi", t:2, p:52, s:"finance", roles:[
    ["matarat","Board Member","board","v"],
    ["lst_1030","Board Member","board","v"]]},
  {id:"hani_yahya_alsharif", n:"Hani Yahya AlSharif", t:2, p:52, s:"finance", roles:[
    ["lst_1030","Board Member","board","v"]]},
  {id:"mohammed_abdulmohsen_al", n:"Mohammed Abdulmohsen Al-Grenees", t:2, p:52, s:"finance", roles:[
    ["lst_1030","Board Member","board","v"]]},
  {id:"musaab_al_muhaidib", n:"Musaab Al Muhaidib", t:2, p:62, s:"materials", roles:[
    ["lst_1214","Vice Chairman of the Board","board","ns"],
    ["lst_1202","Chairman","board","ns"],
    ["al_muhaidib","Board Member","board","v"],
    ["lst_2060","Chairman","board","v"]]},
  {id:"talal_al_maiman", n:"Talal Al Maiman", t:2, p:62, s:"materials", roles:[
    ["kingdomholding","Chief Executive Officer","executive","v"],
    ["kingdomholding","Board Member","board","v"],
    ["lst_2060","Vice Chairman","board","v"]]},
  {id:"abdulrahman_al_sayyari", n:"Abdulrahman Al Sayyari", t:2, p:52, s:"materials", roles:[
    ["lst_2060","Board Member","board","v"]]},
  {id:"fahad_al_mishal", n:"Fahad Al Mishal", t:2, p:52, s:"materials", roles:[
    ["lst_2060","Board Member","board","v"]]},
  {id:"ahmed_al_theabi", n:"Ahmed Al Theabi", t:2, p:52, s:"materials", roles:[
    ["lst_2060","Board Member","board","v"]]},
  {id:"fawaz_al_fawaz", n:"Fawaz Al Fawaz", t:2, p:60, s:"materials", roles:[
    ["lst_2220","Chairman","board","ns"],
    ["taqa_saudi","Member of the Board of Directors","board","v"],
    ["lst_2060","Chief Executive Officer & Board Member","executive","v"]]},
  {id:"mohammed_al_haqbani", n:"Mohammed Al Haqbani", t:2, p:52, s:"materials", roles:[
    ["lst_2060","Board Member","board","v"]]},
  {id:"ahmad_al_humaidan", n:"Ahmad Al Humaidan", t:2, p:52, s:"materials", roles:[
    ["lst_2060","Board Member","board","v"]]},
  {id:"abdulaziz_al_mulhim", n:"Abdulaziz Al Mulhim", t:2, p:52, s:"materials", roles:[
    ["lst_2060","Board Member","board","v"]]},
  {id:"muath_al_zamil", n:"Muath Al Zamil", t:2, p:52, s:"materials", roles:[
    ["lst_2060","Board Member","board","v"]]},
  {id:"abdullah_bin_nasser", n:"Abdullah Bin Nasser Aldawood", t:2, p:62, s:"consumer_disc", roles:[
    ["seven","Chairman of the Board","board","v"],
    ["lst_1810","Board Chairman","board","v"]]},
  {id:"ahmed_samer_bin", n:"Ahmed Samer Bin Hamdi Al-Zaim", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_1810","Vice Chairman","board","v"]]},
  {id:"walid_bin_abdullah", n:"Walid Bin Abdullah Temairik", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_1810","Board Member","board","v"]]},
  {id:"fawaz_bin_sulaiman", n:"Fawaz Bin Sulaiman AlRajhi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_1810","Board Member","board","v"]]},
  {id:"abdulaziz_bin_majed", n:"Abdulaziz Bin Majed AlKassabi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_1810","Board Member","board","v"]]},
  {id:"mohamed_bin_ibrahim", n:"Mohamed Bin Ibrahim AlQunaibit", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_1810","Board Member","board","v"]]},
  {id:"al_waleed_abdulaziz", n:"Al Waleed Abdulaziz Al-Nasser", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_1810","Chief Executive Officer","executive","v"]]},
  {id:"muhammad_khalid", n:"Muhammad Khalid", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_1810","Executive Vice President - Group Chief Financial Officer","executive","v"]]},
  {id:"moataz_mohammed_safwat", n:"Moataz Mohammed Safwat", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_1810","Vice President - Internal Audit","executive","v"]]},
  {id:"shuja_zaidi", n:"Shuja Zaidi", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_1810","Executive Vice President - Chief Hospitality Officer","executive","v"]]},
  {id:"muzzammil_ahussain", n:"Muzzammil Ahussain", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_1810","Chief Executive Officer - Almosafer","executive","v"]]},
  {id:"syed_mohammed_azfar", n:"Syed Mohammed Azfar Shakeel", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_1810","Chief Executive Officer - Lumi","executive","v"]]},
  {id:"redmond_walsh", n:"Redmond Walsh", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_1810","Chief Executive Officer - Portman Travel Group","executive","v"]]},
  {id:"noriaki_takeshita", n:"Noriaki Takeshita", t:2, p:62, s:"energy", roles:[
    ["lst_2380","Deputy Chairman","board","v"]]},
  {id:"nasser_d_al", n:"Nasser D. Al-Mahasher", t:2, p:60, s:"energy", roles:[
    ["lst_2380","President & Chief Executive Officer","executive","v"]]},
  {id:"seiji_takeuchi", n:"Seiji Takeuchi", t:2, p:52, s:"energy", roles:[
    ["lst_2380","Executive Director","board","v"]]},
  {id:"suleman_a_al", n:"Suleman A. Al-Bargan", t:2, p:52, s:"energy", roles:[
    ["lst_2380","Non-Executive Director","board","v"]]},
  {id:"takashi_shigemori", n:"Takashi Shigemori", t:2, p:52, s:"energy", roles:[
    ["lst_2380","Non-Executive Director","board","v"]]},
  {id:"saleh_f_al", n:"Saleh F. Al-Nuzha", t:2, p:52, s:"energy", roles:[
    ["lst_2380","Independent Director","board","v"]]},
  {id:"mohammed_a_al_b", n:"Mohammed A. Al-Omair", t:2, p:52, s:"energy", roles:[
    ["lst_7203","Chief Executive Officer","executive","v"],
    ["lst_2380","Independent Director","board","v"]]},
  {id:"saud_a_al", n:"Saud A. Al-Ashgar", t:2, p:52, s:"energy", roles:[
    ["lst_2380","Independent Director","board","v"]]},
  {id:"mohammad_sultan_alsubaie", n:"Mohammad Sultan Alsubaie", t:2, p:62, s:"health", roles:[
    ["lst_4002","Chairman of the Board","board","v"]]},
  {id:"nassir_sultan_alsubaie", n:"Nassir Sultan Alsubaie", t:2, p:62, s:"health", roles:[
    ["lst_4002","Chief Executive Officer & Vice Chairman","executive","v"]]},
  {id:"khalid_suliman_alsaleem", n:"Khalid Suliman Alsaleem", t:2, p:60, s:"health", roles:[
    ["lst_4002","Managing Director","executive","v"]]},
  {id:"sami_abdulkarim_al", n:"Sami Abdulkarim Al Abdulkarim", t:2, p:52, s:"health", roles:[
    ["lst_4002","Board Member","board","v"]]},
  {id:"fahad_ayed_alaslami", n:"Fahad Ayed Alaslami", t:2, p:52, s:"health", roles:[
    ["lst_4002","Board Member","board","v"]]},
  {id:"mohammed_hamad_alkathiri", n:"Mohammed Hamad Alkathiri", t:2, p:52, s:"health", roles:[
    ["lst_2090","Vice Chairman","board","ns"],
    ["lst_4002","Board Member","board","v"]]},
  {id:"abdullah_saghaier_alhussaini", n:"Abdullah Saghaier Alhussaini", t:2, p:52, s:"health", roles:[
    ["lst_4002","Board Member","board","v"]]},
  {id:"faisal_suwailem", n:"Faisal Suwailem", t:2, p:62, s:"materials", roles:[
    ["lst_2290","Chairman of the Board","board","v"]]},
  {id:"mohammed_al_mashhaf", n:"Mohammed Al-Mashhaf", t:2, p:62, s:"materials", roles:[
    ["lst_2290","Vice Chairman","board","v"]]},
  {id:"abdullah_al_arifi", n:"Abdullah Al-Arifi", t:2, p:52, s:"materials", roles:[
    ["yanpet","Board Member","board","v"],
    ["lst_2290","Board Member","board","v"]]},
  {id:"abdullah_al_sinan", n:"Abdullah Al-Sinan", t:2, p:52, s:"materials", roles:[
    ["yanpet","Board Member","board","v"],
    ["lst_2290","Board Member","board","v"]]},
  {id:"awadh_al_maker", n:"Awadh Al-Maker", t:2, p:52, s:"materials", roles:[
    ["lst_2290","Board Member","board","v"]]},
  {id:"ibrahim_al_saif", n:"Ibrahim Al-Saif", t:2, p:52, s:"materials", roles:[
    ["yanpet","Board Member","board","v"],
    ["lst_2290","Board Member","board","v"]]},
  {id:"khalid_al_rabiah", n:"Khalid Al-Rabiah", t:2, p:52, s:"materials", roles:[
    ["lst_2084","Board Member","board","ns"],
    ["yanpet","Board Member","board","v"],
    ["lst_2290","Board Member","board","v"]]},
  {id:"wazen_al_solami", n:"Wazen Al-Solami", t:2, p:58, s:"materials", roles:[
    ["yanpet","Chief Executive Officer / President","executive","v"],
    ["lst_2290","Company President","executive","v"]]},
  {id:"mohammed_qandeel", n:"Mohammed Qandeel", t:2, p:58, s:"materials", roles:[
    ["lst_2290","Chief Financial Officer & Board Secretary","executive","v"]]},
  {id:"eng_khalid_abdullah", n:"Eng. Khalid Abdullah Al-Zamil", t:2, p:62, s:"materials", roles:[
    ["zamil","Chairman","board","v"],
    ["lst_2310","Chairman","board","v"]]},
  {id:"mr_fahad_sulaiman", n:"Mr. Fahad Sulaiman Al-Rajhi", t:2, p:62, s:"materials", roles:[
    ["lst_2310","Vice Chairman","board","v"]]},
  {id:"h_e_eng", n:"H.E. Eng. Osama A. Al-Zamil", t:2, p:52, s:"materials", roles:[
    ["lst_2310","Board Member","board","v"]]},
  {id:"eng_abdullah_saif", n:"Eng. Abdullah Saif Al-Saadoon", t:2, p:52, s:"materials", roles:[
    ["lst_2310","Board Member","board","v"]]},
  {id:"eng_abdullah_khalifa", n:"Eng. Abdullah Khalifa Al-Buainain", t:2, p:52, s:"materials", roles:[
    ["lst_2310","Board Member","board","v"]]},
  {id:"mr_ahmed_ali", n:"Mr. Ahmed Ali Al-Dakheel", t:2, p:52, s:"materials", roles:[
    ["lst_2310","Board Member","board","v"]]},
  {id:"eng_ahmed_a", n:"Eng. Ahmed A. Al-Saadi", t:2, p:52, s:"materials", roles:[
    ["lst_2310","Board Member","board","v"]]},
  {id:"mr_feras_mazen", n:"Mr. Feras Mazen Al-Abad", t:2, p:52, s:"materials", roles:[
    ["lst_2310","Board Member","board","v"]]},
  {id:"eng_riyadh_salem", n:"Eng. Riyadh Salem Idris", t:2, p:52, s:"materials", roles:[
    ["lst_2310","Board Member","board","v"]]},
  {id:"eng_saeed_o", n:"Eng. Saeed O. Al-Esayi", t:2, p:52, s:"materials", roles:[
    ["lst_1323","Deputy Chairman","board","v"],
    ["lst_2310","Board Member","board","v"]]},
  {id:"mr_saeed_a", n:"Mr. Saeed A. Basamh", t:2, p:52, s:"materials", roles:[
    ["lst_2310","Board Member","board","v"]]},
  {id:"eng_ibrahim_abdulaziz", n:"Eng. Ibrahim Abdulaziz Al-Rushoud", t:2, p:60, s:"materials", roles:[
    ["lst_2310","Chief Executive Officer","executive","v"]]},
  {id:"mr_abdulaziz_al", n:"Mr. Abdulaziz Al-Thukair", t:2, p:58, s:"materials", roles:[
    ["lst_2310","Vice President – Finance","executive","v"]]},
  {id:"eng_saad_abdullah", n:"Eng. Saad Abdullah Al-Olayan", t:2, p:58, s:"materials", roles:[
    ["lst_2310","Vice President – Manufacturing","executive","v"]]},
  {id:"eng_abdulrahman_ali", n:"Eng. Abdulrahman Ali Al-Thunian", t:2, p:58, s:"materials", roles:[
    ["lst_2310","Vice President – Business Development & Projects","executive","v"]]},
  {id:"mr_fahad_mansour", n:"Mr. Fahad Mansour Al-Ohaly", t:2, p:58, s:"materials", roles:[
    ["lst_2310","Vice President – Communication & Corporate Governance","executive","v"]]},
  {id:"eng_matar_atshan", n:"Eng. Matar Atshan Al-Dhefiri", t:2, p:58, s:"materials", roles:[
    ["lst_2310","Vice President – Commercial","executive","v"]]},
  {id:"eng_omar_salem", n:"Eng. Omar Salem Bahobail", t:2, p:58, s:"materials", roles:[
    ["lst_2310","Vice President – Shared Services","executive","v"]]},
  {id:"eng_abdullah_mohammed_b", n:"Eng. Abdullah Mohammed Al-Garni", t:2, p:62, s:"materials", roles:[
    ["lst_2350","Chairman","board","v"]]},
  {id:"mr_fahad_hamoud", n:"Mr. Fahad Hamoud Al-Swailem", t:2, p:62, s:"materials", roles:[
    ["lst_2350","Vice Chairman","board","v"]]},
  {id:"eng_majed_abdullah", n:"Eng. Majed Abdullah Nouraddin", t:2, p:52, s:"materials", roles:[
    ["lst_2350","Board Member","board","v"]]},
  {id:"eng_khalid_ali", n:"Eng. Khalid Ali Al-Alyani", t:2, p:52, s:"materials", roles:[
    ["lst_2350","Board Member","board","v"]]},
  {id:"dr_ahmed_sirag", n:"Dr. Ahmed Sirag Khogeer", t:2, p:52, s:"materials", roles:[
    ["lst_2350","Board Member","board","v"]]},
  {id:"eng_osama_abdullatiff", n:"Eng. Osama Abdullatiff Bashaikh", t:2, p:52, s:"materials", roles:[
    ["lst_2350","Board Member","board","v"]]},
  {id:"eng_ahad_abdulaziz", n:"Eng. Ahad Abdulaziz Awaidha", t:2, p:52, s:"materials", roles:[
    ["lst_2350","Board Member","board","v"]]},
  {id:"eng_sameeh_suliman", n:"Eng. Sameeh Suliman Al-Sahafi", t:2, p:58, s:"materials", roles:[
    ["yanpet","Vice Chairman of the Board","board","v"],
    ["lst_2350","President (leaving for a SABIC role, through 30 Nov 2026)","executive","v"]]},
  {id:"fahad_abdullah_al_sawat", n:"Fahad Abdullah Al Sawat", t:2, p:58, s:"materials", roles:[
    ["kemya","President (until Dec 2026)","executive","ns","former:until Dec 2026"],
    ["lst_2350","President-designate (effective 1 Dec 2026, succeeding Al-Sahafi)","executive","v"]]},
  {id:"mr_abdullah_mohammed", n:"Mr. Abdullah Mohammed Al-Shehri", t:2, p:58, s:"materials", roles:[
    ["lst_2350","Chief Financial Officer – General Manager Finance & Planning","executive","v"]]},
  {id:"eng_mohammed_fuhaid", n:"Eng. Mohammed Fuhaid Al-Hajri", t:2, p:46, s:"materials", roles:[
    ["lst_2350","General Manager – Chemicals Operations","executive","v"]]},
  {id:"eng_abdulrahman_yahya", n:"Eng. Abdulrahman Yahya Hakami", t:2, p:46, s:"materials", roles:[
    ["lst_2350","General Manager – Technical Support","executive","v"]]},
  {id:"eng_mohammed_hussain", n:"Eng. Mohammed Hussain Abu Hawi", t:2, p:46, s:"materials", roles:[
    ["lst_2350","General Manager – Polymer Operations","executive","v"]]},
  {id:"eng_ali_matar", n:"Eng. Ali Matar Al-Logmani", t:2, p:46, s:"materials", roles:[
    ["lst_2350","General Manager – Polycarbonate & EOD Operations","executive","v"]]},
  {id:"eng_khamis_saeed", n:"Eng. Khamis Saeed Al-Dossary", t:2, p:46, s:"materials", roles:[
    ["lst_2350","General Manager – Maintenance","executive","v"]]},
  {id:"dr_muhammad_bin", n:"Dr. Muhammad bin Nasser bin Abdullah Aldawood", t:2, p:62, s:"energy", roles:[
    ["lst_3040","Chairman","board","v"],
    ["dussur","Chairman of the Board","board","v"],
    ["manara_minerals","Non-Executive Director","board","v"],
    ["alat","Acting Chief Executive Officer","executive","v"],
    ["lst_2381","Chairman","board","v"]]},
  {id:"jesus_lamas", n:"Jesus Lamas", t:2, p:62, s:"energy", roles:[
    ["lst_2381","Vice Chairman","board","v"]]},
  {id:"adel_al_ghadhban", n:"Adel Al Ghadhban", t:2, p:52, s:"energy", roles:[
    ["taqa_saudi","Chief Executive Officer","executive","v"],
    ["lst_2381","Board Member","board","v"]]},
  {id:"adnan_ghabris", n:"Adnan Ghabris", t:2, p:52, s:"energy", roles:[
    ["lst_2381","Board Member","board","v"]]},
  {id:"alaa_dashash", n:"Alaa Dashash", t:2, p:52, s:"energy", roles:[
    ["lst_2381","Board Member","board","v"]]},
  {id:"dr_ghazi_alrawi", n:"Dr. Ghazi AlRawi", t:2, p:52, s:"energy", roles:[
    ["lst_2381","Board Member","board","v"]]},
  {id:"omar_alhusaini", n:"Omar AlHusaini", t:2, p:52, s:"energy", roles:[
    ["lst_2381","Board Member","board","v"]]},
  {id:"tarek_rizk", n:"Tarek Rizk", t:2, p:52, s:"energy", roles:[
    ["lst_2381","Board Member","board","v"]]},
  {id:"ugo_prechner", n:"Ugo Prechner", t:2, p:52, s:"energy", roles:[
    ["lst_2381","Board Member","board","v"]]},
  {id:"fahad_a_al", n:"Fahad A. Al-Bani", t:2, p:60, s:"energy", roles:[
    ["lst_2381","Chief Executive Officer","executive","v"]]},
  {id:"farid_mustafayev", n:"Farid Mustafayev", t:2, p:58, s:"energy", roles:[
    ["lst_2381","Chief Financial Officer","executive","v"]]},
  {id:"sara_ali", n:"Sara Ali", t:2, p:58, s:"energy", roles:[
    ["lst_2381","Chief HR & Digital Transformation Officer","executive","v"]]},
  {id:"zaurayze_tarique", n:"Zaurayze Tarique", t:2, p:58, s:"energy", roles:[
    ["lst_2381","Chief Commercial Officer","executive","v"]]},
  {id:"talal_f_al", n:"Talal F. Al-Humoud", t:2, p:58, s:"finance", roles:[
    ["sama","Vice Governor for Technical Affairs","executive","v"],
    ["sama","Board Member","board","v"]]},
  {id:"abdulelah_a_aldeheem", n:"Abdulelah A. Aldeheem", t:2, p:58, s:"finance", roles:[
    ["sama","Vice Governor for Executive Affairs","executive","v"],
    ["sama","Board Member","board","v"]]},
  {id:"nora_al_bakr", n:"Nora Al-Bakr", t:2, p:58, s:"finance", roles:[
    ["sama","Deputy Governor for Financial Innovation","executive","v"]]},
  {id:"sheila_atheeb_alrowaily", n:"Sheila Atheeb Alrowaily", t:2, p:52, s:"finance", roles:[
    ["sama","Board Member","board","v"]]},
  {id:"abdullah_hassan_alabdulqader", n:"Abdullah Hassan Alabdulqader", t:2, p:52, s:"finance", roles:[
    ["sama","Board Member","board","v"]]},
  {id:"rashed_abdulaziz_al", n:"Rashed Abdulaziz Al-Rashed", t:2, p:52, s:"finance", roles:[
    ["sama","Board Member","board","v"]]},
  {id:"hamad_saud_al", n:"Hamad Saud Al-Sayyari", t:2, p:52, s:"finance", roles:[
    ["sama","Board Member","board","v"]]},
  {id:"khaled_ahmed_aljuffali", n:"Khaled Ahmed Aljuffali", t:2, p:52, s:"finance", roles:[
    ["sama","Board Member","board","v"]]},
  {id:"khaled_walid_al", n:"Khaled Walid Al-Dhaher", t:2, p:52, s:"finance", roles:[
    ["sama","Board Member","board","v"]]},
  {id:"eng_nasser_bin", n:"Eng. Nasser bin Hadi Al-Qahtani", t:2, p:58, s:"energy", roles:[
    ["moenergy","Assistant Minister of Energy for Electricity Affairs","executive","ns"]]},
  {id:"eng_mohammed_bin", n:"Eng. Mohammed bin Abdulrahman Al-Ibrahim", t:2, p:58, s:"energy", roles:[
    ["moenergy","Assistant Minister of Energy for Oil and Gas Affairs","executive","ns"]]},
  {id:"eng_ahmed_bin", n:"Eng. Ahmed bin Musa Al-Zahrani", t:2, p:58, s:"energy", roles:[
    ["moenergy","Assistant Minister for Development and Excellence Affairs","executive","ns"]]},
  {id:"majed_aloutaibi", n:"Majed Aloutaibi", t:2, p:58, s:"energy", roles:[
    ["moenergy","Deputy Minister for Oil and Gas","executive","ns"]]},
  {id:"saleh_al_khabti", n:"Saleh Al Khabti", t:2, p:58, s:"utilities", roles:[
    ["acwa","President, China","executive","v"]]},
  {id:"hashim_ghabashi", n:"Hashim Ghabashi", t:2, p:58, s:"utilities", roles:[
    ["acwa","President, Africa","executive","v"]]},
  {id:"abid_malik", n:"Abid Malik", t:2, p:58, s:"utilities", roles:[
    ["acwa","President, Central Asia","executive","v"]]},
  {id:"tim_anderson", n:"Tim Anderson", t:2, p:58, s:"utilities", roles:[
    ["acwa","President, Southeast Asia","executive","v"]]},
  {id:"h_e_dr", n:"H.E. Dr. Majid Al-Qassabi", t:2, p:52, s:"realestate", roles:[
    ["redsea","Board Member","board","v"]]},
  {id:"h_e_dr_b", n:"H.E. Dr. Fahad Toonsi", t:2, p:52, s:"realestate", roles:[
    ["roshn","Board Member","board","v"],
    ["kaust","Board Member and Secretary-General of the KAUST Board of Trustees; Advisor at the Saudi Royal Court","board","v"],
    ["alat","Board Member","board","v"],
    ["redsea","Board Member","board","v"]]},
  {id:"eng_ahmad_g", n:"Eng. Ahmad G. Darwish", t:2, p:58, s:"realestate", roles:[
    ["redsea","Group Chief Administrative Officer","executive","v"]]},
  {id:"raed_albasseet", n:"Raed Albasseet", t:2, p:58, s:"realestate", roles:[
    ["redsea","Group Chief Environment and Sustainability Officer","executive","v"]]},
  {id:"tareq_musmali", n:"Tareq Musmali", t:2, p:58, s:"realestate", roles:[
    ["redsea","Group Chief Internal Audit Officer","executive","v"]]},
  {id:"greg_djerejian", n:"Greg Djerejian", t:2, p:58, s:"realestate", roles:[
    ["redsea","Group Chief Legal Officer and Group Head of Investments","executive","v"]]},
  {id:"martin_greenslade", n:"Martin Greenslade", t:2, p:58, s:"realestate", roles:[
    ["redsea","Group Chief Financial Officer","executive","v"]]},
  {id:"ayman_abbas", n:"Ayman Abbas", t:2, p:62, s:"energy", roles:[
    ["lst_2382","Chairman","board","v"]]},
  {id:"mohamed_farouk", n:"Mohamed Farouk", t:2, p:62, s:"energy", roles:[
    ["lst_2382","Vice Chairman","board","v"],
    ["lst_2382","Chief Executive Officer","executive","v"]]},
  {id:"fadi_al_said", n:"Fadi Al Said", t:2, p:52, s:"energy", roles:[
    ["lst_2382","Board Member","board","v"]]},
  {id:"muteb_al_shathri", n:"Muteb Al Shathri", t:2, p:52, s:"energy", roles:[
    ["lst_2382","Board Member","board","v"]]},
  {id:"hatem_ahmed_elsayed", n:"Hatem Ahmed Elsayed Soliman", t:2, p:52, s:"energy", roles:[
    ["lst_2382","Board Member","board","v"]]},
  {id:"abdullrahman_khalid_al", n:"Abdullrahman Khalid Al Zamil", t:2, p:52, s:"energy", roles:[
    ["lst_2382","Board Member","board","v"]]},
  {id:"kamel_bennaceur", n:"Kamel Bennaceur", t:2, p:52, s:"energy", roles:[
    ["lst_2382","Board Member","board","v"]]},
  {id:"haitham_al_fayez", n:"Haitham Al Fayez", t:2, p:52, s:"energy", roles:[
    ["jada","Board Member","board","v"],
    ["lst_2382","Board Member","board","v"]]},
  {id:"mohamed_walid_cherif", n:"Mohamed Walid Cherif", t:2, p:52, s:"energy", roles:[
    ["lst_2382","Board Member","board","v"]]},
  {id:"hussein_mohammed_abdul", n:"Hussein Mohammed Abdul Salam Hassan Badawy", t:2, p:58, s:"energy", roles:[
    ["lst_2382","Chief Financial Officer","executive","v"]]},
  {id:"morcos_william", n:"Morcos William", t:2, p:58, s:"energy", roles:[
    ["lst_2382","Group General Counsel","executive","v"]]},
  {id:"montasser_mohamed_samy", n:"Montasser Mohamed Samy Abdulrahman Naguib", t:2, p:58, s:"energy", roles:[
    ["lst_2382","Chief Operating Officer","executive","v"]]},
  {id:"mehdi_hamel", n:"Mehdi Hamel", t:2, p:58, s:"energy", roles:[
    ["lst_2382","Vice President - QHSSE & Sustainability","executive","v"]]},
  {id:"ahmed_abdelhady", n:"Ahmed Abdelhady", t:2, p:58, s:"energy", roles:[
    ["lst_2382","Chief Commercial and Strategy Officer","executive","v"]]},
  {id:"mohammed_saad_khalil", n:"Mohammed Saad Khalil Al Sira", t:2, p:58, s:"energy", roles:[
    ["lst_2382","Vice President - Asset Management","executive","v"]]},
  {id:"manoj_ganesh_parmesh", n:"Manoj Ganesh Parmesh", t:2, p:58, s:"energy", roles:[
    ["lst_2382","Chief People Officer","executive","v"]]},
  {id:"wissam_hamed_morsi", n:"Wissam Hamed Morsi Ibrahim Al Adany", t:2, p:58, s:"energy", roles:[
    ["lst_2382","Chief Information Technology Officer","executive","v"]]},
  {id:"ammar_abbas", n:"Ammar Abbas", t:2, p:58, s:"energy", roles:[
    ["lst_2382","Vice President - Supply Chain","executive","v"]]},
  {id:"lama_al_sulaiman", n:"Lama Al Sulaiman", t:2, p:62, s:"conglomerate", roles:[
    ["kingdomholding","Vice Chairman","board","v"]]},
  {id:"abdulmajeed_alhaqbani", n:"Abdulmajeed AlHaqbani", t:2, p:52, s:"conglomerate", roles:[
    ["al_hilal_fc","Vice Chairman of the Board of Directors","board","v"],
    ["kingdomholding","Board Member","board","v"]]},
  {id:"adel_alabdulsalam", n:"Adel AlAbdulsalam", t:2, p:58, s:"conglomerate", roles:[
    ["kingdomholding","Board Member","board","v"],
    ["kingdomholding","Chief Financial Officer","executive","v"]]},
  {id:"sarmad_zok", n:"Sarmad Zok", t:2, p:60, s:"conglomerate", roles:[
    ["kingdomholding","Board Member","board","v"],
    ["kingdomholding","Chief Executive Officer - Kingdom Hotels Investments","executive","v"]]},
  {id:"hesham_alhabib", n:"Hesham AlHabib", t:2, p:52, s:"conglomerate", roles:[
    ["kingdomholding","Board Member","board","v"],
    ["habib","Board Member","board","ns"]]},
  {id:"reem_assad", n:"Reem Assad", t:2, p:52, s:"conglomerate", roles:[
    ["kingdomholding","Board Member","board","v"]]},
  {id:"tamim_jabr", n:"Tamim Jabr", t:2, p:58, s:"conglomerate", roles:[
    ["kingdomholding","Board Member","board","v"],
    ["kingdomholding","Chief International Investment Officer","executive","v"]]},
  {id:"khalid_kreidie", n:"Khalid Kreidie", t:2, p:58, s:"conglomerate", roles:[
    ["kingdomholding","Chief of Domestic Investments","executive","v"]]},
  {id:"hutham_olayan", n:"Hutham Olayan", t:2, p:62, s:"conglomerate", roles:[
    ["olayan","Chair","board","v"]]},
  {id:"hani_lazkani", n:"Hani Lazkani", t:2, p:60, s:"conglomerate", roles:[
    ["olayan","Chief Executive Officer","executive","v"]]},
  {id:"samer_yaghnam", n:"Samer Yaghnam", t:2, p:58, s:"conglomerate", roles:[
    ["olayan","Chief Operations Officer","executive","v"]]},
  {id:"obaid_al_rasheed", n:"Obaid Al Rasheed", t:2, p:52, s:"health", roles:[
    ["habib","Board Member","board","ns"]]},
  {id:"abdulrahman_al_turaigi", n:"Abdulrahman Al Turaigi", t:2, p:52, s:"health", roles:[
    ["habib","Board Member","board","ns"]]},
  {id:"rasheed_al_rasheed", n:"Rasheed Al Rasheed", t:2, p:52, s:"health", roles:[
    ["habib","Board Member","board","ns"]]},
  {id:"saleh_al_habib", n:"Saleh Al-Habib", t:2, p:52, s:"health", roles:[
    ["habib","Board Member","board","ns"]]},
  {id:"faisal_al_nassar", n:"Faisal Al-Nassar", t:2, p:52, s:"health", roles:[
    ["habib","Board Member","board","ns"]]},
  {id:"abdullah_al_herbish", n:"Abdullah Al-Herbish", t:2, p:52, s:"health", roles:[
    ["habib","Board Member","board","ns"]]},
  {id:"ibrahim_al_jammaz", n:"Ibrahim Al-Jammaz", t:2, p:52, s:"health", roles:[
    ["habib","Board Member","board","ns"]]},
  {id:"princess_haifa_bint", n:"Princess Haifa bint Mohammed Al Saud", t:2, p:52, s:"industry", roles:[
    ["tdf","Board Member (Vice Minister of Tourism)","board","v"],
    ["qiddiya_investment","Board Member","board","v"],
    ["qiddiya","Board Member","board","v"],
    ["riyadhair","Board Member","board","v"]]},
  {id:"prince_faisal_bin", n:"Prince Faisal bin Abdulaziz bin Ayyaf", t:2, p:52, s:"industry", roles:[
    ["lst_4150","Chairman of the Board (Mayor of Riyadh Region)","board","v"],
    ["amanat_riyadh","Mayor of Riyadh Region","board","v"],
    ["rcrc","Board Member (Mayor of Riyadh Province)","board","v"],
    ["soudah_dev","Board Member","board","v"],
    ["new_murabba","Board Member - Independent","board","v"],
    ["riyadhair","Board Member","board","v"]]},
  {id:"mohammad_mazyad_al", n:"Mohammad Mazyad Al-Tuwajiri", t:2, p:52, s:"industry", roles:[
    ["riyadhair","Board Member","board","v"]]},
  {id:"ibrahim_mohammed_al", n:"Ibrahim Mohammed Al Sultan", t:2, p:52, s:"industry", roles:[
    ["saudi_downtown","Chairman of the Board (Minister of State","board","ns"],
    ["roshn","Board Member","board","v"],
    ["rcrc","Acting Chief Executive Officer","executive","v"],
    ["jeddah_central","Board Member (Minister of State)","board","v"],
    ["soudah_dev","Board Member","board","v"],
    ["rcu","Member of the Board of Directors (Minister of State, CEO of the Royal Commission for Riyadh City)","board","v"],
    ["diriyah","Board Member","board","v"],
    ["new_murabba","Board Member - Independent","board","v"],
    ["riyadhair","Board Member","board","v"]]},
  {id:"raid_abdullah_ismail", n:"Raid Abdullah Ismail", t:2, p:52, s:"industry", roles:[
    ["cruise_saudi","Chairman","board","ns"],
    ["tahakom","Chairman of the Board","board","v"],
    ["nupco","Board Member","board","ns"],
    ["thc","Chairman of the Board","board","ns"],
    ["lst_7203","Vice Chairman","board","v"],
    ["lst_6015","Non-Executive Director","board","v"],
    ["riyadhair","Board Member","board","v"]]},
  {id:"sami_ali_sindi", n:"Sami Ali Sindi", t:2, p:52, s:"industry", roles:[
    ["riyadhair","Board Member","board","v"]]},
  {id:"alexandre_de_juniac", n:"Alexandre de Juniac", t:2, p:52, s:"industry", roles:[
    ["riyadhair","Board Member","board","v"]]},
  {id:"faraz_khaled", n:"Faraz Khaled", t:2, p:52, s:"industry", roles:[
    ["noon","Chief Executive Officer","executive","ns"],
    ["riyadhair","Board Member","board","v"]]},
  {id:"adam_boukadida", n:"Adam Boukadida", t:2, p:58, s:"industry", roles:[
    ["riyadhair","Chief Financial Officer","executive","v"]]},
  {id:"vincent_coste", n:"Vincent Coste", t:2, p:58, s:"industry", roles:[
    ["riyadhair","Chief Commercial Officer","executive","v"]]},
  {id:"martin_eiba", n:"Martin Eiba", t:2, p:58, s:"industry", roles:[
    ["riyadhair","Chief Operations Officer","executive","v"]]},
  {id:"ray_gammell", n:"Ray Gammell", t:2, p:58, s:"industry", roles:[
    ["riyadhair","Chief Corporate Development & Enablement Officer","executive","v"]]},
  {id:"osamah_alnuaiser", n:"Osamah Alnuaiser", t:2, p:58, s:"industry", roles:[
    ["riyadhair","Senior Vice President Marketing & Corporate Communications","executive","v"]]},
  {id:"khalil_ibrahim_alwatban", n:"Khalil Ibrahim Alwatban", t:2, p:62, s:"materials", roles:[
    ["lst_2250","Chairman","board","v"]]},
  {id:"saad_saleh_alrwita", n:"Saad Saleh AlRwita", t:2, p:62, s:"materials", roles:[
    ["lst_2250","Vice Chairman","board","v"]]},
  {id:"sulaiman_abdulrahman_alguwai", n:"Sulaiman Abdulrahman AlGuwaiz", t:2, p:52, s:"materials", roles:[
    ["lst_2250","Board Member","board","v"]]},
  {id:"abdullah_ahmad_al", n:"Abdullah Ahmad Al Shehri", t:2, p:52, s:"materials", roles:[
    ["lst_2250","Board Member","board","v"]]},
  {id:"eyad_abdulrahman_a", n:"Eyad Abdulrahman A. Al Husain", t:2, p:52, s:"materials", roles:[
    ["lst_2250","Board Member","board","v"]]},
  {id:"abdulrahman_saleh_alismail", n:"Abdulrahman Saleh Alismail", t:2, p:60, s:"materials", roles:[
    ["lst_2250","Board Member","board","v"],
    ["lst_2250","Chief Executive Officer","executive","v"]]},
  {id:"prince_abdulrahman_bin", n:"Prince Abdulrahman bin Mohammed Al-Muqrin", t:2, p:58, s:"gov", roles:[
    ["mod_sa","Deputy Minister of Defense (rank of minister)","executive","ns"]]},
  {id:"abdulmuhsen_bin_saad", n:"Abdulmuhsen bin Saad Alkhalaf", t:2, p:58, s:"gov", roles:[
    ["mof_sa","Vice Minister of Finance","executive","v"]]},
  {id:"waleed_bin_abdulkarim", n:"Waleed bin Abdulkarim Al-Khuraiji", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Vice Minister of Foreign Affairs","executive","v"]]},
  {id:"abdulhadi_bin_ahmed", n:"Abdulhadi bin Ahmed Al-Mansouri", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Assistant Minister of Foreign Affairs for Executive Affairs","executive","v"]]},
  {id:"raed_bin_khalid", n:"Raed bin Khalid Qarmali", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister for General Diplomacy Affairs","executive","v"]]},
  {id:"saud_bin_mohammed", n:"Saud bin Mohammed Al-Sati", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister of Political Affairs","executive","v"]]},
  {id:"abdullah_bin_fahd", n:"Abdullah bin Fahd bin Zar'ah", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister of Economic and Development Affairs","executive","v"]]},
  {id:"mansour_bin_saleh", n:"Mansour bin Saleh Al-Yami", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister of Support Services","executive","v"]]},
  {id:"safar_bin_mohamed", n:"Safar bin Mohamed Almamoon", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister of Digital Affairs","executive","v"]]},
  {id:"mohammed_bin_abdullah", n:"Mohammed bin Abdullah Al-Buraithen", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister for Security Affairs","executive","v"]]},
  {id:"khalid_ibrahim_al", n:"Khalid Ibrahim Al-Rumaeh", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister of Projects and Assets","executive","v"]]},
  {id:"ihab_bin_mohammed", n:"Ihab bin Mohammed Al-Najjar", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister of Consular Affairs","executive","v"]]},
  {id:"prince_mohammed_bin", n:"Prince Mohammed bin Abdulaziz bin Ayaf", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister of Strategy and Planning","executive","v"]]},
  {id:"abdul_majid_bin", n:"Abdul Majid bin Rashid Al-Samari", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister of Protocol Affairs","executive","v"]]},
  {id:"abdul_rahman_bin", n:"Abdul Rahman bin Ibrahim Al-Rassi", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister of Multilateral International Affairs","executive","v"]]},
  {id:"sara_al_sayyid", n:"Sara Al-Sayyid", t:2, p:58, s:"gov", roles:[
    ["mofa_sa","Deputy Minister for Public Diplomacy","executive","v"]]},
  {id:"emad_a_k", n:"Emad A.K Al Muhaidib", t:2, p:62, s:"conglomerate", roles:[
    ["al_muhaidib","Vice Chairman","board","v"]]},
  {id:"essam_a_k", n:"Essam A.K Al Muhaidib", t:2, p:60, s:"conglomerate", roles:[
    ["al_muhaidib","Chief Executive Officer","executive","v"]]},
  {id:"ziyad_al_saleh", n:"Ziyad Al Saleh", t:2, p:58, s:"conglomerate", roles:[
    ["al_muhaidib","Chief Operating Officer","executive","v"]]},
  {id:"richard_kassaby", n:"Richard Kassaby", t:2, p:58, s:"conglomerate", roles:[
    ["al_muhaidib","Group Chief Financial Officer","executive","v"]]},
  {id:"kamel_el_khatib", n:"Kamel El Khatib", t:2, p:58, s:"conglomerate", roles:[
    ["al_muhaidib","Vice President - Food & Consumer Investments","executive","v"]]},
  {id:"isam_m_al", n:"Isam M. Al Muhaidib", t:2, p:58, s:"conglomerate", roles:[
    ["al_muhaidib","Vice President - Industrial and Infrastructure Investments","executive","v"]]},
  {id:"feras_al_baiyat", n:"Feras Al Baiyat", t:2, p:58, s:"conglomerate", roles:[
    ["al_muhaidib","Vice President - Industrial & Building Materials","executive","v"]]},
  {id:"nabila_al_jasri", n:"Nabila Al Jasri", t:2, p:58, s:"conglomerate", roles:[
    ["al_muhaidib","Vice President, Internal Audit & Governance","executive","v"]]},
  {id:"ahmad_al_rifai", n:"Ahmad Al Rifai", t:2, p:58, s:"conglomerate", roles:[
    ["al_muhaidib","Group IT Director / Head of IT","executive","v"]]},
  {id:"omar_al_dossary", n:"Omar Al Dossary", t:2, p:58, s:"conglomerate", roles:[
    ["al_muhaidib","Vice President, Human Resources","executive","v"]]},
  {id:"mohammed_abdul_latif", n:"Mohammed Abdul Latif Jameel", t:2, p:62, s:"conglomerate", roles:[
    ["abdul_latif_jameel","Chairman","board","v"]]},
  {id:"fady_jameel", n:"Fady Jameel", t:2, p:62, s:"conglomerate", roles:[
    ["abdul_latif_jameel","Vice Chairman, International","board","v"]]},
  {id:"hassan_jameel", n:"Hassan Jameel", t:2, p:62, s:"conglomerate", roles:[
    ["abdul_latif_jameel","Vice Chairman, Saudi Arabia","board","v"]]},
  {id:"faisal_alsamannoudi", n:"Faisal Alsamannoudi", t:2, p:62, s:"conglomerate", roles:[
    ["abdul_latif_jameel","Chairman, Abdul Latif Jameel Enterprises","executive","v"]]},
  {id:"yudhistira_rusli", n:"Yudhistira Rusli", t:2, p:58, s:"conglomerate", roles:[
    ["abdul_latif_jameel","Chief Financial Officer","executive","v"]]},
  {id:"faisal_a_abdalla", n:"Faisal A. Abdalla", t:2, p:58, s:"conglomerate", roles:[
    ["abdul_latif_jameel","Chief HR & Kaizen Officer","executive","v"]]},
  {id:"sidhesh_kaul", n:"Sidhesh Kaul", t:2, p:58, s:"conglomerate", roles:[
    ["abdul_latif_jameel","Chief Investment Officer, Strategic Assets","executive","v"]]},
  {id:"koji_nagata", n:"Koji Nagata", t:2, p:58, s:"conglomerate", roles:[
    ["abdul_latif_jameel","CEO, Jameel Corporation (Japan)","executive","v"]]},
  {id:"hasan_mert", n:"Hasan Mert", t:2, p:58, s:"conglomerate", roles:[
    ["abdul_latif_jameel","CFO & Acting CEO, ALJ Finans","executive","v"]]},
  {id:"abdullah_bin_saleh", n:"Abdullah bin Saleh Al-Othaim", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_4001","Chairman of the Board","board","v"],
    ["al_othaim","Chairman of the Board of Directors","board","v"]]},
  {id:"abdulaziz_bin_mohammed", n:"Abdulaziz bin Mohammed bin Ayyaf", t:2, p:58, s:"gov", roles:[
    ["roshn","Board Member","board","v"],
    ["diriyah","Board Member and Secretary","board","v"],
    ["moi_sa","Acting Vice Minister of Interior","executive","ns"]]},
  {id:"fahad_al_saif", n:"Fahad Al-Saif", t:2, p:58, s:"gov", roles:[
    ["avilease","Chairman","board","v"],
    ["kaec","Chairman (Non-Executive)","board","v"],
    ["misa","Minister of Investment","executive","v"]]},
  {id:"ammar_nagadi", n:"Ammar Nagadi", t:2, p:58, s:"gov", roles:[
    ["mep_sa","Vice Minister of Economy and Planning","executive","v"]]},
  {id:"mohammed_bin_salman", n:"Mohammed bin Salman Al Saud", t:2, p:62, s:"realestate", roles:[
    ["misk_foundation","Founder & Chairman of the Board","board","v"],
    ["qiddiya_investment","Chairman, Prime Minister, Chairman of the Public Investment Fund","board","v"],
    ["rcrc","Chairman of the Board","board","v"],
    ["gami","Chairman of the Board","board","v"],
    ["jeddah_central","Chairman of the Board","board","v"],
    ["ksia","Chairman of the Board","board","v"],
    ["soudah_dev","Chairman of the Board","board","v"],
    ["savvy_games","Chairman of the Board","board","v"],
    ["sdaia","Chairman of the Board of Directors","board","v"],
    ["diriyah","Chairman of the Board","board","v"],
    ["new_murabba","Chairman of the Board of Directors","board","v"],
    ["humain","Chairman","board","v"],
    ["alat","Chairman of the Board of Directors","board","v"]]},
  {id:"mohammed_al_alsheikh", n:"Mohammed Al Alsheikh", t:2, p:62, s:"realestate", roles:[
    ["new_murabba","Committee Chairman - Board Member","board","v"]]},
  {id:"fahad_alrasheed", n:"Fahad Alrasheed", t:2, p:52, s:"realestate", roles:[
    ["new_murabba","Board Member - Independent","board","v"]]},
  {id:"fawaz_alhokair", n:"Fawaz Alhokair", t:2, p:52, s:"realestate", roles:[
    ["fas","Chairman","board","ns"],
    ["lst_4321","Chairman","board","v"],
    ["new_murabba","Board Member - Independent","board","v"]]},
  {id:"sabah_barakat", n:"Sabah Barakat", t:2, p:60, s:"realestate", roles:[
    ["new_murabba","Acting Chief Executive Officer","executive","ns"]]},
  {id:"mazroua_al_mazroua", n:"Mazroua Al-Mazroua", t:2, p:58, s:"realestate", roles:[
    ["new_murabba","Chief Marketing Officer","executive","ns"]]},
  {id:"tareq_al_musharraf", n:"Tareq Al-Musharraf", t:2, p:58, s:"realestate", roles:[
    ["new_murabba","Chief Financial Officer","executive","ns"]]},
  {id:"yaser_al_onaizan", n:"Yaser Al-Onaizan", t:2, p:60, s:"tech", roles:[
    ["humain","Deputy CEO & President of Data & AI Models","executive","v"]]},
  {id:"samih_elhage", n:"Samih Elhage", t:2, p:58, s:"tech", roles:[
    ["humain","EVP - Chief Financial & Operating Officer","executive","v"]]},
  {id:"khalid_alodhaibi", n:"Khalid Alodhaibi", t:2, p:46, s:"tech", roles:[
    ["humain","EVP Technology","executive","v"]]},
  {id:"steve_plimsoll", n:"Steve Plimsoll", t:2, p:58, s:"tech", roles:[
    ["humain","Chief Strategy Officer & Acting Chief Marketing Officer","executive","ns"]]},
  {id:"hamad_bin_mohammed", n:"Hamad bin Mohammed Al Al-Sheikh", t:2, p:52, s:"tech", roles:[
    ["alat","Board Member; General Supervisor of the Localization and Balance of Payments Office","board","v"]]},
  {id:"mohammed_bin_mazyad", n:"Mohammed bin Mazyad Al-Tuwaijri", t:2, p:52, s:"tech", roles:[
    ["kaust","Board Member; Advisor at the Saudi Royal Court","board","v"],
    ["ndf","Vice Chairman of the Board","board","v"],
    ["alat","Board Member","board","v"]]},
  {id:"nandhu_nandhakumar", n:"Nandhu Nandhakumar", t:2, p:58, s:"tech", roles:[
    ["alat","Chief Technology Officer","executive","v"]]},
  {id:"muneerah_aldakheel", n:"Muneerah Aldakheel", t:2, p:58, s:"tech", roles:[
    ["alat","Acting Chief Human Resources Officer","executive","v"]]},
  {id:"saleh_bin_nasser", n:"Saleh bin Nasser Al-Jasser", t:2, p:62, s:"industry", roles:[
    ["rcrc","Board Member (Minister of Transport)","board","v"],
    ["mawani","Minister of Transport and Logistics Services / Chairman of the Board","board","ns"],
    ["sar","Minister of Transport and Logistics Services / Chairman of the Board","board","ns"],
    ["gaca_sa","Minister of Transport and Logistics Services; Chairman, GACA Board of Directors","board","ns"],
    ["saudia","Chairman of the Board of Directors","board","v"]]},
  {id:"arved_von_zur", n:"Arved von zur Muehlen", t:2, p:58, s:"industry", roles:[
    ["saudia","EVP & Chief Commercial Officer","executive","ns"]]},
  {id:"khaled_tash", n:"Khaled Tash", t:2, p:58, s:"industry", roles:[
    ["saudia","Group Chief Marketing Officer","executive","ns"]]},
  {id:"rania_alturki", n:"Rania Alturki", t:2, p:58, s:"industry", roles:[
    ["lst_4015","Independent Board Member & Chair of Nomination and Remuneration Committee","board","v"],
    ["saudia","Executive Vice President - Human Resources","executive","ns"]]},
  {id:"ali_al_hedeithy", n:"Ali Al-Hedeithy", t:2, p:58, s:"comm", roles:[
    ["lst_4072","Director General and Board Secretary","executive","v"],
    ["mbcgroup","Group Director General & Board Secretary","executive","v"]]},
  {id:"ahmed_al_sahhaf", n:"Ahmed Al-Sahhaf", t:2, p:60, s:"comm", roles:[
    ["mbcgroup","CEO of MMS KSA","executive","v"]]},
  {id:"ali_jaber", n:"Ali Jaber", t:2, p:58, s:"comm", roles:[
    ["mbcgroup","Group Director of TV","executive","v"]]},
  {id:"samar_akrouk", n:"Samar Akrouk", t:2, p:58, s:"comm", roles:[
    ["mbcgroup","Group Production Director","executive","v"]]},
  {id:"omar_el_barrage", n:"Omar El-Barrage", t:2, p:58, s:"comm", roles:[
    ["mbcgroup","Group General Counsel","executive","v"]]},
  {id:"mike_sneesby", n:"Mike Sneesby", t:2, p:60, s:"comm", roles:[
    ["lst_4072","Chief Executive Officer","executive","v"],
    ["mbcgroup","Chief Executive Officer","executive","v"]]},
  {id:"mishari_naji_al", n:"Mishari Naji Al Ibrahim", t:2, p:52, s:"comm", roles:[
    ["mbcgroup","Board Member","board","ns"]]},
  {id:"james_deluca", n:"James DeLuca", t:2, p:60, s:"industry", roles:[
    ["ceer","Chief Executive Officer","executive","v"]]},
  {id:"joerg_schuessler", n:"Joerg Schuessler", t:2, p:58, s:"industry", roles:[
    ["ceer","Chief Financial Officer","executive","v"]]},
  {id:"markus_leitner", n:"Markus Leitner", t:2, p:58, s:"industry", roles:[
    ["ceer","Chief Technical Officer","executive","v"]]},
  {id:"christopher_goodey", n:"Christopher Goodey", t:2, p:58, s:"industry", roles:[
    ["ceer","Chief Manufacturing Officer","executive","v"]]},
  {id:"johnny_saldanha", n:"Johnny Saldanha", t:2, p:58, s:"industry", roles:[
    ["ceer","Chief Procurement and Supply Chain Officer","executive","v"]]},
  {id:"ahmed_alahdal", n:"Ahmed Alahdal", t:2, p:58, s:"industry", roles:[
    ["ceer","Board Secretariat and Governance Executive Director","executive","v"]]},
  {id:"young_liu", n:"Young Liu", t:2, p:52, s:"industry", roles:[
    ["ceer","Board Director","board","ns"]]},
  {id:"mohammed_al_mutairi", n:"Mohammed Al-Mutairi", t:2, p:60, s:"materials", roles:[
    ["lst_2170","Acting Chief Executive Officer","executive","ns"]]},
  {id:"yaser_binmahfouz", n:"Yaser Binmahfouz", t:2, p:62, s:"finance", roles:[
    ["sedco","Chairman","board","v"]]},
  {id:"sameer_baarma", n:"Sameer Baarma", t:2, p:52, s:"finance", roles:[
    ["sedco","Board Member","board","v"]]},
  {id:"ghazal_binmahfouz", n:"Ghazal Binmahfouz", t:2, p:52, s:"finance", roles:[
    ["sedco","Board Member","board","v"]]},
  {id:"badr_binmahfouz", n:"Badr Binmahfouz", t:2, p:52, s:"finance", roles:[
    ["sedco","Board Member","board","v"]]},
  {id:"matthew_eyton_jones", n:"Matthew Eyton-Jones", t:2, p:52, s:"finance", roles:[
    ["sedco","Board Member","board","v"]]},
  {id:"abdelelah_salem_binmahfouz", n:"Abdelelah Salem Binmahfouz", t:2, p:52, s:"finance", roles:[
    ["sedco","Board Member","board","v"]]},
  {id:"abdulraouf_mannaa", n:"Abdulraouf Mannaa", t:2, p:52, s:"finance", roles:[
    ["sedco","Board Member","board","v"]]},
  {id:"zeyad_al_hekail", n:"Zeyad Al-Hekail", t:2, p:52, s:"finance", roles:[
    ["lst_4017","Independent Board Member","board","v"],
    ["sedco","Board Member","board","v"]]},
  {id:"simon_palethorpe", n:"Simon Palethorpe", t:2, p:52, s:"finance", roles:[
    ["sedco","Board Member","board","v"]]},
  {id:"tharwat_amer", n:"Tharwat Amer", t:2, p:58, s:"finance", roles:[
    ["sedco","Chief Financial Officer","executive","v"]]},
  {id:"ossama_a_banaja", n:"Ossama A. Banaja", t:2, p:58, s:"finance", roles:[
    ["lst_8210","Board Member","board","v"],
    ["sedco","Chief Investments Officer","executive","v"]]},
  {id:"abdullah_saleh_ali", n:"Abdullah Saleh Ali Al-Othaim", t:2, p:62, s:"consumer_stap", roles:[
    ["al_othaim","Chairman of the Board","board","v"]]},
  {id:"khalid_bin_salman", n:"Khalid bin Salman", t:2, p:62, s:"industry", roles:[
    ["mod_sa","Minister of Defense","executive","v"],
    ["sami","Chairman","board","v"]]},
  {id:"talal_bin_abdullah", n:"Talal bin Abdullah Al-Otaibi", t:2, p:52, s:"industry", roles:[
    ["mod_sa","Assistant Minister of Defense for Policy and Strategy (Acting)","executive","v"],
    ["sami","Board Member","board","v"]]},
  {id:"khalid_bin_hussein", n:"Khalid bin Hussein Al-Biyari", t:2, p:52, s:"industry", roles:[
    ["sami","Board Member","board","v"]]},
  {id:"abdulaziz_bin_abdullah", n:"Abdulaziz bin Abdullah Al-Suqair", t:2, p:52, s:"industry", roles:[
    ["sami","Board Member","board","v"]]},
  {id:"mansour_alharbi", n:"Mansour AlHarbi", t:2, p:58, s:"industry", roles:[
    ["sami","Executive Vice President of Defense Systems","executive","v"]]},
  {id:"mohammed_al_hodaib", n:"Mohammed Al-Hodaib", t:2, p:58, s:"industry", roles:[
    ["sami","Executive Vice President for Land Systems","executive","v"]]},
  {id:"sultan_al_sultan", n:"Sultan Al-Sultan", t:2, p:58, s:"industry", roles:[
    ["sami","Acting Chief Legal Officer","executive","v"]]},
  {id:"wael_bin_mohammed", n:"Wael bin Mohammed Al-Sarhan", t:2, p:58, s:"industry", roles:[
    ["sami","Chief Communication & Support Services Officer","executive","v"]]},
  {id:"mohammed_bin_abdulmohsen", n:"Mohammed Bin Abdulmohsen Al-Assaf", t:2, p:58, s:"industry", roles:[
    ["sami","Chief Financial Officer","executive","v"]]},
  {id:"nawaf_al_hawshan", n:"Nawaf Al-Hawshan", t:2, p:58, s:"industry", roles:[
    ["sami","Chief Strategy & Business Development Officer","executive","v"]]},
  {id:"talal_al_marri", n:"Talal Al-Marri", t:2, p:60, s:"gov", roles:[
    ["expo_2030","Chief Executive Officer","executive","v"]]},
  {id:"mohammed_bin_salman_b", n:"Mohammed Bin Salman Bin Abdulaziz", t:2, p:62, s:"realestate", roles:[
    ["king_salman_park","Chairman of the Board of Directors","board","v"]]},
  {id:"george_tanasijevich", n:"George Tanasijevich", t:2, p:60, s:"realestate", roles:[
    ["king_salman_park","Chief Executive Officer","executive","v"]]},
  {id:"mazen_bin_turki", n:"Mazen bin Turki Al-Sudairi", t:2, p:62, s:"gov", roles:[
    ["cma","Chairman","board","v"]]},
  {id:"youssef_hamad_al", n:"Youssef Hamad Al-Bilihid", t:2, p:62, s:"gov", roles:[
    ["cma","Vice Chairman","board","v"]]},
  {id:"khaled_abdulaziz_al", n:"Khaled Abdulaziz Al-Homoud", t:2, p:52, s:"gov", roles:[
    ["cma","Member","board","v"]]},
  {id:"abdulaziz_abdulmohsen_binhas", n:"Abdulaziz Abdulmohsen Binhassan", t:2, p:52, s:"gov", roles:[
    ["cma","Member","board","v"]]},
  {id:"murya_saad_habbash", n:"Murya Saad Habbash", t:2, p:52, s:"gov", roles:[
    ["cma","Member","board","v"]]},
  {id:"saleh_bin_mohammed", n:"Saleh bin Mohammed Alothaim", t:2, p:58, s:"tech", roles:[
    ["sdaia","Vice President","executive","v"]]},
  {id:"alrebdi_bin_fahd", n:"Alrebdi bin Fahd Al-Rebdi", t:2, p:58, s:"tech", roles:[
    ["sdaia","Chief of the National Data Management Office","executive","v"]]},
  {id:"faisal_bafarat", n:"Faisal Bafarat", t:2, p:60, s:"gov", roles:[
    ["gea","Chief Executive Officer","executive","v"]]},
  {id:"majid_al_hogail", n:"Majid Al-Hogail", t:2, p:58, s:"realestate", roles:[
    ["rcrc","Board Member (Minister of Municipal Rural Affairs & Housing)","board","v"],
    ["redf","Minister of Municipal, Rural Affairs and Housing / Chairman of the Board","board","ns"],
    ["momah_sa","Minister of Municipalities and Housing","executive","v"]]},
  {id:"talal_bin_mohammed", n:"Talal bin Mohammed Alkhnaini", t:2, p:58, s:"realestate", roles:[
    ["momah_sa","Deputy Minister for Developmental Housing","executive","v"]]},
  {id:"abdullah_bin_mohammed", n:"Abdullah bin Mohammed Al-Budair", t:2, p:58, s:"realestate", roles:[
    ["momah_sa","Deputy Minister of Municipal Rural Affairs and Housing","executive","v"]]},
  {id:"khalid_alghimlas", n:"Khalid Alghimlas", t:2, p:58, s:"realestate", roles:[
    ["momah_sa","Deputy Minister for Urban Planning and Lands","executive","v"]]},
  {id:"abdulrahman_al_tawil", n:"Abdulrahman Al-Tawil", t:2, p:58, s:"realestate", roles:[
    ["momah_sa","Deputy Minister for Real Estate Development","executive","v"]]},
  {id:"haitham_alohaly", n:"Haitham Alohaly", t:2, p:58, s:"tech", roles:[
    ["mcit_sa","Vice Minister","executive","v"]]},
  {id:"munir_eldesouki", n:"Munir Eldesouki", t:2, p:58, s:"tech", roles:[
    ["mcit_sa","Assistant Minister","executive","v"]]},
  {id:"abdulrahman_almufadda", n:"Abdulrahman AlMufadda", t:2, p:58, s:"tech", roles:[
    ["mcit_sa","Deputy Minister for Telecom and Digital Infrastructure","executive","v"]]},
  {id:"khalid_fahad_al", n:"Khalid Fahad Al-Huzaim", t:2, p:58, s:"tech", roles:[
    ["mcit_sa","Deputy Minister for Shared Services","executive","v"]]},
  {id:"issam_al_thukair", n:"Issam Al-Thukair", t:2, p:58, s:"tech", roles:[
    ["mcit_sa","Deputy Minister for International Cooperation and Partnerships","executive","v"]]},
  {id:"mohammed_robayan", n:"Mohammed Robayan", t:2, p:58, s:"tech", roles:[
    ["mcit_sa","Deputy Minister for Technology","executive","v"]]},
  {id:"abdulrahman_bin_nasser", n:"Abdulrahman bin Nasser Al-Rashed", t:2, p:58, s:"tech", roles:[
    ["mcit_sa","Deputy Minister for Planning and Vision Realization","executive","v"]]},
  {id:"safa_alrashed", n:"Safa AlRashed", t:2, p:58, s:"tech", roles:[
    ["mcit_sa","Acting Deputy Minister for Future Jobs and Capabilities","executive","v"]]},
  {id:"abdullah_muhammad_nasser", n:"Abdullah Muhammad Nasser Al-Hawas", t:2, p:62, s:"tech", roles:[
    ["lst_7201","Chairman of the Board of Directors","board","v"]]},
  {id:"abdulaziz_bin_hamad", n:"Abdulaziz bin Hamad Al-Rumaih", t:2, p:58, s:"health", roles:[
    ["moh_sa","Vice Minister of Health for Planning and Development","executive","v"]]},
  {id:"abdullah_assiri", n:"Abdullah Assiri", t:2, p:58, s:"health", roles:[
    ["moh_sa","Deputy Minister for Population Health","executive","v"]]},
  {id:"yazeed_bin_abdullah", n:"Yazeed bin Abdullah Al-Atibi", t:2, p:58, s:"health", roles:[
    ["moh_sa","Deputy Minister for eHealth and Digital Transformation","executive","v"]]},
  {id:"reem_saleh_alghanim", n:"Reem Saleh Alghanim", t:2, p:58, s:"health", roles:[
    ["moh_sa","Deputy Minister for Human Resources Development","executive","v"]]},
  {id:"khalid_bin_adnan", n:"Khalid bin Adnan AlBurikan", t:2, p:58, s:"health", roles:[
    ["moh_sa","Deputy Minister of Health for Investment","executive","v"]]},
  {id:"khaled_ibrahim_alabdulkareem", n:"Khaled Ibrahim AlAbdulkareem", t:2, p:58, s:"health", roles:[
    ["moh_sa","Deputy Minister for Planning and Transformation","executive","v"]]},
  {id:"mohammed_abdullatef_yousef", n:"Mohammed Abdullatef Yousef Alhuzami", t:2, p:58, s:"health", roles:[
    ["moh_sa","Deputy Minister for Finance & Administrative Affairs (CFO)","executive","v"]]},
  {id:"abdulmalik_abdullah_al", n:"Abdulmalik Abdullah Al-Hogail", t:2, p:62, s:"finance", roles:[
    ["lst_6015","Vice Chairman of the Board","board","v"],
    ["lst_1150","Chairman of the Board","board","v"]]},
  {id:"abdullah_ali_alkhalifa", n:"Abdullah Ali AlKhalifa", t:2, p:60, s:"finance", roles:[
    ["lst_1150","Managing Director and Chief Executive Officer","executive","v"]]},
  {id:"loay_hisham_nazer", n:"Loay Hisham Nazer", t:2, p:62, s:"finance", roles:[
    ["lst_8210","Chairman","board","ns"]]},
  {id:"tal_hisham_nazer", n:"Tal Hisham Nazer", t:2, p:60, s:"finance", roles:[
    ["lst_8210","Managing Director","executive","ns"]]},
  {id:"abdulaziz_al_arifi", n:"Abdulaziz Al-Arifi", t:2, p:58, s:"gov", roles:[
    ["gib_capital","Chairman","board","v"],
    ["ndf","Governor","executive","v"]]},
  {id:"khalid_bin_ibrahim", n:"Khalid bin Ibrahim Shareef", t:2, p:58, s:"gov", roles:[
    ["ndf","Vice Governor","executive","v"]]},
  {id:"abeer_al_akel", n:"Abeer Al Akel", t:2, p:60, s:"gov", roles:[
    ["rcu","Chief Executive Officer","executive","v"]]},
  {id:"suhail_bin_mohammed", n:"Suhail bin Mohammed Abanmi", t:2, p:58, s:"gov", roles:[
    ["zatca","Governor","executive","v"]]},
  {id:"yasser_bin_ahmed", n:"Yasser bin Ahmed Al-Hakami", t:2, p:58, s:"utilities", roles:[
    ["nwc","Official Spokesperson","executive","ns"]]},
  {id:"fahd_bin_mohammed", n:"Fahd bin Mohammed Al-Issa", t:2, p:46, s:"gov", roles:[
    ["royalcourt","Head of the Royal Court (Minister rank)","executive","v"]]},
  {id:"fahd_bin_abdullah", n:"Fahd bin Abdullah Al-Askar", t:2, p:58, s:"gov", roles:[
    ["royalcourt","Deputy Chief of the Royal Court (Minister rank)","executive","ns"]]},
  {id:"fayyadh_bin_hamed", n:"Fayyadh bin Hamed Al-Ruwaili", t:2, p:58, s:"gov", roles:[
    ["mod_sa","Chief of the General Staff","executive","v"]]},
  {id:"khalid_bin_hussein_b", n:"Khalid bin Hussein Al-Bayari", t:2, p:58, s:"gov", roles:[
    ["mod_sa","Assistant Minister of Defense for Executive Affairs","executive","v"]]},
  {id:"abdulaziz_bin_saud", n:"Abdulaziz bin Saud bin Nayef Al Saud", t:2, p:58, s:"gov", roles:[
    ["moi_sa","Minister of Interior","executive","v"]]},
  {id:"ali_al_yabes", n:"Ali Al-Yabes", t:2, p:58, s:"gov", roles:[
    ["mof_sa","Deputy Minister of Finance for Budgetary Affairs","executive","v"]]},
  {id:"mohammed_a_alshehri", n:"Mohammed A. Alshehri", t:2, p:58, s:"gov", roles:[
    ["mep_sa","Deputy Minister for Sectoral and Regional Development Affairs","executive","v"]]},
  {id:"mansour_a_alrashed", n:"Mansour A. Alrashed", t:2, p:58, s:"gov", roles:[
    ["mep_sa","Deputy Minister for Human Capital and Organizational Culture","executive","v"]]},
  {id:"rakan_a_alsheikh", n:"Rakan A. Alsheikh", t:2, p:58, s:"gov", roles:[
    ["mep_sa","Deputy Minister for Policies and Economic Planning","executive","v"]]},
  {id:"fahad_s_alhumaidah", n:"Fahad S. Alhumaidah", t:2, p:58, s:"gov", roles:[
    ["mep_sa","Deputy Minister for Strategic Planning and Organizational Excellence","executive","v"]]},
  {id:"mansour_f_alrumayyan", n:"Mansour F. Alrumayyan", t:2, p:58, s:"gov", roles:[
    ["mep_sa","Deputy Minister for Population Policies and Human Capital Development","executive","v"]]},
  {id:"abdulmohsen_al_mazyad", n:"Abdulmohsen Al-Mazyad", t:2, p:58, s:"gov", roles:[
    ["mot_sa","Deputy Minister of Tourism","executive","ns"]]},
  {id:"abdulaziz_bin_salman", n:"Abdulaziz bin Salman", t:2, p:58, s:"gov", roles:[
    ["k_a_care","Chairman of the Board (Minister of Energy)","board","ns"],
    ["moind","Minister of Industry and Mineral Resources","executive","v"]]},
  {id:"khalil_bin_ibrahim", n:"Khalil bin Ibrahim bin Salamah", t:2, p:58, s:"gov", roles:[
    ["saso","Deputy Minister of Industry and Mineral Resources for Industry Affairs; Board Member","board","v"],
    ["moind","Vice Minister of Industry and Mineral Resources for Industrial Affairs","executive","v"]]},
  {id:"turki_al_sheikh", n:"Turki Al-Sheikh", t:2, p:62, s:"gov", roles:[
    ["gea","Chairman of the Board of Directors","executive","v"]]},
  {id:"ihab_ghazi_al", n:"Ihab Ghazi Al-hashani", t:2, p:52, s:"gov", roles:[
    ["gea","Board Member","board","v"]]},
  {id:"ageel_mohammed_ali", n:"Ageel Mohammed Ali Al-shaibani", t:2, p:52, s:"gov", roles:[
    ["sta","Chief Executive Officer","executive","ns"],
    ["gea","Board Member","board","v"]]},
  {id:"abdullah_abdulrahman_al", n:"Abdullah Abdulrahman Al-rabiah", t:2, p:52, s:"gov", roles:[
    ["gea","Board Member","board","v"]]},
  {id:"noha_said_kattan", n:"Noha Said Kattan", t:2, p:52, s:"gov", roles:[
    ["gea","Board Member","board","v"]]},
  {id:"abdulmajeed_ahmed_al", n:"Abdulmajeed Ahmed Al-hagbani", t:2, p:52, s:"gov", roles:[
    ["sela","Vice Chairperson","board","v"],
    ["gea","Board Member","board","v"]]},
  {id:"rakan_hussein_alharthy", n:"Rakan Hussein Alharthy", t:2, p:52, s:"gov", roles:[
    ["sela","Board Member and Managing Director","board","v"],
    ["qiddiya_investment","Board Member","board","v"],
    ["qiddiya","Board Member","board","v"],
    ["gea","Board Member","board","v"]]},
  {id:"mohyedin_saleh_a", n:"Mohyedin Saleh A Kamel", t:2, p:52, s:"gov", roles:[
    ["dallah_al_baraka","Vice Chairman","board","ns"],
    ["gea","Board Member","board","v"]]},
  {id:"khalid_waleed_al", n:"Khalid Waleed Al-khudair", t:2, p:52, s:"gov", roles:[
    ["gea","Board Member","board","v"]]},
  {id:"sinan_esmat_al", n:"Sinan Esmat Al-Saady", t:2, p:52, s:"gov", roles:[
    ["gea","Board Member","board","v"]]},
  {id:"salman_bin_yousef", n:"Salman bin Yousef Al-Dosari", t:2, p:58, s:"comm", roles:[
    ["saudi_broadcasting","Minister of Media and Chairman of the Board of Directors of the Saudi Broadcasting Authority","board","v"],
    ["momedia_sa","Minister of Media","executive","v"]]},
  {id:"eman_bint_hibbas", n:"Eman bint Hibbas Al-Mutairi", t:2, p:58, s:"gov", roles:[
    ["moc_sa","Deputy Minister of Commerce","executive","v"]]},
  {id:"maher_alsaeed", n:"Maher Alsaeed", t:2, p:58, s:"gov", roles:[
    ["moc_sa","Deputy Minister for Policies and Laws","executive","v"]]},
  {id:"hashem_alayed", n:"Hashem Alayed", t:2, p:58, s:"gov", roles:[
    ["moc_sa","Deputy Minister for Planning and Development","executive","v"]]},
  {id:"enas_bint_suleiman", n:"Enas bint Suleiman Al-Issa", t:2, p:58, s:"education", roles:[
    ["moe_sa","Deputy Minister of Education","executive","v"]]},
  {id:"abdulrahman_al_hajri", n:"Abdulrahman Al-Hajri", t:2, p:58, s:"education", roles:[
    ["moe_sa","Deputy Minister of Education for Investment","executive","v"]]},
  {id:"mohammed_bin_ahmed", n:"Mohammed bin Ahmed Al-Sudairi", t:2, p:58, s:"education", roles:[
    ["moe_sa","Deputy Minister of Education for Universities, Research and Innovation","executive","v"]]},
  {id:"othman_a_al", n:"Othman A. Al-Ghamdi", t:2, p:60, s:"energy", roles:[
    ["lst_2380","President & Chief Executive Officer","executive","v"]]},
  {id:"fahad_almuhaisin", n:"Fahad Almuhaisin", t:2, p:58, s:"energy", roles:[
    ["lst_2380","Chief Financial Officer","executive","v"]]},
  {id:"hamad_y_al", n:"Hamad Y. Al-Daghreer", t:2, p:52, s:"energy", roles:[
    ["lst_2380","Board Member","board","v"]]},
  {id:"hussain_a_al", n:"Hussain A. Al Qahtani", t:2, p:52, s:"energy", roles:[
    ["satorp","Board Member","board","v"],
    ["lst_2380","Board Member","board","v"]]},
  {id:"khalid_s_al", n:"Khalid S. Al-Sultan", t:2, p:52, s:"energy", roles:[
    ["k_a_care","President","executive","ns"],
    ["lst_2380","Board Member","board","v"]]},
  {id:"henry_a_fernandez", n:"Henry A. Fernandez", t:2, p:62, s:"education", roles:[
    ["kaust","Board Member; Chairman and CEO of Morgan Stanley Capital International (MSCI)","board","v"]]},
  {id:"frank_h_t", n:"Frank H.T. Rhodes", t:2, p:52, s:"education", roles:[
    ["kaust","Board Member; President Emeritus of Cornell University","board","v"]]},
  {id:"khaled_a_al", n:"Khaled A. Al Sabti", t:2, p:62, s:"education", roles:[
    ["kaust","Board Member; Advisor to the General Secretariat and Chairman of the Board of the Education and Training Evaluation Commission","board","v"]]},
  {id:"fahd_bin_abdulmohsen", n:"Fahd bin Abdulmohsen Al-Rasheed", t:2, p:52, s:"education", roles:[
    ["kfshrc","Board Member","board","v"],
    ["kaust","Board Member; Advisor at the General Secretariat of the Council of Ministers","board","v"],
    ["diriyah","Board Member","board","v"]]},
  {id:"muhammad_m_al", n:"Muhammad M. Al Saggaf", t:2, p:52, s:"education", roles:[
    ["kfupm","President","executive","v"],
    ["kaust","Board Member; President of King Fahd University of Petroleum and Minerals (KFUPM)","board","v"]]},
  {id:"edward_byrne", n:"Edward Byrne", t:2, p:58, s:"education", roles:[
    ["kaust","President","executive","v"]]},
  {id:"lawrence_carin", n:"Lawrence Carin", t:2, p:58, s:"education", roles:[
    ["kaust","Provost","executive","v"]]},
  {id:"pierre_magistretti", n:"Pierre Magistretti", t:2, p:58, s:"education", roles:[
    ["kaust","Senior Vice President Research","executive","v"]]},
  {id:"samer_samman", n:"Samer Samman", t:2, p:58, s:"education", roles:[
    ["kaust","Executive Vice President and Chief Operating Officer","executive","v"]]},
  {id:"omar_knio", n:"Omar Knio", t:2, p:58, s:"education", roles:[
    ["kaust","Dean, Computer, Electrical and Mathematical Sciences and Engineering (CEMSE) Division","executive","v"]]},
  {id:"matthew_mccabe", n:"Matthew McCabe", t:2, p:58, s:"education", roles:[
    ["kaust","Dean, Biological and Environmental Science and Engineering (BESE) Division","executive","v"]]},
  {id:"chak_chan", n:"Chak Chan", t:2, p:58, s:"education", roles:[
    ["kaust","Dean, Physical Science and Engineering (PSE) Division","executive","v"]]},
  {id:"henk_kriek", n:"Henk Kriek", t:2, p:58, s:"education", roles:[
    ["kaust","Interim Vice President and Chief Financial Officer","executive","v"]]},
  {id:"gary_ray", n:"Gary Ray", t:2, p:58, s:"education", roles:[
    ["kaust","General Counsel","executive","v"]]},
  {id:"emily_osborne", n:"Emily Osborne", t:2, p:58, s:"education", roles:[
    ["kaust","Vice President and Chief Communications Officer","executive","v"]]},
  {id:"amr_atiah", n:"Amr Atiah", t:2, p:58, s:"education", roles:[
    ["kaust","Vice President, Campus and Community","executive","v"]]},
  {id:"jonathan_churchill", n:"Jonathan Churchill", t:2, p:58, s:"education", roles:[
    ["kaust","Vice President and Chief Digital Officer","executive","v"]]},
  {id:"kathy_farrell", n:"Kathy Farrell", t:2, p:58, s:"education", roles:[
    ["kaust","Vice President and Chief People and Culture Officer","executive","ns"]]},
  {id:"mohammed_mallawi", n:"Mohammed Mallawi", t:2, p:58, s:"education", roles:[
    ["kaust","Vice President, Government Affairs and Security","executive","v"]]},
  {id:"mahmoud_abdulhadi", n:"Mahmoud Abdulhadi", t:2, p:58, s:"gov", roles:[
    ["mot_sa","Deputy Minister of Tourism for Destination Enablement","executive","ns"]]},
  {id:"salman_bin_yousuf", n:"Salman bin Yousuf Al-Dosari", t:2, p:62, s:"comm", roles:[
    ["momedia_sa","Minister of Media and Chairman of the Board of the General Authority of Media Regulation","executive","v"]]},
  {id:"abdullah_bin_ahmed", n:"Abdullah bin Ahmed Al-Maghlouth", t:2, p:58, s:"comm", roles:[
    ["momedia_sa","Deputy Minister of Media","executive","v"]]},
  {id:"khalid_al_ghamdi", n:"Khalid Al-Ghamdi", t:2, p:58, s:"comm", roles:[
    ["momedia_sa","Undersecretary for Foreign Media","executive","v"]]},
  {id:"prince_bader_bin", n:"Prince Bader bin Abdullah bin Farhan Al Saud", t:2, p:62, s:"consumer_disc", roles:[
    ["soudah_dev","Vice Chairman (Minister of Culture)","board","v"],
    ["diriyah","Chairman of the Board","board","v"]]},
  {id:"fahad_bin_abdullah", n:"Fahad bin Abdullah Al-Semmari", t:2, p:52, s:"consumer_disc", roles:[
    ["diriyah","Board Member","board","v"]]},
  {id:"ahmed_alamr", n:"Ahmed Alamr", t:2, p:58, s:"consumer_disc", roles:[
    ["diriyah","Chief Finance Officer","executive","v"]]},
  {id:"bader_bin_abdulrahman", n:"Bader bin Abdulrahman Al-Qadi", t:2, p:58, s:"gov", roles:[
    ["mos_sa","Deputy Minister of Sport","executive","v"]]},
  {id:"abdulilah_bin_saad", n:"Abdulilah bin Saad Al-Dilak", t:2, p:58, s:"gov", roles:[
    ["mos_sa","Assistant Minister of Sport","executive","v"]]},
  {id:"adhwa_bint_abdulrahman", n:"Adhwa bint Abdulrahman Al-Uraifi", t:2, p:58, s:"gov", roles:[
    ["mos_sa","Assistant Minister of Sport for Sports Affairs","executive","v"]]},
  {id:"rajaallah_al_salmi", n:"Rajaallah Al-Salmi", t:2, p:58, s:"gov", roles:[
    ["mos_sa","Assistant Minister of Sport for Media and Communication Affairs","executive","v"]]},
  {id:"prince_mohammed_bin_b", n:"Prince Mohammed bin Salman", t:2, p:62, s:"realestate", roles:[
    ["gami","Chairman of the Board of Directors","board","ns"],
    ["king_salman_park","Chairman of the Board of Directors","board","v"],
    ["rcu","Chairman of the Board of Directors","board","v"]]},
  {id:"khalid_bin_saleh", n:"Khalid bin Saleh Al-Muzaini", t:2, p:58, s:"gov", roles:[
    ["zatca","Deputy Governor of Financial and Administrative Affairs (Acting Deputy Governor of Engineering Affairs)","executive","v"]]},
  {id:"hamad_bin_abdulaziz", n:"Hamad bin Abdulaziz Al-Hamidi", t:2, p:58, s:"gov", roles:[
    ["zatca","Deputy Governor of Human Capital","executive","v"]]},
  {id:"anas_bin_abdulaziz", n:"Anas bin Abdulaziz Al-Oqalaa", t:2, p:58, s:"gov", roles:[
    ["zatca","Vice Governor of Legal Affairs and Compliance","executive","v"]]},
  {id:"abdullah_bin_mohammed_b", n:"Abdullah bin Mohammed Al-Sadhan", t:2, p:58, s:"gov", roles:[
    ["zatca","Vice Governor of Operations","executive","v"]]},
  {id:"salman_abdulrahman_aljaman", n:"Salman Abdulrahman Aljaman", t:2, p:58, s:"gov", roles:[
    ["zatca","Deputy Governor of Engineering Affairs","executive","v"]]},
  {id:"abdullah_bin_ahmed_b", n:"Abdullah bin Ahmed Al-Funtukh", t:2, p:58, s:"gov", roles:[
    ["zatca","Vice Governor for Strategy and Development (Acting Vice Governor for Trade Facilitation and Customer Experience)","executive","v"]]},
  {id:"hijer_bin_daham", n:"Hijer bin Daham Al-Badrani", t:2, p:58, s:"gov", roles:[
    ["zatca","Vice Governor of IT and Digitization","executive","v"]]},
  {id:"fawaz_bin_abdulaziz", n:"Fawaz bin Abdulaziz Alsulaim", t:2, p:58, s:"gov", roles:[
    ["zatca","Deputy Governor for Research and Zakat Advisory (Secretary-General of the Sharia Committee)","executive","v"]]},
  {id:"haifa_bint_abdulaziz", n:"Haifa bint Abdulaziz Al-Shaalan", t:2, p:58, s:"gov", roles:[
    ["zatca","Vice Governor for Risk and Analytics","executive","v"]]},
  {id:"prince_badr_bin", n:"Prince Badr bin Abdullah bin Farhan Al Saud", t:2, p:52, s:"gov", roles:[
    ["qiddiya_investment","Board Member, Minister of Culture","board","v"],
    ["rcrc","Board Member (Minister of Culture)","board","v"],
    ["alula_dev","Chairman of the Board","board","v"],
    ["qiddiya","Board Member","board","v"],
    ["rcu","Governor and Member of the Board of Directors","board","v"]]},
  {id:"khaled_azzam", n:"Khaled Azzam", t:2, p:52, s:"gov", roles:[
    ["rcu","Member of the Board of Directors (Executive Vice President, The King's Foundation)","board","v"]]},
  {id:"abdulrahman_ibrahim_al", n:"Abdulrahman Ibrahim Al-Ruwaita", t:2, p:62, s:"comm", roles:[
    ["jadwa_investment","Director","board","v"],
    ["srmg","Chairman of the Board of Directors","board","v"]]},
  {id:"majed_abdulrahman_al", n:"Majed Abdulrahman Al-Issa", t:2, p:62, s:"comm", roles:[
    ["srmg","Deputy Chairman of the Board of Directors","board","v"]]},
  {id:"adel_marzouk_al", n:"Adel Marzouk Al-Nasser", t:2, p:52, s:"comm", roles:[
    ["srmg","Board Member","board","v"]]},
  {id:"turki_omar_bugshan", n:"Turki Omar Bugshan", t:2, p:52, s:"comm", roles:[
    ["srmg","Board Member","board","v"]]},
  {id:"fahad_bin_abdullah_b", n:"Fahad bin Abdullah Al Mubarak", t:2, p:52, s:"finance", roles:[
    ["sidf","Member of the Board of Directors","board","v"]]},
  {id:"salman_bin_bader", n:"Salman bin Bader Al-Fagham", t:2, p:60, s:"finance", roles:[
    ["lst_1030","Chief Executive Officer (effective Oct 2026)","executive","v"]]},
  {id:"abdulaziz_al_humaid", n:"Abdulaziz Al-Humaid", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_6050","Chairman of the Board (until Sep 2026)","board","v","former:until Sep 2026"]]},
  {id:"mansour_al_sagheer", n:"Mansour Al-Sagheer", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_6050","Chairman of the Board (2026–)","board","v"]]},
  {id:"mohamed_yousuf_naghi", n:"Mohamed Yousuf Naghi", t:2, p:62, s:"conglomerate", roles:[
    ["naghi_motors","Chairman","board","ns"],
    ["jeddah_chamber","Chairman of the Board of Directors","board","ns"],
    ["naghi","Chairman","board","v"]]},
  {id:"yaser_yousuf_naghi", n:"Yaser Yousuf Naghi", t:2, p:62, s:"conglomerate", roles:[
    ["lst_8030","Chairman","board","v"],
    ["naghi","Chairman Cigalah Group","board","v"]]},
  {id:"ammar_y_naghi", n:"Ammar Y Naghi", t:2, p:62, s:"conglomerate", roles:[
    ["naghi","Chairman United Yousef M. Naghi Co. Group","board","v"]]},
  {id:"saleh_y_naghi", n:"Saleh Y Naghi", t:2, p:62, s:"conglomerate", roles:[
    ["naghi","Chairman Arabian Food Supplies Group","board","v"]]},
  {id:"mohammed_bin_abdullah_b", n:"Mohammed bin Abdullah Al Othaim", t:2, p:52, s:"consumer_stap", roles:[
    ["al_othaim","Board Member","board","v"]]},
  {id:"sultan_bin_abdullah", n:"Sultan bin Abdullah Al Othaim", t:2, p:52, s:"consumer_stap", roles:[
    ["al_othaim","Board Member","board","v"]]},
  {id:"abdulmalik_bin_abdullah", n:"Abdulmalik bin Abdullah Al Othaim", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_4001","Acting Chief Executive Officer (effective Aug 2026)","executive","ns"],
    ["al_othaim","Board Member","board","v"]]},
  {id:"bandar_bin_sulaiman", n:"Bandar bin Sulaiman AlBuhairi", t:2, p:52, s:"consumer_stap", roles:[
    ["al_othaim","Board Member","board","v"]]},
  {id:"adib_al_zamil", n:"Adib Al Zamil", t:2, p:60, s:"conglomerate", roles:[
    ["lst_1323","Chairman of the Board","board","v"],
    ["jadwa_investment","Chairman","board","v"],
    ["sanabil","Board Member","board","v"],
    ["zamil","Chief Executive Officer","executive","v"]]},
  {id:"sattam_al_zamil", n:"Sattam Al Zamil", t:2, p:58, s:"conglomerate", roles:[
    ["lst_1323","Board Member","board","v"],
    ["zamil","Chief Financial Officer","executive","v"]]},
  {id:"fadi_jardali", n:"Fadi Jardali", t:2, p:58, s:"conglomerate", roles:[
    ["zamil","Chief Strategy Business Development Officer","executive","v"]]},
  {id:"sultan_abdulrahman_al", n:"Sultan Abdulrahman Al-Marshad", t:2, p:60, s:"gov", roles:[
    ["sfd","Chief Executive Officer","executive","v"]]},
  {id:"abdulrahman_abdullah_al_b", n:"Abdulrahman Abdullah Al-Samari", t:2, p:52, s:"gov", roles:[
    ["sfd","Board Member","board","v"]]},
  {id:"abdulrahman_i_alrassi", n:"Abdulrahman I. Alrassi", t:2, p:52, s:"gov", roles:[
    ["sfd","Board Member","board","v"]]},
  {id:"ahmed_sulaiman_aljasser", n:"Ahmed Sulaiman AlJasser", t:2, p:52, s:"gov", roles:[
    ["sfd","Board Member","board","v"]]},
  {id:"sami_ibrahim_alhussaini", n:"Sami Ibrahim Alhussaini", t:2, p:52, s:"gov", roles:[
    ["monshaat","Governor of the Small and Medium Enterprises General Authority (Monsha'at)","executive","v"],
    ["sfd","Board Member","board","v"]]},
  {id:"naif_a_al", n:"Naif A. Al-Shammari", t:2, p:52, s:"gov", roles:[
    ["sfd","Board Member","board","v"]]},
  {id:"khalid_abobaker_bawazier", n:"Khalid Abobaker Bawazier", t:2, p:52, s:"gov", roles:[
    ["sfd","Board Member","board","v"]]},
  {id:"prince_mohammed_bin_b_b", n:"Prince Mohammed bin Abdulrahman bin Abdulaziz Al Saud", t:2, p:52, s:"consumer_disc", roles:[
    ["qiddiya_investment","Board Member, Deputy Governor of Riyadh Region","board","v"],
    ["qiddiya","Board Member","board","v"]]},
  {id:"prince_rakan_bin", n:"Prince Rakan bin Salman bin Abdulaziz Al Saud", t:2, p:52, s:"consumer_disc", roles:[
    ["qiddiya_investment","Board Member, Governor of Diriyah","board","v"],
    ["qiddiya","Board Member","board","v"]]},
  {id:"hendi_bin_abdullah", n:"Hendi bin Abdullah Al-Suhaimi", t:2, p:52, s:"consumer_disc", roles:[
    ["qiddiya_investment","Board Member, Assistant Minister of Finance","board","v"],
    ["qiddiya","Board Member","board","v"]]},
  {id:"prince_faisal_bin_b", n:"Prince Faisal bin Bandar Al Saud", t:2, p:62, s:"consumer_disc", roles:[
    ["savvy_games","Vice Chairman of the Board","board","v"]]},
  {id:"yasir_al_rumayan", n:"Yasir Al-Rumayan", t:2, p:52, s:"consumer_disc", roles:[
    ["savvy_games","Non-Executive Board Member","board","v"]]},
  {id:"brian_ward", n:"Brian Ward", t:2, p:60, s:"consumer_disc", roles:[
    ["savvy_games","Group Chief Executive Officer","executive","v"]]},
  {id:"jesse_meschuk", n:"Jesse Meschuk", t:2, p:58, s:"consumer_disc", roles:[
    ["savvy_games","Chief Operating Officer","executive","v"]]},
  {id:"majed_al_muhanna", n:"Majed Al-Muhanna", t:2, p:58, s:"consumer_disc", roles:[
    ["savvy_games","Chief Human Resources Officer","executive","v"]]},
  {id:"amr_sager", n:"Amr Sager", t:2, p:58, s:"consumer_disc", roles:[
    ["savvy_games","Group Chief of Staff","executive","v"]]},
  {id:"bashar_bin_khalid", n:"Bashar bin Khalid Al-Malik", t:2, p:60, s:"industry", roles:[
    ["sar","Chief Executive Officer","executive","ns"]]},
  {id:"haitham_al_ohali", n:"Haitham Al-Ohali", t:2, p:58, s:"gov", roles:[
    ["cst","Acting Governor","executive","ns"]]},
  {id:"omar_alrejraje", n:"Omar Alrejraje", t:2, p:58, s:"gov", roles:[
    ["cst","Deputy Governor for Regulation and Competition","executive","ns"]]},
  {id:"abdullah_saleh_kamel", n:"Abdullah Saleh Kamel", t:2, p:62, s:"gov", roles:[
    ["makkah_chamber","Chairman of the Board of Directors (re-elected","board","ns"],
    ["dallah_al_baraka","Chairman","board","ns"],
    ["fsc","Chairman","board","v"]]},
  {id:"emad_sadad_alfakhri", n:"Emad Sadad Alfakhri", t:2, p:62, s:"gov", roles:[
    ["fsc","First Vice Chairman","board","v"]]},
  {id:"khaled_mohammed_alsaikhan", n:"Khaled Mohammed Alsaikhan", t:2, p:62, s:"gov", roles:[
    ["fsc","Second Vice Chairman","board","v"]]},
  {id:"mohammed_yousef_naghi", n:"Mohammed Yousef Naghi", t:2, p:52, s:"gov", roles:[
    ["jeddah_chamber","Chairman","board","ns"],
    ["fsc","Board Member","board","v"]]},
  {id:"abdullah_abdulrhman_al", n:"Abdullah Abdulrhman Al-Obeikan", t:2, p:52, s:"gov", roles:[
    ["obeikan","Group Chief Executive Officer","executive","v"],
    ["fsc","Board Member","board","v"]]},
  {id:"hassan_moejeb_alhwaizy", n:"Hassan Moejeb Alhwaizy", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"bader_suliman_alreziza", n:"Bader Suliman Alreziza", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"mohammed_abdulaziz_al", n:"Mohammed Abdulaziz Al-Afaleq", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"mazen_ibrahim_rajab", n:"Mazen Ibrahim Rajab", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Chairman","board","v"],
    ["fsc","Board Member","board","v"]]},
  {id:"jalawi_mohammed_al", n:"Jalawi Mohammed Al-Karkman", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"mashi_mohammed_al", n:"Mashi Mohammed Al Omari", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"ahmed_mohammed_abuhadi", n:"Ahmed Mohammed AbuHadi", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"hamdan_abdullah_alsamreen", n:"Hamdan Abdullah Alsamreen", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"salman_hassan_alboeji", n:"Salman Hassan Alboeji", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"hani_abdulaziz_alkhulaify", n:"Hani Abdulaziz Alkhulaify", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"hadi_sulaiman_alalawi", n:"Hadi Sulaiman Alalawi", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"abdulaziz_rabea_alshareef", n:"Abdulaziz Rabea Alshareef", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"ahmed_saleh_al_b_b", n:"Ahmed Saleh Al Swailem", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"ghazi_mastoor_alotaibi", n:"Ghazi Mastoor Alotaibi", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"abdullah_saleem_alanzi", n:"Abdullah Saleem Alanzi", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"fayez_thaar_alharbi", n:"Fayez Thaar Alharbi", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"mishari_mohammed_aljarbua", n:"Mishari Mohammed Aljarbua", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"ali_sulaiman_al", n:"Ali Sulaiman Al-Muqbel", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"bader_hamoud_alfaraj", n:"Bader Hamoud Alfaraj", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"ahmed_saeed_alamri", n:"Ahmed Saeed Alamri", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"fahad_ahmed_al", n:"Fahad Ahmed Al-Ali", t:2, p:52, s:"gov", roles:[
    ["fsc","Board Member","board","v"]]},
  {id:"moath_al_naeem", n:"Moath Al-Naeem", t:2, p:58, s:"finance", roles:[
    ["alpha_capital","Chief Investment Officer","executive","ns"]]},
  {id:"abdullatif_al_fozan", n:"Abdullatif Al-Fozan", t:2, p:52, s:"finance", roles:[
    ["alpha_capital","Board Member","board","ns"]]},
  {id:"suliman_bin_khalid", n:"Suliman bin Khalid Al-Mazroua", t:2, p:58, s:"gov", roles:[
    ["lst_2083","Independent Board Member","board","v"],
    ["mawani","President","executive","v"]]},
  {id:"ahmed_bin_suliman", n:"Ahmed bin Suliman Al-Rajhi", t:2, p:52, s:"gov", roles:[
    ["gosi","Minister of Human Resources and Social Development / Board Member","board","v"]]},
  {id:"khaled_bin_hussein", n:"Khaled bin Hussein Bayari", t:2, p:52, s:"gov", roles:[
    ["gosi","Assistant Minister of Defense for Executive Affairs / Board Member","board","v"]]},
  {id:"abdulaziz_bin_hassan", n:"Abdulaziz bin Hassan Alboug", t:2, p:58, s:"gov", roles:[
    ["ia","Chairman","board","v"],
    ["gosi","Governor of GOSI","executive","v"]]},
  {id:"abdullah_bin_abdulrahman", n:"Abdullah bin Abdulrahman Bin Zaraah", t:2, p:52, s:"gov", roles:[
    ["mof_sa","Assistant Minister of Finance for Macro-Financial Policies and International Relations","executive","v"],
    ["gosi","Assistant Minister for Macro-Fiscal Policies and International Relations / Board Member","board","v"]]},
  {id:"abdullah_bin_hassan", n:"Abdullah bin Hassan Al-Abdulqadir", t:2, p:52, s:"gov", roles:[
    ["gosi","Board Member (Expert in Financial Services)","board","v"]]},
  {id:"mohammed_bin_abdulaziz", n:"Mohammed bin Abdulaziz Alhakbani", t:2, p:60, s:"comm", roles:[
    ["tawal","Chief Executive Officer","executive","v"]]},
  {id:"eyas_aldossari", n:"Eyas Aldossari", t:2, p:62, s:"comm", roles:[
    ["jada","Vice Chairman of the Board","board","v"],
    ["tawal","Vice Chairman of the Board","board","v"]]},
  {id:"abdulrahman_aljanoubi", n:"Abdulrahman Aljanoubi", t:2, p:58, s:"comm", roles:[
    ["tawal","Chief Strategy & Investments Officer","executive","v"]]},
  {id:"khalid_muhtadi", n:"Khalid Muhtadi", t:2, p:58, s:"comm", roles:[
    ["tawal","Chief Legal, Risk & Governance Officer","executive","v"]]},
  {id:"hareth_alsahan", n:"Hareth Alsahan", t:2, p:58, s:"comm", roles:[
    ["tawal","Chief Human Resources Officer","executive","v"]]},
  {id:"jamal_bin_theniyah", n:"Jamal Bin Theniyah", t:2, p:62, s:"realestate", roles:[
    ["kaec","Vice Chairman (Non-Executive)","board","v"]]},
  {id:"arif_a_albastaki", n:"Arif A. Albastaki", t:2, p:52, s:"realestate", roles:[
    ["lst_6015","Independent Non-Executive Director","board","v"],
    ["kaec","Board Member (Independent)","board","v"]]},
  {id:"mohammed_n_hefni", n:"Mohammed N. Hefni", t:2, p:52, s:"realestate", roles:[
    ["kaec","Board Member (Non-Executive)","board","v"]]},
  {id:"osama_o_barayan", n:"Osama O. Barayan", t:2, p:52, s:"realestate", roles:[
    ["kaec","Board Member","board","v"]]},
  {id:"naif_s_al", n:"Naif S. Al-Hamdan", t:2, p:52, s:"realestate", roles:[
    ["lst_4020","Chairman of the Board","board","v"],
    ["rua_al_madinah","Chairman","board","ns"],
    ["jeddah_central","Board Member (PIF Representative)","board","v"],
    ["kaec","Board Member (Non-Executive)","board","v"]]},
  {id:"mansour_a_al", n:"Mansour A. Al-Salem", t:2, p:52, s:"realestate", roles:[
    ["kaec","Board Member","board","v"]]},
  {id:"hesham_a_heikal", n:"Hesham A. Heikal", t:2, p:52, s:"realestate", roles:[
    ["kaec","Board Member (Independent)","board","v"]]},
  {id:"abdulaziz_ibrahim_alnowaiser", n:"Abdulaziz Ibrahim Alnowaiser", t:2, p:58, s:"realestate", roles:[
    ["lst_8010","Chairman of the Board","board","v"],
    ["kaec","Chief Executive Officer (until Oct 2026)","executive","v","former:until Oct 2026"]],
    note:"Resigned as CEO of Emaar, The Economic City (KAEC); succeeded by Naif Saleh AlHamdan."},
  {id:"naif_saleh_alhamdan", n:"Naif Saleh AlHamdan", t:2, p:60, s:"realestate", roles:[
    ["kaec","Chief Executive Officer","executive","ns"]],
    note:"Named CEO of Emaar, The Economic City (KAEC) Oct 2026, succeeding Abdulaziz Ibrahim Alnowaiser."},
  {id:"mohammed_i_alarifi", n:"Mohammed I. Alarifi", t:2, p:58, s:"realestate", roles:[
    ["alpha_capital","Board Member","board","v"],
    ["kaec","Chief Financial Officer","executive","v"]]},
  {id:"majid_abdullah_matbouly", n:"Majid Abdullah Matbouly", t:2, p:58, s:"realestate", roles:[
    ["kaec","Chief Industrial Valley Officer & Chief Operating Officer (Acting)","executive","v"]]},
  {id:"ali_alkhatib", n:"Ali Alkhatib", t:2, p:58, s:"realestate", roles:[
    ["kaec","Chief Investment Officer","executive","v"]]},
  {id:"rayan_muhialdeen", n:"Rayan Muhialdeen", t:2, p:58, s:"realestate", roles:[
    ["kaec","Chief of Staff","executive","v"]]},
  {id:"fadi_jamal", n:"Fadi Jamal", t:2, p:58, s:"realestate", roles:[
    ["kaec","Executive Director, Head of Internal Audit","executive","v"]]},
  {id:"khalid_bin_mohammed", n:"Khalid bin Mohammed Al-Salem", t:2, p:62, s:"gov", roles:[
    ["lst_2083","Non-Executive Chairman","board","v"],
    ["rcjy","President of RCJY / Vice Chairman of the Board","board","v"]]},
  {id:"faisal_mohammed_f", n:"Faisal Mohammed F Almoammar", t:2, p:52, s:"gov", roles:[
    ["rcjy","Board Member (Head of Advisors Unit, Ministry of Finance)","board","v"]]},
  {id:"mazen_mohammed_al", n:"Mazen Mohammed Al-Mulla", t:2, p:52, s:"gov", roles:[
    ["rcjy","Deputy Minister for Optimal Allocation of Energy Resources / Board Member","board","v"]]},
  {id:"khalid_al_dughaither", n:"Khalid Al-Dughaither", t:2, p:52, s:"gov", roles:[
    ["rcjy","Deputy Minister for Regulations and Legal Affairs / Board Member","board","v"]]},
  {id:"abdullah_al_dubaikhi", n:"Abdullah Al-Dubaikhi", t:2, p:52, s:"gov", roles:[
    ["matarat","Board Member","board","v"],
    ["rcjy","Assistant Minister of Investment / Board Member","board","v"]]},
  {id:"abdullah_bin_saleh_b", n:"Abdullah bin Saleh Al-Suwailim", t:2, p:52, s:"gov", roles:[
    ["rcjy","Vice President of the Western Manufacturing Sector, Saudi Aramco / Board Member","board","v"]]},
  {id:"mohammed_bin_ali", n:"Mohammed bin Ali Al-Majdouie", t:2, p:60, s:"gov", roles:[
    ["rcjy","Chief Executive Officer, Almajdouie Logistics / Board Member","board","v"]]},
  {id:"fahad_bin_abdullah_b_b", n:"Fahad bin Abdullah Al-Dossari", t:2, p:58, s:"gov", roles:[
    ["gastat","President of GASTAT","executive","v"]]},
  {id:"mansour_bin_madi", n:"Mansour bin Madi", t:2, p:62, s:"finance", roles:[
    ["redf","Chief Executive Officer and Deputy Chairman of the Board","executive","ns"]]},
  {id:"fahad_khalid_alsaud", n:"Fahad Khalid AlSaud", t:2, p:60, s:"finance", roles:[
    ["alpha_capital","Managing Director & CEO","executive","v"]]},
  {id:"khalifa_a_almulhim", n:"Khalifa A. AlMulhim", t:2, p:62, s:"finance", roles:[
    ["alpha_capital","Board Member (also widely reported externally as Board Chairman - unconfirmed on official site)","board","v"]]},
  {id:"ibrahim_n_alnaeem", n:"Ibrahim N. AlNaeem", t:2, p:52, s:"finance", roles:[
    ["alpha_capital","Board Member","board","v"]]},
  {id:"abdul_malik_al", n:"Abdul Malik Al-Othaim", t:2, p:52, s:"finance", roles:[
    ["alpha_capital","Board Member","board","v"]]},
  {id:"saleh_s_al", n:"Saleh S. Al Rasheed", t:2, p:52, s:"finance", roles:[
    ["alpha_capital","Board Member","board","v"]]},
  {id:"ali_m_masmali", n:"Ali M. Masmali", t:2, p:58, s:"education", roles:[
    ["king_saud_university","Acting President","executive","v"]]},
  {id:"abdullah_alsalman", n:"Abdullah Alsalman", t:2, p:58, s:"education", roles:[
    ["king_saud_university","Vice President","executive","v"]]},
  {id:"abdullah_bin_mohammed_b_b", n:"Abdullah bin Mohammed Sugair", t:2, p:58, s:"education", roles:[
    ["king_saud_university","Vice President for Projects","executive","v"]]},
  {id:"yazeed_a_al_b", n:"Yazeed A. Al-Sheikh", t:2, p:58, s:"education", roles:[
    ["king_saud_university","Vice President for Graduate Studies and Scientific Research","executive","v"]]},
  {id:"nasser_m_al", n:"Nasser M. Al-Daghri", t:2, p:58, s:"education", roles:[
    ["king_saud_university","Vice President for Educational and Academic Affairs","executive","v"]]},
  {id:"youssef_bin_abdullah", n:"Youssef bin Abdullah Al-Bunyan", t:2, p:62, s:"education", roles:[
    ["king_saud_university","Chairman of the Board of Directors","board","v"]]},
  {id:"mesfer_al_zahrani", n:"Mesfer Al-Zahrani", t:2, p:58, s:"education", roles:[
    ["kfupm","Vice President of Academic Affairs","executive","v"]]},
  {id:"ali_al_shaikhi", n:"Ali Al-Shaikhi", t:2, p:58, s:"education", roles:[
    ["kfupm","Vice President of Research and Innovation","executive","v"]]},
  {id:"ahmed_alojairi", n:"Ahmed Alojairi", t:2, p:58, s:"education", roles:[
    ["kfupm","Vice President of Administration and Finance","executive","v"]]},
  {id:"tareef_bin_yousuf", n:"Tareef bin Yousuf Alaama", t:2, p:58, s:"education", roles:[
    ["king_abdulaziz_univ","President","executive","v"]]},
  {id:"mohammed_reda_ali", n:"Mohammed Reda Ali Kabli", t:2, p:58, s:"education", roles:[
    ["king_abdulaziz_univ","Vice President for Educational Affairs","executive","v"]]},
  {id:"mohammed_ahmed_al", n:"Mohammed Ahmed Al-Amoudi", t:2, p:58, s:"education", roles:[
    ["king_abdulaziz_univ","Vice President for Campus Life and Operations","executive","v"]]},
  {id:"yoosef_abushark", n:"Yoosef Abushark", t:2, p:58, s:"education", roles:[
    ["king_abdulaziz_univ","Vice President for Transformation and Strategy","executive","v"]]},
  {id:"princess_maha_bint", n:"Princess Maha bint Mishari bin Abdulaziz Al Saud", t:2, p:60, s:"education", roles:[
    ["fii_institute","Chief Executive Officer","executive","v"]]},
  {id:"richard_attias", n:"Richard Attias", t:2, p:62, s:"education", roles:[
    ["fii_institute","Chairman of the Executive Committee","executive","v"]]},
  {id:"hassan_bin_mohammed", n:"Hassan bin Mohammed Al-Asmari", t:2, p:58, s:"comm", roles:[
    ["saudi_press_agency","Acting President","executive","v"]]},
  {id:"michael_walsh", n:"Michael Walsh", t:2, p:60, s:"health", roles:[
    ["jhah","Chief Executive","executive","v"]]},
  {id:"bandar_al_knawy", n:"Bandar Al Knawy", t:2, p:60, s:"health", roles:[
    ["ksau_hs","President","executive","ns"],
    ["mngha","Chief Executive Officer","executive","v"]]},
  {id:"saleh_alqahtani", n:"Saleh Alqahtani", t:2, p:62, s:"health", roles:[
    ["kfshrc","Vice Chairman of the Board","board","v"]]},
  {id:"majid_alfayyadh", n:"Majid Alfayyadh", t:2, p:60, s:"health", roles:[
    ["kfshrc","Chief Executive Officer","executive","v"]]},
  {id:"mohammed_alabdulaali", n:"Mohammed Alabdulaali", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"abdulaziz_almosaad", n:"Abdulaziz Almosaad", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"yasser_alquhidan", n:"Yasser Alquhidan", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"abdullah_jefri", n:"Abdullah Jefri", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"thomas_coffman", n:"Thomas Coffman", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"paul_rothman", n:"Paul Rothman", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"david_roberts", n:"David Roberts", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"abdallah_daar", n:"Abdallah Daar", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"bjorn_zoega", n:"Bjorn Zoega", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"ross_wilson", n:"Ross Wilson", t:2, p:52, s:"health", roles:[
    ["kfshrc","Board Member","board","v"]]},
  {id:"nezar_banabeela", n:"Nezar Banabeela", t:2, p:60, s:"comm", roles:[
    ["mobily","Chief Executive Officer","executive","v"]]},
  {id:"ibrahim_altukhifi", n:"Ibrahim Altukhifi", t:2, p:58, s:"comm", roles:[
    ["mobily","Chief Finance Officer","executive","v"]]},
  {id:"alaa_a_malki", n:"Alaa A. Malki", t:2, p:58, s:"comm", roles:[
    ["mobily","Chief Technology Officer","executive","v"]]},
  {id:"mohammed_k_al_b", n:"Mohammed K. Al Shammari", t:2, p:58, s:"comm", roles:[
    ["mobily","Chief Human Resources Officer","executive","v"]]},
  {id:"majed_a_alotaibi", n:"Majed A. Alotaibi", t:2, p:58, s:"comm", roles:[
    ["mobily","Chief Business Officer","executive","v"]]},
  {id:"mohamed_ali_rashed", n:"Mohamed Ali Rashed Alabbar", t:2, p:62, s:"consumer_disc", roles:[
    ["noon","Founder & Chairman","board","ns"],
    ["lst_6015","Chairman of the Board","board","v"]]},
  {id:"kesri_singh", n:"Kesri Singh", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_6015","Non-Executive Director","board","v"]]},
  {id:"tracy_ann_gehlan", n:"Tracy Ann Gehlan", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_6015","Independent Non-Executive Director","board","v"]]},
  {id:"graham_denis_allan", n:"Graham Denis Allan", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_6015","Independent Non-Executive Director","board","v"]]},
  {id:"majed_khalid_alassaf", n:"Majed Khalid Alassaf", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_6015","Board Director (approved AGM Dec 4, 2025)","board","ns"]]},
  {id:"amarpal_sandhu", n:"Amarpal Sandhu", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_6015","Chief Executive Officer","executive","v"]]},
  {id:"rahul_mathur", n:"Rahul Mathur", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_6015","Chief Financial Officer","executive","v"]]},
  {id:"harsh_bansal", n:"Harsh Bansal", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_6015","Chief Operating Officer – KFC & Pizza Hut","executive","v"]]},
  {id:"ramandeep_virdi", n:"Ramandeep Virdi", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_6015","Chief Information Officer","executive","v"]]},
  {id:"vishal_bhatia", n:"Vishal Bhatia", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_6015","Chief Digital Officer","executive","v"]]},
  {id:"dusan_folta", n:"Dusan Folta", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_6015","Chief Development Officer","executive","v"]]},
  {id:"maria_escobar", n:"Maria Escobar", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_6015","Head of Human Capital","executive","v"]]},
  {id:"pujeet_parekh", n:"Pujeet Parekh", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_6015","Head of Investor Relations","executive","v"]]},
  {id:"deba_adhya", n:"Deba Adhya", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_6015","Head of Procurement & Supply Chain","executive","v"]]},
  {id:"turki_bin_talal", n:"Turki bin Talal bin Abdulaziz Al Saud", t:2, p:52, s:"consumer_disc", roles:[
    ["soudah_dev","Board Member","board","v"]]},
  {id:"khalid_bin_sattam", n:"Khalid bin Sattam bin Saud Al Saud", t:2, p:52, s:"consumer_disc", roles:[
    ["soudah_dev","Board Member","board","v"]]},
  {id:"mosa_alomran", n:"Mosa Alomran", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4072","Director - Non-Independent Non-Executive","board","v"],
    ["soudah_dev","Board Member","board","v"]]},
  {id:"saleh_bin_ibrahim", n:"Saleh bin Ibrahim Aloraini", t:2, p:60, s:"consumer_disc", roles:[
    ["kafd","Board Member","board","v"],
    ["soudah_dev","Chief Executive Officer","executive","v"]]},
  {id:"marco_mejia", n:"Marco Mejia", t:2, p:60, s:"industry", roles:[
    ["ksia","Acting Chief Executive Officer","executive","v"]]},
  {id:"abdulaziz_bin_ibrahim", n:"Abdulaziz bin Ibrahim Alissa", t:2, p:52, s:"realestate", roles:[
    ["alula_dev","Board Member","board","ns"]]},
  {id:"abdullah_bin_farid", n:"Abdullah bin Farid Shaker", t:2, p:52, s:"realestate", roles:[
    ["badeel","Vice Chairman","board","v"],
    ["alula_dev","Board Member","board","ns"]]},
  {id:"mousa_bin_omran", n:"Mousa bin Omran Al-Omran", t:2, p:52, s:"realestate", roles:[
    ["alula_dev","Board Member","board","ns"]]},
  {id:"majid_abdullah_al", n:"Majid Abdullah Al-Kasabi", t:2, p:52, s:"realestate", roles:[
    ["jeddah_central","Board Member (Minister of Commerce)","board","v"]]},
  {id:"saleh_ali_al", n:"Saleh Ali Al-Turki", t:2, p:52, s:"realestate", roles:[
    ["jeddah_central","Board Member (Mayor of Jeddah Municipality)","board","v"]]},
  {id:"read_ibrahim_al", n:"Read Ibrahim Al Mudaiheem", t:2, p:62, s:"realestate", roles:[
    ["jeddah_central","Board Member (JedCo Chairman)","board","v"]]},
  {id:"ahmed_a_al", n:"Ahmed A. Al Sulaim", t:2, p:60, s:"realestate", roles:[
    ["jeddah_central","Chief Executive Officer","executive","v"]]},
  {id:"amer_albahiti", n:"Amer Albahiti", t:2, p:58, s:"realestate", roles:[
    ["jeddah_central","Chief Delivery Officer","executive","v"]]},
  {id:"mardi_al_mansour", n:"Mardi Al Mansour", t:2, p:58, s:"realestate", roles:[
    ["jeddah_central","Chief of Staff","executive","v"]]},
  {id:"omar_al_senayen", n:"Omar Al Senayen", t:2, p:58, s:"realestate", roles:[
    ["jeddah_central","Chief Financial Officer","executive","v"]]},
  {id:"wissam_fasih_al", n:"Wissam Fasih Al-Din", t:2, p:58, s:"realestate", roles:[
    ["jeddah_central","Chief Customer Experience Officer","executive","v"]]},
  {id:"ahmed_alaredhi", n:"Ahmed Alaredhi", t:2, p:58, s:"realestate", roles:[
    ["jeddah_central","Chief Human Capital Officer","executive","v"]]},
  {id:"danny_townsend", n:"Danny Townsend", t:2, p:60, s:"consumer_disc", roles:[
    ["surj_sports","Chief Executive Officer","executive","v"]]},
  {id:"bandr_bin_mogren", n:"Bandr bin Mogren", t:2, p:62, s:"consumer_disc", roles:[
    ["surj_sports","Chairman","board","ns"]]},
  {id:"taylor_agisim", n:"Taylor Agisim", t:2, p:58, s:"consumer_disc", roles:[
    ["surj_sports","Chief Strategy & Corporate Development Officer","executive","ns"]]},
  {id:"norah_bin_khathllan", n:"Norah bin Khathllan", t:2, p:58, s:"consumer_disc", roles:[
    ["surj_sports","Director of Marketing and Communications","executive","ns"]]},
  {id:"omar_alkhalb", n:"Omar Alkhalb", t:2, p:58, s:"consumer_disc", roles:[
    ["surj_sports","Chief Operating Officer","executive","ns"]]},
  {id:"chloe_targett_adams", n:"Chloe Targett-Adams", t:2, p:58, s:"consumer_disc", roles:[
    ["surj_sports","Chief Commercial Officer","executive","ns"]]},
  {id:"eugenia_greco", n:"Eugenia Greco", t:2, p:58, s:"consumer_disc", roles:[
    ["surj_sports","General Counsel","executive","ns"]]},
  {id:"meshari_alsuhaim", n:"Meshari Alsuhaim", t:2, p:58, s:"consumer_disc", roles:[
    ["surj_sports","Chief Financial Officer","executive","ns"]]},
  {id:"james_rutherford", n:"James Rutherford", t:2, p:52, s:"materials", roles:[
    ["manara_minerals","Non-Executive Director","board","v"]]},
  {id:"sajjad_cheema", n:"Sajjad Cheema", t:2, p:52, s:"materials", roles:[
    ["manara_minerals","Non-Executive Director","board","v"]]},
  {id:"tarmo_haehnsen", n:"Tarmo Haehnsen", t:2, p:60, s:"materials", roles:[
    ["manara_minerals","Acting CEO & Chief Investment Officer","executive","v"]]},
  {id:"fawaz_al_enazi", n:"Fawaz Al Enazi", t:2, p:58, s:"materials", roles:[
    ["manara_minerals","Chief Financial Officer","executive","v"]]},
  {id:"sahar_sewaralthahab", n:"Sahar Sewaralthahab", t:2, p:58, s:"materials", roles:[
    ["manara_minerals","Investment Director","executive","v"]]},
  {id:"muhammad_jaffer", n:"Muhammad Jaffer", t:2, p:58, s:"materials", roles:[
    ["manara_minerals","Investment Director","executive","v"]]},
  {id:"nick_slade", n:"Nick Slade", t:2, p:58, s:"materials", roles:[
    ["manara_minerals","Technical Director","executive","v"]]},
  {id:"remi_goron", n:"Remi Goron", t:2, p:58, s:"materials", roles:[
    ["manara_minerals","Chief Risk Officer","executive","ns"]]},
  {id:"elizabeth_breen", n:"Elizabeth Breen", t:2, p:58, s:"materials", roles:[
    ["manara_minerals","Chief Legal Officer","executive","ns"]]},
  {id:"faisal_bin_bandar", n:"Faisal bin Bandar bin Abdulaziz", t:2, p:52, s:"gov", roles:[
    ["rcrc","Board Member","board","v"]]},
  {id:"mohammed_bin_abdulrahman", n:"Mohammed bin Abdulrahman bin Abdulaziz", t:2, p:52, s:"gov", roles:[
    ["rcrc","Board Member (Deputy Governor of Riyadh Province)","board","v"]]},
  {id:"rakan_bin_salman", n:"Rakan bin Salman bin Abdulaziz", t:2, p:52, s:"gov", roles:[
    ["rcrc","Board Member (Governor of Diriyah)","board","v"]]},
  {id:"majid_bin_abdullah", n:"Majid bin Abdullah Al Kassabi", t:2, p:52, s:"gov", roles:[
    ["saso","Minister of Commerce; Chairman of the Board of Directors","board","v"],
    ["roshn","Board Member","board","v"],
    ["rcrc","Board Member (Minister of Commerce)","board","v"]]},
  {id:"abdulrahman_bin_abdulmohsen", n:"Abdulrahman bin Abdulmohsen Al-Fadli", t:2, p:52, s:"gov", roles:[
    ["rcrc","Board Member (Minister of Environment, Water and Agriculture)","board","v"]]},
  {id:"tawfiq_bin_fawzan", n:"Tawfiq bin Fawzan Al-Rabiah", t:2, p:58, s:"gov", roles:[
    ["hajj_umrah_min","Minister of Hajj and Umrah","executive","v"]]},
  {id:"abdelfattah_bin_suliman", n:"Abdelfattah bin Suliman Mashat", t:2, p:58, s:"gov", roles:[
    ["hajj_umrah_min","Deputy Minister of Hajj and Umrah","executive","v"]]},
  {id:"al_hassan_bin", n:"Al-Hassan bin Yahya Al-Manakhrah", t:2, p:58, s:"gov", roles:[
    ["hajj_umrah_min","Assistant Minister of Hajj and Umrah","executive","v"]]},
  {id:"abdulaziz_bin_abdulrahim", n:"Abdulaziz bin Abdulrahim Mohammed Wazzan", t:2, p:58, s:"gov", roles:[
    ["hajj_umrah_min","Deputy Minister for Visit Affairs / Hajj and Umrah Services","executive","v"]]},
  {id:"abdulaziz_bin_sulaiman", n:"Abdulaziz bin Sulaiman bin Saud Al-Mutahmi", t:2, p:58, s:"gov", roles:[
    ["hajj_umrah_min","Deputy Minister for Planning and Digital Transformation","executive","v"]]},
  {id:"abdulmohsen_bin_abdulrahman", n:"Abdulmohsen bin Abdulrahman Al-Salem", t:2, p:58, s:"gov", roles:[
    ["hajj_umrah_min","Deputy Minister for Umrah Affairs","executive","v"]]},
  {id:"hidaya_bint_waleed", n:"Hidaya bint Waleed Bakhurji", t:2, p:58, s:"gov", roles:[
    ["hajj_umrah_min","Deputy Minister for Shared Services","executive","v"]]},
  {id:"awad_m_al", n:"Awad M. Al-Maker", t:2, p:52, s:"materials", roles:[
    ["yanpet","Board Member","board","v"]]},
  {id:"fahad_alajlan", n:"Fahad Alajlan", t:2, p:58, s:"education", roles:[
    ["ajlan","Group CEO","executive","ns"],
    ["kapsarc","President","executive","v"]]},
  {id:"axel_pierru", n:"Axel Pierru", t:2, p:58, s:"education", roles:[
    ["kapsarc","Vice President, Knowledge & Analysis","executive","v"]]},
  {id:"saad_al_qarni", n:"Saad Al Qarni", t:2, p:58, s:"education", roles:[
    ["kapsarc","Vice President, Finance and Operations","executive","v"]]},
  {id:"najla_bint_abdullah", n:"Najla bint Abdullah Al-Tuwaijri", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","President","executive","v"]]},
  {id:"fawzia_bint_suleiman", n:"Fawzia bint Suleiman Al-Amro", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","Vice Rector for Graduate Studies and Scientific Research","executive","v"]]},
  {id:"farah_bint_mansour", n:"Farah bint Mansour Al-Askar", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","Vice Rector for Academic Affairs","executive","v"]]},
  {id:"mashael_bint_oaidh", n:"Mashael bint Oaidh Almutairi", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","Vice Rector for Assets and Investment","executive","v"]]},
  {id:"ghada_abdulrahman_alomani", n:"Ghada Abdulrahman Alomani", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","Dean of Admission and Registration","executive","v"]]},
  {id:"deena_bint_abdulaziz", n:"Deena bint Abdulaziz Al-Hammadi", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","Dean of Development & Consulting Services Institute","executive","v"]]},
  {id:"dunia_bint_abdulaziz", n:"Dunia bint Abdulaziz Alfarraj", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","Dean of Student Affairs","executive","v"]]},
  {id:"ma_ali_bint", n:"Ma'ali bint Ibrahim Alabdulhafith", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","Dean of Scientific Research and Libraries","executive","v"]]},
  {id:"maha_bint_meshal", n:"Maha bint Meshal Alrasheed", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","Dean of Graduate Studies","executive","v"]]},
  {id:"alaa_bint_saleh", n:"Alaa bint Saleh Alluhaidan", t:2, p:58, s:"education", roles:[
    ["princess_nourah_univ","Dean of Development and Quality","executive","v"]]},
  {id:"fahad_bin_saleh", n:"Fahad bin Saleh Al-Ghofaili", t:2, p:60, s:"health", roles:[
    ["kfmc","Chief Executive Officer, King Fahd Medical City","executive","ns"]]},
  {id:"ayed_al_jeaid", n:"Ayed Al-Jeaid", t:2, p:62, s:"industry", roles:[
    ["lst_4264","Chairman","board","v"]]},
  {id:"bander_al_mohanna", n:"Bander Al-Mohanna", t:2, p:60, s:"industry", roles:[
    ["lst_4264","Chief Executive Officer and Managing Director","executive","v"]]},
  {id:"hamad_ali_al", n:"Hamad Ali Al-Sagri", t:2, p:62, s:"conglomerate", roles:[
    ["lst_1830","Vice Chairman & Managing Director","board","ns"],
    ["al_sagri","Chairman","board","ns"]]},
  {id:"ali_al_sagri", n:"Ali Al-Sagri", t:2, p:60, s:"conglomerate", roles:[
    ["lst_1830","Chairman","board","ns"],
    ["al_sagri","Managing Director","executive","ns"],
    ["al_sagri","Board Member","board","ns"]]},
  {id:"stefan_feuerstein", n:"Stefan Feuerstein", t:2, p:62, s:"conglomerate", roles:[
    ["alfaisaliah","Chairman of the Board (Al Faisaliah Electronics and Systems Company)","board","ns"]]},
  {id:"khaled_juffali", n:"Khaled Juffali", t:2, p:62, s:"conglomerate", roles:[
    ["juffali_automotive","Chairman, E.A. Juffali & Brothers (parent group that wholly owns Juffali Automotive Company)","board","ns"],
    ["juffali","Chairman","board","ns"]]},
  {id:"dana_juffali", n:"Dana Juffali", t:2, p:52, s:"conglomerate", roles:[
    ["juffali","Board Member","board","ns"]]},
  {id:"chenghez_khan", n:"Chenghez Khan", t:2, p:60, s:"conglomerate", roles:[
    ["juffali_automotive","General Manager","executive","ns"],
    ["juffali","Chief Executive Officer (Juffali Automotive Company)","executive","ns"]]},
  {id:"basim_wali", n:"Basim Wali", t:2, p:58, s:"conglomerate", roles:[
    ["juffali","Director of Marketing and Development (Juffali Automotive Company)","executive","ns"]]},
  {id:"essam_al_shiha", n:"Essam Al-Shiha", t:2, p:60, s:"conglomerate", roles:[
    ["saudi_bus_machines","President & Chief Executive Officer","executive","v"]]},
  {id:"waleed_y_zahid", n:"Waleed Y. Zahid", t:2, p:62, s:"consumer_disc", roles:[
    ["zahid","Group Chairman","board","v"]]},
  {id:"haytham_w_zahid", n:"Haytham W. Zahid", t:2, p:60, s:"consumer_disc", roles:[
    ["zahid","Group CEO","executive","v"]]},
  {id:"hamza_w_zahid", n:"Hamza W. Zahid", t:2, p:58, s:"consumer_disc", roles:[
    ["zahid","Group President - Heavy Machinery Sector","executive","v"]]},
  {id:"erdi_kursunoglu", n:"Erdi Kursunoglu", t:2, p:58, s:"consumer_disc", roles:[
    ["zahid","Group CFO","executive","v"]]},
  {id:"aladdin_sami", n:"Aladdin Sami", t:2, p:46, s:"consumer_disc", roles:[
    ["zahid","VP Investments and EMD (Zahid Group Holding)","executive","v"]]},
  {id:"thamir_alsadoun", n:"Thamir Alsadoun", t:2, p:60, s:"gov", roles:[
    ["expo_2030","Deputy Chief Executive Officer","executive","ns"]]},
  {id:"hisham_alsheikh", n:"Hisham AlSheikh", t:2, p:58, s:"gov", roles:[
    ["expo_2030","Chief Shared Services Officer","executive","ns"]]},
  {id:"jawad_abdulsamad", n:"Jawad Abdulsamad", t:2, p:58, s:"gov", roles:[
    ["expo_2030","Chief Strategy and Integration Officer","executive","ns"]]},
  {id:"abdulaziz_alghannam", n:"Abdulaziz Alghannam", t:2, p:58, s:"gov", roles:[
    ["expo_2030","Senior General Director","executive","ns"]]},
  {id:"abdulaziz_alaqel", n:"Abdulaziz Alaqel", t:2, p:58, s:"gov", roles:[
    ["expo_2030","Chief Development Officer","executive","ns"]]},
  {id:"turki_al_wasaidi", n:"Turki Al Wasaidi", t:2, p:58, s:"health", roles:[
    ["mngha","Executive Director of Medical Services (Prince Mohammed Bin Abdulaziz Hospital - Al Madinah)","executive","v"]]},
  {id:"amar_al_hasani", n:"Amar Al Hasani", t:2, p:58, s:"health", roles:[
    ["mngha","Deputy Executive Director of Medical Services (Prince Mohammed Bin Abdulaziz Hospital - Al Madinah)","executive","v"]]},
  {id:"mansour_al_askar", n:"Mansour Al Askar", t:2, p:58, s:"health", roles:[
    ["mngha","Executive Director of Operations (Prince Mohammed Bin Abdulaziz Hospital - Al Madinah)","executive","v"]]},
  {id:"raed_abdullah_ibrahim", n:"Raed Abdullah Ibrahim Bin Ahmed", t:2, p:62, s:"tech", roles:[
    ["lst_7203","Chairman","board","v"]]},
  {id:"khaled_abdulaziz_alghoneim", n:"Khaled Abdulaziz Alghoneim", t:2, p:52, s:"tech", roles:[
    ["obeikan","Board Member","board","v"],
    ["lst_7203","Board Member","board","ns"]]},
  {id:"issam_abdullah_khalaf", n:"Issam Abdullah Khalaf Al Waqit", t:2, p:52, s:"tech", roles:[
    ["lst_7203","Board Member","board","ns"]]},
  {id:"yousef_abdullah_al", n:"Yousef Abdullah Al Shelash", t:2, p:62, s:"realestate", roles:[
    ["lst_4300","Chairman","board","ns"]]},
  {id:"saleh_al_hathloul", n:"Saleh Al Hathloul", t:2, p:62, s:"realestate", roles:[
    ["lst_4300","Vice Chairman","board","ns"]]},
  {id:"ziad_naeem_el", n:"Ziad Naeem El Chaar", t:2, p:52, s:"realestate", roles:[
    ["dar_global","Chief Executive Officer","executive","ns"],
    ["lst_4300","Board Member","board","ns"]]},
  {id:"ibrahim_al_moammar", n:"Ibrahim Al Moammar", t:2, p:60, s:"tech", roles:[
    ["lst_7202","Chief Executive Officer","executive","ns"]]},
  {id:"murad_alsayed", n:"Murad AlSayed", t:2, p:58, s:"gov", roles:[
    ["expo_2030","Chief Delivery Officer","executive","ns"]]},
  {id:"muhammad_al_nuwaiser", n:"Muhammad Al-Nuwaiser", t:2, p:60, s:"health", roles:[
    ["lst_2140","Chief Executive Officer","executive","ns"]]},
  {id:"fabien_toscano", n:"Fabien Toscano", t:2, p:60, s:"realestate", roles:[
    ["jeddah_economic","Chief Executive Officer","executive","ns"]]},
  {id:"raed_bin_hassan", n:"Raed bin Hassan Alidrissi", t:2, p:60, s:"gov", roles:[
    ["matarat","Chief Executive Officer","executive","ns"]]},
  {id:"mansour_almaiman", n:"Mansour Almaiman", t:2, p:52, s:"sovereign", roles:[
    ["sanabil","Board Member","board","v"]]},
  {id:"abdullah_alabdulgader", n:"Abdullah Alabdulgader", t:2, p:52, s:"sovereign", roles:[
    ["sanabil","Board Member","board","v"]]},
  {id:"turki_alnowaiser", n:"Turki Alnowaiser", t:2, p:52, s:"sovereign", roles:[
    ["sanabil","Board Member","board","v"]]},
  {id:"turki_almalik", n:"Turki Almalik", t:2, p:60, s:"sovereign", roles:[
    ["sanabil","Deputy CEO & COO","executive","v"]]},
  {id:"dirhem_abdo_saeed", n:"Dirhem Abdo Saeed", t:2, p:62, s:"conglomerate", roles:[
    ["hsa","Chairman of the Board","board","v"]]},
  {id:"abdulgabbar_hayel_saeed", n:"Abdulgabbar Hayel Saeed", t:2, p:62, s:"conglomerate", roles:[
    ["hsa","Chairman of the Owners' Representatives Board","board","v"]]},
  {id:"abdulaziz_alturki", n:"Abdulaziz AlTurki", t:2, p:62, s:"energy", roles:[
    ["rawabi","Group Chairman","board","v"]]},
  {id:"osman_a_ibrahim", n:"Osman A. Ibrahim", t:2, p:60, s:"energy", roles:[
    ["rawabi","Group President & CEO","executive","v"]]},
  {id:"ali_a_alturki", n:"Ali A. AlTurki", t:2, p:62, s:"energy", roles:[
    ["rawabi","Group Vice Chairman","board","v"]]},
  {id:"alain_cousin", n:"Alain Cousin", t:2, p:52, s:"energy", roles:[
    ["rawabi","Director","board","v"]]},
  {id:"mohammed_yusof_rafie", n:"Mohammed Yusof Rafie", t:2, p:52, s:"energy", roles:[
    ["rawabi","Director","board","v"]]},
  {id:"noaf_alturki", n:"Noaf AlTurki", t:2, p:52, s:"energy", roles:[
    ["rawabi","Vice President Corporate Affairs & Executive Member of the Board of Directors","board","v"]]},
  {id:"khaled_elshafei", n:"Khaled ElShafei", t:2, p:58, s:"energy", roles:[
    ["rawabi","Group Finance Director and Controller","executive","v"]]},
  {id:"makarem_sobhi_batterjee", n:"Makarem Sobhi Batterjee", t:2, p:62, s:"health", roles:[
    ["bait_al_batterjee","Chairman / President","board","ns"]]},
  {id:"abdulaziz_hashim_al_anazi", n:"Abdulaziz Hashim Al-Anazi", t:2, p:62, s:"health", roles:[
    ["lst_4009","Chairman","board","v"]]},
  {id:"ahmad_abdullah_alali", n:"Ahmad Abdullah Alali", t:2, p:58, s:"health", roles:[
    ["lst_4009","Vice Chairman (Independent)","board","v"]]},
  {id:"nezar_bahabri", n:"Nezar Bahabri", t:2, p:60, s:"health", roles:[
    ["lst_4009","Chief Executive Officer","executive","v"]]},
  {id:"edward_o_byrne", n:"Edward O'Byrne", t:2, p:60, s:"finance", roles:[
    ["avilease","Chief Executive Officer","executive","ns"]]},
  {id:"keith_downey", n:"Keith Downey", t:2, p:46, s:"finance", roles:[
    ["avilease","Head of Investor Relations","executive","ns"]]},
  {id:"arnaud_martinez", n:"Arnaud Martinez", t:2, p:60, s:"industry", roles:[
    ["thc","Chief Executive Officer","executive","ns"]]},
  {id:"fahad_al_shibl", n:"Fahad Al-Shibl", t:2, p:60, s:"health", roles:[
    ["nupco","Chief Executive Officer","executive","ns"]]},
  {id:"saad_abdulaziz_al", n:"Saad Abdulaziz Al-Khalib", t:2, p:52, s:"gov", roles:[
    ["matarat","Board Member","board","ns"]]},
  {id:"farah_ismail", n:"Farah Ismail", t:2, p:52, s:"gov", roles:[
    ["matarat","Board Member","board","v"]]},
  {id:"abdullah_bin_mohammed_b_b_b", n:"Abdullah bin Mohammed Al Al-Sheikh", t:2, p:62, s:"gov", roles:[
    ["shura_council","Speaker (Chairman)","board","ns"]]},
  {id:"mishaal_bin_abdullah", n:"Mishaal bin Abdullah Al Salami", t:2, p:52, s:"gov", roles:[
    ["shura_council","Deputy Speaker","board","ns"]]},
  {id:"hanan_al_ahmadi", n:"Hanan Al Ahmadi", t:2, p:52, s:"gov", roles:[
    ["shura_council","Assistant Speaker","board","ns"]]},
  {id:"avinash_pangarkar", n:"Avinash Pangarkar", t:2, p:58, s:"realestate", roles:[
    ["roshn","Group Chief Financial Officer","executive","v"]]},
  {id:"oussama_kabbani", n:"Oussama Kabbani", t:2, p:58, s:"realestate", roles:[
    ["roshn","Group Chief Development Officer","executive","v"]]},
  {id:"rakan_alhuthali", n:"Rakan AlHuthali", t:2, p:58, s:"realestate", roles:[
    ["roshn","Executive Director, Governance, Risk & Compliance","executive","v"]]},
  {id:"wael_wahbeh", n:"Wael Wahbeh", t:2, p:58, s:"realestate", roles:[
    ["roshn","Group Chief Legal Officer","executive","ns"]]},
  {id:"ghada_othman_alrumayan", n:"Ghada Othman Alrumayan", t:2, p:58, s:"realestate", roles:[
    ["roshn","Group Chief Shared Services Officer","executive","ns"]]},
  {id:"nasreen_aldossary", n:"Nasreen Aldossary", t:2, p:58, s:"realestate", roles:[
    ["roshn","Chief Human Resources Officer","executive","ns"]]},
  {id:"abdulrahman_hassan_sharbatly", n:"Abdulrahman Hassan Sharbatly", t:2, p:62, s:"conglomerate", roles:[
    ["alnahla","Chairman of the Board of Directors","board","v"]]},
  {id:"ibrahim_hasan_abbas", n:"Ibrahim Hasan Abbas Sharbatly", t:2, p:62, s:"conglomerate", roles:[
    ["alnahla","Vice-Chairman of the Board of Directors","board","v"]]},
  {id:"yasser_hasan_sharbatly", n:"Yasser Hasan Sharbatly", t:2, p:52, s:"conglomerate", roles:[
    ["alnahla","Board Member","board","v"]]},
  {id:"khaled_sharbatly", n:"Khaled Sharbatly", t:2, p:58, s:"conglomerate", roles:[
    ["alnahla","Chief Investments Officer","executive","ns"]]},
  {id:"faisal_ahmed_bukhari", n:"Faisal Ahmed Bukhari", t:2, p:58, s:"conglomerate", roles:[
    ["alnahla","Group Chief Human Resources Officer","executive","ns"]]},
  {id:"sobhi_batterjee", n:"Sobhi Batterjee", t:2, p:62, s:"health", roles:[
    ["bait_al_batterjee","Founder & Chairman","board","ns"]]},
  {id:"ajlan_mohamed_alajlan", n:"Ajlan Mohamed AlAjlan", t:2, p:60, s:"conglomerate", roles:[
    ["ajlan","Group Managing Director","executive","v"]]},
  {id:"mohammad_al_ajlan", n:"Mohammad Al Ajlan", t:2, p:62, s:"conglomerate", roles:[
    ["ajlan","Deputy Chairman","board","v"]]},
  {id:"abdallah_obeikan", n:"Abdallah Obeikan", t:2, p:60, s:"industry", roles:[
    ["obeikan","Group CEO","executive","ns"]]},
  {id:"ayedh_al_qahtani", n:"Ayedh Al-Qahtani", t:2, p:62, s:"realestate", roles:[
    ["sumou","Chairman","board","ns"]]},
  {id:"saeed_salem_al", n:"Saeed Salem Al Nahdi", t:2, p:62, s:"realestate", roles:[
    ["sumou","CEO & Vice Chairman","executive","ns"]]},
  {id:"khalid_nahas", n:"Khalid Nahas", t:2, p:62, s:"industry", roles:[
    ["saudi_binladin_grp","Chairman (Binladin Group Global Holding Company)","board","ns"]]},
  {id:"grigoris_christofides", n:"Grigoris Christofides", t:2, p:58, s:"industry", roles:[
    ["saudi_binladin_grp","Chief Transformation Officer","executive","ns"]]},
  {id:"mahmoud_bin_abduljabbar", n:"Mahmoud bin Abduljabbar Yamani", t:2, p:58, s:"health", roles:[
    ["kfmc","Executive Director-General of King Fahad Medical City","executive","v"]]},
  {id:"nahar_bin_muzaki", n:"Nahar bin Muzaki Al-Azmi", t:2, p:58, s:"health", roles:[
    ["kfmc","Executive Director of Medical Affairs","executive","v"]]},
  {id:"mohammed_al_kinani", n:"Mohammed Al-Kinani", t:2, p:62, s:"consumer_disc", roles:[
    ["src","Board Member","board","v"],
    ["lst_1830","Chairman, Audit & Risk Committee","board","ns"]]},
  {id:"mishal_al_mishari", n:"Mishal Al-Mishari", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_1830","Chairman, Remuneration & Nomination Committee","board","ns"]]},
  {id:"abdulelah_al_nemr", n:"Abdulelah Al-Nemr", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_1830","Chief Executive Officer","executive","ns"]]},
  {id:"moataz_al_azzawi", n:"Moataz Al-Azzawi", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_6002","Chairman","board","ns"]]},
  {id:"mohamed_albargothy", n:"Mohamed Albargothy", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_6002","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_fitaihi", n:"Ahmed Fitaihi", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_4180","Chairman (non-executive)","board","ns"]]},
  {id:"ibrahim_al_madhoun", n:"Ibrahim Al-Madhoun", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_4180","Vice Chairman (non-executive)","board","ns"]]},
  {id:"omar_al_humaidan", n:"Omar Al-Humaidan", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_2150","Chairman","board","ns"],
    ["lst_4180","Non-Executive Director","board","ns"]]},
  {id:"bayan_fakieh", n:"Bayan Fakieh", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4180","Non-Executive Director","board","ns"]]},
  {id:"ibrahim_badawood", n:"Ibrahim Badawood", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4180","Independent Director","board","ns"]]},
  {id:"suhail_qadi", n:"Suhail Qadi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4180","Independent Director","board","ns"]]},
  {id:"adnan_soufi", n:"Adnan Soufi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4180","Independent Director","board","ns"]]},
  {id:"yasser_abdulhamid", n:"Yasser Abdulhamid", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_4180","Chief Executive Officer","executive","ns"]]},
  {id:"fahd_bin_abdulrahman", n:"Fahd bin Abdulrahman Al-Jalajel", t:2, p:62, s:"health", roles:[
    ["hhc","Minister of Health and Chairman of the Board","board","v"]]},
  {id:"nasser_bin_mohammed", n:"Nasser bin Mohammed Al-Haqbani", t:2, p:60, s:"health", roles:[
    ["hhc","Chief Executive Officer","executive","v"]]},
  {id:"mansour_bin_nasser", n:"Mansour bin Nasser Alhawasi", t:2, p:52, s:"health", roles:[
    ["hhc","Board Member","board","v"]]},
  {id:"abdulrahman_bin_mohammed", n:"Abdulrahman bin Mohammed Albarrak", t:2, p:52, s:"health", roles:[
    ["hhc","Board Member","board","v"]]},
  {id:"fahd_bin_ahmad", n:"Fahd bin Ahmad Abohimed", t:2, p:52, s:"health", roles:[
    ["hhc","Board Member","board","v"]]},
  {id:"ahmad_bin_mohammed", n:"Ahmad bin Mohammed Alamri", t:2, p:52, s:"health", roles:[
    ["hhc","Board Member","board","v"]]},
  {id:"talal_bin_abdulrahman", n:"Talal bin Abdulrahman Altwaijri", t:2, p:52, s:"health", roles:[
    ["hhc","Board Member","board","v"]]},
  {id:"muhannad_bin_ahmad", n:"Muhannad bin Ahmad Basoudan", t:2, p:52, s:"health", roles:[
    ["hhc","Board Member","board","v"]]},
  {id:"malik_bin_abdulaziz", n:"Malik bin Abdulaziz Almousa", t:2, p:52, s:"health", roles:[
    ["hhc","Board Member","board","v"]]},
  {id:"haitham_abdulrahman_altraif", n:"Haitham Abdulrahman Altraif", t:2, p:52, s:"health", roles:[
    ["mof_sa","Assistant Minister for Financial Affairs","executive","v"],
    ["hhc","Board Member","board","v"]]},
  {id:"youssef_hamad_alblihid", n:"Youssef Hamad AlBlihid", t:2, p:52, s:"finance", roles:[
    ["ia","Board Member","board","v"]]},
  {id:"saleh_nasser_alomair", n:"Saleh Nasser AlOmair", t:2, p:52, s:"finance", roles:[
    ["ia","Board Member","board","v"]]},
  {id:"abdullah_bin_ahmed_b_b", n:"Abdullah bin Ahmed Al-Tuwaijri", t:2, p:52, s:"finance", roles:[
    ["ia","Board Member","board","ns"]]},
  {id:"ramez_al_ghaleb", n:"Ramez Al Ghaleb", t:2, p:58, s:"gov", roles:[
    ["jeddah_chamber","Secretary General","executive","ns"]]},
  {id:"mahmoud_yousuf_jamjoom", n:"Mahmoud Yousuf Jamjoom", t:2, p:62, s:"health", roles:[
    ["lst_4015","Chairman of the Board","board","v"]]},
  {id:"ahmed_yousuf_jamjoom", n:"Ahmed Yousuf Jamjoom", t:2, p:62, s:"health", roles:[
    ["lst_4015","Vice Chairman of the Board","board","v"]]},
  {id:"tarek_youssef_hosni", n:"Tarek Youssef Hosni", t:2, p:60, s:"health", roles:[
    ["lst_4015","Chief Executive Officer","executive","v"]]},
  {id:"anwer_mohiuddin", n:"Anwer Mohiuddin", t:2, p:58, s:"health", roles:[
    ["lst_4015","Chief Financial Officer","executive","v"]]},
  {id:"faisal_ahmed_linjawy", n:"Faisal Ahmed Linjawy", t:2, p:58, s:"health", roles:[
    ["lst_4015","Secretary of the Board of Directors","executive","v"]]},
  {id:"faris_alghannam", n:"Faris AlGhannam", t:2, p:62, s:"health", roles:[
    ["lst_4015","Independent Board Member & Chair of Audit Committee","board","v"]]},
  {id:"abdullah_bin_abdulrahman_b", n:"Abdullah bin Abdulrahman Al-Obaikan", t:2, p:62, s:"gov", roles:[
    ["riyadh_chamber","Chairman of the Board","board","v"]]},
  {id:"abdullah_bin_ibrahim", n:"Abdullah bin Ibrahim Al-Kharaif", t:2, p:62, s:"gov", roles:[
    ["riyadh_chamber","First Vice Chairman","board","v"]]},
  {id:"ajlan_bin_saad", n:"Ajlan bin Saad Al-Ajlan", t:2, p:62, s:"gov", roles:[
    ["riyadh_chamber","Second Vice Chairman","board","v"]]},
  {id:"khalid_al_quwaiz", n:"Khalid Al-Quwaiz", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"abdulaziz_al_onqari", n:"Abdulaziz Al-Onqari", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"khulood_al_dakheel", n:"Khulood Al-Dakheel", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"salem_al_ajmi", n:"Salem Al-Ajmi", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"mohammed_al_murshid", n:"Mohammed Al-Murshid", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"ziyad_al_sheikh", n:"Ziyad Al-Sheikh", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"nugaimish_al_ajmi", n:"Nugaimish Al-Ajmi", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"thamer_bin_rees", n:"Thamer bin Rees", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"abdullah_al_rumaih", n:"Abdullah Al-Rumaih", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"adnan_al_khalaf", n:"Adnan Al-Khalaf", t:2, p:52, s:"gov", roles:[
    ["l_azurde","Board Member and Chief Executive Officer / Managing Director","executive","v"],
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"latifa_al_waalan", n:"Latifa Al-Waalan", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"abdulsalam_al_majid", n:"Abdulsalam Al-Majid", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"turki_al_ajlan", n:"Turki Al-Ajlan", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"ibrahim_bin_al", n:"Ibrahim bin Al-Sheikh", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"salman_al_otaibi", n:"Salman Al-Otaibi", t:2, p:52, s:"gov", roles:[
    ["riyadh_chamber","Board Member","board","v"]]},
  {id:"nasser_bin_othman", n:"Nasser bin Othman Abu Haimed", t:2, p:58, s:"gov", roles:[
    ["riyadh_chamber","Secretary-General","executive","v"]]},
  {id:"abdullah_bin_bandar", n:"Abdullah bin Bandar Al-Mutairi", t:2, p:58, s:"gov", roles:[
    ["riyadh_chamber","Executive Director of Legal Affairs & Board Secretary","executive","v"]]},
  {id:"hosam_arab", n:"Hosam Arab", t:2, p:60, s:"finance", roles:[
    ["tabby","CEO & Co-Founder","executive","v"]]},
  {id:"daniil_barkalov", n:"Daniil Barkalov", t:2, p:58, s:"finance", roles:[
    ["tabby","COO & Co-Founder","executive","v"]]},
  {id:"moayad_alfallaj", n:"Moayad Alfallaj", t:2, p:62, s:"finance", roles:[
    ["lst_8313","Chairman of the Board","board","v"]]},
  {id:"fahad_abuhimed", n:"Fahad Abuhimed", t:2, p:62, s:"finance", roles:[
    ["lst_8313","Vice Chairman of the Board","board","v"]]},
  {id:"abdulrahman_ayban", n:"Abdulrahman Ayban", t:2, p:52, s:"finance", roles:[
    ["lst_8313","Board Member","board","v"]]},
  {id:"bandr_alhomaly", n:"Bandr Alhomaly", t:2, p:52, s:"finance", roles:[
    ["jada","Chief Executive Officer","executive","v"],
    ["lst_8313","Board Member","board","v"]]},
  {id:"fahad_almansour", n:"Fahad Almansour", t:2, p:52, s:"finance", roles:[
    ["lst_8313","Board Member","board","v"]]},
  {id:"nora_alkadi", n:"Nora Alkadi", t:2, p:52, s:"finance", roles:[
    ["lst_8313","Board Member","board","v"]]},
  {id:"abdulrahman_almalik", n:"Abdulrahman Almalik", t:2, p:52, s:"finance", roles:[
    ["lst_8313","Board Member","board","v"]]},
  {id:"turki_alsudairy", n:"Turki Alsudairy", t:2, p:52, s:"finance", roles:[
    ["lst_8313","Board Member","board","v"]]},
  {id:"zaki_al_ismail", n:"Zaki Al Ismail", t:2, p:58, s:"finance", roles:[
    ["lst_8313","Board Secretary","executive","v"]]},
  {id:"majed_bin_abdullah", n:"Majed bin Abdullah Al-Bawardi", t:2, p:62, s:"finance", roles:[
    ["lst_8313","Chairman of the Board","board","v"]]},
  {id:"nicola_garelli", n:"Nicola Garelli", t:2, p:60, s:"finance", roles:[
    ["lst_8313","Chief Executive Officer","executive","v"]]},
  {id:"abdulrahman_alharbi", n:"Abdulrahman Alharbi", t:2, p:60, s:"finance", roles:[
    ["lst_8313","Deputy CEO & Chief Technology Officer","executive","v"]]},
  {id:"saad_bin_abdulaziz", n:"Saad bin Abdulaziz Al-Khalb", t:2, p:60, s:"finance", roles:[
    ["saudi_exim","Chief Executive Officer","executive","ns"]]},
  {id:"peter_terium", n:"Peter Terium", t:2, p:60, s:"utilities", roles:[
    ["enowa","CEO","executive","ns"]]},
  {id:"vikram_natarajan", n:"Vikram Natarajan", t:2, p:60, s:"consumer_disc", roles:[
    ["kayanee","CEO","executive","ns"]]},
  {id:"maher_eldaly", n:"Maher Eldaly", t:2, p:60, s:"consumer_stap", roles:[
    ["sawani","CEO","executive","ns"]]},
  {id:"osama_bin_abdullatif", n:"Osama bin Abdullatif AlOthman", t:2, p:60, s:"finance", roles:[
    ["aseer_invest","CEO","executive","ns"]]},
  {id:"shawki_a_hayel", n:"Shawki A. Hayel Saeed", t:2, p:58, s:"conglomerate", roles:[
    ["hsa","Chief Operating Officer & Group Board Member","executive","v"]]},
  {id:"jamal_abdulwasa_hayel", n:"Jamal Abdulwasa Hayel Saeed", t:2, p:62, s:"conglomerate", roles:[
    ["hsa","Chairman - AITC","board","v"]]},
  {id:"adnan_dawood", n:"Adnan Dawood", t:2, p:60, s:"conglomerate", roles:[
    ["hsa","CEO - AITC","executive","v"]]},
  {id:"walid_ali_moh", n:"Walid Ali Moh. Saeed", t:2, p:62, s:"conglomerate", roles:[
    ["hsa","Chairman - Midstar / Group Board Member","board","v"]]},
  {id:"abdullah_ag_hayel", n:"Abdullah AG Hayel Saeed", t:2, p:62, s:"conglomerate", roles:[
    ["hsa","Vice Chairman - Midstar","board","v"]]},
  {id:"rami_mohamed_saeed", n:"Rami Mohamed Saeed", t:2, p:46, s:"conglomerate", roles:[
    ["hsa","General Manager - NuStar","executive","v"]]},
  {id:"anthony_brinkhuizen", n:"Anthony Brinkhuizen", t:2, p:60, s:"utilities", roles:[
    ["enowa","Chief Executive Officer","executive","v"]]},
  {id:"mohammed_alsudairy", n:"Mohammed Alsudairy", t:2, p:52, s:"realestate", roles:[
    ["kafd","Board Member","board","v"]]},
  {id:"bassam_albassam", n:"Bassam Albassam", t:2, p:52, s:"realestate", roles:[
    ["kafd","Board Member","board","v"]]},
  {id:"hathal_alutaibi", n:"Hathal Alutaibi", t:2, p:52, s:"realestate", roles:[
    ["kafd","Board Member","board","v"]]},
  {id:"turki_al_sudairi", n:"Turki Al Sudairi", t:2, p:52, s:"realestate", roles:[
    ["kafd","Board Member","board","v"]]},
  {id:"ayman_elariss", n:"Ayman Elariss", t:2, p:62, s:"utilities", roles:[
    ["badeel","Chairman of the Board","board","v"]]},
  {id:"basel_alfraihi", n:"Basel AlFraihi", t:2, p:52, s:"utilities", roles:[
    ["badeel","Board Member","board","v"]]},
  {id:"alessandro_moretti", n:"Alessandro Moretti", t:2, p:52, s:"utilities", roles:[
    ["badeel","Board Member","board","v"]]},
  {id:"mansour_al_qarawi", n:"Mansour Al-Qarawi", t:2, p:52, s:"utilities", roles:[
    ["dussur","Chief Executive Officer","executive","v"],
    ["badeel","Board Member","board","v"]]},
  {id:"sultan_al_homaidhi", n:"Sultan Al-Homaidhi", t:2, p:52, s:"utilities", roles:[
    ["badeel","Board Member","board","v"]]},
  {id:"sultan_al_nabulsi", n:"Sultan Al-Nabulsi", t:2, p:60, s:"utilities", roles:[
    ["badeel","Chief Executive Officer","executive","v"]]},
  {id:"abdullatif_bin_mohammed", n:"Abdullatif bin Mohammed Alabdullatif", t:2, p:62, s:"comm", roles:[
    ["saudi_press_agency","Vice Chairman of the Board","board","v"]]},
  {id:"abdulmajeed_alsukhan", n:"Abdulmajeed Alsukhan", t:2, p:60, s:"tech", roles:[
    ["tamara","Co-Founder and CEO","executive","ns"]]},
  {id:"turki_bin_zarah", n:"Turki Bin Zarah", t:2, p:58, s:"tech", roles:[
    ["tamara","Co-Founder and COO","executive","ns"]]},
  {id:"abdulmohsen_al_babtain", n:"Abdulmohsen Al Babtain", t:2, p:58, s:"tech", roles:[
    ["tamara","Co-Founder and Chief Product Officer","executive","ns"]]},
  {id:"abdulelah_saleh_alrasheedy", n:"Abdulelah Saleh AlRasheedy", t:2, p:58, s:"gov", roles:[
    ["mof_sa","Deputy Minister of Finance for Macro-Fiscal Policies","executive","v"]]},
  {id:"sultan_khalid_aljubeir", n:"Sultan Khalid Aljubeir", t:2, p:58, s:"gov", roles:[
    ["mof_sa","Deputy Minister of Finance for Organizational Services","executive","v"]]},
  {id:"khaled_bin_mohammed", n:"Khaled bin Mohammed Almahasin", t:2, p:46, s:"gov", roles:[
    ["mof_sa","Deputy Minister of Finance for Strategy and Organizational Excellence, Head of the Vision Realization Office","executive","v"]]},
  {id:"saud_hadi_albraik", n:"Saud Hadi Albraik", t:2, p:58, s:"gov", roles:[
    ["mof_sa","Deputy Minister of Finance for Public Revenues","executive","ns"]]},
  {id:"prince_abdulaziz_bin", n:"Prince Abdulaziz bin Mohammed bin Abdulaziz bin Ayyaf Al-Muqrin", t:2, p:58, s:"gov", roles:[
    ["moi_sa","Deputy Minister of Interior (acting)","executive","ns"]]},
  {id:"ibrahim_yousef_al", n:"Ibrahim Yousef Al Mubarak", t:2, p:58, s:"gov", roles:[
    ["misa","Assistant Minister of Investment","executive","v"]]},
  {id:"madhawi_a_alomran", n:"Madhawi A. AlOmran", t:2, p:58, s:"gov", roles:[
    ["misa","Assistant Deputy Minister","executive","ns"]]},
  {id:"hawazen_nassief", n:"Hawazen Nassief", t:2, p:58, s:"gov", roles:[
    ["mot_sa","Deputy Minister for International Affairs","executive","ns"]]},
  {id:"fawaz_bin_abdullah", n:"Fawaz bin Abdullah Al-Omran", t:2, p:58, s:"gov", roles:[
    ["mot_sa","Deputy Minister, Shared Services & General Supervisor of HR","executive","ns"]]},
  {id:"ramez_m_al", n:"Ramez M. Al-Ghalib", t:2, p:58, s:"gov", roles:[
    ["jeddah_chamber","Secretary General","executive","ns"]]},
  {id:"saad_mes_hel", n:"Saad Mes'hel Nimr Alotaibi", t:2, p:52, s:"gov", roles:[
    ["jeddah_chamber","Board Member","board","v"]]},
  {id:"fahd_abdulaziz_alqethami", n:"Fahd Abdulaziz Alqethami", t:2, p:52, s:"gov", roles:[
    ["jeddah_chamber","Board Member","board","v"]]},
  {id:"majid_mohl_albogami", n:"Majid Mohl Albogami", t:2, p:52, s:"gov", roles:[
    ["jeddah_chamber","Board Member","board","v"]]},
  {id:"mohammed_al_rshaid", n:"Mohammed Al-Rshaid", t:2, p:58, s:"gov", roles:[
    ["gastat","Vice President","executive","ns"]]},
  {id:"sara_alsuhaimi", n:"Sara Alsuhaimi", t:2, p:52, s:"gov", roles:[
    ["gastat","Board Member","board","ns"]]},
  {id:"david_kalisch", n:"David Kalisch", t:2, p:52, s:"gov", roles:[
    ["gastat","Board Member","board","ns"]]},
  {id:"bandar_al_samaani", n:"Bandar Al-Samaani", t:2, p:62, s:"industry", roles:[
    ["lst_1832","Chairman","board","ns"]]},
  {id:"mohammed_al_dar", n:"Mohammed Al Dar", t:2, p:60, s:"finance", roles:[
    ["lst_8311","CEO","executive","ns"]]},
  {id:"john_sampson", n:"John Sampson", t:2, p:62, s:"materials", roles:[
    ["sadara","Deputy Chairman","board","v"]]},
  {id:"khalid_y_al", n:"Khalid Y. Al Qahtani", t:2, p:52, s:"materials", roles:[
    ["aramco_digital","Board Director","board","v"],
    ["sadara","Board Member","board","v"]]},
  {id:"nawaf_k_al", n:"Nawaf K. Al Dabal", t:2, p:52, s:"materials", roles:[
    ["sadara","Board Member","board","v"]]},
  {id:"ibrahim_m_al", n:"Ibrahim M. Al Nitaifi", t:2, p:52, s:"materials", roles:[
    ["sadara","Board Member","board","v"]]},
  {id:"marco_ten_bruggencate", n:"Marco ten Bruggencate", t:2, p:52, s:"materials", roles:[
    ["sadara","Board Member","board","v"]]},
  {id:"ralph_wetzels", n:"Ralph Wetzels", t:2, p:52, s:"materials", roles:[
    ["sadara","Board Member","board","v"]]},
  {id:"moosa_al_moosa", n:"Moosa Al Moosa", t:2, p:52, s:"materials", roles:[
    ["sadara","Board Member","board","v"]]},
  {id:"charles_swartz", n:"Charles Swartz", t:2, p:52, s:"materials", roles:[
    ["sadara","Board Member","board","v"]]},
  {id:"fayez_m_al", n:"Fayez M. Al Sharef", t:2, p:60, s:"materials", roles:[
    ["sadara","Chief Executive Officer","executive","v"]]},
  {id:"walter_ramos", n:"Walter Ramos", t:2, p:58, s:"materials", roles:[
    ["sadara","Chief Financial Officer","executive","v"]]},
  {id:"ahmed_m_al_b", n:"Ahmed M. Al-Sharikh", t:2, p:58, s:"materials", roles:[
    ["sadara","Vice President, Business and Services","executive","v"]]},
  {id:"nidal_h_issa", n:"Nidal H. Issa", t:2, p:58, s:"materials", roles:[
    ["sadara","Vice President, Manufacturing & Engineering","executive","v"]]},
  {id:"prince_abdulaziz_bin_b", n:"Prince Abdulaziz bin Turki bin Faisal Al Saud", t:2, p:52, s:"realestate", roles:[
    ["qiddiya_investment","Board Member, Minister of Sports","board","v"]]},
  {id:"ahmad_bin_aqeel", n:"Ahmad bin Aqeel Al-Khatib", t:2, p:52, s:"realestate", roles:[
    ["qiddiya_investment","Board Member, Minister of Tourism","board","v"]]},
  {id:"muhannad_aldawood", n:"Muhannad AlDawood", t:2, p:58, s:"realestate", roles:[
    ["qiddiya_investment","Chief Strategy Officer","executive","v"]]},
  {id:"saud_alsheraihi", n:"Saud Alsheraihi", t:2, p:52, s:"tech", roles:[
    ["sirar_by_stc","Board Member","board","v"]]},
  {id:"suhail_alfaris", n:"Suhail Alfaris", t:2, p:52, s:"tech", roles:[
    ["sirar_by_stc","Board Member","board","v"]]},
  {id:"saleh_alfadhel", n:"Saleh Alfadhel", t:2, p:52, s:"tech", roles:[
    ["sirar_by_stc","Board Member","board","v"]]},
  {id:"waleed_alballaa", n:"Waleed Alballaa", t:2, p:52, s:"tech", roles:[
    ["sirar_by_stc","Board Member","board","v"]]},
  {id:"basem_alsallom", n:"Basem AlSallom", t:2, p:52, s:"tech", roles:[
    ["d360_bank","Board Member","board","v"],
    ["sirar_by_stc","Board Member","board","v"]]},
  {id:"yasser_alswailem", n:"Yasser Alswailem", t:2, p:60, s:"tech", roles:[
    ["sirar_by_stc","Chief Executive Officer","executive","v"]]},
  {id:"asim_alhattami", n:"Asim Alhattami", t:2, p:58, s:"tech", roles:[
    ["sirar_by_stc","Chief Financial Officer","executive","v"]]},
  {id:"sharaf_alzahrani", n:"Sharaf Alzahrani", t:2, p:58, s:"tech", roles:[
    ["sirar_by_stc","Chief Commercial Officer","executive","v"]]},
  {id:"aiman_aljumoay", n:"Aiman AlJumoay", t:2, p:58, s:"tech", roles:[
    ["sirar_by_stc","Chief Managed Services Officer","executive","v"]]},
  {id:"mohammed_aljeraisy", n:"Mohammed Aljeraisy", t:2, p:58, s:"tech", roles:[
    ["sirar_by_stc","Chief Strategy & Growth Officer","executive","v"]]},
  {id:"hossain_alshedoki", n:"Hossain Alshedoki", t:2, p:58, s:"tech", roles:[
    ["sirar_by_stc","Chief Advisory Services Officer","executive","v"]]},
  {id:"hashim_sager", n:"Hashim Sager", t:2, p:58, s:"tech", roles:[
    ["sirar_by_stc","Chief Cybersecurity Systems Integration Officer","executive","v"]]},
  {id:"abdulsalam_al_mutlaq", n:"Abdulsalam Al-Mutlaq", t:2, p:62, s:"industry", roles:[
    ["alfanar","Chairman of the Board of Directors","board","v"]]},
  {id:"sabah_al_mutlaq", n:"Sabah Al-Mutlaq", t:2, p:52, s:"industry", roles:[
    ["alfanar","Board Member","board","v"]]},
  {id:"hisham_al_mutlaq", n:"Hisham Al-Mutlaq", t:2, p:52, s:"industry", roles:[
    ["alfanar","Board Member","board","v"]]},
  {id:"jamal_mohammed_wadi", n:"Jamal Mohammed Wadi", t:2, p:52, s:"industry", roles:[
    ["alfanar","Board Member","board","v"]]},
  {id:"juergen_brunowsky", n:"Juergen Brunowsky", t:2, p:58, s:"industry", roles:[
    ["alfanar","Chief Financial Officer","executive","v"]]},
  {id:"raed_suhail_al", n:"Raed Suhail Al Eid", t:2, p:46, s:"industry", roles:[
    ["alfanar","VP of Sales & Marketing","executive","v"]]},
  {id:"mohammed_a_alireza", n:"Mohammed A. Alireza", t:2, p:62, s:"industry", roles:[
    ["xenel","Chairman","board","v"]]},
  {id:"khaled_a_alireza", n:"Khaled A. Alireza", t:2, p:62, s:"industry", roles:[
    ["xenel","Vice Chairman","board","v"]]},
  {id:"yousef_a_alireza", n:"Yousef A. Alireza", t:2, p:52, s:"industry", roles:[
    ["xenel","Board Member","board","v"]]},
  {id:"mutasim_m_alireza", n:"Mutasim M. Alireza", t:2, p:52, s:"industry", roles:[
    ["magrabi_hospitals","CEO","executive","ns"],
    ["xenel","Board Member","board","v"]]},
  {id:"aamer_a_alireza", n:"Aamer A. Alireza", t:2, p:62, s:"industry", roles:[
    ["lst_2190","Chairman","board","v"],
    ["xenel","Board Member & Executive Committee Chairman","board","v"]]},
  {id:"raaid_k_alireza", n:"Raaid K. Alireza", t:2, p:60, s:"industry", roles:[
    ["xenel","Managing Director","executive","v"]]},
  {id:"emran_m_alireza", n:"Emran M. Alireza", t:2, p:58, s:"industry", roles:[
    ["xenel","Chief Operating Officer","executive","v"]]},
  {id:"ayman_tamer", n:"Ayman Tamer", t:2, p:62, s:"health", roles:[
    ["tamer","Board Chairman (Non-Executive)","board","v"]]},
  {id:"faisal_tamer", n:"Faisal Tamer", t:2, p:62, s:"health", roles:[
    ["tamer","Board Vice Chairman (Non-Executive)","board","v"]]},
  {id:"mohammed_tamer", n:"Mohammed Tamer", t:2, p:52, s:"health", roles:[
    ["tamer","Board Member","board","v"]]},
  {id:"juergen_pohle", n:"Juergen Pohle", t:2, p:52, s:"health", roles:[
    ["tamer","Board Member","board","v"]]},
  {id:"faisal_al_saggaf", n:"Faisal Al Saggaf", t:2, p:52, s:"health", roles:[
    ["tamer","Board Member","board","v"]]},
  {id:"sunil_gupta", n:"Sunil Gupta", t:2, p:52, s:"health", roles:[
    ["tamer","Board Member","board","v"]]},
  {id:"husam_bawared", n:"Husam Bawared", t:2, p:52, s:"health", roles:[
    ["tamer","Board Member","board","v"]]},
  {id:"mohammed_taher", n:"Mohammed Taher", t:2, p:52, s:"health", roles:[
    ["tamer","Board Member","board","v"]]},
  {id:"hamad_al_jomaih", n:"Hamad Al Jomaih", t:2, p:62, s:"conglomerate", roles:[
    ["aljomaih_automotive","Chairman of the Board","board","v"],
    ["al_jomaih","Chairman","board","ns"]]},
  {id:"ibrahim_al_jomaih", n:"Ibrahim Al Jomaih", t:2, p:62, s:"conglomerate", roles:[
    ["aljomaih_automotive","Vice Chairman and Chief Executive Officer","executive","v"],
    ["al_jomaih","Vice Chairman and CEO","board","ns"]]},
  {id:"faisal_al_turki", n:"Faisal Al-Turki", t:2, p:62, s:"industry", roles:[
    ["nesma_partners","President of Nesma and Chairman of the Board","board","v"]]},
  {id:"noura_al_turki", n:"Noura Al-Turki", t:2, p:52, s:"industry", roles:[
    ["nesma_partners","Vice President and Board Member","board","v"]]},
  {id:"abdullah_al_shahrani", n:"Abdullah Al-Shahrani", t:2, p:52, s:"industry", roles:[
    ["nesma_partners","Vice President of Corporate Affairs and Board Member","board","v"]]},
  {id:"naif_al_abeedi", n:"Naif Al-Abeedi", t:2, p:60, s:"industry", roles:[
    ["nesma_partners","Chief Executive Officer of Nesma United Industries and Board Member","board","v"]]},
  {id:"shakeeb_alireza", n:"Shakeeb Alireza", t:2, p:62, s:"industry", roles:[
    ["rezayat","Executive Chairman","board","ns"]]},
  {id:"khalid_temairik", n:"Khalid Temairik", t:2, p:60, s:"consumer_stap", roles:[
    ["basamh","Chief Executive Officer","executive","ns"]]},
  {id:"osamah_basamh", n:"Osamah Basamh", t:2, p:52, s:"consumer_stap", roles:[
    ["basamh","Board Member","board","ns"]]},
  {id:"saied_ahmed_basamh", n:"Saied Ahmed Basamh", t:2, p:52, s:"consumer_stap", roles:[
    ["sadafco","Vice Chairman","board","v"],
    ["basamh","Board Member","board","ns"]]},
  {id:"saad_bin_abdullah", n:"Saad bin Abdullah Alkhorayef", t:2, p:62, s:"industry", roles:[
    ["alkhorayef_2","Chairman","board","v"]]},
  {id:"hamad_bin_abdullah", n:"Hamad bin Abdullah Alkhorayef", t:2, p:62, s:"industry", roles:[
    ["alkhorayef_2","Deputy Chairman","board","v"]]},
  {id:"mohammad_bin_abdullah", n:"Mohammad bin Abdullah Alkhorayef", t:2, p:60, s:"industry", roles:[
    ["alkhorayef_2","CEO","executive","v"]]},
  {id:"ammar_al_khudairi", n:"Ammar Al Khudairi", t:2, p:52, s:"industry", roles:[
    ["alkhorayef_2","Board Member","board","v"]]},
  {id:"amr_al_dabbagh", n:"Amr Al-Dabbagh", t:2, p:62, s:"conglomerate", roles:[
    ["al_dabbagh","Chairman and CEO","executive","v"]]},
  {id:"paul_polman", n:"Paul Polman", t:2, p:52, s:"conglomerate", roles:[
    ["al_dabbagh","Non-Executive Director","board","v"]]},
  {id:"hayfa_abuzabibah", n:"Hayfa Abuzabibah", t:2, p:58, s:"conglomerate", roles:[
    ["al_dabbagh","Chief Omnipreneurship Officer, People & Culture","executive","v"]]},
  {id:"salah_rashed_al", n:"Salah Rashed Al-Rashed", t:2, p:62, s:"finance", roles:[
    ["lst_3092","Chairman of the Board","board","v"],
    ["lst_1080","Chairman","board","v"]]},
  {id:"abdulmohsen_ibrahim_altouq", n:"Abdulmohsen Ibrahim AlTouq", t:2, p:62, s:"finance", roles:[
    ["tdf","Board Member","board","v"],
    ["reda_gulf","Chairman","board","ns"],
    ["lst_1080","Deputy Chairman","board","v"]]},
  {id:"obaid_abdullah_alrasheed", n:"Obaid Abdullah Alrasheed", t:2, p:60, s:"finance", roles:[
    ["anb_capital","Board Member (also Managing Director and CEO, Arab National Bank)","board","ns"],
    ["lst_1080","Managing Director and CEO","executive","v"]]},
  {id:"hesham_abdullatif_aljabr", n:"Hesham Abdullatif Aljabr", t:2, p:52, s:"finance", roles:[
    ["lst_1080","Board Member","board","v"]]},
  {id:"osama_khalid_alatiki", n:"Osama Khalid Alatiki", t:2, p:52, s:"finance", roles:[
    ["lst_1080","Board Member","board","v"]]},
  {id:"mohammed_faraj_alkanani", n:"Mohammed Faraj Alkanani", t:2, p:52, s:"finance", roles:[
    ["lst_1080","Board Member","board","v"]]},
  {id:"thamer_mesfer_alwadai", n:"Thamer Mesfer Alwadai", t:2, p:52, s:"finance", roles:[
    ["lst_1080","Board Member","board","v"]]},
  {id:"randa_muhammad_al", n:"Randa Muhammad Al-Sadiq", t:2, p:52, s:"finance", roles:[
    ["lst_1080","Board Member","board","v"]]},
  {id:"ahmed_samer_hamdi", n:"Ahmed Samer Hamdi Al Zaeem", t:2, p:52, s:"finance", roles:[
    ["lst_1080","Board Member","board","v"]]},
  {id:"naim_rassem_kamel", n:"Naim Rassem Kamel AlHussaini", t:2, p:52, s:"finance", roles:[
    ["lst_1080","Board Member","board","v"]]},
  {id:"saad_aldugish", n:"Saad AlDugish", t:2, p:58, s:"finance", roles:[
    ["lst_1080","Chief Financial Officer","executive","v"]]},
  {id:"bader_n_al", n:"Bader N. Al-Otaibi", t:2, p:58, s:"finance", roles:[
    ["lst_1080","Chief Human Resources Officer","executive","v"]]},
  {id:"aiedh_m_al", n:"Aiedh M. Al-Zahrani", t:2, p:58, s:"finance", roles:[
    ["lst_1080","Chief Operating Officer","executive","v"]]},
  {id:"kamal_a_khodr", n:"Kamal A. Khodr", t:2, p:58, s:"finance", roles:[
    ["lst_1080","Chief Risk Officer","executive","v"]]},
  {id:"abdulaziz_alomran", n:"Abdulaziz Alomran", t:2, p:58, s:"finance", roles:[
    ["lst_1080","Chief Credit Officer","executive","v"]]},
  {id:"mohammed_ali_al", n:"Mohammed Ali Al-Hassany", t:2, p:60, s:"industry", roles:[
    ["daco","Chief Executive Officer","executive","ns"]]},
  {id:"sufyan_zamil_al", n:"Sufyan Zamil Al-Zamil", t:2, p:62, s:"industry", roles:[
    ["daco","Chairman","board","ns"]]},
  {id:"naif_almesned", n:"Naif Almesned", t:2, p:60, s:"finance", roles:[
    ["aljazira_capital","Chief Executive Officer & Managing Director","executive","ns"]]},
  {id:"fahad_al_obeikan", n:"Fahad Al-Obeikan", t:2, p:62, s:"industry", roles:[
    ["obeikan","Chairman","board","v"]]},
  {id:"omran_al_obeikan", n:"Omran Al-Obeikan", t:2, p:60, s:"industry", roles:[
    ["obeikan","Board Member; CEO Obeikan Industrial Company","board","v"]]},
  {id:"sultan_theneyan_al", n:"Sultan Theneyan Al-Obeikan", t:2, p:52, s:"industry", roles:[
    ["obeikan","Board Member","board","v"]]},
  {id:"theneyan_al_theneyan", n:"Theneyan Al Theneyan Al-Obeikan", t:2, p:52, s:"industry", roles:[
    ["obeikan","Board Member","board","v"]]},
  {id:"tomasz_s_kostecki", n:"Tomasz S. Kostecki", t:2, p:58, s:"industry", roles:[
    ["obeikan","Group Chief Financial Officer","executive","v"]]},
  {id:"mohamed_khalil", n:"Mohamed Khalil", t:2, p:58, s:"industry", roles:[
    ["obeikan","Group Chief Commercial Officer","executive","v"]]},
  {id:"abdullah_al_suheil", n:"Abdullah Al Suheil", t:2, p:58, s:"industry", roles:[
    ["obeikan","Group Chief Resources Officer","executive","v"]]},
  {id:"abdullah_obaid_al", n:"Abdullah Obaid Al Harbi", t:2, p:58, s:"industry", roles:[
    ["obeikan","Group Chief HR Officer","executive","v"]]},
  {id:"andreas_boy", n:"Andreas Boy", t:2, p:58, s:"industry", roles:[
    ["obeikan","Group Chief Investment Officer","executive","v"]]},
  {id:"andre_rosenstock", n:"Andre Rosenstock", t:2, p:58, s:"industry", roles:[
    ["obeikan","Group Chief Strategy Officer","executive","v"]]},
  {id:"nagi_omer_mohamed", n:"Nagi Omer Mohamed", t:2, p:58, s:"industry", roles:[
    ["obeikan","Group Chief Internal Auditor","executive","v"]]},
  {id:"ibrahim_al_saigh", n:"Ibrahim Al-Saigh", t:2, p:58, s:"industry", roles:[
    ["obeikan","Group Chief Information Officer","executive","v"]]},
  {id:"ibrahim_mohammed_alhammad", n:"Ibrahim Mohammed AlHammad", t:2, p:60, s:"industry", roles:[
    ["obeikan","CEO Obeikan Glass Company","executive","v"]]},
  {id:"rizwan_haq", n:"Rizwan Haq", t:2, p:60, s:"industry", roles:[
    ["obeikan","CEO Obeikan Digital Health","executive","v"]]},
  {id:"saber_atiyeh", n:"Saber Atiyeh", t:2, p:58, s:"industry", roles:[
    ["obeikan","COO Obeikan Digital Solutions","executive","v"]]},
  {id:"ahmed_shahini", n:"Ahmed Shahini", t:2, p:58, s:"consumer_stap", roles:[
    ["salic","Chief Local Investment Officer","executive","v"]]},
  {id:"gianluca_fabbri", n:"Gianluca Fabbri", t:2, p:58, s:"consumer_stap", roles:[
    ["salic","Chief Financial Officer","executive","v"]]},
  {id:"musaed_alqasim", n:"Musaed Alqasim", t:2, p:58, s:"consumer_stap", roles:[
    ["salic","Chief Corporate Services Officer","executive","v"]]},
  {id:"ali_abousaleh", n:"Ali Abousaleh", t:2, p:58, s:"consumer_stap", roles:[
    ["salic","Chief Investment Execution Officer","executive","v"]]},
  {id:"ahmed_albassam", n:"Ahmed AlBassam", t:2, p:58, s:"consumer_stap", roles:[
    ["salic","Chief Legal and Board Affairs Officer","executive","v"]]},
  {id:"daniel_sheard", n:"Daniel Sheard", t:2, p:58, s:"consumer_stap", roles:[
    ["salic","Chief GRC Officer","executive","v"]]},
  {id:"omar_alsulimani", n:"Omar AlSulimani", t:2, p:58, s:"consumer_stap", roles:[
    ["salic","Chief Corporate Communication Officer","executive","v"]]},
  {id:"abdulaziz_alsubeaei", n:"Abdulaziz Alsubeaei", t:2, p:62, s:"finance", roles:[
    ["masic","Board and Executive Committee Member","board","v"],
    ["jadwa_investment","Vice Chairman","board","v"]]},
  {id:"tariq_al_sudairy", n:"Tariq Al-Sudairy", t:2, p:60, s:"finance", roles:[
    ["jadwa_investment","Managing Director & CEO","executive","v"]]},
  {id:"abdullah_al_eisa", n:"Abdullah Al-Eisa", t:2, p:58, s:"finance", roles:[
    ["jadwa_investment","Chief Operating Officer","executive","v"]]},
  {id:"amer_afiouni", n:"Amer Afiouni", t:2, p:58, s:"finance", roles:[
    ["jadwa_investment","Chief Strategy Officer & Head of International Investments and Partnerships","executive","v"]]},
  {id:"elie_elkhoury", n:"Elie Elkhoury", t:2, p:46, s:"finance", roles:[
    ["jadwa_investment","Head of Private Equity","executive","v"]]},
  {id:"abdulwahab_al_betairi", n:"Abdulwahab Al-Betairi", t:2, p:62, s:"materials", roles:[
    ["lst_2170","Vice Chairman","board","ns"]]},
  {id:"khalid_al_dawood", n:"Khalid Al Dawood", t:2, p:60, s:"materials", roles:[
    ["lst_2170","Chief Executive Officer","executive","ns"]]},
  {id:"abdel_aziz_mohamed", n:"Abdel Aziz Mohamed Abdo Yamani", t:2, p:60, s:"conglomerate", roles:[
    ["dallah_al_baraka","CEO of Dallah Al Baraka Holding Company","executive","v"]]},
  {id:"yazeed_bin_mohamed", n:"Yazeed Bin Mohamed Al-Rajhi", t:2, p:62, s:"finance", roles:[
    ["rajhi_invest","Board Chairman","board","v"]]},
  {id:"abdel_aziz_bin", n:"Abdel Aziz Bin Mohamed Al-Rajhi", t:2, p:52, s:"finance", roles:[
    ["rajhi_invest","Board Member","board","v"]]},
  {id:"hassan_al_jeshi", n:"Hassan Al-Jeshi", t:2, p:52, s:"finance", roles:[
    ["rajhi_invest","Board Member","board","v"]]},
  {id:"saad_al_saif", n:"Saad Al-Saif", t:2, p:52, s:"finance", roles:[
    ["rajhi_invest","Board Member","board","v"]]},
  {id:"mohamed_el_samman", n:"Mohamed El Samman", t:2, p:60, s:"finance", roles:[
    ["rajhi_invest","Group CEO","executive","ns"]]},
  {id:"abdullah_amer_al", n:"Abdullah Amer Al Nahdi", t:2, p:62, s:"finance", roles:[
    ["lst_4164","Vice Chairman of the Board","board","v"],
    ["al_nahdi_family","Founder and Chairman","board","ns"]]},
  {id:"saeed_saleh_al", n:"Saeed Saleh Al Ghamdi", t:2, p:60, s:"finance", roles:[
    ["al_nahdi_family","Chief Executive Officer","executive","ns"]]},
  {id:"bakr_almuhanna", n:"Bakr AlMuhanna", t:2, p:62, s:"industry", roles:[
    ["lst_4040","Chairman of the Board","board","v"],
    ["saudi_global_ports","Vice Chairman of the Board","board","v"]]},
  {id:"rob_harrison", n:"Rob Harrison", t:2, p:60, s:"industry", roles:[
    ["saudi_global_ports","Chief Executive Officer","executive","v"]]},
  {id:"ahmed_alghamdi", n:"Ahmed Alghamdi", t:2, p:58, s:"industry", roles:[
    ["saudi_global_ports","Chief Commercial Officer","executive","v"]]},
  {id:"daniel_phay", n:"Daniel Phay", t:2, p:58, s:"industry", roles:[
    ["saudi_global_ports","Chief Operating Officer","executive","v"]]},
  {id:"edwin_leong", n:"Edwin Leong", t:2, p:58, s:"industry", roles:[
    ["saudi_global_ports","Chief Financial Officer","executive","v"]]},
  {id:"sami_al_bakr", n:"Sami Al-Bakr", t:2, p:58, s:"industry", roles:[
    ["saudi_global_ports","Chief HR and Corporate Affairs Officer","executive","v"]]},
  {id:"saleh_al_shareef", n:"Saleh Al-Shareef", t:2, p:46, s:"industry", roles:[
    ["saudi_global_ports","Head of Internal Audit","executive","v"]]},
  {id:"islam_lotfi", n:"Islam Lotfi", t:2, p:46, s:"industry", roles:[
    ["saudi_global_ports","Head of Legal","executive","v"]]},
  {id:"ahmed_bin_wasl", n:"Ahmed bin Wasl Al-Juhani", t:2, p:60, s:"realestate", roles:[
    ["rua_al_madinah","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_bin_madhi", n:"Ahmed Bin Madhi", t:2, p:58, s:"realestate", roles:[
    ["rua_al_madinah","Chief Investment Officer","executive","ns"]]},
  {id:"mohammed_alsubayel", n:"Mohammed Alsubayel", t:2, p:58, s:"realestate", roles:[
    ["rua_al_madinah","Chief of Staff","executive","ns"]]},
  {id:"mahfoudh_bashatah", n:"Mahfoudh Bashatah", t:2, p:58, s:"realestate", roles:[
    ["rua_al_madinah","Executive Director - Strategic Business Units Division","executive","ns"]]},
  {id:"moaddi_bin_muhammad", n:"Moaddi bin Muhammad Aal Madh-hab", t:2, p:58, s:"education", roles:[
    ["umm_al_qura","President","executive","v"]]},
  {id:"warda_abdullah_mohammed", n:"Warda Abdullah Mohammed Al-Asmari", t:2, p:58, s:"education", roles:[
    ["umm_al_qura","Vice Rector for Business Development and Community Partnership","executive","v"]]},
  {id:"amer_al_zaidi", n:"Amer Al-Zaidi", t:2, p:58, s:"education", roles:[
    ["umm_al_qura","Vice Rector for Academic Affairs","executive","ns"]]},
  {id:"saleh_salem_ahmed", n:"Saleh Salem Ahmed Bin Mahfouz", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_4164","Chairman of the Board","board","v"]]},
  {id:"abdelelah_salem_ahmed", n:"Abdelelah Salem Ahmed Bin Mahfouz", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_4164","Member of the Board of Directors","board","v"]]},
  {id:"junaid_ezmat_bajwa", n:"Junaid Ezmat Bajwa", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_4164","Member of the Board of Directors","board","v"]]},
  {id:"romain_voog", n:"Romain Voog", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_4164","Member of the Board of Directors","board","v"]]},
  {id:"yasser_ghulam_abdulaziz", n:"Yasser Ghulam Abdulaziz Joharji", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_4164","Member of the Board of Directors and Chief Executive Officer","executive","v"]]},
  {id:"mohammed_al_khubani", n:"Mohammed Al-Khubani", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_4164","Chief Financial Officer","executive","v"]]},
  {id:"mazen_soliman_fakeeh", n:"Mazen Soliman Fakeeh", t:2, p:52, s:"health", roles:[
    ["lst_4017","President","board","v"]]},
  {id:"ammar_soliman_fakeeh", n:"Ammar Soliman Fakeeh", t:2, p:62, s:"health", roles:[
    ["lst_4017","Chairman","board","v"]]},
  {id:"manal_soliman_fakeeh", n:"Manal Soliman Fakeeh", t:2, p:62, s:"health", roles:[
    ["lst_4017","Vice Chairman","board","v"]]},
  {id:"deborah_gill", n:"Deborah Gill", t:2, p:52, s:"health", roles:[
    ["lst_4017","Independent Board Member","board","v"]]},
  {id:"ayman_abdo", n:"Ayman Abdo", t:2, p:52, s:"health", roles:[
    ["lst_4017","Executive Board Member and Senior Vice President","board","v"]]},
  {id:"anees_moumina", n:"Anees Moumina", t:2, p:52, s:"health", roles:[
    ["lst_1150","Non-Executive Board Member","board","v"],
    ["lst_4017","Independent Board Member","board","v"]]},
  {id:"torben_hilbertz", n:"Torben Hilbertz", t:2, p:52, s:"health", roles:[
    ["lst_4017","Independent Board Member","board","v"]]},
  {id:"taha_bin_shaukat", n:"Taha Bin Shaukat", t:2, p:58, s:"health", roles:[
    ["lst_4017","Group Chief Financial Officer","executive","v"]]},
  {id:"mohammed_a_qutub", n:"Mohammed A. Qutub", t:2, p:60, s:"health", roles:[
    ["lst_4017","Chief Executive Officer, Medical Fakeeh Jeddah","executive","v"]]},
  {id:"mohaymen_abdelghany", n:"Mohaymen Abdelghany", t:2, p:60, s:"health", roles:[
    ["lst_4017","Chief Executive Officer, Fakeeh University Hospital Dubai","executive","v"]]},
  {id:"sohail_bajammal", n:"Sohail Bajammal", t:2, p:60, s:"health", roles:[
    ["lst_4017","Chief Executive Officer, Dr. Soliman Fakeeh Hospital Jeddah","executive","v"]]},
  {id:"rayyan_alharbi", n:"Rayyan Alharbi", t:2, p:58, s:"health", roles:[
    ["lst_4017","Group Vice President, Operations","executive","v"]]},
  {id:"abdullah_bin_fahad", n:"Abdullah bin Fahad Al-Fares", t:2, p:62, s:"comm", roles:[
    ["lst_7030","Chairman of the Board","board","v"]]},
  {id:"bader_nasser_al", n:"Bader Nasser Al-Kharafi", t:2, p:62, s:"comm", roles:[
    ["lst_7030","Vice Chairman of the Board","board","v"]]},
  {id:"ossama_michel_matta", n:"Ossama Michel Matta", t:2, p:52, s:"comm", roles:[
    ["lst_7030","Member of the Board","board","v"]]},
  {id:"zeyad_alhazmi", n:"Zeyad Alhazmi", t:2, p:52, s:"comm", roles:[
    ["lst_7030","Member of the Board","board","v"]]},
  {id:"kamil_hilali", n:"Kamil Hilali", t:2, p:52, s:"comm", roles:[
    ["lst_7030","Member of the Board","board","v"]]},
  {id:"umar_almahmoud", n:"Umar AlMahmoud", t:2, p:52, s:"comm", roles:[
    ["lst_7030","Member of the Board","board","v"]]},
  {id:"saud_aljuhani", n:"Saud AlJuhani", t:2, p:52, s:"comm", roles:[
    ["lst_7030","Member of the Board","board","v"]]},
  {id:"nawaf_hisham_algharabally", n:"Nawaf Hisham AlGharabally", t:2, p:52, s:"comm", roles:[
    ["lst_7030","Member of the Board","board","v"]]},
  {id:"atif_alsiyabi", n:"Atif AlSiyabi", t:2, p:52, s:"comm", roles:[
    ["lst_7030","Member of the Board","board","v"]]},
  {id:"saad_bin_abdulrahman", n:"Saad bin Abdulrahman AlSadhan", t:2, p:60, s:"comm", roles:[
    ["lst_7030","Chief Executive Officer","executive","v"]]},
  {id:"mehdi_khalfaoui", n:"Mehdi Khalfaoui", t:2, p:58, s:"comm", roles:[
    ["lst_7030","Chief Financial Officer","executive","v"]]},
  {id:"mohammad_alnujaidi", n:"Mohammad AlNujaidi", t:2, p:58, s:"comm", roles:[
    ["lst_7030","Chief Technology Officer","executive","v"]]},
  {id:"tiago_rocha_da", n:"Tiago Rocha da Silva", t:2, p:58, s:"comm", roles:[
    ["lst_7030","Chief Commercial Officer","executive","v"]]},
  {id:"fahad_alsahmah", n:"Fahad Alsahmah", t:2, p:58, s:"comm", roles:[
    ["lst_7030","Chief Business and Wholesale Officer","executive","v"]]},
  {id:"loluwah_alnowaiser", n:"Loluwah AlNowaiser", t:2, p:46, s:"comm", roles:[
    ["lst_7030","EVP Human Resources","executive","v"]]},
  {id:"maha_alqernas", n:"Maha AlQernas", t:2, p:46, s:"comm", roles:[
    ["lst_7030","EVP Information Technology","executive","v"]]},
  {id:"njoud_alshehri", n:"Njoud AlShehri", t:2, p:46, s:"comm", roles:[
    ["lst_7030","EVP Strategy and Innovation","executive","v"]]},
  {id:"faisal_abdullah_alassaf", n:"Faisal Abdullah AlAssaf", t:2, p:46, s:"comm", roles:[
    ["lst_7030","VP Legal Affairs and Governance","executive","v"]]},
  {id:"muhammad_bin_abdulrahman", n:"Muhammad Bin Abdulrahman Alagil", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_4190","Chairman of the Board (Non-Executive)","board","v"]]},
  {id:"abdulkarim_bin_abdulrahman", n:"Abdulkarim Bin Abdulrahman Alagil", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_4190","Vice Chairman and Chief Executive Officer (Executive)","executive","v"]]},
  {id:"nasser_bin_abdulaziz", n:"Nasser Bin Abdulaziz Alagil", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4190","Board Member, Executive Management Consultant (Executive)","board","v"]]},
  {id:"muhammad_abdullah_bin", n:"Muhammad Abdullah Bin Abdulrahman Alagil", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4190","Board Member (Non-Executive)","board","v"]]},
  {id:"fahd_bin_abdullah_b", n:"Fahd Bin Abdullah Al Qassem", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4190","Board Member (Non-Executive)","board","v"]]},
  {id:"abdul_rahman_bin_b", n:"Abdul Rahman bin Ismail Trabzoni", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4190","Board Member (Independent)","board","v"]]},
  {id:"muhammed_bin_dahesh", n:"Muhammed bin Dahesh Al-Dahesh", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4190","Board Member (Independent)","board","v"]]},
  {id:"asmaa_bint_talal", n:"Asmaa bint Talal Hamdan", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4190","Board Member (Independent)","board","v"]]},
  {id:"safi_bin_olwi", n:"Safi Bin Olwi Al-Safi", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_4190","Chief Operating Officer","executive","v"]]},
  {id:"abdulaziz_mohammed_al_b", n:"Abdulaziz Mohammed Al-Onaizan", t:2, p:62, s:"finance", roles:[
    ["lst_1140","Chairman of the Board of Directors and Chairman of the Executive Committee","board","v"]]},
  {id:"nasser_bin_mohammed_b", n:"Nasser bin Mohammed Al-Subaie", t:2, p:62, s:"finance", roles:[
    ["lst_1140","Vice Chairman of the Board","board","v"]]},
  {id:"adeeb_mohammed_abanami", n:"Adeeb Mohammed Abanami", t:2, p:62, s:"finance", roles:[
    ["lst_1140","Board Member and Chairman of the Audit Committee","board","v"]]},
  {id:"bashaar_yahya_al", n:"Bashaar Yahya Al Qunaibit", t:2, p:60, s:"finance", roles:[
    ["lst_1140","Chief Executive Officer","executive","v"]]},
  {id:"abdulaziz_a_al", n:"Abdulaziz A. Al-Khamis", t:2, p:62, s:"finance", roles:[
    ["lst_8010","Vice Chairman of the Board","board","v"]]},
  {id:"waleed_a_aleisa", n:"Waleed A. Aleisa", t:2, p:52, s:"finance", roles:[
    ["lst_8010","Board Member","board","v"]]},
  {id:"ehab_m_al", n:"Ehab M. Al Dabbagh", t:2, p:52, s:"finance", roles:[
    ["lst_8010","Board Member","board","v"]]},
  {id:"homood_a_altuwaijri", n:"Homood A. Altuwaijri", t:2, p:52, s:"finance", roles:[
    ["lst_8010","Board Member","board","v"]]},
  {id:"abdulrahman_m_al", n:"Abdulrahman M. Al Odan", t:2, p:52, s:"finance", roles:[
    ["lst_8010","Board Member","board","v"]]},
  {id:"khaled_a_algoneim", n:"Khaled A. AlGoneim", t:2, p:52, s:"finance", roles:[
    ["lst_8010","Board Member","board","v"]]},
  {id:"othman_y_alkassabi", n:"Othman Y. Alkassabi", t:2, p:60, s:"finance", roles:[
    ["lst_8010","Chief Executive Officer","executive","v"]]},
  {id:"mohammad_al_shaikh", n:"Mohammad Al-Shaikh", t:2, p:52, s:"finance", roles:[
    ["snb_capital","Independent Member","board","v"]]},
  {id:"rashed_sharif", n:"Rashed Sharif", t:2, p:60, s:"finance", roles:[
    ["snb_capital","Executive Member","board","v"],
    ["snb_capital","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_alghursan", n:"Abdullah Alghursan", t:2, p:58, s:"finance", roles:[
    ["snb_capital","Chief Legal & Governance Officer and Acting Chief of Staff","executive","v"]]},
  {id:"abdullah_alnahdi", n:"Abdullah Alnahdi", t:2, p:58, s:"finance", roles:[
    ["snb_capital","Chief Financial Officer","executive","v"]]},
  {id:"ali_al_marzouki", n:"Ali Al Marzouki", t:2, p:58, s:"finance", roles:[
    ["snb_capital","Chief Compliance Officer","executive","v"]]},
  {id:"dana_al_husseini", n:"Dana Al Husseini", t:2, p:58, s:"finance", roles:[
    ["snb_capital","Chief Human Capital Officer","executive","v"]]},
  {id:"ehab_reda", n:"Ehab Reda", t:2, p:58, s:"finance", roles:[
    ["snb_capital","Chief Audit Officer","executive","v"]]},
  {id:"faisal_al_ansi", n:"Faisal Al-Ansi", t:2, p:58, s:"finance", roles:[
    ["snb_capital","Chief Operating Officer","executive","v"]]},
  {id:"jalal_faruki", n:"Jalal Faruki", t:2, p:46, s:"finance", roles:[
    ["snb_capital","Head of Securities","executive","v"]]},
  {id:"lloyd_kawara", n:"Lloyd Kawara", t:2, p:58, s:"finance", roles:[
    ["snb_capital","Chief Risk Officer","executive","v"]]},
  {id:"loai_bafaqeeh", n:"Loai Bafaqeeh", t:2, p:58, s:"finance", roles:[
    ["snb_capital","Chief Digital Officer","executive","v"]]},
  {id:"zaid_ghoul", n:"Zaid Ghoul", t:2, p:46, s:"finance", roles:[
    ["snb_capital","Head of Investment Banking","executive","v"]]},
  {id:"fahad_alhajeri", n:"Fahad AlHajeri", t:2, p:60, s:"tech", roles:[
    ["center3","Chief Executive Officer","executive","v"]]},
  {id:"ayman_alali", n:"Ayman Alali", t:2, p:58, s:"tech", roles:[
    ["center3","Chief Business Excellence Officer","executive","v"]]},
  {id:"mabs_khan", n:"Mabs Khan", t:2, p:58, s:"tech", roles:[
    ["center3","Chief Strategy Officer","executive","v"]]},
  {id:"thaleb_ali_alshamrani", n:"Thaleb Ali Alshamrani", t:2, p:62, s:"realestate", roles:[
    ["lst_4250","Vice Chairman","board","v"]]},
  {id:"abdulaziz_saud_altubayyeb", n:"Abdulaziz Saud Altubayyeb", t:2, p:52, s:"realestate", roles:[
    ["lst_4250","Board Member","board","v"]]},
  {id:"bader_abdulrahman_alsayari", n:"Bader Abdulrahman Alsayari", t:2, p:52, s:"realestate", roles:[
    ["lst_4250","Board Member","board","v"]]},
  {id:"yasser_abdulaziz_alkadi", n:"Yasser Abdulaziz AlKadi", t:2, p:52, s:"realestate", roles:[
    ["lst_4250","Board Member","board","v"]]},
  {id:"ahmad_othman_alqasabi", n:"Ahmad Othman Alqasabi", t:2, p:52, s:"realestate", roles:[
    ["lst_4250","Board Member","board","v"]]},
  {id:"wahdan_suliman_alkadi", n:"Wahdan Suliman AlKadi", t:2, p:52, s:"realestate", roles:[
    ["lst_4250","Board Member","board","v"]]},
  {id:"khaled_saleh_alkhattaf", n:"Khaled Saleh Alkhattaf", t:2, p:52, s:"realestate", roles:[
    ["lst_4250","Board Member","board","v"]]},
  {id:"saleh_habdan_alhabdan", n:"Saleh Habdan Alhabdan", t:2, p:52, s:"realestate", roles:[
    ["lst_4250","Board Member","board","v"]]},
  {id:"waleed_al_harthi", n:"Waleed Al-Harthi", t:2, p:60, s:"realestate", roles:[
    ["lst_4250","Chief Executive Officer","executive","v"]]},
  {id:"khalid_al_faisal", n:"Khalid Al Faisal bin AbdulAziz Al-Saud", t:2, p:62, s:"education", roles:[
    ["alfaisal_university","Chairman, Board of Trustees","board","v"]]},
  {id:"turki_alfaisal_bin", n:"Turki AlFaisal Bin Abdulaziz Al Saud", t:2, p:52, s:"education", roles:[
    ["kfcris","Chairman of the Board of Directors","board","v"],
    ["alfaisal_university","Trustee - King Faisal Foundation (KFF)","board","v"]]},
  {id:"saud_bin_turki", n:"Saud Bin Turki Al-Faisal Al Saud", t:2, p:52, s:"education", roles:[
    ["alfaisal_university","Trustee - King Faisal Foundation (KFF)","board","v"]]},
  {id:"bandar_bin_saud", n:"Bandar Bin Saud Bin Khalid Al Saud", t:2, p:52, s:"education", roles:[
    ["alfaisal_university","Trustee - King Faisal Foundation (KFF)","board","v"]]},
  {id:"mohammed_bin_ali_b", n:"Mohammed Bin Ali Alhayaza", t:2, p:58, s:"education", roles:[
    ["alfaisal_university","President, Alfaisal University","board","v"],
    ["alfaisal_university","President","executive","v"]]},
  {id:"asaad_aljomoai", n:"Asaad AlJomoai", t:2, p:52, s:"education", roles:[
    ["alfaisal_university","Trustee - President, Boeing Saudi Arabia","board","v"]]},
  {id:"hala_maziad_altuwaijri", n:"Hala Maziad AlTuwaijri", t:2, p:52, s:"education", roles:[
    ["alfaisal_university","Trustee - President of Human Rights Commission","board","v"]]},
  {id:"majed_bin_ibrahim", n:"Majed Bin Ibrahim Al Fayyadh", t:2, p:52, s:"education", roles:[
    ["alfaisal_university","Trustee - King Faisal Specialist Hospital & Research Center (KFSHRC)","board","v"]]},
  {id:"khaled_alkattan", n:"Khaled AlKattan", t:2, p:58, s:"education", roles:[
    ["alfaisal_university","Vice President, Administration and Finance","executive","v"]]},
  {id:"theo_goosen", n:"Theo Goosen", t:2, p:58, s:"education", roles:[
    ["alfaisal_university","Associate Vice President, Research and Graduate Studies","executive","v"]]},
  {id:"maha_al_saud", n:"Maha Al Saud", t:2, p:58, s:"education", roles:[
    ["alfaisal_university","Vice President, External Relations","executive","v"]]},
  {id:"jarallah_mohammed_al", n:"Jarallah Mohammed Al Amrah", t:2, p:60, s:"realestate", roles:[
    ["sumou","Chief Executive Officer","executive","v"]]},
  {id:"faisal_abdullah_alkhaldi", n:"Faisal Abdullah Alkhaldi", t:2, p:52, s:"realestate", roles:[
    ["sumou","Independent Board Member","board","ns"]]},
  {id:"khalid_saleh_alaqeel", n:"Khalid Saleh Alaqeel", t:2, p:52, s:"realestate", roles:[
    ["sumou","Independent Board Member","board","ns"]]},
  {id:"essam_ahmed_khalthoum", n:"Essam Ahmed Khalthoum", t:2, p:52, s:"realestate", roles:[
    ["sumou","Independent Board Member","board","ns"]]},
  {id:"ahmad_alnaimi", n:"Ahmad AlNaimi", t:2, p:58, s:"finance", roles:[
    ["stv","General Partner","executive","v"]]},
  {id:"mazin_alzaidi", n:"Mazin Alzaidi", t:2, p:58, s:"finance", roles:[
    ["stv","General Partner","executive","v"]]},
  {id:"ihsan_jawad", n:"Ihsan Jawad", t:2, p:58, s:"finance", roles:[
    ["stv","General Partner","executive","v"]]},
  {id:"luca_barbi", n:"Luca Barbi", t:2, p:58, s:"finance", roles:[
    ["stv","General Partner & Chief Operating Officer","executive","v"]]},
  {id:"yazeed_alturki", n:"Yazeed Alturki", t:2, p:58, s:"finance", roles:[
    ["stv","Associate Partner","executive","v"]]},
  {id:"abdulrahman_alageel", n:"Abdulrahman Alageel", t:2, p:58, s:"finance", roles:[
    ["stv","Principal","executive","v"]]},
  {id:"madiha_loveless", n:"Madiha Loveless", t:2, p:58, s:"finance", roles:[
    ["stv","Finance & IR Director","executive","v"]]},
  {id:"abdullah_bin_mahdi", n:"Abdullah bin Mahdi bin Ali Al Jali", t:2, p:58, s:"gov", roles:[
    ["aseer_municipality","Amin (Secretary-General) of Aseer Region","executive","ns"]]},
  {id:"ahmed_hassan_al", n:"Ahmed Hassan Al-Fifi", t:2, p:58, s:"gov", roles:[
    ["aseer_municipality","Deputy Amin of Aseer (Urban Planning and Land)","executive","ns"]]},
  {id:"ahmed_rafat_suleiman", n:"Ahmed Rafat Suleiman", t:2, p:58, s:"gov", roles:[
    ["aseer_municipality","Deputy Amin of Aseer for Projects","executive","ns"]]},
  {id:"abdullah_dalbouh", n:"Abdullah Dalbouh", t:2, p:58, s:"gov", roles:[
    ["aseer_municipality","Executive Director of the Amin's Office","executive","ns"]]},
  {id:"mohamad_ezzat_beck", n:"Mohamad Ezzat Beck", t:2, p:60, s:"industry", roles:[
    ["reda_gulf","Chief Executive Officer","executive","ns"]]},
  {id:"nasser_dhaifallah_al_rahili", n:"Nasser Dhaifallah Al-Rahili", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_6040","Chairman","board","ns"],
    ["lst_6040","CEO & Managing Director (effective 27 Nov 2026)","executive","ns"]],
    note:"Board approved CEO Khaled Al-Amoudi's resignation 29 Oct 2026; Chairman Al-Rahili (chairman since Aug 2025) takes over as CEO & Managing Director effective 27 Nov 2026 while retaining his board seat."},
  {id:"khaled_bin_saleh_al_amoudi", n:"Khaled bin Saleh Al-Amoudi", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_6040","Chief Executive Officer (Jun–Oct 2026)","executive","ns","former:until Oct 2026"]],
    note:"Resigned by mutual consent during probationary period citing wish to retire; succeeded by Chairman Nasser Al-Rahili effective 27 Nov 2026."},
  {id:"saleh_bin_ali", n:"Saleh bin Ali Al-Oqla", t:2, p:58, s:"education", roles:[
    ["islamic_univ_madinah","Rector of the Islamic University of Madinah","executive","v"]]},
  {id:"ali_bin_musa", n:"Ali bin Musa Al-Zahrani", t:2, p:58, s:"education", roles:[
    ["islamic_univ_madinah","Vice Rector for Graduate Studies and Scientific Research","executive","v"]]},
  {id:"abdulsalam_bin_ali", n:"Abdulsalam bin Ali Al-Sanani", t:2, p:58, s:"health", roles:[
    ["kkh_al_majmaah","Director of King Khalid Hospital - Al Majma'ah","executive","ns"]]},
  {id:"obaid_ali_al", n:"Obaid Ali Al-Madhaf", t:2, p:58, s:"education", roles:[
    ["univ_of_jeddah","President of University of Jeddah","executive","v"]]},
  {id:"mohammed_bin_marzouq", n:"Mohammed bin Marzouq Humais Al-Maqati", t:2, p:58, s:"education", roles:[
    ["univ_of_jeddah","University Vice President","executive","v"]]},
  {id:"mohammed_bin_fahd", n:"Mohammed bin Fahd Al-Sharikh", t:2, p:58, s:"education", roles:[
    ["qassim_university","President of Qassim University","executive","v"]]},
  {id:"benoit_decouvelaere", n:"Benoit Decouvelaere", t:2, p:62, s:"energy", roles:[
    ["satorp","Deputy Chairman","board","v"]]},
  {id:"fahad_k_aldhubaib", n:"Fahad K. Aldhubaib", t:2, p:52, s:"energy", roles:[
    ["satorp","Board Member","board","v"]]},
  {id:"matthieu_got", n:"Matthieu Got", t:2, p:52, s:"energy", roles:[
    ["satorp","Board Member","board","v"]]},
  {id:"ahmed_tarzi", n:"Ahmed Tarzi", t:2, p:52, s:"energy", roles:[
    ["satorp","Board Member","board","v"]]},
  {id:"ali_al_zaid", n:"Ali Al-Zaid", t:2, p:60, s:"comm", roles:[
    ["saudi_broadcasting","Chief Executive Officer of the Saudi Broadcasting Authority","executive","ns"]]},
  {id:"ali_al_qahtani", n:"Ali Al-Qahtani", t:2, p:58, s:"materials", roles:[
    ["maaden_aluminium","Executive Vice President, Aluminium Business Unit (Ma'aden Aluminium Company)","executive","v"]]},
  {id:"prince_nawaf_bin", n:"Prince Nawaf bin Saad Al Saud", t:2, p:62, s:"consumer_disc", roles:[
    ["al_hilal_fc","Chairman of the Board of Directors","board","v"]]},
  {id:"ahmed_bin_saleh", n:"Ahmed bin Saleh Al-Sultan", t:2, p:62, s:"consumer_disc", roles:[
    ["al_nassr_fc","Chairman of the Board / Club President","executive","ns"]]},
  {id:"reda_redha_batarji", n:"Reda (Redha) Batarji", t:2, p:62, s:"consumer_disc", roles:[
    ["al_ittihad_club","Chairman of the Board of Directors","board","ns"]]},
  {id:"abdullah_bin_eidros", n:"Abdullah bin Eidros Al-Sabban", t:2, p:62, s:"consumer_disc", roles:[
    ["al_ahli_fc","Chairman of the Board of Directors","board","ns"]]},
  {id:"walter_driver", n:"Walter Driver", t:2, p:60, s:"tech", roles:[
    ["scopely","Co-Chief Executive Officer","executive","v"]]},
  {id:"javier_ferreira", n:"Javier Ferreira", t:2, p:60, s:"tech", roles:[
    ["scopely","Co-Chief Executive Officer","executive","v"]]},
  {id:"shihana_alazzaz", n:"Shihana Alazzaz", t:2, p:62, s:"gov", roles:[
    ["sela","Chairwoman","board","v"],
    ["saip","Chairman of the Board of Directors","board","ns"]]},
  {id:"abdulaziz_al_suwailem", n:"Abdulaziz Al-Suwailem", t:2, p:60, s:"gov", roles:[
    ["saip","Chief Executive Officer","executive","ns"]]},
  {id:"abdullah_bin_saud", n:"Abdullah bin Saud Al-Hammad", t:2, p:60, s:"realestate", roles:[
    ["rega","Board Member and Chief Executive Officer","executive","v"]]},
  {id:"abdulrahman_bin_abdulmohsen_b", n:"Abdulrahman bin Abdulmohsen Al-Fadhli", t:2, p:62, s:"gov", roles:[
    ["ncm","Chairman of the Board of Directors (Minister of Environment, Water and Agriculture)","board","ns"]]},
  {id:"ayman_ghulam", n:"Ayman Ghulam", t:2, p:60, s:"gov", roles:[
    ["ncm","Chief Executive Officer","executive","ns"]]},
  {id:"hindi_al_sohimi", n:"Hindi Al Sohimi", t:2, p:62, s:"comm", roles:[
    ["lst_4072","Vice Chairman - Non-Executive Non-Independent","board","v"]]},
  {id:"majed_al_ibrahim", n:"Majed Al Ibrahim", t:2, p:52, s:"comm", roles:[
    ["lst_4072","Director - Independent Non-Executive","board","v"]]},
  {id:"mishary_alibraheem", n:"Mishary Alibraheem", t:2, p:52, s:"comm", roles:[
    ["lst_4072","Director - Non-Independent Non-Executive","board","v"]]},
  {id:"nasser_al_biqami", n:"Nasser Al Biqami", t:2, p:52, s:"comm", roles:[
    ["lst_4072","Director - Non-Independent Non-Executive","board","v"]]},
  {id:"saleh_bin_abdulaziz", n:"Saleh bin Abdulaziz Al-Makhdoub", t:2, p:58, s:"gov", roles:[
    ["amanat_riyadh","Assistant Mayor of Riyadh Region","executive","v"]]},
  {id:"mohammed_bin_abdullah_b_b", n:"Mohammed bin Abdullah Al-Aql", t:2, p:58, s:"gov", roles:[
    ["amanat_riyadh","Assistant Mayor for Municipal Sectors","executive","v"]]},
  {id:"majed_bin_mousa", n:"Majed bin Mousa Al-Ismail", t:2, p:58, s:"gov", roles:[
    ["amanat_riyadh","Assistant Mayor for Planning and Development","executive","v"]]},
  {id:"mazen_al_dawood", n:"Mazen Al-Dawood", t:2, p:58, s:"gov", roles:[
    ["amanat_riyadh","Assistant Mayor for Environmental Compliance and Sustainability","executive","v"]]},
  {id:"ahmed_al_thumairi", n:"Ahmed Al-Thumairi", t:2, p:58, s:"gov", roles:[
    ["amanat_riyadh","Deputy Mayor for Digital Transformation and Smart Cities","executive","v"]]},
  {id:"salman_bin_abdulrahman", n:"Salman bin Abdulrahman Al-Dahmash", t:2, p:58, s:"gov", roles:[
    ["amanat_riyadh","Deputy Mayor for Investment and Privatization","executive","v"]]},
  {id:"abdulmalik_a_alshwaer", n:"Abdulmalik A. Alshwaer", t:2, p:58, s:"gov", roles:[
    ["amanat_riyadh","Deputy Mayor for Corporate Services","executive","v"]]},
  {id:"saad_bin_othman", n:"Saad bin Othman AlKasabi", t:2, p:62, s:"gov", roles:[
    ["saso","Governor of SASO; Vice Chairman of the Board of Directors","board","v"]]},
  {id:"mohammed_abdullah_almarshad", n:"Mohammed Abdullah AlMarshad", t:2, p:62, s:"gov", roles:[
    ["saso","Vice Chairman, Al-Marshad Holding Company; Board Member (business-sector representative)","board","v"]]},
  {id:"ahmed_bin_suleiman", n:"Ahmed bin Suleiman Al-Rajhi", t:2, p:62, s:"gov", roles:[
    ["hrdf","Minister of Human Resources and Social Development; Chairman of the Board of Directors","board","v"]]},
  {id:"turki_bin_abdullah", n:"Turki bin Abdullah Al-Jawini", t:2, p:58, s:"gov", roles:[
    ["hrdf","Director General (Executive Management)","executive","v"]]},
  {id:"al_jawhara_fahad", n:"Al Jawhara Fahad Al Rabiah", t:2, p:52, s:"gov", roles:[
    ["hrdf","Board Member; Assistant Minister of Finance for Strategy and Institutional Services","board","v"]]},
  {id:"abdul_aziz_bin", n:"Abdul Aziz bin Muhammad Al-Onaizan", t:2, p:60, s:"gov", roles:[
    ["hrdf","Board Member (Private Sector Representative); CEO of Bank Albilad","board","v"]]},
  {id:"saud_bin_ghazi", n:"Saud bin Ghazi Al-Otaibi", t:2, p:52, s:"gov", roles:[
    ["hrdf","Board Member; Deputy General Manager, Institute of Public Administration","board","v"]]},
  {id:"mazen_bin_mohammed", n:"Mazen bin Mohammed Al-Harthy", t:2, p:52, s:"gov", roles:[
    ["hrdf","Board Member","board","v"]]},
  {id:"muhannad_basudan", n:"Muhannad Basudan", t:2, p:60, s:"gov", roles:[
    ["swpc","Board Member (National Center for Privatization Representative)","board","v"],
    ["ncp","CEO","executive","ns"]]},
  {id:"sultan_al_qahtani", n:"Sultan Al-Qahtani", t:2, p:60, s:"gov", roles:[
    ["ncp","Deputy CEO for Legal & Regulatory Affairs","executive","ns"]]},
  {id:"mohammed_bin_talal", n:"Mohammed bin Talal Al-Nahhas", t:2, p:58, s:"gov", roles:[
    ["ppa","Governor","executive","ns"]]},
  {id:"rumaih_al_rumaih", n:"Rumaih Al-Rumaih", t:2, p:58, s:"gov", roles:[
    ["tga","President","executive","v"]]},
  {id:"abdulmajeed_al_tasan", n:"Abdulmajeed Al-Tasan", t:2, p:62, s:"gov", roles:[
    ["tga","Vice Chairman, Land Transport Sector","board","ns"]]},
  {id:"abdullah_bin_ibrahim_b", n:"Abdullah bin Ibrahim Al-Abdulkarim", t:2, p:58, s:"gov", roles:[
    ["swa","President","executive","v"]]},
  {id:"mehaideb_bin_saleh", n:"Mehaideb bin Saleh Al Mehaideb", t:2, p:58, s:"gov", roles:[
    ["swa","Deputy for Financial Affairs & Supervisor of Shared Services","executive","ns"]]},
  {id:"fareed_zedan", n:"Fareed Zedan", t:2, p:58, s:"gov", roles:[
    ["wera","Governor","executive","ns"]]},
  {id:"abdulelah_alshaiee", n:"Abdulelah AlShaiee", t:2, p:58, s:"gov", roles:[
    ["wera","Vice Governor for Consumer Care","executive","ns"]]},
  {id:"fahad_bin_sulaiman", n:"Fahad bin Sulaiman Hamad Al-Ahmad", t:2, p:58, s:"education", roles:[
    ["qassim_university","Vice President for Educational Affairs","executive","v"]]},
  {id:"mohammed_bin_abdullah_b_b_b", n:"Mohammed bin Abdullah Al-Muhaimid", t:2, p:58, s:"education", roles:[
    ["qassim_university","Vice President for Planning Development and Quality","executive","v"]]},
  {id:"hussein_ali_shobokshi", n:"Hussein Ali Shobokshi", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_4240","Chairman (Independent)","board","ns"]]},
  {id:"ahmed_waseem_al", n:"Ahmed Waseem Al Arabi", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_4240","Deputy Chairman","board","ns"]]},
  {id:"sameer_jain", n:"Sameer Jain", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_4240","Chief Executive Officer","executive","ns"]]},
  {id:"hamad_hamdan_al", n:"Hamad Hamdan Al Sarie", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4240","Audit Committee Member","board","ns"]]},
  {id:"russell_michael_rodrigues", n:"Russell Michael Rodrigues", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4240","Audit Committee Member","board","ns"]]},
  {id:"ismail_hassan_al", n:"Ismail Hassan Al Khatib", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4240","Audit Committee Member","board","ns"]]},
  {id:"adel_tash", n:"Adel Tash", t:2, p:58, s:"health", roles:[
    ["king_abdullah_mc","Executive Director General (CEO)","executive","ns"]]},
  {id:"mohammed_al_sarhan", n:"Mohammed Al-Sarhan", t:2, p:62, s:"finance", roles:[
    ["barclays_saudi","Independent Non-Executive Chairman","board","v"]]},
  {id:"khaled_el_dabag", n:"Khaled El Dabag", t:2, p:52, s:"finance", roles:[
    ["barclays_saudi","Executive Director; Co-CEO Middle East","board","v"]]},
  {id:"walid_mezher", n:"Walid Mezher", t:2, p:52, s:"finance", roles:[
    ["barclays_saudi","Executive Director; Co-CEO Middle East","board","v"]]},
  {id:"talal_ahmed_al", n:"Talal Ahmed Al Khereiji", t:2, p:52, s:"finance", roles:[
    ["barclays_saudi","Independent Non-Executive Director","board","v"]]},
  {id:"majed_al_hassoun", n:"Majed Al Hassoun", t:2, p:60, s:"finance", roles:[
    ["barclays_saudi","CEO and Head of Investment Banking, Barclays Capital Saudi","executive","v"]]},
  {id:"susheel_jain", n:"Susheel Jain", t:2, p:58, s:"finance", roles:[
    ["barclays_saudi","Chief Financial Officer","executive","v"]]},
  {id:"khalid_a_al", n:"Khalid A. Al-Harthi", t:2, p:60, s:"energy", roles:[
    ["sasref","President and Chief Executive Officer","executive","v"]]},
  {id:"yaser_fallatah", n:"Yaser Fallatah", t:2, p:46, s:"energy", roles:[
    ["sasref","General Manager, Operations","executive","v"]]},
  {id:"raed_al_saadoun", n:"Raed Al-Saadoun", t:2, p:46, s:"energy", roles:[
    ["sasref","General Manager, Maintenance","executive","v"]]},
  {id:"hesham_al_zallal", n:"Hesham Al-Zallal", t:2, p:46, s:"energy", roles:[
    ["sasref","General Manager, Reliability","executive","v"]]},
  {id:"abdulkareem_al_shammari", n:"Abdulkareem Al-Shammari", t:2, p:46, s:"energy", roles:[
    ["sasref","General Manager, Security, Safety & Environment","executive","v"]]},
  {id:"khalid_al_sayouhi", n:"Khalid Al-Sayouhi", t:2, p:58, s:"energy", roles:[
    ["sasref","Chief Financial Officer","executive","v"]]},
  {id:"menahi_al_utaibi", n:"Menahi Al-Utaibi", t:2, p:58, s:"energy", roles:[
    ["sasref","Vice President","executive","v"]]},
  {id:"fawzi_al_somali", n:"Fawzi Al-Somali", t:2, p:58, s:"energy", roles:[
    ["sasref","Vice President","executive","v"]]},
  {id:"nawaf_mohammed_al", n:"Nawaf Mohammed Al Zamil", t:2, p:60, s:"materials", roles:[
    ["zamil_steel","Chief Executive Officer","executive","v"]]},
  {id:"abdulmohsen_al_othman", n:"Abdulmohsen Al-Othman", t:2, p:62, s:"materials", roles:[
    ["al_othman","Chief Executive Officer","executive","ns"],
    ["lst_1201","Chairman","board","ns"]]},
  {id:"saleh_al_afaleq", n:"Saleh Al-Afaleq", t:2, p:62, s:"materials", roles:[
    ["lst_1201","Vice Chairman","board","ns"]]},
  {id:"marwan_jreige", n:"Marwan Jreige", t:2, p:60, s:"materials", roles:[
    ["lst_1201","Acting Chief Executive Officer","executive","ns"]]},
  {id:"faisal_alawi_haddawi", n:"Faisal Alawi Haddawi", t:2, p:60, s:"materials", roles:[
    ["lst_1202","Chief Executive Officer","executive","ns"]]},
  {id:"abdulla_al_moaibed", n:"Abdulla Al-Moaibed", t:2, p:62, s:"materials", roles:[
    ["lst_1210","Chairman","board","ns"]]},
  {id:"tariq_ali_al", n:"Tariq Ali Al-Tamimi", t:2, p:62, s:"materials", roles:[
    ["tamimi","Chairman","board","ns"],
    ["lst_1210","Vice Chairman","board","ns"]]},
  {id:"ala_al_shaikh", n:"Ala Al-Shaikh", t:2, p:60, s:"materials", roles:[
    ["lst_1210","Chief Executive Officer","executive","ns"]]},
  {id:"sulaiman_al_harbi", n:"Sulaiman Al Harbi", t:2, p:62, s:"materials", roles:[
    ["lst_3004","Chairman","board","ns"]]},
  {id:"mohammed_al_dosari", n:"Mohammed Al-Dosari", t:2, p:62, s:"materials", roles:[
    ["lst_3004","Vice Chairman","board","ns"]]},
  {id:"obaid_bin_al", n:"Obaid Bin Al-Subaie", t:2, p:60, s:"materials", roles:[
    ["lst_3004","Chief Executive Officer","executive","ns"]]},
  {id:"khalid_abdullah_al", n:"Khalid Abdullah Al Shami", t:2, p:62, s:"materials", roles:[
    ["lst_1304","Chairman of the Board","board","ns"]]},
  {id:"raed_ibrahim_al", n:"Raed Ibrahim Al Mudaiheem", t:2, p:62, s:"materials", roles:[
    ["lst_1302","Vice Chairman of the Board","board","ns"],
    ["lst_1304","Vice Chairman of the Board","board","ns"]]},
  {id:"sahal_al_thobiti", n:"Sahal Al Thobiti", t:2, p:60, s:"materials", roles:[
    ["lst_1304","Chief Executive Officer","executive","ns"]]},
  {id:"mohammed_alzaim", n:"Mohammed Alzaim", t:2, p:62, s:"industry", roles:[
    ["lst_4142","Vice Chairman of the Board","board","ns"]]},
  {id:"borjan_sehovac", n:"Borjan Sehovac", t:2, p:60, s:"industry", roles:[
    ["lst_4142","Chief Executive Officer","executive","ns"]]},
  {id:"yasir_aldawood", n:"Yasir Aldawood", t:2, p:62, s:"industry", roles:[
    ["lst_4040","Vice Chairman of the Board","board","ns"]]},
  {id:"khalid_bin_abdullah_b", n:"Khalid bin Abdullah Al-Hogail", t:2, p:60, s:"industry", roles:[
    ["lst_4040","Managing Director & CEO","executive","ns"]]},
  {id:"abdulrahman_al_abdullah", n:"Abdulrahman Al Abdullah Al Faisal", t:2, p:62, s:"conglomerate", roles:[
    ["alfaisaliah","Chairman","board","ns"]]},
  {id:"obaid_saad_al", n:"Obaid Saad Al Subaie", t:2, p:62, s:"energy", roles:[
    ["lst_2030","Chairman","board","ns"]]},
  {id:"abdulaziz_abdulmohsen_al", n:"Abdulaziz Abdulmohsen Al Bakr", t:2, p:62, s:"energy", roles:[
    ["lst_2030","Deputy Chairman","board","ns"]]},
  {id:"khalid_bin_mohammad", n:"Khalid bin Mohammad Al Qazlan", t:2, p:60, s:"energy", roles:[
    ["lst_2030","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_al_zahrani", n:"Ahmed Al-Zahrani", t:2, p:62, s:"energy", roles:[
    ["taqa_saudi","Chairman of the Board of Directors","board","v"]]},
  {id:"khaled_al_buraik", n:"Khaled Al-Buraik", t:2, p:62, s:"energy", roles:[
    ["taqa_saudi","Vice Chairman and Board Member","board","v"]]},
  {id:"bader_al_athel", n:"Bader Al-Athel", t:2, p:52, s:"energy", roles:[
    ["taqa_saudi","Member of the Board of Directors","board","v"]]},
  {id:"ahmad_alkholifey", n:"Ahmad Alkholifey", t:2, p:62, s:"finance", roles:[
    ["src","Vice Chairman","board","v"]]},
  {id:"hamoud_alrumayyan", n:"Hamoud AlRumayyan", t:2, p:52, s:"finance", roles:[
    ["src","Board Member","board","v"]]},
  {id:"sultan_abdulmalik_al", n:"Sultan Abdulmalik Al-Sheikh", t:2, p:52, s:"finance", roles:[
    ["src","Board Member","board","v"]]},
  {id:"majeed_al_abduljabbar", n:"Majeed Al-Abduljabbar", t:2, p:60, s:"finance", roles:[
    ["src","Chief Executive Officer","executive","v"]]},
  {id:"jesus_lamas_rios", n:"Jesus Lamas Rios", t:2, p:62, s:"energy", roles:[
    ["lst_2381","Vice Chairman","board","ns"]]},
  {id:"mansour_bin_hilal", n:"Mansour bin Hilal Al-Mushaiti", t:2, p:62, s:"utilities", roles:[
    ["swpc","Board Member / Chairman of the Executive Committee","board","v"]]},
  {id:"khaled_z_alqureshi", n:"Khaled Z. AlQureshi", t:2, p:60, s:"utilities", roles:[
    ["swpc","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_saad_bin", n:"Abdullah Saad Bin Tuwaym", t:2, p:58, s:"utilities", roles:[
    ["swpc","Chief Transactions Officer","executive","v"]]},
  {id:"amer_abdulaziz_alrajiba", n:"Amer Abdulaziz Alrajiba", t:2, p:58, s:"utilities", roles:[
    ["swpc","Chief Planning Officer","executive","v"]]},
  {id:"naif_saif_alarifi", n:"Naif Saif Alarifi", t:2, p:58, s:"utilities", roles:[
    ["swpc","Chief Project Delivery Officer","executive","v"]]},
  {id:"sulaiman_rafat_turki", n:"Sulaiman Rafat Turki", t:2, p:58, s:"utilities", roles:[
    ["swpc","Acting Chief Financial Officer","executive","v"]]},
  {id:"hani_enaya", n:"Hani Enaya", t:2, p:52, s:"sovereign", roles:[
    ["jada","Board Member","board","v"]]},
  {id:"tariq_linjawi", n:"Tariq Linjawi", t:2, p:52, s:"sovereign", roles:[
    ["jada","Board Member","board","v"]]},
  {id:"ali_al_barrak", n:"Ali Al-Barrak", t:2, p:62, s:"utilities", roles:[
    ["nwc","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"fouad_bin_ahmed", n:"Fouad bin Ahmed Al Sheikh Mubarak", t:2, p:60, s:"utilities", roles:[
    ["nwc","Chief Executive Officer","executive","v"]]},
  {id:"haitham_al_tarif", n:"Haitham Al-Tarif", t:2, p:52, s:"utilities", roles:[
    ["nwc","Board Member","board","v"]]},
  {id:"nizar_al_tuwaijri", n:"Nizar Al-Tuwaijri", t:2, p:52, s:"utilities", roles:[
    ["nwc","Board Member","board","v"]]},
  {id:"abdulrahman_bin_mohammed_b", n:"Abdulrahman bin Mohammed Al-Zoghaibi", t:2, p:52, s:"utilities", roles:[
    ["nwc","Board Member (Ministry of Environment","board","ns"]]},
  {id:"abdullah_bin_ibrahim_b_b", n:"Abdullah bin Ibrahim Al-Ayadhi", t:2, p:52, s:"utilities", roles:[
    ["nwc","Board Member","board","v"]]},
  {id:"fawaz_bin_talal", n:"Fawaz bin Talal Al-Harbi", t:2, p:52, s:"utilities", roles:[
    ["nwc","Board Member (Public Investment Fund Representative)","board","v"]]},
  {id:"bandar_khaled_almotairi", n:"Bandar Khaled AlMotairi", t:2, p:52, s:"utilities", roles:[
    ["nwc","Board Member (Ministry of Finance Representative)","board","v"]]},
  {id:"mansour_bin_mohammed", n:"Mansour bin Mohammed Abu Thnin", t:2, p:58, s:"utilities", roles:[
    ["nwc","Executive Vice President of Projects","executive","ns"]]},
  {id:"ihsan_bafakih", n:"Ihsan Bafakih", t:2, p:52, s:"finance", roles:[
    ["tdf","Board Member","board","v"]]},
  {id:"stephen_groff", n:"Stephen Groff", t:2, p:52, s:"finance", roles:[
    ["tdf","Board Member (National Development Fund Governor)","board","v"]]},
  {id:"qusai_al_fakhri", n:"Qusai Al-Fakhri", t:2, p:60, s:"finance", roles:[
    ["tdf","Chief Executive Officer","executive","v"]]},
  {id:"naif_al_madi", n:"Naif Al-Madi", t:2, p:58, s:"finance", roles:[
    ["tdf","Chief Business Officer","executive","v"]]},
  {id:"haithem_mohammed_mojil", n:"Haithem Mohammed Mojil Alfaraj", t:2, p:60, s:"tech", roles:[
    ["neo_space","Chief Executive Officer","executive","v"]]},
  {id:"shorog_al_qurashi", n:"Shorog Al-Qurashi", t:2, p:58, s:"tech", roles:[
    ["neo_space","Secretary General of the Board of Directors","executive","v"]]},
  {id:"aurelien_fougerard", n:"Aurelien Fougerard", t:2, p:58, s:"tech", roles:[
    ["neo_space","Chief Strategy Officer","executive","v"]]},
  {id:"mark_dickinson", n:"Mark Dickinson", t:2, p:58, s:"tech", roles:[
    ["neo_space","Chief Technology Officer","executive","v"]]},
  {id:"abdullah_aljohani", n:"Abdullah Aljohani", t:2, p:58, s:"tech", roles:[
    ["neo_space","Chief Technology and Operations Officer","executive","v"]]},
  {id:"fahad_bin_ibrahim", n:"Fahad bin Ibrahim Al-Hammad", t:2, p:60, s:"realestate", roles:[
    ["saudi_downtown","Chief Executive Officer","executive","v"]]},
  {id:"badr_humod_al", n:"Badr Humod Al Badr", t:2, p:52, s:"realestate", roles:[
    ["saudi_downtown","Board Member","board","v"]]},
  {id:"abdulrahman_abaalkhail", n:"Abdulrahman Abaalkhail", t:2, p:52, s:"realestate", roles:[
    ["saudi_downtown","Board Member","board","v"]]},
  {id:"edward_sammut", n:"Edward Sammut", t:2, p:52, s:"realestate", roles:[
    ["saudi_downtown","Board Member","board","v"]]},
  {id:"marwan_bouez", n:"Marwan Bouez", t:2, p:52, s:"realestate", roles:[
    ["saudi_downtown","Board Member (Public Investment Fund Representative)","board","v"]]},
  {id:"abdullah_alblowi", n:"Abdullah AlBlowi", t:2, p:52, s:"realestate", roles:[
    ["saudi_downtown","Board Member (Public Investment Fund Representative)","board","v"]]},
  {id:"sami_alzkery", n:"Sami Alzkery", t:2, p:58, s:"realestate", roles:[
    ["saudi_downtown","Chief Strategy Officer","executive","v"]]},
  {id:"mohammed_abaalkhail", n:"Mohammed Abaalkhail", t:2, p:58, s:"realestate", roles:[
    ["saudi_downtown","Chief Marketing and Communications Officer","executive","v"]]},
  {id:"khaled_abbas", n:"Khaled Abbas", t:2, p:60, s:"finance", roles:[
    ["gib_ksa","Chief Executive Officer","executive","v"]]},
  {id:"abdulaziz_bin_abdulrahman", n:"Abdulaziz bin Abdulrahman Al-Helaissi", t:2, p:62, s:"finance", roles:[
    ["gib_ksa","Vice Chairman of the Board","board","v"]]},
  {id:"mushari_alotaibi", n:"Mushari AlOtaibi", t:2, p:58, s:"finance", roles:[
    ["gib_ksa","Chief Wholesale Banking Officer","executive","v"]]},
  {id:"sulaiman_balghonaim", n:"Sulaiman Balghonaim", t:2, p:58, s:"finance", roles:[
    ["gib_ksa","Chief Treasury and Investment Officer","executive","v"]]},
  {id:"saleem_t_al", n:"Saleem T. Al-Dabbagh", t:2, p:58, s:"finance", roles:[
    ["gib_ksa","Chief Financial Officer","executive","v"]]},
  {id:"khaled_al_jamaan", n:"Khaled Al Jamaan", t:2, p:58, s:"education", roles:[
    ["ksau_hs","Secretary General of the University Council","executive","v"]]},
  {id:"youssef_al_eissa", n:"Youssef Al Eissa", t:2, p:58, s:"education", roles:[
    ["ksau_hs","Vice President for Educational Affairs","executive","v"]]},
  {id:"fayez_al_hejaili", n:"Fayez Al Hejaili", t:2, p:58, s:"education", roles:[
    ["ksau_hs","Vice President for Postgraduate Education","executive","v"]]},
  {id:"bandar_al_zamil", n:"Bandar Al Zamil", t:2, p:62, s:"materials", roles:[
    ["lst_2240","Vice Chairman (non-executive)","board","ns"]]},
  {id:"badr_alsuwaidan", n:"Badr Alsuwaidan", t:2, p:60, s:"comm", roles:[
    ["arabsat","President and Chief Executive Officer","executive","v"]]},
  {id:"saud_m_almadhi", n:"Saud M. AlMadhi", t:2, p:58, s:"comm", roles:[
    ["arabsat","Chief Commercial Officer","executive","v"]]},
  {id:"mohannad_a_almurshed", n:"Mohannad A. AlMurshed", t:2, p:58, s:"comm", roles:[
    ["arabsat","Chief Technology Officer","executive","v"]]},
  {id:"hassan_a_alshihri", n:"Hassan A. AlShihri", t:2, p:58, s:"comm", roles:[
    ["arabsat","Chief Financial Officer","executive","v"]]},
  {id:"ahmad_m_alsalem", n:"Ahmad M. AlSalem", t:2, p:58, s:"comm", roles:[
    ["arabsat","Chief Shared Services Officer","executive","v"]]},
  {id:"bader_r_bahaian", n:"Bader R. Bahaian", t:2, p:58, s:"comm", roles:[
    ["arabsat","Executive Vice President of Marketing and Customer Services","executive","v"]]},
  {id:"majed_bin_abdullah_b", n:"Majed bin Abdullah Al-Kassabi", t:2, p:62, s:"gov", roles:[
    ["gaft","Minister of Commerce, Chairman of the Board of Directors","board","v"]]},
  {id:"mohammed_bin_abdulaziz_b", n:"Mohammed bin Abdulaziz Al-Abduljabbar", t:2, p:58, s:"gov", roles:[
    ["gaft","Acting Governor","executive","v"]]},
  {id:"eman_habbas_al", n:"Eman Habbas Al-Mutairi", t:2, p:52, s:"gov", roles:[
    ["gaft","Board Member","board","v"]]},
  {id:"mohammed_ali_bin", n:"Mohammed Ali Bin Laden", t:2, p:52, s:"gov", roles:[
    ["gaft","Independent Board Member","board","v"]]},
  {id:"nasser_bin_mohammed_b_b", n:"Nasser bin Mohammed Al-Degaither", t:2, p:58, s:"gov", roles:[
    ["gaft","Deputy Governor for International Organizations and Agreements","executive","v"]]},
  {id:"abdulaziz_bin_abdullah_b", n:"Abdulaziz bin Abdullah Al-Aqeel", t:2, p:58, s:"gov", roles:[
    ["gaft","Deputy Governor for Shared Services","executive","v"]]},
  {id:"othman_aldahash", n:"Othman Aldahash", t:2, p:60, s:"tech", roles:[
    ["iot_squared","Chief Executive Officer","executive","ns"]]},
  {id:"faisal_al_salloum", n:"Faisal Al Salloum", t:2, p:52, s:"industry", roles:[
    ["gdc_middle_east","Chairman of the Board","board","v"],
    ["dussur","Board Member","board","v"]]},
  {id:"dimitar_velikov", n:"Dimitar Velikov", t:2, p:52, s:"industry", roles:[
    ["dussur","Board Member","board","v"]]},
  {id:"mario_salameh", n:"Mario Salameh", t:2, p:52, s:"industry", roles:[
    ["dussur","Board Member","board","v"]]},
  {id:"abdallah_al_thaaly", n:"Abdallah Al Thaaly", t:2, p:52, s:"industry", roles:[
    ["dussur","Board Member","board","v"]]},
  {id:"michael_queen", n:"Michael Queen", t:2, p:52, s:"industry", roles:[
    ["dussur","Board Member","board","v"]]},
  {id:"mohanad_alamdar", n:"Mohanad Alamdar", t:2, p:52, s:"industry", roles:[
    ["dussur","Board Member","board","v"]]},
  {id:"awwad_al_ahmadi", n:"Awwad Al Ahmadi", t:2, p:52, s:"industry", roles:[
    ["dussur","Board Member","board","v"]]},
  {id:"jihad_hakamy", n:"Jihad Hakamy", t:2, p:52, s:"industry", roles:[
    ["dussur","Board Member","board","v"]]},
  {id:"markus_solibieda", n:"Markus Solibieda", t:2, p:58, s:"industry", roles:[
    ["dussur","Chief Investment Officer","executive","v"]]},
  {id:"mohammad_bakr_gazzaz", n:"Mohammad Bakr Gazzaz", t:2, p:60, s:"utilities", roles:[
    ["eviq","Chief Executive Officer","executive","v"]]},
  {id:"marcos_dussoni", n:"Marcos Dussoni", t:2, p:58, s:"utilities", roles:[
    ["eviq","Chief Financial Officer","executive","v"]]},
  {id:"ulf_schulte", n:"Ulf Schulte", t:2, p:58, s:"utilities", roles:[
    ["eviq","Chief Operating Officer","executive","v"]]},
  {id:"amjad_fadil", n:"Amjad Fadil", t:2, p:58, s:"utilities", roles:[
    ["eviq","Chief Commercial Officer","executive","v"]]},
  {id:"omar_mazharullah", n:"Omar Mazharullah", t:2, p:58, s:"utilities", roles:[
    ["eviq","Chief of Staff","executive","v"]]},
  {id:"luca_cozza", n:"Luca Cozza", t:2, p:58, s:"utilities", roles:[
    ["eviq","Chief Technology Officer","executive","v"]]},
  {id:"taha_a_al", n:"Taha A. Al-Kuwaiz", t:2, p:62, s:"finance", roles:[
    ["d360_bank","Chairman of the Board of Directors","board","v"]]},
  {id:"nouf_aljoaid", n:"Nouf Aljoaid", t:2, p:52, s:"finance", roles:[
    ["d360_bank","Board Member","board","v"]]},
  {id:"tim_thom", n:"Tim Thom", t:2, p:52, s:"finance", roles:[
    ["d360_bank","Board Member","board","v"]]},
  {id:"mudassir_sheikha", n:"Mudassir Sheikha", t:2, p:52, s:"finance", roles:[
    ["d360_bank","Board Member","board","v"]]},
  {id:"ezequiel_szafir", n:"Ezequiel Szafir", t:2, p:60, s:"finance", roles:[
    ["d360_bank","Chief Executive Officer","executive","v"]]},
  {id:"saleh_al_ansari", n:"Saleh Al Ansari", t:2, p:58, s:"materials", roles:[
    ["hadeed","President","executive","ns"]]},
  {id:"naif_saleh_alrajhi", n:"Naif Saleh Alrajhi", t:2, p:62, s:"realestate", roles:[
    ["naif_alrajhi_inv","Chairman","board","ns"],
    ["naif_alrajhi_inv","Chief Executive Officer","executive","ns"]]},
  {id:"wongyun_park", n:"Wongyun Park", t:2, p:60, s:"industry", roles:[
    ["hmmme","Chief Executive Officer","executive","ns"]]},
  {id:"muin_serhan", n:"Muin Serhan", t:2, p:60, s:"consumer_disc", roles:[
    ["amsa_hospitality","Chief Executive Officer","executive","v"]]},
  {id:"mohammad_alathel", n:"Mohammad Alathel", t:2, p:60, s:"consumer_disc", roles:[
    ["amsa_hospitality","Founder and Managing Director","board","v"]]},
  {id:"aamir_riaz", n:"Aamir Riaz", t:2, p:58, s:"consumer_disc", roles:[
    ["amsa_hospitality","Chief Operating Officer","executive","v"]]},
  {id:"bandar_abdulmajeed", n:"Bandar Abdulmajeed", t:2, p:58, s:"consumer_disc", roles:[
    ["amsa_hospitality","Chief Brand and Marketing Officer","executive","ns"]]},
  {id:"mueen_lababidi", n:"Mueen Lababidi", t:2, p:58, s:"consumer_disc", roles:[
    ["amsa_hospitality","Corporate Director of Operations","executive","v"]]},
  {id:"bill_ernest", n:"Bill Ernest", t:2, p:60, s:"consumer_disc", roles:[
    ["seven","CEO","executive","ns"]]},
  {id:"jennifer_hanser", n:"Jennifer Hanser", t:2, p:46, s:"consumer_disc", roles:[
    ["seven","EVP Strategy and M&A","executive","ns"]]},
  {id:"damien_latham", n:"Damien Latham", t:2, p:58, s:"consumer_disc", roles:[
    ["seven","Chief Entertainment Operations Officer","executive","ns"]]},
  {id:"osama_elkhateeb", n:"Osama Elkhateeb", t:2, p:58, s:"health", roles:[
    ["king_abdullah_mc","Director - Cardiac Center","executive","v"]]},
  {id:"najeeb_jaha", n:"Najeeb Jaha", t:2, p:58, s:"health", roles:[
    ["king_abdullah_mc","Deputy Director - Cardiac Center","executive","v"]]},
  {id:"khalid_ahmed_salman", n:"Khalid Ahmed Salman", t:2, p:58, s:"health", roles:[
    ["king_abdullah_mc","Director - Research Center","executive","v"]]},
  {id:"omar_abu_suliman", n:"Omar Abu Suliman", t:2, p:58, s:"health", roles:[
    ["king_abdullah_mc","Vice Center Director - Head, Neck and Skull Base Health Center","executive","v"]]},
  {id:"fawaz_bin_abdulrahman", n:"Fawaz bin Abdulrahman Al-Hijji", t:2, p:60, s:"finance", roles:[
    ["malath_insurance","Chief Executive Officer & Managing Director","executive","ns"]]},
  {id:"amro_abdolrazzaq_al", n:"Amro Abdolrazzaq Al Nemari", t:2, p:62, s:"finance", roles:[
    ["sports_boulevard","Chief Finance Officer","executive","ns"],
    ["malath_insurance","Vice Chairman of the Board (Independent Member)","board","ns"]]},
  {id:"salman_bin_nasser", n:"Salman bin Nasser Alhawawi", t:2, p:52, s:"finance", roles:[
    ["malath_insurance","Board Member","board","ns"]]},
  {id:"amro_abdullah_bin", n:"Amro Abdullah bin Shalhoub", t:2, p:52, s:"finance", roles:[
    ["malath_insurance","Board Member","board","ns"]]},
  {id:"muhannad_abdulaziz_algasem", n:"Muhannad Abdulaziz Algasem", t:2, p:52, s:"finance", roles:[
    ["malath_insurance","Board Member","board","ns"]]},
  {id:"yassir_reshaid_al", n:"Yassir Reshaid Al-Reshaid", t:2, p:52, s:"finance", roles:[
    ["malath_insurance","Board Member","board","ns"]]},
  {id:"mamdouh_bin_saud", n:"Mamdouh bin Saud Al-Sharhan", t:2, p:52, s:"finance", roles:[
    ["malath_insurance","Board Member (appointed to fill vacancy, Sept 2025)","board","ns"]]},
  {id:"hamad_fahad_al", n:"Hamad Fahad Al Malik", t:2, p:52, s:"finance", roles:[
    ["malath_insurance","Independent Board Member (appointed July 2026)","board","ns"]]},
  {id:"hossam_essam_al", n:"Hossam Essam Al-Basrawi", t:2, p:60, s:"finance", roles:[
    ["al_rajhi_capital","Chief Executive Officer","executive","v"]]},
  {id:"khaled_alkhuwaiter", n:"Khaled Alkhuwaiter", t:2, p:62, s:"materials", roles:[
    ["lst_1301","Chairman","board","ns"]]},
  {id:"rashid_bin_awain", n:"Rashid Bin Awain", t:2, p:62, s:"materials", roles:[
    ["lst_1301","Vice Chairman","board","ns"]]},
  {id:"mohammed_abdulaziz_abdulrahm", n:"Mohammed AbdulAziz AbdulRahman Al Shayea", t:2, p:62, s:"materials", roles:[
    ["lst_1320","Chairman","board","ns"]]},
  {id:"carlos_a_ferreyra", n:"Carlos A. Ferreyra", t:2, p:62, s:"materials", roles:[
    ["lst_1320","Vice Chairman","board","ns"]]},
  {id:"renwar_berzinji", n:"Renwar Berzinji", t:2, p:60, s:"materials", roles:[
    ["lst_1320","Managing Director and CEO","executive","ns"]]},
  {id:"fahad_al_shaya", n:"Fahad Al-Shaya", t:2, p:62, s:"materials", roles:[
    ["lst_2001","Chairman","board","ns"]]},
  {id:"awadh_al_waridah", n:"Awadh Al-Waridah", t:2, p:60, s:"materials", roles:[
    ["lst_2001","Chief Executive Officer","executive","ns"]]},
  {id:"fahad_salem_al", n:"Fahad Salem Al Matrafi", t:2, p:62, s:"materials", roles:[
    ["lst_2090","Chairman","board","ns"]]},
  {id:"samir_al_ruhaili", n:"Samir Al-Ruhaili", t:2, p:60, s:"materials", roles:[
    ["lst_2150","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_al_barak", n:"Ahmed Al Barak", t:2, p:62, s:"materials", roles:[
    ["lst_2180","Chairman","board","ns"]]},
  {id:"abdullah_alharbi", n:"Abdullah Alharbi", t:2, p:60, s:"materials", roles:[
    ["lst_2180","Chief Executive Officer","executive","ns"]]},
  {id:"youssef_abalkail", n:"Youssef Abalkail", t:2, p:62, s:"materials", roles:[
    ["lst_2200","Chairman","board","ns"]]},
  {id:"khalid_abunayyan", n:"Khalid Abunayyan", t:2, p:62, s:"materials", roles:[
    ["lst_2084","Chairman (Non-Executive)","board","v"],
    ["lst_2200","Vice Chairman","board","ns"]]},
  {id:"ahmed_ali_al", n:"Ahmed Ali Al-Lohaidan", t:2, p:60, s:"materials", roles:[
    ["lst_2200","Chief Executive Officer","executive","ns"]]},
  {id:"basil_al_suhaibani", n:"Basil Al Suhaibani", t:2, p:62, s:"materials", roles:[
    ["lst_2210","Chairman","board","ns"]]},
  {id:"abdulaziz_al_amar", n:"Abdulaziz Al-Amar", t:2, p:62, s:"materials", roles:[
    ["lst_2210","Vice Chairman","board","ns"]]},
  {id:"shaker_al_otaibi", n:"Shaker Al-Otaibi", t:2, p:62, s:"materials", roles:[
    ["lst_2220","Vice Chairman","board","ns"]]},
  {id:"abdulrahman_al_meshal", n:"Abdulrahman Al Meshal", t:2, p:62, s:"materials", roles:[
    ["lst_2300","Chairman","board","ns"]]},
  {id:"bashar_aba_al", n:"Bashar Aba Al-Khail", t:2, p:62, s:"materials", roles:[
    ["lst_2300","Vice Chairman","board","ns"]]},
  {id:"abdulaziz_al_mashaal", n:"Abdulaziz Al-Mashaal", t:2, p:60, s:"materials", roles:[
    ["lst_2300","Chief Executive Officer","executive","ns"]]},
  {id:"khalifa_al_mulhem", n:"Khalifa Al Mulhem", t:2, p:62, s:"materials", roles:[
    ["lst_2330","Chairman","board","ns"]]},
  {id:"waleed_al_jaafari", n:"Waleed Al Jaafari", t:2, p:62, s:"materials", roles:[
    ["lst_2330","Vice Chairman","board","ns"]]},
  {id:"mamdouh_alamri", n:"Mamdouh AlAmri", t:2, p:60, s:"materials", roles:[
    ["lst_2330","Chief Executive Officer","executive","ns"]]},
  {id:"prince_faisal_bin_b_b", n:"Prince Faisal bin Abdulaziz Al Saud", t:2, p:62, s:"materials", roles:[
    ["lst_2360","Chairman","board","ns"]]},
  {id:"saad_al_sayari", n:"Saad Al-Sayari", t:2, p:62, s:"materials", roles:[
    ["lst_2360","Vice Chairman","board","ns"],
    ["lst_2360","Managing Director","executive","ns"]]},
  {id:"mohammed_berki_al", n:"Mohammed Berki Al-Zuabi", t:2, p:60, s:"utilities", roles:[
    ["lst_2083","President and Chief Executive Officer","executive","v"]]},
  {id:"badr_a_al", n:"Badr A. Al-Ghariry", t:2, p:52, s:"utilities", roles:[
    ["lst_2083","Non-Executive Board Member","board","v"]]},
  {id:"muhammad_tami_al", n:"Muhammad Tami Al-Hajri", t:2, p:52, s:"utilities", roles:[
    ["lst_2083","Non-Executive Board Member","board","v"]]},
  {id:"fahad_abdullah_al", n:"Fahad Abdullah Al-Semaih", t:2, p:52, s:"utilities", roles:[
    ["lst_2083","Independent Board Member","board","v"]]},
  {id:"mohammed_waleed_batterjee", n:"Mohammed Waleed Batterjee", t:2, p:52, s:"utilities", roles:[
    ["lst_2083","Independent Board Member","board","v"]]},
  {id:"yousef_ahmed_hamad", n:"Yousef Ahmed Hamad Algosaibi", t:2, p:62, s:"conglomerate", roles:[
    ["ahab","Chairman of the Board","board","v"]]},
  {id:"dawood_suleiman_hamad", n:"Dawood Suleiman Hamad Algosaibi", t:2, p:62, s:"conglomerate", roles:[
    ["ahab","Vice Chairman of the Board","board","v"]]},
  {id:"abdul_mohsen_ahmad", n:"Abdul Mohsen Ahmad Hamad Algosaibi", t:2, p:52, s:"conglomerate", roles:[
    ["ahab","Member of the Board","board","v"]]},
  {id:"waleed_khaled_ahmad", n:"Waleed Khaled Ahmad Hamad Algosaibi", t:2, p:52, s:"conglomerate", roles:[
    ["ahab","Member of the Board","board","v"]]},
  {id:"samah_abdulaziz_hamad", n:"Samah Abdulaziz Hamad Algosaibi", t:2, p:52, s:"conglomerate", roles:[
    ["ahab","Member of the Board","board","v"]]},
  {id:"abdullah_abdulaziz_al", n:"Abdullah Abdulaziz Al-Othaim", t:2, p:62, s:"consumer_disc", roles:[
    ["l_azurde","Chairman of the Board (Non-Executive Member)","board","v"]]},
  {id:"saud_ghassan_al", n:"Saud Ghassan Al-Sulaiman", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_3010","Vice Chairman","board","ns"],
    ["l_azurde","Deputy/Vice Chairman of the Board (Independent Member)","board","v"]]},
  {id:"sabah_khalil_almoayyed", n:"Sabah Khalil Almoayyed", t:2, p:52, s:"consumer_disc", roles:[
    ["l_azurde","Board Member","board","v"]]},
  {id:"rayan_mustafa_qutub", n:"Rayan Mustafa Qutub", t:2, p:52, s:"consumer_disc", roles:[
    ["l_azurde","Board Member","board","v"]]},
  {id:"salim_maroun_fakhouri", n:"Salim Maroun Fakhouri", t:2, p:52, s:"consumer_disc", roles:[
    ["l_azurde","Board Member","board","v"]]},
  {id:"majid_ahmed_al", n:"Majid Ahmed Al-Suwaigh", t:2, p:52, s:"consumer_disc", roles:[
    ["l_azurde","Board Member","board","v"]]},
  {id:"anas_mohammed_saleh", n:"Anas Mohammed Saleh AlSayarfi", t:2, p:62, s:"education", roles:[
    ["dar_al_hekma","Chairman of the Board of Trustees","board","v"]]},
  {id:"raed_ibrahim_almudayhim", n:"Raed Ibrahim Almudayhim", t:2, p:62, s:"education", roles:[
    ["dar_al_hekma","Vice-Chairman of the Board of Trustees","board","v"]]},
  {id:"abeer_abdulaziz_aldoghaither", n:"Abeer Abdulaziz Aldoghaither", t:2, p:58, s:"education", roles:[
    ["dar_al_hekma","University President","executive","v"]]},
  {id:"emad_bin_saleh", n:"Emad bin Saleh Al-Kharashi", t:2, p:62, s:"gov", roles:[
    ["awqaf_authority","Vice Chairman of the Board / Governor of the Authority","executive","v"]]},
  {id:"oliver_hughes", n:"Oliver Hughes", t:2, p:52, s:"finance", roles:[
    ["tabby","Non-Executive Board Member","board","v"]]},
  {id:"hamza_bahieldin_alkholi", n:"Hamza Bahieldin Alkholi", t:2, p:52, s:"industry", roles:[
    ["lst_4264","Board Member","board","v"]]},
  {id:"saad_ibrahim_almousa", n:"Saad Ibrahim Almousa", t:2, p:52, s:"industry", roles:[
    ["lst_4264","Board Member","board","v"]]},
  {id:"saleh_abdullah_alhenaki", n:"Saleh Abdullah Alhenaki", t:2, p:52, s:"industry", roles:[
    ["lst_4264","Board Member","board","v"]]},
  {id:"david_fletcher", n:"David Fletcher", t:2, p:62, s:"finance", roles:[
    ["lst_8210","Vice Chairman","board","v"]]},
  {id:"hatim_jamal", n:"Hatim Jamal", t:2, p:58, s:"finance", roles:[
    ["lst_8210","Chief Financial Officer","executive","v"]]},
  {id:"ryyan_tarabzoni", n:"Ryyan Tarabzoni", t:2, p:58, s:"finance", roles:[
    ["lst_8210","Chief Operations Officer","executive","v"]]},
  {id:"faisal_sultan", n:"Faisal Sultan", t:2, p:60, s:"consumer_disc", roles:[
    ["lucid","Vice President and Managing Director - Lucid Middle East","executive","v"]]},
  {id:"anthony_craig_elliott", n:"Anthony Craig Elliott", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_1830","Chief Operating Officer","executive","ns"]]},
  {id:"reda_toubar", n:"Reda Toubar", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_4180","Secretary of the Board and its Committees","executive","ns"]]},
  {id:"fahad_bin_abdullah_b_b_b", n:"Fahad bin Abdullah Alfarraj", t:2, p:62, s:"gov", roles:[
    ["eastern_province_chamber","Chairman","board","v"]]},
  {id:"hamad_al_khaldi", n:"Hamad Al-Khaldi", t:2, p:62, s:"gov", roles:[
    ["eastern_province_chamber","First Vice Chairman","board","ns"]]},
  {id:"mohammed_al_majdoui", n:"Mohammed Al-Majdoui", t:2, p:62, s:"gov", roles:[
    ["eastern_province_chamber","Second Vice Chairman","board","ns"]]},
  {id:"abdullah_al_tamim", n:"Abdullah Al-Tamim", t:2, p:58, s:"education", roles:[
    ["psau","President","executive","v"]]},
  {id:"hazem_zagzoug", n:"Hazem Zagzoug", t:2, p:62, s:"health", roles:[
    ["andalusia_hosp","Group CEO & Vice Chairman","executive","ns"]]},
  {id:"yousef_bin_abdo", n:"Yousef bin Abdo Asiri", t:2, p:58, s:"education", roles:[
    ["taif_university","President","executive","v"]]},
  {id:"abdulrahman_al_asmari", n:"Abdulrahman Al-Asmari", t:2, p:58, s:"education", roles:[
    ["taif_university","Vice President for Academic Affairs and Development","executive","ns"]]},
  {id:"khaled_al_swat", n:"Khaled Al-Swat", t:2, p:58, s:"education", roles:[
    ["taif_university","Vice President for Postgraduate Studies and Scientific Research","executive","v"]]},
  {id:"haifa_bint_abdullah", n:"Haifa bint Abdullah Al-Nafaie", t:2, p:58, s:"education", roles:[
    ["taif_university","Vice President for Female Student Affairs","executive","v"]]},
  {id:"wael_al_sanea", n:"Wael Al-Sanea", t:2, p:58, s:"education", roles:[
    ["taif_university","Dean of the Deanship of Scientific Research","executive","v"]]},
  {id:"hesham_alhumyani", n:"Hesham Alhumyani", t:2, p:58, s:"education", roles:[
    ["taif_university","Dean of the College of Computing and Information Technology","executive","v"]]},
  {id:"yusuf_althobaiti", n:"Yusuf Althobaiti", t:2, p:58, s:"education", roles:[
    ["taif_university","Dean of the College of Pharmacy","executive","v"]]},
  {id:"maha_alzaidi", n:"Maha Alzaidi", t:2, p:58, s:"education", roles:[
    ["taif_university","Vice Dean of the College of Education for Preparation and Training","executive","v"]]},
  {id:"mohammed_al_tamimi", n:"Mohammed Al-Tamimi", t:2, p:62, s:"gov", roles:[
    ["ssa","Vice Chairman of the Board","board","v"],
    ["ssa","Acting Chief Executive Officer","executive","ns"]]},
  {id:"bobby_rajendran", n:"Bobby Rajendran", t:2, p:60, s:"conglomerate", roles:[
    ["tamimi","Chief Executive Officer, Tamimi Markets","executive","ns"]]},
  {id:"ahmed_bin_rabih", n:"Ahmed bin Rabih Al-Sharif", t:2, p:62, s:"gov", roles:[
    ["makkah_chamber","First Vice Chairman","board","ns"]]},
  {id:"abdullah_bin_omar", n:"Abdullah bin Omar Qadi", t:2, p:62, s:"gov", roles:[
    ["makkah_chamber","Second Vice Chairman","board","ns"]]},
  {id:"saleh_bin_mohammed_b", n:"Saleh bin Mohammed bin Laden", t:2, p:52, s:"gov", roles:[
    ["makkah_chamber","Board Member","board","ns"]]},
  {id:"abdulqader_bin_abdulrahman", n:"Abdulqader bin Abdulrahman Faqih", t:2, p:52, s:"gov", roles:[
    ["makkah_chamber","Board Member","board","ns"]]},
  {id:"muath_bin_majdi", n:"Muath bin Majdi Hariri", t:2, p:52, s:"gov", roles:[
    ["makkah_chamber","Board Member","board","ns"]]},
  {id:"mamdouh_al_muhaini", n:"Mamdouh Al-Muhaini", t:2, p:46, s:"comm", roles:[
    ["al_arabiya","General Manager","executive","ns"]]},
  {id:"zaid_bin_kami", n:"Zaid bin Kami", t:2, p:46, s:"comm", roles:[
    ["al_arabiya","Deputy General Manager","executive","ns"]]},
  {id:"maram_mohammed_alnumay", n:"Maram Mohammed AlNumay", t:2, p:52, s:"finance", roles:[
    ["lst_1150","Board Member","board","v"]]},
  {id:"abdullah_abdulaziz_al_b", n:"Abdullah Abdulaziz Al Romaizan", t:2, p:52, s:"finance", roles:[
    ["lst_1150","Independent Board Member","board","v"]]},
  {id:"abdulrahman_mohammedramzi_ad", n:"Abdulrahman Mohammedramzi Addas", t:2, p:62, s:"finance", roles:[
    ["lst_1150","Independent Board Member (Audit Committee Chair)","board","v"]]},
  {id:"haitham_rashid_al", n:"Haitham Rashid Al Shaikhmubarak", t:2, p:52, s:"finance", roles:[
    ["lst_1150","Independent Board Member","board","v"]]},
  {id:"abdulmajeed_bin_ibrahim", n:"Abdulmajeed bin Ibrahim Al-Sultan", t:2, p:62, s:"finance", roles:[
    ["lst_1020","Chairman of the Board","board","v"]]},
  {id:"mohammed_saad_bindawood", n:"Mohammed Saad Bindawood", t:2, p:62, s:"finance", roles:[
    ["lst_1020","Vice Chairman","board","v"]]},
  {id:"naif_abdulkareem_al", n:"Naif Abdulkareem Al-Abdulkareem", t:2, p:60, s:"finance", roles:[
    ["lst_1020","CEO & Managing Director","executive","v"]]},
  {id:"ibrahim_a_al_b", n:"Ibrahim A. Al-Omar", t:2, p:58, s:"finance", roles:[
    ["lst_1020","Senior Vice President & Chief Operations Officer","executive","v"]]},
  {id:"hamad_i_al", n:"Hamad I. Al-Essa", t:2, p:58, s:"finance", roles:[
    ["lst_1020","Senior Vice President & Chief Compliance and AFC Officer","executive","v"]]},
  {id:"khalid_abdulrahman_al", n:"Khalid Abdulrahman Al-Rajhi", t:2, p:62, s:"materials", roles:[
    ["lst_3030","Chairman","board","v"]]},
  {id:"mohammed_abdulkarim_al", n:"Mohammed Abdulkarim Al Khereiji", t:2, p:62, s:"materials", roles:[
    ["lst_3030","Vice Chairman","board","v"]]},
  {id:"muneera_hejab_monahi", n:"Muneera Hejab Monahi AlDossary", t:2, p:62, s:"industry", roles:[
    ["lst_2190","Vice Chairwoman","board","v"]]},
  {id:"mauricio_zuazua", n:"Mauricio Zuazua", t:2, p:60, s:"industry", roles:[
    ["lst_2190","Group CEO","executive","v"]]},
  {id:"abdulrazzaq_bindawood", n:"Abdulrazzaq BinDawood", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_4161","Chairman","board","v"]]},
  {id:"abdulkhaliq_bindawood", n:"AbdulKhaliq BinDawood", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_4161","Vice Chairman","board","v"]]},
  {id:"ahmad_abdulrazzaq_bindawood", n:"Ahmad Abdulrazzaq BinDawood", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_4161","CEO","executive","v"]]},
  {id:"samir_abdulhadi", n:"Samir Abdulhadi", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_4163","Chairman","board","v"]]},
  {id:"ibrahim_alrowais", n:"Ibrahim Alrowais", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_4163","Vice Chairman","board","v"]]},
  {id:"tarek_alkasabi", n:"Tarek Alkasabi", t:2, p:62, s:"health", roles:[
    ["lst_4004","Chairman","board","v"]]},
  {id:"mohiuddin_kamel", n:"Mohiuddin Kamel", t:2, p:62, s:"health", roles:[
    ["lst_4004","Vice Chairman","board","v"]]},
  {id:"muteab_bin_abdullah", n:"Muteab bin Abdullah Altukeas", t:2, p:60, s:"health", roles:[
    ["lst_4004","CEO","executive","v"]]},
  {id:"prince_mishal_al", n:"Prince Mishal Al Saud", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_6017","Chairman","board","ns"]]},
  {id:"abdulaziz_bin_abdulrahman_b", n:"Abdulaziz bin Abdulrahman Al Omran", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_6017","Vice Chairman","board","v"]]},
  {id:"ghassab_bin_salman", n:"Ghassab Bin Salman Bin Mandeel", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_6017","CEO","executive","v"]]},
  {id:"salman_alhokair", n:"Salman Alhokair", t:2, p:62, s:"realestate", roles:[
    ["lst_4321","Vice Chairman","board","v"]]},
  {id:"kamel_alqalam", n:"Kamel Alqalam", t:2, p:60, s:"realestate", roles:[
    ["lst_4321","Managing Director","executive","v"]]},
  {id:"alison_rehill_erguven", n:"Alison Rehill-Erguven", t:2, p:60, s:"realestate", roles:[
    ["lst_4321","CEO","executive","ns"]]},
  {id:"rakan_abdullah_abunayyan", n:"Rakan Abdullah Abunayyan", t:2, p:62, s:"finance", roles:[
    ["lst_8030","Vice Chairman","board","v"]]},
  {id:"umar_abdulrahman_almahmoud", n:"Umar Abdulrahman AlMahmoud", t:2, p:60, s:"finance", roles:[
    ["lst_8030","CEO","executive","v"]]},
  {id:"georgi_markov", n:"Georgi Markov", t:2, p:58, s:"finance", roles:[
    ["lst_8030","CFO","executive","v"]]},
  {id:"mazen_abdullah_abduljabbar", n:"Mazen Abdullah Abduljabbar", t:2, p:52, s:"finance", roles:[
    ["lst_8030","Non-Executive Board Member","board","v"]]},
  {id:"yousef_ali_zaid", n:"Yousef Ali Zaid Al Quraishi", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_1303","Chairman of the Board","board","v"],
    ["lst_4003","Chairman","board","v"]]},
  {id:"fozan_mohammed_ahmed", n:"Fozan Mohammed Ahmed AlFozan", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_4322","Vice Chairman of the Board","board","v"],
    ["lst_4003","Vice Chairman","board","v"]]},
  {id:"ali_mansour", n:"Ali Mansour", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_4003","CEO","executive","v"]]},
  {id:"abdulaziz_al_hammadi", n:"Abdulaziz Al Hammadi", t:2, p:62, s:"health", roles:[
    ["lst_4007","Chairman","board","v"]]},
  {id:"mohammed_al_hammadi", n:"Mohammed Al Hammadi", t:2, p:62, s:"health", roles:[
    ["lst_4007","Vice Chairman","board","v"],
    ["lst_4007","Managing Director & CEO","executive","v"]]},
  {id:"badr_al_bader", n:"Badr Al-Bader", t:2, p:60, s:"education", roles:[
    ["misk_foundation","Chief Executive Officer","executive","ns"]]},
  {id:"jehad_salem_othman", n:"Jehad Salem Othman Al Twairki", t:2, p:60, s:"tech", roles:[
    ["dar_albalad","Chief Executive Officer","executive","v"]]},
  {id:"bassam_bin_ibrahim", n:"Bassam bin Ibrahim bin Salama", t:2, p:60, s:"tech", roles:[
    ["dar_albalad","Managing Director","executive","v"]]},
  {id:"abdulaziz_bin_ibrahim_b", n:"Abdulaziz bin Ibrahim bin Salama", t:2, p:52, s:"tech", roles:[
    ["dar_albalad","Board Member (Non-Executive)","board","v"]]},
  {id:"majed_bin_saad", n:"Majed bin Saad Al Osaimi", t:2, p:62, s:"industry", roles:[
    ["itmam_consulting","Chairman of the Board","board","v"]]},
  {id:"abdulaziz_bin_abdulrahman_b_b", n:"Abdulaziz bin Abdulrahman Al Faryan", t:2, p:62, s:"industry", roles:[
    ["itmam_consulting","Vice Chairman of the Board","board","v"]]},
  {id:"adham_bin_saleh", n:"Adham bin Saleh Qari", t:2, p:60, s:"industry", roles:[
    ["itmam_consulting","Managing Director and Chief Executive Officer","executive","v"]]},
  {id:"ataa_abdulqader_bakkar", n:"Ataa Abdulqader Bakkar", t:2, p:60, s:"materials", roles:[
    ["lst_3002","CEO","executive","v"]]},
  {id:"fahd_al_rajhi", n:"Fahd Al Rajhi", t:2, p:62, s:"materials", roles:[
    ["lst_3002","Chairman","board","ns"]]},
  {id:"majed_musallam", n:"Majed Musallam", t:2, p:62, s:"materials", roles:[
    ["lst_3002","Vice Chairman","board","ns"]]},
  {id:"badr_bin_omar", n:"Badr bin Omar Alabdullatif", t:2, p:62, s:"materials", roles:[
    ["lst_3003","Chairman","board","ns"]]},
  {id:"saleh_bin_ibrahim_b", n:"Saleh bin Ibrahim Al-Shabnan", t:2, p:62, s:"materials", roles:[
    ["lst_3003","Vice Chairman","board","ns"]]},
  {id:"majid_al_osailan", n:"Majid Al-Osailan", t:2, p:60, s:"materials", roles:[
    ["lst_3003","CEO","executive","ns"]]},
  {id:"abdullah_abdulaziz_suleiman", n:"Abdullah Abdulaziz Suleiman Alabdulatif", t:2, p:62, s:"materials", roles:[
    ["lst_3005","Chairman","board","ns"]]},
  {id:"saud_mahamed_ali", n:"Saud Mahamed Ali Al Sabhan", t:2, p:62, s:"materials", roles:[
    ["lst_3005","Vice Chairman","board","ns"]]},
  {id:"mohamed_fadl_kamel", n:"Mohamed Fadl Kamel Al-Hawi", t:2, p:60, s:"materials", roles:[
    ["lst_3005","Acting CEO","executive","ns"]]},
  {id:"ahmed_hammoud_altheyab", n:"Ahmed Hammoud Altheyab", t:2, p:62, s:"materials", roles:[
    ["lst_3007","Chairman","board","ns"]]},
  {id:"taha_mohammed_abdul", n:"Taha Mohammed Abdul Wahid Azhari", t:2, p:62, s:"materials", roles:[
    ["lst_3007","Vice Chairman","board","ns"]]},
  {id:"george_abdulkarim_moussa", n:"George Abdulkarim Moussa", t:2, p:60, s:"materials", roles:[
    ["lst_3007","CEO","executive","ns"]]},
  {id:"meshal_mohammed_nasser", n:"Meshal Mohammed Nasser Al Kathiri", t:2, p:60, s:"materials", roles:[
    ["lst_3008","CEO","executive","v"]]},
  {id:"khaled_bin_abdul", n:"Khaled Bin Abdul Mohsen Al-Khayyal", t:2, p:62, s:"materials", roles:[
    ["lst_3008","Chairman","board","v"]]},
  {id:"naif_bin_sultan", n:"Naif bin Sultan bin Mohammed bin Saud Al Kabeer", t:2, p:62, s:"materials", roles:[
    ["lst_3020","Chairman","board","v"]]},
  {id:"jihad_bin_abdulaziz", n:"Jihad bin Abdulaziz Al-Rasheed", t:2, p:60, s:"materials", roles:[
    ["lst_3020","CEO","executive","v"]]},
  {id:"omar_bin_abdullah", n:"Omar bin Abdullah Al-Omar", t:2, p:60, s:"materials", roles:[
    ["lst_3040","CEO","executive","v"]]},
  {id:"mansour_abdulaziz_al", n:"Mansour Abdulaziz Al Saghayer", t:2, p:62, s:"materials", roles:[
    ["lst_3050","Vice Chairman","board","ns"]]},
  {id:"abdulsalam_al_duraibi", n:"Abdulsalam Al-Duraibi", t:2, p:60, s:"materials", roles:[
    ["lst_3050","CEO","executive","v"]]},
  {id:"mohammed_bin_abdullah_b_b_b_b", n:"Mohammed bin Abdullah Al Khereiji", t:2, p:62, s:"materials", roles:[
    ["lst_3060","Chairman","board","ns"]]},
  {id:"riyad_abaalkhail", n:"Riyad Abaalkhail", t:2, p:62, s:"materials", roles:[
    ["lst_3060","Vice Chairman","board","ns"]]},
  {id:"ali_abdullah_alayed", n:"Ali Abdullah Alayed", t:2, p:60, s:"materials", roles:[
    ["lst_3060","CEO","executive","v"]]},
  {id:"mohammed_al_farraj", n:"Mohammed Al Farraj", t:2, p:62, s:"materials", roles:[
    ["lst_3080","Chairman","board","ns"]]},
  {id:"ibrahim_salem_al", n:"Ibrahim Salem Al Ruwais", t:2, p:62, s:"materials", roles:[
    ["lst_3080","Vice Chairman","board","ns"]]},
  {id:"yazid_al_shathri", n:"Yazid Al-Shathri", t:2, p:62, s:"materials", roles:[
    ["lst_3090","Chairman","board","ns"]]},
  {id:"tareq_alangari", n:"Tareq Alangari", t:2, p:62, s:"materials", roles:[
    ["lst_3090","Vice Chairman","board","ns"]]},
  {id:"abdulqader_shoikan", n:"Abdulqader Shoikan", t:2, p:60, s:"materials", roles:[
    ["lst_3090","CEO","executive","ns"]]},
  {id:"prince_abdulaziz_bin_b_b", n:"Prince Abdulaziz bin Mohammed bin Ayaf", t:2, p:62, s:"education", roles:[
    ["prince_sultan_uni","Chairman of the Board of Trustees","board","v"]]},
  {id:"ahmed_s_yamani", n:"Ahmed S. Yamani", t:2, p:58, s:"education", roles:[
    ["prince_sultan_uni","President","executive","v"]]},
  {id:"saad_saleh_al", n:"Saad Saleh Al Rwaita", t:2, p:58, s:"education", roles:[
    ["prince_sultan_uni","Vice President for Administrative and Financial Affairs","executive","v"]]},
  {id:"princess_maha_bint_b", n:"Princess Maha bint Mohammed Al Faisal", t:2, p:58, s:"education", roles:[
    ["kfcris","Secretary-General","executive","v"]]},
  {id:"ahmed_bin_abdulaziz", n:"Ahmed bin Abdulaziz Al-Faris", t:2, p:58, s:"gov", roles:[
    ["sago","Governor","executive","ns"]]},
  {id:"munir_bin_fahd", n:"Munir bin Fahd Al-Sahli", t:2, p:60, s:"finance", roles:[
    ["adf","Chief Executive Officer","executive","v"]]},
  {id:"muadh_bin_fahd", n:"Muadh bin Fahd Al-Bulaihi", t:2, p:52, s:"finance", roles:[
    ["adf","Board Member","board","v"]]},
  {id:"osamah_mohammed_shaker", n:"Osamah Mohammed Shaker", t:2, p:60, s:"finance", roles:[
    ["gib_capital","Chief Executive Officer","executive","ns"]]},
  {id:"taha_nazer", n:"Taha Nazer", t:2, p:60, s:"consumer_disc", roles:[
    ["cruise_saudi","Acting Chief Executive Officer","executive","ns"]]},
  {id:"fahad_al_nuhait", n:"Fahad Al-Nuhait", t:2, p:62, s:"consumer_stap", roles:[
    ["hpdc","Chief Executive Officer","executive","ns"],
    ["saudi_coffee","Chairman","board","v"]]},
  {id:"khalid_n_abu", n:"Khalid N. Abu Theeb", t:2, p:60, s:"consumer_stap", roles:[
    ["saudi_coffee","Chief Executive Officer","executive","ns"]]},
  {id:"abdullah_bin_abdullatif", n:"Abdullah bin Abdullatif Al-Fozan", t:2, p:62, s:"conglomerate", roles:[
    ["lst_4322","Chairman of the Board","board","v"],
    ["al_fozan","Chairman","board","ns"]]},
  {id:"abdullah_omar_k", n:"Abdullah Omar K. Alesayi", t:2, p:62, s:"conglomerate", roles:[
    ["alesayi","Chairman","board","ns"]]},
  {id:"abdulaziz_al_rashed", n:"Abdulaziz Al Rashed", t:2, p:62, s:"conglomerate", roles:[
    ["lst_1324","Non-Executive Board Member","board","ns"],
    ["al_rashed_rar","Chairman","board","ns"]]},
  {id:"rasheed_al_rushaid", n:"Rasheed Al-Rushaid", t:2, p:62, s:"energy", roles:[
    ["al_rushaid","Chairman & CEO","board","ns"]]},
  {id:"naser_alsubeaei", n:"Naser Alsubeaei", t:2, p:62, s:"finance", roles:[
    ["masic","Chairman","board","ns"]]},
  {id:"abdulaziz_mohammed_al_b_b", n:"Abdulaziz Mohammed Al-Subai'i", t:2, p:52, s:"finance", roles:[
    ["masic","Board Member","board","v"]]},
  {id:"ali_bin_ibrahim", n:"Ali Bin Ibrahim Almajdouie", t:2, p:62, s:"industry", roles:[
    ["almajdouie","Chairman","board","ns"]]},
  {id:"saad_saleh_alaboodi", n:"Saad Saleh Alaboodi", t:2, p:60, s:"tech", roles:[
    ["site","Chief Executive Officer","executive","ns"]]},
  {id:"eisa_bin_yeslam", n:"Eisa bin Yeslam Ba-Eisa", t:2, p:62, s:"materials", roles:[
    ["lst_3091","Chairman of the Board","board","ns"]]},
  {id:"soeil_bin_jarallah", n:"Soeil bin Jarallah Al Ayed", t:2, p:60, s:"materials", roles:[
    ["lst_3092","Board Member & CEO","executive","ns"]]},
  {id:"vipul_shiv_sahai", n:"Vipul Shiv Sahai Mathur", t:2, p:62, s:"materials", roles:[
    ["lst_1321","Chairman of the Board","board","ns"]]},
  {id:"yazeed_abdulrahman_nasser", n:"Yazeed Abdulrahman Nasser Altoaimi", t:2, p:62, s:"materials", roles:[
    ["lst_1321","Vice Chairman of the Board","board","ns"]]},
  {id:"mohammed_saleh_ali", n:"Mohammed Saleh Ali Darweesh", t:2, p:60, s:"materials", roles:[
    ["lst_1321","Acting CEO","executive","ns"]]},
  {id:"mohammed_bin_manea", n:"Mohammed Bin Manea Aballala", t:2, p:62, s:"materials", roles:[
    ["lst_1322","Chairman of the Board","board","ns"]]},
  {id:"ibrahim_ali_bin", n:"Ibrahim Ali Bin Musallam", t:2, p:62, s:"materials", roles:[
    ["lst_1322","Vice Chairman of the Board","board","ns"]]},
  {id:"ibrahim_hayel_saeed", n:"Ibrahim Hayel Saeed Anam", t:2, p:52, s:"materials", roles:[
    ["lst_1323","Board Member","board","v"]]},
  {id:"mohnish_rikhy", n:"Mohnish Rikhy", t:2, p:60, s:"materials", roles:[
    ["lst_1323","Chief Executive Officer","executive","ns"]]},
  {id:"sabih_taher_masri", n:"Sabih Taher Masri", t:2, p:62, s:"industry", roles:[
    ["lst_1212","Chairman of the Board","board","v"]]},
  {id:"khaled_masri", n:"Khaled Masri", t:2, p:62, s:"industry", roles:[
    ["lst_1212","Vice Chairman of the Board","board","v"]]},
  {id:"fozan_bin_mohammad", n:"Fozan bin Mohammad Al-Fozan", t:2, p:62, s:"industry", roles:[
    ["lst_1302","Chairman of the Board","board","ns"]]},
  {id:"zeyad_al_barrak", n:"Zeyad Al Barrak", t:2, p:60, s:"industry", roles:[
    ["lst_1302","Acting Chief Executive Officer","executive","ns"]]},
  {id:"mahmoud_al_toukhi", n:"Mahmoud Al-Toukhi", t:2, p:62, s:"industry", roles:[
    ["lst_1303","Vice Chairman of the Board","board","v"]]},
  {id:"tariq_bin_mohammad", n:"Tariq bin Mohammad Al-Tahini", t:2, p:60, s:"industry", roles:[
    ["lst_1303","Chief Executive Officer","executive","ns"]]},
  {id:"abdulelah_abu_nayyan", n:"Abdulelah Abu Nayyan", t:2, p:62, s:"industry", roles:[
    ["lst_1214","Chairman of the Board","board","ns"]]},
  {id:"yousuf_saleh_aba", n:"Yousuf Saleh Aba Al-Khail", t:2, p:62, s:"industry", roles:[
    ["lst_2040","Chairman of the Board","board","v"]]},
  {id:"abdulaziz_abdulkarim_al", n:"Abdulaziz Abdulkarim Al-Khereiji", t:2, p:62, s:"industry", roles:[
    ["lst_2040","Vice Chairman of the Board","board","v"]]},
  {id:"azzam_al_mudaihim", n:"Azzam Al-Mudaihim", t:2, p:60, s:"industry", roles:[
    ["lst_2040","Chief Executive Officer","executive","ns"]]},
  {id:"abdullah_alghabin", n:"Abdullah Alghabin", t:2, p:62, s:"industry", roles:[
    ["lst_2110","Chairman of the Board","board","ns"]]},
  {id:"khalid_khashoggi", n:"Khalid Khashoggi", t:2, p:60, s:"industry", roles:[
    ["lst_2110","Chief Executive Officer","executive","ns"]]},
  {id:"ahmad_bin_khaled", n:"Ahmad bin Khaled Al Saud", t:2, p:62, s:"industry", roles:[
    ["lst_2160","Chairman of the Board","board","ns"]]},
  {id:"abdulaziz_bin_mohammed_b", n:"Abdulaziz bin Mohammed Al Saud", t:2, p:62, s:"industry", roles:[
    ["lst_2160","Vice Chairman of the Board","board","ns"]]},
  {id:"feras_ghassab_al", n:"Feras Ghassab Al Harbi", t:2, p:60, s:"industry", roles:[
    ["lst_2160","Chief Executive Officer","executive","ns"]]},
  {id:"ibrahim_hamad_abdullah", n:"Ibrahim Hamad Abdullah Al Babtain", t:2, p:62, s:"industry", roles:[
    ["lst_2320","Chairman of the Board","board","ns"]]},
  {id:"abdulaziz_ibrahim_al", n:"Abdulaziz Ibrahim Al Babtain", t:2, p:62, s:"industry", roles:[
    ["lst_2320","Vice Chairman of the Board","board","ns"]]},
  {id:"khalid_johar", n:"Khalid Johar", t:2, p:62, s:"realestate", roles:[
    ["sarcc","Chairman","board","ns"]]},
  {id:"mohammed_bin_fahd_b", n:"Mohammed bin Fahd Al-Khuraisi", t:2, p:58, s:"gov", roles:[
    ["gaca_sa","Executive Vice President for Strategy and Business Intelligence","executive","v"]]},
  {id:"awad_bin_atallah", n:"Awad bin Atallah Al-Salmi", t:2, p:58, s:"gov", roles:[
    ["gaca_sa","Executive Vice President for Economic Policies and Logistics","executive","v"]]},
  {id:"yousef_alhosan", n:"Yousef Alhosan", t:2, p:58, s:"gov", roles:[
    ["mawani","Vice President for Policies and Legislation","executive","ns"]]},
  {id:"muhammad_bassrawi", n:"Muhammad Bassrawi", t:2, p:58, s:"gov", roles:[
    ["sta","Chief Domestic Officer","executive","ns"]]},
  {id:"abdullah_al_hagbani", n:"Abdullah Al Hagbani", t:2, p:58, s:"gov", roles:[
    ["sta","Chief Partnerships and Executive Affairs Officer","executive","ns"]]},
  {id:"omar_najjar", n:"Omar Najjar", t:2, p:60, s:"education", roles:[
    ["misk_foundation","Deputy Chief Executive Officer","executive","ns"]]},
  {id:"kamal_bin_ahmed", n:"Kamal bin Ahmed Mohammed Ahmed", t:2, p:60, s:"realestate", roles:[
    ["lst_4322","Chief Executive Officer (effective April 13 2026)","executive","ns"]]},
  {id:"turki_bin_saud", n:"Turki bin Saud Al Saud", t:2, p:62, s:"tech", roles:[
    ["taqnia","Chairman of the Board","board","ns"]]},
  {id:"abdullah_al_habib", n:"Abdullah Al-Habib", t:2, p:60, s:"realestate", roles:[
    ["al_habib_real","Chief Executive Officer","executive","ns"]]},
  {id:"alwaleed_bin_talal", n:"Alwaleed bin Talal", t:2, p:62, s:"comm", roles:[
    ["rotana_media","Chairman","board","v"]]},
  {id:"philip_barnes", n:"Philip Barnes", t:2, p:60, s:"comm", roles:[
    ["rotana_media","Chief Executive Officer (effective March 1 2024)","executive","v"]]},
  {id:"khalid_ali_bugshan", n:"Khalid Ali Bugshan", t:2, p:62, s:"conglomerate", roles:[
    ["saudi_bugshan","Chairman","board","v"]]},
  {id:"ahmed_bin_salem", n:"Ahmed bin Salem Al-Amri", t:2, p:58, s:"education", roles:[
    ["imam_islamic_univ","President/Rector","executive","v"]]},
  {id:"saleh_bin_mohammed_b_b", n:"Saleh bin Mohammed Al-Habib", t:2, p:60, s:"realestate", roles:[
    ["al_habib_real","Managing Director","executive","ns"]]},
  {id:"abdullah_a_al", n:"Abdullah A. Al-Asmari", t:2, p:58, s:"education", roles:[
    ["imam_islamic_univ","Vice President for Educational Affairs","executive","v"]]},
  {id:"naif_m_al", n:"Naif M. Al-Otaibi", t:2, p:58, s:"education", roles:[
    ["imam_islamic_univ","Vice President for Graduate Studies and Scientific Research","executive","v"]]},
  {id:"mohammed_al_fraih", n:"Mohammed Al-Fraih", t:2, p:60, s:"finance", roles:[
    ["stc_bank","Chief Executive Officer","executive","ns"]]},
  {id:"ibrahim_abdulrahman_ibrahim", n:"Ibrahim Abdulrahman Ibrahim AlSohaibani", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4193","Independent Board Member","board","v"]]},
  {id:"abdulaziz_mohammed_hamad", n:"Abdulaziz Mohammed Hamad AlRugaib", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4193","Board Member","board","ns"]]},
  {id:"omar_ali_abdulrahman", n:"Omar Ali Abdulrahman AlOlayan", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4193","Board Member (Co-Founder)","board","ns"]]},
  {id:"awaadh_al_otaibi", n:"Awaadh Al-Otaibi", t:2, p:60, s:"utilities", roles:[
    ["lst_2084","Chief Executive Officer","executive","ns"]]},
  {id:"thamer_al_sharhan", n:"Thamer Al Sharhan", t:2, p:52, s:"utilities", roles:[
    ["lst_2084","Board Member","board","ns"]]},
  {id:"sultan_joudieh", n:"Sultan Joudieh", t:2, p:52, s:"utilities", roles:[
    ["lst_2084","Board Member","board","ns"]]},
  {id:"ali_ayoub", n:"Ali Ayoub", t:2, p:52, s:"utilities", roles:[
    ["lst_2084","Board Member","board","ns"]]},
  {id:"nabila_al_tunisi", n:"Nabila Al Tunisi", t:2, p:62, s:"materials", roles:[
    ["luberef","Chairperson of the Project Execution Committee","board","v"]]},
  {id:"ahmed_al_qahtani", n:"Ahmed Al Qahtani", t:2, p:52, s:"materials", roles:[
    ["luberef","Member of the Project Execution Committee","board","v"]]},
  {id:"ayman_abdulaziz_aboabah", n:"Ayman Abdulaziz AboAbah", t:2, p:60, s:"industry", roles:[
    ["riyadh_airports","Chief Executive Officer (effective February 2024)","executive","v"]]},
  {id:"ahmad_al_zaini", n:"Ahmad Al-Zaini", t:2, p:60, s:"tech", roles:[
    ["foodics","Co-Founder and Chief Executive Officer","executive","ns"]]},
  {id:"mishari_aljomaih", n:"Mishari Aljomaih", t:2, p:58, s:"consumer_disc", roles:[
    ["aljomaih_automotive","Chief Operating Officer","executive","v"]]},
  {id:"abdulwahhab_abed", n:"Abdulwahhab Abed", t:2, p:60, s:"finance", roles:[
    ["sedco_capital","Chief Executive Officer","executive","ns"]]},
  {id:"khalid_s_al_b", n:"Khalid S. Al-Ghamdi", t:2, p:60, s:"finance", roles:[
    ["anb_capital","Chief Executive Officer","executive","ns"]]},
  {id:"jehad_alkadi", n:"Jehad Alkadi", t:2, p:62, s:"finance", roles:[
    ["lst_4150","Chief Executive Officer (since Dec 2021)","executive","v"],
    ["riyad_capital","Board Member and Chairman of the Risk Committee","board","v"]]},
  {id:"mohammed_bin_nasser", n:"Mohammed bin Nasser Al-Jasser", t:2, p:60, s:"industry", roles:[
    ["tasama","Chief Executive Officer","executive","ns"]]},
  {id:"adel_bin_mohammed", n:"Adel bin Mohammed Abu Zenada", t:2, p:58, s:"education", roles:[
    ["king_faisal_univ","University President (Rector)","executive","v"]]},
  {id:"falleh_bin_rajaallah", n:"Falleh bin Rajaallah Al-Solamy", t:2, p:58, s:"education", roles:[
    ["king_khalid_univ","Rector","executive","v"]]},
  {id:"saad_bin_matlig", n:"Saad Bin Matlig", t:2, p:60, s:"energy", roles:[
    ["yasref","President and CEO","executive","v"]]},
  {id:"amr_banaja", n:"Amr Banaja", t:2, p:60, s:"realestate", roles:[
    ["gulf_coast_dev","Chief Executive Officer","executive","ns"]]},
  {id:"silvio_napoli", n:"Silvio Napoli", t:2, p:60, s:"consumer_disc", roles:[
    ["lucid","Chief Executive Officer","executive","v"]]},
  {id:"marc_winterhoff", n:"Marc Winterhoff", t:2, p:58, s:"consumer_disc", roles:[
    ["lucid","Chief Operating Officer","executive","v"]]},
  {id:"lisa_m_lambert", n:"Lisa M. Lambert", t:2, p:52, s:"consumer_disc", roles:[
    ["lucid","Board Member","board","v"]]},
  {id:"douglas_grimm", n:"Douglas Grimm", t:2, p:52, s:"consumer_disc", roles:[
    ["lucid","Board Member","board","v"]]},
  {id:"nichelle_maynard_elliott", n:"Nichelle Maynard-Elliott", t:2, p:52, s:"consumer_disc", roles:[
    ["lucid","Board Member","board","v"]]},
  {id:"chabi_nouri", n:"Chabi Nouri", t:2, p:52, s:"consumer_disc", roles:[
    ["lucid","Board Member","board","v"]]},
  {id:"ori_winitzer", n:"Ori Winitzer", t:2, p:52, s:"consumer_disc", roles:[
    ["lucid","Board Member","board","v"]]},
  {id:"janet_s_wong", n:"Janet S. Wong", t:2, p:52, s:"consumer_disc", roles:[
    ["lucid","Board Member","board","v"]]},
  {id:"alexander_de_bock", n:"Alexander De Bock", t:2, p:58, s:"consumer_disc", roles:[
    ["lucid","Chief Financial Officer","executive","v"]]},
  {id:"raja_ramana_macha", n:"Raja Ramana Macha", t:2, p:58, s:"consumer_disc", roles:[
    ["lucid","Chief Technology Officer","executive","v"]]},
  {id:"billy_hayes", n:"Billy Hayes", t:2, p:58, s:"consumer_disc", roles:[
    ["lucid","Chief Customer Officer","executive","v"]]},
  {id:"hugo_martinho", n:"Hugo Martinho", t:2, p:58, s:"consumer_disc", roles:[
    ["lucid","Chief Transformation Officer","executive","v"]]},
  {id:"kay_stepper", n:"Kay Stepper", t:2, p:58, s:"consumer_disc", roles:[
    ["lucid","President, Lucid Technologies and Chief Digital Officer","executive","v"]]},
  {id:"shawn_mirabal", n:"Shawn Mirabal", t:2, p:58, s:"consumer_disc", roles:[
    ["lucid","President of North America Commercial","executive","v"]]},
  {id:"mike_molino", n:"Mike Molino", t:2, p:58, s:"consumer_disc", roles:[
    ["lucid","Vice President of Finance","executive","v"]]},
  {id:"angela_zepeda", n:"Angela Zepeda", t:2, p:58, s:"consumer_disc", roles:[
    ["lucid","Vice President, Global Marketing","executive","v"]]},
  {id:"bader_alaujan", n:"Bader Alaujan", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_4001","Vice Chairman of the Board","board","v"]]},
  {id:"hamad_mohammed_al", n:"Hamad Mohammed Al-Drees", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_4200","Chairman of the Board","board","ns"]]},
  {id:"abdulmohsen_mohammed_al", n:"Abdulmohsen Mohammed Al-Drees", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_4200","Vice Chairman of the Board","board","ns"]]},
  {id:"abdulelah_saad_al", n:"Abdulelah Saad Al-Drees", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_4200","Managing Director and Chief Executive Officer","executive","ns"]]},
  {id:"khalid_al_drees", n:"Khalid Al-Drees", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_4200","Secretary of the Board","board","ns"]]},
  {id:"abdulrahman_bin_issa", n:"Abdulrahman bin Issa Al-Lail", t:2, p:58, s:"education", roles:[
    ["king_faisal_univ","Vice Rector for Postgraduate Studies and Scientific Research","executive","ns"]]},
  {id:"saad_du_ajim", n:"Saad Du'ajim", t:2, p:58, s:"education", roles:[
    ["king_khalid_univ","Vice Rector for Academic Affairs","executive","ns"]]},
  {id:"jayne_mcgivern", n:"Jayne McGivern", t:2, p:60, s:"realestate", roles:[
    ["sports_boulevard","Chief Executive Officer","executive","v"]]},
  {id:"richard_evans", n:"Richard Evans", t:2, p:58, s:"realestate", roles:[
    ["sports_boulevard","Chief Operating Officer","executive","ns"]]},
  {id:"omar_alsheikh", n:"Omar Alsheikh", t:2, p:58, s:"realestate", roles:[
    ["sports_boulevard","Chief Governance, Risk & Compliance and Legal Officer","executive","ns"]]},
  {id:"anthony_aikenhead", n:"Anthony Aikenhead", t:2, p:58, s:"realestate", roles:[
    ["sports_boulevard","Chief Development Officer","executive","ns"]]},
  {id:"tarik_al_saad", n:"Tarik Al-Saad", t:2, p:58, s:"realestate", roles:[
    ["sports_boulevard","Chief Internal Audit Officer","executive","ns"]]},
  {id:"joseph_bradley", n:"Joseph Bradley", t:2, p:60, s:"tech", roles:[
    ["tonomus","Chief Executive Officer","executive","v"]]},
  {id:"naif_al_rabeah", n:"Naif Al Rabeah", t:2, p:60, s:"tech", roles:[
    ["tonomus","Acting Chief Executive Officer (reported","executive","ns"]]},
  {id:"yousef_khalili", n:"Yousef Khalili", t:2, p:60, s:"tech", roles:[
    ["tonomus","CEO & President, Professional Services Unit","executive","ns"]]},
  {id:"khalid_abdulrahman_alqwaiz", n:"Khalid Abdulrahman Alqwaiz", t:2, p:62, s:"health", roles:[
    ["lst_2070","Chairman of the Board of Directors and Chairman of the Executive Committee","board","v"]]},
  {id:"ahmad_hamdan_aljedai", n:"Ahmad Hamdan Aljedai", t:2, p:62, s:"health", roles:[
    ["lst_2070","Deputy Chairman and Managing Director","board","v"]]},
  {id:"ibrahim_abdulrahman_aljaffal", n:"Ibrahim Abdulrahman Aljaffali", t:2, p:52, s:"health", roles:[
    ["lst_2070","Board Member","board","v"]]},
  {id:"khalid_ibrahim_alrabiah", n:"Khalid Ibrahim Alrabiah", t:2, p:52, s:"health", roles:[
    ["lst_2070","Board Member","board","v"]]},
  {id:"khaldoon_abdullah_alfakhri", n:"Khaldoon Abdullah Alfakhri", t:2, p:52, s:"health", roles:[
    ["lst_2070","Board Member","board","v"]]},
  {id:"farhan_waleed_albuainain", n:"Farhan Waleed Albuainain", t:2, p:62, s:"health", roles:[
    ["lst_2070","Board Member, Chairman of the Audit Committee","board","v"]]},
  {id:"fahad_abdulaziz_alrabiah", n:"Fahad Abdulaziz Alrabiah", t:2, p:52, s:"health", roles:[
    ["lst_2070","Board Member","board","v"]]},
  {id:"faisal_marzooq_alfahhadi", n:"Faisal Marzooq Alfahhadi", t:2, p:52, s:"health", roles:[
    ["lst_2070","Board Member","board","v"]]},
  {id:"mai_abdullah_alajjaji", n:"Mai Abdullah Alajjaji", t:2, p:62, s:"health", roles:[
    ["lst_2070","Board Member, Chair of the Nomination and Remuneration Committee","board","v"]]},
  {id:"mohammed_alassmari", n:"Mohammed Alassmari", t:2, p:58, s:"health", roles:[
    ["lst_2070","Chief Corporate Officer","executive","v"]]},
  {id:"abdullah_alrashidi", n:"Abdullah Alrashidi", t:2, p:58, s:"health", roles:[
    ["lst_2070","Chief Operating Officer","executive","v"]]},
  {id:"abdulaziz_aloud", n:"Abdulaziz Aloud", t:2, p:58, s:"health", roles:[
    ["lst_2070","Chief Financial Officer","executive","v"]]},
  {id:"amjad_muhammad_ali", n:"Amjad Muhammad Ali", t:2, p:58, s:"health", roles:[
    ["lst_2070","Chief Internal Audit Officer","executive","v"]]},
  {id:"faisal_alfadley", n:"Faisal Alfadley", t:2, p:58, s:"health", roles:[
    ["lst_2070","Executive Director, Investment and Subsidiaries","executive","v"]]},
  {id:"hajed_bin_hajed", n:"Hajed bin Hajed", t:2, p:58, s:"health", roles:[
    ["lst_2070","Executive Director, Business Development and Scientific Affairs","executive","v"]]},
  {id:"fahad_alharbi", n:"Fahad Alharbi", t:2, p:58, s:"health", roles:[
    ["lst_2070","Executive Director, Commercial","executive","v"]]},
  {id:"leena_alnowairan", n:"Leena Alnowairan", t:2, p:58, s:"health", roles:[
    ["lst_2070","Executive Director, Governance, Risk and Compliance","executive","v"]]},
  {id:"yves_el_hage", n:"Yves El Hage", t:2, p:58, s:"health", roles:[
    ["lst_2070","Executive Director, Excellence and Performance","executive","v"]]},
  {id:"tami_al_tami", n:"Tami Al Tami", t:2, p:58, s:"health", roles:[
    ["lst_2070","Executive Manager","executive","v"]]},
  {id:"ahmad_o_khowaiter", n:"Ahmad O. Khowaiter", t:2, p:62, s:"tech", roles:[
    ["aramco_digital","Chairman of the Board","board","v"]]},
  {id:"margarete_schramboeck", n:"Margarete Schramboeck", t:2, p:52, s:"tech", roles:[
    ["aramco_digital","Board Director","board","v"]]},
  {id:"yousef_alulyan", n:"Yousef AlUlyan", t:2, p:52, s:"tech", roles:[
    ["aramco_digital","Board Director","board","v"]]},
  {id:"sami_ajmi", n:"Sami Ajmi", t:2, p:52, s:"tech", roles:[
    ["aramco_digital","Board Director","board","v"]]},
  {id:"ashraf_al_tahini", n:"Ashraf Al-Tahini", t:2, p:60, s:"tech", roles:[
    ["aramco_digital","Board Director","board","v"],
    ["aramco_digital","Chief Executive Officer","executive","v"]]},
  {id:"eid_alharbi", n:"Eid AlHarbi", t:2, p:58, s:"tech", roles:[
    ["aramco_digital","Division President","executive","v"]]},
  {id:"mohammed_makhdoum", n:"Mohammed Makhdoum", t:2, p:58, s:"tech", roles:[
    ["aramco_digital","Division President","executive","v"]]},
  {id:"yasser_alarfaj", n:"Yasser AlArfaj", t:2, p:58, s:"tech", roles:[
    ["aramco_digital","Division President","executive","v"]]},
  {id:"salem_alelwi", n:"Salem AlElwi", t:2, p:58, s:"tech", roles:[
    ["aramco_digital","Division President","executive","v"]]},
  {id:"khalid_alsuhaibani", n:"Khalid AlSuhaibani", t:2, p:58, s:"tech", roles:[
    ["aramco_digital","Chief Financial Officer","executive","v"]]},
  {id:"sherif_zaidan", n:"Sherif Zaidan", t:2, p:58, s:"tech", roles:[
    ["aramco_digital","Chief Technology and Products Officer","executive","v"]]},
  {id:"anwar_a_al", n:"Anwar A. Al-Hejazi", t:2, p:60, s:"energy", roles:[
    ["s_oil","Representative Director & CEO","executive","v"]]},
  {id:"o_kyu_kwon", n:"O-Kyu Kwon", t:2, p:62, s:"energy", roles:[
    ["s_oil","Chairman of the Board (Independent Director)","board","v"]]},
  {id:"jae_hoon_lee", n:"Jae Hoon Lee", t:2, p:52, s:"energy", roles:[
    ["s_oil","Director","board","v"]]},
  {id:"jeon_hwan_lee", n:"Jeon Hwan Lee", t:2, p:52, s:"energy", roles:[
    ["s_oil","Director","board","v"]]},
  {id:"seung_beom_koh", n:"Seung Beom Koh", t:2, p:52, s:"energy", roles:[
    ["s_oil","Director","board","v"]]},
  {id:"eun_hyung_lee", n:"Eun Hyung Lee", t:2, p:52, s:"energy", roles:[
    ["s_oil","Director","board","v"]]},
  {id:"s_m_al", n:"S. M. Al-Hereagi", t:2, p:52, s:"energy", roles:[
    ["s_oil","Non-standing Director","board","v"]]},
  {id:"anas_m_al", n:"Anas M. Al-Bassam", t:2, p:52, s:"materials", roles:[
    ["mwspc","Board Member, Board of Managers","board","v"]]},
  {id:"abdulaziz_al_asaker", n:"Abdulaziz Al-Asaker", t:2, p:58, s:"industry", roles:[
    ["riyadh_airports","Chief Commercial Officer","executive","ns"]]},
  {id:"khalid_al_moammar", n:"Khalid Al Moammar", t:2, p:62, s:"tech", roles:[
    ["lst_7202","Chairman of the Board","board","ns"]]},
  {id:"abdulilah_mohammed_al", n:"Abdulilah Mohammed Al-Wabel", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_6050","Vice Chairman of the Board (effective Sep 29 2026)","board","ns"]]},
  {id:"riyan_al_mansour", n:"Riyan Al-Mansour", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_6050","Chief Executive Officer","executive","ns"]]},
  {id:"khaled_gama", n:"Khaled Gama", t:2, p:62, s:"finance", roles:[
    ["lst_8311","Chairman of the Board","board","ns"]]},
  {id:"david_weinreb", n:"David Weinreb", t:2, p:62, s:"realestate", roles:[
    ["dar_global","Chairman","board","ns"]]},
  {id:"richard_stockdale", n:"Richard Stockdale", t:2, p:52, s:"realestate", roles:[
    ["dar_global","Non-Executive Director","board","ns"]]},
  {id:"abdulaziz_sager", n:"Abdulaziz Sager", t:2, p:62, s:"education", roles:[
    ["gulf_research_ctr","Founder and Chairman","board","v"]]},
  {id:"mustafa_alani", n:"Mustafa Alani", t:2, p:58, s:"education", roles:[
    ["gulf_research_ctr","Senior Advisor and Director of Security and Defense Research Program","executive","v"]]},
  {id:"osama_alraee", n:"Osama AlRaee", t:2, p:60, s:"tech", roles:[
    ["lendo","Founder and Chief Executive Officer","executive","ns"]]},
  {id:"mohamed_jawabri", n:"Mohamed Jawabri", t:2, p:58, s:"tech", roles:[
    ["lendo","Co-Founder and Chief Operating Officer","executive","ns"]]},
  {id:"stefan_leser", n:"Stefan Leser", t:2, p:60, s:"consumer_disc", roles:[
    ["adeera","CEO","executive","v"]]},
  {id:"hamad_bin_nasser", n:"Hamad bin Nasser Al-Turaiki", t:2, p:58, s:"education", roles:[
    ["psau","Vice Rector","executive","v"]]},
  {id:"raed_al_yousef", n:"Raed Al-Yousef", t:2, p:58, s:"education", roles:[
    ["psau","Vice Rector for Graduate Studies and Scientific Research","executive","v"]]},
  {id:"boshra_al_hammad", n:"Boshra Al-Hammad", t:2, p:58, s:"education", roles:[
    ["psau","Vice Rector for Female Student Affairs","executive","v"]]},
  {id:"mark_taylor", n:"Mark Taylor", t:2, p:60, s:"realestate", roles:[
    ["sarcc","CEO","executive","v"]]},
  {id:"khalid_bin_hassan", n:"Khalid bin Hassan Al-Qahtani", t:2, p:62, s:"realestate", roles:[
    ["rikaz","Chairman & CEO","board","ns"]]},
  {id:"mohammad_ali_al", n:"Mohammad Ali Al-Sahib", t:2, p:58, s:"industry", roles:[
    ["zamil_air_cond","Executive Vice President","executive","ns"]]},
  {id:"khalid_ali_alturki", n:"Khalid Ali Alturki", t:2, p:62, s:"conglomerate", roles:[
    ["alturki","Chairman","board","v"]]},
  {id:"rami_khalid_alturki", n:"Rami Khalid Alturki", t:2, p:60, s:"conglomerate", roles:[
    ["alturki","President & CEO","executive","v"]]},
  {id:"bader_alshathry", n:"Bader Alshathry", t:2, p:58, s:"conglomerate", roles:[
    ["alturki","Executive Vice President","executive","v"]]},
  {id:"ibrahim_al_muhaidib", n:"Ibrahim Al Muhaidib", t:2, p:62, s:"realestate", roles:[
    ["hdb","Founder & Chairman","board","ns"]]},
  {id:"shahad_attar", n:"Shahad Attar", t:2, p:52, s:"tech", roles:[
    ["iot_squared","Board Member","board","v"]]},
  {id:"omar_jahidi", n:"Omar Jahidi", t:2, p:52, s:"tech", roles:[
    ["iot_squared","Board Member","board","v"]]},
  {id:"omar_alshabibi", n:"Omar Alshabibi", t:2, p:52, s:"tech", roles:[
    ["iot_squared","Board Member","board","v"]]},
  {id:"khaled_alsubeaee", n:"Khaled Alsubeaee", t:2, p:60, s:"tech", roles:[
    ["iot_squared","CEO of Machinestalk (subsidiary)","executive","v"]]},
  {id:"shabbab_alghamdi", n:"Shabbab Alghamdi", t:2, p:58, s:"tech", roles:[
    ["iot_squared","Chief Commercial Officer","executive","v"]]},
  {id:"saleh_almekbel", n:"Saleh Almekbel", t:2, p:58, s:"tech", roles:[
    ["iot_squared","Chief Strategy Officer","executive","v"]]},
  {id:"mohammad_alsogih", n:"Mohammad Alsogih", t:2, p:58, s:"tech", roles:[
    ["iot_squared","Chief Financial Officer","executive","v"]]},
  {id:"yousef_abed", n:"Yousef Abed", t:2, p:58, s:"tech", roles:[
    ["iot_squared","Chief Product Officer","executive","v"]]},
  {id:"ahmed_algosaibi", n:"Ahmed Algosaibi", t:2, p:58, s:"tech", roles:[
    ["iot_squared","Chief Business Excellence Officer","executive","v"]]},
  {id:"mazen_bin_ahmed", n:"Mazen bin Ahmed Al-Jubeir", t:2, p:52, s:"gov", roles:[
    ["ppa","Board Member (private-sector representative)","board","v"]]},
  {id:"abdul_malik_bin", n:"Abdul Malik bin Abdullah Al-Huqail", t:2, p:52, s:"gov", roles:[
    ["ppa","Board Member (private-sector representative)","board","v"]]},
  {id:"abdullah_bin_hassan_b", n:"Abdullah bin Hassan Al-Abdalqader", t:2, p:52, s:"gov", roles:[
    ["ppa","Board Member (retired civil-service representative)","board","v"]]},
  {id:"musaed_bin_abdulaziz", n:"Musaed bin Abdulaziz bin Shalhoob", t:2, p:52, s:"gov", roles:[
    ["ppa","Board Member (retired military representative)","board","v"]]},
  {id:"abdullah_sulaiman_al", n:"Abdullah Sulaiman Al Amro", t:2, p:62, s:"industry", roles:[
    ["lst_1831","Chairman","board","ns"]]},
  {id:"ahmed_saleh_al_b_b_b", n:"Ahmed Saleh Al Humaidan", t:2, p:62, s:"industry", roles:[
    ["lst_1831","Vice Chairman","board","ns"]]},
  {id:"abdulaziz_edah_alkathiry", n:"Abdulaziz Edah Alkathiry", t:2, p:60, s:"industry", roles:[
    ["lst_1831","Chief Executive Officer","executive","ns"]]},
  {id:"fahad_ali_al", n:"Fahad Ali Al Muhaideb", t:2, p:62, s:"industry", roles:[
    ["lst_1834","Chairman","board","ns"]]},
  {id:"saad_nahar_al", n:"Saad Nahar Al Badah Al Mutairi", t:2, p:62, s:"industry", roles:[
    ["lst_1834","Vice Chairman","board","ns"]]},
  {id:"naif_al_harbi", n:"Naif Al-Harbi", t:2, p:62, s:"gov", roles:[
    ["madinah_chamber","First Deputy Chairman","board","v"]]},
  {id:"fahad_al_sahli", n:"Fahad Al-Sahli", t:2, p:62, s:"gov", roles:[
    ["madinah_chamber","Second Deputy Chairman","board","v"]]},
  {id:"ahmed_al_zughaibi", n:"Ahmed Al-Zughaibi", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Board Member","board","v"]]},
  {id:"ghazi_qutb", n:"Ghazi Qutb", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Board Member","board","v"]]},
  {id:"fouad_al_jarbou", n:"Fouad Al-Jarbou", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Board Member","board","v"]]},
  {id:"saleh_al_khalef", n:"Saleh Al-Khalef", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Board Member","board","v"]]},
  {id:"naif_al_jaberi", n:"Naif Al-Jaberi", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Board Member","board","v"]]},
  {id:"issam_al_hilali", n:"Issam Al-Hilali", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Board Member","board","v"]]},
  {id:"abdullah_al_juhani", n:"Abdullah Al-Juhani", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Board Member","board","v"]]},
  {id:"khalid_al_saadi", n:"Khalid Al-Saadi", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Board Member","board","v"]]},
  {id:"hazem_al_saqeeri", n:"Hazem Al-Saqeeri", t:2, p:52, s:"gov", roles:[
    ["madinah_chamber","Board Member","board","v"]]},
  {id:"nayef_al_hazmi", n:"Nayef Al-Hazmi", t:2, p:58, s:"gov", roles:[
    ["madinah_chamber","Secretary General","executive","ns"]]},
  {id:"hamad_sabah_al", n:"Hamad Sabah Al-Ahmad Al-Sabah", t:2, p:62, s:"consumer_stap", roles:[
    ["sadafco","Chairman","board","v"]]},
  {id:"sabah_mohammed_abdulaziz", n:"Sabah Mohammed Abdulaziz Al-Sabah", t:2, p:52, s:"consumer_stap", roles:[
    ["sadafco","Board Member (Independent)","board","v"]]},
  {id:"ahmed_mohammed_hamed", n:"Ahmed Mohammed Hamed Al-Marzouki", t:2, p:52, s:"consumer_stap", roles:[
    ["sadafco","Board Member","board","v"]]},
  {id:"mussad_abdullah_abdulaziz", n:"Mussad Abdullah Abdulaziz Al-Nassar", t:2, p:52, s:"consumer_stap", roles:[
    ["sadafco","Board Member (Executive)","board","v"]]},
  {id:"hani_abdulaziz_ahmed", n:"Hani Abdulaziz Ahmed Saab", t:2, p:52, s:"consumer_stap", roles:[
    ["sadafco","Board Member","board","v"]]},
  {id:"ihab_ibrahim_mohamed", n:"Ihab Ibrahim Mohamed Osman", t:2, p:52, s:"consumer_stap", roles:[
    ["sadafco","Board Member","board","v"]]},
  {id:"essam_saleh_ahmed", n:"Essam Saleh Ahmed Al-Thukair", t:2, p:62, s:"consumer_stap", roles:[
    ["sadafco","Board Member (chairs Remuneration & Nomination Committee)","board","v"]]},
  {id:"faisal_hamad_al", n:"Faisal Hamad Al-Ayyar", t:2, p:52, s:"consumer_stap", roles:[
    ["sadafco","Board Member","board","v"]]},
  {id:"patrick_stillhart", n:"Patrick Stillhart", t:2, p:60, s:"consumer_stap", roles:[
    ["sadafco","Chief Executive Officer","executive","v"]]},
  {id:"subir_dhawan", n:"Subir Dhawan", t:2, p:58, s:"consumer_stap", roles:[
    ["sadafco","Chief Financial Officer","executive","v"]]},
  {id:"sultan_al_ghamdi", n:"Sultan Al-Ghamdi", t:2, p:58, s:"consumer_stap", roles:[
    ["sadafco","Chief Legal GRC Officer and Board Secretary","executive","v"]]},
  {id:"ahmed_alomair", n:"Ahmed Alomair", t:2, p:58, s:"consumer_disc", roles:[
    ["adeera","Chief Brands Officer","executive","v"]]},
  {id:"michael_shannon", n:"Michael Shannon", t:2, p:58, s:"consumer_disc", roles:[
    ["adeera","Chief Operating Officer","executive","v"]]},
  {id:"david_mcgoldrick", n:"David McGoldrick", t:2, p:60, s:"consumer_disc", roles:[
    ["naghi_motors","Managing Director","executive","v"]]},
  {id:"jeff_rinker", n:"Jeff Rinker", t:2, p:60, s:"energy", roles:[
    ["motiva","President & Chief Executive Officer","executive","v"]]},
  {id:"niccolo_maisto", n:"Niccolo Maisto", t:2, p:60, s:"tech", roles:[
    ["esl_faceit","Chief Executive Officer","executive","ns"]]},
  {id:"abdullah_bin_sulaiman_b", n:"Abdullah bin Sulaiman Abudawood", t:2, p:60, s:"realestate", roles:[
    ["lst_4020","Chief Executive Officer (effective 5 Apr 2026)","executive","ns"]]},
  {id:"ibrahim_m_bin", n:"Ibrahim M. bin Fahad", t:2, p:58, s:"consumer_stap", roles:[
    ["hadco","President","executive","ns"]]},
  {id:"nabil_bin_abdul", n:"Nabil bin Abdul Aziz Al-Fraih", t:2, p:62, s:"materials", roles:[
    ["maaden_gold_base","Chairman","board","ns"]]},
  {id:"tawfiq_al_zamil", n:"Tawfiq Al-Zamil", t:2, p:62, s:"energy", roles:[
    ["zamil_offshore_svcs","Chairman","board","ns"]]},
  {id:"nasser_f_al", n:"Nasser F. Al-Hazzani", t:2, p:58, s:"energy", roles:[
    ["zamil_offshore_svcs","Chief Operating Officer","executive","ns"]]},
  {id:"jack_macgowan", n:"Jack MacGowan", t:2, p:60, s:"consumer_disc", roles:[
    ["al_waha","Chief Executive Officer","executive","ns"]]},
  {id:"abdulrahman_bajunaid", n:"Abdulrahman Bajunaid", t:2, p:60, s:"energy", roles:[
    ["aljomaih_energy_and","Chief Executive Officer","executive","ns"]]},
  {id:"muneer_bin_abdulhamid", n:"Muneer bin Abdulhamid Bakhsh", t:2, p:60, s:"industry", roles:[
    ["gdc_middle_east","Chief Executive Officer","executive","v"]]},
  {id:"omar_al_amoudi", n:"Omar Al-Amoudi", t:2, p:52, s:"materials", roles:[
    ["gulf_coast_gv","Board Member (SABIC-nominated)","board","ns"]]},
  {id:"yousef_bin_ali", n:"Yousef Bin Ali Almajdouie", t:2, p:58, s:"industry", roles:[
    ["almajdouie","Group President","executive","v"]]},
  {id:"mohammed_abdullah_al", n:"Mohammed Abdullah Al Othman", t:2, p:62, s:"conglomerate", roles:[
    ["al_othman","Chairman","executive","ns"]]},
  {id:"abdulaziz_al_qahtani", n:"Abdulaziz Al-Qahtani", t:2, p:62, s:"conglomerate", roles:[
    ["al_qahtani","Chairman","executive","ns"]]},
  {id:"naif_al_saud", n:"Naif Al Saud", t:2, p:62, s:"conglomerate", roles:[
    ["sultan","Chairman","executive","ns"]]},
  {id:"raied_ali_alseif", n:"Raied Ali Alseif", t:2, p:60, s:"conglomerate", roles:[
    ["sultan","Chief Executive Officer","executive","ns"]]},
  {id:"faisal_abdulla_fouad", n:"Faisal Abdulla Fouad", t:2, p:62, s:"conglomerate", roles:[
    ["abdulla_fouad","Chairman","board","ns"]]},
  {id:"fawaz_al_harbi", n:"Fawaz Al-Harbi", t:2, p:62, s:"consumer_stap", roles:[
    ["hpdc","Chairman of the Board of Directors","board","ns"]]},
  {id:"jos_semedo", n:"José Semedo", t:2, p:60, s:"consumer_disc", roles:[
    ["al_nassr_fc","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_zaatari", n:"Ahmed Zaatari", t:2, p:58, s:"industry", roles:[
    ["zamil_air_cond","President, HVAC Sector","executive","ns"]]},
  {id:"fahd_bin_ahmed", n:"Fahd bin Ahmed Al-Harbi", t:2, p:58, s:"education", roles:[
    ["iau","President","executive","v"]]},
  {id:"mohammed_bin_hassan", n:"Mohammed bin Hassan Abu Rasin", t:2, p:58, s:"education", roles:[
    ["jazan_university","President","executive","v"]]},
  {id:"abdulaziz_bin_salem", n:"Abdulaziz bin Salem Al-Ghamdi", t:2, p:58, s:"education", roles:[
    ["university_of_tabuk","President","executive","ns"]]},
  {id:"badr_bin_shujaa", n:"Badr bin Shujaa Al-Harbi", t:2, p:58, s:"education", roles:[
    ["university_of_hail","President","executive","ns"]]},
  {id:"mohammed_bin_abdullah_b_b_b_b_b", n:"Mohammed bin Abdullah Al-Shaya", t:2, p:58, s:"education", roles:[
    ["jouf_university","President","executive","v"]]},
  {id:"ahmed_bin_ali", n:"Ahmed bin Ali Al-Rumaih", t:2, p:58, s:"education", roles:[
    ["nbu","President","executive","v"]]},
  {id:"ali_bin_mohammed", n:"Ali bin Mohammed Al-Saif", t:2, p:58, s:"education", roles:[
    ["shaqra_university","President","executive","v"]]},
  {id:"mohammed_al_sulami", n:"Mohammed Al Sulami", t:2, p:58, s:"education", roles:[
    ["rasanah","Founder & President","executive","v"]]},
  {id:"nabeel_alkhatib", n:"Nabeel Alkhatib", t:2, p:58, s:"comm", roles:[
    ["asharq_news","Editor in Chief","executive","v"]]},
];

const OWNERSHIP = [
  ["lst_4001","al_othaim","~27.6% stake, largest single shareholder (per business-media profiles; official confirmation pending)","ns"],
  ["humain","aramco","49% stake acquired Nov 2026 (alongside existing PIF ownership)","ns"],
  ["lst_6015","adeptio","~66% direct stake (Adeptio AD Holdings Ltd, equally owned by Mohamed Alabbar and a PIF subsidiary, Saudi Company for Gulf Food Investments)","v"],
  ["lst_4332","jadwa_investment","fund manager","v"],
  ["lst_4342","jadwa_investment","fund manager","v"],
  ["lst_2380","aramco","majority shareholder (~60% equity)","v"],
  ["lst_2290","sabic","SABIC affiliate","v"],
  ["lst_4030","pif","anchor shareholder","v"],
  ["lst_1010","pif","PIF anchor stake","ns"],
  ["com","royalcourt","governs under"],
  ["mof_sa","com"],["mofa_sa","com"],["mod_sa","com"],["moenergy","com"],["misa","com"],
  ["mcit_sa","com"],["moc_sa","com"],["moind","com"],["mot_sa","com"],
  ["moi_sa","com"],["mep_sa","com"],["moh_sa","com"],["mos_sa","com"],
  ["momedia_sa","com"],["momah_sa","com"],["moe_sa","com"],["gaca_sa","com"],
  ["sama","royalcourt"],["sdaia","royalcourt"],["gea","royalcourt"],
  ["pif","royalcourt","sovereign fund"],
  ["aramco","royalcourt","state majority"],
  ["sabic","aramco","70% shareholder"],
  ["maaden","pif","majority","ns"],
  ["stc","pif","majority"],
  ["sec","pif","majority","ns"],
  ["snb","pif","anchor shareholder"],
  ["tadawul","pif","majority","ns"],
  ["neom","pif"],["redsea","pif"],["qiddiya","pif"],["diriyah","pif"],["roshn","pif"],
  ["humain","pif"],["alat","pif"],
  ["saudia","pif","transferred to","ns"],
  ["riyadhair","pif"],
  ["sami","pif"],
  ["srmg","royalcourt","royal-linked","ns"],
  ["mbcgroup","royalcourt","state-controlled since 2018","ns"],
  ["almarai","pif","strategic stake","ns"],
  ["acwa","pif","44% shareholder","ns"],
  ["lst_2030","tadawul","listed on Tadawul","ns"],
  ["lst_2030","aramco","100%-owned subsidiary (Aramco acquired Shell's 50% stake in 2019)","v"],
  ["lst_2380","tadawul","listed on Tadawul","ns"],
  ["lst_4030","tadawul","listed on Tadawul","ns"],
  ["lst_2381","tadawul","listed on Tadawul","ns"],
  ["lst_2382","tadawul","listed on Tadawul","ns"],
  ["lst_1201","tadawul","listed on Tadawul","ns"],
  ["lst_1202","tadawul","listed on Tadawul","ns"],
  ["lst_1210","tadawul","listed on Tadawul","ns"],
  ["lst_1301","tadawul","listed on Tadawul","ns"],
  ["lst_1304","tadawul","listed on Tadawul","ns"],
  ["lst_1320","tadawul","listed on Tadawul","ns"],
  ["lst_2001","tadawul","listed on Tadawul","ns"],
  ["lst_2090","tadawul","listed on Tadawul","ns"],
  ["lst_2150","tadawul","listed on Tadawul","ns"],
  ["lst_2170","tadawul","listed on Tadawul","ns"],
  ["lst_2180","tadawul","listed on Tadawul","ns"],
  ["lst_2200","tadawul","listed on Tadawul","ns"],
  ["lst_2210","tadawul","listed on Tadawul","ns"],
  ["lst_2220","tadawul","listed on Tadawul","ns"],
  ["lst_2240","tadawul","listed on Tadawul","ns"],
  ["lst_2250","tadawul","listed on Tadawul","ns"],
  ["lst_2290","tadawul","listed on Tadawul","ns"],
  ["lst_2300","tadawul","listed on Tadawul","ns"],
  ["lst_2310","tadawul","listed on Tadawul","ns"],
  ["lst_2330","tadawul","listed on Tadawul","ns"],
  ["lst_2350","tadawul","listed on Tadawul","ns"],
  ["lst_2350","sabic","SABIC affiliate – 35% shareholder","ns"],
  ["lst_2360","tadawul","listed on Tadawul","ns"],
  ["lst_3002","tadawul","listed on Tadawul","ns"],
  ["lst_3003","tadawul","listed on Tadawul","ns"],
  ["lst_3004","tadawul","listed on Tadawul","ns"],
  ["lst_3005","tadawul","listed on Tadawul","ns"],
  ["lst_3007","tadawul","listed on Tadawul","ns"],
  ["lst_3008","tadawul","listed on Tadawul","ns"],
  ["lst_3010","tadawul","listed on Tadawul","ns"],
  ["lst_3020","tadawul","listed on Tadawul","ns"],
  ["lst_3030","tadawul","listed on Tadawul","ns"],
  ["lst_3040","tadawul","listed on Tadawul","ns"],
  ["lst_3050","tadawul","listed on Tadawul","ns"],
  ["lst_3060","tadawul","listed on Tadawul","ns"],
  ["lst_3080","tadawul","listed on Tadawul","ns"],
  ["lst_3090","tadawul","listed on Tadawul","ns"],
  ["lst_3091","tadawul","listed on Tadawul","ns"],
  ["lst_3092","tadawul","listed on Tadawul","ns"],
  ["lst_2060","tadawul","listed on Tadawul","ns"],
  ["lst_1321","tadawul","listed on Tadawul","ns"],
  ["lst_1322","tadawul","listed on Tadawul","ns"],
  ["lst_1323","tadawul","listed on Tadawul","ns"],
  ["lst_1324","tadawul","listed on Tadawul","ns"],
  ["lst_1212","tadawul","listed on Tadawul","ns"],
  ["lst_1302","tadawul","listed on Tadawul","ns"],
  ["lst_1303","tadawul","listed on Tadawul","ns"],
  ["lst_1214","tadawul","listed on Tadawul","ns"],
  ["lst_2040","tadawul","listed on Tadawul","ns"],
  ["lst_2110","tadawul","listed on Tadawul","ns"],
  ["lst_2160","tadawul","listed on Tadawul","ns"],
  ["lst_2320","tadawul","listed on Tadawul","ns"],
  ["lst_2370","tadawul","listed on Tadawul","ns"],
  ["lst_4110","tadawul","listed on Tadawul","ns"],
  ["lst_4140","tadawul","listed on Tadawul","ns"],
  ["lst_4141","tadawul","listed on Tadawul","ns"],
  ["lst_4142","tadawul","listed on Tadawul","ns"],
  ["lst_4144","tadawul","listed on Tadawul","ns"],
  ["lst_4145","tadawul","listed on Tadawul","ns"],
  ["lst_4146","tadawul","listed on Tadawul","ns"],
  ["lst_4147","tadawul","listed on Tadawul","ns"],
  ["lst_4148","tadawul","listed on Tadawul","ns"],
  ["lst_1831","tadawul","listed on Tadawul","ns"],
  ["lst_1832","tadawul","listed on Tadawul","ns"],
  ["lst_1833","tadawul","listed on Tadawul","ns"],
  ["lst_1834","tadawul","listed on Tadawul","ns"],
  ["lst_1835","tadawul","listed on Tadawul","ns"],
  ["lst_4270","tadawul","listed on Tadawul","ns"],
  ["lst_6004","tadawul","listed on Tadawul","ns"],
  ["lst_2190","tadawul","listed on Tadawul","ns"],
  ["lst_4031","tadawul","listed on Tadawul","ns"],
  ["lst_4040","tadawul","listed on Tadawul","ns"],
  ["lst_4260","tadawul","listed on Tadawul","ns"],
  ["lst_4261","tadawul","listed on Tadawul","ns"],
  ["lst_4262","tadawul","listed on Tadawul","ns"],
  ["lst_4263","tadawul","listed on Tadawul","ns"],
  ["lst_4264","tadawul","listed on Tadawul","ns"],
  ["lst_4265","tadawul","listed on Tadawul","ns"],
  ["lst_1213","tadawul","listed on Tadawul","ns"],
  ["lst_2130","tadawul","listed on Tadawul","ns"],
  ["lst_2340","tadawul","listed on Tadawul","ns"],
  ["lst_4011","tadawul","listed on Tadawul","ns"],
  ["lst_4012","tadawul","listed on Tadawul","ns"],
  ["lst_4180","tadawul","listed on Tadawul","ns"],
  ["lst_1810","tadawul","listed on Tadawul","ns"],
  ["lst_1820","tadawul","listed on Tadawul","ns"],
  ["lst_1830","tadawul","listed on Tadawul","ns"],
  ["lst_4170","tadawul","listed on Tadawul","ns"],
  ["lst_4290","tadawul","listed on Tadawul","ns"],
  ["lst_4291","tadawul","listed on Tadawul","ns"],
  ["lst_4292","tadawul","listed on Tadawul","ns"],
  ["lst_6002","tadawul","listed on Tadawul","ns"],
  ["lst_6012","tadawul","listed on Tadawul","ns"],
  ["lst_6013","tadawul","listed on Tadawul","ns"],
  ["lst_6014","tadawul","listed on Tadawul","ns"],
  ["lst_6015","tadawul","listed on Tadawul","ns"],
  ["lst_6016","tadawul","listed on Tadawul","ns"],
  ["lst_6017","tadawul","listed on Tadawul","ns"],
  ["lst_6018","tadawul","listed on Tadawul","ns"],
  ["lst_6019","tadawul","listed on Tadawul","ns"],
  ["lst_6022","tadawul","listed on Tadawul","ns"],
  ["lst_4070","tadawul","listed on Tadawul","ns"],
  ["lst_4071","tadawul","listed on Tadawul","ns"],
  ["mbcgroup","tadawul","listed on Tadawul","ns"],
  ["lst_4003","tadawul","listed on Tadawul","ns"],
  ["lst_4008","tadawul","listed on Tadawul","ns"],
  ["lst_4050","tadawul","listed on Tadawul","ns"],
  ["lst_4051","tadawul","listed on Tadawul","ns"],
  ["lst_4190","tadawul","listed on Tadawul","ns"],
  ["lst_4191","tadawul","listed on Tadawul","ns"],
  ["lst_4192","tadawul","listed on Tadawul","ns"],
  ["lst_4193","tadawul","listed on Tadawul","ns"],
  ["lst_4194","tadawul","listed on Tadawul","ns"],
  ["lst_4200","tadawul","listed on Tadawul","ns"],
  ["lst_4240","tadawul","listed on Tadawul","ns"],
  ["lst_4001","tadawul","listed on Tadawul","ns"],
  ["lst_4006","tadawul","listed on Tadawul","ns"],
  ["lst_4061","tadawul","listed on Tadawul","ns"],
  ["lst_4160","tadawul","listed on Tadawul","ns"],
  ["lst_4161","tadawul","listed on Tadawul","ns"],
  ["lst_4162","tadawul","listed on Tadawul","ns"],
  ["lst_4163","tadawul","listed on Tadawul","ns"],
  ["lst_4164","tadawul","listed on Tadawul","ns"],
  ["lst_2050","tadawul","listed on Tadawul","ns"],
  ["lst_2100","tadawul","listed on Tadawul","ns"],
  ["lst_2281","tadawul","listed on Tadawul","ns"],
  ["lst_2282","tadawul","listed on Tadawul","ns"],
  ["lst_2283","tadawul","listed on Tadawul","ns"],
  ["lst_2284","tadawul","listed on Tadawul","ns"],
  ["lst_2285","tadawul","listed on Tadawul","ns"],
  ["lst_2286","tadawul","listed on Tadawul","ns"],
  ["lst_2287","tadawul","listed on Tadawul","ns"],
  ["lst_2288","tadawul","listed on Tadawul","ns"],
  ["lst_4080","tadawul","listed on Tadawul","ns"],
  ["lst_6001","tadawul","listed on Tadawul","ns"],
  ["lst_6010","tadawul","listed on Tadawul","ns"],
  ["lst_6020","tadawul","listed on Tadawul","ns"],
  ["lst_6040","tadawul","listed on Tadawul","ns"],
  ["lst_6050","tadawul","listed on Tadawul","ns"],
  ["lst_6060","tadawul","listed on Tadawul","ns"],
  ["lst_6070","tadawul","listed on Tadawul","ns"],
  ["lst_6090","tadawul","listed on Tadawul","ns"],
  ["lst_2140","tadawul","listed on Tadawul","ns"],
  ["lst_2230","tadawul","listed on Tadawul","ns"],
  ["lst_4002","tadawul","listed on Tadawul","ns"],
  ["lst_4004","tadawul","listed on Tadawul","ns"],
  ["lst_4005","tadawul","listed on Tadawul","ns"],
  ["lst_4007","tadawul","listed on Tadawul","ns"],
  ["lst_4009","tadawul","listed on Tadawul","ns"],
  ["lst_4014","tadawul","listed on Tadawul","ns"],
  ["lst_4017","tadawul","listed on Tadawul","ns"],
  ["lst_4018","tadawul","listed on Tadawul","ns"],
  ["lst_4019","tadawul","listed on Tadawul","ns"],
  ["lst_4021","tadawul","listed on Tadawul","ns"],
  ["lst_2070","tadawul","listed on Tadawul","ns"],
  ["lst_4015","tadawul","listed on Tadawul","ns"],
  ["lst_4016","tadawul","listed on Tadawul","ns"],
  ["lst_1010","tadawul","listed on Tadawul","ns"],
  ["lst_1020","tadawul","listed on Tadawul","ns"],
  ["lst_1030","tadawul","listed on Tadawul","ns"],
  ["lst_1050","tadawul","listed on Tadawul","ns"],
  ["lst_1080","tadawul","listed on Tadawul","ns"],
  ["lst_1140","tadawul","listed on Tadawul","ns"],
  ["lst_1150","tadawul","listed on Tadawul","ns"],
  ["lst_1182","tadawul","listed on Tadawul","ns"],
  ["lst_1183","tadawul","listed on Tadawul","ns"],
  ["lst_2120","tadawul","listed on Tadawul","ns"],
  ["lst_4081","tadawul","listed on Tadawul","ns"],
  ["lst_4082","tadawul","listed on Tadawul","ns"],
  ["lst_4083","tadawul","listed on Tadawul","ns"],
  ["lst_4084","tadawul","listed on Tadawul","ns"],
  ["lst_4130","tadawul","listed on Tadawul","ns"],
  ["lst_8010","tadawul","listed on Tadawul","ns"],
  ["lst_8010","gosi","significant shareholder (~27-37% registered stake per Edaa/Argaam reporting; EGM 28 Jun 2026 voted down a related-party services contract between the two)","ns"],
  ["lst_8012","tadawul","listed on Tadawul","ns"],
  ["lst_8030","tadawul","listed on Tadawul","ns"],
  ["lst_8040","tadawul","listed on Tadawul","ns"],
  ["lst_8050","tadawul","listed on Tadawul","ns"],
  ["lst_8060","tadawul","listed on Tadawul","ns"],
  ["lst_8070","tadawul","listed on Tadawul","ns"],
  ["lst_8100","tadawul","listed on Tadawul","ns"],
  ["lst_8120","tadawul","listed on Tadawul","ns"],
  ["lst_8150","tadawul","listed on Tadawul","ns"],
  ["lst_8160","tadawul","listed on Tadawul","ns"],
  ["lst_8170","tadawul","listed on Tadawul","ns"],
  ["lst_8190","tadawul","listed on Tadawul","ns"],
  ["lst_8200","tadawul","listed on Tadawul","ns"],
  ["lst_8210","tadawul","listed on Tadawul","ns"],
  ["lst_8240","tadawul","listed on Tadawul","ns"],
  ["lst_8260","tadawul","listed on Tadawul","ns"],
  ["lst_8280","tadawul","listed on Tadawul","ns"],
  ["lst_8300","tadawul","listed on Tadawul","ns"],
  ["lst_8310","tadawul","listed on Tadawul","ns"],
  ["lst_8311","tadawul","listed on Tadawul","ns"],
  ["lst_8313","tadawul","listed on Tadawul","ns"],
  ["lst_7030","tadawul","listed on Tadawul","ns"],
  ["lst_7040","tadawul","listed on Tadawul","ns"],
  ["lst_2081","tadawul","listed on Tadawul","ns"],
  ["lst_2083","tadawul","listed on Tadawul","ns"],
  ["lst_2084","tadawul","listed on Tadawul","ns"],
  ["lst_4020","tadawul","listed on Tadawul","ns"],
  ["lst_4090","tadawul","listed on Tadawul","ns"],
  ["lst_4100","tadawul","listed on Tadawul","ns"],
  ["lst_4150","tadawul","listed on Tadawul","ns"],
  ["lst_4230","tadawul","listed on Tadawul","ns"],
  ["lst_4250","tadawul","listed on Tadawul","ns"],
  ["lst_4300","tadawul","listed on Tadawul","ns"],
  ["lst_4310","tadawul","listed on Tadawul","ns"],
  ["lst_4320","tadawul","listed on Tadawul","ns"],
  ["lst_4321","tadawul","listed on Tadawul","ns"],
  ["lst_4322","tadawul","listed on Tadawul","ns"],
  ["lst_4323","tadawul","listed on Tadawul","ns"],
  ["lst_4324","tadawul","listed on Tadawul","ns"],
  ["lst_4325","tadawul","listed on Tadawul","ns"],
  ["lst_4326","tadawul","listed on Tadawul","ns"],
  ["lst_4327","tadawul","listed on Tadawul","ns"],
  ["lst_4328","tadawul","listed on Tadawul","ns"],
  ["lst_4330","tadawul","listed on Tadawul","ns"],
  ["lst_4331","tadawul","listed on Tadawul","ns"],
  ["lst_4332","tadawul","listed on Tadawul","ns"],
  ["lst_4333","tadawul","listed on Tadawul","ns"],
  ["lst_4334","tadawul","listed on Tadawul","ns"],
  ["lst_4335","tadawul","listed on Tadawul","ns"],
  ["lst_4336","tadawul","listed on Tadawul","ns"],
  ["lst_4337","tadawul","listed on Tadawul","ns"],
  ["lst_4338","tadawul","listed on Tadawul","ns"],
  ["lst_4339","tadawul","listed on Tadawul","ns"],
  ["lst_4342","tadawul","listed on Tadawul","ns"],
  ["lst_4344","tadawul","listed on Tadawul","ns"],
  ["lst_4345","tadawul","listed on Tadawul","ns"],
  ["lst_4346","tadawul","listed on Tadawul","ns"],
  ["lst_4347","tadawul","listed on Tadawul","ns"],
  ["lst_4348","tadawul","listed on Tadawul","ns"],
  ["lst_4349","tadawul","listed on Tadawul","ns"],
  ["lst_4350","tadawul","listed on Tadawul","ns"],
  ["lst_7200","tadawul","listed on Tadawul","ns"],
  ["lst_7201","tadawul","listed on Tadawul","ns"],
  ["lst_7202","tadawul","listed on Tadawul","ns"],
  ["lst_7203","tadawul","listed on Tadawul","ns"],
  ["lst_7204","tadawul","listed on Tadawul","ns"],
  ["lst_7205","tadawul","listed on Tadawul","ns"],
  ["lst_7211","tadawul","listed on Tadawul","ns"],
  ["lst_4165","tadawul","listed on Tadawul","ns"],
  ["new_murabba","pif","wholly owned by PIF","v"],
  ["soudah_dev","pif","wholly owned by PIF","v"],
  ["alula_dev","pif","PIF portfolio company","v"],
  ["jeddah_central","pif","PIF portfolio company","v"],
  ["ksia","pif","PIF portfolio company","v"],
  ["kafd","pif","PIF portfolio company","v"],
  ["kaec","pif","PIF portfolio company","v"],
  ["saudi_downtown","pif","wholly owned by PIF","v"],
  ["rua_al_madinah","pif","PIF portfolio company","v"],
  ["expo_2030","pif","PIF portfolio company","v"],
  ["king_salman_park","pif","supervised by PIF","v"],
  ["sar","pif","PIF portfolio company","v"],
  ["avilease","pif","wholly owned by PIF","v"],
  ["thc","pif","wholly owned by PIF","v"],
  ["ceer","pif","PIF portfolio company","v"],
  ["savvy_games","pif","wholly owned by PIF","v"],
  ["surj_sports","pif","wholly owned by PIF","v"],
  ["iot_squared","pif","PIF portfolio company (JV with STC)","v"],
  ["neo_space","pif","PIF portfolio company","v"],
  ["tahakom","pif","PIF portfolio company","v"],
  ["taqnia","pif","PIF portfolio company","v"],
  ["nupco","pif","PIF portfolio company","v"],
  ["saudi_global_ports","pif","PIF portfolio company","v"],
  ["badeel","pif","wholly owned by PIF","v"],
  ["tarshid","pif","PIF portfolio company","v"],
  ["taqa_saudi","pif","PIF major shareholder","v"],
  ["manara_minerals","pif","PIF portfolio company (JV with Maaden)","v"],
  ["saudi_coffee","pif","wholly owned by PIF","v"],
  ["hpdc","pif","wholly owned by PIF","v"],
  ["src","pif","PIF portfolio company","v"],
  ["dussur","pif","PIF portfolio company (JV)","v"],
  ["sanabil","pif","wholly owned by PIF","v"],
  ["jada","pif","wholly owned by PIF","v"],
  ["eviq","pif","PIF portfolio company (JV with SEC)","v"],
  ["gib_ksa","pif","PIF portfolio company","v"],
  ["d360_bank","pif","wholly owned by PIF","v"],
  ["cruise_saudi","pif","wholly owned by PIF","v"],
  ["sela","pif","PIF portfolio company","v"],
  ["safe","pif","PIF portfolio company","v"],
  ["noon","pif","PIF portfolio company","v"],
  ["hadeed","pif","PIF portfolio company (Maaden subsidiary)","v"],
  ["hmmme","pif","PIF majority JV partner (70%)","v"],
  ["zatca","mof_sa","reports to","v"],
  ["sta","mot_sa","reports to","v"],
  ["lst_7203","pif","PIF majority shareholder","v"],
  ["lst_2120","pif","wholly owned by PIF","v"],
  ["lst_1150","pif","PIF portfolio company","v"],
  ["lst_2083","pif","PIF portfolio company","v"],
  ["lst_4040","pif","PIF portfolio company","v"],
  ["lst_4020","pif","PIF portfolio company","v"],
  ["aramco","mof_sa","majority owned by the Government of Saudi Arabia","ns"],
  ["saudi_exim","ndf","NDF-affiliated fund","v"],
  ["sidf","ndf","NDF-affiliated fund","v"],
  ["redf","ndf","NDF-affiliated fund","v"],
  ["tdf","ndf","NDF-affiliated fund","v"],
  ["adf","ndf","NDF-affiliated fund","v"],
  ["snb_capital","snb","subsidiary","v"],
  ["gulf_coast_dev","pif","subsidiary","v"],
  ["bsf_capital","lst_1050","wholly-owned subsidiary","v"],
  ["mwspc","maaden","majority-owned joint venture with SABIC (bought out Mosaic's 25% in 2024)","ns"],
  ["jabal_sayid","maaden","50/50 joint venture with Barrick Gold","v"],
  ["center3","stc","wholly-owned subsidiary (data centers & subsea cables)","v"],
  ["idj","almarai","wholly-owned subsidiary (bought out PepsiCo's 48% in 2023)","v"],
  ["gib_capital","gib_ksa","wholly-owned investment banking subsidiary","v"],
  ["solutions_by_stc","stc","subsidiary","v"],
  ["lst_2382","pif","major shareholder","v"],
  ["yanpet","sabic","JV between SABIC and ExxonMobil (50/50)","ns"],
  ["kemya","sabic","JV between SABIC and ExxonMobil (50/50)","ns"],
  ["sadaf","sabic","subsidiary of (formerly 50/50 JV with Shell; SABIC bought out Shell's stake in 2017)","ns"],
  ["specialized_by_stc","stc","subsidiary","v"],
  ["intigral","stc","subsidiary","v"],
  ["stc_bank","stc","subsidiary","v"],
  ["western_bakeries","almarai","subsidiary","v"],
  ["modern_food_industries","western_bakeries","subsidiary","v"],
  ["nesma_partners","pif","portfolio company (minority stake)","v"],
  ["salic","pif","wholly owned subsidiary","v"],
  ["gdc_middle_east","pif","majority shareholder (80%)","v"],
  ["site","pif","portfolio company","v"],
  ["red_sea_hospital","habib","operates","v"],
  ["tawal","pif","majority owned (53.99%, after Feb 2025 merger with Golden Lattice Investment Company/GLIC); stc Group holds 43.06%","v"],
  ["stc_channels","stc","wholly-owned subsidiary (100%) — retail distribution channels","v"],
  ["aramco_trading","aramco","wholly-owned subsidiary, crude oil & refined products trading arm (est. 2011)","ns"],
  ["agoc","aramco","wholly-owned subsidiary managing Saudi Arabia's share of onshore operations in the Saudi-Kuwait Divided (Neutral) Zone alongside Kuwait Gulf Oil Company","ns"],
  ["anb_capital","lst_1080","subsidiary of","ns"],
  ["jhah","aramco","joint venture of","ns"],
  ["saudi_press_agency","momedia_sa","state agency under","ns"],
  ["fii_institute","pif","founded by","ns"],
  ["lucid","pif","subsidiary","ns"],
  ["seven","pif","subsidiary","ns"],
  ["tawrid","pif","subsidiary","ns"],
  ["satorp","aramco","jv","ns"],
  ["sadara","aramco","jv","ns"],
  ["yasref","aramco","jv","ns"],
  ["luberef","aramco","subsidiary","ns"],
  ["jeddah_economic","kingdomholding","subsidiary","ns"],
  ["riyadh_airports","matarat","subsidiary","v"],
  ["riyad_capital","lst_1010","subsidiary","v"],
  ["hhc","moh_sa","regulated by (MoH is regulator/supervisor; HHC runs the 20 public health clusters)","v"],
  ["riyadh_chamber","fsc","member chamber of the national federation","ns"],
  ["jeddah_chamber","fsc","member chamber of the national federation","ns"],
  ["sabic_agri_nutr","sabic","subsidiary of (50.1% owned)","v"],
  ["hadco","almarai","wholly-owned subsidiary of","v"],
  ["maaden_aluminium","maaden","wholly-owned subsidiary of (100% since Jul 2025)","v"],
  ["maaden_bauxite","maaden","wholly-owned subsidiary of (100% since Jul 2025)","v"],
  ["maaden_gold_base","maaden","wholly-owned subsidiary of","ns"],
  ["united_sugar","lst_2050","majority-owned subsidiary of","ns"],
  ["enowa","neom","subsidiary","v"],
  ["kayanee","pif","portfolio company","v"],
  ["sawani","pif","portfolio company","v"],
  ["aseer_invest","pif","portfolio company (regional investment arm)","v"],
  ["qiddiya_investment","pif","subsidiary","v"],
  ["sirar_by_stc","stc","subsidiary","v"],
  ["tawal","stc","subsidiary","v"],
  ["iot_squared","stc","joint venture","v"],
  ["daco","gaca_sa","operates airport owned by","ns"],
  ["aljazira_capital","lst_1020","subsidiary","v"],
  ["kkh_al_majmaah","moh_sa","operates under MOH / Riyadh Health","v"],
  ["tahaluf","srmg","JV","ns"],
  ["stv","pif","portfolio company","ns"],
  ["panda_retail","lst_2050","subsidiary","ns"],
  ["al_bayroni","sabic_agri_nutr","JV","v"],
  ["ibn_al_baytar","sabic_agri_nutr","merged into/dissolved as separate entity (completed Jan 2027)","v"],
  ["saudi_broadcasting","momedia_sa","government body","v"],
  ["al_hilal_fc","pif","75%-owned subsidiary of","ns"],
  ["al_nassr_fc","pif","75%-owned subsidiary of","ns"],
  ["al_ittihad_club","pif","75%-owned subsidiary of","ns"],
  ["al_ahli_fc","pif","75%-owned subsidiary of","ns"],
  ["esl_faceit","savvy_games","subsidiary of","ns"],
  ["scopely","savvy_games","wholly-owned subsidiary of","ns"],
  ["lst_4072","tadawul","listed on Tadawul","ns"],
  ["lst_4072","pif","~54% controlling stake, acquired from Istedamah Holding (completed Sep 2025)","v"],
  ["lst_4322","al_fozan","majority shareholder (~53-58%, rising via pending Ajdan share-swap)","v"],
  ["sasref","aramco","wholly owned subsidiary","v"],
  ["amanat_riyadh","momah_sa","reports to","ns"],
  ["hadeed","sabic","wholly owned subsidiary","v"],
  ["kingdom_hospital","lst_4004","owned via wholly-owned subsidiary Care Shield Holding","v"],
  ["zamil_steel","lst_2240","subsidiary (steel fabrication sector)","v"],
  ["gulf_insulation_grp","lst_2240","51%-owned subsidiary (insulation sector)","v"],
  ["mayar_foods","al_muhaidib","subsidiary (formerly Al-Muhaidib Foods)","v"],
  ["aljomaih_automotive","al_jomaih","automotive distribution subsidiary (GM/Chevrolet/GMC agent since 1967)","v"],
  ["advanced_metals","olayan","subsidiary (energy components manufacturing)","ns"],
  ["psmmc","mod_sa","military referral hospital operated under Ministry of Defense health services","ns"],
  ["saudi_electronic_u","moe_sa","public university; Minister of Education chairs its University Affairs Council","ns"],
  ["ksau_hs","mngha","public health-sciences university affiliated with and overseen by MNGHA","v"],
  ["king_abdullah_mc","moh_sa","Ministry of Health quaternary referral hospital in Makkah, named by royal decree","ns"],
  ["petrokemya","sabic","wholly-owned subsidiary (Jubail olefins/polymers complex)","v"],
  ["sedco_capital","sedco","wholly-owned subsidiary (CMA-licensed asset manager; est. 2010)","v"],
  ["arabsat","stc","associate (36.66% equity interest)","v"],
  ["al_rajhi_capital","alrajhi","subsidiary of","v"],
  ["alinma_capital","lst_1150","subsidiary of","v"],
  ["adeera","pif","subsidiary","v"],
  ["magrabi_hospitals","xenel","subsidiary of (via AMI Saudi Arabia)","v"],
  ["psau","moe_sa","operates under","v"],
  ["al_arabiya","mbcgroup","owned by","v"],
  ["taif_university","moe_sa","operates under","v"],
  ["ar_razi","sabic","JV (SABIC / Mitsubishi Gas Chemical)","ns"],
  ["neom_green_h2","acwa","joint venture","v"],
  ["gulf_coast_gv","sabic","joint venture","v"],
  ["sarcc","pif","wholly-owned subsidiary (established Oct 2024)","v"],
  ["red_sea_aluminium","pif","25% stake via wholly-owned SPV (binding agreement","ns"],
  ["al_waha","pif","wholly owned subsidiary","v"],
  ["tasama","pif","wholly owned subsidiary (merger of BIAC, ex-Taqnia, with PIF Shared Services Center)","v"],
  ["samref","aramco","JV","ns"],
  ["aramco_digital","aramco","subsidiary","ns"],
  ["tonomus","neom","subsidiary","ns"],
  ["nif","neom","subsidiary","ns"],
  ["ma_aden_phosphate","maaden","JV","ns"],
  ["united_jubail","sabic","subsidiary","ns"],
  ["ibn_zahr","sabic","subsidiary","ns"],
  ["motiva","aramco","subsidiary","ns"],
  ["s_oil","aramco","subsidiary","ns"],
  ["rafal","al_muhaidib","co-founding shareholder (1994, with A.K. Al Muhaidib & Sons Group)","v"],
  ["dar_global","lst_4300","majority-owned international development subsidiary (LSE-listed)","v"],
  ["lendo","sanabil","lead investor in Series B round (minority stake)","ns"],
  ["juffali_automotive","juffali","wholly-owned Juffali business unit; exclusive Mercedes-Benz passenger-car distributor in Saudi Arabia","v"],
  ["saudi_bus_machines","juffali","subsidiary of E.A. Juffali and Brothers; IBM's General Marketing and Services Representative in Saudi Arabia since 1981","v"],
  ["zamil_air_cond","zamil","air-conditioning manufacturing company of Zamil Group (founded 1974)","ns"],
  ["alesayi_electronics","alesayi","electronics distribution arm of Alesayi Holding (TCL/Hoover/Whirlpool partner)","ns"],
  ["initial_saudi","alesayi","Alesayi Holding acquired 85% stake (Sept 2023); parent of Initial Facilities Management and Workforce Saudia","ns"],
  ["erada_adv_projects","alesayi","technology-solutions subsidiary of Alesayi Holding (with sub-units E2/Enjaz/Masaar)","ns"],
  ["mebco","zamil","portfolio company","v"],
  ["zamil_offshore_svcs","zamil","portfolio company","v"],
  ["zamil_plastic","zamil","subsidiary","v"],
  ["arabian_amines","zamil","portfolio company","v"],
  ["jaco_chemicals","juffali","portfolio company","v"],
  ["jteco","juffali","subsidiary","v"],
  ["juffali_electro_mech","juffali","subsidiary","v"],
  ["juffali_rental","juffali","subsidiary","v"],
  ["al_jomaih_beverages","al_jomaih","subsidiary","v"],
  ["uci_al_jomaih","al_jomaih","subsidiary","v"],
  ["al_jomaih_cans","al_jomaih","subsidiary","v"],
  ["binzagr_logistics","binzagr","subsidiary","v"],
  ["naghi_motors","naghi","subsidiary","v"],
  ["zodcon","lst_2240","subsidiary (2025 merger of Zamil Steel Construction and Zamil Projects; MEP/construction arm of SENAAT)","ns"],
  ["asharq_news","srmg","SRMG-Bloomberg joint-venture news network launched by SRMG","v"],
];

const FAMILY = [
  ["kingsalman","mbs","father–son"],
  ["kingsalman","kbs","father–son"],
  ["kingsalman","abs","father–son"],
  ["mbs","kbs","brothers"],
  ["mbs","abs","half-brothers"],
];

const AKA = {
  lst_4161:["Bindawood Holding Co."],
  lst_3005:["United Arab Cement Co.","UACC"],
  lst_3007:["Oasis Trading and Marketing Co."],
  solutions_by_stc:["solutions by stc","SBS"],
  qiddiya:["Qiddiya City"],
  lubna:["Lubna S. Olayan","Lubna Sulaiman Olayan"],
  kaec:["Emaar, The Economic City","Emaar Economic City","4220"],
  al_sagri:["HHC"],
  lst_2290:["2290","YANSAB"],
  lst_4100:["Makkah Construction","MCDC"],
  lst_3004:["Northern Cement","3004"],
  lst_3050:["Southern Cement"],
  lst_4017:["Dr. Soliman Fakeeh Care Co.","Dr. Soliman Fakeeh Hospital","DSFH"],
  lst_4310:["Knowledge Economic City Company"],
  moenergy:["Saudi Energy","Ministry of Energy"],
  lst_1030:["Saudi Investment Bank","SAIB"],
  mbs:["Mohammed bin Salman","MBS","Crown Prince Mohammed"],
  kbs:["Khalid bin Salman","KBS"],
  abs:["Abdulaziz bin Salman"],
  rumayyan:["Yasir Al Rumayyan","Al-Rumayyan"],
  nasser_aramco:["Amin Nasser","Amin H. Nasser"],
  pif:["Public Investment Fund"],
  aramco:["Saudi Aramco","Aramco"],
  alalshikh:["Turki Al-Sheikh","Turki Al Sheikh"],
  neom:["NEOM"],
  stc:["Saudi Telecom"],
  alsadhan:["Tareq Abdulrahman Al-Sadhan","Tareq Al Sadhan"],
  almogbel:["Waleed Abdullah Al-Mogbel","Waleed Al Mogbel"],
  alhussan:["Khalid Al Hussan","Khalid Abdullah Al-Hussan"],
  almuhid:["Thamer Al-Muhid","Thamer Al Muhid"],
  sulaiman_alhabib:["Dr. Sulaiman Al-Habib","Sulaiman bin Abdulaziz Al Habib"],
  jomana:["Jomana Alrashid","Jomana Al-Rashed"],
  alajlan:["Ajlan Al Ajlan","Ajlan Abdulaziz Alajlan"],
  new_murabba:["New Murabba Development Company"],
  soudah_dev:["Soudah Peaks"],
  jeddah_central:["JCDC"],
  saudi_downtown:["SDC"],
  expo_2030:["Expo 2030 Riyadh"],
  king_salman_park:["KSPF"],
  sar:["Saudi Railway Company"],
  ceer:["Ceer Motors"],
  surj_sports:["SURJ"],
  iot_squared:["iot2"],
  neo_space:["NSG"],
  tahakom:["TIC"],
  saudi_global_ports:["SGP"],
  taqa_saudi:["TAQA"],
  sanabil:["Sanabil Investments"],
  jada:["Jada Fund of Funds Company"],
  gib_ksa:["GIB"],
  noon:["Noon.com"],
  monshaat:["Monsha'at"],
  swa:["formerly SWCC"],
  swpc:["formerly WEC"],
  wera:["formerly ECRA"],
  awqaf_authority:["Awqaf"],
  abdul_latif_jameel:["ALJ"],
  obeikan:["OIG"],
  alkhorayef_2:["AGC"],
  sultan:["SHC"],
  al_rashed_rar:["RAR Group"],
  saudi_exim:["Saudi Export-Import Bank"],
  hrdf:["Hadaf"],
  snb_capital:["NCB Capital"],
  axelerated_sol:["AXS"],
  bsf_capital:["Saudi Fransi Capital"],
  center3:["Digital Centers for Data and Telecommunications Company"],
  gib_capital:["GIB Capital LLC"],
  al_habib_real:["Mohammed Al Habib Real Estate Company","Mohammad Al-Habib Real Estate Co."],
  yanpet:["Mobil Yanbu Petrochemical Company"],
  prince_sultan_uni:["PSU"],
  specialized_by_stc:["Specialized"],
  intigral:["GDMM"],
  stc_bank:["stc pay","SDPC"],
  western_bakeries:["L'usine"],
  modern_food_industries:["MFI"],
  nesma_partners:["Nesma"],
  gdc_middle_east:["GDCME"],
  saudi_binladin_grp:["SBG","Binladin Group Global Holding Co"],
  ahab:["Al Gosaibi Group"],
  al_dabbagh:["ADG","Dabbagh Group Holding Co"],
  saudi_bugshan:["Bugshan Group","SBC"],
  al_fozan:["Al Fozan Group"],
  jadwa_investment:["Jadwa"],
  mobily:["Etihad Etisalat"],
  stc_channels:["Channels"],
  aramco_trading:["ATC"],
  alpha_capital:["Alpha Aquaculture Fund"],
  fsc:["Council of Saudi Chambers","CSC"],
  sa_af_capital:["SAAF Capital"],
  anb_capital:["Arab National Investment Company"],
  king_saud_university:["KSU"],
  king_abdulaziz_univ:["KAU"],
  imam_islamic_univ:["IMSIU","Imam University"],
  princess_nourah_univ:["PNU"],
  umm_al_qura:["UQU"],
  king_faisal_univ:["KFU"],
  islamic_univ_madinah:["IU Madinah"],
  king_khalid_univ:["KKU"],
  mngha:["King Abdulaziz Medical City"],
  saudi_press_agency:["SPA"],
  fii_institute:["Future Investment Initiative Institute"],
  lucid:["Lucid Motors"],
  yaqeen_capital:["Falcom Financial Services"],
  alfanar:["alfanar"],
  fas:["Al Hokair Group","Fawaz Alhokair Group"],
  dallah_al_baraka:["Dallah Albaraka","Dallah Group","Dallah Establishment"],
  matarat:["Matarat"],
  jeddah_economic:["JEC","Jeddah Economic City","Jeddah Tower"],
  riyadh_airports:["RAC","King Khalid International Airport","KKIA","King Khalid Airport"],
  shura_council:["Majlis Al-Shura","Consultative Assembly","Consultative Council"],
  hhc:["Saudi Health Holding Company"],
  riyadh_chamber:["RCCI"],
  jeddah_chamber:["JCCI"],
  sabic_agri_nutr:["SAFCO","Saudi Arabian Fertilizer Company"],
  hadco:["Alyoum"],
  maaden_aluminium:["MAC"],
  maaden_bauxite:["MBAC"],
  maaden_gold_base:["MGBM"],
  united_sugar:["USC"],
  enowa:["Energy and Water Company"],
  aseer_invest:["AIC"],
  insead:["European Institute of Business Administration"],
  qiddiya_investment:["QIC"],
  sirar_by_stc:["sirar"],
  basamh:["Basamh Trading Company","BTC"],
  kkh_al_majmaah:["King Khalid Hospital","King Khaled Hospital-Al-Majmaah","King Khalid Hospital-Al Majma'ah"],
  mdlbeast:["Soundstorm"],
  tahaluf:["Tahaluf Thuraya"],
  stv:["Saudi Technology Ventures"],
  panda_retail:["Panda"],
  geidea:["Geidea Technology"],
  lean_technologies:["Lean"],
  aseer_municipality:["Asir Municipality"],
  reda_gulf:["REDA Hazard Control"],
  al_quraishi_bros:["AZAQ"],
  tamimi:["Tamimi Global"],
  qassim_university:["QU"],
  najran_university:["NU"],
  univ_of_jeddah:["UJ"],
  prince_mbf_univ:["PMU"],
  saudi_broadcasting:["SBA","Saudi Broadcasting Corporation","BSKSA"],
  gulf_research_ctr:["GRC"],
  al_hilal_fc:["Al Hilal SFC","Al-Hilal"],
  al_nassr_fc:["Al-Nassr"],
  al_ittihad_club:["Al-Ittihad"],
  al_ahli_fc:["Al-Ahli Club"],
  esl_faceit:["EFG"],
  alawwal_capital:["Alawwal for Financial Services"],
  amanat_riyadh:["أمانة منطقة الرياض"],
  mayar_foods:["Al-Muhaidib Foods"],
  aljomaih_automotive:["AAC"],
  advanced_metals:["AMCO"],
  psmmc:["Riyadh Military Hospital","Riyadh Armed Forces Hospital"],
  saudi_electronic_u:["SEU"],
  king_abdullah_mc:["KAMC"],
  alireza:["House of Alireza","HAACO"],
  barclays_saudi:["Barclays Riyadh Office"],
  arabsat:["ASCO"],
  malath_insurance:["Malath","8020"],
  al_rajhi_capital:["ARC"],
  alinma_capital:["Alinma Investment","Alinma Investment Company"],
  aljomaih_energy_and:["AEWC"],
  makkah_chamber:["MCCI"],
  eastern_province_chamber:["Asharqia Chamber","EPCCI"],
  madinah_chamber:["Al Madinah Chamber"],
  magrabi_hospitals:["MHC","Magrabi Health"],
  andalusia_hosp:["Andalusia Group","Andalusia Health Group"],
  psau:["Salman bin Abdulaziz University"],
  al_arabiya:["Al Arabiya TV"],
  misk_foundation:["MiSK","Mohammed bin Salman Foundation"],
  taif_university:["TU"],
  ar_razi:["Al-Razi"],
  dar_albalad:["Dar Al Balad"],
  itmam_consulting:["ITMAM"],
  neom_green_h2:["NGHC"],
  gulf_coast_gv:["GCGV"],
  sarcc:["sarcc"],
  red_sea_aluminium:["https://thenationalnews.com/business/economy/2026/12/02/saudi-arabias-pif-to-take-25-stake-in-red-sea-aluminium"],
  samref:["Samref"],
  tonomus:["NEOM Tech and Digital Company"],
  ma_aden_phosphate:["MPC","Ma'aden Phosphate Co"],
  united_jubail:["UNITED","Jubail United Petrochemical"],
  s_oil:["S-OIL"],
  lamaa_tech:["Lamaa"],
  juffali_automotive:["JACO"],
  saudi_bus_machines:["SBM"],
  zamil_air_cond:["ZAC"],
  initial_saudi:["ISG"],
  juffali_rental:["JRC"],
  al_jomaih_beverages:["ABC"],
  uci_al_jomaih:["UCI"],
  al_jomaih_cans:["CMP"],
  binzagr_logistics:["BLC"],
  abdulla_fouad:["Abdulla Fouad Holding Co.","Abdullah Fouad Group","Abdulla Fouad Holding Company"],
  iau:["University of Dammam"],
  university_of_tabuk:["UT"],
  university_of_hail:["Hail University","UOH"],
  jouf_university:["Al-Jouf University"],
  nbu:["Northern Borders University"],
  rasanah:["IIIS"],
  asharq_news:["Asharq"],
};
