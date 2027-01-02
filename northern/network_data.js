/* ================================================================
   NORTHERN EMIRATES POWER NETWORK — Sharjah · RAK · Fujairah · Ajman · UAQ
   V1 backbone. "v" established public fact · "ns" needs source check.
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
  {id:"shjgov",   n:"Government of Sharjah",         s:"gov", t:0, p:100, short:"Sharjah Gov"},
  {id:"rakgov",   n:"Government of Ras Al Khaimah",  s:"gov", t:0, p:92,  short:"RAK Gov"},
  {id:"fujgov",   n:"Government of Fujairah",        s:"gov", t:0, p:84,  short:"Fujairah Gov"},
  {id:"ajmgov",   n:"Government of Ajman",           s:"gov", t:0, p:80,  short:"Ajman Gov"},
  {id:"uaqgov",   n:"Government of Umm Al Quwain",   s:"gov", t:0, p:76,  short:"UAQ Gov"},
  {id:"shurooq",  n:"Shurooq (Sharjah Investment & Development)", s:"sovereign", t:1, p:74, short:"Shurooq"},
  {id:"beeah",    n:"BEEAH Group",                   s:"industry", t:1, p:72, short:"BEEAH"},
  {id:"airarabia", n:"Air Arabia",                   s:"industry", t:1, p:76, short:"Air Arabia"},
  {id:"crescent", n:"Crescent Enterprises",          s:"conglomerate", t:1, p:76, short:"Crescent Ent."},
  {id:"crescentpet", n:"Crescent Petroleum",         s:"energy", t:1, p:76, short:"Crescent Petroleum"},
  {id:"danagas",  n:"Dana Gas",                      s:"energy", t:2, p:66, short:"Dana Gas"},
  {id:"gulftainer", n:"Gulftainer",                  s:"industry", t:2, p:62, short:"Gulftainer"},
  {id:"arada",    n:"Arada",                         s:"realestate", t:2, p:66, short:"Arada"},
  {id:"aus",      n:"American University of Sharjah", s:"education", t:2, p:64, short:"AUS"},
  {id:"sba",      n:"Sharjah Book Authority",        s:"comm", t:2, p:62, short:"Book Authority"},
  {id:"rakceramics", n:"RAK Ceramics",               s:"materials", t:1, p:70, short:"RAK Ceramics"},
  {id:"rakez",    n:"RAKEZ (RAK Economic Zone)",     s:"gov", t:2, p:66, short:"RAKEZ"},
  {id:"marjan",   n:"Marjan (Al Marjan Island)",     s:"realestate", t:2, p:66, short:"Marjan"},
  {id:"wynnmarjan", n:"Wynn Al Marjan Island",       s:"consumer_disc", t:2, p:68, short:"Wynn Al Marjan"},
  {id:"rakbank",  n:"RAKBANK",                       s:"finance", t:2, p:62, short:"RAKBANK"},
  {id:"fujport",  n:"Port of Fujairah",              s:"industry", t:1, p:70, short:"Port of Fujairah"},
  {id:"fujoilzone", n:"Fujairah Oil Industry Zone",  s:"energy", t:2, p:64, short:"Fujairah Oil Zone"},
  {id:"ajmanbank", n:"Ajman Bank",                   s:"finance", t:2, p:56, short:"Ajman Bank"},
  {id:"iffco",    n:"IFFCO Group",                   s:"consumer_stap", t:3, p:66, short:"IFFCO"},
  {id:"thumbay",  n:"Thumbay Group",                 s:"health", t:3, p:60, short:"Thumbay"},
  {id:"srtip",    n:"Sharjah Research Technology & Innovation Park", s:"tech", t:2, p:60, short:"SRTIP"},
  {id:"sewa",     n:"SEWA (Sharjah Electricity, Water & Gas)", s:"utilities", t:1, p:66, short:"SEWA"},
  {id:"shj_execco", n:"Sharjah Executive Council",     s:"gov", t:1, p:78, short:"Shj Exec Council"},
  {id:"rak_execco", n:"Ras Al Khaimah Executive Council", s:"gov", t:1, p:74, short:"RAK Exec Council"},
  {id:"ajman_execco", n:"Ajman Executive Council",     s:"gov", t:1, p:68, short:"Ajman Exec Council"},
  {id:"uaq_execco", n:"Umm Al Quwain Executive Council", s:"gov", t:1, p:64, short:"UAQ Exec Council"},
  {id:"uaq_police", n:"Umm Al Quwain Police General Command", s:"gov", t:2, p:54, short:"UAQ Police"},
  {id:"shjpolice", n:"Sharjah Police (General Command)", s:"gov", t:1, p:72, short:"Sharjah Police"},
  {id:"scci",     n:"Sharjah Chamber of Commerce & Industry", s:"gov", t:2, p:66, short:"SCCI"},
  {id:"sedd",     n:"Sharjah Economic Development Department", s:"gov", t:1, p:70, short:"SEDD"},
  {id:"ghassan_aboud_grp", n:"Ghassan Aboud Group", s:"conglomerate", t:3, p:57, short:"Ghassan Aboud Grp"},
  {id:"saif_zone", n:"Sharjah Airport International Free Zone", s:"gov", t:2, p:62, short:"SAIF Zone"},
  {id:"hfza", n:"Hamriyah Free Zone Authority", s:"gov", t:2, p:64, short:"HFZA"},
  {id:"afz", n:"Ajman Free Zone", s:"gov", t:2, p:56, short:"AFZ"},
  {id:"uaqftz", n:"Umm Al Quwain Free Trade Zone", s:"gov", t:2, p:50, short:"UAQFTZ"},
  {id:"shams", n:"Sharjah Media City (Shams)", s:"gov", t:2, p:54, short:"Shams"},
  {id:"rak_ido", n:"RAK Investment & Development Office (RAKIA)", s:"sovereign", t:1, p:68, short:"RAK IDO"},
  {id:"rak_ded", n:"RAK Department of Economic Development", s:"gov", t:2, p:58, short:"RAK DED"},
  {id:"raktda", n:"Ras Al Khaimah Tourism Development Authority", s:"gov", t:1, p:64, short:"RAKTDA"},
  {id:"rak_hospital", n:"RAK Hospital", s:"health", t:3, p:50, short:"RAK Hospital"},
  {id:"al_hamra", n:"Al Hamra (Al Hamra Real Estate Development)", s:"realestate", t:2, p:58, short:"Al Hamra"},
  {id:"stevin_rock", n:"Stevin Rock", s:"materials", t:2, p:56, short:"Stevin Rock"},
  {id:"fujairah_municipality", n:"Fujairah Municipality", s:"gov", t:2, p:56, short:"Fujairah Municipality"},
  {id:"rakpa", n:"RAK Petroleum Authority", s:"gov", t:2, p:56, short:"RAKPA"},
  {id:"rak_gas", n:"RAK Gas", s:"energy", t:2, p:58, short:"RAK Gas"},
  {id:"rak_ports", n:"RAK Ports (Saqr Port Authority)", s:"industry", t:1, p:64, short:"RAK Ports"},
  {id:"rak_chamber", n:"RAK Chamber of Commerce and Industry", s:"gov", t:2, p:52, short:"RAK Chamber"},
  {id:"rak_municipality", n:"Ras Al Khaimah Municipality", s:"gov", t:2, p:58, short:"RAK Municipality"},
  {id:"ffza", n:"Fujairah Free Zone Authority", s:"gov", t:2, p:56, short:"FFZA"},
  {id:"srta", n:"Sharjah Roads and Transport Authority", s:"gov", t:2, p:58, short:"SRTA"},
  {id:"uaq_chamber", n:"Umm Al Quwain Chamber of Commerce and Industry", s:"gov", t:2, p:52, short:"UAQ Chamber"},
  {id:"uaq_ded", n:"Umm Al Quwain Department of Economic Development", s:"gov", t:2, p:58, short:"UAQ DED"},
  {id:"sharjah_finance", n:"Sharjah Finance Department", s:"finance", t:2, p:60, short:"Sharjah Finance"},
  {id:"ajman_chamber", n:"Ajman Chamber of Commerce and Industry", s:"gov", t:2, p:52, short:"Ajman Chamber"},
  {id:"ajman_ded", n:"Ajman Department of Economic Development", s:"gov", t:2, p:60, short:"Ajman DED"},
  {id:"fujairah_chamber", n:"Fujairah Chamber of Commerce and Industry", s:"gov", t:2, p:52, short:"Fujairah Chamber"},
  {id:"sharjah_islamic_bk", n:"Sharjah Islamic Bank PJSC", s:"finance", t:3, p:57, short:"Sharjah Islamic Bk"},
  {id:"albatha", n:"Albatha Group", s:"conglomerate", t:3, p:60, short:"Albatha Group"},
  {id:"fujairah_national", n:"Fujairah National Group", s:"conglomerate", t:3, p:58, short:"Fujairah National"},
  {id:"al_zorah_dev", n:"Al Zorah Development Company", s:"realestate", t:3, p:56, short:"Al Zorah Dev Co"},
  {id:"university_of_sharjah", n:"University of Sharjah", s:"education", t:2, p:62, short:"University of Sharjah"},
  {id:"ajman_university", n:"Ajman University", s:"education", t:2, p:54, short:"Ajman University"},
  {id:"spc_free_zone", n:"SPC Free Zone (Sharjah Publishing City)", s:"gov", t:2, p:54, short:"SPC Free Zone"},
  {id:"gulf_medical_univ", n:"Gulf Medical University", s:"education", t:2, p:52, short:"Gulf Medical Univ."},
  {id:"national_paints", n:"National Paints Factories Co.", s:"materials", t:3, p:56, short:"National Paints"},
  {id:"rak_airport", n:"Ras Al Khaimah International Airport", s:"industry", t:2, p:54, short:"RAK Airport"},
  {id:"sharjah_broadcasting", n:"Sharjah Broadcasting Authority", s:"comm", t:2, p:58, short:"Sharjah Broadcasting"},
  {id:"ajman_municipality", n:"Ajman Municipality and Planning Department", s:"gov", t:2, p:54, short:"Ajman Municipality"},
  {id:"uaq_municipality", n:"Umm Al Quwain Municipality", s:"gov", t:2, p:52, short:"UAQ Municipality"},
  {id:"epaa", n:"Environment and Protected Areas Authority (Sharjah)", s:"gov", t:2, p:60, short:"EPAA"},
  {id:"fnrc", n:"Fujairah Natural Resources Corporation", s:"energy", t:2, p:60, short:"FNRC"},
  {id:"amcfz", n:"Ajman Media City Free Zone", s:"comm", t:3, p:52, short:"AMCFZ"},
  {id:"sharjah_courts", n:"Sharjah Judicial Department", s:"gov", t:2, p:58, short:"Sharjah Courts"},
  {id:"rak_courts", n:"Ras Al Khaimah Judicial Department", s:"gov", t:2, p:54, short:"RAK Courts"},
  {id:"nesto", n:"Nesto Group", s:"consumer_stap", t:3, p:54, short:"Nesto Group"},
  {id:"al_bahar", n:"Mohamed Abdulrahman Al-Bahar Co.", s:"industry", t:3, p:58, short:"Al-Bahar"},
  {id:"julphar", n:"Gulf Pharmaceutical Industries (Julphar)", s:"health", t:3, p:60, short:"Julphar"},
  {id:"nbf", n:"National Bank of Fujairah PJSC", s:"finance", t:2, p:62, short:"NBF"},
  {id:"bank_of_sharjah", n:"Bank of Sharjah PJSC", s:"finance", t:3, p:58, short:"Bank of Sharjah"},
  {id:"uab", n:"United Arab Bank PJSC", s:"finance", t:3, p:56, short:"UAB"},
  {id:"invest_bank", n:"Invest Bank PSC", s:"finance", t:3, p:56, short:"Invest Bank"},
  {id:"al_buhaira_ins", n:"Al Buhaira National Insurance Company", s:"finance", t:3, p:52, short:"Al Buhaira Ins."},
  {id:"raknic", n:"Ras Al Khaimah National Insurance Company", s:"finance", t:3, p:52, short:"RAKNIC"},
  {id:"union_cement", n:"Union Cement Company", s:"materials", t:3, p:56, short:"Union Cement"},
  {id:"gulf_cement", n:"Gulf Cement Company", s:"materials", t:3, p:54, short:"Gulf Cement"},
  {id:"aurak", n:"American University of Ras Al Khaimah", s:"education", t:3, p:58, short:"AURAK"},
  {id:"univ_of_fujairah", n:"University of Fujairah", s:"education", t:3, p:54, short:"Univ. of Fujairah"},
  {id:"al_qasimia_univ", n:"Al Qasimia University", s:"education", t:3, p:52, short:"Al Qasimia Univ."},
  {id:"skyline_univ", n:"Skyline University College", s:"education", t:3, p:52, short:"Skyline Univ."},
  {id:"dar_al_khaleej", n:"Dar Al Khaleej for Press, Printing & Publishing", s:"comm", t:3, p:56, short:"Dar Al Khaleej"},
  {id:"gulf_petrochem", n:"Gulf Petrochem Group", s:"energy", t:3, p:58, short:"Gulf Petrochem"},
  {id:"sharjah_sust_city", n:"Sharjah Sustainable City", s:"realestate", t:3, p:56, short:"Sharjah Sust. City"},
  {id:"sctda", n:"Sharjah Commerce and Tourism Development Authority", s:"gov", t:2, p:60, short:"SCTDA"},
  {id:"fujairah_tourism", n:"Fujairah Tourism & Antiquities Authority", s:"gov", t:3, p:54, short:"Fujairah Tourism"},
  {id:"ajman_tourism", n:"Ajman Department of Tourism, Culture and Media", s:"gov", t:3, p:52, short:"Ajman Tourism"},
  {id:"sharjah_health_auth", n:"Sharjah Health Authority", s:"health", t:2, p:58, short:"Sharjah Health Auth"},
  {id:"sharjah_social_svcs", n:"Government of Sharjah Social Services Department", s:"gov", t:3, p:54, short:"Sharjah Social Svcs"},
  {id:"rak_finance_dept", n:"Ras Al Khaimah Department of Finance", s:"finance", t:2, p:58, short:"RAK Finance Dept"},
  {id:"sharjah_department_of", n:"Sharjah Department of Civil Aviation", s:"industry", t:3, p:54, short:"Sharjah Civil Aviation"},
  {id:"sharjah_awqaf", n:"Sharjah Department of Endowments (Awqaf)", s:"gov", t:3, p:54, short:"Sharjah Awqaf"},
  {id:"rak_awqaf_authority", n:"General Authority of Islamic Affairs and Endowments (Ras Al Khaimah)", s:"gov", t:3, p:52, short:"RAK Awqaf Authority"},
  {id:"fujairah_culture_media", n:"Fujairah Culture & Media Authority", s:"comm", t:3, p:54, short:"Fujairah Culture&Media"},
  {id:"fujairah_environment", n:"Fujairah Environment Authority", s:"gov", t:3, p:54, short:"Fujairah Environment"},
  {id:"ajman_dof", n:"Ajman Department of Finance", s:"finance", t:2, p:56, short:"Ajman Finance Dept"},
  {id:"fujairah_finance_dept", n:"Fujairah Finance Department", s:"finance", t:2, p:54, short:"Fujairah Finance"},
  {id:"rakmhsu", n:"RAK Medical and Health Sciences University", s:"education", t:3, p:52, short:"RAKMHSU"},
  {id:"univ_hosp_sharjah", n:"University Hospital Sharjah", s:"health", t:3, p:52, short:"Univ Hosp Sharjah"},
  {id:"air_arabia_maroc", n:"Air Arabia Maroc", s:"industry", t:3, p:58, short:"Air Arabia Maroc"},
  {id:"air_arabia_egypt", n:"Air Arabia Egypt", s:"industry", t:3, p:56, short:"Air Arabia Egypt"},
  {id:"fly_jinnah", n:"Fly Jinnah", s:"industry", t:3, p:54, short:"Fly Jinnah"},
  {id:"air_arabia_holidays", n:"Air Arabia Holidays", s:"consumer_disc", t:3, p:52, short:"Air Arabia Holidays"},
  {id:"rak_porcelain", n:"RAK Porcelain", s:"materials", t:3, p:56, short:"RAK Porcelain"},
  {id:"snh", n:"Sharjah National Hotels", s:"consumer_disc", t:3, p:54, short:"SNH"},
  {id:"asas_real_estate", n:"ASAS Real Estate", s:"realestate", t:3, p:52, short:"ASAS Real Estate"},
  {id:"planet_pharmacies", n:"Planet Pharmacies", s:"health", t:3, p:56, short:"Planet Pharmacies"},
  {id:"menacool", n:"Mena Cool Transportation", s:"industry", t:3, p:52, short:"MenaCool"},
  {id:"sharjah_municipality", n:"Sharjah Municipality", s:"gov", t:2, p:62, short:"Sharjah Municipality"},
  {id:"khorfakkan_council", n:"Khorfakkan Municipal Council", s:"gov", t:3, p:52, short:"Khorfakkan Council"},
  {id:"thumbay_univ_hosp", n:"Thumbay University Hospital", s:"health", t:2, p:56, short:"Thumbay Univ Hosp"},
  {id:"al_qasimi_fdn", n:"Sheikh Saud bin Saqr Al Qasimi Foundation for Policy Research", s:"gov", t:2, p:55, short:"Al Qasimi Fdn"},
  {id:"raknor", n:"RAKNOR", s:"materials", t:3, p:54, short:"RAKNOR"},
  {id:"arex", n:"AREX", s:"industry", t:3, p:52, short:"AREX"},
  {id:"arif_developments", n:"Arif Developments", s:"realestate", t:3, p:52, short:"Arif Developments"},
  {id:"emirates_health_svcs", n:"Emirates Health Services", s:"health", t:2, p:60, short:"Emirates Health Svcs"},
  {id:"al_qassimi_hospital", n:"Al Qassimi Hospital", s:"health", t:2, p:58, short:"Al Qassimi Hospital"},
  {id:"sharjah_healthcare_city", n:"Sharjah Healthcare City", s:"health", t:2, p:58, short:"Sharjah Healthcare C…"},
  {id:"sharjah_airport_auth", n:"Sharjah International Airport Authority", s:"gov", t:2, p:62, short:"Sharjah Airport Auth"},
  {id:"ajman_ports_customs", n:"Ajman Ports and Customs Department", s:"gov", t:2, p:54, short:"Ajman Ports&Customs"},
  {id:"fujairah_airport", n:"Fujairah International Airport", s:"industry", t:2, p:52, short:"Fujairah Airport"},
  {id:"gulf_medical_projects", n:"Gulf Medical Projects Company", s:"health", t:3, p:54, short:"Gulf Medical Projects"},
  {id:"al_zahra_hospital", n:"Al Zahra Hospital Sharjah", s:"health", t:3, p:52, short:"Al Zahra Hospital"},
  {id:"bukhatir", n:"Bukhatir Group", s:"conglomerate", t:3, p:58, short:"Bukhatir Group"},
  {id:"rak_properties", n:"RAK Properties PJSC", s:"realestate", t:2, p:60, short:"RAK Properties"},
  {id:"rak_customs", n:"RAK Customs Department", s:"gov", t:2, p:56, short:"RAK Customs"},
  {id:"rak_public_prosecution", n:"RAK Public Prosecution Department", s:"gov", t:2, p:56, short:"RAK Public Prosecution"},
  {id:"fujairah_cement", n:"Fujairah Cement Industries PJSC", s:"materials", t:3, p:56, short:"Fujairah Cement"},
  {id:"fujairah_building_indust", n:"Fujairah Building Industries PJSC", s:"materials", t:3, p:54, short:"Fujairah Building Ind."},
  {id:"fujairah_petroleum", n:"Fujairah Petroleum Company", s:"energy", t:3, p:54, short:"Fujairah Petroleum Co"},
  {id:"ajman_statistics_ctr", n:"Ajman Statistics Centre", s:"gov", t:2, p:54, short:"Ajman Statistics Ctr"},
  {id:"city_univ_ajman", n:"City University Ajman", s:"education", t:3, p:52, short:"City Univ. Ajman"},
  {id:"uaq_tourism_dept", n:"Umm Al Quwain Department of Tourism and Archaeology", s:"gov", t:2, p:56, short:"UAQ Tourism Dept"},
  {id:"uaq_smart_gov", n:"Smart Government Department (Umm Al Quwain)", s:"tech", t:2, p:54, short:"UAQ Smart Gov Dept"},
  {id:"uaq_blue_economy", n:"Sustainable Blue Economy Office (Umm Al Quwain)", s:"gov", t:3, p:52, short:"UAQ Blue Economy Off"},
  {id:"rak_petroleum", n:"RAK Petroleum plc", s:"energy", t:3, p:54, short:"RAK Petroleum"},
  {id:"rak_epda", n:"Environmental Protection and Development Authority (Ras Al Khaimah)", s:"gov", t:2, p:58, short:"RAK EPDA"},
  {id:"rak_ega", n:"Electronic Government Authority (Ras Al Khaimah)", s:"gov", t:2, p:56, short:"RAK EGA"},
  {id:"fujairah_die", n:"Department of Industry and Economy (Government of Fujairah)", s:"gov", t:2, p:58, short:"Fuj. Industry&Economy"},
  {id:"ajman_police", n:"Ajman Police General Command", s:"gov", t:2, p:58, short:"Ajman Police"},
  {id:"gulf_craft", n:"Gulf Craft", s:"industry", t:3, p:53, short:"Gulf Craft"},
  {id:"khalifa_hosp_rak", n:"Sheikh Khalifa Specialist Hospital", s:"health", t:2, p:58, short:"Khalifa Hosp RAK"},
  {id:"skhf", n:"Sheikh Khalifa Hospital Fujairah", s:"health", t:2, p:56, short:"SKHF"},
  {id:"etihad_w_e", n:"Etihad Water and Electricity", s:"utilities", t:1, p:66, short:"Etihad W&E"},
  {id:"rak_police", n:"Ras Al Khaimah Police General Command", s:"gov", t:2, p:58, short:"RAK Police"},
  {id:"saqr_hospital", n:"Saqr Hospital", s:"health", t:2, p:56, short:"Saqr Hospital"},
  {id:"rak_icc", n:"RAK International Corporate Centre", s:"gov", t:2, p:56, short:"RAK ICC"},
  {id:"fujairah_police", n:"Fujairah Police General Command", s:"gov", t:2, p:56, short:"Fujairah Police"},
  {id:"fujairah_gold", n:"Fujairah Gold FZC", s:"materials", t:3, p:54, short:"Fujairah Gold"},
  {id:"rak_white_cement", n:"Ras Al Khaimah Co. for White Cement & Construction Materials PSC", s:"materials", t:3, p:54, short:"RAK White Cement"},
  {id:"rakcam", n:"Ras Al Khaimah Centre for Advanced Materials", s:"education", t:3, p:52, short:"RAKCAM"},
  {id:"julphar_life", n:"Julphar Life LLC", s:"consumer_stap", t:3, p:52, short:"Julphar Life"},
  {id:"digital_ajman", n:"Department of Digital Ajman", s:"tech", t:2, p:54, short:"Digital Ajman"},
  {id:"thumbay_fujairah", n:"Thumbay Hospital Fujairah", s:"health", t:2, p:52, short:"Thumbay Fujairah"},
  {id:"al_fujairah_hosp", n:"Al Fujairah Hospital", s:"health", t:2, p:56, short:"Al Fujairah Hosp"},
  {id:"obaidullah_hosp", n:"Ibrahim Bin Hamad Obaidullah Hospital", s:"health", t:2, p:56, short:"Obaidullah Hosp"},
  {id:"fujairah_ports", n:"Fujairah Ports Authority", s:"gov", t:2, p:62, short:"Fujairah Ports"},
  {id:"uaq_ports_customs", n:"Umm Al Quwain Ports Customs and Free Zone Corporation", s:"gov", t:2, p:58, short:"UAQ Ports&Customs"},
  {id:"ajman_properties", n:"Ajman Properties Corporation", s:"realestate", t:2, p:58, short:"Ajman Properties"},
  {id:"ajman_land_re", n:"Ajman Department of Land and Real Estate Regulation", s:"realestate", t:2, p:56, short:"Ajman Land&RE Reg"},
  {id:"fuj_creative_city", n:"Fujairah Creative City (Media Free Zone)", s:"gov", t:2, p:50, short:"Fuj Creative City"},
  {id:"rak_hospitality", n:"RAK Hospitality Holding LLC", s:"consumer_disc", t:2, p:62, short:"RAK Hospitality"},
  {id:"rak_minerals", n:"RAK Minerals and Metals Investments LLC", s:"materials", t:3, p:55, short:"RAK Minerals"},
  {id:"shj_seaports_customs", n:"Sharjah Seaports, Customs & Free Zones Authority", s:"gov", t:1, p:70, short:"Shj Seaports&Customs"},
  {id:"spea", n:"Sharjah Private Education Authority", s:"gov", t:2, p:58, short:"SPEA"},
  {id:"nbq", n:"National Bank of Umm Al Qaiwain PSC", s:"finance", t:2, p:62, short:"NBQ"},
  {id:"al_marwan", n:"Al Marwan Group", s:"conglomerate", t:3, p:56, short:"Al Marwan Group"},
  {id:"kuwait_hospital_shj", n:"Kuwait Hospital Sharjah", s:"health", t:2, p:56, short:"Kuwait Hospital Shj"},
  {id:"vopak_horizon_fuj", n:"Vopak Horizon Fujairah Ltd", s:"energy", t:2, p:64, short:"Vopak Horizon Fuj"},
  {id:"fujairah_refining", n:"Fujairah Refining Company", s:"energy", t:3, p:54, short:"Fujairah Refining"},
  {id:"sharjah_op", n:"Sharjah Cooperative Society", s:"consumer_stap", t:3, p:54, short:"Sharjah Co-op"},
  {id:"sharjah_insurance", n:"Sharjah Insurance Company PSC", s:"finance", t:3, p:55, short:"Sharjah Insurance"},
  {id:"zulekha_hosp_shj", n:"Zulekha Hospital Sharjah", s:"health", t:3, p:52, short:"Zulekha Hosp Shj"},
  {id:"arada_capital", n:"Arada Capital", s:"finance", t:3, p:54, short:"Arada Capital"},
  {id:"sharjah_cement", n:"Sharjah Cement and Industrial Development Co. PJSC", s:"materials", t:2, p:58, short:"Sharjah Cement Co."},
  {id:"arab_heavy_industries", n:"Arab Heavy Industries PJSC", s:"industry", t:2, p:56, short:"Arab Heavy Industries"},
  {id:"pearl_petroleum", n:"Pearl Petroleum Company Limited", s:"energy", t:2, p:60, short:"Pearl Petroleum"},
  {id:"sgmb", n:"Sharjah Government Media Bureau", s:"gov", t:2, p:58, short:"SGMB"},
  {id:"srerd", n:"Sharjah Real Estate Registration Department", s:"gov", t:2, p:56, short:"SRERD"},
  {id:"fujairah_investment", n:"Fujairah Investment Company", s:"finance", t:3, p:54, short:"Fujairah Investment Co"},
  {id:"sharjah_art_fdn", n:"Sharjah Art Foundation", s:"gov", t:2, p:56, short:"Sharjah Art Fdn"},
  {id:"beeah_tandeef", n:"BEEAH Tandeef", s:"industry", t:3, p:54, short:"BEEAH Tandeef"},
  {id:"uaq_fin_admin", n:"Umm Al Quwain Department of Finance and Administrative Affairs", s:"gov", t:2, p:54, short:"UAQ Fin & Admin"},
  {id:"eagle_hills_sharjah", n:"Eagle Hills Sharjah Development LLC", s:"realestate", t:3, p:56, short:"Eagle Hills Sharjah"},
  {id:"omran_properties", n:"Omran Properties", s:"realestate", t:3, p:54, short:"Omran Properties"},
  {id:"thumbay_builders", n:"Thumbay Builders", s:"realestate", t:3, p:53, short:"Thumbay Builders"},
  {id:"al_fujairah_ins", n:"Al Fujairah National Insurance Company P.J.S.C.", s:"finance", t:3, p:52, short:"Al Fujairah Ins."},
  {id:"gulf_today", n:"Gulf Today", s:"comm", t:3, p:54, short:"Gulf Today"},
  {id:"univ_of_bolton", n:"University of Bolton - Ras Al Khaimah Academic Centre", s:"education", t:3, p:52, short:"Univ of Bolton RAK"},
  {id:"fuj_media_office", n:"Fujairah Government Media Office", s:"gov", t:3, p:52, short:"Fuj Media Office"},
  {id:"rak_media_office", n:"Ras Al Khaimah Government Media Office", s:"gov", t:3, p:52, short:"RAK Media Office"},
  {id:"rak_transport_auth", n:"Ras Al Khaimah Transport Authority", s:"gov", t:2, p:58, short:"RAK Transport Auth."},
  {id:"ajman_hr_dept", n:"Ajman Human Resources Department", s:"gov", t:3, p:52, short:"Ajman HR Dept"},
  {id:"shj_family_council", n:"Sharjah Family and Community Council", s:"gov", t:2, p:58, short:"Shj Family Council"},
  {id:"sharjah_asset_mgmt", n:"Sharjah Asset Management", s:"sovereign", t:1, p:64, short:"Sharjah Asset Mgmt"},
  {id:"sharjah_holding", n:"Sharjah Holding", s:"realestate", t:2, p:60, short:"Sharjah Holding"},
  {id:"evoteq", n:"EVOTEQ", s:"tech", t:2, p:58, short:"EVOTEQ"},
  {id:"momentum_logistics", n:"Momentum Logistics", s:"industry", t:2, p:56, short:"Momentum Logistics"},
  {id:"bpgic_fujairah", n:"Brooge Petroleum and Gas Investment Company", s:"energy", t:2, p:60, short:"BPGIC Fujairah"},
  {id:"expo_centre_sharjah", n:"Expo Centre Sharjah", s:"consumer_disc", t:3, p:54, short:"Expo Centre Sharjah"},
  {id:"alef", n:"Alef Group", s:"realestate", t:2, p:58, short:"Alef Group"},
  {id:"kalimat", n:"Kalimat Group", s:"comm", t:3, p:52, short:"Kalimat Group"},
  {id:"rak_academy", n:"RAK Academy", s:"education", t:3, p:52, short:"RAK Academy"},
  {id:"cim_steel_industry", n:"CIM Steel Industry LLC", s:"materials", t:3, p:53, short:"CIM Steel Industry"},
  {id:"green_petrochem", n:"Green Petrochem Industry FZC", s:"energy", t:3, p:52, short:"Green Petrochem"},
  {id:"beam_education", n:"Bukhatir Education Advancement and Management International", s:"education", t:3, p:53, short:"BEAM Education"},
  {id:"conmix", n:"Conmix Ltd", s:"materials", t:3, p:54, short:"Conmix"},
  {id:"ewec", n:"Emirates Waste to Energy Company", s:"utilities", t:2, p:62, short:"EWEC"},
  {id:"beeah_energy", n:"BEEAH Energy", s:"energy", t:3, p:56, short:"BEEAH Energy"},
  {id:"beeah_recycling", n:"BEEAH Recycling", s:"industry", t:3, p:54, short:"BEEAH Recycling"},
  {id:"re_life", n:"re.life", s:"tech", t:3, p:52, short:"re.life"},
  {id:"sharjah_taxi", n:"Sharjah Taxi", s:"industry", t:2, p:58, short:"Sharjah Taxi"},
  {id:"rafid", n:"Rafid Automotive Solutions", s:"consumer_disc", t:3, p:54, short:"Rafid"},
  {id:"souq_al_jubail", n:"Souq Al Jubail", s:"consumer_stap", t:3, p:54, short:"Souq Al Jubail"},
  {id:"mantis_sharjah", n:"Mantis Sharjah", s:"consumer_disc", t:3, p:52, short:"Mantis Sharjah"},
  {id:"bnw_developments", n:"BNW Developments", s:"realestate", t:3, p:56, short:"BNW Developments"},
  {id:"sharjah_24", n:"Sharjah 24", s:"comm", t:3, p:52, short:"Sharjah 24"},
  {id:"sih", n:"Sharjah Institute for Heritage", s:"gov", t:2, p:56, short:"SIH"},
  {id:"au_medical_center", n:"Ajman University Medical Center", s:"health", t:2, p:56, short:"AU Medical Center"},
  {id:"sifs", n:"Sharjah Islamic Financial Services LLC", s:"finance", t:3, p:54, short:"SIFS"},
  {id:"nbf_fin_services", n:"NBF Financial Services FZC", s:"finance", t:3, p:52, short:"NBF Fin Services"},
  {id:"nbf_capital", n:"NBF Capital Limited", s:"finance", t:3, p:52, short:"NBF Capital"},
  {id:"nbf_markets", n:"NBF Markets (Cayman) Limited", s:"finance", t:3, p:50, short:"NBF Markets"},
  {id:"twin_towns_mktg", n:"Twin Towns Marketing Management Company", s:"finance", t:3, p:50, short:"Twin Towns Mktg"},
  {id:"emirates_lebanon_bk", n:"Emirates Lebanon Bank SAL", s:"finance", t:3, p:52, short:"Emirates Lebanon Bk"},
  {id:"fujairah_terminals", n:"Fujairah Terminals", s:"industry", t:2, p:60, short:"Fujairah Terminals"},
  {id:"barjeel_geojit", n:"Barjeel Geojit Financial Services LLC", s:"finance", t:3, p:50, short:"Barjeel Geojit"},
  {id:"invest_in_sharjah", n:"Sharjah FDI Office (Invest in Sharjah)", s:"gov", t:2, p:58, short:"Invest in Sharjah"},
  {id:"rak_civil_aviation", n:"Ras Al Khaimah Department of Civil Aviation", s:"gov", t:2, p:60, short:"RAK Civil Aviation"},
  {id:"sharjah_media_cncl", n:"Sharjah Media Council", s:"comm", t:2, p:58, short:"Sharjah Media Cncl"},
  {id:"evogreen", n:"Evogreen", s:"utilities", t:3, p:52, short:"Evogreen"},
  {id:"westford_univ", n:"Westford University College", s:"education", t:3, p:52, short:"Westford Univ"},
];

const PEOPLE = [
  {id:"sultan_qasimi", n:"H.H. Sheikh Dr. Sultan bin Muhammad Al Qasimi", t:0, p:100, s:"gov", roles:[
    ["shjgov","Ruler of Sharjah","political","v"],
    ["aus","Founder & President","board","v"]],
    note:"Ruler since 1972 — the intellectual of the UAE ruling houses; culture and education define Sharjah's model."},
  {id:"sultan_ahmed_q", n:"H.H. Sheikh Sultan bin Ahmed Al Qasimi", t:0, p:84, s:"gov", roles:[
    ["sharjah_media_cncl","Chairman, Sharjah Media Council","board","ns"],
    ["sgmb","Chairman","board","v"],
    ["invest_bank","Chairman","board","v"],
    ["sharjah_broadcasting","Chairman - Sharjah Media Council (SBA oversight body)","board","v"],
    ["university_of_sharjah","President and Chairman of the Board of Trustees","board","v"],
    ["shj_execco","Deputy Chairman (Chairman of Sharjah Media Council)","board","v"],
    ["shjgov","Deputy Ruler of Sharjah","political","v"],
    ["arada","Co-founder & Chairman","board","v"]]},
  {id:"sultan_mbs_qasimi", n:"H.H. Sheikh Sultan bin Mohammed bin Sultan Al Qasimi", t:0, p:90, s:"gov", roles:[
    ["shjgov","Crown Prince & Deputy Ruler of Sharjah","political","v"],
    ["shj_execco","Chairman","political","v"]],
    note:"Grandson of the Ruler; runs day-to-day government execution across Sharjah's departments."},
  {id:"bodour", n:"H.H. Sheikha Bodour Al Qasimi", t:0, p:82, s:"comm", roles:[
    ["srtip","Chairperson","board","v"],
    ["omran_properties","Chairperson of the Board of Directors","board","v"],
    ["kalimat","Founder & Chief Executive Officer","executive","v"],
    ["eagle_hills_sharjah","Chairperson of Shurooq (chairs Eagle Hills Sharjah Development LLC board)","board","v"],
    ["aus","Chairperson of the Board of Trustees","board","v"],
    ["sba","Chairperson","board","v"],
    ["shurooq","Chairperson","board","v"]],
    note:"The Ruler's daughter; publishing, investment and development portfolios."},
  {id:"saud_saqr", n:"H.H. Sheikh Saud bin Saqr Al Qasimi", t:0, p:92, s:"gov", roles:[
    ["rakgov","Ruler of Ras Al Khaimah","political","v"]],
    note:"Turned RAK into a tourism/industry story — capped by the Wynn casino-resort bet."},
  {id:"mohammed_saud_rak", n:"H.H. Sheikh Mohammed bin Saud Al Qasimi", t:0, p:78, s:"gov", roles:[
    ["rak_courts","Chairman, RAK Judicial Council (Crown Prince of RAK)","board","v"],
    ["bank_of_sharjah","Chairman","board","v"],
    ["rak_epda","Crown Prince of Ras Al Khaimah and Chairman of the EPDA","board","v"],
    ["sharjah_finance","Chairman","board","v"],
    ["rakgov","Crown Prince of RAK","political","v"],
    ["rak_execco","Chairman","political","v"]]},
  {id:"hamad_sharqi", n:"H.H. Sheikh Hamad bin Mohammed Al Sharqi", t:0, p:84, s:"gov", roles:[
    ["fujgov","Ruler of Fujairah","political","v"]]},
  {id:"mohammed_sharqi", n:"H.H. Sheikh Mohammed bin Hamad Al Sharqi", t:0, p:74, s:"gov", roles:[
    ["univ_of_fujairah","Chairman of the Board of Trustees","board","v"],
    ["fujairah_environment","Crown Prince of Fujairah; Chairman of the Board of Directors","board","v"],
    ["fujairah_cement","Chairman","board","v"],
    ["fujgov","Crown Prince of Fujairah","political","v"]]},
  {id:"humaid_nuaimi", n:"H.H. Sheikh Humaid bin Rashid Al Nuaimi", t:0, p:80, s:"gov", roles:[
    ["ajmgov","Ruler of Ajman","political","v"]]},
  {id:"ammar_nuaimi", n:"H.H. Sheikh Ammar bin Humaid Al Nuaimi", t:0, p:72, s:"gov", roles:[
    ["ajman_execco","Crown Prince of Ajman; Chairman, Ajman Executive Council","board","v"],
    ["ajmanbank","Chairman","board","v"],
    ["ajmgov","Crown Prince of Ajman","political","v"]]},
  {id:"saud_mualla", n:"H.H. Sheikh Saud bin Rashid Al Mualla", t:0, p:76, s:"gov", roles:[
    ["uaqgov","Ruler of Umm Al Quwain","political","v"]]},
  {id:"badr_jafar", n:"Badr Jafar", t:1, p:80, s:"conglomerate", roles:[
    ["crescent","CEO","executive","v"],
    ["gulftainer","Chairman (earlier; Tushar Singhvi chairs per gulftainer.com, Sep 2026)","board","ns","former"]],
    note:"Sharjah's most globally connected businessman; philanthropy and business diplomacy portfolios."},
  {id:"majid_jafar", n:"Majid Jafar", t:1, p:78, s:"energy", roles:[
    ["crescentpet","CEO","executive","v"],
    ["danagas","Board Managing Director","board","v"]]},
  {id:"adel_ali", n:"Adel Al Ali", t:2, p:76, s:"industry", roles:[
    ["airarabia","Group CEO","executive","v"]]},
  {id:"huraimel", n:"Khaled Al Huraimel", t:2, p:70, s:"industry", roles:[
    ["re_life","Chairman","board","v"],
    ["beeah_recycling","Group CEO and Vice Chairman","executive","v"],
    ["ewec","Chairman","board","v"],
    ["evoteq","Chairman","board","v"],
    ["beeah","Group CEO","executive","v"]]},
  {id:"massaad", n:"Abdallah Massaad", t:2, p:66, s:"materials", roles:[
    ["rak_porcelain","Group Chief Executive Officer","executive","v"],
    ["rakceramics","Group CEO","executive","v"]]},
  {id:"jallad", n:"Ramy Jallad", t:2, p:60, s:"gov", roles:[
    ["rakez","Group CEO","executive","v"]]},
  {id:"qaseer", n:"Ahmed Obaid Al Qaseer", t:2, p:60, s:"sovereign", roles:[
    ["invest_in_sharjah","Chief Executive Officer, Shurooq (Sharjah Investment and Development Authority)","executive","ns"],
    ["eagle_hills_sharjah","CEO of Shurooq","executive","v"],
    ["shurooq","Chief Executive Officer","executive","v"]]},
  {id:"mousa_murad", n:"Capt. Mousa Murad", t:2, p:62, s:"industry", roles:[
    ["fujairah_ports","Managing Director","executive","v"],
    ["fujport","Managing Director","executive","v"]]},
  {id:"abdouli_marjan", n:"Arch. Abdulla Al Abdouli", t:2, p:66, s:"realestate", roles:[
    ["rak_hospitality","Group Chief Executive Officer","executive","v"],
    ["rak_properties","Director","board","v"],
    ["marjan","Group Chief Executive Officer","executive","v"]]},
  {id:"tappeiner_wynn", n:"Max Tappeiner", t:2, p:64, s:"consumer_disc", roles:[
    ["wynnmarjan","President","executive","v"]]},
  {id:"raheel_rakbank", n:"Raheel Ahmed", t:2, p:62, s:"finance", roles:[
    ["rakbank","Group CEO","executive","v"]]},
  {id:"alhamoudi_foiz", n:"Capt. Salem Al Hamoudi", t:2, p:60, s:"energy", roles:[
    ["fujoilzone","Director","executive","v"]]},
  {id:"alsuwaidi_sewa", n:"Saeed Sultan Al Suwaidi", t:2, p:64, s:"utilities", roles:[
    ["sharjah_holding","Board Member","board","v"],
    ["sewa","Chairman","board","v"]]},
  {id:"abdullah_mubarak_sp", n:"Lt. Gen. Abdullah Mubarak bin Amer", t:1, p:72, s:"gov", roles:[
    ["shj_execco","Member (Commander-in-Chief of Sharjah Police)","board","v"],
    ["shjpolice","Commander-in-Chief","government","v"]]},
  {id:"alowais_scci", n:"Abdallah Sultan Al Owais", t:1, p:66, s:"gov", roles:[
    ["sba","Board Member","board","v"],
    ["scci","Chairman","board","v"]]},
  {id:"almahmoud_sedd", n:"Hamad Ali Abdalla Al Mahmoud", t:1, p:68, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Sharjah Economic Development Department)","board","v"],
    ["sedd","Chairman","government","v"]]},
  {id:"neeraj_agrawal", n:"Neeraj Agrawal", t:2, p:58, s:"conglomerate", roles:[
    ["gulftainer","Board Member","board","v"],
    ["crescent","Executive Director","executive","v"],
    ["crescentpet","Chief Financial Officer","executive","v"]]},
  {id:"ravi_kumar", n:"Ravi Kumar", t:2, p:58, s:"conglomerate", roles:[
    ["crescent","Executive Director","executive","v"],
    ["crescentpet","Chief Corporate Officer","executive","v"]]},
  {id:"tushar_singhvi", n:"Tushar Singhvi", t:2, p:60, s:"conglomerate", roles:[
    ["gulftainer","Chairman","board","v"],
    ["crescent","Deputy CEO & Head of Investments","executive","v"]]},
  {id:"ghada_abdelkader", n:"Ghada Abdelkader", t:2, p:58, s:"conglomerate", roles:[
    ["crescent","Senior VP, CE-Invests","executive","v"]]},
  {id:"sudarshan_pareek", n:"Sudarshan Pareek", t:2, p:58, s:"conglomerate", roles:[
    ["crescent","Senior VP, CE-Ventures","executive","v"]]},
  {id:"rakhil_fernando", n:"Rakhil Fernando", t:2, p:46, s:"conglomerate", roles:[
    ["crescent","Head of CE-Creates","executive","v"]]},
  {id:"charlie_scott", n:"Charlie Scott", t:2, p:46, s:"conglomerate", roles:[
    ["crescent","Head of Communications","executive","v"]]},
  {id:"emma_dickie", n:"Emma Dickie", t:2, p:58, s:"conglomerate", roles:[
    ["crescent","Legal Director","executive","v"]]},
  {id:"marc_choufani", n:"Marc Choufani", t:2, p:58, s:"conglomerate", roles:[
    ["crescent","CEO, Microbiome Health Centre","executive","v"]]},
  {id:"johan_surani", n:"Johan Surani", t:2, p:58, s:"conglomerate", roles:[
    ["crescent","Director, CE-Operates","executive","v"]]},
  {id:"razan_jafar", n:"Razan Jafar", t:2, p:58, s:"energy", roles:[
    ["crescentpet","Director","executive","v"]]},
  {id:"abdulla_al_qadi", n:"Abdulla Al-Qadi", t:2, p:62, s:"energy", roles:[
    ["pearl_petroleum","Director","board","v"],
    ["crescentpet","Country Chair, Iraq & MD, Diyala & Basra; Executive Director, Business Development","executive","v"]]},
  {id:"mohammad_e_makkawi", n:"Mohammad E. Makkawi", t:2, p:58, s:"energy", roles:[
    ["pearl_petroleum","Director","board","v"],
    ["gulftainer","Board Member","board","v"],
    ["crescentpet","Executive Director, Projects","executive","v"]]},
  {id:"drazen_petkovich", n:"Drazen Petkovich", t:2, p:58, s:"energy", roles:[
    ["crescentpet","Executive Director, Legal","executive","v"]]},
  {id:"thomas_s_watts", n:"Thomas S. Watts", t:2, p:58, s:"energy", roles:[
    ["pearl_petroleum","Managing Director","board","v"],
    ["crescentpet","Executive Director, Projects","executive","v"]]},
  {id:"narik_basmajian", n:"Narik Basmajian", t:2, p:58, s:"energy", roles:[
    ["crescentpet","Executive Director, Projects & Commercial","executive","v"]]},
  {id:"nicholas_whiteley", n:"Nicholas Whiteley", t:2, p:58, s:"energy", roles:[
    ["crescentpet","Executive Director, Upstream","executive","v"]]},
  {id:"sheikh_abdullah_bin", n:"Sheikh Abdullah Bin Mohamed Al Thani", t:2, p:62, s:"industry", roles:[
    ["al_buhaira_ins","Vice Chairman","board","ns"],
    ["airarabia","Chairman","board","v"]]},
  {id:"sheikh_mohammed_bin", n:"Sheikh Mohammed Bin Abdullah Al Thani", t:2, p:52, s:"industry", roles:[
    ["airarabia","Board Member","board","v"]]},
  {id:"sheikh_khalid_bin", n:"Sheikh Khalid Bin Issam Al Qassimi", t:2, p:52, s:"industry", roles:[
    ["airarabia","Independent Director","board","v"]]},
  {id:"waleed_al_sayegh", n:"Waleed Al Sayegh", t:2, p:52, s:"industry", roles:[
    ["sharjah_holding","Chairman of the Board","board","v"],
    ["bank_of_sharjah","Director","board","v"],
    ["airarabia","Independent Member","board","v"]]},
  {id:"matar_al_blooshi", n:"Matar Al Blooshi", t:2, p:52, s:"industry", roles:[
    ["airarabia","Independent Member","board","v"]]},
  {id:"dr_ohoud_shehail", n:"Dr. Ohoud Shehail", t:2, p:52, s:"industry", roles:[
    ["digital_ajman","Director General","executive","v"],
    ["airarabia","Independent Member","board","v"]]},
  {id:"mohamed_omran_alshamsi", n:"Mohamed Omran Alshamsi", t:2, p:62, s:"finance", roles:[
    ["al_qasimi_fdn","Chair of the Board","board","ns"],
    ["rakbank","Chairman","board","v"]]},
  {id:"h_h_shaikha", n:"H.H. Shaikha Amneh Al Qasimi", t:2, p:62, s:"finance", roles:[
    ["rak_academy","Chairperson - Board of Governors","board","v"],
    ["rak_ido","Chairwoman","board","v"],
    ["rakbank","Vice Chair","board","v"]]},
  {id:"salem_ali_al", n:"Salem Ali Al Sharhan", t:2, p:52, s:"finance", roles:[
    ["rakmhsu","Chairman, Board of Trustees","board","v"],
    ["rakbank","Board Member","board","v"]]},
  {id:"stephen_monaghan", n:"Stephen Monaghan", t:2, p:52, s:"finance", roles:[
    ["rakbank","Board Member","board","v"]]},
  {id:"jonathan_edward_morris", n:"Jonathan Edward Morris", t:2, p:52, s:"finance", roles:[
    ["rakbank","Board Member","board","v"]]},
  {id:"abhijit_choudhury", n:"Abhijit Choudhury", t:2, p:52, s:"finance", roles:[
    ["rakbank","Board Member","board","v"]]},
  {id:"debra_ward", n:"Debra Ward", t:2, p:52, s:"finance", roles:[
    ["rakbank","Board Member","board","v"]]},
  {id:"mohammed_abdulrahman_aljalla", n:"Mohammed Abdulrahman Aljallaf", t:2, p:52, s:"finance", roles:[
    ["rakbank","Board Member","board","v"]]},
  {id:"sheikh_abdulla_khalid", n:"Sheikh Abdulla Khalid Al Qassimi", t:2, p:52, s:"finance", roles:[
    ["rakbank","Board Member","board","v"]]},
  {id:"jaffer_nini", n:"Jaffer Nini", t:2, p:58, s:"finance", roles:[
    ["rakbank","Chief Financial Officer","executive","v"]]},
  {id:"mridul_baberwal", n:"Mridul Baberwal", t:2, p:58, s:"finance", roles:[
    ["rakbank","Deputy Chief Financial Officer","executive","v"]]},
  {id:"michael_power", n:"Michael Power", t:2, p:58, s:"finance", roles:[
    ["rakbank","Chief Operating Officer","executive","v"]]},
  {id:"saket_saith", n:"Saket Saith", t:2, p:58, s:"finance", roles:[
    ["rakbank","Chief Technology & Data Officer","executive","v"]]},
  {id:"nizar_luqman", n:"Nizar Luqman", t:2, p:58, s:"finance", roles:[
    ["rakbank","Group Chief Audit Officer","executive","v"]]},
  {id:"hh_sheikha_jawaher", n:"HH Sheikha Jawaher Bint Mohammed Al Qasimi", t:2, p:62, s:"industry", roles:[
    ["shj_family_council","Chairperson, Sharjah Family and Community Council","board","v"],
    ["beeah","Chairperson of the Board of Directors","board","v"]]},
  {id:"obaid_saeed_al", n:"Obaid Saeed Al Tunaiji", t:2, p:62, s:"industry", roles:[
    ["sharjah_municipality","Director-General","executive","v"],
    ["beeah","Second Vice-Chairman","board","v"]]},
  {id:"khalifa_al_suwaidi", n:"Khalifa Al Suwaidi", t:2, p:52, s:"industry", roles:[
    ["beeah","Board Member","board","v"]]},
  {id:"sara_al_nuaimi", n:"Sara Al Nuaimi", t:2, p:52, s:"industry", roles:[
    ["beeah","Board Member","board","v"]]},
  {id:"fahad_shehail", n:"Fahad Shehail", t:2, p:60, s:"industry", roles:[
    ["beeah","CEO - Environment","executive","v"]]},
  {id:"zouheir_sabra", n:"Zouheir Sabra", t:2, p:60, s:"industry", roles:[
    ["beeah","CEO - Capital","executive","v"]]},
  {id:"nada_taryam", n:"Nada Taryam", t:2, p:60, s:"industry", roles:[
    ["beeah","CEO - Real Estate","executive","v"]]},
  {id:"hind_al_huwaidi", n:"Hind Al Huwaidi", t:2, p:60, s:"industry", roles:[
    ["beeah","Chief Executive Development Officer","executive","v"]]},
  {id:"firas_wahbeh", n:"Firas Wahbeh", t:2, p:58, s:"industry", roles:[
    ["beeah","Chief Brand Officer","executive","v"]]},
  {id:"rafael_sanjurjo_lopez", n:"Rafael Sanjurjo Lopez", t:2, p:58, s:"industry", roles:[
    ["beeah_tandeef","CEO of Tandeef by BEEAH","executive","v"],
    ["beeah","CEO, Waste Collection & City Cleaning","executive","v"]]},
  {id:"daker_rabaya", n:"Daker Rabaya", t:2, p:58, s:"industry", roles:[
    ["beeah","CEO, Waste Processing & Recycling","executive","v"]]},
  {id:"mohamed_al_hosani", n:"Mohamed Al Hosani", t:2, p:58, s:"industry", roles:[
    ["beeah","Chief Sustainability Officer","executive","v"]]},
  {id:"fadi_sidani", n:"Fadi Sidani", t:2, p:58, s:"industry", roles:[
    ["beeah","Chief Governance Officer","executive","v"]]},
  {id:"shaun_johnson", n:"Shaun Johnson", t:2, p:58, s:"industry", roles:[
    ["beeah","Chief Legal Officer","executive","v"]]},
  {id:"usman_tareen", n:"Usman Tareen", t:2, p:58, s:"industry", roles:[
    ["beeah","Chief Financial Officer","executive","v"]]},
  {id:"azza_salem_al", n:"Azza Salem Al Qaseer", t:2, p:58, s:"industry", roles:[
    ["beeah","Chief Marketing Officer","executive","v"]]},
  {id:"nasir_al_shamsi", n:"Nasir Al Shamsi", t:2, p:58, s:"industry", roles:[
    ["beeah_energy","CEO - Energy Solutions","executive","ns"],
    ["beeah","Chief Transport Officer","executive","v"]]},
  {id:"mostafa_hassan", n:"Mostafa Hassan", t:2, p:58, s:"industry", roles:[
    ["beeah","Chief Audit Officer","executive","v"]]},
  {id:"hrh_prince_khaled", n:"HRH Prince Khaled bin Alwaleed bin Talal", t:2, p:62, s:"realestate", roles:[
    ["arada","Executive Vice Chairman","board","v"],
    ["arada_capital","Chairman","board","v"]]},
  {id:"ahmed_alkhoshaibi", n:"Ahmed Alkhoshaibi", t:2, p:60, s:"realestate", roles:[
    ["arada","Group Chief Executive Officer","executive","v"]]},
  {id:"shimmy_mathew", n:"Shimmy Mathew", t:2, p:58, s:"realestate", roles:[
    ["arada","Group Chief Financial Officer","executive","v"]]},
  {id:"michelle_hancic", n:"Michelle Hancic", t:2, p:58, s:"realestate", roles:[
    ["arada","Group Chief People Officer","executive","v"]]},
  {id:"frank_durrell", n:"Frank Durrell", t:2, p:58, s:"realestate", roles:[
    ["arada","Group Chief Marketing Officer","executive","v"]]},
  {id:"elie_mrad", n:"Elie Mrad", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Architectural Officer","executive","v"]]},
  {id:"amit_arora", n:"Amit Arora", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Operating Officer - Hospitality and Entertainment","executive","v"]]},
  {id:"edward_attwood", n:"Edward Attwood", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Communications Officer","executive","v"]]},
  {id:"sameer_kulkarni", n:"Sameer Kulkarni", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Community Officer","executive","v"]]},
  {id:"mayank_bhargava", n:"Mayank Bhargava", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Information Officer","executive","v"]]},
  {id:"farhan_kafil", n:"Farhan Kafil", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Commercial Officer","executive","v"]]},
  {id:"rana_mattar", n:"Rana Mattar", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Legal Officer","executive","v"]]},
  {id:"rosa_piro", n:"Rosa Piro", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Investment Officer","executive","v"]]},
  {id:"atul_goel", n:"Atul Goel", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Capital Officer","executive","v"]]},
  {id:"moustafa_fahour_oam", n:"Moustafa Fahour OAM", t:2, p:60, s:"realestate", roles:[
    ["arada_capital","CEO and Managing Director","executive","v"]]},
  {id:"feras_al_naimi", n:"Feras Al Naimi", t:2, p:60, s:"realestate", roles:[
    ["arada","Chief Executive Officer - Nexus","executive","v"]]},
  {id:"h_h_sheikh", n:"H.H. Sheikh Rashid bin Humaid bin Rashid Al Nuaimi", t:2, p:62, s:"finance", roles:[
    ["au_medical_center","Chairman of the Board of Trustees","board","v"],
    ["city_univ_ajman","Chairman of the Board of Trustees","board","v"],
    ["ajman_municipality","Chairman","board","v"],
    ["ajmgov","Executive Council Member; Chairman of Municipality and Planning Department","board","v"],
    ["ajman_properties","Chairman","board","v"],
    ["al_zorah_dev","Chairman of the Board of Directors","board","v"],
    ["ajmanbank","Vice Chairman","board","v"]]},
  {id:"abdullah_mohammed_hassan", n:"Abdullah Mohammed Hassan Mohammed Alhosani", t:2, p:52, s:"finance", roles:[
    ["ajmanbank","Board Member","board","v"]]},
  {id:"mahmood_khaleel_ahmed", n:"Mahmood Khaleel Ahmed Alsayed Alhashmi", t:2, p:52, s:"finance", roles:[
    ["ajman_tourism","Director-General","executive","v"],
    ["ajmanbank","Board Member","board","v"]]},
  {id:"faisal_hassan_ibrahim", n:"Faisal Hassan Ibrahim Galadari", t:2, p:52, s:"finance", roles:[
    ["ajmanbank","Board Member","board","v"]]},
  {id:"ali_rashid_humaid", n:"Ali Rashid Humaid Almazroei", t:2, p:52, s:"finance", roles:[
    ["ajmanbank","Board Member","board","v"]]},
  {id:"sarah_al_jarman", n:"Sarah Al Jarman", t:2, p:52, s:"finance", roles:[
    ["ajmanbank","Board Member","board","v"]]},
  {id:"saqr_bin_saud", n:"Saqr Bin Saud Al Qasimi", t:2, p:62, s:"materials", roles:[
    ["rakceramics","Chairman of the Board","board","v"]]},
  {id:"fawaz_alrajhi", n:"Fawaz Alrajhi", t:2, p:62, s:"materials", roles:[
    ["rak_porcelain","Chairman","executive","v"],
    ["rakceramics","Vice Chairman of the Board","board","v"]]},
  {id:"khalid_bin_saud", n:"Khalid Bin Saud Al Qasimi", t:2, p:52, s:"materials", roles:[
    ["rak_ido","Vice Chairman","board","v"],
    ["rakceramics","Board Member","board","v"]]},
  {id:"abdulla_al_abdouli", n:"Abdulla Al Abdouli", t:2, p:52, s:"materials", roles:[
    ["rakceramics","Board Member","board","v"]]},
  {id:"wassim_moukahhal", n:"Wassim Moukahhal", t:2, p:52, s:"materials", roles:[
    ["rak_porcelain","Board Member","board","v"],
    ["rakceramics","Board Member","board","v"]]},
  {id:"saqr_bin_omer", n:"Saqr Bin Omer Al Qasimi", t:2, p:52, s:"materials", roles:[
    ["rakceramics","Board Member","board","v"]]},
  {id:"farah_al_mazrui", n:"Farah Al Mazrui", t:2, p:52, s:"materials", roles:[
    ["rakceramics","Board Member","board","v"]]},
  {id:"jasem_al_khateri", n:"Jasem Al Khateri", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Chief Human Resources Officer","executive","v"]]},
  {id:"p_k_chand", n:"P K Chand", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Group Chief Financial Officer","executive","v"]]},
  {id:"vibhuti_bhushan", n:"Vibhuti Bhushan", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Chief Governance and Sustainability Officer","executive","v"]]},
  {id:"shakti_arora", n:"Shakti Arora", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Chief Procurement Officer","executive","v"]]},
  {id:"basavaraj_patil", n:"Basavaraj Patil", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Chief Operations Officer (Tiles and Sanitaryware)","executive","v"]]},
  {id:"tarek_skaf", n:"Tarek Skaf", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Chief Commercial Officer (RAK Ceramics)","executive","v"]]},
  {id:"renu_oommen", n:"Renu Oommen", t:2, p:58, s:"materials", roles:[
    ["rak_porcelain","Chief Marketing Officer, RAK Porcelain Group","executive","ns"],
    ["rakceramics","Chief Marketing Officer (RAK Porcelain)","executive","v"]]},
  {id:"bobby_joseph", n:"Bobby Joseph", t:2, p:60, s:"materials", roles:[
    ["rakceramics","Chief Executive Officer (India)","executive","v"]]},
  {id:"sak_ekramuzzaman", n:"Sak Ekramuzzaman", t:2, p:60, s:"materials", roles:[
    ["rakceramics","Managing Director (Bangladesh)","executive","v"]]},
  {id:"leonardo_de_muro", n:"Leonardo De Muro", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Corporate Vice President - Group International Business Development and Marketing","executive","v"]]},
  {id:"nikhil_chaturvedi", n:"Nikhil Chaturvedi", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Corporate Vice President (IT)","executive","v"]]},
  {id:"moez_khalid_iqbal", n:"Moez Khalid Iqbal", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Corporate Vice President - Surfaces Division","executive","v"]]},
  {id:"sari_kanaan", n:"Sari Kanaan", t:2, p:58, s:"materials", roles:[
    ["rakceramics","Vice President and Global General Counsel","executive","v"]]},
  {id:"salim_abdallah_mohamed", n:"Salim Abdallah Mohamed Alshaami", t:2, p:58, s:"tech", roles:[
    ["srtip","Director, Government Relations and Digital Transformation","executive","v"]]},
  {id:"nicola_bettio", n:"Nicola Bettio", t:2, p:58, s:"tech", roles:[
    ["srtip","Director, Innovation and Research Ecosystem","executive","v"]]},
  {id:"fareed_mahmoud_abdalla", n:"Fareed Mahmoud Abdalla Alameeri", t:2, p:58, s:"tech", roles:[
    ["srtip","Chief Strategy Officer","executive","v"]]},
  {id:"wafa_salim_balaswad", n:"Wafa Salim Balaswad Alderei", t:2, p:58, s:"tech", roles:[
    ["srtip","Director Freezone Operations","executive","v"]]},
  {id:"asma_mahmoud_fikri", n:"Asma Mahmoud Fikri", t:2, p:58, s:"tech", roles:[
    ["srtip","Director, Government and Corporate Partnerships","executive","v"]]},
  {id:"juma_alhaj", n:"Juma Alhaj", t:2, p:58, s:"tech", roles:[
    ["srtip","Director, Strategic Communications and Marketing","executive","v"]]},
  {id:"sheikh_abdullah_bin_b", n:"Sheikh Abdullah bin Salem bin Sultan Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Deputy Chairman (Deputy Ruler of Sharjah)","board","v"]]},
  {id:"sheikh_mohammed_bin_b", n:"Sheikh Mohammed bin Saud Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Sharjah Finance Department)","board","v"]]},
  {id:"sheikh_khaled_bin", n:"Sheikh Khaled bin Abdullah bin Sultan Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["shj_seaports_customs","Chairman","board","v"],
    ["al_buhaira_ins","Managing Director","board","ns"],
    ["saif_zone","Chairman","board","v"],
    ["hfza","Chairman","board","v"],
    ["shj_execco","Member (Chairman of Sharjah Seaports and Customs)","board","v"]]},
  {id:"sheikh_salem_bin", n:"Sheikh Salem bin Abdulrahman Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Ruler's Office)","board","v"]]},
  {id:"sheikh_khalid_bin_b", n:"Sheikh Khalid bin Isam bin Saqer Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Sharjah Department of Civil Aviation)","board","v"]]},
  {id:"sheikh_fahim_bin", n:"Sheikh Fahim bin Sultan bin Khalid Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Department of Government Relations)","board","v"]]},
  {id:"sheikh_mohammed_bin_b_b", n:"Sheikh Mohammed bin Humaid Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["rakez","Managing Director","executive","v"],
    ["rak_icc","Chairman","board","v"],
    ["shj_execco","Member (Chairman of Department of Statistics and Community Development)","board","v"]]},
  {id:"sheikh_majid_bin", n:"Sheikh Majid bin Sultan bin Saqer Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Districts Affairs Department)","board","v"]]},
  {id:"rashid_ahmed_abdulla", n:"Rashid Ahmed Abdulla Bin Al Shaikh", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Al Dewan Al Amiri)","board","v"]]},
  {id:"abdullah_mohammed_alowais", n:"Abdullah Mohammed AlOwais", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Sharjah Department of Culture)","board","v"]]},
  {id:"khalifa_musabeh_ahmed", n:"Khalifa Musabeh Ahmed Alteneiji", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Department of Agriculture and Livestock)","board","v"]]},
  {id:"abdulla_ali_al", n:"Abdulla Ali Al Mahyan", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Federal Affairs Office in Sharjah)","board","v"]]},
  {id:"ali_salim_al", n:"Ali Salim Al Midfa", t:2, p:62, s:"gov", roles:[
    ["sharjah_airport_auth","Chairman","board","v"],
    ["shj_execco","Member (Chairman of Sharjah Airport Authority)","board","v"]]},
  {id:"ali_saeed_sultan", n:"Ali Saeed Sultan Muhammad Bin Shaheen Al Suwaidi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Department of Public Works)","board","v"]]},
  {id:"khalid_jasim_saif", n:"Khalid Jasim Saif Al Midfa", t:2, p:62, s:"gov", roles:[
    ["sctda","Chairman","board","v"],
    ["shj_execco","Member (Chairman of Sharjah Commerce and Tourism Development Authority)","board","v"]]},
  {id:"yousif_khamis_mohamed", n:"Yousif Khamis Mohamed Alathmane", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Sharjah Roads and Transport Authority)","board","v"]]},
  {id:"mansour_mohammed_bin", n:"Mansour Mohammed Bin Nassar", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Sharjah Government Legal Department)","board","v"]]},
  {id:"abdelaziz_saeed_obaid", n:"Abdelaziz Saeed Obaid Bin Butti Almheiri", t:2, p:62, s:"gov", roles:[
    ["sharjah_healthcare_city","Chairman","board","v"],
    ["univ_hosp_sharjah","Chairman of the Board of Trustees","board","ns"],
    ["sharjah_health_auth","Chairman","board","v"],
    ["shj_execco","Member (Chairman of Sharjah Health Authority)","board","v"]]},
  {id:"khaled_butti_bin", n:"Khaled Butti bin Butti Al Muhairi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Department of Housing)","board","v"]]},
  {id:"hamad_juma_alshamsi", n:"Hamad Juma AlShamsi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Department of Town Planning and Survey)","board","v"]]},
  {id:"ali_ahmed_ali", n:"Ali Ahmed Ali Abughazayain", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Sharjah Fish Resources Authority)","board","v"]]},
  {id:"abdullah_ibrahim_al", n:"Abdullah Ibrahim Al Zaabi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Department of Human Resources)","board","v"]]},
  {id:"sultan_mohamed_bin", n:"Sultan Mohamed Bin Huwaiden Al Ketbi", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Social Services Department)","board","v"]]},
  {id:"maryam_majid_saeed", n:"Maryam Majid Saeed Mohamed Al Shamsi", t:2, p:52, s:"gov", roles:[
    ["sharjah_social_svcs","Chairman of the Social Services Department","executive","v"],
    ["shj_execco","Member","board","v"]]},
  {id:"aisha_rashid_ali", n:"Aisha Rashid Ali Bin Deemas AlSuwaidi", t:2, p:62, s:"gov", roles:[
    ["epaa","Chairperson","board","v"],
    ["shj_execco","Member (Chairperson of Environment and Protected Areas Authority)","board","v"]]},
  {id:"eisa_saif_bin", n:"Eisa Saif Bin Handhal", t:2, p:62, s:"gov", roles:[
    ["shj_execco","Member (Chairman of Department of Islamic Affairs)","board","v"]]},
  {id:"ahmed_hamad_rashid", n:"Ahmed Hamad Rashid Matar Al Suwaidi", t:2, p:58, s:"gov", roles:[
    ["shj_execco","Assistant Secretary General","executive","v"]]},
  {id:"sheikh_saleh_bin", n:"Sheikh Saleh bin Mohammed bin Hamad Al Sharqi", t:2, p:62, s:"industry", roles:[
    ["fujairah_investment","Chairman, Fujairah National Group (parent of Fujairah Investment Company)","board","v"],
    ["fujairah_ports","Chairman","board","v"],
    ["fujairah_petroleum","Chairman","board","v"],
    ["fujairah_die","Chairman","board","ns"],
    ["nbf","Chairman","board","v"],
    ["fujairah_national","Chairman and Chief Executive Officer","executive","v"],
    ["fujport","Chairman","board","v"]]},
  {id:"khalil_ebraheim", n:"Khalil Ebraheim", t:2, p:60, s:"industry", roles:[
    ["fujport","Deputy Managing Director","executive","v"]]},
  {id:"girish_joshi", n:"Girish Joshi", t:2, p:58, s:"industry", roles:[
    ["fujport","Director - Finance","executive","v"]]},
  {id:"mayed_alameiry", n:"Mayed Alameiry", t:2, p:58, s:"industry", roles:[
    ["fujport","Harbour Master / Director - Marine","executive","v"]]},
  {id:"eduardas_ringis", n:"Eduardas Ringis", t:2, p:58, s:"industry", roles:[
    ["fujport","Deputy Harbour Master","executive","v"]]},
  {id:"ali_rashed_al", n:"Ali Rashed Al Abdouli", t:2, p:58, s:"industry", roles:[
    ["fujport","Director - Fujairah Oil Tanker Terminals","executive","v"]]},
  {id:"taleb_alyammahi", n:"Taleb Alyammahi", t:2, p:58, s:"industry", roles:[
    ["fujport","Director - Dry Bulk and General Services","executive","v"]]},
  {id:"saeed_rashid_al", n:"Saeed Rashid Al Yammahi", t:2, p:58, s:"industry", roles:[
    ["fujport","Director - Dibba Port","executive","v"]]},
  {id:"ronaldo_lao_lingat", n:"Ronaldo Lao Lingat", t:2, p:58, s:"industry", roles:[
    ["fujport","Director - Maintenance","executive","v"]]},
  {id:"hamzah_alraeesi", n:"Hamzah Alraeesi", t:2, p:58, s:"industry", roles:[
    ["fujport","Director - Procurement & Services","executive","v"]]},
  {id:"ayesha_selwyn", n:"Ayesha Selwyn", t:2, p:58, s:"industry", roles:[
    ["fujport","Acting Director - Human Resources & Administration","executive","v"]]},
  {id:"martijn_heijboer", n:"Martijn Heijboer", t:2, p:46, s:"industry", roles:[
    ["fujport","Senior Manager - Strategy Transformation & Business Development","executive","v"]]},
  {id:"ananthakrishnan_ganesan", n:"Ananthakrishnan Ganesan", t:2, p:58, s:"industry", roles:[
    ["fujport","Director - IT","executive","v"]]},
  {id:"craig_williams", n:"Craig Williams", t:2, p:58, s:"industry", roles:[
    ["fujairah_ports","Director - HSE Department","executive","v"],
    ["fujport","Director - HSE","executive","v"]]},
  {id:"ali_al_marshoodi", n:"Ali Al Marshoodi", t:2, p:58, s:"industry", roles:[
    ["fujport","Director - Port Security","executive","v"]]},
  {id:"dinesh_nair", n:"Dinesh Nair", t:2, p:58, s:"industry", roles:[
    ["fujport","Director - Engineering and Projects","executive","v"]]},
  {id:"melissa_bayik", n:"Melissa Bayik", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Place Officer","executive","v"]]},
  {id:"hentry_abraham", n:"Hentry Abraham", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Accounting Officer","executive","v"]]},
  {id:"amer_kharbush", n:"Amer Kharbush", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Development Officer","executive","v"]]},
  {id:"maher_metraji", n:"Maher Metraji", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Project Officer","executive","v"]]},
  {id:"mohamad_moussalli", n:"Mohamad Moussalli", t:2, p:58, s:"realestate", roles:[
    ["arada","Chief Project Officer","executive","v"]]},
  {id:"hisham_saeed_khattab", n:"Hisham Saeed Khattab", t:2, p:58, s:"realestate", roles:[
    ["arada","Director, Government Relations","executive","v"]]},
  {id:"rashid_bin_humaid", n:"Rashid Bin Humaid Bin Rashid Al Noaimi", t:2, p:62, s:"finance", roles:[
    ["ajmanbank","Vice Chairman","board","v"]]},
  {id:"adel_abdulla_ali", n:"Adel Abdulla Ali", t:2, p:60, s:"industry", roles:[
    ["air_arabia_egypt","Board Member","board","ns"],
    ["airarabia","Chief Executive Officer","board","v"]]},
  {id:"peter_richards", n:"Peter Richards", t:2, p:52, s:"industry", roles:[
    ["gulftainer","Board Member","board","v"]]},
  {id:"farid_belbouab", n:"Farid Belbouab", t:2, p:60, s:"industry", roles:[
    ["gulftainer","Group Chief Executive Officer","executive","v"]]},
  {id:"simon_farhat", n:"Simon Farhat", t:2, p:58, s:"industry", roles:[
    ["gulftainer","Global Chief Operating Officer","executive","v"]]},
  {id:"peter_verheijen", n:"Peter Verheijen", t:2, p:60, s:"industry", roles:[
    ["gulftainer","Executive Vice President, Managing Director Container Division","executive","v"]]},
  {id:"aju_abraham_thomas", n:"Aju Abraham-Thomas", t:2, p:60, s:"industry", roles:[
    ["gulftainer","Executive Vice President, Managing Director Marine Logistics Services","executive","v"]]},
  {id:"omar_rishi", n:"Omar Rishi", t:2, p:58, s:"industry", roles:[
    ["gulftainer","Executive Vice President, Chief Commercial Officer Ports & Terminals","executive","v"]]},
  {id:"arvind_giri", n:"Arvind Giri", t:2, p:58, s:"industry", roles:[
    ["gulftainer","Chief Financial Officer","executive","v"]]},
  {id:"vinay_sharma", n:"Vinay Sharma", t:2, p:58, s:"industry", roles:[
    ["gulftainer","Director Information Technology","executive","v"]]},
  {id:"june_dowling", n:"June Dowling", t:2, p:58, s:"industry", roles:[
    ["gulftainer","Director Human Resources","executive","v"]]},
  {id:"daniel_caton", n:"Daniel Caton", t:2, p:60, s:"industry", roles:[
    ["momentum_logistics","Managing Director","executive","v"],
    ["gulftainer","Managing Director Momentum Logistics","executive","v"]]},
  {id:"david_westmoreland", n:"David Westmoreland", t:2, p:58, s:"industry", roles:[
    ["gulftainer","General Counsel","executive","v"]]},
  {id:"hamid_jafar", n:"Hamid Jafar", t:2, p:62, s:"energy", roles:[
    ["danagas","Chairman","board","v"]]},
  {id:"rashed_saif_s", n:"Rashed Saif S. Al Jarwan Al Shamsi", t:2, p:62, s:"energy", roles:[
    ["danagas","Vice Chairman","board","v"]]},
  {id:"younis_al_khoori", n:"Younis Al Khoori", t:2, p:52, s:"energy", roles:[
    ["danagas","Board Member","board","v"]]},
  {id:"ziad_abdulla_ibrahim", n:"Ziad Abdulla Ibrahim Galadari", t:2, p:52, s:"energy", roles:[
    ["danagas","Board Member","board","v"]]},
  {id:"najla_ahmed_al", n:"Najla Ahmed Al-Midfa", t:2, p:52, s:"energy", roles:[
    ["danagas","Board Member","board","v"]]},
  {id:"omar_ibrahim_al", n:"Omar Ibrahim Al-Mulla", t:2, p:52, s:"energy", roles:[
    ["sharjah_asset_mgmt","Chief Executive Officer - Osool Investments","executive","v"],
    ["sharjah_cement","Board Member","board","v"],
    ["danagas","Board Member","board","v"]]},
  {id:"ahmed_abdulhamid_alahmadi", n:"Ahmed Abdulhamid Alahmadi", t:2, p:52, s:"energy", roles:[
    ["danagas","Board Member","board","v"]]},
  {id:"mohamed_al_sayed", n:"Mohamed Al Sayed Mohamed Ebraheem Alhashmi", t:2, p:52, s:"energy", roles:[
    ["danagas","Board Member","board","v"]]},
  {id:"mohamed_khalil_mohamedsharif", n:"Mohamed Khalil Mohamedsharif Foulathi Alkhoori", t:2, p:52, s:"energy", roles:[
    ["danagas","Board Member","board","v"]]},
  {id:"shaheen_mohamed_abdulaziz", n:"Shaheen Mohamed Abdulaziz Rubayea Almheiri", t:2, p:52, s:"energy", roles:[
    ["danagas","Board Member","board","v"]]},
  {id:"richard_hall", n:"Richard Hall", t:2, p:60, s:"energy", roles:[
    ["pearl_petroleum","Director","board","v"],
    ["danagas","Chief Executive Officer","executive","v"]]},
  {id:"chris_hearne", n:"Chris Hearne", t:2, p:58, s:"energy", roles:[
    ["danagas","Chief Financial Officer","executive","v"]]},
  {id:"neville_henwood", n:"Neville Henwood", t:2, p:58, s:"energy", roles:[
    ["pearl_petroleum","Director","board","v"],
    ["danagas","Legal and Commercial Director","executive","v"]]},
  {id:"mike_budge", n:"Mike Budge", t:2, p:46, s:"energy", roles:[
    ["danagas","Head of Technical and Operations","executive","v"]]},
  {id:"shakir_shakir", n:"Shakir Shakir", t:2, p:58, s:"energy", roles:[
    ["danagas","Dana Gas Iraq Country Manager and Director of Marketing and Government Relations","executive","v"]]},
  {id:"ayman_samra", n:"Ayman Samra", t:2, p:46, s:"energy", roles:[
    ["danagas","General Manager Egypt","executive","v"]]},
  {id:"mohamed_ali_alabbar", n:"Mohamed Ali Alabbar", t:2, p:52, s:"education", roles:[
    ["eagle_hills_sharjah","Chairman of Eagle Hills","board","v"],
    ["aus","Board of Trustees Member","board","v"]]},
  {id:"abdulfattah_mansoor_sharaf", n:"Abdulfattah Mansoor Sharaf", t:2, p:52, s:"education", roles:[
    ["aus","Board of Trustees Member","board","v"]]},
  {id:"ahmad_mohamed_fawzi", n:"Ahmad Mohamed Fawzi Abu Eideh", t:2, p:52, s:"education", roles:[
    ["invest_bank","Chief Executive Officer (2022-Jun 2024)","executive","v","former:until Jun 2024"],
    ["aus","Board of Trustees Member","board","v"]]},
  {id:"mohammed_issa_alhuraimel", n:"Mohammed Issa Alhuraimel Alshamsi", t:2, p:52, s:"education", roles:[
    ["aus","Board of Trustees Member","board","v"]]},
  {id:"sheikh_sultan_sooud", n:"Sheikh Sultan Sooud Al Qassemi", t:2, p:52, s:"education", roles:[
    ["aus","Board of Trustees Member","board","v"]]},
  {id:"nawal_al_hosany", n:"Nawal Al-Hosany", t:2, p:52, s:"education", roles:[
    ["aus","Board of Trustees Member","board","v"]]},
  {id:"bedour_saeed_al", n:"Bedour Saeed Al Raqbani", t:2, p:52, s:"education", roles:[
    ["aus","Board of Trustees Member","board","v"]]},
  {id:"tod_a_laursen", n:"Tod A. Laursen", t:2, p:58, s:"education", roles:[
    ["aus","Chancellor","executive","v"]]},
  {id:"sheikh_abdullah_bin_b_b", n:"Sheikh Abdullah bin Humaid Al Qasimi", t:2, p:52, s:"gov", roles:[
    ["rakgov","Member of the Executive Council","board","v"],
    ["rak_execco","Executive Council Member","board","v"]]},
  {id:"sheikh_ahmed_bin", n:"Sheikh Ahmed bin Saud Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["rakgov","Member of the Executive Council","board","v"],
    ["rakpa","Chairman","board","v"],
    ["rak_execco","Executive Council Member","board","v"],
    ["marjan","Chairman","board","v"]]},
  {id:"sheikh_saqr_bin", n:"Sheikh Saqr bin Omar Al Qasimi", t:2, p:60, s:"realestate", roles:[
    ["marjan","Chief Executive Officer of Marjan Development","executive","v"]]},
  {id:"alison_grinnell", n:"Alison Grinnell", t:2, p:60, s:"realestate", roles:[
    ["rak_hospitality","Chief Executive Officer","executive","ns"],
    ["marjan","Chief Executive Officer of Marjan Hospitality","executive","v"]]},
  {id:"donald_bremner", n:"Donald Bremner", t:2, p:60, s:"realestate", roles:[
    ["marjan","Chief Executive Officer of Marjan Lifestyle","executive","v"]]},
  {id:"tom_roelens", n:"Tom Roelens", t:2, p:58, s:"consumer_disc", roles:[
    ["wynnmarjan","Chief Operating Officer","executive","ns"]]},
  {id:"david_patent", n:"David Patent", t:2, p:58, s:"consumer_disc", roles:[
    ["wynnmarjan","Executive Vice President of Casino Operations","executive","ns"]]},
  {id:"sherri_desalvio", n:"Sherri DeSalvio", t:2, p:58, s:"consumer_disc", roles:[
    ["wynnmarjan","Vice President of Pre-Opening Planning and Strategic Initiatives","executive","ns"]]},
  {id:"sheikh_rashid_bin", n:"Sheikh Rashid bin Saud Al Mualla", t:2, p:62, s:"gov", roles:[
    ["uaq_execco","Crown Prince of Umm Al Quwain; Chairman, Executive Council","board","v"],
    ["nbq","Chairman","board","ns"],
    ["uaqgov","Crown Prince of Umm Al Quwain and Chairman of the Executive Council","executive","v"]]},
  {id:"sheikh_ahmed_bin_b", n:"Sheikh Ahmed bin Saud bin Rashid Al Mualla", t:2, p:52, s:"gov", roles:[
    ["uaq_execco","Deputy Ruler of Umm Al Quwain; Vice Chairman, Executive Council","board","v"],
    ["uaqgov","Deputy Ruler of Umm Al Quwain","board","ns"]]},
  {id:"sheikh_rashid_bin_b", n:"Sheikh Rashid bin Hamad Al Sharqi", t:2, p:62, s:"gov", roles:[
    ["fujairah_culture_media","Chairman","executive","ns"],
    ["fujgov","Chairman of Fujairah Culture and Media Authority","executive","ns"]]},
  {id:"thumbay_moideen", n:"Thumbay Moideen", t:2, p:58, s:"health", roles:[
    ["thumbay_builders","Founder President of Thumbay Group","executive","v"],
    ["thumbay_fujairah","Founder President, Thumbay Group","executive","ns"],
    ["thumbay_univ_hosp","Founder President","executive","v"],
    ["thumbay","Founder President","executive","v"]]},
  {id:"ghassan_aboud", n:"Ghassan Aboud", t:2, p:62, s:"conglomerate", roles:[
    ["ghassan_aboud_grp","Founder and Chairman","executive","ns"]]},
  {id:"abdul_wahab_al", n:"Abdul Wahab Al-Halabi", t:2, p:62, s:"consumer_stap", roles:[
    ["emirates_health_svcs","Board Member","board","v"],
    ["iffco","Executive Chairman","board","v"]]},
  {id:"saud_salim_al", n:"Saud Salim Al Mazrouei", t:2, p:58, s:"gov", roles:[
    ["hfza","Director","executive","v"],
    ["saif_zone","Director","executive","v"]]},
  {id:"ahmed_bin_humaid", n:"Ahmed bin Humaid Al Nuaimi", t:2, p:62, s:"gov", roles:[
    ["ajman_dof","Representative of H.H. the Ruler of Ajman for Administrative and Financial Affairs and Chairman of the Ajman Department of Finance","board","ns"],
    ["amcfz","Chairman","board","v"],
    ["ajman_ded","Chairman, Ajman Department of Economic Development","board","v"],
    ["ajmgov","Vice Chairman of the Executive Council","executive","v"],
    ["afz","Chairman","board","v"]]},
  {id:"ismail_al_naqi", n:"Ismail Al Naqi", t:2, p:58, s:"gov", roles:[
    ["amcfz","Director General","executive","v"],
    ["afz","Director General","executive","v"]]},
  {id:"roy_cummins", n:"Roy Cummins", t:2, p:60, s:"industry", roles:[
    ["rak_ports","Chief Executive Officer","executive","v"]]},
  {id:"nishen_reddy", n:"Nishen Reddy", t:2, p:58, s:"industry", roles:[
    ["rak_ports","Chief Operating Officer","executive","v"]]},
  {id:"john_davies", n:"John Davies", t:2, p:58, s:"industry", roles:[
    ["rak_ports","Chief Financial Officer","executive","v"]]},
  {id:"michael_magee", n:"Michael Magee", t:2, p:58, s:"industry", roles:[
    ["rak_ports","Group Harbour Master","executive","v"]]},
  {id:"justin_wardle", n:"Justin Wardle", t:2, p:58, s:"industry", roles:[
    ["rak_ports","Port Manager - Saqr Port","executive","v"]]},
  {id:"abdullah_abdul_rahman", n:"Abdullah Abdul Rahman Muhammad Obaid Al Shamsi", t:2, p:58, s:"utilities", roles:[
    ["sewa","Director General","executive","v"]]},
  {id:"puneet_jain", n:"Puneet Jain", t:2, p:58, s:"gov", roles:[
    ["rakez","Chief Strategy Officer","executive","ns"]]},
  {id:"anas_hijjawi", n:"Anas Hijjawi", t:2, p:58, s:"gov", roles:[
    ["rakez","Chief Commercial Officer","executive","v"]]},
  {id:"majid_faisal_khalid", n:"Majid Faisal Khalid Al Qasemi", t:2, p:62, s:"gov", roles:[
    ["scci","First Vice Chairman","board","ns"]]},
  {id:"waleed_abdelrahman_bukhatir", n:"Waleed AbdelRahman BuKhatir", t:2, p:62, s:"gov", roles:[
    ["expo_centre_sharjah","Board Member","board","v"],
    ["scci","Second Vice Chairman","board","v"]]},
  {id:"mohammed_ahmed_amin", n:"Mohammed Ahmed Amin Al Awadi", t:2, p:58, s:"gov", roles:[
    ["scci","Director-General","executive","v"]]},
  {id:"phillipa_harrison", n:"Phillipa Harrison", t:2, p:60, s:"gov", roles:[
    ["raktda","Chief Executive Officer","executive","v"]]},
  {id:"brent_anderson", n:"Brent Anderson", t:2, p:58, s:"gov", roles:[
    ["raktda","Chief Commercial Officer","executive","v"]]},
  {id:"iyad_rasbey", n:"Iyad Rasbey", t:2, p:58, s:"gov", roles:[
    ["raktda","Vice President - Destination Tourism Development","executive","v"]]},
  {id:"emil_petrov", n:"Emil Petrov", t:2, p:58, s:"gov", roles:[
    ["raktda","Vice President - Strategy and Insights","executive","v"]]},
  {id:"maha_kassim", n:"Maha Kassim", t:2, p:58, s:"gov", roles:[
    ["raktda","Senior Director - People & Culture","executive","v"]]},
  {id:"emma_campbell", n:"Emma Campbell", t:2, p:58, s:"gov", roles:[
    ["raktda","Chief Marketing Officer","executive","ns"]]},
  {id:"khalid_bin_rashid", n:"Khalid bin Rashid Al Mualla", t:2, p:62, s:"gov", roles:[
    ["uaq_ports_customs","Chairman of the Board of Directors","board","ns"],
    ["uaqftz","Chairman","board","v"]]},
  {id:"hamed_kazim", n:"Hamed Kazim", t:2, p:52, s:"consumer_stap", roles:[
    ["iffco","Board Director","board","v"]]},
  {id:"nitin_khanna", n:"Nitin Khanna", t:2, p:52, s:"consumer_stap", roles:[
    ["emirates_health_svcs","Board Member","board","v"],
    ["iffco","Board Director","board","v"]]},
  {id:"sumit_rohatgi", n:"Sumit Rohatgi", t:2, p:52, s:"consumer_stap", roles:[
    ["iffco","Board Director","board","v"]]},
  {id:"rizwan_ahmed", n:"Rizwan Ahmed", t:2, p:52, s:"consumer_stap", roles:[
    ["iffco","Board Director","board","v"]]},
  {id:"serhad_cemal_kelemci", n:"Serhad Cemal Kelemci", t:2, p:52, s:"consumer_stap", roles:[
    ["iffco","Board Director","board","v"]]},
  {id:"mohammed_azad_khan", n:"Mohammed Azad Khan", t:2, p:52, s:"consumer_stap", roles:[
    ["iffco","Board Director","board","v"]]},
  {id:"shiraz_allana", n:"Shiraz Allana", t:2, p:52, s:"consumer_stap", roles:[
    ["iffco","Supervisory Board Member","board","v"]]},
  {id:"feroz_allana", n:"Feroz Allana", t:2, p:52, s:"consumer_stap", roles:[
    ["iffco","Supervisory Board Member","board","ns"]]},
  {id:"akbar_moideen_thumbay", n:"Akbar Moideen Thumbay", t:2, p:58, s:"health", roles:[
    ["thumbay_fujairah","Vice President, Healthcare Division, Thumbay Group","executive","v"],
    ["thumbay_univ_hosp","Vice President of Healthcare Division","executive","v"],
    ["thumbay","Vice President, Healthcare Division","executive","v"]]},
  {id:"akram_moideen_thumbay", n:"Akram Moideen Thumbay", t:2, p:58, s:"health", roles:[
    ["thumbay_builders","Director Operations - Construction & Renovation Division","executive","v"],
    ["thumbay","Director Operations, Construction & Renovation Division; Thumbay Group Board Member","executive","v"]]},
  {id:"benoy_kurien", n:"Benoy Kurien", t:2, p:60, s:"realestate", roles:[
    ["al_hamra","Group Chief Executive Officer","executive","ns"]]},
  {id:"raman_garg", n:"Raman Garg", t:2, p:58, s:"realestate", roles:[
    ["julphar","Board Member","board","v"],
    ["al_hamra","Group Chief Financial Officer","executive","ns"]]},
  {id:"abdulrahman_mohamed_nassir", n:"Abdulrahman Mohamed Nassir Salem Alowais", t:2, p:62, s:"finance", roles:[
    ["arab_heavy_industries","Director","board","v"],
    ["sharjah_islamic_bk","Chairman","board","v"]]},
  {id:"othman_mohamed_sharif", n:"Othman Mohamed Sharif Abdalla Zaman", t:2, p:62, s:"finance", roles:[
    ["sharjah_islamic_bk","Vice Chairman","board","ns"]]},
  {id:"ali_salim_ali", n:"Ali Salim Ali Salim Almazroua", t:2, p:52, s:"finance", roles:[
    ["sharjah_islamic_bk","Director","board","ns"]]},
  {id:"salah_butti_obaid", n:"Salah Butti Obaid Binbutti Almheiri", t:2, p:52, s:"finance", roles:[
    ["sharjah_islamic_bk","Director","board","ns"]]},
  {id:"jasim_mohamed_abdalla", n:"Jasim Mohamed Abdalla Ahmed Alkhayyal", t:2, p:52, s:"finance", roles:[
    ["sharjah_islamic_bk","Director","board","ns"]]},
  {id:"abdalla_mohamed_obaid", n:"Abdalla Mohamed Obaid Belhaif AlNuaimi", t:2, p:52, s:"finance", roles:[
    ["sharjah_islamic_bk","Director","board","ns"]]},
  {id:"khawla_abdelrahman_hassan", n:"Khawla Abdelrahman Hassan Almulla Alsaabri", t:2, p:52, s:"finance", roles:[
    ["sharjah_islamic_bk","Director","board","ns"]]},
  {id:"eisa_saif_ahmed", n:"Eisa Saif Ahmed Handhal Altamimi", t:2, p:52, s:"finance", roles:[
    ["sharjah_islamic_bk","Director","board","ns"]]},
  {id:"mohamed_ahmed_abdalla", n:"Mohamed Ahmed Abdalla Mohamed", t:2, p:60, s:"finance", roles:[
    ["asas_real_estate","Deputy Chairman","board","v"],
    ["snh","Deputy Chairman","board","v"],
    ["sharjah_islamic_bk","Chief Executive Officer","executive","v"]]},
  {id:"omar_ali_al", n:"Omar Ali Al Ghazal", t:2, p:58, s:"gov", roles:[
    ["shjpolice","Director General, General Department of Operations and Security Support","executive","v"]]},
  {id:"rohit_vashistha", n:"Rohit Vashistha", t:2, p:60, s:"sovereign", roles:[
    ["rak_ido","Chief Executive Officer","executive","ns"]]},
  {id:"nitin_johar", n:"Nitin Johar", t:2, p:58, s:"sovereign", roles:[
    ["rak_ido","Chief Financial Officer","executive","ns"]]},
  {id:"dalia_zaghou", n:"Dalia Zaghou", t:2, p:58, s:"sovereign", roles:[
    ["rak_ido","Chief Human Resources Officer","executive","ns"]]},
  {id:"sheikh_rashid_bin_b_b", n:"Sheikh Rashid bin Saqr Al Qasimi", t:2, p:58, s:"finance", roles:[
    ["sharjah_finance","Director of Sharjah Finance Department","executive","v"]]},
  {id:"abdullah_ahmed_saif", n:"Abdullah Ahmed Saif Al Hamrani", t:2, p:58, s:"gov", roles:[
    ["ajman_ded","Director-General (2024–early 2025)","executive","v","former:until early 2025"]]},
  {id:"abdulrahman_mohammed_al", n:"Abdulrahman Mohammed Al Shayeb Al Naqbi", t:2, p:58, s:"gov", roles:[
    ["rak_ded","Director General","executive","v"]]},
  {id:"sheikh_ahmed_mohammed", n:"Sheikh Ahmed Mohammed Sultan Al Qassimi", t:2, p:62, s:"conglomerate", roles:[
    ["albatha","Chairman","board","ns"]]},
  {id:"khalid_omar_al", n:"Khalid Omar Al Midfa", t:2, p:62, s:"gov", roles:[
    ["shams","Chairman","board","v"]]},
  {id:"raza_siddiqui", n:"Raza Siddiqui", t:2, p:58, s:"health", roles:[
    ["rakmhsu","Board of Trustees Member","board","ns"],
    ["rak_hospital","Executive Director","executive","v"]]},
  {id:"mohammed_saif_al", n:"Mohammed Saif Al Afkham", t:2, p:58, s:"gov", roles:[
    ["fnrc","Chairman of the Board of Directors","board","v"],
    ["fujairah_municipality","Director General","executive","v"]]},
  {id:"christopher_wood", n:"Christopher Wood", t:2, p:60, s:"gov", roles:[
    ["rakpa","Chief Executive","executive","v"]]},
  {id:"mohamed_ali_musabbeh", n:"Mohamed Ali Musabbeh Al Nuaimi", t:2, p:62, s:"gov", roles:[
    ["rak_properties","Deputy Chairman","board","v"],
    ["rak_chamber","Chairman","board","v"]]},
  {id:"sheikh_saif_bin", n:"Sheikh Saif bin Hamad Al Sharqi", t:2, p:62, s:"gov", roles:[
    ["ffza","Chairman","board","ns"]]},
  {id:"sharief_habib_al", n:"Sharief Habib Al Awadhi", t:2, p:58, s:"gov", roles:[
    ["ffza","Director General","executive","ns"]]},
  {id:"yousef_khamis_muhammad", n:"Yousef Khamis Muhammad Al Othmani", t:2, p:62, s:"gov", roles:[
    ["srta","Chairman","board","v"]]},
  {id:"khalfan_ahmed_mesfer", n:"Khalfan Ahmed Mesfer", t:2, p:62, s:"gov", roles:[
    ["uaq_chamber","Chairman","board","v"]]},
  {id:"yousef_khalfan_tahnon", n:"Yousef Khalfan Tahnon", t:2, p:62, s:"gov", roles:[
    ["uaq_chamber","Vice Chairman","board","v"]]},
  {id:"abdullah_saif_al", n:"Abdullah Saif Al-Hassawi", t:2, p:52, s:"gov", roles:[
    ["uaq_chamber","Member - Treasurer","board","v"]]},
  {id:"abdullah_mohammed_al", n:"Abdullah Mohammed Al Muwaiji", t:2, p:62, s:"gov", roles:[
    ["ajman_chamber","Chairman","board","v"]]},
  {id:"hamad_rashid_al", n:"Hamad Rashid Al Nuaimi", t:2, p:62, s:"gov", roles:[
    ["ajman_chamber","First Vice Chairman","board","v"]]},
  {id:"sheikh_sultan_bin", n:"Sheikh Sultan Bin Saqer Al Nuaimi", t:2, p:62, s:"gov", roles:[
    ["ajman_chamber","Second Vice Chairman","board","v"]]},
  {id:"mohammed_abdulla_al", n:"Mohammed Abdulla Al Hamrani", t:2, p:52, s:"gov", roles:[
    ["ajman_chamber","Board Member","board","v"]]},
  {id:"abdullah_saeed_humaid", n:"Abdullah Saeed Humaid Al Nuaimi", t:2, p:52, s:"gov", roles:[
    ["ajman_chamber","Board Member","board","v"]]},
  {id:"amna_khalifa_al", n:"Amna Khalifa Al Ali", t:2, p:52, s:"gov", roles:[
    ["ajman_chamber","Board Member","board","v"]]},
  {id:"mohammed_khalifa_bin", n:"Mohammed Khalifa Bin Salmeen Al Aryani", t:2, p:52, s:"gov", roles:[
    ["ajman_chamber","Board Member","board","v"]]},
  {id:"yousif_mohammed_al", n:"Yousif Mohammed Al Nuaimi", t:2, p:52, s:"gov", roles:[
    ["ajman_chamber","Board Member","board","v"]]},
  {id:"maher_taresh_obaid", n:"Maher Taresh Obaid Al Aleeli", t:2, p:52, s:"gov", roles:[
    ["ajman_chamber","Board Member","board","v"]]},
  {id:"marwan_hussain_mohammed", n:"Marwan Hussain Mohammed Alshaali", t:2, p:52, s:"gov", roles:[
    ["ajman_chamber","Board Member","board","v"]]},
  {id:"maryam_khalifa_al", n:"Maryam Khalifa Al Nuaimi", t:2, p:52, s:"gov", roles:[
    ["ajman_chamber","Board Member","board","v"]]},
  {id:"salem_al_suwaidi", n:"Salem Al Suwaidi", t:2, p:58, s:"gov", roles:[
    ["ajman_chamber","Director General","executive","v"]]},
  {id:"marwan_bin_jassim", n:"Marwan bin Jassim Al Sarkal", t:2, p:62, s:"sovereign", roles:[
    ["shurooq","Executive Chairman","board","v"]]},
  {id:"yousif_ahmed_almutawa", n:"Yousif Ahmed AlMutawa", t:2, p:58, s:"sovereign", roles:[
    ["sharjah_sust_city","Chief Executive Officer (–Jul 2025)","executive","v","former:until Jul 2025"],
    ["shurooq","Chief Real Estate Officer","executive","v"]],
    note:"Moved from Sharjah Sustainable City CEO to Shurooq Chief Real Estate Officer per Shurooq's own 10 Jul 2025 announcement (meconstructionnews.com/albawaba.com/Gulf Today coverage); no successor CEO found for Sharjah Sustainable City yet."},
  {id:"al_shamsi", n:"Al Shamsi", t:2, p:58, s:"sovereign", roles:[
    ["shurooq","Senior Director of Marketing","executive","ns"]]},
  {id:"khawla_al_hashimi", n:"Khawla Al Hashimi", t:2, p:58, s:"sovereign", roles:[
    ["shurooq","Chief Projects Officer","executive","ns"]]},
  {id:"ali_saeed_al", n:"Ali Saeed Al Jarwan", t:2, p:58, s:"gov", roles:[
    ["hfza","Deputy Commercial Director","executive","v"],
    ["saif_zone","Deputy Commercial Director","executive","v"]]},
  {id:"haya_al_khayal", n:"Haya Al Khayal", t:2, p:58, s:"gov", roles:[
    ["saif_zone","Leasing Director","executive","v"]]},
  {id:"raed_bukhatir", n:"Raed Bukhatir", t:2, p:58, s:"gov", roles:[
    ["saif_zone","Director of Business Development","executive","v"]]},
  {id:"majid_haremal_al", n:"Majid Haremal Al Shamsi", t:2, p:58, s:"utilities", roles:[
    ["sewa","Executive Director of Corporate Support","executive","v"]]},
  {id:"marwa_abdulaziz_al", n:"Marwa Abdulaziz Al Suwaidi", t:2, p:58, s:"finance", roles:[
    ["sharjah_finance","Director of Budget and Financial Planning Department","executive","ns"]]},
  {id:"issam_al_din", n:"Issam Al-Din Ibrahim Ajami", t:2, p:58, s:"education", roles:[
    ["university_of_sharjah","Chancellor","executive","v"]]},
  {id:"hamid_majoul_al", n:"Hamid Majoul Al Nuaimi", t:2, p:52, s:"education", roles:[
    ["university_of_sharjah","Board of Trustees Member","board","v"]]},
  {id:"khawla_abdulrahman_al", n:"Khawla Abdulrahman Al Mulla", t:2, p:52, s:"education", roles:[
    ["university_of_sharjah","Board of Trustees Member","board","v"]]},
  {id:"mohammed_yousif_baniyas", n:"Mohammed Yousif Baniyas", t:2, p:52, s:"education", roles:[
    ["university_of_sharjah","Board of Trustees Member","board","v"]]},
  {id:"mohammed_abdullah", n:"Mohammed Abdullah", t:2, p:52, s:"education", roles:[
    ["university_of_sharjah","Board of Trustees Member","board","v"]]},
  {id:"jacques_fremont", n:"Jacques Fremont", t:2, p:52, s:"education", roles:[
    ["university_of_sharjah","Board of Trustees Member","board","v"]]},
  {id:"mohd_hamdi_abdul", n:"Mohd Hamdi Abdul Shukor", t:2, p:52, s:"education", roles:[
    ["university_of_sharjah","Board of Trustees Member","board","v"]]},
  {id:"sheikh_abdulaziz_bin", n:"Sheikh Abdulaziz bin Humaid Al Nuaimi", t:2, p:52, s:"gov", roles:[
    ["afz","Vice Chairman","board","v"],
    ["ajman_tourism","Chairman","board","v"],
    ["ajman_land_re","Chairman","board","v"],
    ["ajmgov","Executive Council Member; Head of Department of Land & Real Estate Regulation","board","v"]]},
  {id:"ahmed_bin_rakkad", n:"Ahmed bin Rakkad Al Ameri", t:2, p:60, s:"comm", roles:[
    ["sba","Chief Executive Officer of Sharjah Book Authority","executive","v"]]},
  {id:"fahad_ahmed_al", n:"Fahad Ahmed Al Khamiri", t:2, p:58, s:"gov", roles:[
    ["sedd","Director","executive","v"]]},
  {id:"raja_al_gurg", n:"Raja Al Gurg", t:2, p:62, s:"finance", roles:[
    ["nbf","Deputy Chairperson","board","v"]]},
  {id:"saif_sultan_al", n:"Saif Sultan Al Salami", t:2, p:52, s:"finance", roles:[
    ["al_fujairah_ins","Board Member","board","ns"],
    ["fujairah_investment","Managing Director, Fujairah National Group and Fujairah Investment Company","executive","v"],
    ["fujairah_national","Member of the Board","board","v"],
    ["nbf","Director","board","v"]]},
  {id:"hussain_mirza_al", n:"Hussain Mirza Al Sayegh", t:2, p:52, s:"finance", roles:[
    ["union_cement","Chairman","board","v"],
    ["nbf","Director","board","v"]]},
  {id:"adnan_anwar", n:"Adnan Anwar", t:2, p:60, s:"finance", roles:[
    ["nbf","Group Chief Executive Officer","executive","v"]]},
  {id:"brian_martin_mulholland", n:"Brian Martin Mulholland", t:2, p:58, s:"finance", roles:[
    ["nbf","Chief Financial Officer","executive","v"]]},
  {id:"daniel_lima", n:"Daniel Lima", t:2, p:58, s:"finance", roles:[
    ["nbf","Chief Risk Officer","executive","v"]]},
  {id:"sharif_mohammed_rafei", n:"Sharif Mohammed Rafei", t:2, p:46, s:"finance", roles:[
    ["nbf","Head of Retail Banking","executive","v"]]},
  {id:"mohamed_alameeri", n:"Mohamed Alameeri", t:2, p:58, s:"finance", roles:[
    ["nbf","Chief Human Resources Officer","executive","v"]]},
  {id:"sheikh_saqer_humaid", n:"Sheikh Saqer Humaid Al Qasimi", t:2, p:62, s:"health", roles:[
    ["julphar","Chairman","board","v"]]},
  {id:"rabih_khouri", n:"Rabih Khouri", t:2, p:62, s:"health", roles:[
    ["rak_ido","Chief Investment Officer","executive","v"],
    ["julphar","Vice Chairman","board","v"]]},
  {id:"abdulaziz_al_zaabi", n:"Abdulaziz Al Zaabi", t:2, p:52, s:"health", roles:[
    ["julphar","Board Member","board","v"]]},
  {id:"olfa_gam", n:"Olfa Gam", t:2, p:52, s:"health", roles:[
    ["julphar","Board Member","board","v"]]},
  {id:"jean_maroun_diab", n:"Jean Maroun Diab", t:2, p:52, s:"health", roles:[
    ["rakmhsu","Board of Trustees Member","board","ns"],
    ["julphar","Board Member","board","v"]]},
  {id:"medhat_mohamed_abouelasrar", n:"Medhat Mohamed Abouelasrar El Gamal", t:2, p:52, s:"health", roles:[
    ["julphar","Board Member","board","v"]]},
  {id:"abboud_bejjani", n:"Abboud Bejjani", t:2, p:52, s:"health", roles:[
    ["julphar","Board Member","board","v"]]},
  {id:"hamody_a_h", n:"Hamody A.H. Al Limy", t:2, p:52, s:"health", roles:[
    ["julphar","Board Member","board","v"]]},
  {id:"basel_ziyadeh", n:"Basel Ziyadeh", t:2, p:60, s:"health", roles:[
    ["julphar_life","Chief Executive Officer","executive","ns"],
    ["julphar","Chief Executive Officer","executive","v"]]},
  {id:"khalid_malkawi", n:"Khalid Malkawi", t:2, p:58, s:"health", roles:[
    ["julphar","Chief Financial Officer","executive","v"]]},
  {id:"ali_qasim", n:"Ali Qasim", t:2, p:58, s:"energy", roles:[
    ["fnrc","Director General","executive","v"]]},
  {id:"majid_rashid_abdullah", n:"Majid Rashid Abdullah Al Owaid Al Dhahani", t:2, p:58, s:"energy", roles:[
    ["fnrc","Deputy Director","executive","v"]]},
  {id:"ishaque_noor", n:"Ishaque Noor", t:2, p:60, s:"conglomerate", roles:[
    ["albatha","Group Managing Director","executive","ns"]]},
  {id:"matthias_kasprowicz", n:"Matthias Kasprowicz", t:2, p:60, s:"conglomerate", roles:[
    ["albatha","Chief Executive Officer - Abu Dhabi Representative Office","executive","ns"]]},
  {id:"abdulaziz_omar_al", n:"Abdulaziz Omar Al Midfa", t:2, p:58, s:"gov", roles:[
    ["sedd","Director of Government Communication Department","executive","v"]]},
  {id:"talib_al_marri", n:"Talib Al Marri", t:2, p:58, s:"gov", roles:[
    ["sharjah_awqaf","Director General","executive","v"]]},
  {id:"salem_sultan_hamad", n:"Salem Sultan Hamad Al Owais Al Shamsi", t:2, p:58, s:"finance", roles:[
    ["rak_finance_dept","Director General","executive","v"]]},
  {id:"sorour_hamad_obaid", n:"Sorour Hamad Obaid Hamad Zouhari", t:2, p:62, s:"gov", roles:[
    ["fujairah_chamber","Chairman","board","v"]]},
  {id:"ahmed_hassen_alyamahi", n:"Ahmed Hassen Alyamahi", t:2, p:62, s:"gov", roles:[
    ["fujairah_chamber","Vice Chairman","board","v"]]},
  {id:"futaim_obaid_alshihi", n:"Futaim Obaid Alshihi", t:2, p:52, s:"gov", roles:[
    ["fujairah_chamber","Treasurer","board","v"]]},
  {id:"ahmed_zaher_almadhani", n:"Ahmed Zaher Almadhani", t:2, p:52, s:"gov", roles:[
    ["fujairah_chamber","Board Member","board","v"]]},
  {id:"khaled_mohamed_jasem", n:"Khaled Mohamed Jasem Mohamed Alrayssi", t:2, p:52, s:"gov", roles:[
    ["fujairah_chamber","Board Member","board","v"]]},
  {id:"tariq_mohamed_alhanaie", n:"Tariq Mohamed Alhanaie", t:2, p:52, s:"gov", roles:[
    ["fujairah_chamber","Board Member","board","v"]]},
  {id:"abdullah_mohamed_aldhanhani", n:"Abdullah Mohamed Aldhanhani", t:2, p:52, s:"gov", roles:[
    ["fujairah_chamber","Board Member","board","v"]]},
  {id:"fayes_saeed_saif", n:"Fayes Saeed Saif Aleter", t:2, p:52, s:"gov", roles:[
    ["fujairah_chamber","Board Member","board","v"]]},
  {id:"abdulla_humaid_almazrouei", n:"Abdulla Humaid Almazrouei", t:2, p:52, s:"education", roles:[
    ["ajman_university","Board of Trustees Member","board","v"]]},
  {id:"saeed_saif_al", n:"Saeed Saif Al Matrooshi", t:2, p:52, s:"education", roles:[
    ["ajman_university","Board of Trustees Member","board","v"]]},
  {id:"amina_abdul_wahid", n:"Amina Abdul Wahid Al Rostamani", t:2, p:52, s:"education", roles:[
    ["ajman_university","Board of Trustees Member","board","v"]]},
  {id:"dalya_al_muthanna", n:"Dalya Al Muthanna", t:2, p:52, s:"education", roles:[
    ["ajman_university","Board of Trustees Member","board","v"]]},
  {id:"rashed_abdulrahman_sultan", n:"Rashed Abdulrahman Sultan Bin Jebran Alsuwaidi", t:2, p:52, s:"education", roles:[
    ["ajman_hr_dept","Director-General, Human Resources Department, Government of Ajman","executive","v"],
    ["ajman_university","Board of Trustees Member","board","v"]]},
  {id:"essam_al_tamimi", n:"Essam Al Tamimi", t:2, p:52, s:"education", roles:[
    ["ajman_university","Board of Trustees Member","board","v"]]},
  {id:"ashraf_hatem", n:"Ashraf Hatem", t:2, p:52, s:"education", roles:[
    ["gulf_medical_univ","Board of Trustees Member","board","v"]]},
  {id:"john_r_raymond", n:"John R. Raymond Sr.", t:2, p:52, s:"education", roles:[
    ["gulf_medical_univ","Board of Trustees Member","board","v"]]},
  {id:"xiao_haipeng", n:"Xiao Haipeng", t:2, p:52, s:"education", roles:[
    ["gulf_medical_univ","Board of Trustees Member","board","v"]]},
  {id:"anil_d_cruz", n:"Anil D'Cruz", t:2, p:52, s:"education", roles:[
    ["gulf_medical_univ","Board of Trustees Member","board","v"]]},
  {id:"manda_venkatramana", n:"Manda Venkatramana", t:2, p:58, s:"education", roles:[
    ["gulf_medical_univ","Chancellor","executive","v"]]},
  {id:"hesham_marei", n:"Hesham Marei", t:2, p:58, s:"education", roles:[
    ["gulf_medical_univ","Acting Vice Chancellor Academics; Dean, College of Dentistry","executive","v"]]},
  {id:"ateeq_abdul_aziz", n:"Ateeq Abdul Aziz Jaka Al Mansouri", t:2, p:52, s:"education", roles:[
    ["aurak","Board of Trustees Member","board","v"]]},
  {id:"winfred_thompson", n:"Winfred Thompson", t:2, p:52, s:"education", roles:[
    ["aurak","Board of Trustees Member","board","v"]]},
  {id:"rashed_iqbal", n:"Rashed Iqbal", t:2, p:52, s:"education", roles:[
    ["rak_ido","Chief Data & Technology Officer","executive","v"],
    ["aurak","Board of Trustees Member","board","v"]]},
  {id:"ayesha_mohammed_abdulla", n:"Ayesha Mohammed Abdulla Yasin", t:2, p:52, s:"education", roles:[
    ["aurak","Board of Trustees Member","board","v"]]},
  {id:"bassam_alameddine", n:"Bassam Alameddine", t:2, p:58, s:"education", roles:[
    ["aurak","President","executive","v"]]},
  {id:"khalid_hussain", n:"Khalid Hussain", t:2, p:58, s:"education", roles:[
    ["aurak","Provost","executive","v"]]},
  {id:"imad_y_hoballah", n:"Imad Y. Hoballah", t:2, p:58, s:"education", roles:[
    ["aurak","Vice President for Institutional Advancement and External Relations","executive","v"]]},
  {id:"mohammed_awad", n:"Mohammed Awad", t:2, p:58, s:"education", roles:[
    ["aurak","Associate Provost for Student Success","executive","v"]]},
  {id:"rachel_matar", n:"Rachel Matar", t:2, p:58, s:"education", roles:[
    ["aurak","Dean of the School of Arts and Sciences","executive","v"]]},
  {id:"tahseen_anwer_arshi", n:"Tahseen Anwer Arshi", t:2, p:58, s:"education", roles:[
    ["aurak","Interim Dean of the School of Business","executive","v"]]},
  {id:"hamed_assaf", n:"Hamed Assaf", t:2, p:58, s:"education", roles:[
    ["aurak","Dean of the School of Engineering and Computing","executive","v"]]},
  {id:"jamal_salim_al", n:"Jamal Salim Al Taraifi", t:2, p:62, s:"education", roles:[
    ["al_qasimia_univ","Chairman of the Board of Trustees and President","board","v"]]},
  {id:"awad_husain_alkhalaf", n:"Awad Husain AlKhalaf", t:2, p:58, s:"education", roles:[
    ["al_qasimia_univ","Chancellor","executive","v"]]},
  {id:"mohamed_obaid_al", n:"Mohamed Obaid Al Shamsi", t:2, p:52, s:"education", roles:[
    ["sharjah_cement","Board Member","board","v"],
    ["invest_bank","Board Member","board","ns"],
    ["al_qasimia_univ","Board of Trustees Member","board","v"]]},
  {id:"aziz_bin_farhan", n:"Aziz Bin Farhan Al Anzi", t:2, p:52, s:"education", roles:[
    ["al_qasimia_univ","Board of Trustees Member","board","v"]]},
  {id:"mohamed_safi_al", n:"Mohamed Safi Al Mosteghanemi", t:2, p:52, s:"education", roles:[
    ["al_qasimia_univ","Board of Trustees Member","board","v"]]},
  {id:"sherzad_abdurrahman_taher", n:"Sherzad Abdurrahman Taher", t:2, p:52, s:"education", roles:[
    ["al_qasimia_univ","Board of Trustees Member","board","v"]]},
  {id:"salem_mohammed_al", n:"Salem Mohammed Al Dubi", t:2, p:52, s:"education", roles:[
    ["al_qasimia_univ","Board of Trustees Member","board","v"]]},
  {id:"saif_bin_mohammed", n:"Saif bin Mohammed bin Butti Al Hamed", t:2, p:62, s:"finance", roles:[
    ["bank_of_sharjah","Deputy Chairman","board","v"]]},
  {id:"arwa_al_owais", n:"Arwa Al Owais", t:2, p:52, s:"finance", roles:[
    ["bank_of_sharjah","Board Member","board","v"]]},
  {id:"talal_al_midfa", n:"Talal Al Midfa", t:2, p:52, s:"finance", roles:[
    ["bank_of_sharjah","Board Member","board","v"]]},
  {id:"abdulaziz_al_hasawi", n:"Abdulaziz Al Hasawi", t:2, p:52, s:"finance", roles:[
    ["bank_of_sharjah","Board Member","board","v"]]},
  {id:"mubarak_al_besharah", n:"Mubarak Al Besharah", t:2, p:52, s:"finance", roles:[
    ["bank_of_sharjah","Board Member","board","v"]]},
  {id:"salem_humeid_al", n:"Salem Humeid Al Ghamai", t:2, p:52, s:"finance", roles:[
    ["bank_of_sharjah","Board Member","board","v"]]},
  {id:"salah_ahmed_abdalla", n:"Salah Ahmed Abdalla Al Noman", t:2, p:52, s:"finance", roles:[
    ["bank_of_sharjah","Board Member","board","v"]]},
  {id:"abdulla_mohamed_al", n:"Abdulla Mohamed Al Fahim", t:2, p:52, s:"finance", roles:[
    ["bank_of_sharjah","Board Member","board","v"]]},
  {id:"amer_abdulaziz_khansaheb", n:"Amer Abdulaziz Khansaheb", t:2, p:52, s:"finance", roles:[
    ["bank_of_sharjah","Board Member","board","v"]]},
  {id:"mohammed_bin_faisal", n:"Mohammed Bin Faisal Bin Sultan Al Qassimi", t:2, p:62, s:"finance", roles:[
    ["uab","Chairman","board","v"]]},
  {id:"omar_hussain_alfardan", n:"Omar Hussain Alfardan", t:2, p:62, s:"finance", roles:[
    ["uab","Vice Chairman","board","v"]]},
  {id:"abdullah_bin_ali", n:"Abdullah Bin Ali Bin Jabor Al Thani", t:2, p:52, s:"finance", roles:[
    ["uab","Board Member","board","v"]]},
  {id:"ahmed_mohamad_bakheet", n:"Ahmed Mohamad Bakheet Khalfan", t:2, p:52, s:"finance", roles:[
    ["uab","Board Member","board","v"]]},
  {id:"fahad_abdulrahman_badar", n:"Fahad Abdulrahman Badar", t:2, p:52, s:"finance", roles:[
    ["uab","Board Member","board","v"]]},
  {id:"stephen_moss", n:"Stephen Moss", t:2, p:52, s:"finance", roles:[
    ["uab","Board Member","board","v"]]},
  {id:"saeed_mohammed_al", n:"Saeed Mohammed Al Raqbani", t:2, p:62, s:"education", roles:[
    ["univ_of_fujairah","Vice Chairman of the Board of Trustees","board","v"]]},
  {id:"sulaiman_al_jassim", n:"Sulaiman Al Jassim", t:2, p:58, s:"education", roles:[
    ["univ_of_fujairah","President","executive","ns"]]},
  {id:"mohammed_obaid_al", n:"Mohammed Obaid Al Kaabi", t:2, p:62, s:"gov", roles:[
    ["sharjah_courts","Chairman of the Judicial Department","board","ns"]]},
  {id:"faisal_bin_ali", n:"Faisal bin Ali bin Abdullah Al Mualla", t:2, p:58, s:"gov", roles:[
    ["sharjah_courts","Secretary-General of the Judicial Council","executive","ns"]]},
  {id:"ahmed_al_mulla", n:"Ahmed Al Mulla", t:2, p:58, s:"gov", roles:[
    ["sharjah_courts","President of the Court of Cassation","executive","ns"]]},
  {id:"salama_al_ketbi", n:"Salama Al Ketbi", t:2, p:46, s:"gov", roles:[
    ["sharjah_courts","Head of the Inquisition Courts","executive","ns"]]},
  {id:"saeed_ali_bahbouh", n:"Saeed Ali Bahbouh", t:2, p:58, s:"gov", roles:[
    ["sharjah_courts","President of the Courts of Appeal","executive","ns"]]},
  {id:"omar_al_ghoul", n:"Omar Al Ghoul", t:2, p:58, s:"gov", roles:[
    ["sharjah_courts","President of the Courts of First Instance","executive","ns"]]},
  {id:"shanavas_mohammed", n:"Shanavas Mohammed", t:2, p:58, s:"health", roles:[
    ["rak_hospital","Chief Financial Officer","executive","v"]]},
  {id:"sheikh_majid_al", n:"Sheikh Majid Al Mualla", t:2, p:52, s:"comm", roles:[
    ["uaq_blue_economy","Chairman, Higher Committee of the Sustainable Blue Economy Strategy","board","v"],
    ["uaq_tourism_dept","Chairman","board","v"],
    ["sba","Board Member","board","v"]]},
  {id:"abdulaziz_taryam", n:"Abdulaziz Taryam", t:2, p:52, s:"comm", roles:[
    ["sba","Board Member","board","v"]]},
  {id:"rashid_al_kous", n:"Rashid Al Kous", t:2, p:52, s:"comm", roles:[
    ["sba","Board Member","board","v"]]},
  {id:"marwa_al_aqroubi", n:"Marwa Al Aqroubi", t:2, p:52, s:"comm", roles:[
    ["sba","Board Member","board","v"]]},
  {id:"abdulaziz_al_musallam", n:"Abdulaziz Al Musallam", t:2, p:52, s:"comm", roles:[
    ["sih","Chairman","board","v"],
    ["sba","Board Member","board","v"]]},
  {id:"john_ingram", n:"John Ingram", t:2, p:52, s:"comm", roles:[
    ["sba","Board Member","board","v"]]},
  {id:"youngsuk_chi", n:"Youngsuk Chi", t:2, p:52, s:"comm", roles:[
    ["sba","Board Member","board","v"]]},
  {id:"markus_dohle", n:"Markus Dohle", t:2, p:52, s:"comm", roles:[
    ["sba","Board Member","board","v"]]},
  {id:"gaurav_shrinagesh", n:"Gaurav Shrinagesh", t:2, p:52, s:"comm", roles:[
    ["sba","Board Member","board","v"]]},
  {id:"sheikh_salem_bin_b", n:"Sheikh Salem bin Mohammed Al Qasimi", t:2, p:52, s:"gov", roles:[
    ["sctda","Director","board","v"]]},
  {id:"ziad_el_khoury", n:"Ziad El Khoury", t:2, p:58, s:"realestate", roles:[
    ["al_hamra","Vice President and Head of Hospitality","executive","v"]]},
  {id:"ahmed_zaki", n:"Ahmed Zaki", t:2, p:58, s:"realestate", roles:[
    ["al_hamra","Senior Vice President - Legal Affairs","executive","v"]]},
  {id:"maher_aboud", n:"Maher Aboud", t:2, p:60, s:"conglomerate", roles:[
    ["ghassan_aboud_grp","Group Chief Executive Officer","executive","v"]]},
  {id:"ahmad_aboud", n:"Ahmad Aboud", t:2, p:58, s:"conglomerate", roles:[
    ["ghassan_aboud_grp","Group Chief Financial Officer","executive","v"]]},
  {id:"nicole_claudia_deumens", n:"Nicole Claudia Deumens", t:2, p:58, s:"conglomerate", roles:[
    ["ghassan_aboud_grp","Chief Marketing Officer","executive","v"]]},
  {id:"olivier_leblan", n:"Olivier Leblan", t:2, p:58, s:"conglomerate", roles:[
    ["ghassan_aboud_grp","Chief Digital & Technology Officer","executive","v"]]},
  {id:"joud_aboud", n:"Joud Aboud", t:2, p:58, s:"conglomerate", roles:[
    ["ghassan_aboud_grp","Executive Vice President - Strategy and Corporate Affairs","executive","v"]]},
  {id:"hesham_al_barbary", n:"Hesham Al Barbary", t:2, p:58, s:"conglomerate", roles:[
    ["ghassan_aboud_grp","Group Legal Counsel","executive","v"]]},
  {id:"parul_jain_mishra", n:"Parul Jain Mishra", t:2, p:58, s:"conglomerate", roles:[
    ["ghassan_aboud_grp","HR Director - People & Culture","executive","v"]]},
  {id:"saud_abbasi", n:"Saud Abbasi", t:2, p:60, s:"conglomerate", roles:[
    ["ghassan_aboud_grp","Chief Executive Officer - Emerging Markets","executive","v"]]},
  {id:"sheikh_dr_rashed", n:"Sheikh Dr. Rashed bin Hamad Al Sharqi", t:2, p:62, s:"energy", roles:[
    ["fujoilzone","Deputy Chairman","board","ns"]]},
  {id:"sheikh_mohammed_bin_b_b_b", n:"Sheikh Mohammed bin Kayed Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["rak_ded","Chairman","board","v"]]},
  {id:"abdelaziz_mohamed_aljarwan", n:"Abdelaziz Mohamed Aljarwan", t:2, p:58, s:"gov", roles:[
    ["srta","Director of Transport Affairs","executive","v"]]},
  {id:"sulaiman_abdelrahman_al", n:"Sulaiman Abdelrahman Al Hajri", t:2, p:58, s:"gov", roles:[
    ["srta","Director of the Authority for Road Affairs","executive","v"]]},
  {id:"sheikh_ahmed_bin_b_b", n:"Sheikh Ahmed bin Ibrahim bin Ahmed Al Mualla", t:2, p:58, s:"gov", roles:[
    ["uaq_ded","Director-General","executive","v"]]},
  {id:"sheikh_dr_mohamed", n:"Sheikh Dr. Mohamed bin Saleh Mohamed Alsharqi", t:2, p:62, s:"conglomerate", roles:[
    ["fujairah_national","Vice Chairman","board","v"]]},
  {id:"sheikh_sultan_bin_b", n:"Sheikh Sultan bin Saleh Mohamed Alsharqi", t:2, p:62, s:"conglomerate", roles:[
    ["fujairah_national","Vice Chairman","board","v"]]},
  {id:"sheikh_hamad_bin", n:"Sheikh Hamad bin Saleh Mohamed Alsharqi", t:2, p:62, s:"conglomerate", roles:[
    ["fujairah_national","Vice Chairman","board","v"]]},
  {id:"mohamed_ahmed_al", n:"Mohamed Ahmed Al-Moathen", t:2, p:52, s:"conglomerate", roles:[
    ["fujairah_national","Member of the Board","board","v"]]},
  {id:"sami_jamil_al", n:"Sami Jamil Al-Baghdadi", t:2, p:52, s:"conglomerate", roles:[
    ["fujairah_national","Member of the Board","board","v"]]},
  {id:"johnson_m_george", n:"Johnson M. George", t:2, p:46, s:"gov", roles:[
    ["uaqftz","General Manager","executive","v"]]},
  {id:"sheikh_mansoor_bin", n:"Sheikh Mansoor bin Ibrahim Al Mualla", t:2, p:52, s:"gov", roles:[
    ["uaqftz","Executive Director","board","v"]]},
  {id:"youssef_mohamed_ismail", n:"Youssef Mohamed Ismail", t:2, p:62, s:"gov", roles:[
    ["rak_chamber","First Vice Chairman","board","v"]]},
  {id:"neha_thomas", n:"Neha Thomas", t:2, p:58, s:"gov", roles:[
    ["afz","Marketing Director (Free Zones Authority of Ajman incl. AFZ/Ajman Media City/Al Zorah FZ)","executive","ns"]]},
  {id:"saif_ahmed_musabah", n:"Saif Ahmed Musabah Al Suwaidi", t:2, p:58, s:"gov", roles:[
    ["ajman_ded","Director-General, Ajman Department of Economic Development","executive","v"]]},
  {id:"mohammed_hassan_khalaf", n:"Mohammed Hassan Khalaf", t:2, p:58, s:"comm", roles:[
    ["sharjah_broadcasting","Director-General","executive","ns"]]},
  {id:"salem_ali_al_b", n:"Salem Ali Al Ghaithi", t:2, p:58, s:"comm", roles:[
    ["sharjah_broadcasting","Director","executive","ns"]]},
  {id:"ashok_goel", n:"Ashok Goel", t:2, p:62, s:"energy", roles:[
    ["gulf_petrochem","Chairman","board","ns"]]},
  {id:"sudhir_goyel", n:"Sudhir Goyel", t:2, p:60, s:"energy", roles:[
    ["gulf_petrochem","Managing Director","executive","ns"]]},
  {id:"nishant_dighe", n:"Nishant Dighe", t:2, p:60, s:"energy", roles:[
    ["rakpa","Chief Executive Officer (interim, 2018)","executive","v","former:until 2018"],
    ["rak_gas","Chief Executive Officer","executive","ns"]]},
  {id:"hessa_abdullah_humaid", n:"Hessa Abdullah Humaid Al Shamsi", t:2, p:58, s:"gov", roles:[
    ["epaa","Director","executive","v"]]},
  {id:"mohamed_el_kaddour", n:"Mohamed El Kaddour", t:2, p:58, s:"industry", roles:[
    ["al_bahar","Vice President - Energy & Transportation","executive","v"]]},
  {id:"edris_al_rafi", n:"Edris Al Rafi", t:2, p:60, s:"finance", roles:[
    ["invest_bank","Chief Executive Officer","executive","v"]]},
  {id:"vijay_kumar_somani", n:"Vijay Kumar Somani", t:2, p:60, s:"materials", roles:[
    ["union_cement","Managing Director","executive","v"]]},
  {id:"mohammed_hasan_al", n:"Mohammed Hasan Al Shehhi", t:2, p:46, s:"materials", roles:[
    ["union_cement","Head of Corporate Affairs","executive","v"]]},
  {id:"sheikh_omar_saqer", n:"Sheikh Omar Saqer Khaled Humaid Alqasimi", t:2, p:62, s:"materials", roles:[
    ["gulf_cement","Chairman","board","v"]]},
  {id:"husam_mohammed_el", n:"Husam Mohammed El-Sayed Hussein", t:2, p:62, s:"materials", roles:[
    ["gulf_cement","Vice Chairman","board","v"]]},
  {id:"jose_b_sena", n:"Jose B. Sena", t:2, p:60, s:"materials", roles:[
    ["gulf_cement","Chief Executive Officer, Managing Director & Member of the Board","board","v"]]},
  {id:"dirk_beese", n:"Dirk Beese", t:2, p:52, s:"materials", roles:[
    ["gulf_cement","Board Member","board","v"]]},
  {id:"benedetta_buzzi", n:"Benedetta Buzzi", t:2, p:52, s:"materials", roles:[
    ["gulf_cement","Board Member","board","v"]]},
  {id:"esmaeel_hasan_esmaeel", n:"Esmaeel Hasan Esmaeel Mohammed Alblooshi", t:2, p:52, s:"materials", roles:[
    ["gulf_cement","Board Member","board","v"]]},
  {id:"aarefa_saleh_hareb", n:"Aarefa Saleh Hareb Alflahi", t:2, p:52, s:"materials", roles:[
    ["gulf_cement","Board Member","board","v"]]},
  {id:"mohammed_ahmed_a", n:"Mohammed Ahmed A. E. Ebrahimouh Al Shehhi", t:2, p:58, s:"materials", roles:[
    ["gulf_cement","Vice President","executive","v"]]},
  {id:"johann_nieschwietz", n:"Johann Nieschwietz", t:2, p:58, s:"materials", roles:[
    ["gulf_cement","Senior Vice President – Technical Operations","executive","v"]]},
  {id:"jose_de_moya", n:"Jose De Moya", t:2, p:46, s:"materials", roles:[
    ["gulf_cement","Head of Commercial & Optimization","executive","v"]]},
  {id:"shahzad_alam_qureshi", n:"Shahzad Alam Qureshi", t:2, p:58, s:"materials", roles:[
    ["gulf_cement","Chief Financial Officer","executive","v"]]},
  {id:"ashraf_abdul_jabbar", n:"Ashraf Abdul Jabbar Ahmad", t:2, p:46, s:"materials", roles:[
    ["gulf_cement","Head of Procurement Department","executive","v"]]},
  {id:"k_p_basheer", n:"K.P. Basheer", t:2, p:62, s:"consumer_stap", roles:[
    ["nesto","Founder and Chairman","board","v"]]},
  {id:"siddique_palollathil", n:"Siddique Palollathil", t:2, p:60, s:"consumer_stap", roles:[
    ["nesto","Managing Director","executive","v"]]},
  {id:"k_p_jamal", n:"K.P. Jamal", t:2, p:60, s:"consumer_stap", roles:[
    ["nesto","Managing Director","executive","v"]]},
  {id:"nawas_basheer", n:"Nawas Basheer", t:2, p:52, s:"consumer_stap", roles:[
    ["nesto","Director","board","v"]]},
  {id:"noufal_kp", n:"Noufal KP", t:2, p:52, s:"consumer_stap", roles:[
    ["nesto","Director","board","v"]]},
  {id:"athif_kp", n:"Athif KP", t:2, p:52, s:"consumer_stap", roles:[
    ["nesto","Director","board","v"]]},
  {id:"fayiz_basheer", n:"Fayiz Basheer", t:2, p:52, s:"consumer_stap", roles:[
    ["nesto","Director","board","v"]]},
  {id:"saeed_al_samahi", n:"Saeed Al Samahi", t:2, p:58, s:"gov", roles:[
    ["fujairah_tourism","Director General","executive","v"]]},
  {id:"salem_abdullah_al", n:"Salem Abdullah Al Afkham", t:2, p:58, s:"energy", roles:[
    ["fujoilzone","Director of Fujairah Oil Industry Zone","executive","ns"]]},
  {id:"abdul_rahman_mohammad", n:"Abdul Rahman Mohammad Ali Al Shayeb Al Naqbi", t:2, p:58, s:"gov", roles:[
    ["rak_ded","Director General of RAK Department of Economic Development","executive","v"]]},
  {id:"munther_bin_shekar", n:"Munther bin Shekar Al Zaabi", t:2, p:58, s:"gov", roles:[
    ["rak_municipality","Director General of Ras Al Khaimah Municipality","executive","v"]]},
  {id:"amal_ahmed_al", n:"Amal Ahmed Al Qatari Al Suwaidi", t:2, p:58, s:"health", roles:[
    ["sharjah_health_auth","Director of Sharjah Health Authority (Vice President)","executive","v"]]},
  {id:"marwan_ahmed_al", n:"Marwan Ahmed Al Ali", t:2, p:58, s:"finance", roles:[
    ["ajman_dof","Director-General","executive","v"]]},
  {id:"naser_al_bustami", n:"Naser Al Bustami", t:2, p:60, s:"materials", roles:[
    ["stevin_rock","Board Director and Chief Executive Officer - Stevin Rock","executive","ns"]]},
  {id:"leila_mechbal", n:"Leila Mechbal", t:2, p:58, s:"industry", roles:[
    ["air_arabia_maroc","Directrice Générale (CEO)","executive","ns"]]},
  {id:"mohamed_hassan_bensalah", n:"Mohamed Hassan Bensalah", t:2, p:62, s:"industry", roles:[
    ["air_arabia_maroc","Président (Chairman) - Holmarcom Group / Air Arabia Maroc","board","ns"]]},
  {id:"ibrahim_sayegh", n:"Ibrahim Sayegh", t:2, p:62, s:"materials", roles:[
    ["national_paints","Chairman of the NP Group and Technical Director","board","ns"]]},
  {id:"samer_sayegh", n:"Samer Sayegh", t:2, p:62, s:"materials", roles:[
    ["national_paints","Vice Chairman of the NP Group / Managing Director","executive","ns"]]},
  {id:"khalid_abdullah_taryam", n:"Khalid Abdullah Taryam", t:2, p:62, s:"comm", roles:[
    ["dar_al_khaleej","Chairman of the Board of Directors","board","v"]]},
  {id:"raed_barqawi", n:"Raed Barqawi", t:2, p:58, s:"comm", roles:[
    ["dar_al_khaleej","Executive Editor-in-Chief of Al Khaleej newspaper","executive","v"]]},
  {id:"claude_peiffer", n:"Claude Peiffer", t:2, p:60, s:"materials", roles:[
    ["rak_porcelain","Managing Director, RAK Porcelain Europe","executive","ns"]]},
  {id:"natasha_ridge", n:"Natasha Ridge", t:2, p:58, s:"gov", roles:[
    ["al_qasimi_fdn","Executive Director","executive","ns"]]},
  {id:"salem_ali_al_b_b", n:"Salem Ali Al Muhairi", t:2, p:62, s:"gov", roles:[
    ["sharjah_municipality","Chairman of Sharjah Municipal Council","board","v"]]},
  {id:"abdullah_bin_hamouda", n:"Abdullah bin Hamouda Al Ketbi", t:2, p:62, s:"gov", roles:[
    ["sharjah_municipality","Vice Chairman of Sharjah Municipal Council","board","ns"]]},
  {id:"ali_saeed_al_b", n:"Ali Saeed Al Ketbi", t:2, p:58, s:"gov", roles:[
    ["sharjah_municipality","Secretary-General of Sharjah Municipal Council","executive","ns"]]},
  {id:"salem_bin_sultan", n:"Salem bin Sultan Al Qasimi", t:2, p:62, s:"industry", roles:[
    ["rak_civil_aviation","Chairman","board","v"],
    ["rak_airport","Chairman","board","ns"]]},
  {id:"ciro_iorio", n:"Ciro Iorio", t:2, p:52, s:"industry", roles:[
    ["rak_airport","Board Member","board","ns"]]},
  {id:"aditya_ghosh", n:"Aditya Ghosh", t:2, p:52, s:"industry", roles:[
    ["rak_airport","Independent Director","board","ns"]]},
  {id:"manish_seth", n:"Manish Seth", t:2, p:60, s:"industry", roles:[
    ["rak_airport","Chief Executive Officer","executive","ns"]]},
  {id:"ram_buxani", n:"Ram Buxani", t:2, p:62, s:"education", roles:[
    ["skyline_univ","Chairman, Board of Trustees","board","ns"]]},
  {id:"kamal_puri", n:"Kamal Puri", t:2, p:52, s:"education", roles:[
    ["skyline_univ","Board Member (Ex-Officio)","board","ns"]]},
  {id:"nitin_anand", n:"Nitin Anand", t:2, p:52, s:"education", roles:[
    ["skyline_univ","Board Member (Ex-Officio)","board","ns"]]},
  {id:"ghanem_al_hajri", n:"Ghanem Al Hajri", t:2, p:52, s:"education", roles:[
    ["skyline_univ","Board of Trustees Member","board","ns"]]},
  {id:"mouza_ghubash", n:"Mouza Ghubash", t:2, p:52, s:"education", roles:[
    ["skyline_univ","Board of Trustees Member","board","ns"]]},
  {id:"ibrahim_barakeh", n:"Ibrahim Barakeh", t:2, p:52, s:"education", roles:[
    ["skyline_univ","Board of Trustees Member","board","ns"]]},
  {id:"blake_faulkner", n:"Blake Faulkner", t:2, p:52, s:"education", roles:[
    ["skyline_univ","Board of Trustees Member","board","ns"]]},
  {id:"amit_nayak", n:"Amit Nayak", t:2, p:52, s:"education", roles:[
    ["skyline_univ","Board of Trustees Member","board","ns"]]},
  {id:"fatima_ghulam_murad", n:"Fatima Ghulam Murad Al Blooshi", t:2, p:52, s:"education", roles:[
    ["skyline_univ","Board of Trustees Member","board","ns"]]},
  {id:"mohammad_in_airat", n:"Mohammad In'airat", t:2, p:58, s:"education", roles:[
    ["skyline_univ","Vice Chancellor","executive","ns"]]},
  {id:"sheikh_omar_saqr", n:"Sheikh Omar Saqr Khaled Al Qasimi", t:2, p:62, s:"finance", roles:[
    ["gulf_cement","Chairman","board","v"],
    ["raknic","Chairman (Independent, Non-Executive)","board","ns"]]},
  {id:"sheikh_faisal_bin", n:"Sheikh Faisal bin Khalid Sultan Al Qasimi", t:2, p:62, s:"finance", roles:[
    ["al_buhaira_ins","Chairman","board","ns"]]},
  {id:"sheikh_ahmed_bin_b_b_b", n:"Sheikh Ahmed bin Abdulla bin Mohammed Ali Al Thani", t:2, p:52, s:"finance", roles:[
    ["al_buhaira_ins","Board Member","board","ns"]]},
  {id:"sheikh_saoud_nasser", n:"Sheikh Saoud Nasser Rashid Abdulaziz Almoalla", t:2, p:52, s:"finance", roles:[
    ["al_buhaira_ins","Board Member","board","ns"]]},
  {id:"rashid_ali_rashid", n:"Rashid Ali Rashid Dimas Al Suwaidi", t:2, p:52, s:"finance", roles:[
    ["al_buhaira_ins","Board Member","board","ns"]]},
  {id:"salem_abdulla_salem", n:"Salem Abdulla Salem Alhosani", t:2, p:52, s:"finance", roles:[
    ["al_buhaira_ins","Board Member","board","ns"]]},
  {id:"abdulla_mohamed_salih", n:"Abdulla Mohamed Salih Al Zarooni", t:2, p:52, s:"finance", roles:[
    ["nbq","Independent Non-Executive Director","board","ns"],
    ["al_buhaira_ins","Board Member","board","ns"]]},
  {id:"noura_mahmoud_mohamed", n:"Noura Mahmoud Mohamed Al-Ali", t:2, p:52, s:"finance", roles:[
    ["al_buhaira_ins","Board Member","board","ns"]]},
  {id:"nader_t_qaddumi", n:"Nader T. Qaddumi", t:2, p:46, s:"finance", roles:[
    ["al_buhaira_ins","General Manager","executive","ns"]]},
  {id:"amel_ahmed_sultan", n:"Amel Ahmed Sultan Alqatari Alsuwaidi", t:2, p:52, s:"health", roles:[
    ["univ_hosp_sharjah","Vice President of the Board","board","ns"]]},
  {id:"qutayba_hamid", n:"Qutayba Hamid", t:2, p:52, s:"health", roles:[
    ["univ_hosp_sharjah","Board of Trustees Member","board","ns"]]},
  {id:"khalifa_mohamed_ibrahim", n:"Khalifa Mohamed Ibrahim Alsaman Alnuaimi", t:2, p:60, s:"health", roles:[
    ["univ_hosp_sharjah","Chief Executive Officer","executive","ns"]]},
  {id:"hakam_yaseen", n:"Hakam Yaseen", t:2, p:58, s:"health", roles:[
    ["univ_hosp_sharjah","Medical Director","executive","ns"]]},
  {id:"hashim_el_faki", n:"Hashim El Faki Abd Allah Ahmed", t:2, p:58, s:"health", roles:[
    ["univ_hosp_sharjah","Legal Manager & Board Secretary","executive","ns"]]},
  {id:"yasser_al_nuaimi", n:"Yasser Al Nuaimi", t:2, p:52, s:"education", roles:[
    ["rakmhsu","Board of Trustees Member","board","ns"]]},
  {id:"steven_reissig", n:"Steven Reissig", t:2, p:52, s:"education", roles:[
    ["rakmhsu","Board of Trustees Member","board","ns"]]},
  {id:"ismail_ibrahim_ali", n:"Ismail Ibrahim Ali Matalka", t:2, p:58, s:"education", roles:[
    ["rakmhsu","President","executive","ns"]]},
  {id:"abdulrahman_al_nuaimi", n:"Abdulrahman Al Nuaimi", t:2, p:62, s:"gov", roles:[
    ["ajman_municipality","Director General, Deputy Chairman of the Board","executive","ns"]]},
  {id:"chris_wood", n:"Chris Wood", t:2, p:60, s:"energy", roles:[
    ["rak_gas","Chief Executive Officer","executive","v"]]},
  {id:"george_saad", n:"George Saad", t:2, p:60, s:"realestate", roles:[
    ["al_zorah_dev","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_ibrahim_obaid", n:"Ahmed Ibrahim Obaid Ali Al Ali", t:2, p:58, s:"gov", roles:[
    ["uaq_municipality","Director-General","executive","v"]]},
  {id:"rashid_abdullah_al", n:"Rashid Abdullah Al Obad", t:2, p:58, s:"gov", roles:[
    ["shams","Director-General of Sharjah Media City - Free Zone Authority (Shams)","executive","v"]]},
  {id:"rashid_sahoo", n:"Rashid Sahoo", t:2, p:58, s:"gov", roles:[
    ["shams","Director of Operations","executive","v"]]},
  {id:"mohab_mazen", n:"Mohab Mazen", t:2, p:58, s:"gov", roles:[
    ["shams","Director Marketing & Communication","executive","v"]]},
  {id:"fagr_kassim_ali", n:"Fagr Kassim Ali", t:2, p:58, s:"gov", roles:[
    ["shams","Advisor Media Sector Development","executive","ns"]]},
  {id:"ahmed_mohamed_al", n:"Ahmed Mohamed Al Khatri", t:2, p:58, s:"gov", roles:[
    ["rak_courts","President","executive","v"]]},
  {id:"mohamed_talaat_abouelmakarem", n:"Mohamed Talaat Abouelmakarem Abouzeid", t:2, p:58, s:"gov", roles:[
    ["rak_courts","Acting President - Cassation Court","executive","v"]]},
  {id:"mansour_al_hassani", n:"Mansour Al Hassani", t:2, p:58, s:"gov", roles:[
    ["spc_free_zone","Acting Director","executive","v"]]},
  {id:"ahmed_bin_ali", n:"Ahmed bin Ali Al Sayegh", t:2, p:62, s:"health", roles:[
    ["emirates_health_svcs","Chairman","board","v"]]},
  {id:"yousif_mohammed_al_b", n:"Yousif Mohammed Al Serkal", t:2, p:62, s:"health", roles:[
    ["emirates_health_svcs","Deputy Chairman and Managing Director","board","v"]]},
  {id:"sheikh_maktoum_butti", n:"Sheikh Maktoum Butti Suhail Butti Al Maktoum", t:2, p:52, s:"health", roles:[
    ["emirates_health_svcs","Board Member","board","v"]]},
  {id:"aisha_mohammed_abdullah", n:"Aisha Mohammed Abdullah Yaseen", t:2, p:52, s:"health", roles:[
    ["emirates_health_svcs","Board Member","board","v"]]},
  {id:"mohammed_omar_karim", n:"Mohammed Omar Karim", t:2, p:52, s:"health", roles:[
    ["emirates_health_svcs","Board Member","board","v"]]},
  {id:"aref_al_nourani", n:"Aref Al Nourani", t:2, p:58, s:"health", roles:[
    ["al_qassimi_hospital","Director","executive","v"]]},
  {id:"mariam_majid_saeed", n:"Mariam Majid Saeed Al Shamsi", t:2, p:62, s:"gov", roles:[
    ["sharjah_social_svcs","Chairperson","board","v"]]},
  {id:"sheikh_khalid_bin_b_b", n:"Sheikh Khalid Bin Isam Bin Saqer Al Qassimi", t:2, p:62, s:"industry", roles:[
    ["sharjah_department_of","Chairman","board","v"]]},
  {id:"sheikh_sultan_bin_b_b", n:"Sheikh Sultan Bin Abdullah Althani", t:2, p:58, s:"industry", roles:[
    ["sharjah_department_of","Director","executive","v"]]},
  {id:"nasser_al_yamahi", n:"Nasser Al Yamahi", t:2, p:58, s:"comm", roles:[
    ["fujairah_culture_media","Director-General","executive","v"]]},
  {id:"sheikh_faisal_bin_b", n:"Sheikh Faisal bin Saud Al Qasimi", t:2, p:58, s:"gov", roles:[
    ["sharjah_airport_auth","Director of the Sharjah Airport Authority","executive","v"]]},
  {id:"sheikh_mohammed_bin_b_b_b_b", n:"Sheikh Mohammed bin Abdullah Al Nuaimi", t:2, p:62, s:"gov", roles:[
    ["city_univ_ajman","Vice Chairman of the Board of Trustees","board","ns"],
    ["ajman_ports_customs","Chairman","board","v"]]},
  {id:"sheikh_sultan_bin_b_b_b", n:"Sheikh Sultan bin Mohammed Al Nuaimi", t:2, p:58, s:"gov", roles:[
    ["ajman_ports_customs","Director-General","executive","v"]]},
  {id:"esmail_al_baloushi", n:"Esmail Al Baloushi", t:2, p:46, s:"industry", roles:[
    ["fujairah_airport","General Manager","executive","v"]]},
  {id:"faisal_bin_khalid", n:"Faisal bin Khalid bin Sultan Al Qassimi", t:2, p:62, s:"health", roles:[
    ["gulf_medical_projects","Chairman","board","ns"]]},
  {id:"majid_bin_faisal", n:"Majid bin Faisal Khalid Al Qassimi", t:2, p:60, s:"health", roles:[
    ["gulf_medical_projects","Managing Director","executive","ns"]]},
  {id:"arif_al_nourani", n:"Arif Al Nourani", t:2, p:58, s:"health", roles:[
    ["al_qassimi_hospital","Executive Director and Head of the Heart Centre","executive","ns"]]},
  {id:"sheikh_faisal_bin_b_b", n:"Sheikh Faisal bin Saoud Al Qassimi", t:2, p:52, s:"gov", roles:[
    ["sharjah_airport_auth","Director","board","v"]]},
  {id:"salah_abdul_rahman", n:"Salah Abdul Rahman Bukhatir", t:2, p:62, s:"conglomerate", roles:[
    ["beam_education","Chairman and Chief Executive Officer","executive","v"],
    ["bukhatir","Chairman","board","v"]]},
  {id:"waleed_abdul_rahman", n:"Waleed Abdul Rahman Bukhatir", t:2, p:52, s:"conglomerate", roles:[
    ["bukhatir","Board Member","board","v"]]},
  {id:"khalaf_abdul_rahman", n:"Khalaf Abdul Rahman Bukhatir", t:2, p:52, s:"conglomerate", roles:[
    ["bukhatir","Board Member","board","v"]]},
  {id:"abdul_rahman_bukhatir", n:"Abdul Rahman Bukhatir", t:2, p:52, s:"conglomerate", roles:[
    ["bukhatir","Founder and President","board","v"]]},
  {id:"ayman_ahmed", n:"Ayman Ahmed", t:2, p:58, s:"conglomerate", roles:[
    ["conmix","Chief Executive Officer - Industries Trading & Services Sectors","executive","v"],
    ["bukhatir","CEO, Industries, Trading and Services Sectors","executive","v"]]},
  {id:"omran_abdullah_omran", n:"Omran Abdullah Omran Taryam", t:2, p:62, s:"finance", roles:[
    ["invest_bank","Vice Chairman","board","ns"]]},
  {id:"ummer_mohamed_said", n:"Ummer Mohamed Said Biran Ummer", t:2, p:52, s:"finance", roles:[
    ["invest_bank","Board Member","board","ns"]]},
  {id:"abdullah_ibrahim_abdullah", n:"Abdullah Ibrahim Abdullah Deaifis Almeheiri", t:2, p:52, s:"finance", roles:[
    ["invest_bank","Board Member","board","ns"]]},
  {id:"halima_humaid_ali", n:"Halima Humaid Ali Al Owais", t:2, p:52, s:"finance", roles:[
    ["scci","Board Member","board","v"],
    ["invest_bank","Board Member","board","ns"]]},
  {id:"farooque_ahmed_abdul", n:"Farooque Ahmed Abdul Qaiyum Tungekar", t:2, p:52, s:"finance", roles:[
    ["invest_bank","Board Member","board","ns"]]},
  {id:"mohammed_abdulla_mohammed", n:"Mohammed Abdulla Mohammed Rashed Al Nauimi", t:2, p:52, s:"finance", roles:[
    ["invest_bank","Board Member","board","ns"]]},
  {id:"abdullah_mubarak_bin", n:"Abdullah Mubarak bin Amir", t:2, p:58, s:"gov", roles:[
    ["shjpolice","Commander-in-Chief","executive","v"]]},
  {id:"manan_goel", n:"Manan Goel", t:2, p:58, s:"energy", roles:[
    ["gulf_petrochem","Group Director (Refinery Division)","executive","ns"]]},
  {id:"prerit_goel", n:"Prerit Goel", t:2, p:58, s:"energy", roles:[
    ["gulf_petrochem","Group Director","executive","ns"]]},
  {id:"thangapandian_srinivasalu", n:"Thangapandian Srinivasalu", t:2, p:58, s:"energy", roles:[
    ["gulf_petrochem","Executive Director","executive","ns"]]},
  {id:"brij_mohan_bansal", n:"Brij Mohan Bansal", t:2, p:52, s:"energy", roles:[
    ["gulf_petrochem","Strategic Advisor to the Board","board","ns"]]},
  {id:"omar_bin_saqer", n:"Omar bin Saqer bin Khaled Al Qassimi", t:2, p:62, s:"finance", roles:[
    ["raknic","Chairman","board","ns"]]},
  {id:"ahmad_issa_ahmad", n:"Ahmad Issa Ahmad Al Naim", t:2, p:62, s:"finance", roles:[
    ["raknic","Deputy Chairman","board","ns"]]},
  {id:"arifa_al_falahy", n:"Arifa Al Falahy", t:2, p:52, s:"finance", roles:[
    ["raknic","Board Member","board","ns"]]},
  {id:"safwan_ghaleb", n:"Safwan Ghaleb", t:2, p:52, s:"finance", roles:[
    ["raknic","Board Member","board","ns"]]},
  {id:"bernhard_schluep", n:"Bernhard Schluep", t:2, p:52, s:"finance", roles:[
    ["raknic","Board Member","board","ns"]]},
  {id:"mohamed_jaffer_nini", n:"Mohamed Jaffer Nini", t:2, p:52, s:"finance", roles:[
    ["raknic","Board Member","board","ns"]]},
  {id:"sanjeev_badyal", n:"Sanjeev Badyal", t:2, p:60, s:"finance", roles:[
    ["raknic","Acting Chief Executive Officer","executive","ns"]]},
  {id:"sheikh_sultan_bin_b_b_b_b", n:"Sheikh Sultan bin Abdullah Al Nuaimi", t:2, p:58, s:"gov", roles:[
    ["ajman_police","Commander-in-Chief, Ajman Police","executive","ns"]]},
  {id:"sultan_khalifa_al", n:"Sultan Khalifa Al Mheiri", t:2, p:58, s:"gov", roles:[
    ["ajman_police","Deputy Commander-in-Chief, Ajman Police","executive","ns"]]},
  {id:"rashed_rashed_al", n:"Rashed Rashed Al Mehrzi", t:2, p:46, s:"gov", roles:[
    ["rak_customs","General Manager, RAK Customs Department","executive","v"]]},
  {id:"abdul_aziz_abdullah", n:"Abdul Aziz Abdullah Al Zaabi", t:2, p:62, s:"realestate", roles:[
    ["rak_properties","Chairman","board","v"]]},
  {id:"sheikh_ahmed_omar", n:"Sheikh Ahmed Omar Al Qassimi", t:2, p:52, s:"realestate", roles:[
    ["rak_properties","Director","board","v"]]},
  {id:"yasser_abdulla_al", n:"Yasser Abdulla Al Ahmad", t:2, p:52, s:"realestate", roles:[
    ["rak_properties","Director","board","v"]]},
  {id:"mouza_mohamed_majed", n:"Mouza Mohamed Majed Alzaabi", t:2, p:52, s:"realestate", roles:[
    ["rak_properties","Director","board","v"]]},
  {id:"mohamed_ghobash_al", n:"Mohamed Ghobash Al Marri", t:2, p:52, s:"realestate", roles:[
    ["rak_properties","Director","board","v"]]},
  {id:"sameh_muhtadi", n:"Sameh Muhtadi", t:2, p:60, s:"realestate", roles:[
    ["rak_properties","Chief Executive Officer","executive","v"]]},
  {id:"james_marsh", n:"James Marsh", t:2, p:58, s:"realestate", roles:[
    ["rak_properties","Chief Development Officer","executive","v"]]},
  {id:"saad_abdullah_al", n:"Saad Abdullah Al Hanian", t:2, p:62, s:"materials", roles:[
    ["fujairah_cement","Vice-Chairman","board","v"]]},
  {id:"abdul_ghafour_hashem", n:"Abdul Ghafour Hashem Abdul Ghafour Bahroozian", t:2, p:52, s:"materials", roles:[
    ["fujairah_cement","Director","board","v"]]},
  {id:"mohamed_sharief_habib", n:"Mohamed Sharief Habib Mohamed Alawadhi", t:2, p:52, s:"materials", roles:[
    ["fujairah_cement","Director","board","v"]]},
  {id:"dhari_salfiq_ayed", n:"Dhari Salfiq Ayed Al-Masoudi Al-Shammari", t:2, p:52, s:"materials", roles:[
    ["fujairah_cement","Director (Representative of ISDB-KSA)","board","v"]]},
  {id:"saeed_ahmed_ghareib", n:"Saeed Ahmed Ghareib Howaishil Alsereidi", t:2, p:46, s:"materials", roles:[
    ["fujairah_cement","General Manager","executive","v"]]},
  {id:"andrew_paylor", n:"Andrew Paylor", t:2, p:46, s:"materials", roles:[
    ["raknor","General Manager","executive","v"]]},
  {id:"adam_faben", n:"Adam Faben", t:2, p:58, s:"materials", roles:[
    ["raknor","Operations & Technical Director","executive","v"]]},
  {id:"praveen_jayadevan", n:"Praveen Jayadevan", t:2, p:46, s:"materials", roles:[
    ["raknor","Head of Operations","executive","v"]]},
  {id:"mustafa_al_khalfawi", n:"Mustafa Al Khalfawi", t:2, p:60, s:"finance", roles:[
    ["ajmanbank","Chief Executive Officer","executive","v"]]},
  {id:"mohamed_yousef_almadfaei", n:"Mohamed Yousef Almadfaei", t:2, p:58, s:"gov", roles:[
    ["rak_epda","Director General","executive","ns"]]},
  {id:"mohamed_obaid_bin", n:"Mohamed Obaid bin Majed Al Aleeli", t:2, p:58, s:"gov", roles:[
    ["nbf","Board Member","board","v"],
    ["fujairah_die","Director General","executive","ns"]]},
  {id:"hassan_saeed_muhaimid", n:"Hassan Saeed Muhaimid Al Habsi", t:2, p:58, s:"gov", roles:[
    ["rak_public_prosecution","Attorney General","executive","v"]]},
  {id:"rashid_ahmed_al", n:"Rashid Ahmed Al Malek", t:2, p:46, s:"gov", roles:[
    ["rak_public_prosecution","First Attorney General, Head of Public Prosecution","executive","ns"]]},
  {id:"ahmed_bin_saeed", n:"Ahmed bin Saeed Al Sayyah", t:2, p:58, s:"gov", roles:[
    ["rak_ega","Director General","executive","ns"]]},
  {id:"fatima_ahmed_al", n:"Fatima Ahmed Al Malki", t:2, p:58, s:"gov", roles:[
    ["rak_ega","Director of Information Security Department","executive","ns"]]},
  {id:"mohammed_hussein_alshaali", n:"Mohammed Hussein Alshaali", t:2, p:62, s:"industry", roles:[
    ["gulf_craft","Chairman","board","v"]]},
  {id:"erwin_bamps", n:"Erwin Bamps", t:2, p:60, s:"industry", roles:[
    ["gulf_craft","Chief Executive Officer","executive","v"]]},
  {id:"abeer_alshaali", n:"Abeer Alshaali", t:2, p:60, s:"industry", roles:[
    ["gulf_craft","Deputy Managing Director","executive","v"]]},
  {id:"jacob_philip", n:"Jacob Philip", t:2, p:60, s:"industry", roles:[
    ["gulf_craft","Deputy Chief Executive Officer & Group Chief Financial Officer","executive","v"]]},
  {id:"patricia_caswell", n:"Patricia Caswell", t:2, p:46, s:"industry", roles:[
    ["gulf_craft","General Manager, Superyacht Service Centre","executive","v"]]},
  {id:"hussain_alshaali", n:"Hussain Alshaali", t:2, p:58, s:"industry", roles:[
    ["gulf_craft","Research & Development Manager","executive","v"]]},
  {id:"ali_abdullah_bin", n:"Ali Abdullah bin Alwan Al Nuaimi", t:2, p:58, s:"gov", roles:[
    ["rak_police","Commander-in-Chief of Ras Al Khaimah Police General Command","executive","v"]]},
  {id:"abdulrahman_al_shayeb", n:"Abdulrahman Al Shayeb Al Naqbi", t:2, p:58, s:"gov", roles:[
    ["rak_epda","Acting Director General of EPDA","executive","v"]]},
  {id:"yousif_ahmed_al", n:"Yousif Ahmed Al Ali", t:2, p:60, s:"utilities", roles:[
    ["etihad_w_e","Chief Executive Officer","executive","v"]]},
  {id:"suhail_mohamed_al", n:"Suhail Mohamed Al Mazrouei", t:2, p:62, s:"utilities", roles:[
    ["etihad_w_e","Chairman of the Board","board","v"]]},
  {id:"murad_alblooshi", n:"Murad AlBlooshi", t:2, p:58, s:"utilities", roles:[
    ["etihad_w_e","Chief People Officer","executive","v"]]},
  {id:"himanshu_kapania", n:"Himanshu Kapania", t:2, p:62, s:"materials", roles:[
    ["rak_white_cement","Chairman","board","ns"]]},
  {id:"mohammed_abdullatif_khalifa", n:"Mohammed Abdullatif Khalifa Al Shehhi", t:2, p:62, s:"materials", roles:[
    ["rak_white_cement","Vice Chairman","board","ns"]]},
  {id:"kailash_chandra_jhanwar", n:"Kailash Chandra Jhanwar", t:2, p:52, s:"materials", roles:[
    ["rak_white_cement","Board Member","board","ns"]]},
  {id:"deepa_raja_carbon", n:"Deepa Raja Carbon", t:2, p:52, s:"materials", roles:[
    ["rak_white_cement","Board Member","board","ns"]]},
  {id:"atul_daga", n:"Atul Daga", t:2, p:52, s:"materials", roles:[
    ["rak_white_cement","Board Member","board","ns"]]},
  {id:"pradeep_kumar_sorana", n:"Pradeep Kumar Sorana", t:2, p:52, s:"materials", roles:[
    ["rak_white_cement","Board Member","board","ns"]]},
  {id:"sharad_kumar_bhandari", n:"Sharad Kumar Bhandari", t:2, p:52, s:"materials", roles:[
    ["rak_white_cement","Board Member","board","ns"]]},
  {id:"mohammed_ahmed_al", n:"Mohammed Ahmed Al Houti", t:2, p:46, s:"materials", roles:[
    ["rak_white_cement","General Manager","executive","ns"]]},
  {id:"tony_cheetham", n:"Tony Cheetham", t:2, p:62, s:"education", roles:[
    ["rakcam","Chairman","board","v"]]},
  {id:"sheikh_rashid_bin_b_b_b", n:"Sheikh Rashid bin Ammar bin Humaid Al Nuaimi", t:2, p:62, s:"tech", roles:[
    ["ajman_execco","Member of the Executive Council; Chairman of Department of Digital Ajman","board","v"],
    ["digital_ajman","Chairman","board","ns"]]},
  {id:"anwar_al_zaabi", n:"Anwar Al Zaabi", t:2, p:60, s:"health", roles:[
    ["skhf","Chief Executive Officer","executive","ns"]]},
  {id:"sameer_al_ansari", n:"Sameer Al Ansari", t:2, p:60, s:"gov", roles:[
    ["rak_icc","Chief Executive Officer","executive","v"]]},
  {id:"mohammed_ahmed_bin", n:"Mohammed Ahmed bin Ghanim Al Kaabi", t:2, p:58, s:"gov", roles:[
    ["fujairah_police","Commander-in-Chief of Fujairah Police","executive","v"]]},
  {id:"mohammed_bin_nayae", n:"Mohammed bin Nayae Al Tunaiji", t:2, p:58, s:"gov", roles:[
    ["fujairah_police","Deputy Commander-in-Chief of Fujairah Police","executive","ns"]]},
  {id:"ahmed_obaid_al", n:"Ahmed Obaid Al Khadim", t:2, p:58, s:"health", roles:[
    ["al_fujairah_hosp","Director","executive","v"]]},
  {id:"haitham_sultan_al", n:"Haitham Sultan Al Ali", t:2, p:58, s:"gov", roles:[
    ["uaq_tourism_dept","Director General","executive","v"]]},
  {id:"asila_abdullah_al", n:"Asila Abdullah Al Mualla", t:2, p:58, s:"gov", roles:[
    ["fujairah_environment","Director-General","executive","ns"]]},
  {id:"hajar_saeed_hamad", n:"Hajar Saeed Hamad Al-Hubaishi", t:2, p:58, s:"gov", roles:[
    ["ajman_statistics_ctr","Director-General (appointed by Emiri Decision No. 10 of 2024)","executive","ns"]]},
  {id:"ali_mustafa_mohammed", n:"Ali Mustafa Mohammed", t:2, p:58, s:"finance", roles:[
    ["fujairah_finance_dept","Director General","executive","ns"]]},
  {id:"ahmed_alyammahi", n:"Ahmed Alyammahi", t:2, p:58, s:"finance", roles:[
    ["fujairah_finance_dept","Deputy Director of Corporate Affairs","executive","ns"]]},
  {id:"asma_rashid_sultan", n:"Asma Rashid Sultan bin Taliah", t:2, p:58, s:"gov", roles:[
    ["shj_execco","Secretary General of the Sharjah Executive Council","executive","ns"]]},
  {id:"aref_al_shehhi", n:"Aref Al Shehhi", t:2, p:58, s:"health", roles:[
    ["khalifa_hosp_rak","CEO, The Medical Office (PureHealth) — governing body of the Sheikh Khalifa Hospitals network incl. RAK","executive","v"]]},
  {id:"sheikh_mansour_ibrahim", n:"Sheikh Mansour Ibrahim Ahmed Hamad Al Mualla", t:2, p:58, s:"gov", roles:[
    ["uaq_ports_customs","Executive Director","executive","v"]]},
  {id:"sheikh_humaid_bin", n:"Sheikh Humaid bin Ammar Al Nuaimi", t:2, p:62, s:"realestate", roles:[
    ["ajman_execco","Member of the Executive Council; Leader of Ajman Artificial Intelligence Programme","board","v"],
    ["ajman_properties","Vice Chairman","board","v"]]},
  {id:"omar_bin_omair", n:"Omar bin Omair Al Muhairi", t:2, p:58, s:"realestate", roles:[
    ["ajman_land_re","Director-General","executive","v"]]},
  {id:"salem_ali_salem", n:"Salem Ali Salem Marshoud Al Hafiti", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Director","executive","ns"]]},
  {id:"khaled_al_hosani", n:"Khaled Al Hosani", t:2, p:60, s:"realestate", roles:[
    ["ajman_properties","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_khalfan_al", n:"Ahmed Khalfan Al Shamsi", t:2, p:58, s:"realestate", roles:[
    ["ajman_land_re","Director of Real Estate Registration","executive","v"]]},
  {id:"sheikh_ahmad_bin", n:"Sheikh Ahmad bin Rashid bin Abdul Aziz Al Mualla", t:2, p:62, s:"gov", roles:[
    ["uaq_ports_customs","Deputy Chairman of the Board of Directors","board","ns"]]},
  {id:"jamal_ahmed_al", n:"Jamal Ahmed Al Tair", t:2, p:58, s:"gov", roles:[
    ["rak_police","Deputy Commander-in-Chief (Brigadier)","executive","ns"]]},
  {id:"muhadditha_alhashimi", n:"Muhadditha Alhashimi", t:2, p:62, s:"gov", roles:[
    ["spea","Chairperson","board","v"]]},
  {id:"ali_al_hosani", n:"Ali Al Hosani", t:2, p:58, s:"gov", roles:[
    ["spea","Director General","executive","v"]]},
  {id:"afra_salem", n:"Afra Salem", t:2, p:58, s:"health", roles:[
    ["kuwait_hospital_shj","Director","executive","v"]]},
  {id:"majid_salem_saif", n:"Majid Salem Saif Al Junaid Al Shuwaihi", t:2, p:62, s:"consumer_stap", roles:[
    ["sharjah_op","Chairman","board","v"]]},
  {id:"marwan_al_zaiem", n:"Marwan Al Zaiem", t:2, p:60, s:"conglomerate", roles:[
    ["al_marwan","Founder & Managing Director","executive","v"]]},
  {id:"bassel_al_zaiem", n:"Bassel Al Zaiem", t:2, p:60, s:"conglomerate", roles:[
    ["al_marwan","Co-Founder & Deputy Managing Director","executive","v"]]},
  {id:"adnan_edris_mohamed", n:"Adnan Edris Mohamed Sharif Al Awadhi", t:2, p:60, s:"finance", roles:[
    ["nbq","Chief Executive Officer","executive","v"]]},
  {id:"law_say_huat", n:"Law Say Huat", t:2, p:46, s:"energy", roles:[
    ["vopak_horizon_fuj","General Manager","executive","v"]]},
  {id:"ahmed_al_midfa", n:"Ahmed Al Midfa", t:2, p:62, s:"finance", roles:[
    ["sharjah_insurance","Chairman","board","ns"]]},
  {id:"ahmed_salem_al", n:"Ahmed Salem Al Hosani", t:2, p:62, s:"finance", roles:[
    ["sharjah_insurance","Vice Chairman","board","ns"]]},
  {id:"mohammed_meer_abdul", n:"Mohammed Meer Abdul Rahman Al Sarrah", t:2, p:58, s:"gov", roles:[
    ["shj_seaports_customs","Director of Ports and Customs","executive","v"]]},
  {id:"saif_humaid_al", n:"Saif Humaid Al Falasi", t:2, p:62, s:"energy", roles:[
    ["vopak_horizon_fuj","Chairman","board","v"]]},
  {id:"maha_galieva", n:"Maha Galieva", t:2, p:46, s:"consumer_disc", roles:[
    ["rak_hospitality","Head of Marketing","executive","ns"]]},
  {id:"tariq_saeed_allay", n:"Tariq Saeed Allay", t:2, p:58, s:"gov", roles:[
    ["sgmb","Director General","executive","v"]]},
  {id:"alia_mohamed_bu", n:"Alia Mohamed Bu Ghanem Al Suwaidi", t:2, p:58, s:"gov", roles:[
    ["sgmb","Director","executive","v"]]},
  {id:"abdulaziz_ahmed_al", n:"Abdulaziz Ahmed Al Shamsi", t:2, p:58, s:"gov", roles:[
    ["srerd","Director General","executive","v"]]},
  {id:"ahmed_al_shehhi", n:"Ahmed Al Shehhi", t:2, p:58, s:"gov", roles:[
    ["rak_awqaf_authority","Director of the Ras Al Khaimah Branch","executive","ns"]]},
  {id:"mohammed_abdullah_al", n:"Mohammed Abdullah Al Murr Al Naqbi", t:2, p:62, s:"gov", roles:[
    ["khorfakkan_council","Chairman","board","v"]]},
  {id:"ali_abdullah_makhlouf", n:"Ali Abdullah Makhlouf Al Naqbi", t:2, p:52, s:"gov", roles:[
    ["khorfakkan_council","Member","board","v"]]},
  {id:"rashid_khamis_mohammed", n:"Rashid Khamis Mohammed Rashid Al Naqbi", t:2, p:52, s:"gov", roles:[
    ["khorfakkan_council","Member","board","v"]]},
  {id:"abdul_wahab_al_b", n:"Abdul Wahab Al Hammadi", t:2, p:62, s:"gov", roles:[
    ["khorfakkan_council","Vice Chairman","board","v"]]},
  {id:"david_hadley", n:"David Hadley", t:2, p:60, s:"health", roles:[
    ["al_zahra_hospital","Group Chief Executive Officer (NMC Healthcare, parent group)","executive","v"]]},
  {id:"ashishkumar_jaiswal", n:"Ashishkumar Jaiswal", t:2, p:58, s:"health", roles:[
    ["al_zahra_hospital","Senior Vice President, Operations - Sharjah & Northern Emirates Region (NMC Healthcare)","executive","v"]]},
  {id:"imran_khan", n:"Imran Khan", t:2, p:58, s:"education", roles:[
    ["city_univ_ajman","President","executive","v"]]},
  {id:"ali_razooki", n:"Ali Razooki", t:2, p:58, s:"education", roles:[
    ["city_univ_ajman","Professor / Dean","executive","v"]]},
  {id:"ahmed_hassan_fouly", n:"Ahmed Hassan Fouly", t:2, p:58, s:"education", roles:[
    ["city_univ_ajman","Acting Dean of the College of Law","executive","v"]]},
  {id:"babeet_gupta", n:"Babeet Gupta", t:2, p:58, s:"education", roles:[
    ["city_univ_ajman","Dean of the College of Business","executive","v"]]},
  {id:"yassen_alfoteih", n:"Yassen Alfoteih", t:2, p:58, s:"education", roles:[
    ["city_univ_ajman","Dean of the College of Humanities","executive","v"]]},
  {id:"ravi_kumar_vennelaganti", n:"Ravi Kumar Vennelaganti", t:2, p:52, s:"energy", roles:[
    ["pearl_petroleum","Director","board","v"]]},
  {id:"alen_dzanic", n:"Alen Dzanic", t:2, p:52, s:"energy", roles:[
    ["pearl_petroleum","Director","board","v"]]},
  {id:"christopher_james_hearne", n:"Christopher James Hearne", t:2, p:52, s:"energy", roles:[
    ["pearl_petroleum","Director","board","v"]]},
  {id:"ujjwal_kumar_dey", n:"Ujjwal Kumar Dey", t:2, p:52, s:"energy", roles:[
    ["pearl_petroleum","Director","board","v"]]},
  {id:"othman_mohamed_sharif_b", n:"Othman Mohamed Sharif Abdulla Zaman", t:2, p:62, s:"materials", roles:[
    ["sharjah_cement","Chairman","board","v"]]},
  {id:"saeed_abdullah_juma", n:"Saeed Abdullah Juma Al-Mutawa", t:2, p:62, s:"materials", roles:[
    ["sharjah_cement","Vice Chairman","board","v"]]},
  {id:"abdul_rahman_mohammed", n:"Abdul Rahman Mohammed Al Owais", t:2, p:52, s:"materials", roles:[
    ["sharjah_cement","Board Member","board","v"]]},
  {id:"rashid_abdullah_muhammad", n:"Rashid Abdullah Muhammad Ali", t:2, p:52, s:"materials", roles:[
    ["sharjah_cement","Board Member","board","v"]]},
  {id:"nawaf_abdullah_muhammad", n:"Nawaf Abdullah Muhammad Al-Rifaie", t:2, p:52, s:"materials", roles:[
    ["sharjah_cement","Board Member","board","v"]]},
  {id:"mohamed_ahmed_omar", n:"Mohamed Ahmed Omar Al-Karbi", t:2, p:52, s:"materials", roles:[
    ["sharjah_cement","Board Member","board","v"]]},
  {id:"ghaya_khalid_mohamed", n:"Ghaya Khalid Mohamed Al Khayyal", t:2, p:52, s:"materials", roles:[
    ["sharjah_cement","Board Member","board","v"]]},
  {id:"salim_sultan_alowais", n:"Salim Sultan Alowais", t:2, p:58, s:"finance", roles:[
    ["rak_finance_dept","Director General","executive","v"]]},
  {id:"sheikha_hoor_al", n:"Sheikha Hoor Al Qasimi", t:2, p:52, s:"gov", roles:[
    ["sharjah_art_fdn","President and Director","board","v"]]},
  {id:"zulekha_daud", n:"Zulekha Daud", t:2, p:62, s:"health", roles:[
    ["zulekha_hosp_shj","Founder and Chairperson, Zulekha Healthcare Group","board","ns"]]},
  {id:"zanubia_shams", n:"Zanubia Shams", t:2, p:62, s:"health", roles:[
    ["zulekha_hosp_shj","Co-Chairperson, Zulekha Healthcare Group","board","ns"]]},
  {id:"taher_shams", n:"Taher Shams", t:2, p:60, s:"health", roles:[
    ["zulekha_hosp_shj","Managing Director, Zulekha Healthcare Group","executive","ns"]]},
  {id:"c_r_sathyanarayanan", n:"C.R. Sathyanarayanan", t:2, p:58, s:"health", roles:[
    ["thumbay_fujairah","Medical Director and Specialist, Internal Medicine, Thumbay Hospital Fujairah","executive","v"]]},
  {id:"manish_singhal", n:"Manish Singhal", t:2, p:58, s:"health", roles:[
    ["thumbay_fujairah","Chief Operating Officer, Thumbay Hospital Fujairah","executive","v"]]},
  {id:"omar_galadari", n:"Omar Galadari", t:2, p:52, s:"finance", roles:[
    ["nbq","Director","board","ns"]]},
  {id:"hisham_ibrahim", n:"Hisham Ibrahim", t:2, p:60, s:"realestate", roles:[
    ["eagle_hills_sharjah","Group CEO of Eagle Hills","executive","v"]]},
  {id:"abdul_ghafour_hashem_b", n:"Abdul Ghafour Hashem Bahrouzian", t:2, p:62, s:"finance", roles:[
    ["al_fujairah_ins","Chairman of the Board of Directors","board","v"]]},
  {id:"humaid_mohamed_humaid", n:"Humaid Mohamed Humaid Al Yamahi", t:2, p:52, s:"finance", roles:[
    ["al_fujairah_ins","Board Member (Independent Non-Executive Director)","board","ns"]]},
  {id:"mohamed_sharif_habib", n:"Mohamed Sharif Habib Mohamed Al Awadi", t:2, p:52, s:"finance", roles:[
    ["al_fujairah_ins","Board Member","board","ns"]]},
  {id:"salem_abdo_khalil", n:"Salem Abdo Khalil Mohamed Al Zyni", t:2, p:52, s:"finance", roles:[
    ["al_fujairah_ins","Board Member (Independent Non-Executive Director)","board","ns"]]},
  {id:"saeed_mobarak_obaid", n:"Saeed Mobarak Obaid Ahmed Al Zahmi", t:2, p:52, s:"finance", roles:[
    ["al_fujairah_ins","Board Member","board","ns"]]},
  {id:"abdulla_mohamed_ahmed", n:"Abdulla Mohamed Ahmed Al Khadeem Al Antali", t:2, p:52, s:"finance", roles:[
    ["al_fujairah_ins","Board Member","board","ns"]]},
  {id:"salem_abdulla_abdulrahman", n:"Salem Abdulla Abdulrahman Al Afkham Al Hmoudi", t:2, p:52, s:"finance", roles:[
    ["al_fujairah_ins","Board Member","board","ns"]]},
  {id:"rahima_ahmed_murad", n:"Rahima Ahmed Murad Al Rayssi", t:2, p:52, s:"finance", roles:[
    ["al_fujairah_ins","Board Member","board","ns"]]},
  {id:"abdulaziz_rashid_al", n:"Abdulaziz Rashid Al Saleh", t:2, p:58, s:"gov", roles:[
    ["srerd","Director of the Sharjah Real Estate Registration Department","executive","v"]]},
  {id:"omar_al_mansouri", n:"Omar Al Mansouri", t:2, p:58, s:"gov", roles:[
    ["srerd","Director of the Branches Department","executive","v"]]},
  {id:"obaid_al_mazloum", n:"Obaid Al-Mazloum", t:2, p:58, s:"gov", roles:[
    ["srerd","Director of the Real Estate Projects Regulation Department","executive","ns"]]},
  {id:"mona_al_ayyan", n:"Mona Al-Ayyan", t:2, p:58, s:"health", roles:[
    ["saqr_hospital","Director of Saqr Hospital","executive","v"]]},
  {id:"graham_farrington", n:"Graham Farrington", t:2, p:58, s:"materials", roles:[
    ["stevin_rock","Board Director and Chief Operating Officer","executive","v"]]},
  {id:"sheikh_ahmed_bin_b_b_b_b", n:"Sheikh Ahmed Bin Saqr Al Qasimi", t:2, p:62, s:"gov", roles:[
    ["rak_customs","Chairman of RAK Customs Department","board","v"]]},
  {id:"amel_almaeeni", n:"Amel AlMaeeni", t:2, p:58, s:"health", roles:[
    ["al_fujairah_hosp","Assistant Director for Medical Affairs","executive","v"]]},
  {id:"esmaeel_hasan_al", n:"Esmaeel Hasan Al Blooshi", t:2, p:58, s:"gov", roles:[
    ["rak_transport_auth","Director General, Ras Al Khaimah Transport Authority (RAKTA)","executive","v"]]},
  {id:"rashid_abdulrahman_bin", n:"Rashid Abdulrahman bin Jabran Al Suwaidi", t:2, p:58, s:"gov", roles:[
    ["ajman_hr_dept","Director-General, Central Human Resources Department, Ajman","executive","v"]]},
  {id:"sheikh_rashid_bin_b_b_b_b", n:"Sheikh Rashid bin Ahmed Al Mualla", t:2, p:52, s:"gov", roles:[
    ["uaq_police","Commander-in-Chief, Umm Al Quwain Police General Command","board","v"]]},
  {id:"ahmed_saeed_mohamed", n:"Ahmed Saeed Mohamed Al Raqbani", t:2, p:62, s:"materials", roles:[
    ["nbf","Board Member","board","v"],
    ["fujairah_building_indust","Chairman","board","v"]]},
  {id:"khalil_ebraheim_hassan", n:"Khalil Ebraheim Hassan", t:2, p:62, s:"materials", roles:[
    ["fujairah_building_indust","Deputy Chairman","board","ns"]]},
  {id:"sheikh_saqr_bin_b", n:"Sheikh Saqr bin Saud bin Rashid Al Mualla", t:2, p:62, s:"tech", roles:[
    ["uaq_smart_gov","Chairman","board","v"]]},
  {id:"khalid_al_shamsi", n:"Khalid Al Shamsi", t:2, p:58, s:"tech", roles:[
    ["uaq_smart_gov","Director General","executive","v"]]},
  {id:"ahmed_al_amiri", n:"Ahmed Al Amiri", t:2, p:46, s:"realestate", roles:[
    ["asas_real_estate","General Manager","executive","v"]]},
  {id:"jamal_adam", n:"Jamal Adam", t:2, p:58, s:"gov", roles:[
    ["fuj_media_office","Director","executive","v"]]},
  {id:"abdullah_abdulrahman_al", n:"Abdullah Abdulrahman Al Shamsi", t:2, p:58, s:"utilities", roles:[
    ["sewa","Director-General, Sharjah Electricity, Water and Gas Authority","executive","v"]]},
  {id:"humaid_rashid_al", n:"Humaid Rashid Al Shamsi", t:2, p:52, s:"gov", roles:[
    ["uaq_execco","Secretary-General, Umm Al Quwain Executive Council","board","ns"]]},
  {id:"aisha_dimas", n:"Aisha Dimas", t:2, p:62, s:"gov", roles:[
    ["epaa","Chairperson, Environment and Protected Areas Authority","board","ns"]]},
  {id:"naser_salem_obaid", n:"Naser Salem Obaid Muraddad", t:2, p:62, s:"gov", roles:[
    ["rak_transport_auth","Chairman","board","v"]]},
  {id:"yousef_mohamed_esmaeel", n:"Yousef Mohamed Esmaeel", t:2, p:62, s:"gov", roles:[
    ["rak_transport_auth","Vice Chairman","board","v"]]},
  {id:"mohammed_ali_abdullah", n:"Mohammed Ali Abdullah Al Sharhan", t:2, p:52, s:"gov", roles:[
    ["rak_transport_auth","Board Member","board","v"]]},
  {id:"saif_hamad_qadib", n:"Saif Hamad Qadib Al Zaabi", t:2, p:52, s:"gov", roles:[
    ["rak_transport_auth","Board Member","board","v"]]},
  {id:"hashem_ahmed_saeed", n:"Hashem Ahmed Saeed Al Mansoori", t:2, p:52, s:"gov", roles:[
    ["rak_transport_auth","Board Member","board","v"]]},
  {id:"ali_hasan_jakka", n:"Ali Hasan Jakka Al Mansoori", t:2, p:52, s:"gov", roles:[
    ["rak_transport_auth","Board Member","board","v"]]},
  {id:"seung_yong_jeong", n:"Seung-Yong Jeong", t:2, p:60, s:"health", roles:[
    ["khalifa_hosp_rak","Chief Executive Officer","executive","v"]]},
  {id:"muna_al_ayyan", n:"Muna Al Ayyan", t:2, p:58, s:"health", roles:[
    ["saqr_hospital","Director","executive","v"]]},
  {id:"afraa_salem_al", n:"Afraa Salem Al-Dous", t:2, p:58, s:"health", roles:[
    ["kuwait_hospital_shj","Director","executive","v"]]},
  {id:"saif_mohamed_alsuwaidi", n:"Saif Mohamed AlSuwaidi", t:2, p:58, s:"gov", roles:[
    ["spc_free_zone","Director of SPC Free Zone","executive","v"]]},
  {id:"mohammed_abdulla_al_b", n:"Mohammed Abdulla Al Salami", t:2, p:62, s:"industry", roles:[
    ["fujairah_airport","Chairman, Fujairah Department of Civil Aviation","board","v"]]},
  {id:"ismail_mohammed_al", n:"Ismail Mohammed Al Balushi", t:2, p:58, s:"industry", roles:[
    ["fujairah_airport","Director General of Fujairah International Airport","executive","ns"]]},
  {id:"nawar_al_qassimi", n:"Nawar Al Qassimi", t:2, p:58, s:"gov", roles:[
    ["sharjah_art_fdn","Vice President of Sharjah Art Foundation","executive","v"]]},
  {id:"razi_doulani", n:"Razi Doulani", t:2, p:58, s:"sovereign", roles:[
    ["rak_ido","Chief Audit Officer","executive","v"]]},
  {id:"louise_flanagan", n:"Louise Flanagan", t:2, p:58, s:"sovereign", roles:[
    ["rak_ido","General Counsel & Head of Risk","executive","v"]]},
  {id:"mohammed_bin_saud", n:"Mohammed bin Saud Al Qasimi", t:2, p:62, s:"sovereign", roles:[
    ["sharjah_asset_mgmt","Chairman","board","v"]]},
  {id:"ibrahim_al_houtti", n:"Ibrahim Al Houtti", t:2, p:60, s:"sovereign", roles:[
    ["sharjah_asset_mgmt","Chief Executive Officer - Executive Office","executive","v"]]},
  {id:"saud_bin_mohammed", n:"Saud bin Mohammed Al Qasimi", t:2, p:60, s:"sovereign", roles:[
    ["sharjah_asset_mgmt","Chief Executive Officer - Real Estate Sector","executive","v"]]},
  {id:"saeed_sharar", n:"Saeed Sharar", t:2, p:60, s:"sovereign", roles:[
    ["sharjah_asset_mgmt","Chief Executive Officer - Osool Services","executive","v"]]},
  {id:"salim_al_midfa", n:"Salim Al Midfa", t:2, p:60, s:"sovereign", roles:[
    ["sharjah_asset_mgmt","Chief Executive Officer - Corporate Communications and Customer Service","executive","v"]]},
  {id:"siavosh_hossein", n:"Siavosh Hossein", t:2, p:62, s:"energy", roles:[
    ["bpgic_fujairah","Chairman of the Board","board","v"]]},
  {id:"tony_boutros", n:"Tony Boutros", t:2, p:62, s:"energy", roles:[
    ["bpgic_fujairah","Director (Chairman of the Audit Committee)","board","v"]]},
  {id:"kamal_pharran", n:"Kamal Pharran", t:2, p:52, s:"energy", roles:[
    ["bpgic_fujairah","Director","board","v"]]},
  {id:"saleh_mohamed_yammout", n:"Saleh Mohamed Yammout", t:2, p:52, s:"energy", roles:[
    ["bpgic_fujairah","Director","board","v"]]},
  {id:"rasool_alameri", n:"Rasool Alameri", t:2, p:52, s:"energy", roles:[
    ["bpgic_fujairah","Director","board","v"]]},
  {id:"ines_bezaznia", n:"Ines Bezaznia", t:2, p:60, s:"energy", roles:[
    ["bpgic_fujairah","Interim Chief Executive Officer & Chief Financial Officer","executive","ns"]]},
  {id:"jihad_tayara", n:"Jihad Tayara", t:2, p:60, s:"tech", roles:[
    ["evoteq","Chief Executive Officer","executive","v"]]},
  {id:"issa_ataya", n:"Issa Ataya", t:2, p:60, s:"realestate", roles:[
    ["alef","Chief Executive Officer (until Sep 2026)","executive","ns","former:until Sep 2026"]]},
  {id:"noreen_nasralla", n:"Noreen Nasralla", t:2, p:58, s:"realestate", roles:[
    ["alef","Group Chief Marketing Officer","executive","ns"]]},
  {id:"tim_senior", n:"Tim Senior", t:2, p:46, s:"materials", roles:[
    ["conmix","General Manager","executive","ns"]]},
  {id:"anish_vijapura", n:"Anish Vijapura", t:2, p:60, s:"energy", roles:[
    ["green_petrochem","Managing Director","executive","v"]]},
  {id:"abdalla_sultan_al", n:"Abdalla Sultan Al Owais", t:2, p:62, s:"consumer_disc", roles:[
    ["expo_centre_sharjah","Chairman of the Board of Directors","board","v"]]},
  {id:"saif_mohammed_al", n:"Saif Mohammed Al Midfa", t:2, p:60, s:"consumer_disc", roles:[
    ["expo_centre_sharjah","Chief Executive Officer","executive","v"]]},
  {id:"sheikha_azza_al", n:"Sheikha Azza Al Qassimi", t:2, p:58, s:"consumer_disc", roles:[
    ["expo_centre_sharjah","Chief Operating Officer","executive","v"]]},
  {id:"sultan_al_shattaf", n:"Sultan Al Shattaf Al Shamsi", t:2, p:58, s:"consumer_disc", roles:[
    ["expo_centre_sharjah","Chief Commercial Officer","executive","v"]]},
  {id:"majid_faisal_khalid_b", n:"Majid Faisal Khalid Al Qasimi", t:2, p:52, s:"consumer_disc", roles:[
    ["expo_centre_sharjah","Board Member","board","v"]]},
  {id:"mohamed_ali_hilal", n:"Mohamed Ali Hilal Al Hazami", t:2, p:52, s:"consumer_disc", roles:[
    ["expo_centre_sharjah","Board Member","board","v"]]},
  {id:"ahmed_al_ali", n:"Ahmed Al Ali", t:2, p:46, s:"comm", roles:[
    ["kalimat","General Manager","executive","v"]]},
  {id:"colja_christian_smely", n:"Colja Christian Smely", t:2, p:62, s:"education", roles:[
    ["rak_academy","Chair of the Executive Committee (Board of Governors)","board","v"]]},
  {id:"heba_fatani", n:"Heba Fatani", t:2, p:58, s:"gov", roles:[
    ["rak_media_office","Director General","executive","v"]]},
  {id:"syed_armaan_yehia", n:"Syed Armaan Yehia", t:2, p:60, s:"industry", roles:[
    ["fly_jinnah","Chief Executive Officer","executive","v"]]},
  {id:"arif_abdul_latif", n:"Arif Abdul Latif", t:2, p:62, s:"realestate", roles:[
    ["arif_developments","Founder and Chairman","board","ns"]]},
  {id:"sager_bin_saud", n:"Sager bin Saud Al Mualla", t:2, p:62, s:"gov", roles:[
    ["uaq_blue_economy","Chairman, Executive Committee of the Sustainable Blue Economy Strategy","board","v"]]},
  {id:"daker_el_rabaya", n:"Daker El-Rabaya", t:2, p:60, s:"industry", roles:[
    ["beeah_recycling","CEO - BEEAH Recycling","executive","v"]]},
  {id:"salim_al_owais", n:"Salim Al Owais", t:2, p:60, s:"tech", roles:[
    ["re_life","Chief Executive Officer","executive","v"]]},
  {id:"khalid_al_kindi", n:"Khalid Al Kindi", t:2, p:60, s:"industry", roles:[
    ["sharjah_taxi","Managing Director","executive","v"]]},
  {id:"abdulla_al_shamsi", n:"Abdulla Al Shamsi", t:2, p:58, s:"consumer_stap", roles:[
    ["souq_al_jubail","Director, Sharjah City Markets","executive","v"]]},
  {id:"khalifa_saeed_ghanim", n:"Khalifa Saeed Ghanim", t:2, p:58, s:"gov", roles:[
    ["uaq_fin_admin","Director General","executive","v"]]},
  {id:"ahmed_juma_al", n:"Ahmed Juma Al Musharrekh", t:2, p:60, s:"consumer_disc", roles:[
    ["rafid","Managing Director","executive","v"]]},
  {id:"mohammed_nayeem_quraishi", n:"Mohammed Nayeem Quraishi", t:2, p:60, s:"energy", roles:[
    ["beeah_energy","Chief Executive Officer","executive","ns"]]},
  {id:"iqbal_ali_lakhani", n:"Iqbal Ali Lakhani", t:2, p:62, s:"industry", roles:[
    ["fly_jinnah","Chairman","board","ns"]]},
  {id:"hamza_al_jefri", n:"Hamza Al Jefri", t:2, p:60, s:"utilities", roles:[
    ["ewec","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_al_hantoubi", n:"Abdullah Al Hantoubi", t:2, p:58, s:"gov", roles:[
    ["fujairah_municipality","Deputy Director of the Fujairah Municipality","executive","v"]]},
  {id:"salem_ahmed_al", n:"Salem Ahmed Al Mazrouei", t:2, p:52, s:"gov", roles:[
    ["uaq_police","Deputy Commander-in-Chief of Umm Al Quwain Police General Command","board","v"]]},
  {id:"sheikh_abdullah_bin_b_b_b", n:"Sheikh Abdullah bin Saud bin Rashid Al Mualla", t:2, p:62, s:"gov", roles:[
    ["uaq_fin_admin","Chairman of the Department of Finance","board","ns"]]},
  {id:"haya_jamal", n:"Haya Jamal", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Client Relations Manager","executive","v"]]},
  {id:"taghreed_moustafa", n:"Taghreed Moustafa", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Human Resources Manager","executive","v"]]},
  {id:"mohamed_al_jazzar", n:"Mohamed Al Jazzar", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Finance Manager","executive","v"]]},
  {id:"rawan_nabil", n:"Rawan Nabil", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Operations Manager","executive","v"]]},
  {id:"aida_saud_alraisi", n:"Aida Saud Alraisi", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Compliance and Audit Manager","executive","v"]]},
  {id:"maha_al_kamil", n:"Maha Al-Kamil", t:2, p:46, s:"gov", roles:[
    ["fuj_creative_city","Head of Strategic Relations and Partnerships","executive","v"]]},
  {id:"nada_al_hamad", n:"Nada Al Hamad", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Quality Assurance Manager","executive","v"]]},
  {id:"abeer_al_ali", n:"Abeer Al Ali", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Manager of Customer Happiness and Facilities Management","executive","v"]]},
  {id:"erika_joy", n:"Erika Joy", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Renewals Team Leader","executive","v"]]},
  {id:"mahmoud_omar", n:"Mahmoud Omar", t:2, p:58, s:"gov", roles:[
    ["fuj_creative_city","Legal Advisor","executive","v"]]},
  {id:"rashid_khalfan_al", n:"Rashid Khalfan Al Nuaimi", t:2, p:58, s:"gov", roles:[
    ["rak_chamber","Director-General","executive","v"]]},
  {id:"waleed_mohamed_abdulkharim", n:"Waleed Mohamed Abdulkharim", t:2, p:62, s:"gov", roles:[
    ["rak_chamber","Second Vice Chairman","board","v"]]},
  {id:"rashed_abdullah_al", n:"Rashed Abdullah Al Nuaimi", t:2, p:52, s:"gov", roles:[
    ["rak_chamber","Board Member","board","v"]]},
  {id:"aisha_al_qatami", n:"Aisha Al Qatami", t:2, p:52, s:"gov", roles:[
    ["rak_chamber","Board Member","board","v"]]},
  {id:"ahmed_abdullah_al", n:"Ahmed Abdullah Al Amash", t:2, p:52, s:"gov", roles:[
    ["rak_chamber","Board Member","board","v"]]},
  {id:"aarefa_saleh_al", n:"Aarefa Saleh Al Falahi", t:2, p:52, s:"gov", roles:[
    ["rak_chamber","Board Member","board","v"]]},
  {id:"aaref_khalifa_almuzakki", n:"Aaref Khalifa Almuzakki", t:2, p:52, s:"gov", roles:[
    ["rak_chamber","Board Member","board","v"]]},
  {id:"bijan_mossavar_rahmani", n:"Bijan Mossavar-Rahmani", t:2, p:62, s:"energy", roles:[
    ["rak_petroleum","Executive Chairman","board","v"]]},
  {id:"kevin_toner", n:"Kevin Toner", t:2, p:60, s:"energy", roles:[
    ["rak_petroleum","Managing Director","executive","v"]]},
  {id:"aysha_taryam", n:"Aysha Taryam", t:2, p:58, s:"comm", roles:[
    ["gulf_today","Editor-in-Chief","executive","ns"]]},
  {id:"shaadaab_s_bakht", n:"Shaadaab S. Bakht", t:2, p:58, s:"comm", roles:[
    ["gulf_today","Executive Editor","executive","v"]]},
  {id:"yousef_el_tayer", n:"Yousef El Tayer", t:2, p:58, s:"health", roles:[
    ["obaidullah_hosp","Hospital Manager","executive","v"]]},
  {id:"majid_al_junaid", n:"Majid Al Junaid", t:2, p:60, s:"consumer_stap", roles:[
    ["sharjah_op","Chief Executive Officer","executive","v"]]},
  {id:"talal_mohamed", n:"Talal Mohamed", t:2, p:58, s:"consumer_stap", roles:[
    ["souq_al_jubail","Director","executive","v"]]},
  {id:"anthony_cheetham", n:"Anthony Cheetham", t:2, p:62, s:"education", roles:[
    ["rakcam","Chairman","board","v"]]},
  {id:"ahmed_khalifa_al", n:"Ahmed Khalifa Al Shamsi", t:2, p:62, s:"gov", roles:[
    ["fujairah_tourism","Chairman","executive","ns"]]},
  {id:"ahmed_ibrahim_al", n:"Ahmed Ibrahim Al-Mail", t:2, p:46, s:"gov", roles:[
    ["sharjah_awqaf","Head of Social Services Department","executive","ns"]]},
  {id:"abdullah_bin_yarouf", n:"Abdullah Bin Yarouf Al Sebousi", t:2, p:46, s:"gov", roles:[
    ["sharjah_awqaf","Head of Islamic Affairs Department","executive","ns"]]},
  {id:"adil_arif", n:"Adil Arif", t:2, p:60, s:"realestate", roles:[
    ["arif_developments","Managing Director","executive","v"]]},
  {id:"abdullah_arif", n:"Abdullah Arif", t:2, p:58, s:"realestate", roles:[
    ["arif_developments","Executive Director","executive","v"]]},
  {id:"raj_nambiar", n:"Raj Nambiar", t:2, p:58, s:"education", roles:[
    ["univ_of_bolton","Campus Director","executive","ns"]]},
  {id:"mohammed_ibrahim_al", n:"Mohammed Ibrahim Al Raisi", t:2, p:58, s:"gov", roles:[
    ["shj_seaports_customs","Director of Ports and Border Points Affairs","executive","v"]]},
  {id:"amal_ahmed_al_b", n:"Amal Ahmed Al Qatari", t:2, p:58, s:"health", roles:[
    ["sharjah_health_auth","Director of the Sharjah Health Authority","executive","v"]]},
  {id:"ziyad_mahmoud_khairalla", n:"Ziyad Mahmoud Khairalla Al Haji", t:2, p:52, s:"gov", roles:[
    ["scci","Board Member","board","v"]]},
  {id:"ahmed_mohammed_obaid", n:"Ahmed Mohammed Obaid Eissa Al Naboodah", t:2, p:52, s:"gov", roles:[
    ["scci","Board Member","board","v"]]},
  {id:"jamal_mohammed_sultan", n:"Jamal Mohammed Sultan Binhuwaidin", t:2, p:52, s:"gov", roles:[
    ["scci","Board Member","board","v"]]},
  {id:"raghda_hamad_omran", n:"Raghda Hamad Omran Taryam", t:2, p:52, s:"gov", roles:[
    ["scci","Board Member","board","v"]]},
  {id:"salem_al_shamsi", n:"Salem Al Shamsi", t:2, p:58, s:"finance", roles:[
    ["ajmanbank","Chief Operating Officer","executive","v"]]},
  {id:"ediz_ozsoy", n:"Ediz Ozsoy", t:2, p:58, s:"finance", roles:[
    ["ajmanbank","Chief Financial Officer","executive","v"]]},
  {id:"abhishek_sharma", n:"Abhishek Sharma", t:2, p:58, s:"finance", roles:[
    ["ajmanbank","Chief Risk Officer","executive","v"]]},
  {id:"badreldin_elmogadam", n:"Badreldin Elmogadam", t:2, p:58, s:"finance", roles:[
    ["ajmanbank","General Counsel and Board Secretary","executive","v"]]},
  {id:"adrian_hodges", n:"Adrian Hodges", t:2, p:58, s:"finance", roles:[
    ["ajmanbank","Treasurer","executive","v"]]},
  {id:"hend_al_ali", n:"Hend Al Ali", t:2, p:58, s:"finance", roles:[
    ["ajmanbank","Chief Human Resources Officer","executive","v"]]},
  {id:"mohamed_khadiri", n:"Mohamed Khadiri", t:2, p:60, s:"finance", roles:[
    ["bank_of_sharjah","Chief Executive Officer","executive","v"]]},
  {id:"sheikh_hamad_bin_b", n:"Sheikh Hamad Bin Saleh Bin Mohamed Al Sharqi", t:2, p:52, s:"finance", roles:[
    ["nbf","Board Member","board","v"]]},
  {id:"easa_farid_al", n:"Easa Farid Al Gurg", t:2, p:52, s:"finance", roles:[
    ["nbf","Board Member","board","v"]]},
  {id:"khalid_al_qassimi", n:"Khalid Al Qassimi", t:2, p:58, s:"health", roles:[
    ["al_qassimi_hospital","Hospital Manager","executive","v"]]},
  {id:"arif_al_nooryani", n:"Arif Al Nooryani", t:2, p:58, s:"health", roles:[
    ["al_qassimi_hospital","Executive Director and Head of the Heart Centre","executive","ns"]]},
  {id:"maamar_bettayeb", n:"Maamar Bettayeb", t:2, p:58, s:"education", roles:[
    ["university_of_sharjah","Vice Chancellor for Research and Graduate Studies","executive","v"]]},
  {id:"shihab_alhammadi", n:"Shihab Alhammadi", t:2, p:58, s:"education", roles:[
    ["university_of_sharjah","Vice Chancellor for Financial and Administrative Affairs","executive","v"]]},
  {id:"salah_taher", n:"Salah Taher", t:2, p:58, s:"education", roles:[
    ["university_of_sharjah","Vice Chancellor for Community Affairs","executive","v"]]},
  {id:"amina_al_marzouqi", n:"Amina Al-Marzouqi", t:2, p:58, s:"education", roles:[
    ["university_of_sharjah","Vice Chancellor for Student Affairs","executive","v"]]},
  {id:"majid_al_jarwan", n:"Majid Al-Jarwan", t:2, p:58, s:"education", roles:[
    ["university_of_sharjah","Vice Chancellor for Public Relations","executive","v"]]},
  {id:"hussain_al_mahmoudi", n:"Hussain Al Mahmoudi", t:2, p:60, s:"tech", roles:[
    ["srtip","Chief Executive Officer","executive","v"]]},
  {id:"ankur_aggarwal", n:"Ankur Aggarwal", t:2, p:62, s:"realestate", roles:[
    ["bnw_developments","Chairman and Founder","board","ns"]]},
  {id:"vivek_anand_oberoi", n:"Vivek Anand Oberoi", t:2, p:60, s:"realestate", roles:[
    ["bnw_developments","Co-Founder and Managing Director","executive","ns"]]},
  {id:"swapnil_lal", n:"Swapnil Lal", t:2, p:58, s:"realestate", roles:[
    ["bnw_developments","Chief Marketing Officer","executive","ns"]]},
  {id:"ahmed_ben_zaied", n:"Ahmed Ben Zaied", t:2, p:46, s:"consumer_disc", roles:[
    ["mantis_sharjah","General Manager - Sharjah Collection (Mantis-managed","executive","ns"]]},
  {id:"puneet_khurana", n:"Puneet Khurana", t:2, p:60, s:"materials", roles:[
    ["fujairah_gold","CEO - Copper Business (covers Fujairah Gold FZC and Silvassa operations)","executive","ns"]]},
  {id:"omar_habtoor_al", n:"Omar Habtoor Al Darei", t:2, p:62, s:"gov", roles:[
    ["rak_awqaf_authority","Chairman of the General Authority of Islamic Affairs, Endowments and Zakat","board","v"]]},
  {id:"ahmed_rashid_saeed", n:"Ahmed Rashid Saeed Al Neyadi", t:2, p:58, s:"gov", roles:[
    ["rak_awqaf_authority","Director-General of the General Authority of Islamic Affairs, Endowments and Zakat","executive","v"]]},
  {id:"khater_massaad", n:"Khater Massaad", t:2, p:62, s:"materials", roles:[
    ["rak_minerals","Chairman","board","ns"]]},
  {id:"madhu_koneru", n:"Madhu Koneru", t:2, p:60, s:"materials", roles:[
    ["rak_minerals","Managing Director","executive","ns"]]},
  {id:"obaid_ali_obaid", n:"Obaid Ali Obaid Al Mheiri", t:2, p:62, s:"industry", roles:[
    ["arab_heavy_industries","Chairman","board","v"]]},
  {id:"ali_abdulla_ali", n:"Ali Abdulla Ali Al Hamrani", t:2, p:62, s:"industry", roles:[
    ["arab_heavy_industries","Deputy Chairman","board","v"]]},
  {id:"khalid_abdulla_al", n:"Khalid Abdulla Al Futtaim", t:2, p:52, s:"industry", roles:[
    ["arab_heavy_industries","Director","board","v"]]},
  {id:"ahmed_zaky_haroun", n:"Ahmed Zaky Haroun", t:2, p:52, s:"industry", roles:[
    ["arab_heavy_industries","Director","board","v"]]},
  {id:"rashed_humaid_ali", n:"Rashed Humaid Ali Al Mazroei", t:2, p:52, s:"industry", roles:[
    ["arab_heavy_industries","Director","board","v"]]},
  {id:"saleh_saeed_obaid", n:"Saleh Saeed Obaid Al Matrooshi", t:2, p:52, s:"industry", roles:[
    ["arab_heavy_industries","Director","board","v"]]},
  {id:"nelson_yeo_chien", n:"Nelson Yeo Chien Sheng", t:2, p:52, s:"industry", roles:[
    ["arab_heavy_industries","Director","board","v"]]},
  {id:"abu_bakar_bin", n:"Abu Bakar Bin Mohd Nor", t:2, p:52, s:"industry", roles:[
    ["arab_heavy_industries","Director","board","v"]]},
  {id:"loh_soon_fah", n:"Loh Soon Fah", t:2, p:60, s:"industry", roles:[
    ["arab_heavy_industries","Director","board","v"],
    ["arab_heavy_industries","Managing Director","executive","v"]]},
  {id:"chia_hock_chye", n:"Chia Hock Chye Michael", t:2, p:52, s:"industry", roles:[
    ["arab_heavy_industries","Director","board","v"]]},
  {id:"saif_abdulla_ahmad", n:"Saif Abdulla Ahmad Al Ghurair", t:2, p:52, s:"industry", roles:[
    ["arab_heavy_industries","Director","board","v"]]},
  {id:"l_h_chan", n:"L.H. Chan", t:2, p:46, s:"industry", roles:[
    ["arab_heavy_industries","General Manager","executive","v"]]},
  {id:"raed_kajoor_al", n:"Raed Kajoor Al Nuaimi", t:2, p:60, s:"realestate", roles:[
    ["alef","Chief Executive Officer","executive","ns"]]},
  {id:"abdel_razzak_dajani", n:"Abdel Razzak Dajani", t:2, p:60, s:"materials", roles:[
    ["fujairah_building_indust","Chief Executive Officer","executive","ns"]]},
  {id:"souhil_garouge", n:"Souhil Garouge", t:2, p:60, s:"finance", roles:[
    ["sharjah_insurance","Chief Executive Officer and General Manager","executive","ns"]]},
  {id:"sherif_ragab", n:"Sherif Ragab", t:2, p:62, s:"realestate", roles:[
    ["sharjah_holding","Acting Vice Chairman","board","v"]]},
  {id:"waseem_rabbah", n:"Waseem Rabbah", t:2, p:52, s:"realestate", roles:[
    ["sharjah_holding","Board Member","board","v"]]},
  {id:"walid_al_hashimi", n:"Walid Al Hashimi", t:2, p:60, s:"realestate", roles:[
    ["sharjah_holding","Chief Executive Officer","executive","v"]]},
  {id:"mohammed_al_dukmawi", n:"Mohammed Al Dukmawi", t:2, p:52, s:"realestate", roles:[
    ["sharjah_holding","Board Secretary","board","v"]]},
  {id:"abdulaziz_mubarak_al", n:"Abdulaziz Mubarak Al Balooshi", t:2, p:60, s:"industry", roles:[
    ["fujairah_terminals","CEO - Fujairah Terminals","executive","v"]]},
  {id:"mohamed_juma_al", n:"Mohamed Juma Al Musharrkh", t:2, p:60, s:"gov", roles:[
    ["invest_in_sharjah","Chief Executive Officer","executive","ns"]]},
  {id:"mohamed_al_yahyaei", n:"Mohamed Al Yahyaei", t:2, p:60, s:"industry", roles:[
    ["fujairah_terminals","Chief Executive Officer","executive","v"]]},
  {id:"mohamed_juma_al_b", n:"Mohamed Juma Al Musharrakh", t:2, p:60, s:"gov", roles:[
    ["invest_in_sharjah","Chief Executive Officer, Invest in Sharjah (Sharjah FDI Office)","executive","ns"]]},
  {id:"esmaeel_hassan_alblooshi", n:"Esmaeel Hassan Alblooshi", t:2, p:58, s:"gov", roles:[
    ["rak_civil_aviation","Acting Director General (also DG of RAK Transport Authority)","executive","ns"]]},
  {id:"yaqoub_al_mansoori", n:"Yaqoub Al Mansoori", t:2, p:58, s:"comm", roles:[
    ["sharjah_media_cncl","Secretary General","executive","ns"]]},
  {id:"ashendu_pandey", n:"Ashendu Pandey", t:2, p:60, s:"health", roles:[
    ["rak_hospital","Chief Executive Officer","executive","v"]]},
  {id:"naser_bustami", n:"Naser Bustami", t:2, p:60, s:"materials", roles:[
    ["stevin_rock","Chief Executive Officer","executive","v"]]},
  {id:"abraham_samuel_raju", n:"Abraham Samuel Raju", t:2, p:58, s:"health", roles:[
    ["thumbay_univ_hosp","Chief Operating Officer","executive","ns"]]},
  {id:"imran_gill", n:"Imran Gill", t:2, p:60, s:"utilities", roles:[
    ["evogreen","Chief Executive Officer","executive","ns"]]},
  {id:"abu_bakr_mohammed", n:"Abu Bakr Mohammed Saleh Ahmed Al Kindi", t:2, p:58, s:"gov", roles:[
    ["sih","Director","executive","v"]]},
  {id:"karim_seghir", n:"Karim Seghir", t:2, p:58, s:"health", roles:[
    ["au_medical_center","Chancellor","executive","v"]]},
  {id:"fatima_ibrahim", n:"Fatima Ibrahim", t:2, p:58, s:"comm", roles:[
    ["sharjah_24","Editor-in-Chief","executive","v"]]},
  {id:"hanil_das", n:"Hanil Das", t:2, p:60, s:"education", roles:[
    ["westford_univ","Co-Founder and Chief Executive Officer","executive","ns"]]},
];

const OWNERSHIP = [
  ["shurooq","shjgov"],["beeah","shjgov","co-founded","ns"],["sba","shjgov"],
  ["airarabia","shjgov","Sharjah-anchored (listed)","ns"],
  ["arada","shjgov","ruling-family co-founded","ns"],
  ["aus","shjgov"],
  ["crescentpet","crescent","sister company (Jafar family)"],
  ["danagas","crescentpet","founded by / major shareholder","ns"],
  ["gulftainer","crescent"],
  ["rakceramics","rakgov","RAK government stake","ns"],
  ["rakez","rakgov"],["marjan","rakgov"],["rakbank","rakgov","majority","ns"],
  ["wynnmarjan","marjan","JV (Wynn Resorts + Marjan)"],
  ["fujport","fujgov"],["fujoilzone","fujgov"],
  ["ajmanbank","ajmgov","ruling-family stake","ns"],
  ["srtip","shjgov"],
  ["sewa","shjgov"],
  ["shj_execco","shjgov","executive arm of"],
  ["rak_execco","rakgov","executive arm of"],
  ["ajman_execco","ajmgov","executive arm of","v"],
  ["uaq_execco","uaqgov","executive arm of","v"],
  ["uaq_police","uaqgov","reports to","ns"],
  ["shjpolice","shj_execco","reports to"],
  ["sedd","shj_execco","reports to"],
  ["scci","shjgov"],
  ["saif_zone","shjgov","government free zone authority","v"],
  ["hfza","shjgov","government free zone authority","v"],
  ["afz","ajmgov","government free zone authority","v"],
  ["uaqftz","rakgov","government free zone authority","v"],
  ["shams","shjgov","established by Emiri Decree of the Ruler of Sharjah","v"],
  ["rak_ido","rakgov","government investment/development arm","v"],
  ["rak_ded","rakgov","government entity","v"],
  ["raktda","rakgov","established by RAK government (2011)","v"],
  ["al_hamra","rakgov","government-linked master developer","ns"],
  ["stevin_rock","rakgov","portfolio holding (RAK Investment & Development Office)","v"],
  ["fujairah_municipality","fujgov","government entity","v"],
  ["rakpa","rakgov","government regulatory authority (RAK Law 4/2018 & 5/2019)","v"],
  ["rak_gas","rakgov","wholly government-owned state gas utility","v"],
  ["rak_ports","rakgov","government entity","v"],
  ["rak_municipality","rakgov","government department","v"],
  ["ffza","fujgov","government free zone authority","v"],
  ["srta","shjgov","government authority","v"],
  ["uaq_ded","uaqgov","government department","v"],
  ["sharjah_finance","shjgov","government department","v"],
  ["ajman_ded","ajmgov","government department","v"],
  ["al_zorah_dev","ajmgov","50/50 joint venture with Solidere International (Lebanon)","ns"],
  ["spc_free_zone","sba","subsidiary","v"],
  ["gulf_medical_univ","thumbay","subsidiary","v"],
  ["rak_airport","rakgov","government department","v"],
  ["sharjah_broadcasting","shjgov","government authority","v"],
  ["ajman_municipality","ajmgov","government department","v"],
  ["uaq_municipality","uaqgov","government department","v"],
  ["epaa","shjgov","government authority","ns"],
  ["fnrc","fujgov","government authority","v"],
  ["amcfz","ajmgov","government free zone","v"],
  ["sharjah_courts","shjgov","judicial authority","v"],
  ["rak_courts","rakgov","judicial authority","ns"],
  ["sharjah_sust_city","shurooq","joint venture with Diamond Developers","v"],
  ["sharjah_health_auth","shjgov","subsidiary of","ns"],
  ["sharjah_social_svcs","shjgov","subsidiary of","ns"],
  ["rak_finance_dept","rakgov","subsidiary of","v"],
  ["sharjah_department_of","shjgov","regulated by","ns"],
  ["sharjah_awqaf","shjgov","subsidiary of","ns"],
  ["rak_awqaf_authority","rakgov","subsidiary of","v"],
  ["fujairah_culture_media","fujgov","subsidiary of","ns"],
  ["fujairah_environment","fujgov","subsidiary of","ns"],
  ["ajman_dof","ajmgov","subsidiary of","v"],
  ["fujairah_finance_dept","fujgov","subsidiary of","ns"],
  ["air_arabia_maroc","airarabia","subsidiary","v"],
  ["air_arabia_egypt","airarabia","subsidiary","v"],
  ["fly_jinnah","airarabia","joint venture","v"],
  ["air_arabia_holidays","airarabia","subsidiary","v"],
  ["rak_porcelain","rakceramics","subsidiary","v"],
  ["snh","sharjah_islamic_bk","subsidiary","v"],
  ["asas_real_estate","sharjah_islamic_bk","subsidiary","v"],
  ["planet_pharmacies","julphar","subsidiary","v"],
  ["menacool","julphar","subsidiary","v"],
  ["sharjah_municipality","shjgov","government department","ns"],
  ["khorfakkan_council","shjgov","municipal council formed by Emiri Decree","ns"],
  ["raknor","stevin_rock","subsidiary","v"],
  ["arex","stevin_rock","subsidiary","v"],
  ["al_qassimi_hospital","emirates_health_svcs","operated by","v"],
  ["sharjah_healthcare_city","sharjah_health_auth","regulated by","v"],
  ["sharjah_airport_auth","shj_execco","established by","v"],
  ["ajman_ports_customs","ajmgov","department of","v"],
  ["fujairah_airport","fujgov","overseen by","ns"],
  ["al_zahra_hospital","gulf_medical_projects","owned by","ns"],
  ["rak_properties","rakgov","~34% government-owned strategic shareholder (raised from 5% at Mar 2024 AGM)","v"],
  ["fujairah_petroleum","fujgov","subsidiary of","ns"],
  ["uaq_blue_economy","rakgov","established under directives of the Ruler of Umm Al Quwain","v"],
  ["fujairah_die","fujgov","department of","v"],
  ["ajman_police","ajmgov","reports to","v"],
  ["fujairah_police","fujgov","reports to","v"],
  ["saqr_hospital","emirates_health_svcs","subsidiary","v"],
  ["julphar_life","julphar","subsidiary","v"],
  ["thumbay_fujairah","thumbay","subsidiary","v"],
  ["al_fujairah_hosp","emirates_health_svcs","subsidiary","v"],
  ["obaidullah_hosp","emirates_health_svcs","public healthcare facility operated by and listed on Emirates Health Services' own site","v"],
  ["uaq_ports_customs","uaqgov","government authority overseeing ports, customs and free zone affairs","v"],
  ["ajman_properties","ajmgov","government-owned real estate corporation (Emiri Decree No. 12 of 2025)","v"],
  ["ajman_land_re","ajmgov","government department regulating the real estate sector","v"],
  ["fuj_creative_city","fujgov","media free zone separated from Fujairah Culture & Media Authority by Emiri Decree No. 6 of 2023","ns"],
  ["rak_hospitality","rak_ido","subsidiary","v"],
  ["rak_minerals","rak_ido","JV","ns"],
  ["shj_seaports_customs","shj_execco","subordinate authority","v"],
  ["spea","shjgov","government authority","v"],
  ["kuwait_hospital_shj","emirates_health_svcs","operated by","v"],
  ["vopak_horizon_fuj","fujgov","joint-venture (22.2% stake)","v"],
  ["sharjah_op","shjgov","Ruler-chartered cooperative","v"],
  ["arada_capital","arada","subsidiary","v"],
  ["arab_heavy_industries","ajmgov","co-owned (Ajman Government / Al-Futtaim Group / Keppel Corporation)","ns"],
  ["sgmb","shjgov","independent government body (established by Amiri Decree)","v"],
  ["srerd","shjgov","government department (Executive Council Resolution No. 37 of 2024)","v"],
  ["fujairah_investment","fujgov","government-linked investment company (holds 5.22% of National Bank of Fujairah)","v"],
  ["sharjah_art_fdn","shjgov","independent public body (recognized by Emiri Decree; est. 2009)","v"],
  ["beeah_tandeef","beeah","subsidiary (municipal waste collection & city cleaning arm)","v"],
  ["eagle_hills_sharjah","shurooq","joint venture","v"],
  ["omran_properties","shurooq","joint venture","v"],
  ["thumbay_builders","thumbay","subsidiary","ns"],
  ["gulf_today","dar_al_khaleej","published by","ns"],
  ["univ_of_bolton","rakez","licensed by (Academic Zone, RAKEZ)","v"],
  ["fuj_media_office","fujgov","established by Emiri Decree No. 10/2014 (Ruler of Fujairah)","v"],
  ["rak_media_office","rakgov","established under Law No. 5/2018 (Ruler of RAK)","v"],
  ["sharjah_asset_mgmt","shjgov","government investment arm","v"],
  ["evoteq","beeah","subsidiary","v"],
  ["momentum_logistics","gulftainer","subsidiary","v"],
  ["expo_centre_sharjah","scci","subsidiary","v"],
  ["beam_education","bukhatir","subsidiary","v"],
  ["conmix","bukhatir","subsidiary","v"],
  ["ewec","beeah","joint venture (BEEAH + Tadweer Group)","v"],
  ["beeah_energy","beeah","subsidiary","v"],
  ["beeah_recycling","beeah","subsidiary","v"],
  ["re_life","beeah","subsidiary","v"],
  ["sharjah_holding","sharjah_asset_mgmt","JV between Sharjah Asset Management (Government of Sharjah) and Majid Al Futtaim Properties","v"],
  ["sharjah_taxi","sharjah_asset_mgmt","subsidiary","v"],
  ["rafid","sharjah_asset_mgmt","subsidiary","v"],
  ["souq_al_jubail","sharjah_asset_mgmt","subsidiary","v"],
  ["mantis_sharjah","shurooq","joint venture","ns"],
  ["sharjah_24","sgmb","subsidiary","v"],
  ["sih","shjgov","subsidiary","v"],
  ["au_medical_center","ajman_university","subsidiary","v"],
  ["sifs","sharjah_islamic_bk","subsidiary","v"],
  ["nbf_fin_services","nbf","subsidiary","v"],
  ["nbf_capital","nbf","subsidiary","v"],
  ["nbf_markets","nbf","subsidiary","v"],
  ["twin_towns_mktg","nbq","subsidiary","v"],
  ["emirates_lebanon_bk","bank_of_sharjah","majority-owned subsidiary (~80%)","ns"],
  ["invest_in_sharjah","shurooq","unit/office","ns"],
  ["sharjah_health_auth","rak_hospitality","subsidiary (advisory arm)","ns"],
  ["rak_civil_aviation","rakgov","civil aviation regulator under","v"],
  ["sharjah_media_cncl","shjgov","media regulatory body established by Emiri Decree under","v"],
  ["evogreen","beeah","joint venture (with Polygreen)","v"],
];

const FAMILY = [
  ["sultan_qasimi","bodour","father–daughter"],
  ["sultan_qasimi","sultan_ahmed_q","kin (Al Qasimi)"],
  ["sultan_qasimi","sultan_mbs_qasimi","grandfather–grandson"],
  ["saud_saqr","mohammed_saud_rak","father–son"],
  ["hamad_sharqi","mohammed_sharqi","father–son"],
  ["humaid_nuaimi","ammar_nuaimi","father–son"],
  ["badr_jafar","majid_jafar","brothers"],
];

const AKA = {
  munther_bin_shekar:["Munther Mohammed Bin Shaker"],
  abdelaziz_saeed_obaid:["Abdulaziz Saeed bin Butti Al Muhairi","Abdulaziz Al Mheiri"],
  aisha_rashid_ali:["Aisha Rashid Ali Bin Dimas Al Suwaidi"],
  crescent:["Crescent Group"],
  sultan_qasimi:["Sultan Al Qasimi","Sultan bin Muhammad","Sultan bin Muhammad Al Qasimi","Sultan bin Mohammed Al Qasimi","Ruler of Sharjah"],
  sultan_ahmed_q:["Sultan bin Ahmed Al Qasimi","Sultan bin Ahmad Al Qasimi","Deputy Ruler of Sharjah"],
  sultan_mbs_qasimi:["Sultan bin Mohammed bin Sultan","Sultan bin Mohammed bin Sultan Al Qasimi","Crown Prince of Sharjah"],
  bodour:["Bodour Al Qasimi","Bodour bint Sultan"],
  saud_saqr:["Saud bin Saqr","Saud bin Saqr Al Qasimi","Ruler of Ras Al Khaimah","RAK Ruler"],
  mohammed_saud_rak:["Mohammed bin Saud Al Qasimi","Crown Prince of Ras Al Khaimah"],
  hamad_sharqi:["Hamad bin Mohammed Al Sharqi","Ruler of Fujairah"],
  mohammed_sharqi:["Mohammed bin Hamad Al Sharqi","Crown Prince of Fujairah"],
  humaid_nuaimi:["Humaid bin Rashid Al Nuaimi","Ruler of Ajman"],
  ammar_nuaimi:["Ammar bin Humaid Al Nuaimi","Crown Prince of Ajman"],
  saud_mualla:["Saud bin Rashid Al Mualla","Ruler of Umm Al Quwain"],
  shj_execco:["Sharjah Executive Council"],
  rak_execco:["RAK Executive Council","Ras Al Khaimah Executive Council"],
  scci:["Sharjah Chamber of Commerce and Industry"],
  sedd:["Sharjah Economic Development Department"],
  badr_jafar:["Badr Jafar"],
  majid_jafar:["Majid Jafar"],
  beeah:["Bee'ah"],
  airarabia:["Air Arabia"],
  wynnmarjan:["Wynn Al Marjan","Wynn Resorts"],
  marjan:["Marjan Group","Al Marjan Island"],
  rakbank:["RAKBANK"],
  sewa:["SEWA","Sharjah Electricity, Water and Gas Authority","Sharjah Electricity and Water Authority"],
  rakez:["RAKEZ","Ras Al Khaimah Economic Zone"],
  srtip:["SRTIP","Sharjah Research Technology and Innovation Park"],
  aus:["AUS","American University of Sharjah"],
  shurooq:["Shurooq","Sharjah Investment and Development Authority"],
  fujport:["Port of Fujairah","Fujairah Port"],
  abdouli_marjan:["Abdulla Al Abdouli"],
  tappeiner_wynn:["Max Tappeiner"],
  ghassan_aboud_grp:["GAG"],
  saif_zone:["Sharjah Airport International Free Zone Authority"],
  hfza:["Hamriyah Free Zone"],
  afz:["Free Zones Authority of Ajman"],
  uaqftz:["UAQ FTZ"],
  shams:["Sharjah Media City Free Zone Authority"],
  rak_ido:["RAKIA","Ras Al Khaimah Investment Authority","Ras Al Khaimah Investment and Development Office","RAK Inv & Dev Office"],
  al_hamra:["Al Hamra Group","Al Hamra Real Estate Development"],
  rak_gas:["RAKGAS","Ras Al Khaimah Gas Commission"],
  rak_ports:["Saqr Port","Saqr Port Authority"],
  uaq_chamber:["UAQCCI"],
  sharjah_finance:["SFD"],
  sharjah_islamic_bk:["SIB"],
  albatha:["Al Batha Group"],
  fujairah_national:["FNG"],
  university_of_sharjah:["UoS"],
  ajman_university:["AU"],
  spc_free_zone:["Sharjah Publishing City"],
  gulf_medical_univ:["GMU"],
  rak_airport:["RKT"],
  sharjah_broadcasting:["SBA (broadcasting)"],
  ajman_municipality:["AMPD"],
  epaa:["Sharjah"],
  fnrc:["Fujairah Natural Resources Authority"],
  sharjah_courts:["SJD"],
  al_bahar:["M.A. Al-Bahar"],
  julphar:["Gulf Pharmaceutical Industries"],
  bank_of_sharjah:["BOS"],
  al_buhaira_ins:["ABNIC"],
  union_cement:["UCC"],
  univ_of_fujairah:["UOF"],
  dar_al_khaleej:["Al Khaleej"],
  sctda:["Sharjah Tourism","Sharjah Tourism and Commerce Development Authority"],
  fujairah_tourism:["FTAA"],
  ajman_tourism:["Ajman Department of Tourism Development","ADTD"],
  sharjah_health_auth:["SHA"],
  sharjah_social_svcs:["SSSD"],
  sharjah_department_of:["DCA"],
  sharjah_awqaf:["Awqaf Dept Sharjah","Awqaf"],
  rak_awqaf_authority:["GAIAE RAK","Ras Al Khaimah"],
  fujairah_culture_media:["FCMA"],
  fujairah_environment:["FEA"],
  univ_hosp_sharjah:["UHS"],
  rak_porcelain:["RAK Porcelain LLC"],
  asas_real_estate:["ASAS Real Estate LLC SP"],
  menacool:["Mena Cool Transportation FZE"],
  sharjah_municipality:["Sharjah City Municipality","SHJMUN"],
  khorfakkan_council:["Khor Fakkan Municipal Council"],
  thumbay_univ_hosp:["TUH","Thumbay Hospital Nuaimia"],
  al_qasimi_fdn:["AQF","Al Qasimi Foundation for Policy Research"],
  emirates_health_svcs:["EHS"],
  al_qassimi_hospital:["Al Qasimi Hospital"],
  sharjah_healthcare_city:["SHCC"],
  ajman_ports_customs:["APCD"],
  fujairah_airport:["FIA"],
  gulf_medical_projects:["GMPC"],
  bukhatir:["BUKHATIR"],
  rak_properties:["RAKPROP","ADX:RAKPROP"],
  rak_public_prosecution:["RAK PP"],
  fujairah_cement:["FCI","ADX:FCI"],
  fujairah_building_indust:["FBI","ADX:FBI"],
  fujairah_petroleum:["FPC"],
  ajman_statistics_ctr:["SCC Ajman"],
  city_univ_ajman:["CUA","City University College of Ajman"],
  uaq_tourism_dept:["UAQ TAD","Dept of Tourism and Antiquities"],
  uaq_smart_gov:["SGD","Umm Al Quwain"],
  uaq_blue_economy:["SBEO","Umm Al Quwain"],
  rak_petroleum:["RAKP","RAK Petroleum PCL"],
  rak_epda:["EPDA"],
  rak_ega:["EGA","RAK e-Government"],
  fujairah_die:["IED","Fujairah DIE"],
  ajman_police:["Ajman Police GHQ"],
  khalifa_hosp_rak:["SKSH","Sheikh Khalifa Speciality Hospital"],
  skhf:["Al Faseel"],
  etihad_w_e:["EtihadWE","FEWA (predecessor)"],
  fujairah_gold:["Fujairah Refinery"],
  rak_white_cement:["RAKWCT"],
  rakcam:["RAK-CAM"],
  digital_ajman:["Smart Ajman","Ajman Digital Government"],
  thumbay_fujairah:["GMC Hospital Fujairah"],
  al_fujairah_hosp:["Fujairah Hospital"],
  obaidullah_hosp:["IBHOH"],
  fujairah_ports:["Port of Fujairah Authority"],
  uaq_ports_customs:["UAQ PCFZC"],
  ajman_properties:["AQAAR"],
  ajman_land_re:["ARRA","Ajman Real Estate Regulatory Agency"],
  fuj_creative_city:["Creative City Fujairah","Fujairah Media Free Zone","Media Free Zone"],
  rak_hospitality:["RAKHH"],
  rak_minerals:["RMMI"],
  shj_seaports_customs:["SSCFZA"],
  vopak_horizon_fuj:["VHFL"],
  fujairah_refining:["FRCL"],
  sharjah_insurance:["SICO"],
  sharjah_cement:["SCIDC"],
  arab_heavy_industries:["AHI"],
  sharjah_art_fdn:["SAF"],
  beeah_tandeef:["Tandeef"],
  uaq_fin_admin:["FAD"],
  thumbay_builders:["Thumbay Real Estate"],
  al_fujairah_ins:["AFNIC"],
  univ_of_bolton:["University of Bolton RAK","UoB Ras Al Khaimah"],
  fuj_media_office:["Fujairah Media Office"],
  rak_media_office:["RAKGMO"],
  rak_transport_auth:["RAKTA"],
  shj_family_council:["Supreme Council for Family Affairs","SCFA"],
  sharjah_asset_mgmt:["SAM"],
  rak_inv_dev:["IDO"],
  bpgic_fujairah:["Brooge Petroleum and Gas Investment Company FZE","Brooge Energy"],
  expo_centre_sharjah:["Sharjah Expo Centre"],
  rak_academy:["Ras Al Khaimah Academy"],
  beam_education:["BEAM"],
  mantis_sharjah:["Mantis Hotels Sharjah JV"],
  au_medical_center:["AUMC"],
  nbf_markets:["Cayman"],
  emirates_lebanon_bk:["ELBank","ELB"],
  barjeel_geojit:["Barjeel Geojit Securities"],
  rak_civil_aviation:["RAK DCA"],
  sharjah_media_cncl:["SMC"],
  westford_univ:["Westford Education Group"],
};
