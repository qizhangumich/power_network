/* ================================================================
   OMAN POWER NETWORK — DATASET (V1 backbone)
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
  {id:"omgov",     n:"Royal Court of Oman (Al Said)", s:"gov", t:0, p:100, short:"Royal Court"},
  {id:"com_om",    n:"Council of Ministers",          s:"gov", t:0, p:88,  short:"Cabinet"},
  {id:"mof_om",    n:"Ministry of Finance",           s:"gov", t:1, p:82,  short:"MoF"},
  {id:"mofa_om",   n:"Foreign Ministry",              s:"gov", t:1, p:80,  short:"MoFA"},
  {id:"moci_om",   n:"Ministry of Trade, Industry & Investment Promotion", s:"gov", t:1, p:74, short:"MoTIIP"},
  {id:"cbo",       n:"Central Bank of Oman",          s:"finance", t:1, p:76, short:"CBO"},
  {id:"moem_om",   n:"Ministry of Energy & Minerals", s:"energy", t:1, p:78, short:"MoEM"},
  {id:"moin_om",   n:"Ministry of Interior",          s:"gov", t:1, p:78, short:"MoI"},
  {id:"mtcit_om",  n:"Ministry of Transport, Communications & IT", s:"tech", t:1, p:72, short:"MTCIT"},
  {id:"moh_om",    n:"Ministry of Health",            s:"health", t:1, p:74, short:"MoH"},
  {id:"moht_om",   n:"Ministry of Heritage & Tourism", s:"gov", t:1, p:66, short:"MoHT"},
  {id:"oia",       n:"Oman Investment Authority",     s:"sovereign", t:1, p:90, short:"OIA"},
  {id:"oq",        n:"OQ Group",                      s:"energy", t:1, p:82, short:"OQ"},
  {id:"pdo",       n:"Petroleum Development Oman",    s:"energy", t:1, p:78, short:"PDO"},
  {id:"omanlng",   n:"Oman LNG",                      s:"energy", t:2, p:70, short:"Oman LNG"},
  {id:"omantel",   n:"Omantel",                       s:"comm", t:2, p:70, short:"Omantel"},
  {id:"bankmuscat", n:"Bank Muscat",                  s:"finance", t:1, p:74, short:"Bank Muscat"},
  {id:"sohar_bank", n:"Sohar International",          s:"finance", t:2, p:62, short:"Sohar Intl"},
  {id:"asyad",     n:"Asyad Group (logistics)",       s:"industry", t:1, p:72, short:"Asyad"},
  {id:"opaz",      n:"OPAZ (Special Economic Zones & Free Zones)", s:"gov", t:1, p:68, short:"OPAZ"},
  {id:"duqm",      n:"Duqm Special Economic Zone",    s:"industry", t:2, p:66, short:"Duqm SEZ"},
  {id:"soharport", n:"Sohar Port & Freezone",         s:"industry", t:2, p:66, short:"Sohar Port"},
  {id:"omanair",   n:"Oman Air",                      s:"industry", t:2, p:64, short:"Oman Air"},
  {id:"omran",     n:"OMRAN Group (tourism development)", s:"consumer_disc", t:2, p:62, short:"OMRAN"},
  {id:"ominvest",  n:"Ominvest",                      s:"finance", t:2, p:60, short:"Ominvest"},
  {id:"msx",       n:"Muscat Stock Exchange",         s:"finance", t:2, p:64, short:"MSX"},
  {id:"soharalum", n:"Sohar Aluminium",               s:"materials", t:2, p:62, short:"Sohar Aluminium"},
  {id:"omanflour", n:"Oman Flour Mills (Atyab)",      s:"consumer_stap", t:2, p:56, short:"Oman Flour Mills"},
  {id:"royalhosp", n:"The Royal Hospital (Muscat)",   s:"health", t:2, p:60, short:"Royal Hospital"},
  {id:"ithca",     n:"ITHCA Group (ICT investments)", s:"tech", t:2, p:60, short:"ITHCA"},
  {id:"nama",      n:"Nama Group (electricity holding)", s:"utilities", t:1, p:66, short:"Nama"},
  {id:"almouj",    n:"Al Mouj Muscat",                s:"realestate", t:2, p:58, short:"Al Mouj"},
  {id:"bahwan",    n:"Suhail Bahwan Group",           s:"conglomerate", t:3, p:68, short:"Suhail Bahwan"},
  {id:"zubair",    n:"The Zubair Corporation",        s:"conglomerate", t:3, p:64, short:"Zubair"},
  {id:"khimji",    n:"Khimji Ramdas",                 s:"conglomerate", t:3, p:58, short:"Khimji Ramdas"},
  {id:"lst_ajss", n:"Al Jazeira Services Company SAOG", s:"industry", t:2, p:50, short:"AJSS"},
  {id:"lst_amat", n:"Al Madina Takaful SAOG", s:"finance", t:2, p:54, short:"AMAT"},
  {id:"lst_aofs", n:"Al Omaniya Financial Services SAOG", s:"finance", t:2, p:50, short:"AOFS"},
  {id:"lst_bwpc", n:"Barka Water and Power Company SAOG", s:"utilities", t:2, p:58, short:"Barka Water & Power"},
  {id:"lst_batp", n:"Al Batinah Power Company SAOG", s:"utilities", t:2, p:58, short:"BATP"},
  {id:"lst_bkdb", n:"Bank Dhofar SAOG", s:"finance", t:2, p:64, short:"BankDhofar"},
  {id:"lst_bknz", n:"Bank Nizwa SAOG", s:"finance", t:2, p:58, short:"Bank Nizwa SAOG"},
  {id:"lst_atmi", n:"Al Jazeera Steel Products Company SAOG", s:"materials", t:2, p:58, short:"ATMI"},
  {id:"lst_didi", n:"Dhofar International Development & Investment SAOG", s:"finance", t:2, p:50, short:"DIDI"},
  {id:"lst_gfic", n:"Global Financial Investments Holding SAOG", s:"finance", t:2, p:50, short:"GFIC"},
  {id:"lst_ufci", n:"United Finance Company SAOG", s:"finance", t:2, p:50, short:"UFCI"},
  {id:"lst_voes", n:"Voltamp Energy SAOG", s:"industry", t:2, p:58, short:"Voltamp Energy"},
  {id:"lst_suwp", n:"Al Suwadi Power Company SAOG", s:"utilities", t:2, p:62, short:"SUWP"},
  {id:"lst_sspw", n:"Sembcorp Salalah Power & Water Company SAOG", s:"utilities", t:2, p:64, short:"SSPW"},
  {id:"lst_spfi", n:"A'Saffa Foods SAOG", s:"consumer_stap", t:2, p:58, short:"A'Saffa Foods"},
  {id:"lst_smnp", n:"SMN Power Holding SAOG", s:"utilities", t:2, p:58, short:"SMNP"},
  {id:"lst_rnss", n:"Renaissance Services SAOG", s:"industry", t:2, p:62, short:"RNSS"},
  {id:"lst_phpc", n:"Phoenix Power Company SAOG", s:"utilities", t:2, p:60, short:"PHPC"},
  {id:"lst_mspw", n:"Musandam Power Company SAOG", s:"utilities", t:2, p:50, short:"MSPW"},
  {id:"lst_gmpi", n:"Gulf Mushroom Products Co. SAOG", s:"consumer_stap", t:2, p:50, short:"GMPI"},
  {id:"lst_nbob", n:"National Bank of Oman SAOG", s:"finance", t:2, p:64, short:"NBOB"},
  {id:"lst_ocai", n:"Oman Cables Industry SAOG", s:"industry", t:2, p:58, short:"Oman Cables"},
  {id:"lst_oeio", n:"Oman & Emirates Investment Holding Company SAOG", s:"finance", t:2, p:50, short:"OEIO"},
  {id:"lst_ones", n:"Oman National Engineering & Investment Company SAOG", s:"industry", t:2, p:50, short:"ONES"},
  {id:"lst_ooms", n:"Oman Oil Marketing Company SAOG", s:"energy", t:2, p:58, short:"OOMCO"},
  {id:"lst_ouic", n:"Oman United Insurance Company SAOG", s:"finance", t:2, p:50, short:"OUIC"},
  {id:"lst_aaic", n:"Al Anwar Investments SAOG", s:"finance", t:2, p:50, short:"AAIC"},
  {id:"lst_mhas", n:"Al Maha Petroleum Products Marketing Company SAOG", s:"energy", t:2, p:62, short:"Al Maha Petroleum"},
  {id:"lst_ocoi", n:"Oman Cement Company SAOG", s:"materials", t:2, p:57, short:"OCOI"},
  {id:"lst_ords_om", n:"Omani Qatari Telecommunications Company SAOG (Ooredoo)", s:"comm", t:2, p:62, short:"Ooredoo Oman"},
  {id:"ooredoo",   n:"Ooredoo Group",                 s:"comm", t:1, p:80, short:"Ooredoo"},
  {id:"lst_sihc", n:"A'Sharqiya Investment Holding Co. SAOG", s:"finance", t:2, p:50, short:"SIHC"},
  {id:"lst_brde", n:"Barka Desalination Company SAOG", s:"utilities", t:2, p:50, short:"BRDE"},
  {id:"lst_abrj", n:"Abraj Energy Services SAOG", s:"energy", t:2, p:60, short:"Abraj Energy"},
  {id:"lst_oqgn", n:"OQ Gas Networks SAOG", s:"utilities", t:2, p:66, short:"OQGN"},
  {id:"lst_oqep", n:"OQ Exploration and Production SAOG", s:"energy", t:2, p:64, short:"OQEP"},
  {id:"lst_oqbi", n:"OQ Base Industries (SFZ) SAOG", s:"materials", t:2, p:58, short:"OQBI"},
  {id:"lst_cmii", n:"Construction Materials Industries SAOG", s:"materials", t:2, p:50, short:"CMII"},
  {id:"lst_aact", n:"Al Anwar Ceramic Tiles Company SAOG", s:"materials", t:2, p:50, short:"AACT"},
  {id:"lst_abob", n:"Ahli Bank SAOG", s:"finance", t:2, p:58, short:"Ahli Bank SAOG"},
  {id:"lst_afai", n:"Al Fajar Al Alamia Company SAOG", s:"industry", t:2, p:50, short:"AFAI"},
  {id:"lst_afic", n:"Arabia Falcon Insurance SAOG", s:"finance", t:2, p:50, short:"AFIC"},
  {id:"lst_dtcs", n:"Dhofar Tourism Company SAOG", s:"consumer_disc", t:2, p:50, short:"DTCS"},
  {id:"lst_ghos", n:"Gulf Hotels (Oman) Company Limited SAOG", s:"consumer_disc", t:2, p:50, short:"GHOS"},
  {id:"lst_hmci", n:"Hotels Management Company International SAOG", s:"consumer_disc", t:2, p:50, short:"HMCI"},
  {id:"lst_mcti", n:"Muscat Insurance Company SAOG", s:"finance", t:2, p:50, short:"MCTI"},
  {id:"lst_nbii", n:"National Biscuit Industries Limited SAOG", s:"consumer_stap", t:2, p:50, short:"NBII"},
  {id:"lst_nred", n:"National Real Estate Development and Investments Company SAOG", s:"realestate", t:2, p:50, short:"NRED"},
  {id:"lst_occi", n:"Oman Chromite Company SAOG", s:"materials", t:2, p:56, short:"OCCI"},
  {id:"lst_sahs", n:"Sahara Hospitality Company SAOG", s:"consumer_disc", t:2, p:50, short:"SAHS"},
  {id:"lst_amii", n:"Al Madina Investment Holding Co. SAOG", s:"finance", t:2, p:56, short:"Al Madina Invest."},
  {id:"lst_bacs", n:"Majan College (University College) SAOG", s:"industry", t:2, p:50, short:"BACS"},
  {id:"lst_dbci", n:"Dhofar Beverage and Food Stuff Company SAOG", s:"consumer_stap", t:2, p:50, short:"DBCI"},
  {id:"lst_dfin", n:"Dhofar Food & Investment SAOG", s:"consumer_stap", t:2, p:50, short:"DFIN"},
  {id:"lst_dgen", n:"Dhofar Generating Company SAOG", s:"utilities", t:2, p:58, short:"Dhofar Generating"},
  {id:"lst_dics", n:"Dhofar Insurance Company SAOG", s:"finance", t:2, p:60, short:"Dhofar Insurance"},
  {id:"lst_gecs", n:"Galfar Engineering & Contracting SAOG", s:"industry", t:2, p:58, short:"Galfar"},
  {id:"lst_gici", n:"Gulf International Chemicals SAOG", s:"materials", t:2, p:50, short:"GICI"},
  {id:"lst_ubar", n:"Ubar Hotels & Resorts SAOG", s:"consumer_disc", t:2, p:50, short:"UBAR"},
  {id:"lst_tfci", n:"Taageer Finance Company SAOG", s:"finance", t:2, p:50, short:"TFCI"},
  {id:"lst_taoi", n:"Takaful Oman Insurance SAOG", s:"finance", t:2, p:52, short:"TAOI"},
  {id:"lst_spsi", n:"Salalah Port Services Company SAOG", s:"industry", t:2, p:58, short:"SPSI"},
  {id:"lst_shrq", n:"Sharqiyah Desalination Company SAOG", s:"utilities", t:2, p:50, short:"SHRQ"},
  {id:"lst_shps", n:"Sohar Power Company SAOG", s:"utilities", t:2, p:50, short:"SHPS"},
  {id:"lst_sfmi", n:"Salalah Mills Company SAOG", s:"consumer_stap", t:2, p:50, short:"SFMI"},
  {id:"lst_mcde", n:"Muscat City Desalination Company SAOG", s:"utilities", t:2, p:50, short:"MCDE"},
  {id:"lst_mgmc", n:"Muscat Gases Company SAOG", s:"materials", t:2, p:50, short:"MGMC"},
  {id:"lst_mtmi", n:"Muscat Thread Mills SAOG", s:"materials", t:2, p:50, short:"MTMI"},
  {id:"lst_ndti", n:"The National Detergent Company SAOG", s:"materials", t:2, p:54, short:"NDTI"},
  {id:"lst_liva", n:"Liva Group SAOG", s:"finance", t:2, p:60, short:"Liva Group SAOG"},
  {id:"lst_oeti", n:"Oman Education & Training Investment Company SAOG", s:"industry", t:2, p:50, short:"OETI"},
  {id:"lst_opci", n:"Omani Packaging Company SAOG", s:"materials", t:2, p:50, short:"OPCI"},
  {id:"lst_oqic", n:"Oman Qatar Insurance Company SAOG", s:"finance", t:2, p:54, short:"OQIC"},
  {id:"lst_orci", n:"Oman Refreshment Company SAOG", s:"consumer_stap", t:2, p:56, short:"ORCI"},
  {id:"lst_somp", n:"Shell Oman Marketing Company SAOG (Preferred)", s:"energy", t:2, p:50, short:"SOMP"},
  {id:"lst_nfci", n:"National Finance Company SAOG", s:"finance", t:2, p:50, short:"NFCI"},
  {id:"lst_amci", n:"Al Maha Ceramics SAOG", s:"materials", t:2, p:50, short:"AMCI"},
  {id:"lst_mfci", n:"Muscat Finance SAOG", s:"finance", t:2, p:50, short:"Muscat Finance SAOG"},
  {id:"lst_ngci", n:"National Gas Company SAOG", s:"energy", t:2, p:56, short:"NGCI"},
  {id:"lst_ochl", n:"Oman Chlorine SAOG", s:"materials", t:2, p:50, short:"Oman Chlorine SAOG"},
  {id:"lst_oab", n:"Oman Arab Bank SAOG", s:"finance", t:2, p:60, short:"Oman Arab Bank SAOG"},
  {id:"lst_oric", n:"Oman Reinsurance Company SAOG", s:"finance", t:2, p:50, short:"ORIC"},
  {id:"lst_omif", n:"Oman India Fertiliser Company SAOG", s:"materials", t:2, p:50, short:"OMIF"},
  {id:"edo", n:"Energy Development Oman", s:"energy", t:1, p:76, short:"EDO"},
  {id:"oq_trading", n:"OQ Trading", s:"energy", t:2, p:58, short:"OQ Trading"},
  {id:"oq8", n:"Duqm Refinery and Petrochemical Industries Company", s:"energy", t:2, p:60, short:"OQ8"},
  {id:"oq_rpi", n:"OQ Refineries and Petroleum Industries", s:"energy", t:2, p:58, short:"OQ RPI"},
  {id:"asyad_shipping", n:"Asyad Shipping Company", s:"industry", t:2, p:58, short:"Asyad Shipping"},
  {id:"asyad_ports", n:"Asyad Ports", s:"industry", t:2, p:62, short:"Asyad Ports"},
  {id:"asyad_drydock", n:"Asyad Drydock", s:"industry", t:3, p:52, short:"Asyad Drydock"},
  {id:"asyad_express", n:"Asyad Express", s:"industry", t:3, p:52, short:"Asyad Express"},
  {id:"nama_distribution", n:"Nama Electricity Distribution Company", s:"utilities", t:2, p:58, short:"Nama Distribution"},
  {id:"nama_pwp", n:"Nama Power and Water Procurement Company", s:"utilities", t:2, p:58, short:"Nama PWP"},
  {id:"oetc", n:"Oman Electricity Transmission Company", s:"utilities", t:2, p:58, short:"OETC"},
  {id:"nitaj", n:"Oman Food Capital", s:"consumer_stap", t:1, p:70, short:"Oman Food Capital"},
  {id:"fdo", n:"Fisheries Development Oman", s:"consumer_stap", t:2, p:60, short:"FDO"},
  {id:"mdo", n:"Minerals Development Oman", s:"materials", t:1, p:70, short:"MDO"},
  {id:"oman_broadband", n:"Oman Broadband Company", s:"comm", t:2, p:60, short:"Oman Broadband"},
  {id:"oman_airports", n:"Oman Airports Management Company", s:"industry", t:1, p:70, short:"Oman Airports"},
  {id:"be_ah", n:"Oman Environmental Services Holding Company", s:"utilities", t:1, p:70, short:"be'ah"},
  {id:"fsa_oman", n:"Financial Services Authority", s:"gov", t:2, p:66, short:"FSA Oman"},
  {id:"tra_oman", n:"Telecommunications and Information Technology Regulatory Authority", s:"gov", t:2, p:62, short:"TRA Oman"},
  {id:"apsr_oman", n:"Authority for Public Services Regulation", s:"gov", t:2, p:62, short:"APSR Oman"},
  {id:"saud_bahwan", n:"Saud Bahwan Group", s:"consumer_disc", t:3, p:67, short:"Saud Bahwan Group"},
  {id:"towell", n:"W.J. Towell Group", s:"conglomerate", t:3, p:59, short:"Towell Group"},
  {id:"mohsin_haider_darwish", n:"Mohsin Haider Darwish LLC", s:"conglomerate", t:3, p:56, short:"Mohsin Haider Darwish"},
  {id:"hydrom", n:"Hydrogen Oman", s:"energy", t:2, p:60, short:"Hydrom"},
  {id:"al_mazunah_fz", n:"Al Mazunah Free Zone", s:"gov", t:3, p:52, short:"Al Mazunah FZ"},
  {id:"port_of_duqm", n:"Port of Duqm Company SAOC", s:"industry", t:2, p:56, short:"Port of Duqm"},
  {id:"muscat_municipality", n:"Muscat Municipality", s:"gov", t:3, p:52, short:"Muscat Municipality"},
  {id:"mazoon_dairy", n:"Mazoon Dairy Company", s:"consumer_stap", t:2, p:58, short:"Mazoon Dairy"},
  {id:"al_bashayer_meat", n:"Al Bashayer Meat Company", s:"consumer_stap", t:2, p:54, short:"Al Bashayer Meat"},
  {id:"al_namaa_poultry", n:"Al Namaa Poultry", s:"consumer_stap", t:2, p:52, short:"Al Namaa Poultry"},
  {id:"al_murooj_dairy", n:"Al Murooj Dairy", s:"consumer_stap", t:2, p:52, short:"Al Murooj Dairy"},
  {id:"national_feed", n:"Oman National Livestock Company", s:"consumer_stap", t:2, p:52, short:"National Feed"},
  {id:"nakheel_oman_dev", n:"Nakheel Oman Development Company", s:"consumer_stap", t:2, p:52, short:"Nakheel Oman Dev"},
  {id:"natl_vet_vaccines", n:"National Veterinary Vaccines Company", s:"health", t:2, p:52, short:"Natl Vet Vaccines"},
  {id:"madayn", n:"Madayn (Public Establishment for Industrial Estates)", s:"gov", t:2, p:64, short:"Madayn"},
  {id:"sur_industrial_city", n:"Sur Industrial City", s:"industry", t:3, p:52, short:"Sur Industrial City"},
  {id:"environment_auth", n:"Environment Authority", s:"gov", t:2, p:64, short:"Environment Auth"},
  {id:"zawawi", n:"Zawawi Group", s:"conglomerate", t:3, p:56, short:"Zawawi Group"},
  {id:"gutech", n:"German University of Technology in Oman", s:"education", t:3, p:52, short:"GUtech"},
  {id:"mol", n:"Ministry of Labour", s:"gov", t:1, p:70, short:"MoL"},
  {id:"oman_tower", n:"Oman Tower Company", s:"comm", t:2, p:58, short:"Oman Tower Co"},
  {id:"sct", n:"Space Communication Technologies", s:"tech", t:2, p:60, short:"SCT"},
  {id:"oman_tech_fund", n:"Oman Technology Fund", s:"finance", t:3, p:52, short:"Oman Tech Fund"},
  {id:"spf", n:"Social Protection Fund", s:"finance", t:1, p:72, short:"SPF"},
  {id:"majlis_a_shura", n:"Consultative Assembly (Majlis A'Shura)", s:"gov", t:1, p:68, short:"Majlis A'Shura"},
  {id:"state_council", n:"State Council (Majlis Al Dawla)", s:"gov", t:1, p:62, short:"State Council"},
  {id:"pacp", n:"Consumer Protection Authority", s:"gov", t:2, p:56, short:"CPA"},
  {id:"ncsi", n:"National Centre for Statistics and Information", s:"gov", t:2, p:58, short:"NCSI"},
  {id:"caa_oman", n:"Civil Aviation Authority", s:"gov", t:2, p:60, short:"CAA Oman"},
  {id:"moe", n:"Ministry of Education", s:"education", t:1, p:68, short:"MoE"},
  {id:"al_hassan_eng", n:"Al Hassan Engineering Co. SAOG", s:"industry", t:3, p:52, short:"Al Hassan Eng."},
  {id:"squ", n:"Sultan Qaboos University", s:"education", t:2, p:62, short:"SQU"},
  {id:"mustafa_sultan_ent", n:"Mustafa Sultan Enterprises", s:"conglomerate", t:3, p:54, short:"Mustafa Sultan Ent"},
  {id:"al_yousef", n:"Al Yousef Group", s:"conglomerate", t:3, p:54, short:"Al Yousef Group"},
  {id:"oman_news_agency", n:"Oman News Agency", s:"comm", t:2, p:52, short:"Oman News Agency"},
  {id:"ocec", n:"Oman Convention & Exhibition Centre", s:"consumer_disc", t:3, p:54, short:"OCEC"},
  {id:"oman_sail", n:"Oman Sail", s:"consumer_disc", t:3, p:52, short:"Oman Sail"},
  {id:"natl_omani_hosp", n:"National Omani Hospitality Company", s:"consumer_disc", t:3, p:52, short:"Natl Omani Hosp Co"},
  {id:"salalah_free_zone", n:"Salalah Free Zone Company", s:"industry", t:2, p:58, short:"Salalah Free Zone"},
  {id:"marsa_lng", n:"Marsa LNG", s:"energy", t:3, p:54, short:"Marsa LNG"},
  {id:"khoula_hospital", n:"Khoula Hospital", s:"health", t:2, p:56, short:"Khoula Hospital"},
  {id:"occi", n:"Oman Chamber of Commerce and Industry", s:"gov", t:2, p:56, short:"OCCI"},
  {id:"utas", n:"University of Technology and Applied Sciences", s:"education", t:2, p:60, short:"UTAS"},
  {id:"dhofar_university", n:"Dhofar University", s:"education", t:3, p:54, short:"Dhofar University"},
  {id:"sohar_university", n:"Sohar University", s:"education", t:3, p:52, short:"Sohar University"},
  {id:"oman_radio_tv", n:"Public Authority for Radio and Television", s:"comm", t:2, p:58, short:"Oman Radio & TV"},
  {id:"badr_al_samaa", n:"Badr Al Samaa Group of Hospitals", s:"health", t:3, p:54, short:"Badr Al Samaa"},
  {id:"pld_space", n:"PLD Space", s:"tech", t:3, p:52, short:"PLD Space"},
  {id:"raysut_ind_city", n:"Raysut Industrial City", s:"industry", t:3, p:52, short:"Raysut Ind. City"},
  {id:"hema_energy", n:"Hema Energy", s:"energy", t:3, p:54, short:"Hema Energy"},
  {id:"ubhar_capital", n:"Ubhar Capital SAOC", s:"finance", t:3, p:52, short:"Ubhar Capital"},
  {id:"ministry_of_economy", n:"Ministry of Economy", s:"gov", t:1, p:66, short:"Ministry of Economy"},
  {id:"muscat_media", n:"Muscat Media Group", s:"comm", t:2, p:57, short:"Muscat Media Group"},
  {id:"muscat_university", n:"Muscat University", s:"education", t:2, p:54, short:"Muscat University"},
  {id:"univ_of_buraimi", n:"University of Buraimi", s:"education", t:2, p:53, short:"Univ of Buraimi"},
  {id:"a_sharqiyah_univ", n:"A'Sharqiyah University", s:"education", t:2, p:56, short:"A'Sharqiyah Univ"},
  {id:"starcare_hospital", n:"Starcare Hospital", s:"health", t:2, p:54, short:"Starcare Hospital"},
  {id:"aster_al_raffah", n:"Aster Royal Al Raffah Hospital", s:"health", t:2, p:55, short:"Aster Al Raffah"},
  {id:"mcbs_oman", n:"Modern College of Business and Science", s:"education", t:2, p:55, short:"MCBS Oman"},
  {id:"cbfs_oman", n:"College of Banking and Financial Studies", s:"education", t:2, p:56, short:"CBFS Oman"},
  {id:"oman_msc", n:"Maritime Security Centre", s:"gov", t:1, p:55, short:"Oman MSC"},
  {id:"jindal_shadeed", n:"Jindal Shadeed Iron & Steel LLC", s:"materials", t:3, p:54, short:"Jindal Shadeed"},
  {id:"thawani", n:"Thawani Technologies", s:"finance", t:3, p:56, short:"Thawani"},
  {id:"cdaa", n:"Civil Defence and Ambulance Authority", s:"gov", t:1, p:64, short:"CDAA"},
  {id:"oman_observer", n:"Oman Daily Observer (OEPPA)", s:"comm", t:2, p:56, short:"Oman Observer"},
  {id:"univ_of_nizwa", n:"University of Nizwa", s:"education", t:2, p:56, short:"Univ of Nizwa"},
  {id:"insead", n:"INSEAD", s:"education", t:3, p:54, short:"INSEAD"},
  {id:"tax_authority_oman", n:"Tax Authority", s:"finance", t:2, p:64, short:"Tax Authority Oman"},
  {id:"min_social_dev", n:"Ministry of Social Development", s:"gov", t:1, p:70, short:"Min. Social Dev."},
  {id:"pam_oman", n:"Public Authority for Mining", s:"materials", t:2, p:60, short:"PAM Oman"},
  {id:"future_fund_oman", n:"Future Fund Oman", s:"finance", t:2, p:66, short:"Future Fund Oman"},
  {id:"oman_jordan_inv", n:"Omani-Jordanian Investment Company", s:"finance", t:3, p:54, short:"Oman-Jordan Inv Co"},
  {id:"mohup_oman", n:"Ministry of Housing and Urban Planning", s:"gov", t:1, p:68, short:"MoHUP Oman"},
  {id:"moafwr", n:"Ministry of Agriculture, Fisheries and Water Resources", s:"gov", t:1, p:68, short:"MOAFWR"},
  {id:"rop", n:"Royal Oman Police", s:"gov", t:1, p:74, short:"ROP"},
  {id:"moinfo_oman", n:"Ministry of Information", s:"comm", t:1, p:62, short:"MoInfo Oman"},
  {id:"mjla", n:"Ministry of Justice and Legal Affairs", s:"gov", t:1, p:66, short:"MJLA"},
  {id:"mara_oman", n:"Ministry of Endowments and Religious Affairs", s:"gov", t:1, p:60, short:"MARA Oman"},
  {id:"riyada", n:"Small and Medium Enterprises Development Authority (Riyada)", s:"finance", t:2, p:58, short:"Riyada"},
  {id:"raysut_cement", n:"Raysut Cement Company", s:"materials", t:3, p:56, short:"Raysut Cement"},
  {id:"mb", n:"MB Holding Company LLC", s:"conglomerate", t:3, p:58, short:"MB Holding"},
  {id:"mawarid_green", n:"Mawarid Green Technologies", s:"industry", t:3, p:55, short:"Mawarid Green"},
  {id:"owwc", n:"Nama Water Services", s:"utilities", t:2, p:58, short:"OWWC"},
  {id:"al_roya", n:"Al Roya", s:"comm", t:3, p:54, short:"Al Roya"},
  {id:"sqcccrc", n:"Sultan Qaboos Comprehensive Cancer Care and Research Centre", s:"health", t:2, p:60, short:"SQCCCRC"},
  {id:"otech", n:"Otech", s:"tech", t:2, p:58, short:"Otech"},
  {id:"mocsy", n:"Ministry of Culture Sports and Youth", s:"gov", t:1, p:64, short:"MoCSY"},
  {id:"public_prosecution", n:"Public Prosecution", s:"gov", t:1, p:66, short:"Public Prosecution"},
  {id:"supreme_jud_council", n:"Supreme Judicial Council", s:"gov", t:1, p:66, short:"Supreme Jud. Council"},
  {id:"nraa", n:"National Records and Archives Authority", s:"gov", t:3, p:54, short:"NRAA"},
  {id:"al_haditha_energy", n:"Al Haditha Energy SAOC", s:"energy", t:3, p:52, short:"Al Haditha Energy"},
  {id:"hafeet_rail", n:"Oman-Etihad Rail Company", s:"industry", t:2, p:58, short:"Hafeet Rail"},
  {id:"khazaen_dry_port", n:"Khazaen Dry Port Company", s:"industry", t:3, p:54, short:"Khazaen Dry Port"},
  {id:"natl_univ_sci", n:"National University of Science and Technology", s:"education", t:3, p:58, short:"Natl Univ Sci & Tech"},
  {id:"gulf_college", n:"Gulf College", s:"education", t:3, p:52, short:"Gulf College"},
  {id:"middle_east_college", n:"Middle East College", s:"education", t:3, p:53, short:"Middle East College"},
  {id:"bayan_college", n:"Bayan College", s:"education", t:3, p:52, short:"Bayan College"},
  {id:"univ_medical_city", n:"University Medical City", s:"health", t:2, p:62, short:"Univ Medical City"},
  {id:"al_nahdha_hospital", n:"Al Nahdha Hospital", s:"health", t:2, p:55, short:"Al Nahdha Hospital"},
  {id:"al_masarra_hospital", n:"Al Masarra Hospital", s:"health", t:2, p:54, short:"Al Masarra Hospital"},
  {id:"vision_2040_unit", n:"Oman Vision 2040 Implementation Follow-up Unit", s:"gov", t:1, p:64, short:"Vision 2040 Unit"},
  {id:"omani_econ_assoc", n:"Omani Economic Association", s:"gov", t:3, p:52, short:"Omani Econ Assoc"},
  {id:"imco", n:"International Maritime College Oman", s:"education", t:3, p:52, short:"IMCO"},
  {id:"oman_rail", n:"Oman Rail Company", s:"industry", t:3, p:55, short:"Oman Rail"},
  {id:"infoline", n:"Infoline LLC", s:"comm", t:3, p:53, short:"Infoline"},
  {id:"muscat_muni_council", n:"Muscat Municipal Council", s:"gov", t:2, p:60, short:"Muscat Muni. Council"},
  {id:"fincorp", n:"The Financial Corporation Company SAOG", s:"finance", t:3, p:52, short:"FINCORP"},
  {id:"armed_forces_hosp", n:"Armed Forces Hospital", s:"health", t:2, p:56, short:"Armed Forces Hosp"},
  {id:"al_wadi_al", n:"Al Wadi Al Kabir Industrial City", s:"industry", t:3, p:52, short:"Al Wadi Al Kabir"},
  {id:"ifc_oman", n:"International Financial Centre of Oman", s:"finance", t:1, p:74, short:"IFC Oman"},
  {id:"ohrc", n:"Oman Human Rights Commission", s:"gov", t:2, p:56, short:"OHRC"},
  {id:"state_audit_inst", n:"State Audit Institution", s:"gov", t:1, p:64, short:"State Audit Inst."},
  {id:"oman_endowment_fdn", n:"Oman Endowment Foundation", s:"finance", t:2, p:58, short:"Oman Endowment Fdn"},
  {id:"royal_acad_mgmt", n:"Royal Academy of Management", s:"education", t:2, p:56, short:"Royal Acad. Mgmt"},
  {id:"natl_fund_emerg", n:"National Fund for Emergencies", s:"finance", t:2, p:54, short:"Natl Fund Emerg."},
  {id:"mwasalat", n:"Mwasalat (Oman National Transport Company)", s:"industry", t:2, p:56, short:"Mwasalat"},
  {id:"natl_training_fund", n:"National Training Fund (abolished 2020 — merged into Ministry of Labour)", s:"education", t:2, p:52, short:"Natl Training Fund"},
  {id:"sharakah", n:"Sharakah (Fund for Development of Youth Projects)", s:"finance", t:3, p:52, short:"Sharakah"},
  {id:"oman_housing_bank", n:"Oman Housing Bank", s:"finance", t:2, p:56, short:"Oman Housing Bank"},
  {id:"royal_opera_house", n:"Royal Opera House Muscat", s:"consumer_disc", t:2, p:55, short:"Royal Opera House"},
  {id:"mod_oman", n:"Ministry of Defence", s:"gov", t:1, p:76, short:"MoD Oman"},
  {id:"tender_board", n:"Authority for Projects, Tenders and Local Content", s:"gov", t:2, p:60, short:"Tenders Authority"},
  {id:"dgsm", n:"Directorate General for Standards and Metrology", s:"gov", t:3, p:52, short:"DGSM"},
  {id:"hp_sohar", n:"Hutchison Ports Sohar", s:"industry", t:2, p:58, short:"HP Sohar"},
  {id:"ligentia", n:"Ligentia Group", s:"industry", t:3, p:55, short:"Ligentia"},
  {id:"oaaaqa", n:"Oman Authority for Academic Accreditation and Quality Assurance of Education", s:"education", t:2, p:60, short:"OAAAQA"},
  {id:"ncfi_oman", n:"National Center for Financial Information", s:"finance", t:2, p:58, short:"NCFI Oman"},
  {id:"zubair_automotive", n:"Zubair Automotive Group LLC", s:"consumer_disc", t:3, p:58, short:"Zubair Automotive"},
  {id:"bahwan_cybertek", n:"Bahwan CyberTek", s:"tech", t:3, p:58, short:"Bahwan CyberTek"},
  {id:"carillion_alawi", n:"Carillion Alawi LLC", s:"industry", t:3, p:54, short:"Carillion Alawi"},
  {id:"zawawi_minerals", n:"Zawawi Minerals LLC", s:"materials", t:3, p:52, short:"Zawawi Minerals"},
  {id:"oman_catering", n:"Oman Catering Company LLC", s:"industry", t:3, p:52, short:"Oman Catering Co."},
  {id:"muscat_pharmacy", n:"Muscat Pharmacy and Stores LLC", s:"health", t:3, p:54, short:"Muscat Pharmacy"},
  {id:"lbh_zawawi_shipping", n:"LBH Zawawi Shipping and Logistics LLC", s:"industry", t:3, p:52, short:"LBH Zawawi Shipping"},
  {id:"fsci_oman", n:"Financial Services Company SAOG", s:"finance", t:3, p:50, short:"FSCI Oman"},
  {id:"topaz_energy", n:"Topaz Energy and Marine", s:"energy", t:3, p:54, short:"Topaz Energy"},
  {id:"takamul_invest", n:"Takamul Investment Company", s:"materials", t:3, p:55, short:"Takamul Invest"},
  {id:"oifc", n:"Oman Investment & Finance Co. SAOG", s:"finance", t:3, p:48, short:"OIFC"},
  {id:"national_ferries", n:"National Ferries Company", s:"industry", t:3, p:54, short:"National Ferries Co"},
  {id:"oq_alt_energy", n:"OQ Alternative Energy", s:"energy", t:2, p:58, short:"OQ Alt. Energy"},
  {id:"ocs_infotech", n:"OCS Infotech", s:"tech", t:3, p:50, short:"OCS Infotech"},
  {id:"abq_education", n:"ABQ Education Group", s:"education", t:3, p:52, short:"ABQ Education Group"},
  {id:"ria_oman", n:"Research and Innovation Authority", s:"gov", t:1, p:66, short:"RIA Oman"},
  {id:"numa_health", n:"Numa Health", s:"health", t:3, p:55, short:"Numa Health"},
  {id:"omsb", n:"Oman Medical Specialty Board", s:"education", t:2, p:58, short:"OMSB"},
  {id:"assarain", n:"Assarain Group", s:"conglomerate", t:3, p:56, short:"Assarain Group"},
  {id:"al_tasnim", n:"Al Tasnim Group", s:"industry", t:3, p:54, short:"Al Tasnim Group"},
  {id:"al_hashar", n:"Al Hashar Group", s:"consumer_disc", t:3, p:56, short:"Al Hashar Group"},
  {id:"al_naba", n:"Al Naba Holding LLC", s:"industry", t:3, p:52, short:"Al Naba Holding"},
  {id:"shanfari", n:"Shanfari Group of Companies", s:"conglomerate", t:3, p:54, short:"Shanfari Group"},
  {id:"al_khonji", n:"Al Khonji Group LLC", s:"conglomerate", t:3, p:52, short:"Al Khonji Group"},
  {id:"national_trading", n:"National Trading Company", s:"industry", t:3, p:52, short:"National Trading Co"},
  {id:"al_madina_real", n:"Al Madina Real Estate Co. SAOC", s:"realestate", t:3, p:50, short:"Al Madina Real Est."},
  {id:"al_bahja", n:"Al Bahja Group", s:"conglomerate", t:3, p:52, short:"Al Bahja Group"},
  {id:"kunooz_oman", n:"Kunooz Oman Holding SAOC", s:"materials", t:3, p:54, short:"Kunooz Oman Holding"},
  {id:"oman_cancer_assoc", n:"Oman Cancer Association", s:"health", t:3, p:52, short:"Oman Cancer Assoc"},
  {id:"sohar_hospital", n:"Sohar Hospital", s:"health", t:2, p:56, short:"Sohar Hospital"},
  {id:"govt_comm_centre", n:"Government Communication Centre", s:"gov", t:2, p:58, short:"Govt Comm Centre"},
];

const PEOPLE = [
  {id:"haitham", n:"H.M. Sultan Haitham bin Tariq Al Said", t:0, p:100, s:"gov", roles:[
    ["com_om","Chairman of the Council of Ministers (Prime Minister)","board","v"],
    ["omgov","Sultan of Oman","political","v"]],
    note:"Also holds the PM, defence, finance and central-bank chairmanships in the Omani system."},
  {id:"theyazin", n:"H.H. Sayyid Theyazin bin Haitham Al Said", t:0, p:80, s:"gov", roles:[
    ["ria_oman","Chairman of the Board of Directors","board","ns"],
    ["ifc_oman","Chairman of the Board; Deputy Prime Minister for Economic Affairs","board","v"],
    ["omgov","Crown Prince","political","v"],
    ["com_om","Minister of Culture, Sports & Youth","political","v"]]},
  {id:"shihab", n:"H.H. Sayyid Shihab bin Tariq Al Said", t:0, p:84, s:"gov", roles:[
    ["com_om","Deputy Prime Minister for Defence Affairs","political","v"]]},
  {id:"fahd", n:"H.H. Sayyid Fahd bin Mahmoud Al Said", t:0, p:76, s:"gov", roles:[
    ["com_om","Deputy Prime Minister for Cabinet Affairs (1994–2026)","political","v","former:until Mar 2026"]],
    note:"Deceased 12 March 2026; Diwan of Royal Court announced the passing (fm.gov.om)."},
  {id:"badr_fm", n:"Sayyid Badr bin Hamad Albusaidi", t:1, p:80, s:"gov", roles:[
    ["mofa_om","Foreign Minister","political","v"]],
    note:"The face of Oman's quiet-mediator diplomacy."},
  {id:"habsi", n:"Sultan bin Salim Al Habsi", t:1, p:80, s:"finance", roles:[
    ["natl_fund_emerg","Administrator (Minister of Finance","board","ns"],
    ["ifc_oman","Deputy Chairman of the Board; Minister of Finance","board","v"],
    ["oq_rpi","Deputy Chairman","board","ns"],
    ["cdaa","Board Member, ex officio (Minister of Finance)","board","v"],
    ["mof_om","Minister of Finance","political","v"]]},
  {id:"yousef_om", n:"Anwar bin Hilal bin Hamdoun Al Jabri", t:1, p:70, s:"gov", roles:[
    ["lst_abob","Director (Deputy Chairman)","board","v"],
    ["utas","Chairman of the University Council","board","v"],
    ["moci_om","Minister of Trade, Industry & Investment Promotion","political","v"]],
    note:"Appointed under Royal Decree 17/2026 (13 Jan 2026), succeeding Qais bin Mohammed Al Yousef as minister."},
  {id:"qais_opaz", n:"Qais bin Mohammed Al Yousef", t:1, p:64, s:"gov", roles:[
    ["ria_oman","Board Member","board","v"],
    ["al_mazunah_fz","Chairman, Public Authority for Special Economic Zones and Free Zones (OPAZ)","board","v"],
    ["duqm","Chairman - OPAZ Board of Directors","board","v"],
    ["opaz","Chairman","board","v"]],
    note:"Lost the Trade/Industry ministry portfolio in the January 2026 reshuffle but retained the OPAZ board chairmanship."},
  {id:"murshidi", n:"Abdulsalam Al Murshidi", t:1, p:82, s:"sovereign", roles:[
    ["ria_oman","Board Member","board","v"],
    ["future_fund_oman","President, Oman Investment Authority","executive","v"],
    ["oia","President","executive","v"]],
    note:"Controls the consolidated sovereign portfolio — OQ, Asyad, Omantel and most state companies sit under OIA."},
  {id:"mamari_oq", n:"Ashraf Hamed Al Mamari", t:2, p:66, s:"energy", roles:[
    ["mawarid_green","Chairman","board","ns"],
    ["lst_abrj","Board Member","board","v"],
    ["oq_rpi","Chairman of the Board of Directors","board","v"],
    ["oq","Group Chief Executive Officer","executive","v"]]},
  {id:"alkindi_asyad", n:"Dr. Ahmed Al Bulushi", t:2, p:58, s:"industry", roles:[
    ["hafeet_rail","Board Member","board","v"],
    ["asyad_drydock","Chief Executive Officer of Asyad Drydock and Infrastructure Services","executive","v"],
    ["asyad","Group CEO (acting)","executive","v","former:until Sep 2026"]],
    note:"ASYAD Group's own executive-team page (asyad.om/who-we-are/executive-team) names Abdulrahman Salim Al Hatmi as Group CEO (non-acting, in the role continuously since 2016); no official source found confirming this person ever held an acting Group CEO role. Marked former pending a corrected source for this person's actual ASYAD role."},
  {id:"alhatmi_asyad", n:"Abdulrahman Salim Al Hatmi", t:2, p:60, s:"industry", roles:[
    ["ligentia","Group Chief Executive Officer of ASYAD Group (which acquired Ligentia)","executive","v"],
    ["asyad_ports","Group Chief Executive Officer (ASYAD Group)","executive","v"],
    ["asyad","Group CEO","executive","v"]]},
  {id:"suhail_bahwan", n:"Suhail Bahwan", t:2, p:70, s:"conglomerate", roles:[
    ["bahwan","Founder & Chairman (–Nov 2025)","board","v","former:until Nov 2025"]],
    note:"Sheikh Suhail Salim Bahwan died on 23 November 2025, aged 86 (Times of Oman / Muscat Daily). Vice Chairperson Amal Suhail Bahwan remains on the group board; the group's site had not named a new chairman as of Sep 2026."},
  {id:"mohammed_zubair", n:"Mohammed Al Zubair", t:2, p:62, s:"conglomerate", roles:[
    ["zubair","Chairman (family)","board","ns"]]},
  {id:"alhadhrami_pdo", n:"Dr. Aflah Al Hadhrami", t:1, p:74, s:"energy", roles:[
    ["pdo","Managing Director","executive","v"]]},
  {id:"almusalmi_cbo", n:"Ahmed bin Jaafar bin Salim Al Musalmi", t:1, p:76, s:"finance", roles:[
    ["fsa_oman","Vice Chairman of the Board of Directors (Governor of Central Bank of Oman)","board","v"],
    ["cbo","Governor","executive","v"]]},
  {id:"alhashar_bankmuscat", n:"Sheikh Waleed Khamis Al Hashar", t:2, p:70, s:"finance", roles:[
    ["cbfs_oman","Board of Trustees Member (Bank Muscat)","board","v"],
    ["bankmuscat","Chief Executive Officer","executive","v"]]},
  {id:"baitfadhil_omantel", n:"Aladdin Abdullah Hassan Baitfadhil", t:2, p:66, s:"comm", roles:[
    ["omantel","Chief Executive Officer","executive","v"]]},
  {id:"naamany_omanlng", n:"Hamed Al Naamany", t:2, p:64, s:"energy", roles:[
    ["omanlng","Chief Executive Officer","executive","v"]]},
  {id:"almahrizi_nama", n:"Ahmed Al Mahrizi", t:2, p:62, s:"utilities", roles:[
    ["nama","Group Chief Executive Officer","executive","v"]]},

  // ===== ADDED SEP 2026 — KEY MINISTRIES PREVIOUSLY MISSING FROM THE MAP =====
  {id:"alaufi_energy", n:"Eng. Salim bin Nasser bin Said Al Aufi", t:1, p:78, s:"energy", roles:[
    ["tra_oman","Chairman of the Board of Directors","board","v"],
    ["apsr_oman","Chairman of the Board of Directors (Minister of Energy and Minerals)","board","v"],
    ["hydrom","Chairman of the Board of Directors","board","v"],
    ["spf","Chairman of the Board of Directors","board","v"],
    ["edo","Chairman and Non-Executive Director","board","v"],
    ["moem_om","Minister of Energy & Minerals","political","v"]],
    note:"Appointed 16 June 2022; retained in the January 2026 Royal Decree 17/2026 cabinet restructuring."},
  {id:"albusaidi_interior", n:"Sayyid Hamoud bin Faisal bin Said Al Busaidi", t:1, p:76, s:"gov", roles:[
    ["moin_om","Minister of Interior","political","v"]],
    note:"Appointed under Royal Decree 17/2026 (13 Jan 2026)."},
  {id:"almaawali_mtcit", n:"Eng. Said bin Hamoud bin Said Al Maawali", t:1, p:70, s:"tech", roles:[
    ["ria_oman","Board Member","board","v"],
    ["tra_oman","Chairman of the Board (ex officio, as Minister of Transport, Communications & IT)","board","v"],
    ["mtcit_om","Minister of Transport, Communications & IT","political","v"]]},
  {id:"alsabti_health", n:"Dr. Hilal bin Ali bin Hilal Al Sabti", t:1, p:70, s:"health", roles:[
    ["ria_oman","Board Member","board","v"],
    ["omsb","Chairman of the Board of Trustees (Minister of Health)","board","v"],
    ["univ_medical_city","Minister of Health and Chairman of the Board, University Medical City","board","v"],
    ["cdaa","Board Member, ex officio (Minister of Health)","board","ns"],
    ["moh_om","Minister of Health","political","v"]],
    note:"Retained under Royal Decree 17/2026 (13 Jan 2026)."},
  {id:"albusaidi_tourism", n:"Sayyid Ibrahim bin Said bin Ibrahim Al Busaidi", t:1, p:64, s:"gov", roles:[
    ["moht_om","Minister of Heritage & Tourism","political","v"]],
    note:"Appointed under Royal Decree 17/2026 (13 Jan 2026), succeeding Salem bin Mohammed Al Mahrouqi."},
  {id:"sheikh_khalid_bin", n:"Sheikh Khalid bin Mustahail Al Mashani", t:2, p:62, s:"finance", roles:[
    ["bankmuscat","Chairman","board","v"]]},
  {id:"sheikh_ahmed_bin", n:"Sheikh Ahmed bin Hamed Al Sadi", t:2, p:62, s:"finance", roles:[
    ["bankmuscat","Deputy Chairman","board","v"]]},
  {id:"dr_faisal_bin", n:"Dr. Faisal bin Abdullah Al Farsi", t:2, p:52, s:"finance", roles:[
    ["spf","Chief Executive Officer","executive","v"],
    ["lst_mhas","Board Member","board","v"],
    ["bankmuscat","Director","board","v"]]},
  {id:"sheikh_said_bin", n:"Sheikh Said bin Mohammed Alharthy", t:2, p:52, s:"finance", roles:[
    ["bankmuscat","Director","board","v"]]},
  {id:"sheikh_dr_saud", n:"Sheikh Dr. Saud bin Mustahail Al Mashani", t:2, p:52, s:"finance", roles:[
    ["bankmuscat","Director","board","v"]]},
  {id:"khalid_nasser_al", n:"Khalid Nasser Al Shamsi", t:2, p:52, s:"finance", roles:[
    ["insead","International Directors Programme (IDP-C)","alumni","v"],
    ["bankmuscat","Director","board","v"]]},
  {id:"dr_saif_bin", n:"Dr. Saif bin Salim Al Harthi", t:2, p:52, s:"finance", roles:[
    ["bankmuscat","Director","board","v"]]},
  {id:"saud_bin_nasser", n:"Saud bin Nasser Al Shukaili", t:2, p:52, s:"finance", roles:[
    ["bankmuscat","Director","board","v"]]},
  {id:"ahmed_faqir_al", n:"Ahmed Faqir Al Bulushi", t:2, p:60, s:"finance", roles:[
    ["bankmuscat","Deputy CEO - Banking","executive","v"]]},
  {id:"sheikha_yousuf_al", n:"Sheikha Yousuf Al Farsi", t:2, p:60, s:"finance", roles:[
    ["bankmuscat","Deputy CEO - Operations","executive","v"]]},
  {id:"ganesh_thangavel", n:"Ganesh Thangavel", t:2, p:60, s:"finance", roles:[
    ["bankmuscat","Deputy CEO - Finance & Investment Banking","executive","v"]]},
  {id:"antonio_gamez_munoz", n:"Antonio Gamez Munoz", t:2, p:58, s:"finance", roles:[
    ["bankmuscat","Chief Risk Officer","executive","v"]]},
  {id:"qais_al_zakwani", n:"Qais Al-Zakwani", t:2, p:62, s:"comm", roles:[
    ["owwc","Chief Executive Officer","executive","v"],
    ["omantel","Chairman","board","v"],
    ["oq","Deputy Chairman","board","v"]]},
  {id:"eng_atif_al", n:"Eng. Atif Al Siyabi", t:2, p:62, s:"comm", roles:[
    ["sct","Chairman","board","v"],
    ["lst_bknz","Board Member","board","v"],
    ["omantel","Deputy Chairman","board","v"]]},
  {id:"aiman_al_hosni", n:"Aiman Al-Hosni", t:2, p:52, s:"comm", roles:[
    ["omantel","Board Member","board","v"]]},
  {id:"bassam_al_jamali", n:"Bassam Al-Jamali", t:2, p:52, s:"comm", roles:[
    ["omantel","Board Member","board","v"]]},
  {id:"dr_faisal_al", n:"Dr. Faisal Al-Farsi", t:2, p:52, s:"comm", roles:[
    ["omantel","Board Member","board","v"]]},
  {id:"khalid_talib_al", n:"Khalid Talib Al Hasani", t:2, p:52, s:"comm", roles:[
    ["omantel","Board Member","board","v"]]},
  {id:"eng_samy_ahmed", n:"Eng. Samy Ahmed Al Ghassany", t:2, p:58, s:"comm", roles:[
    ["omantel","Chief Commercial & Operating Officer","executive","v"]]},
  {id:"ghassan_khamis_al", n:"Ghassan Khamis Al Hashar", t:2, p:58, s:"comm", roles:[
    ["omantel","Chief Financial Officer","executive","v"]]},
  {id:"dr_ghalib_al", n:"Dr. Ghalib Al Hosni", t:2, p:58, s:"comm", roles:[
    ["omantel","Chief People Officer","executive","v"]]},
  {id:"rashad_muhammad_al", n:"Rashad Muhammad Al Zubair", t:2, p:62, s:"finance", roles:[
    ["lst_oab","Chairman","board","v"],
    ["zubair","Chairman","board","v"],
    ["ominvest","Chairman","board","v"]]},
  {id:"sheikh_khalid_abdullah", n:"Sheikh Khalid Abdullah Al Khalili", t:2, p:62, s:"finance", roles:[
    ["lst_liva","Chairman of the Board of Directors","board","ns"],
    ["lst_bknz","Chairman","board","v"],
    ["ominvest","Deputy Chairman","board","v"]]},
  {id:"najat_ali_al", n:"Najat Ali Al Lawati", t:2, p:52, s:"finance", roles:[
    ["ominvest","Director","board","v"]]},
  {id:"khaula_hamood_al", n:"Khaula Hamood Al Harthi", t:2, p:52, s:"finance", roles:[
    ["ominvest","Director","board","v"]]},
  {id:"abdulaziz_mohammed_al", n:"Abdulaziz Mohammed Al-Balushi", t:2, p:58, s:"finance", roles:[
    ["ominvest","Group Chief Executive Officer","executive","v"]]},
  {id:"badar_bin_awadh", n:"Badar bin Awadh Al Shanfari", t:2, p:58, s:"finance", roles:[
    ["ominvest","Chief Operating Officer","executive","v"]]},
  {id:"said_mohamed_al", n:"Said Mohamed Al-Aufi", t:2, p:62, s:"finance", roles:[
    ["sohar_bank","Chairman","board","v"]]},
  {id:"tareq_mohamed_al", n:"Tareq Mohamed Al Mugheiry", t:2, p:62, s:"finance", roles:[
    ["sohar_bank","Deputy Chairman","board","v"]]},
  {id:"salim_mohamed_al", n:"Salim Mohamed Al Mashaikhi", t:2, p:52, s:"finance", roles:[
    ["sohar_bank","Director","board","v"]]},
  {id:"said_ahmed_safrar", n:"Said Ahmed Safrar", t:2, p:52, s:"finance", roles:[
    ["lst_dfin","Chairman","board","ns"],
    ["lst_dgen","Director","board","v"],
    ["lst_didi","Chief Executive Officer","executive","ns"],
    ["sohar_bank","Director","board","v"]]},
  {id:"sheikh_aimen_ahmed", n:"Sheikh Aimen Ahmed Al Hosni", t:2, p:52, s:"finance", roles:[
    ["lst_ones","Chairman","board","ns"],
    ["oman_airports","Chief Executive Officer","executive","v"],
    ["sohar_bank","Director","board","v"]]},
  {id:"ghusen_hilal_al", n:"Ghusen Hilal Al Abri", t:2, p:52, s:"finance", roles:[
    ["sohar_bank","Director","board","v"]]},
  {id:"ahmed_dawood_al", n:"Ahmed Dawood Al Busaidi", t:2, p:52, s:"finance", roles:[
    ["sohar_bank","Director","board","v"]]},
  {id:"abdulwahid_mohamed_al", n:"Abdulwahid Mohamed Al Murshidi", t:2, p:58, s:"finance", roles:[
    ["sohar_bank","Chief Executive Officer","executive","v"]]},
  {id:"craig_barrington_bell", n:"Craig Barrington Bell", t:2, p:58, s:"finance", roles:[
    ["sohar_bank","Chief Financial Officer","executive","v"]]},
  {id:"hamood_abdullah_al", n:"Hamood Abdullah Al Sawai", t:2, p:58, s:"finance", roles:[
    ["sohar_bank","Chief Operating Officer","executive","v"]]},
  {id:"amal_suhail_bahwan", n:"Amal Suhail Bahwan", t:2, p:62, s:"finance", roles:[
    ["lst_atmi","Chairperson of the Board","board","v"],
    ["bahwan","Vice Chairperson","board","v"],
    ["lst_nbob","Chairperson","board","v"]]},
  {id:"sheikh_abdullah_ali", n:"Sheikh Abdullah Ali Al Thani", t:2, p:62, s:"finance", roles:[
    ["lst_nbob","Deputy Chairman","board","v"]]},
  {id:"dr_hisham_ba", n:"Dr. Hisham Ba Omar", t:2, p:52, s:"finance", roles:[
    ["lst_nbob","Director","board","v"]]},
  {id:"al_sayyid_shabib", n:"Al Sayyid Shabib Al Busaidi", t:2, p:52, s:"finance", roles:[
    ["lst_nbob","Director","board","v"]]},
  {id:"fahad_badar", n:"Fahad Badar", t:2, p:52, s:"finance", roles:[
    ["lst_nbob","Director","board","v"]]},
  {id:"stephen_moss", n:"Stephen Moss", t:2, p:52, s:"finance", roles:[
    ["lst_nbob","Director","board","v"]]},
  {id:"shaikh_faisal_al", n:"Shaikh Faisal Al Rawas", t:2, p:52, s:"finance", roles:[
    ["occi","Chairman of the Board of Directors","board","v"],
    ["lst_nbob","Director","board","v"]]},
  {id:"nabil_al_mahrouqi", n:"Nabil Al Mahrouqi", t:2, p:52, s:"finance", roles:[
    ["lst_mhas","Board Member","board","v"],
    ["lst_nbob","Director","board","v"]]},
  {id:"brigadier_jamal_al", n:"Brigadier Jamal Al Tai", t:2, p:52, s:"finance", roles:[
    ["lst_nbob","Director","board","v"]]},
  {id:"abdullah_zahran_al", n:"Abdullah Zahran Al Hinai", t:2, p:58, s:"finance", roles:[
    ["lst_nbob","Chief Executive Officer","executive","v"]]},
  {id:"srinivasaraghava_giridhar", n:"Srinivasaraghava Giridhar", t:2, p:58, s:"finance", roles:[
    ["lst_nbob","Chief Financial Officer","executive","v"]]},
  {id:"mulham_basheer_al", n:"Mulham Basheer Al Jarf", t:2, p:62, s:"energy", roles:[
    ["oq_alt_energy","Chairman, OQ Group Board of Directors (parent of OQ Alternative Energy)","board","v"],
    ["marsa_lng","Chairman of OQ (the Oman National Oil Company)","board","v"],
    ["ifc_oman","Board Director","board","v"],
    ["future_fund_oman","Deputy President for Investment, Oman Investment Authority","executive","v"],
    ["edo","Non-Executive Director","board","v"],
    ["oq","Chairman","board","v"],
    ["oia","Deputy President for Investments","executive","v"]]},
  {id:"hussain_ghalib_al", n:"Hussain Ghalib Al Yafai", t:2, p:52, s:"energy", roles:[
    ["oq","Board Member","board","v"]]},
  {id:"mattar_salim_al", n:"Mattar Salim Al Badi", t:2, p:52, s:"energy", roles:[
    ["mdo","Chief Executive Officer","executive","v"],
    ["oq","Board Member","board","v"]]},
  {id:"li_lei", n:"Li Lei", t:2, p:52, s:"energy", roles:[
    ["oq","Board Member","board","v"]]},
  {id:"dr_sultan_said", n:"Dr. Sultan Said Al Shidhani", t:2, p:52, s:"energy", roles:[
    ["oq","Board Member","board","v"]]},
  {id:"thuraiya_ahmed_al", n:"Thuraiya Ahmed Al Balushi", t:2, p:58, s:"energy", roles:[
    ["oq","Board Member","board","v"],
    ["oia","Acting Chief - Economic Diversification Investments","executive","v"]]},
  {id:"abdulrahman_ahmed_al", n:"Abdulrahman Ahmed Al Harthi", t:2, p:58, s:"energy", roles:[
    ["oq","Chief Assurance Officer","executive","v"]]},
  {id:"abdulwahhab_abdullah_al", n:"Abdulwahhab Abdullah Al Hinai", t:2, p:58, s:"energy", roles:[
    ["oq","General Counsel","executive","v"]]},
  {id:"sabrina_al_bakri", n:"Sabrina Al Bakri", t:2, p:58, s:"energy", roles:[
    ["oq","Chief Financial Officer","executive","v"]]},
  {id:"ali_mohamed_al", n:"Ali Mohamed Al Lawati", t:2, p:58, s:"energy", roles:[
    ["lst_oqbi","Chairman","board","v"],
    ["al_hassan_eng","Chairman","board","ns"],
    ["oq","Chief People & Technology Officer","executive","v"]]},
  {id:"azzan_al_abdullatif", n:"Azzan Al Abdullatif", t:2, p:58, s:"energy", roles:[
    ["oq","Chief Growth Officer","executive","v"]]},
  {id:"muneer_bin_ali", n:"Muneer bin Ali Al Muneeri", t:2, p:58, s:"sovereign", roles:[
    ["future_fund_oman","Deputy President for Operations, Oman Investment Authority","executive","v"],
    ["nitaj","Chairman","board","v"],
    ["oia","Deputy President for Operations","executive","v"]]},
  {id:"dr_saud_al", n:"Dr. Saud Al Habsi", t:2, p:52, s:"sovereign", roles:[
    ["moafwr","Minister of Agriculture, Fisheries and Water Resources","board","v"],
    ["oia","Board Member (Minister of Agriculture Fisheries & Water Resources)","board","v"]]},
  {id:"abdullah_al_harthi", n:"Abdullah Al Harthi", t:2, p:52, s:"sovereign", roles:[
    ["mof_om","Deputy Minister","executive","v"],
    ["fincorp","Chairman of the Board of Directors","board","v"],
    ["oia","Board Member (Undersecretary Ministry of Finance)","board","v"]]},
  {id:"kwa_chong_seng", n:"Kwa Chong Seng", t:2, p:52, s:"sovereign", roles:[
    ["oia","International Board Member","board","v"]]},
  {id:"hussein_ali_al", n:"Hussein Ali Al Rashdi", t:2, p:58, s:"sovereign", roles:[
    ["asyad_ports","Board Member","board","ns"],
    ["oia","Acting Director - Corporate Planning & Performance","executive","v"],
    ["asyad","Board Member","board","v"]]},
  {id:"issa_janjan_al", n:"Issa Janjan Al Balushi", t:2, p:58, s:"sovereign", roles:[
    ["oia","Manager - Economic Diversification Investments","executive","v"],
    ["asyad","Board Member","board","v"]]},
  {id:"dr_musallam_mahad", n:"Dr. Musallam Mahad Qatan", t:2, p:62, s:"industry", roles:[
    ["lst_oqic","Deputy Chairman of the Board","board","v"],
    ["asyad_ports","Chairman","board","v"],
    ["asyad","Chairman","board","v"]]},
  {id:"saif_said_al", n:"Saif Said Al Hamhami", t:2, p:62, s:"industry", roles:[
    ["lst_abrj","Chief Executive Officer","executive","v"],
    ["asyad_ports","Deputy Chairman","board","v"],
    ["asyad","Deputy Chairman (CEO Abraj Energy Services)","board","v"]]},
  {id:"dr_ismail_ahmed", n:"Dr. Ismail Ahmed Al Balushi", t:2, p:52, s:"industry", roles:[
    ["lst_gfic","Non-Independent Director","board","ns"],
    ["asyad_ports","Board Member","board","ns"],
    ["asyad","Board Member","board","v"]]},
  {id:"flemming_dalgaard", n:"Flemming Dalgaard", t:2, p:52, s:"industry", roles:[
    ["asyad_ports","Board Member","board","ns"],
    ["asyad","Board Member","board","v"]]},
  {id:"muhsin_al_rustom", n:"Muhsin Al Rustom", t:2, p:58, s:"industry", roles:[
    ["asyad","Group Chief Finance Officer","executive","v"]]},
  {id:"abdulmalik_al_balushi", n:"Abdulmalik Al Balushi", t:2, p:58, s:"industry", roles:[
    ["asyad","Group Chief People Officer","executive","v"]]},
  {id:"ghaith_al_darmaki", n:"Ghaith Al Darmaki", t:2, p:58, s:"industry", roles:[
    ["asyad","Group Chief Technology Officer","executive","v"]]},
  {id:"ibrahim_al_nadhairi", n:"Ibrahim Al Nadhairi", t:2, p:60, s:"industry", roles:[
    ["asyad_drydock","CEO (Asyad Shipping & Drydock business units)","executive","v"],
    ["soharport","Chairman of the Board","board","v"],
    ["asyad","CEO - Asyad Shipping","executive","v"]]},
  {id:"leyan_al_mawali", n:"Leyan Al Mawali", t:2, p:58, s:"industry", roles:[
    ["asyad","Group Chief Legal Officer","executive","v"]]},
  {id:"ziyad_al_harbi", n:"Ziyad Al Harbi", t:2, p:58, s:"industry", roles:[
    ["soharport","Board Member","board","v"],
    ["asyad","Senior Vice President - Strategy and Planning","executive","v"]]},
  {id:"selim_ismail", n:"Selim Ismail", t:2, p:46, s:"industry", roles:[
    ["asyad","SVP & Group Head of M&A and Portfolio Development","executive","v"]]},
  {id:"scott_smiley", n:"Scott Smiley", t:2, p:58, s:"industry", roles:[
    ["asyad","Chief Commercial Officer","executive","v"]]},
  {id:"juma_al_uraimi", n:"Juma Al Uraimi", t:2, p:46, s:"industry", roles:[
    ["asyad","SVP & Group Head of Business Development","executive","v"]]},
  {id:"mohsin_al_hadhrami", n:"Mohsin Al Hadhrami", t:2, p:62, s:"energy", roles:[
    ["al_mazunah_fz","Board Member, OPAZ","board","v"],
    ["moem_om","Undersecretary of the Ministry of Energy and Minerals","executive","v"],
    ["pdo","Chairman (Undersecretary Ministry of Energy and Minerals)","board","v"]]},
  {id:"isam_al_zadjali", n:"Isam Al Zadjali", t:2, p:52, s:"energy", roles:[
    ["takamul_invest","Chairman","board","ns"],
    ["pdo","Board Representative - Energy Development Oman","board","v"]]},
  {id:"mazin_al_lamki", n:"Mazin Al Lamki", t:2, p:52, s:"energy", roles:[
    ["edo","Chief Executive Officer","executive","v"],
    ["pdo","Board Member (CEO Energy Development Oman)","board","v"]]},
  {id:"sultan_al_mamari", n:"Sultan Al Mamari", t:2, p:52, s:"energy", roles:[
    ["edo","Chief Financial Officer","executive","v"],
    ["pdo","Board Member (CFO Energy Development Oman)","board","v"]]},
  {id:"azhar_bin_ahmed", n:"Azhar bin Ahmed Al Kindi", t:2, p:52, s:"energy", roles:[
    ["edo","Chief Operating Officer","executive","v"],
    ["pdo","Board Member (COO Energy Development Oman)","board","v"]]},
  {id:"ali_al_janabi", n:"Ali Al-Janabi", t:2, p:62, s:"energy", roles:[
    ["pdo","Board Member (Shell Country Chairman in Oman)","board","v"],
    ["omanlng","Board Member","board","v"]]},
  {id:"fares_al_khazen", n:"Fares Al-Khazen", t:2, p:52, s:"energy", roles:[
    ["pdo","Board Member (TotalEnergies Director)","board","v"]]},
  {id:"sami_baqi", n:"Sami Baqi", t:2, p:58, s:"energy", roles:[
    ["pdo","Executive Director Technical","executive","v"]]},
  {id:"farid_al_harthy", n:"Farid Al Harthy", t:2, p:58, s:"energy", roles:[
    ["pdo","Executive Director Business Support","executive","v"]]},
  {id:"antonio_armando", n:"Antonio Armando", t:2, p:58, s:"energy", roles:[
    ["pdo","Executive Director Finance","executive","v"]]},
  {id:"salman_al_maimani", n:"Salman Al Maimani", t:2, p:58, s:"energy", roles:[
    ["pdo","HSE Director","executive","v"]]},
  {id:"eng_saeed_bin", n:"Eng. Saeed bin Hamoud Al Maawali", t:2, p:62, s:"industry", roles:[
    ["mtcit_om","Minister of Transport, Communications and Information Technology","executive","v"],
    ["omanair","Executive Chairman","board","ns"]]},
  {id:"stephen_kavanagh", n:"Stephen Kavanagh", t:2, p:52, s:"industry", roles:[
    ["omanair","Board Member","board","ns"]]},
  {id:"christopher_mueller", n:"Christopher Mueller", t:2, p:52, s:"industry", roles:[
    ["omanair","Board Member","board","ns"]]},
  {id:"antonio_de_menezes", n:"Antonio De Menezes", t:2, p:52, s:"industry", roles:[
    ["omanair","Board Member","board","ns"]]},
  {id:"ahmed_tufail_al", n:"Ahmed Tufail Al Rahman", t:2, p:52, s:"industry", roles:[
    ["omanair","Board Member","board","ns"]]},
  {id:"abdul_rahman_bin", n:"Abdul Rahman bin Harith Al Busaidi", t:2, p:52, s:"industry", roles:[
    ["omanair","Board Member","board","ns"]]},
  {id:"haitham_bin_muhammad", n:"Haitham bin Muhammad Al Ghassani", t:2, p:52, s:"industry", roles:[
    ["omanair","Board Member","board","ns"]]},
  {id:"con_korfiatis", n:"Con Korfiatis", t:2, p:52, s:"industry", roles:[
    ["omanair","Chief Executive Officer (2024–Sep 2026)","executive","ns","former:until Sep 2026"],
    ["omanair","Advisor to the CEO","executive","ns"]]},
  {id:"nasser_al_sharji", n:"Nasser Al Sharji", t:2, p:60, s:"industry", roles:[
    ["omanair","Chief Executive Officer","executive","ns"]]},
  {id:"hamood_al_alawi", n:"Hamood Al Alawi", t:2, p:60, s:"industry", roles:[
    ["omanair","Deputy Chief Executive Officer","executive","ns"]]},
  {id:"paul_starrs", n:"Paul Starrs", t:2, p:58, s:"industry", roles:[
    ["omanair","Chief Commercial Officer","executive","ns"]]},
  {id:"eng_abdul_hafidh", n:"Eng. Abdul Hafidh Salim Rajab Al Ojaili", t:2, p:62, s:"finance", roles:[
    ["lst_bkdb","Chairman","board","v"]]},
  {id:"ahmed_said_mohammed", n:"Ahmed Said Mohammed Al Mahrezi", t:2, p:62, s:"finance", roles:[
    ["lst_bkdb","Deputy Chairman","board","v"]]},
  {id:"mohammed_yousuf_alawi", n:"Mohammed Yousuf Alawi Al Ibrahim", t:2, p:52, s:"finance", roles:[
    ["lst_bkdb","Board Member","board","v"]]},
  {id:"tariq_abdul_hafidh", n:"Tariq Abdul Hafidh Al Aujaili", t:2, p:52, s:"finance", roles:[
    ["lst_dics","Vice Chairman","board","v"],
    ["lst_bkdb","Board Member","board","v"]]},
  {id:"khalid_said_salim", n:"Khalid Said Salim Al Wahaibi", t:2, p:52, s:"finance", roles:[
    ["lst_aofs","Chairman of the Board of Directors","board","ns"],
    ["lst_ngci","Vice Chairman","board","ns"],
    ["lst_bkdb","Board Member","board","v"]]},
  {id:"tariq_salim_mustahil", n:"Tariq Salim Mustahil Al Mashani", t:2, p:52, s:"finance", roles:[
    ["lst_bkdb","Board Member","board","v"]]},
  {id:"ahmed_sultan_rashid", n:"Ahmed Sultan Rashid Al Yaqoubi", t:2, p:52, s:"finance", roles:[
    ["lst_bkdb","Board Member","board","v"]]},
  {id:"zahir_marhoon_mohammed", n:"Zahir Marhoon Mohammed Al Abri", t:2, p:52, s:"finance", roles:[
    ["lst_bkdb","Board Member","board","v"]]},
  {id:"khalid_sulaiman_salim", n:"Khalid Sulaiman Salim Al Kamyani", t:2, p:52, s:"finance", roles:[
    ["lst_bkdb","Board Member","board","v"]]},
  {id:"karumathil_gopakumar", n:"Karumathil Gopakumar", t:2, p:60, s:"finance", roles:[
    ["lst_bkdb","Acting Chief Executive Officer","executive","v"]]},
  {id:"amor_said_mohamed", n:"Amor Said Mohamed Al Amri", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Chief Islamic Banking Officer","executive","v"]]},
  {id:"amjad_iqbal_hassan", n:"Amjad Iqbal Hassan Al Lawati", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Chief Corporate Services Officer","executive","v"]]},
  {id:"ahmed_said_salim", n:"Ahmed Said Salim Al Ibrahim", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Chief Retail & Government Banking Officer","executive","v"]]},
  {id:"mallikarjuna_korisepati", n:"Mallikarjuna Korisepati", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Chief Wholesale Banking Officer","executive","v"]]},
  {id:"tariq_saleh_mohamed", n:"Tariq Saleh Mohamed Taha", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Chief Information Officer","executive","v"]]},
  {id:"khalid_salim_ali", n:"Khalid Salim Ali Al Hamadani", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Chief Human Resources Officer","executive","v"]]},
  {id:"leen_kumar_sugumaran", n:"Leen Kumar Sugumaran", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Chief Risk Officer","executive","v"]]},
  {id:"vikesh_mirani", n:"Vikesh Mirani", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Chief Financial Officer","executive","v"]]},
  {id:"ezideen_juma_mohamed", n:"Ezideen Juma Mohamed Al Mazroui", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Acting Chief Internal Auditor","executive","v"]]},
  {id:"ali_khamis_hussain", n:"Ali Khamis Hussain Al Zadjali", t:2, p:58, s:"finance", roles:[
    ["lst_bkdb","Chief Compliance Officer","executive","v"]]},
  {id:"abdulwahhab_al_hinai", n:"Abdulwahhab Al Hinai", t:2, p:62, s:"utilities", roles:[
    ["lst_mspw","Chairman","board","ns"],
    ["lst_oqgn","Chairman","board","v"]]},
  {id:"ayad_al_balushi", n:"Ayad Al Balushi", t:2, p:62, s:"utilities", roles:[
    ["lst_abrj","Chairman","board","v"],
    ["omran","Chief Executive Officer","executive","v"],
    ["lst_oqgn","Deputy Chairman","board","v"]]},
  {id:"fathi_al_balushi", n:"Fathi Al Balushi", t:2, p:52, s:"utilities", roles:[
    ["lst_oqgn","Board Member","board","v"]]},
  {id:"raiya_al_salmi", n:"Raiya Al Salmi", t:2, p:52, s:"utilities", roles:[
    ["lst_oqgn","Board Member","board","v"]]},
  {id:"sultan_al_burtmani", n:"Sultan Al Burtmani", t:2, p:52, s:"utilities", roles:[
    ["lst_oqgn","Board Member","board","v"]]},
  {id:"ben_de_waele", n:"Ben De Waele", t:2, p:52, s:"utilities", roles:[
    ["lst_oqgn","Board Member","board","v"]]},
  {id:"irfan_mian", n:"Irfan Mian", t:2, p:52, s:"utilities", roles:[
    ["lst_oqgn","Board Member","board","v"]]},
  {id:"mansoor_ali_al", n:"Mansoor Ali Al Abdali", t:2, p:60, s:"utilities", roles:[
    ["lst_oqgn","Chief Executive Officer","executive","v"]]},
  {id:"faisal_al_mamari", n:"Faisal Al Mamari", t:2, p:58, s:"utilities", roles:[
    ["lst_oqgn","Chief People, Technology & Culture Officer","executive","v"]]},
  {id:"sultan_al_balushi", n:"Sultan Al Balushi", t:2, p:58, s:"utilities", roles:[
    ["lst_oqgn","Acting Chief Finance Officer","executive","v"]]},
  {id:"saif_al_hosni", n:"Saif Al Hosni", t:2, p:58, s:"utilities", roles:[
    ["lst_oqgn","Chief Business Development & Commercial Officer","executive","v"]]},
  {id:"khalifa_al_makhmari", n:"Khalifa Al Makhmari", t:2, p:58, s:"utilities", roles:[
    ["omanflour","Executive Committee Member","board","v"],
    ["lst_oqgn","Chief Operating Officer","executive","v"]]},
  {id:"haitham_al_lawati", n:"Haitham Al Lawati", t:2, p:58, s:"utilities", roles:[
    ["lst_oqgn","General Counsel","executive","v"]]},
  {id:"ahmed_al_abdali", n:"Ahmed Al Abdali", t:2, p:46, s:"utilities", roles:[
    ["lst_oqgn","Head of Internal Audit","executive","v"]]},
  {id:"sultan_al_habsi", n:"Sultan Al Habsi", t:2, p:62, s:"sovereign", roles:[
    ["mof_om","Minister of Finance","executive","v"],
    ["future_fund_oman","Chairman, Oman Investment Authority Board of Directors","board","v"],
    ["oia","Chairman of the Board","board","v"]]},
  {id:"salim_al_aufi", n:"Salim Al Aufi", t:2, p:62, s:"sovereign", roles:[
    ["ria_oman","Board Member","board","v"],
    ["oia","Vice Chairman of the Board","board","v"]]},
  {id:"saud_al_habsi", n:"Saud Al Habsi", t:2, p:52, s:"sovereign", roles:[
    ["oia","Board Member","board","v"]]},
  {id:"abdulsalam_bin_mohammed", n:"Abdulsalam bin Mohammed Al Murshidi", t:2, p:58, s:"sovereign", roles:[
    ["ifc_oman","Board Director; Chairman of Oman Investment Authority","board","v"],
    ["oia","President of OIA","executive","v"]]},
  {id:"majid_salim_al", n:"Majid Salim Al Fannah Al Araimi", t:2, p:62, s:"industry", roles:[
    ["lst_gecs","Chairman","board","v"]]},
  {id:"mohiuddin_mohamad_ali", n:"Mohiuddin Mohamad Ali", t:2, p:62, s:"industry", roles:[
    ["natl_univ_sci","Director of the University Executive Board","board","v"],
    ["lst_gecs","Vice Chairman","board","v"]]},
  {id:"shihab_salem_al", n:"Shihab Salem Al Barwani", t:2, p:52, s:"industry", roles:[
    ["lst_gecs","Board Member","board","v"]]},
  {id:"mohamed_taqi_al", n:"Mohamed Taqi Al Jamalani", t:2, p:52, s:"industry", roles:[
    ["lst_gecs","Board Member","board","v"]]},
  {id:"asim_salim_al", n:"Asim Salim Al Ghailani", t:2, p:52, s:"industry", roles:[
    ["lst_gecs","Board Member","board","v"]]},
  {id:"qais_mohammed_al", n:"Qais Mohammed Al Fannah Al Araimi", t:2, p:52, s:"industry", roles:[
    ["lst_gecs","Board Member","board","v"]]},
  {id:"seetharaman_sridharan", n:"Seetharaman Sridharan", t:2, p:52, s:"industry", roles:[
    ["lst_gecs","Board Member","board","v"]]},
  {id:"mahmoud_al_hashmi", n:"Mahmoud Al Hashmi", t:2, p:60, s:"energy", roles:[
    ["lst_oqep","Chief Executive Officer","executive","v"]]},
  {id:"khalid_al_qassabi", n:"Khalid Al Qassabi", t:2, p:58, s:"energy", roles:[
    ["lst_oqep","Chief Financial Officer","executive","v"]]},
  {id:"anwar_al_kharusi", n:"Anwar Al Kharusi", t:2, p:60, s:"energy", roles:[
    ["lst_oqep","Chief Executive Commercial & Acting General Counsel","executive","v"]]},
  {id:"jamal_al_naamani", n:"Jamal Al Naamani", t:2, p:58, s:"energy", roles:[
    ["lst_oqep","Chief Operating Officer","executive","v"]]},
  {id:"said_al_hashmi", n:"Said Al Hashmi", t:2, p:60, s:"energy", roles:[
    ["lst_oqep","Chief Executive People, Technology and Culture","executive","v"]]},
  {id:"abdul_aziz_saud", n:"Abdul Aziz Saud Al Raisi", t:2, p:62, s:"energy", roles:[
    ["lst_ooms","Chairman","board","v"]]},
  {id:"hussain_abdul_ridha", n:"Hussain Abdul Ridha Al-Lawati", t:2, p:52, s:"energy", roles:[
    ["lst_ooms","Board Member","board","v"]]},
  {id:"areej_ahmed_al", n:"Areej Ahmed Al Touqi", t:2, p:52, s:"energy", roles:[
    ["lst_ooms","Board Member","board","v"]]},
  {id:"hussain_ali_hamad", n:"Hussain Ali Hamad Al-Rashdi", t:2, p:52, s:"energy", roles:[
    ["lst_ooms","Board Member","board","v"]]},
  {id:"mashael_yaseen_moosa", n:"Mashael Yaseen Moosa", t:2, p:52, s:"energy", roles:[
    ["lst_abrj","Board Member","board","v"],
    ["lst_ooms","Board Member","board","v"]]},
  {id:"adil_abdullah_al", n:"Adil Abdullah Al Yahyai", t:2, p:52, s:"energy", roles:[
    ["lst_ooms","Board Member","board","v"]]},
  {id:"xu_gang", n:"Xu Gang", t:2, p:62, s:"materials", roles:[
    ["lst_ocoi","Chairman","board","v"]]},
  {id:"chen_qian", n:"Chen Qian", t:2, p:62, s:"materials", roles:[
    ["lst_ocoi","Vice Chairman","board","v"]]},
  {id:"su_hao", n:"Su Hao", t:2, p:52, s:"materials", roles:[
    ["lst_ocoi","Board Member","board","v"]]},
  {id:"wang_jiajun", n:"Wang Jiajun", t:2, p:52, s:"materials", roles:[
    ["lst_ocoi","Board Member","board","v"]]},
  {id:"al_muatsim_al", n:"Al-Muatsim Al-Mutairi", t:2, p:52, s:"materials", roles:[
    ["lst_ocoi","Board Member","board","v"]]},
  {id:"najat_ali_abdul", n:"Najat Ali Abdul Hussain Al Lawati", t:2, p:52, s:"materials", roles:[
    ["lst_ocoi","Board Member","board","v"]]},
  {id:"abdullah_mohammed_ali", n:"Abdullah Mohammed Ali Al Ma'mari", t:2, p:52, s:"materials", roles:[
    ["lst_abrj","Board Member","board","v"],
    ["lst_mhas","Board Member","board","v"],
    ["lst_ocoi","Board Member","board","v"]]},
  {id:"said_al_aufi", n:"Said Al Aufi", t:2, p:62, s:"tech", roles:[
    ["ithca","Chairman","board","v"]]},
  {id:"al_mutasim_al", n:"Al Mutasim Al Sariri", t:2, p:62, s:"tech", roles:[
    ["omran","Vice Chairman","board","v"],
    ["ithca","Deputy Chairman","board","v"]]},
  {id:"nasser_al_fanna", n:"Nasser Al Fanna", t:2, p:52, s:"tech", roles:[
    ["ithca","Board Member","board","v"]]},
  {id:"sulaiman_al_rawahi", n:"Sulaiman Al Rawahi", t:2, p:52, s:"tech", roles:[
    ["ithca","Board Member","board","v"]]},
  {id:"wafaa_al_amri", n:"Wafaa Al Amri", t:2, p:52, s:"tech", roles:[
    ["ithca","Board Member","board","v"]]},
  {id:"mohab_al_hinai", n:"Mohab Al Hinai", t:2, p:52, s:"tech", roles:[
    ["ithca","Board Member","board","v"]]},
  {id:"wijdan_al_lawati", n:"Wijdan Al Lawati", t:2, p:52, s:"tech", roles:[
    ["ithca","Board Member","board","v"]]},
  {id:"sheikh_majid_ali", n:"Sheikh Majid Ali Majid Al Mamari", t:2, p:62, s:"finance", roles:[
    ["lst_bknz","Vice Chairman","board","v"]]},
  {id:"mr_ahmed_salem", n:"Mr. Ahmed Salem Mohamed Al Busaidi", t:2, p:52, s:"finance", roles:[
    ["lst_bknz","Board Member","board","v"]]},
  {id:"mr_salim_ali", n:"Mr. Salim Ali Said Al Hinai", t:2, p:52, s:"finance", roles:[
    ["lst_bknz","Board Member","board","v"]]},
  {id:"mr_abdulaziz_said", n:"Mr. Abdulaziz Said Al Shidhani", t:2, p:52, s:"finance", roles:[
    ["lst_bknz","Board Member","board","v"]]},
  {id:"mr_nasser_rashid", n:"Mr. Nasser Rashid Saif Al Shabli", t:2, p:52, s:"finance", roles:[
    ["lst_bknz","Board Member","board","v"]]},
  {id:"mr_tariq_atiq", n:"Mr. Tariq Atiq", t:2, p:60, s:"finance", roles:[
    ["lst_bknz","Chief Executive Officer","executive","v"]]},
  {id:"mr_mujahid_said", n:"Mr. Mujahid Said Daud Al Zadjaly", t:2, p:58, s:"finance", roles:[
    ["lst_bknz","General Manager – Chief Information Technology Officer","executive","v"]]},
  {id:"mr_mohamed_fida", n:"Mr. Mohamed Fida Hussain", t:2, p:58, s:"finance", roles:[
    ["lst_bknz","General Manager – Chief Risk Management Officer","executive","v"]]},
  {id:"mr_nasser_said", n:"Mr. Nasser Said Al Lamki", t:2, p:58, s:"finance", roles:[
    ["lst_bknz","General Manager – Chief Internal Audit Officer","executive","v"]]},
  {id:"mr_salim_rashid", n:"Mr. Salim Rashid Al Maharbi", t:2, p:58, s:"finance", roles:[
    ["lst_bknz","Deputy General Manager – Chief Financial Officer","executive","v"]]},
  {id:"dr_ali_salim", n:"Dr. Ali Salim Al Shekaili", t:2, p:58, s:"finance", roles:[
    ["lst_bknz","Deputy General Manager – Chief Transformation Officer","executive","v"]]},
  {id:"mr_mohammed_juma", n:"Mr. Mohammed Juma Al Ghassani", t:2, p:58, s:"finance", roles:[
    ["lst_bknz","Deputy General Manager – Chief Retail Officer","executive","v"]]},
  {id:"mr_saif_abdullah", n:"Mr. Saif Abdullah Al Rawahi", t:2, p:58, s:"finance", roles:[
    ["lst_bknz","Deputy General Manager – Chief Corporate & Government Banking Officer","executive","v"]]},
  {id:"mr_mohamed_iqbal", n:"Mr. Mohamed Iqbal Mahrab Al Balushi", t:2, p:46, s:"finance", roles:[
    ["lst_bknz","Assistant General Manager – Operations","executive","v"]]},
  {id:"ms_haifa_abdul", n:"Ms. Haifa Abdul Ali Al Lawati", t:2, p:46, s:"finance", roles:[
    ["lst_bknz","Assistant General Manager – Human Resources","executive","v"]]},
  {id:"mr_rashad_al", n:"Mr. Rashad Al Dohh", t:2, p:46, s:"finance", roles:[
    ["lst_bknz","Head of Strategy & Investor Relations","executive","v"]]},
  {id:"ms_jamila_wali", n:"Ms. Jamila Wali Mohammed Al Balushi", t:2, p:46, s:"finance", roles:[
    ["lst_bknz","Head of Compliance","executive","v"]]},
  {id:"mr_muhammad_ahsan", n:"Mr. Muhammad Ahsan", t:2, p:58, s:"finance", roles:[
    ["lst_bknz","Senior Head – Treasury & Global Markets – Investment Banking & International Business","executive","v"]]},
  {id:"dr_mansour_al", n:"Dr. Mansour Al Qudah", t:2, p:46, s:"finance", roles:[
    ["lst_bknz","Head of Shari'a Compliance","executive","v"]]},
  {id:"mr_hatem_alghazali", n:"Mr. Hatem Alghazali", t:2, p:46, s:"finance", roles:[
    ["lst_bknz","Head of Legal Department and Board Secretary","executive","v"]]},
  {id:"saud_al_shukaily", n:"Saud Al Shukaily", t:2, p:62, s:"energy", roles:[
    ["omanlng","Chairman","board","v"]]},
  {id:"h_h_sayyid", n:"H.H. Sayyid Juland Jaifar Al Said", t:2, p:62, s:"energy", roles:[
    ["omanlng","Deputy Chairman","board","v"]]},
  {id:"dr_saleh_al", n:"Dr. Saleh Al Anboori", t:2, p:52, s:"energy", roles:[
    ["edo","Non-Executive Director","board","v"],
    ["omanlng","Board Member","board","v"]]},
  {id:"khalid_al_khatib", n:"Khalid Al Khatib", t:2, p:52, s:"energy", roles:[
    ["omanlng","Board Member","board","v"]]},
  {id:"fares_el_khazen", n:"Fares El Khazen", t:2, p:52, s:"energy", roles:[
    ["omanlng","Board Member","board","v"]]},
  {id:"sungpyo_wi", n:"Sungpyo Wi", t:2, p:52, s:"energy", roles:[
    ["omanlng","Board Member","board","v"]]},
  {id:"maria_ribeiro", n:"Maria Ribeiro", t:2, p:52, s:"energy", roles:[
    ["omanlng","Board Member","board","v"]]},
  {id:"khamis_al_hashmi", n:"Khamis Al Hashmi", t:2, p:58, s:"energy", roles:[
    ["omanlng","Chief Financial Officer","executive","v"]]},
  {id:"mohammed_al_naseeb", n:"Mohammed Al Naseeb", t:2, p:58, s:"energy", roles:[
    ["omanlng","Chief Operating Officer","executive","v"]]},
  {id:"mahmoud_al_balushi", n:"Mahmoud Al Balushi", t:2, p:58, s:"energy", roles:[
    ["omanlng","Chief Commercial Officer","executive","v"]]},
  {id:"ahmed_awladthani", n:"Ahmed AwladThani", t:2, p:58, s:"energy", roles:[
    ["omanlng","Chief Corporate Services Officer","executive","v"]]},
  {id:"aliya_al_aufi", n:"Aliya Al Aufi", t:2, p:58, s:"energy", roles:[
    ["omanlng","Chief People and Culture Officer","executive","v"]]},
  {id:"cinzia_faris", n:"Cinzia Farisè", t:2, p:62, s:"industry", roles:[
    ["lst_ocai","Chairperson","board","v"]]},
  {id:"mohamed_al_lawati", n:"Mohamed Al Lawati", t:2, p:62, s:"industry", roles:[
    ["lst_ndti","Chairman","board","v"],
    ["lst_ocai","Vice Chairperson","board","v"]]},
  {id:"sayyid_shabib_al", n:"Sayyid Shabib Al Busaidi", t:2, p:52, s:"industry", roles:[
    ["spf","Deputy CEO for Social Protection Affairs","executive","ns"],
    ["lst_ocai","Board Member","board","v"]]},
  {id:"laura_figini", n:"Laura Figini", t:2, p:52, s:"industry", roles:[
    ["lst_ocai","Board Member","board","v"]]},
  {id:"fabrizio_rutschmann", n:"Fabrizio Rutschmann", t:2, p:52, s:"industry", roles:[
    ["lst_ocai","Board Member","board","v"]]},
  {id:"yasser_al_rashdi", n:"Yasser Al Rashdi", t:2, p:52, s:"industry", roles:[
    ["lst_ocai","Board Member","board","v"]]},
  {id:"ian_prescott", n:"Ian Prescott", t:2, p:52, s:"industry", roles:[
    ["lst_ocai","Board Member","board","v"]]},
  {id:"samir_j_fancy", n:"Samir J Fancy", t:2, p:62, s:"industry", roles:[
    ["lst_rnss","Chairman","board","v"]]},
  {id:"ali_hassan_sulaiman", n:"Ali Hassan Sulaiman Al Lawati", t:2, p:62, s:"industry", roles:[
    ["lst_rnss","Deputy Chairman","board","v"]]},
  {id:"sayyid_tarik_bin", n:"Sayyid Tarik bin Shabib Al Said", t:2, p:52, s:"industry", roles:[
    ["lst_rnss","Board Member","board","v"]]},
  {id:"hamad_mohammad_al", n:"Hamad Mohammad Al Wahaibi", t:2, p:52, s:"industry", roles:[
    ["omanflour","Vice Chairman of the Board of Directors","board","v"],
    ["lst_rnss","Board Member","board","v"]]},
  {id:"michael_brown", n:"Michael Brown", t:2, p:52, s:"industry", roles:[
    ["lst_rnss","Board Member","board","v"]]},
  {id:"jamal_said_al", n:"Jamal Said Al Taie", t:2, p:52, s:"industry", roles:[
    ["lst_rnss","Board Member","board","v"]]},
  {id:"ahmed_abdullah_alkhonji", n:"Ahmed Abdullah Alkhonji", t:2, p:52, s:"industry", roles:[
    ["lst_rnss","Board Member","board","v"]]},
  {id:"andrew_dawson", n:"Andrew Dawson", t:2, p:60, s:"industry", roles:[
    ["lst_rnss","Chief Executive Officer","executive","v"]]},
  {id:"juma_al_khamisi", n:"Juma Al Khamisi", t:2, p:58, s:"industry", roles:[
    ["lst_rnss","Chief Financial Officer","executive","v"]]},
  {id:"mohana_prabhakar", n:"Mohana Prabhakar", t:2, p:58, s:"industry", roles:[
    ["lst_rnss","Chief Corporate Affairs Officer","executive","v"]]},
  {id:"saikat_bhattacharya", n:"Saikat Bhattacharya", t:2, p:58, s:"industry", roles:[
    ["lst_rnss","Chief Commercial Officer","executive","v"]]},
  {id:"stephen_r_thomas", n:"Stephen R Thomas", t:2, p:60, s:"industry", roles:[
    ["lst_rnss","CEO Emeritus","executive","v"]]},
  {id:"saif_salim_saif", n:"Saif Salim Saif Al Harthi", t:2, p:62, s:"energy", roles:[
    ["lst_mhas","Chairman","board","v"]]},
  {id:"sheikh_mohammed_bin", n:"Sheikh Mohammed bin Sultan bin Khalifa Al Nahyan", t:2, p:62, s:"energy", roles:[
    ["lst_mhas","Deputy Chairman","board","v"]]},
  {id:"mohammed_saif_muaded", n:"Mohammed Saif Muaded Al Kaabi", t:2, p:52, s:"energy", roles:[
    ["lst_mhas","Board Member","board","v"]]},
  {id:"ibrahim_mohammed_hamed", n:"Ibrahim Mohammed Hamed Al-Harthi", t:2, p:52, s:"energy", roles:[
    ["lst_mhas","Board Member","board","v"]]},
  {id:"teije_smittenaar", n:"Teije Smittenaar", t:2, p:62, s:"industry", roles:[
    ["soharport","Vice-Chairman","board","v"]]},
  {id:"jeroen_steens", n:"Jeroen Steens", t:2, p:52, s:"industry", roles:[
    ["soharport","Board Member","board","v"]]},
  {id:"alaa_al_bahrani", n:"Alaa Al Bahrani", t:2, p:52, s:"industry", roles:[
    ["soharport","Board Member","board","v"]]},
  {id:"al_khatab_al", n:"Al Khatab Al Maani", t:2, p:52, s:"industry", roles:[
    ["soharport","Board Member","board","v"]]},
  {id:"eric_van_der", n:"Eric Van Der Schans", t:2, p:52, s:"industry", roles:[
    ["soharport","Board Member","board","v"]]},
  {id:"emile_hoogsteden", n:"Emile Hoogsteden", t:2, p:60, s:"industry", roles:[
    ["soharport","Chief Executive Officer - SOHAR Port","executive","v"]]},
  {id:"raid_al_rubaiey", n:"Raid Al Rubaiey", t:2, p:60, s:"industry", roles:[
    ["soharport","Chief Executive Officer - SOHAR Freezone; Deputy CEO - SOHAR Port","executive","v"]]},
  {id:"mohammed_al_shizawi", n:"Mohammed Al Shizawi", t:2, p:46, s:"industry", roles:[
    ["soharport","VP People and Support Services","executive","v"]]},
  {id:"ahmed_al_hosni", n:"Ahmed Al Hosni", t:2, p:46, s:"industry", roles:[
    ["soharport","VP Finance","executive","v"]]},
  {id:"hilal_al_adawi", n:"Hilal Al Adawi", t:2, p:46, s:"industry", roles:[
    ["soharport","VP Strategy Affairs","executive","v"]]},
  {id:"ali_al_yamani", n:"Ali Al Yamani", t:2, p:46, s:"industry", roles:[
    ["soharport","VP Technical","executive","v"]]},
  {id:"batti_al_shibli", n:"Batti Al Shibli", t:2, p:58, s:"industry", roles:[
    ["soharport","Harbor Master","executive","v"]]},
  {id:"dimitri_van_eekelen", n:"Dimitri Van Eekelen", t:2, p:46, s:"industry", roles:[
    ["soharport","VP Commercial","executive","v"]]},
  {id:"jasim_al_yamani", n:"Jasim Al Yamani", t:2, p:46, s:"industry", roles:[
    ["soharport","VP Technology","executive","v"]]},
  {id:"abdullah_al_abri", n:"Abdullah Al Abri", t:2, p:46, s:"industry", roles:[
    ["soharport","VP Sustainability","executive","v"]]},
  {id:"azzan_qassim_al", n:"Azzan Qassim Al Busaidi", t:2, p:62, s:"consumer_disc", roles:[
    ["moht_om","Undersecretary of the Ministry of Heritage and Tourism for Tourism","executive","ns"],
    ["omran","Chairman","board","v"]]},
  {id:"hanaa_mohamed_al", n:"Hanaa Mohamed Al Kharusi", t:2, p:52, s:"consumer_disc", roles:[
    ["omran","Board Member","board","v"]]},
  {id:"keyth_pisani", n:"Keyth Pisani", t:2, p:52, s:"consumer_disc", roles:[
    ["omran","Board Member","board","v"]]},
  {id:"ali_mohammed_al", n:"Ali Mohammed Al Battashi", t:2, p:52, s:"consumer_disc", roles:[
    ["omran","Board Member","board","v"]]},
  {id:"al_dhiya_ali", n:"Al Dhiya Ali Zahir Al Hinai", t:2, p:52, s:"consumer_disc", roles:[
    ["omran","Board Member","board","v"]]},
  {id:"fahad_sultan_issa", n:"Fahad Sultan Issa Al Ismaili", t:2, p:52, s:"consumer_disc", roles:[
    ["omran","Board Member","board","v"]]},
  {id:"badar_hamad_al", n:"Badar Hamad Al Abri", t:2, p:58, s:"consumer_disc", roles:[
    ["omran","Chief Operations Officer","executive","v"]]},
  {id:"saif_sulaiman_al", n:"Saif Sulaiman Al Yarubi", t:2, p:58, s:"consumer_disc", roles:[
    ["omran","Chief Financial Officer","executive","v"]]},
  {id:"hilal_masoud_al", n:"Hilal Masoud Al Jadidi", t:2, p:58, s:"consumer_disc", roles:[
    ["omran","Chief Human Capital Officer","executive","v"]]},
  {id:"waleed_salim_al", n:"Waleed Salim Al Abri", t:2, p:58, s:"consumer_disc", roles:[
    ["omran","Chief Internal Auditor","executive","v"]]},
  {id:"khalid_nasser_al_b", n:"Khalid Nasser Al Kindi", t:2, p:46, s:"consumer_disc", roles:[
    ["omran","General Manager of PMO","executive","v"]]},
  {id:"nasser_bin_khamis", n:"Nasser bin Khamis Al Jashmi", t:2, p:62, s:"energy", roles:[
    ["oq_rpi","Director","board","ns"],
    ["tax_authority_oman","Chairman","executive","v"],
    ["edo","Deputy Chairman and Non-Executive Director","board","v"]]},
  {id:"abdullah_bin_salim", n:"Abdullah bin Salim Al Harthy", t:2, p:52, s:"energy", roles:[
    ["edo","Non-Executive Director","board","v"]]},
  {id:"mohammed_al_harrasi", n:"Mohammed Al Harrasi", t:2, p:58, s:"energy", roles:[
    ["edo","Chief Business & Corporate Support","executive","v"]]},
  {id:"badar_al_kharusi", n:"Badar Al Kharusi", t:2, p:62, s:"materials", roles:[
    ["mdo","Chairman","board","v"]]},
  {id:"issa_al_abdali", n:"Issa Al-Abdali", t:2, p:58, s:"materials", roles:[
    ["mdo","Group Chief Financial Officer","executive","v"]]},
  {id:"mustafa_cihan", n:"Mustafa Cihan", t:2, p:58, s:"materials", roles:[
    ["mdo","Chief Exploration Officer","executive","v"]]},
  {id:"maan_al_salmi", n:"Maan Al Salmi", t:2, p:46, s:"materials", roles:[
    ["mdo","Head of Business Development","executive","v"]]},
  {id:"sam_mousavinasab", n:"Sam Mousavinasab", t:2, p:58, s:"materials", roles:[
    ["mdo","Director, Growth and Partnership","executive","v"]]},
  {id:"abdullah_bin_salem", n:"Abdullah bin Salem Al Harthy", t:2, p:58, s:"gov", roles:[
    ["mof_om","Undersecretary of the Ministry of Finance","executive","v"]]},
  {id:"amal_suhail_bahwan_b", n:"Amal Suhail Bahwan Al Mukhaini", t:2, p:62, s:"conglomerate", roles:[
    ["bahwan","Vice Chairperson","board","v"]]},
  {id:"ahmed_suhail_bahwan", n:"Ahmed Suhail Bahwan", t:2, p:52, s:"conglomerate", roles:[
    ["bahwan","Board Member","board","ns"]]},
  {id:"omar_suhail_bahwan", n:"Omar Suhail Bahwan", t:2, p:52, s:"conglomerate", roles:[
    ["bahwan","Board Member","board","ns"]]},
  {id:"othman_suhail_bahwan", n:"Othman Suhail Bahwan", t:2, p:52, s:"conglomerate", roles:[
    ["bahwan","Board Member","board","ns"]]},
  {id:"saad_suhail_bahwan", n:"Saad Suhail Bahwan", t:2, p:58, s:"conglomerate", roles:[
    ["bahwan","Senior Management","executive","ns"]]},
  {id:"hind_suhail_bahwan", n:"Hind Suhail Bahwan", t:2, p:52, s:"conglomerate", roles:[
    ["bahwan","Director","board","ns"]]},
  {id:"mohammed_saud_bahwan", n:"Mohammed Saud Bahwan", t:2, p:62, s:"consumer_disc", roles:[
    ["saud_bahwan","Chairman","board","v"]]},
  {id:"saud_salim_bahwan", n:"Saud Salim Bahwan", t:2, p:62, s:"consumer_disc", roles:[
    ["saud_bahwan","Founder Chairman","board","v"]]},
  {id:"abdullah_mohamed_bahwan", n:"Abdullah Mohamed Bahwan", t:2, p:60, s:"consumer_disc", roles:[
    ["saud_bahwan","Managing Director - Corporate","executive","ns"]]},
  {id:"vincent_machado", n:"Vincent Machado", t:2, p:60, s:"consumer_disc", roles:[
    ["saud_bahwan","Deputy Managing Director","executive","ns"]]},
  {id:"saeed_bin_hamoud", n:"Saeed bin Hamoud Al-Mawali", t:2, p:62, s:"industry", roles:[
    ["oman_airports","Chairman of the Board of Directors","board","v"]]},
  {id:"moaman_mohammed_al", n:"Moaman Mohammed Al Busaidi", t:2, p:52, s:"industry", roles:[
    ["oman_airports","Board Member","board","v"]]},
  {id:"saud_nasser_al", n:"Saud Nasser Al-Hubaishi", t:2, p:58, s:"industry", roles:[
    ["oman_airports","Senior Vice President","executive","v"]]},
  {id:"abdullah_bin_saleh", n:"Abdullah bin Saleh Al Yafei", t:2, p:58, s:"industry", roles:[
    ["oman_airports","Vice President Support Services","executive","v"]]},
  {id:"al_zubair_m", n:"Al Zubair M Al Zubair", t:2, p:62, s:"conglomerate", roles:[
    ["zubair","Vice Chairman","board","ns"]]},
  {id:"suhailah_m_al", n:"Suhailah M Al Zubair", t:2, p:52, s:"conglomerate", roles:[
    ["zubair","Director","board","ns"]]},
  {id:"ziyad_m_al", n:"Ziyad M Al Zubair", t:2, p:52, s:"conglomerate", roles:[
    ["zubair","Director","board","ns"]]},
  {id:"husam_m_al", n:"Husam M Al Zubair", t:2, p:52, s:"conglomerate", roles:[
    ["zubair","Director","board","ns"]]},
  {id:"niels_bormans", n:"Niels Bormans", t:2, p:60, s:"conglomerate", roles:[
    ["zubair","Group Chief Executive Officer","executive","ns"]]},
  {id:"fahad_al_bulushi", n:"Fahad Al Bulushi", t:2, p:58, s:"conglomerate", roles:[
    ["al_bashayer_meat","Director","board","ns"],
    ["zubair","Group Chief Financial Officer","executive","ns"]]},
  {id:"mohammed_bin_mahfoodh", n:"Mohammed bin Mahfoodh Al Ardhi", t:2, p:62, s:"finance", roles:[
    ["cbfs_oman","Chairman of the Board of Trustees","board","v"],
    ["msx","Chairman","board","v"]]},
  {id:"abdullah_saleh_al", n:"Abdullah Saleh Al Suweilmy", t:2, p:52, s:"finance", roles:[
    ["msx","Board Member","board","ns"]]},
  {id:"roland_schwinn", n:"Roland Schwinn", t:2, p:52, s:"finance", roles:[
    ["msx","Board Member","board","ns"]]},
  {id:"samra_sulaiman_al", n:"Samra Sulaiman Al Harthy", t:2, p:52, s:"finance", roles:[
    ["msx","Board Member","board","ns"]]},
  {id:"mathla_saleh_al", n:"Mathla Saleh Al Shaqsi", t:2, p:52, s:"finance", roles:[
    ["msx","Board Member","board","ns"]]},
  {id:"imad_kamal_sultan", n:"Imad Kamal Sultan", t:2, p:52, s:"finance", roles:[
    ["cbfs_oman","Board of Trustees Member (W J Towell Group)","board","v"],
    ["lst_oab","Board Member","board","v"],
    ["towell","Vice Chairman & Managing Director","board","v"],
    ["msx","Board Member","board","ns"]]},
  {id:"hatim_bin_bakhit", n:"Hatim bin Bakhit Al Shanfari", t:2, p:52, s:"finance", roles:[
    ["msx","Board Member","board","ns"]]},
  {id:"haitham_bin_salem", n:"Haitham bin Salem Al Salmi", t:2, p:60, s:"finance", roles:[
    ["msx","Chief Executive Officer","executive","v"]]},
  {id:"omar_bin_mahmood", n:"Omar bin Mahmood Al Mahrizi", t:2, p:60, s:"industry", roles:[
    ["asyad_ports","Chief Executive Officer - Asyad Ports","executive","ns"]]},
  {id:"said_al_masoudi", n:"Said Al Masoudi", t:2, p:60, s:"materials", roles:[
    ["soharalum","Chief Executive Officer","executive","ns"]]},
  {id:"agnello_borim", n:"Agnello Borim", t:2, p:58, s:"materials", roles:[
    ["soharalum","Chief Operating Officer","executive","ns"]]},
  {id:"ricardo_fontes_santana", n:"Ricardo Fontes Santana", t:2, p:58, s:"materials", roles:[
    ["soharalum","Chief Financial Officer","executive","ns"]]},
  {id:"ahmed_al_kharusi", n:"Ahmed Al Kharusi", t:2, p:46, s:"materials", roles:[
    ["soharalum","General Manager - Human Resources and Corporate Affairs","executive","ns"]]},
  {id:"ahmed_bin_hassan", n:"Ahmed bin Hassan Alawi Al Dheeb", t:2, p:62, s:"industry", roles:[
    ["al_mazunah_fz","Deputy Chairman, OPAZ","board","v"],
    ["pam_oman","Chairman of the Board of Directors","board","ns"],
    ["opaz","Deputy Chairman of the Board of Directors","board","v"],
    ["duqm","Deputy Chairman - OPAZ Board of Directors","board","v"]]},
  {id:"ahmed_bin_ali", n:"Ahmed bin Ali Akaak", t:2, p:60, s:"industry", roles:[
    ["duqm","Chief Executive Officer - Special Economic Zone at Duqm (SEZAD)","executive","ns"]]},
  {id:"khalifa_al_harthy", n:"Khalifa Al Harthy", t:2, p:58, s:"gov", roles:[
    ["mofa_om","Undersecretary for Diplomatic Affairs","executive","v"]]},
  {id:"khalid_almuslahi", n:"Khalid Almuslahi", t:2, p:58, s:"gov", roles:[
    ["mofa_om","Undersecretary for Administrative and Financial Affairs","executive","v"]]},
  {id:"taimur_bin_asaad", n:"Taimur bin Asaad bin Tariq Al Said", t:2, p:62, s:"finance", roles:[
    ["cbo","Chairman of the Board of Directors","board","v"]]},
  {id:"ghalib_bin_said", n:"Ghalib bin Said Al Maamari", t:2, p:58, s:"gov", roles:[
    ["moci_om","Undersecretary for Commerce and Industry","executive","v"]]},
  {id:"ibtisam_bint_ahmed", n:"Ibtisam bint Ahmed Al Farouji", t:2, p:58, s:"gov", roles:[
    ["fsa_oman","Board Member (Undersecretary of Investment Promotion)","board","v"],
    ["opaz","Board Member (Undersecretary of Investment Promotion)","board","ns"],
    ["moci_om","Undersecretary for Investment Promotion","executive","v"]]},
  {id:"ahmed_bin_hamed", n:"Ahmed bin Hamed Al Subhi", t:2, p:62, s:"utilities", roles:[
    ["nama_pwp","Chairman of the Board of Directors","board","v"],
    ["be_ah","Chairman","board","v"],
    ["nama","Chairman of the Board of Directors","board","v"]]},
  {id:"saif_bin_hamed", n:"Saif bin Hamed Al Mahrouqi", t:2, p:62, s:"utilities", roles:[
    ["nama","Deputy Chairman of the Board of Directors","board","v"]]},
  {id:"hassan_al_ajmi", n:"Hassan Al Ajmi", t:2, p:46, s:"utilities", roles:[
    ["nama","General Manager - Business Resilience","executive","v"]]},
  {id:"fatma_al_rashdi", n:"Fatma Al Rashdi", t:2, p:58, s:"utilities", roles:[
    ["nama","Senior Legal Counsel","executive","v"]]},
  {id:"salama_al_hajri", n:"Salama Al Hajri", t:2, p:46, s:"utilities", roles:[
    ["nama","General Manager - People & Culture","executive","v"]]},
  {id:"abdullah_bin_ali", n:"Abdullah bin Ali Al Amri", t:2, p:62, s:"gov", roles:[
    ["environment_auth","Chairman","board","v"]]},
  {id:"ahmed_bin_ali_b", n:"Ahmed bin Ali bin Sulaiman Al Balushi", t:2, p:62, s:"consumer_stap", roles:[
    ["omanflour","Chairman of the Board of Directors","board","v"]]},
  {id:"mohammad_bin_talib", n:"Mohammad bin Talib bin Hamad Al Busaidi", t:2, p:62, s:"consumer_stap", roles:[
    ["omanflour","Chairman of the Audit Committee","board","v"]]},
  {id:"hamood_bin_hamad", n:"Hamood bin Hamad bin Rashid Al Rashidi", t:2, p:52, s:"consumer_stap", roles:[
    ["omanflour","Audit Committee Member","board","v"]]},
  {id:"mohammad_bin_khamis", n:"Mohammad bin Khamis bin Khalfan Al Ghafili", t:2, p:52, s:"consumer_stap", roles:[
    ["omanflour","Audit Committee Member","board","v"]]},
  {id:"saleem_bin_birbakhsh", n:"Saleem bin Birbakhsh bin Shandad Al Raisi", t:2, p:52, s:"consumer_stap", roles:[
    ["omanflour","Executive Committee Member","board","v"]]},
  {id:"salim_abdullah_al", n:"Salim Abdullah Al Ma'mari", t:2, p:52, s:"consumer_stap", roles:[
    ["omanflour","Temporary Member of the Board of Directors","board","ns"]]},
  {id:"haitham_mohamed_al", n:"Haitham Mohamed Al Fannah", t:2, p:60, s:"consumer_stap", roles:[
    ["omanflour","Chief Executive Officer","executive","ns"]]},
  {id:"amed_bin_khamis", n:"Amed bin Khamis Al Araimi", t:2, p:58, s:"health", roles:[
    ["royalhosp","Director-General","executive","ns"]]},
  {id:"anil_khimji", n:"Anil Khimji", t:2, p:52, s:"conglomerate", roles:[
    ["khimji","Senior-most Director (4th generation)","board","ns"]]},
  {id:"ajay_khimji", n:"Ajay Khimji", t:2, p:52, s:"conglomerate", roles:[
    ["khimji","Director (4th generation)","board","ns"]]},
  {id:"pankaj_khimji", n:"Pankaj Khimji", t:2, p:52, s:"conglomerate", roles:[
    ["khimji","Director (5th generation)","board","ns"]]},
  {id:"nailesh_khimji", n:"Nailesh Khimji", t:2, p:52, s:"conglomerate", roles:[
    ["khimji","Director (5th generation)","board","ns"]]},
  {id:"hritik_khimji", n:"Hritik Khimji", t:2, p:52, s:"conglomerate", roles:[
    ["khimji","Director (5th generation)","board","ns"]]},
  {id:"kanan_khimji", n:"Kanan Khimji", t:2, p:52, s:"conglomerate", roles:[
    ["khimji","Director (5th generation, Consumer Products Cluster)","board","ns"]]},
  {id:"saif_al_yaarubi", n:"Saif Al Yaarubi", t:2, p:62, s:"realestate", roles:[
    ["almouj","Chairman of the Board","board","ns"]]},
  {id:"ahmed_al_massan", n:"Ahmed Al Massan", t:2, p:60, s:"realestate", roles:[
    ["almouj","Acting Chief Executive Officer","executive","ns"]]},
  {id:"saleh_al_siyabi", n:"Saleh Al Siyabi", t:2, p:58, s:"realestate", roles:[
    ["almouj","Vice President Sales","executive","ns"]]},
  {id:"saeed_bin_hareb", n:"Saeed bin Hareb Al-Lamki", t:2, p:58, s:"health", roles:[
    ["moh_om","Undersecretary for Health Affairs","executive","v"]]},
  {id:"ahmed_salem_al", n:"Ahmed Salem Al-Mandhari", t:2, p:58, s:"health", roles:[
    ["moh_om","Undersecretary for Planning and Health Regulation","executive","v"]]},
  {id:"suleiman_bin_nasser", n:"Suleiman bin Nasser bin Khamis bin Nasser Al-Hajji", t:2, p:58, s:"health", roles:[
    ["moh_om","Undersecretary for Administrative and Financial Affairs","executive","v"]]},
  {id:"mahmood_al_aweini", n:"Mahmood Al Aweini", t:2, p:58, s:"gov", roles:[
    ["mof_om","Secretary-General","executive","v"]]},
  {id:"firas_al_abduwani", n:"Firas Al-Abduwani", t:2, p:58, s:"energy", roles:[
    ["moem_om","Director General of Renewable Energy and Hydrogen","executive","ns"]]},
  {id:"ali_bin_salim", n:"Ali bin Salim Al Rajhi", t:2, p:58, s:"energy", roles:[
    ["moem_om","Director General of Planning","executive","ns"]]},
  {id:"saeed_al_muharrami", n:"Saeed Al Muharrami", t:2, p:52, s:"finance", roles:[
    ["cbo","Member of the Board of Directors","board","ns"]]},
  {id:"khalfan_al_barwani", n:"Khalfan Al Barwani", t:2, p:52, s:"finance", roles:[
    ["cbo","Member of the Board of Directors","board","ns"]]},
  {id:"jameel_al_shaqsi", n:"Jameel Al Shaqsi", t:2, p:52, s:"finance", roles:[
    ["cbo","Member of the Board of Directors","board","ns"]]},
  {id:"khalid_bin_hilal", n:"Khalid bin Hilal Al Busaidi", t:2, p:58, s:"gov", roles:[
    ["royal_acad_mgmt","Chairman of the Board of Trustees; Minister of the Diwan of Royal Court","board","v"],
    ["moin_om","Undersecretary of the Ministry of Interior","executive","ns"]]},
  {id:"abdullah_bin_mohammed", n:"Abdullah bin Mohammed Al Rashdi", t:2, p:60, s:"consumer_stap", roles:[
    ["nitaj","Chief Executive Officer","executive","v"]]},
  {id:"tariq_ali_al", n:"Tariq Ali Al-Amri", t:2, p:60, s:"utilities", roles:[
    ["be_ah","Chief Executive Officer","executive","v"]]},
  {id:"khalid_hilal_nasser", n:"Khalid Hilal Nasser Al Maawali", t:2, p:62, s:"gov", roles:[
    ["majlis_a_shura","Chairman","board","v"]]},
  {id:"mansour_zahir_al", n:"Mansour Zahir Al Hajri", t:2, p:62, s:"gov", roles:[
    ["majlis_a_shura","Deputy Chairman","board","v"]]},
  {id:"sayyid_khalid_bin", n:"Sayyid Khalid bin Hilal bin Saud Al Busaidi", t:2, p:58, s:"gov", roles:[
    ["com_om","Minister of the Diwan of the Royal Court","board","ns"],
    ["omgov","Minister of Diwan of Royal Court","executive","v"]]},
  {id:"mohammed_sulaiman_al", n:"Mohammed Sulaiman Al-Harthy", t:2, p:60, s:"consumer_stap", roles:[
    ["nitaj","Chief Executive Officer (until Oman Food Capital merger)","executive","v","former:until 2026"]]},
  {id:"samra_sulaiman_al_b", n:"Samra Sulaiman Al-Harthi", t:2, p:62, s:"utilities", roles:[
    ["be_ah","Chairperson of the Board of Directors","executive","v"]]},
  {id:"abdullah_mohammed_al", n:"Abdullah Mohammed Al-Na'imi", t:2, p:62, s:"utilities", roles:[
    ["be_ah","Deputy Chairperson of the Board","board","v"]]},
  {id:"khalid_bin_hilal_b", n:"Khalid bin Hilal Al Mawali", t:2, p:62, s:"gov", roles:[
    ["majlis_a_shura","Chairman (Speaker) of Majlis A'Shura","executive","v"]]},
  {id:"khamis_bin_mohammed", n:"Khamis bin Mohammed Al Shammakhi", t:2, p:58, s:"tech", roles:[
    ["mtcit_om","Undersecretary for Transport","executive","v"]]},
  {id:"ali_bin_amer", n:"Ali bin Amer Al Shidhani", t:2, p:58, s:"tech", roles:[
    ["mtcit_om","Undersecretary for Communications and Information Technology","executive","v"]]},
  {id:"fahd_bin_al", n:"Fahd bin Al Julanda Al Said", t:2, p:58, s:"education", roles:[
    ["ria_oman","Board Member","board","v"],
    ["squ","Vice Chancellor","executive","v"]]},
  {id:"amer_al_hinai", n:"Amer Al-Hinai", t:2, p:58, s:"education", roles:[
    ["squ","Deputy Vice Chancellor for Postgraduate Studies and Research","executive","v"]]},
  {id:"hamed_bin_suleiman", n:"Hamed bin Suleiman Al Salmi", t:2, p:58, s:"education", roles:[
    ["squ","Deputy Vice Chancellor for Administrative and Financial Affairs","executive","ns"]]},
  {id:"rashid_khalfan_al", n:"Rashid Khalfan Al Abri", t:2, p:58, s:"education", roles:[
    ["squ","Dean of the College of Medicine and Health Sciences","executive","v"]]},
  {id:"nabeel_al_rawahi", n:"Nabeel Al Rawahi", t:2, p:58, s:"education", roles:[
    ["squ","Dean of the College of Engineering","executive","v"]]},
  {id:"mohammed_ali_al", n:"Mohammed Ali Al Barwani", t:2, p:62, s:"finance", roles:[
    ["mb","Chairman","board","v"],
    ["lst_amat","Chairman of the Board of Directors","board","v"]]},
  {id:"abdulrahman_awadh_barham", n:"Abdulrahman Awadh Barham", t:2, p:62, s:"finance", roles:[
    ["lst_amat","Deputy Chairman of the Board of Directors","board","v"]]},
  {id:"abdulrahman_mohamed_jabor", n:"Abdulrahman Mohamed Jabor M. Al Thani", t:2, p:52, s:"finance", roles:[
    ["lst_amat","Board Member","board","v"]]},
  {id:"saleh_nasser_al", n:"Saleh Nasser Al Riyami", t:2, p:52, s:"finance", roles:[
    ["lst_amat","Board Member","board","v"]]},
  {id:"yousuf_salim_al", n:"Yousuf Salim Al Hinai", t:2, p:52, s:"finance", roles:[
    ["lst_amat","Board Member","board","v"]]},
  {id:"safana_m_a", n:"Safana M. A. Al Barwani", t:2, p:52, s:"finance", roles:[
    ["mb","Managing Director, MUSSTIR","executive","v"],
    ["lst_amat","Board Member","board","v"]]},
  {id:"said_saleh_al", n:"Said Saleh Al Jabri", t:2, p:52, s:"finance", roles:[
    ["lst_amii","Chairman","board","v"],
    ["mb","Chief Executive Officer - MB LLC","executive","v"],
    ["lst_amat","Board Member","board","v"]]},
  {id:"usama_issa_al", n:"Usama Issa Al Barwani", t:2, p:60, s:"finance", roles:[
    ["lst_amat","Chief Executive Officer","executive","v"]]},
  {id:"mahad_bin_said", n:"Mahad bin Said Baawain", t:2, p:58, s:"gov", roles:[
    ["mol","Minister of Labour","executive","v"]]},
  {id:"madiha_bint_ahmed", n:"Madiha bint Ahmed Al Shibaniya", t:2, p:58, s:"education", roles:[
    ["moe","Minister of Education","executive","ns"]]},
  {id:"khamis_bin_saif", n:"Khamis bin Saif Al Jabri", t:2, p:62, s:"gov", roles:[
    ["tender_board","Minister of Economy; Chairman of the Board, Tender Board","board","ns"],
    ["oman_sail","Chief Executive Officer","executive","v"],
    ["vision_2040_unit","Chairman","board","ns"],
    ["pam_oman","Chief Executive Officer","executive","ns"],
    ["ministry_of_economy","Minister of Economy","executive","v"],
    ["fsa_oman","Chairman of the Board of Directors (Minister of Economy)","board","ns"]]},
  {id:"abdullah_bin_salem_b", n:"Abdullah bin Salem Al Salmi", t:2, p:58, s:"gov", roles:[
    ["fsa_oman","Executive President","executive","v"]]},
  {id:"ahmed_bin_ali_b_b", n:"Ahmed bin Ali Al Maamari", t:2, p:58, s:"gov", roles:[
    ["fsa_oman","Vice Executive President","executive","v"]]},
  {id:"dawood_bin_salim", n:"Dawood bin Salim Al Hadabi", t:2, p:60, s:"gov", roles:[
    ["raysut_ind_city","Chief Executive Officer / Executive Director, Madayn (Public Establishment for Industrial Estates, parent body)","executive","v"],
    ["madayn","Chief Executive Officer","executive","ns"]]},
  {id:"omar_bin_hamdan", n:"Omar bin Hamdan Al Ismaili", t:2, p:58, s:"gov", roles:[
    ["tra_oman","Executive President","executive","v"]]},
  {id:"mansour_bin_talib", n:"Mansour bin Talib Al Hinai", t:2, p:62, s:"gov", roles:[
    ["apsr_oman","Chairman","board","ns"]]},
  {id:"abdulmalik_bin_abdullah", n:"Abdulmalik bin Abdullah Al Khalili", t:2, p:52, s:"gov", roles:[
    ["state_council","President of the State Council","board","v"]]},
  {id:"salim_bin_muslim", n:"Salim bin Muslim Qattan", t:2, p:52, s:"gov", roles:[
    ["state_council","Vice President of the State Council","board","ns"]]},
  {id:"hilal_bin_ali", n:"Hilal bin Ali Al Hinai", t:2, p:52, s:"gov", roles:[
    ["state_council","Vice President of the State Council","board","ns"]]},
  {id:"said_hamdoon_al", n:"Said Hamdoon Al Harthy", t:2, p:58, s:"tech", roles:[
    ["imco","Board of Directors Chairman","board","ns"],
    ["mtcit_om","Undersecretary for Ports and Maritime Affairs","executive","ns"]]},
  {id:"nasser_bin_rashid", n:"Nasser bin Rashid bin Abdullah Al-Maawali", t:2, p:62, s:"gov", roles:[
    ["ministry_of_economy","Undersecretary of the Ministry of Economy","executive","v"],
    ["caa_oman","Vice Chairman of the Board","board","v"]]},
  {id:"izzan_bin_qasim", n:"Izzan bin Qasim bin Mohammed Al-Busaidi", t:2, p:52, s:"gov", roles:[
    ["caa_oman","Board Member","board","v"]]},
  {id:"khalid_bin_mohammed", n:"Khalid bin Mohammed Al-Abri", t:2, p:52, s:"gov", roles:[
    ["otech","Chief Financial & Business Support Officer","executive","v"],
    ["caa_oman","Board Member (Brigadier General Pilot)","board","v"]]},
  {id:"ali_bin_mohammed", n:"Ali bin Mohammed Al-Nufli", t:2, p:52, s:"gov", roles:[
    ["caa_oman","Board Member (Colonel)","board","v"]]},
  {id:"khalid_bin_qasim", n:"Khalid bin Qasim Al-Kalbani", t:2, p:52, s:"gov", roles:[
    ["caa_oman","Board Member","board","v"]]},
  {id:"kristoff_waterschoot", n:"Kristoff Waterschoot", t:2, p:62, s:"industry", roles:[
    ["port_of_duqm","Deputy Chairman of the Board","board","v"]]},
  {id:"baron_philip_heylen", n:"Baron Philip Heylen", t:2, p:52, s:"industry", roles:[
    ["port_of_duqm","Board Member","board","v"]]},
  {id:"ahmed_tabook", n:"Ahmed Tabook", t:2, p:52, s:"industry", roles:[
    ["port_of_duqm","Board Member","board","v"]]},
  {id:"steven_bouckaert", n:"Steven Bouckaert", t:2, p:52, s:"industry", roles:[
    ["port_of_duqm","Board Member","board","v"]]},
  {id:"mohammed_ali_habaj", n:"Mohammed Ali Habaj", t:2, p:52, s:"industry", roles:[
    ["port_of_duqm","Board Member","board","v"]]},
  {id:"reggy_vermeulen", n:"Reggy Vermeulen", t:2, p:60, s:"industry", roles:[
    ["port_of_duqm","Chief Executive Officer","executive","v"]]},
  {id:"ulrich_r_diger", n:"Ulrich Rüdiger", t:2, p:62, s:"education", roles:[
    ["gutech","Chairman of the Board of Governors","board","v"]]},
  {id:"dirk_l_lke", n:"Dirk Lölke", t:2, p:52, s:"education", roles:[
    ["gutech","Board of Governors Member","board","v"]]},
  {id:"al_khattab_al", n:"Al Khattab Al Hinai", t:2, p:52, s:"education", roles:[
    ["gutech","Board of Governors Member","board","v"]]},
  {id:"badr_al_kharusi", n:"Badr Al Kharusi", t:2, p:52, s:"education", roles:[
    ["moe","Undersecretary of the Ministry of Education for Education","executive","ns"],
    ["gutech","Board of Governors Member","board","v"]]},
  {id:"robert_schmitt", n:"Robert Schmitt", t:2, p:52, s:"education", roles:[
    ["gutech","Board of Governors Member","board","v"]]},
  {id:"h_nacken", n:"H. Nacken", t:2, p:52, s:"education", roles:[
    ["gutech","Board of Governors Member","board","v"]]},
  {id:"michael_braun", n:"Michael Braun", t:2, p:58, s:"education", roles:[
    ["gutech","Rector","executive","v"]]},
  {id:"hussain_al_salmi", n:"Hussain Al Salmi", t:2, p:58, s:"education", roles:[
    ["gutech","Deputy Rector for Administration & Finance","executive","v"]]},
  {id:"wilfried_bauer", n:"Wilfried Bauer", t:2, p:58, s:"education", roles:[
    ["gutech","Deputy Rector for Academic Affairs","executive","v"]]},
  {id:"nabil_sahli", n:"Nabil Sahli", t:2, p:46, s:"education", roles:[
    ["gutech","Dean and Head of Computer Science and Engineering Department","executive","v"]]},
  {id:"rajat_mazumder", n:"Rajat Mazumder", t:2, p:46, s:"education", roles:[
    ["gutech","Dean and Head of Applied Geoscience Department","executive","v"]]},
  {id:"abdulaziz_al_shidhani", n:"Abdulaziz Al Shidhani", t:2, p:60, s:"energy", roles:[
    ["hydrom","Managing Director","executive","ns"]]},
  {id:"qu_yang", n:"Qu Yang", t:2, p:62, s:"utilities", roles:[
    ["oetc","Deputy Chairman of the Board","board","v"]]},
  {id:"li_shuangtao", n:"Li Shuangtao", t:2, p:52, s:"utilities", roles:[
    ["oetc","Board Member","board","v"]]},
  {id:"zhang_jian", n:"Zhang Jian", t:2, p:52, s:"utilities", roles:[
    ["oetc","Board Member","board","v"]]},
  {id:"muneer_mohammed_salim", n:"Muneer Mohammed Salim Al Mughiri", t:2, p:52, s:"utilities", roles:[
    ["oetc","Board Member","board","v"]]},
  {id:"zahir_mohammed_al", n:"Zahir Mohammed Al Busaidi", t:2, p:52, s:"utilities", roles:[
    ["oetc","Board Member","board","v"]]},
  {id:"david_stockley", n:"David Stockley", t:2, p:52, s:"industry", roles:[
    ["asyad_shipping","Board Member","board","v"]]},
  {id:"peder_sondergaard", n:"Peder Sondergaard", t:2, p:52, s:"industry", roles:[
    ["asyad_shipping","Board Member","board","v"]]},
  {id:"yahya_saif_said", n:"Yahya Saif Said Al Busafi", t:2, p:52, s:"industry", roles:[
    ["asyad_shipping","Board Member","board","v"]]},
  {id:"omar_mahmood_nasser", n:"Omar Mahmood Nasser Al Mahrizi", t:2, p:52, s:"industry", roles:[
    ["mwasalat","Chairman of the Board of Directors","board","v"],
    ["asyad_shipping","Board Member","board","v"]]},
  {id:"imad_al_khaduri", n:"Imad Al Khaduri", t:2, p:58, s:"industry", roles:[
    ["asyad_shipping","Chief Commercial Officer","executive","v"]]},
  {id:"frank_kayser", n:"Frank Kayser", t:2, p:58, s:"industry", roles:[
    ["asyad_shipping","Chief Operating Officer","executive","v"]]},
  {id:"said_al_shanfari", n:"Said Al Shanfari", t:2, p:60, s:"consumer_disc", roles:[
    ["tax_authority_oman","Director General of Tax Policies","executive","ns"],
    ["ocec","Chief Executive Officer","executive","v"]]},
  {id:"samira_hilal_al", n:"Samira Hilal Al-Naamani", t:2, p:58, s:"consumer_disc", roles:[
    ["ocec","Director of Finance and Corporate Services","executive","v"]]},
  {id:"imad_salim_said", n:"Imad Salim Said Saar", t:2, p:58, s:"consumer_disc", roles:[
    ["ocec","Director of Operations","executive","v"]]},
  {id:"manal_al_kiyumi", n:"Manal Al Kiyumi", t:2, p:58, s:"consumer_disc", roles:[
    ["ocec","Marketing & Communications Director","executive","v"]]},
  {id:"ahmed_nasser_hamed", n:"Ahmed Nasser Hamed Al Mahrizi", t:2, p:62, s:"industry", roles:[
    ["salalah_free_zone","Chairman of the Board","board","v"]]},
  {id:"ali_tabouk", n:"Ali Tabouk", t:2, p:60, s:"industry", roles:[
    ["salalah_free_zone","Chief Executive Officer","executive","v"]]},
  {id:"ahmad_rushdi", n:"Ahmad Rushdi", t:2, p:58, s:"industry", roles:[
    ["salalah_free_zone","Quality Health Safety Security and Environment Director","executive","v"]]},
  {id:"ahmed_bin_khamis", n:"Ahmed bin Khamis Al Kasbi", t:2, p:58, s:"gov", roles:[
    ["al_mazunah_fz","Director General","executive","v"]]},
  {id:"maneer_ali_al", n:"Maneer Ali Al-Muniri", t:2, p:62, s:"consumer_stap", roles:[
    ["fdo","Chairman of the Board","board","v"]]},
  {id:"abdulaziz_said_mohamed", n:"Abdulaziz Said Mohamed Al-Marzuqi", t:2, p:62, s:"consumer_stap", roles:[
    ["fdo","Vice Chairman of the Board","board","v"]]},
  {id:"ramzi_schumann", n:"Ramzi Schumann", t:2, p:52, s:"consumer_stap", roles:[
    ["nitaj","Board Member","board","v"],
    ["fdo","Board Member","board","v"]]},
  {id:"abdulla_said_sulaiman", n:"Abdulla Said Sulaiman Al-Hoqani", t:2, p:52, s:"consumer_stap", roles:[
    ["nitaj","Board Member","board","v"],
    ["fdo","Board Member","board","v"]]},
  {id:"masoud_bin_sulaiman", n:"Masoud bin Sulaiman Al-Azri", t:2, p:52, s:"consumer_stap", roles:[
    ["nitaj","Board Member","board","v"],
    ["fdo","Board Member","board","v"]]},
  {id:"mustafa_mohammed_al", n:"Mustafa Mohammed Al-Hinai", t:2, p:52, s:"consumer_stap", roles:[
    ["nitaj","Vice Chairman of the Board","board","v"],
    ["fdo","Board Member","board","v"]]},
  {id:"dawood_al_wahaibi", n:"Dawood Al Wahaibi", t:2, p:60, s:"consumer_stap", roles:[
    ["fdo","Chief Executive Officer of Oman Pelagic (FDO subsidiary) and FDO Board Member","executive","ns"]]},
  {id:"sultan_bin_ahmed", n:"Sultan bin Ahmed Al Wahaibi", t:2, p:60, s:"comm", roles:[
    ["oman_broadband","Chief Executive Officer","executive","v"]]},
  {id:"muhammed_ali_alfarsi", n:"Muhammed Ali Alfarsi", t:2, p:52, s:"comm", roles:[
    ["oman_broadband","Board Member (Brigadier)","board","v"]]},
  {id:"rebecca_collins", n:"Rebecca Collins", t:2, p:52, s:"comm", roles:[
    ["oman_broadband","Board Member","board","v"]]},
  {id:"aflah_bin_mustafa", n:"Aflah bin Mustafa Al Lawati", t:2, p:52, s:"utilities", roles:[
    ["nama_pwp","Board Member","board","v"]]},
  {id:"ahmed_bin_mohammed", n:"Ahmed bin Mohammed Al Hooti", t:2, p:52, s:"utilities", roles:[
    ["nama_pwp","Board Member","board","v"]]},
  {id:"ibrahim_alsuleimani", n:"Ibrahim Alsuleimani", t:2, p:62, s:"utilities", roles:[
    ["nama_distribution","Chairman of the Board","board","v"]]},
  {id:"faisal_aldaoudi", n:"Faisal Aldaoudi", t:2, p:52, s:"utilities", roles:[
    ["nama_distribution","Board Member","board","v"]]},
  {id:"munira_alharthi", n:"Munira Alharthi", t:2, p:52, s:"utilities", roles:[
    ["nama_distribution","Board Member","board","v"]]},
  {id:"salim_said_al", n:"Salim Said Al Kamyani", t:2, p:60, s:"utilities", roles:[
    ["nama_distribution","Chief Executive Officer","executive","ns"]]},
  {id:"khalifa_al_barwani", n:"Khalifa Al Barwani", t:2, p:60, s:"gov", roles:[
    ["ncsi","Chief Executive Officer","executive","ns"]]},
  {id:"salim_bin_muslim_b", n:"Salim bin Muslim Al Busaidi", t:2, p:58, s:"gov", roles:[
    ["spf","Vice Chairman of the Board of Directors","board","ns"],
    ["mol","Undersecretary for Human Resources Development","executive","v"]]},
  {id:"khalid_bin_salim", n:"Khalid bin Salim bin Sulaiman Al Ghammari", t:2, p:58, s:"gov", roles:[
    ["mol","Undersecretary for Labour","executive","v"]]},
  {id:"maqbool_ali_sultan", n:"Maqbool Ali Sultan", t:2, p:62, s:"conglomerate", roles:[
    ["towell","Chairman","board","v"]]},
  {id:"mohamed_ali_abdulamir", n:"Mohamed Ali Abdulamir Sultan", t:2, p:52, s:"conglomerate", roles:[
    ["towell","Director","board","v"]]},
  {id:"murtadha_ahmed_sultan", n:"Murtadha Ahmed Sultan", t:2, p:52, s:"conglomerate", roles:[
    ["lst_brde","Chairman","board","v"],
    ["towell","Director","board","v"]]},
  {id:"majid_bin_said", n:"Majid bin Said Al Bahri", t:2, p:58, s:"education", roles:[
    ["moe","Undersecretary of the Ministry of Education for Administrative and Financial Affairs","executive","ns"]]},
  {id:"abdullah_bin_ali_b", n:"Abdullah bin Ali Al Shibli", t:2, p:58, s:"education", roles:[
    ["moe","Undersecretary of the Ministry of Education for Higher Education","executive","ns"]]},
  {id:"intisar_bint_abdullah", n:"Intisar bint Abdullah Ambusaidi", t:2, p:58, s:"education", roles:[
    ["moe","Undersecretary of the Ministry of Education for Educational Support Programs","executive","ns"]]},
  {id:"ibrahim_said_al", n:"Ibrahim Said Al Kharousi", t:2, p:58, s:"gov", roles:[
    ["moht_om","Undersecretary of the Ministry of Heritage and Tourism for Heritage","executive","ns"]]},
  {id:"saleh_bin_said", n:"Saleh bin Said Masan", t:2, p:62, s:"gov", roles:[
    ["madayn","Chairman of the Board of Directors","board","ns"]]},
  {id:"musallam_bin_mohammed", n:"Musallam bin Mohammed Al Shehri", t:2, p:58, s:"gov", roles:[
    ["madayn","Head of Operations Sector","executive","ns"]]},
  {id:"suleiman_bin_nasser_b", n:"Suleiman bin Nasser Al Akhzami", t:2, p:62, s:"gov", roles:[
    ["environment_auth","Vice-Chairman of the Board of Directors","board","ns"]]},
  {id:"ibrahim_bin_ahmed", n:"Ibrahim bin Ahmed Al Ajmi", t:2, p:58, s:"gov", roles:[
    ["environment_auth","Advisor to the President for Climate Affairs","executive","ns"]]},
  {id:"faryal_khamis", n:"Faryal Khamis", t:2, p:58, s:"health", roles:[
    ["royalhosp","Deputy Director of Internal Medicine / Senior Consultant","executive","ns"]]},
  {id:"mohamed_barakat_al", n:"Mohamed Barakat Al-Riyami", t:2, p:46, s:"health", roles:[
    ["royalhosp","Head of Cardiology Department (National Heart Center)","executive","ns"]]},
  {id:"ismail_al_abri", n:"Ismail Al Abri", t:2, p:46, s:"health", roles:[
    ["royalhosp","Head of Pediatric Cardiology Department","executive","ns"]]},
  {id:"abdullah_al_ajmi", n:"Abdullah Al Ajmi", t:2, p:60, s:"energy", roles:[
    ["oq8","Chief Executive Officer","executive","ns"]]},
  {id:"hilal_al_kharusi", n:"Hilal Al Kharusi", t:2, p:62, s:"energy", roles:[
    ["oq_trading","Board Member (Chief Executive – Commercial & Downstream, OQ)","board","v"],
    ["oq8","Chairman of the Board of Directors","board","ns"]]},
  {id:"shafi_bin_taleb", n:"Shafi bin Taleb Al Ajmi", t:2, p:62, s:"energy", roles:[
    ["oq8","Vice-Chairman of the Board of Directors","board","ns"]]},
  {id:"mubarak_sulieman_mohammed", n:"Mubarak Sulieman Mohammed Al Naamani", t:2, p:62, s:"energy", roles:[
    ["oq8","Deputy Chairman of the Board / Chief Financial and Commercial Officer","board","ns"]]},
  {id:"azzan_dhahi_mohammed", n:"Azzan Dhahi Mohammed Al Gaithi", t:2, p:52, s:"energy", roles:[
    ["oq8","Board Member","board","ns"]]},
  {id:"sulayem_bin_ali", n:"Sulayem bin Ali Al-Hakmani", t:2, p:62, s:"gov", roles:[
    ["pacp","Chairman","board","v"]]},
  {id:"ali_bin_salim_b", n:"Ali bin Salim Al-Qalhati", t:2, p:58, s:"gov", roles:[
    ["pacp","Vice President for Administrative and Financial Affairs","executive","ns"]]},
  {id:"mansour_bin_taleb", n:"Mansour bin Taleb Al Hinai", t:2, p:62, s:"gov", roles:[
    ["apsr_oman","Chairman, Authority for Public Services Regulation","executive","v"]]},
  {id:"mohammed_bin_ali", n:"Mohammed bin Ali Al Mutawwa", t:2, p:52, s:"gov", roles:[
    ["apsr_oman","Member of the Board of Directors","board","v"]]},
  {id:"adham_bin_turki", n:"Adham bin Turki Al Said", t:2, p:52, s:"gov", roles:[
    ["apsr_oman","Member of the Board","board","v"]]},
  {id:"ibtisam_bint_ahmed_b", n:"Ibtisam bint Ahmed bin Said Al-Faroujiya", t:2, p:52, s:"gov", roles:[
    ["apsr_oman","Member of the Board of Directors","board","v"]]},
  {id:"abdul_wahid_al", n:"Abdul Wahid Al Murshidi", t:2, p:52, s:"gov", roles:[
    ["apsr_oman","Member of the Board","board","v"]]},
  {id:"shatha_bint_salim", n:"Shatha bint Salim Al Maskiry", t:2, p:52, s:"gov", roles:[
    ["apsr_oman","Member of the Board","board","v"]]},
  {id:"fathiya_hamad_salim", n:"Fathiya Hamad Salim Al Izki", t:2, p:52, s:"gov", roles:[
    ["tra_oman","Board Member","board","v"]]},
  {id:"abdulmalik_abdullah_zahir", n:"Abdulmalik Abdullah Zahir Al Hinai", t:2, p:52, s:"gov", roles:[
    ["tra_oman","Board Member","board","v"]]},
  {id:"ali_amir_al", n:"Ali Amir Al Shidhani", t:2, p:52, s:"gov", roles:[
    ["tra_oman","Board Member","board","v"]]},
  {id:"juma_rashid_saif", n:"Juma Rashid Saif Al Jahwari", t:2, p:52, s:"gov", roles:[
    ["tra_oman","Board Member","board","v"]]},
  {id:"omar_salim_hamed", n:"Omar Salim Hamed Al Hashimi", t:2, p:52, s:"gov", roles:[
    ["tra_oman","Board Member","board","v"]]},
  {id:"salim_al_alawi", n:"Salim Al Alawi", t:2, p:60, s:"tech", roles:[
    ["sct","Chief Executive Officer","executive","ns"]]},
  {id:"said_hamad_al", n:"Said Hamad Al Rubai'e", t:2, p:58, s:"education", roles:[
    ["utas","Vice Chancellor","executive","v"]]},
  {id:"ali_amur_al", n:"Ali Amur Al Shidhani", t:2, p:52, s:"education", roles:[
    ["utas","University Council Member (Undersecretary)","board","v"]]},
  {id:"saif_abdullah_al", n:"Saif Abdullah Al Hiddabi", t:2, p:52, s:"education", roles:[
    ["utas","University Council Member (Undersecretary)","board","v"]]},
  {id:"wail_al_jamali", n:"Wail Al Jamali", t:2, p:60, s:"energy", roles:[
    ["oq_trading","Chief Executive Officer","executive","v"]]},
  {id:"graham_ford", n:"Graham Ford", t:2, p:52, s:"energy", roles:[
    ["oq_trading","Independent Director","board","v"]]},
  {id:"fatma_bint_hamed", n:"Fatma bint Hamed Al Rashdi", t:2, p:62, s:"utilities", roles:[
    ["nama_pwp","Deputy Chairperson of the Board of Directors","board","v"]]},
  {id:"faiza_bint_mohamed", n:"Faiza bint Mohamed Al Harthy", t:2, p:52, s:"utilities", roles:[
    ["nama_pwp","Board Member","board","v"]]},
  {id:"ahmed_bin_salem", n:"Ahmed bin Salem Al Abri", t:2, p:60, s:"utilities", roles:[
    ["nama_pwp","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_alsawafi", n:"Abdullah Alsawafi", t:2, p:58, s:"utilities", roles:[
    ["nama_pwp","Chief Operating Officer","executive","v"]]},
  {id:"rashid_bin_salim", n:"Rashid bin Salim Al Masroori", t:2, p:62, s:"consumer_stap", roles:[
    ["mazoon_dairy","Chairman","board","v"]]},
  {id:"ali_al_buali", n:"Ali Al Buali", t:2, p:60, s:"consumer_stap", roles:[
    ["mazoon_dairy","Chief Executive Officer","executive","ns"]]},
  {id:"majed_bin_amer", n:"Majed bin Amer Al Kharoosi", t:2, p:60, s:"comm", roles:[
    ["oman_tower","Chief Executive Officer / Managing Director","executive","ns"]]},
  {id:"sawsan_dawood_al", n:"Sawsan Dawood Al Lawati", t:2, p:58, s:"gov", roles:[
    ["ncsi","Director General of the General Directorate of Information","executive","v"]]},
  {id:"yousuf_bin_mohammed", n:"Yousuf bin Mohammed bin Thani Al Riyami", t:2, p:58, s:"gov", roles:[
    ["ncsi","Director General of the General Directorate of National Statistics","executive","v"]]},
  {id:"sheikh_nasser_bin", n:"Sheikh Nasser Bin Hamad Al Thani", t:2, p:62, s:"comm", roles:[
    ["ooredoo","Group Regional Chief Executive Officer - Middle East","executive","v"],
    ["lst_ords_om","Chairman","board","v"]]},
  {id:"saoud_hamad_al", n:"Saoud Hamad Al Riyami", t:2, p:60, s:"comm", roles:[
    ["lst_ords_om","Chief Executive Officer","executive","v"]]},
  {id:"kamil_bin_bakheet", n:"Kamil bin Bakheet Al Shanfari", t:2, p:60, s:"energy", roles:[
    ["oq_rpi","Chief Executive Officer","executive","ns"]]},
  {id:"rashid_bin_amer", n:"Rashid bin Amer Al Muslehi", t:2, p:62, s:"gov", roles:[
    ["occi","First Vice-Chairman of the Board of Directors","board","ns"]]},
  {id:"hammoud_bin_salem", n:"Hammoud bin Salem Al Saadi", t:2, p:62, s:"gov", roles:[
    ["occi","Second Vice-Chairman of the Board of Directors","board","ns"]]},
  {id:"rashid_bin_mohammed", n:"Rashid bin Mohammed Al Alawi", t:2, p:58, s:"health", roles:[
    ["khoula_hospital","Director-General","executive","v"]]},
  {id:"tariq_bin_salim", n:"Tariq bin Salim Al Maashani", t:2, p:62, s:"education", roles:[
    ["dhofar_university","Chairman of the Board of Trustees","board","v"]]},
  {id:"yusuf_bin_alawi", n:"Yusuf bin Alawi bin Abdullah Al Ibrahim", t:2, p:62, s:"education", roles:[
    ["dhofar_university","Vice Chairman of the Board of Trustees","board","v"]]},
  {id:"amer_bin_ali", n:"Amer bin Ali Al Rawas", t:2, p:58, s:"education", roles:[
    ["dhofar_university","Vice Chancellor","executive","v"]]},
  {id:"syed_ahsan_jamil", n:"Syed Ahsan Jamil", t:2, p:58, s:"education", roles:[
    ["dhofar_university","Deputy Vice Chancellor","executive","v"]]},
  {id:"p_a_mohammed", n:"P A Mohammed", t:2, p:60, s:"health", roles:[
    ["badr_al_samaa","Founder and Managing Director","executive","v"]]},
  {id:"shabir_m_sultan", n:"Shabir M. Sultan", t:2, p:62, s:"conglomerate", roles:[
    ["mustafa_sultan_ent","Chairman","board","v"]]},
  {id:"abdulredha_sultan", n:"Abdulredha Sultan", t:2, p:60, s:"conglomerate", roles:[
    ["mustafa_sultan_ent","Managing Director","executive","v"]]},
  {id:"noorjehan_mustafa_a", n:"Noorjehan Mustafa A. Sultan", t:2, p:52, s:"conglomerate", roles:[
    ["mustafa_sultan_ent","Director","board","v"]]},
  {id:"najla_m_sultan", n:"Najla M. Sultan", t:2, p:58, s:"conglomerate", roles:[
    ["mustafa_sultan_ent","Director Administration","executive","v"]]},
  {id:"talal_al_zawawi", n:"Talal Al-Zawawi", t:2, p:62, s:"conglomerate", roles:[
    ["lst_sahs","Chairman","board","v"],
    ["zawawi","Chairman, Sahara Hospitality Company SAOG (Zawawi Group company)","board","ns"]]},
  {id:"abdulmunim_al_zawawi", n:"Abdulmunim Al-Zawawi", t:2, p:52, s:"conglomerate", roles:[
    ["zawawi","Director, Carillion Alawi LLC (Zawawi Group company)","board","ns"]]},
  {id:"mohamed_musa_al", n:"Mohamed Musa Al-Yousef", t:2, p:62, s:"conglomerate", roles:[
    ["al_yousef","Chairman","board","v"]]},
  {id:"faisal_mohamed_al", n:"Faisal Mohamed Al-Yousef", t:2, p:58, s:"conglomerate", roles:[
    ["lst_mfci","Chairman","board","ns"],
    ["lst_nbii","Vice Chairman","board","ns"],
    ["lst_aaic","Director","board","ns"],
    ["al_yousef","Chief Operating Officer and Director","executive","v"]]},
  {id:"saeed_bin_mohammed", n:"Saeed bin Mohammed Al-Saqri", t:2, p:58, s:"gov", roles:[
    ["ministry_of_economy","Minister of Economy (until Jan 2026)","executive","v","former:until Jan 2026"]]},
  {id:"abdullah_bin_nasser", n:"Abdullah bin Nasser bin Khalifa Al Harrasi", t:2, p:62, s:"comm", roles:[
    ["moinfo_oman","Minister of Information","board","v"],
    ["oman_radio_tv","Chairman of the Public Authority for Radio and Television (PART)","board","ns"]]},
  {id:"ghalib_al_saidi", n:"Ghalib Al Saidi", t:2, p:60, s:"consumer_stap", roles:[
    ["al_bashayer_meat","Chief Executive Officer","executive","ns"]]},
  {id:"ali_hilal_ali", n:"Ali Hilal Ali Al Kuwari", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_spfi","Chairman of the Board","board","v"]]},
  {id:"qais_abdullah_moosa", n:"Qais Abdullah Moosa Al Kharusi", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_spfi","Vice Chairman of the Board","board","v"]]},
  {id:"mohamed_suhail_al", n:"Mohamed Suhail Al Shanfari", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_spfi","Chief Executive Officer","executive","v"]]},
  {id:"adel_bin_hamoud", n:"Adel bin Hamoud Al Busaidi", t:2, p:46, s:"gov", roles:[
    ["oman_msc","Head of the Maritime Security Centre","executive","ns"]]},
  {id:"nasser_batha", n:"Nasser Batha", t:2, p:60, s:"health", roles:[
    ["starcare_hospital","Group CEO (Founding Partner)","executive","v"]]},
  {id:"sadik_kodakat", n:"Sadik Kodakat", t:2, p:62, s:"health", roles:[
    ["starcare_hospital","Chairman","board","v"]]},
  {id:"professor_khamis_bin", n:"Professor Khamis bin Hamad Al Yahyai", t:2, p:58, s:"education", roles:[
    ["muscat_university","Vice-Chancellor","executive","v"]]},
  {id:"khalil_bin_abdullah", n:"Khalil bin Abdullah Al-Khonji", t:2, p:62, s:"education", roles:[
    ["muscat_university","Chairman of the Board of Directors","board","v"]]},
  {id:"jumaa_bin_ali", n:"Jumaa bin Ali Al Jumaa", t:2, p:62, s:"education", roles:[
    ["muscat_university","Chairman of the Board of Trustees","board","v"]]},
  {id:"said_eid_younes", n:"Said Eid Younes", t:2, p:58, s:"education", roles:[
    ["univ_of_buraimi","Vice Chancellor","executive","v"]]},
  {id:"yousuf_bin_abdulrahim", n:"Yousuf bin Abdulrahim Al Farsi", t:2, p:62, s:"education", roles:[
    ["univ_of_buraimi","Chairman of the Board of Directors","board","v"]]},
  {id:"abdullah_said_al", n:"Abdullah Said Al Kalbani", t:2, p:58, s:"education", roles:[
    ["univ_of_buraimi","Deputy Vice Chancellor for Academic Affairs Research and Innovation","executive","v"]]},
  {id:"ahmed_salem_abdullah", n:"Ahmed Salem Abdullah Al Abri", t:2, p:58, s:"education", roles:[
    ["univ_of_buraimi","Deputy Vice Chancellor for Finance and Administrative Affairs","executive","v"]]},
  {id:"yahya_bin_mansour", n:"Yahya bin Mansour Al Wahaibi", t:2, p:58, s:"education", roles:[
    ["a_sharqiyah_univ","Vice-Chancellor","executive","v"]]},
  {id:"muneer_al_maskari", n:"Muneer Al Maskari", t:2, p:62, s:"education", roles:[
    ["mcbs_oman","Executive Chairman (Founder)","board","v"]]},
  {id:"aisha_al_kharusi", n:"Aisha Al Kharusi", t:2, p:62, s:"education", roles:[
    ["mcbs_oman","Deputy Executive Chairperson","board","v"]]},
  {id:"moosa_al_kindi", n:"Moosa Al Kindi", t:2, p:58, s:"education", roles:[
    ["mcbs_oman","Dean","executive","v"]]},
  {id:"joseph_ajin_justin", n:"Joseph Ajin Justin", t:2, p:58, s:"education", roles:[
    ["mcbs_oman","Chief Financial Officer","executive","v"]]},
  {id:"mohamed_issa_al", n:"Mohamed Issa Al Zadjali", t:2, p:62, s:"comm", roles:[
    ["muscat_media","Chairman","board","v"]]},
  {id:"ahmed_issa_al", n:"Ahmed Issa Al Zadjali", t:2, p:60, s:"comm", roles:[
    ["muscat_media","Chief Executive Officer","executive","v"]]},
  {id:"reham_al_maimani", n:"Reham Al Maimani", t:2, p:58, s:"energy", roles:[
    ["hydrom","Director, Market & Strategy","executive","ns"]]},
  {id:"arjun_subramanian", n:"Arjun Subramanian", t:2, p:60, s:"consumer_stap", roles:[
    ["mazoon_dairy","Chief Executive Officer","executive","ns"]]},
  {id:"abdulaziz_alabdali", n:"Abdulaziz ALAbdali", t:2, p:58, s:"consumer_stap", roles:[
    ["mazoon_dairy","Chief Financial Officer","executive","ns"]]},
  {id:"nasser_bin_sulaiman", n:"Nasser bin Sulaiman bin Hamad Al-Sibani", t:2, p:52, s:"comm", roles:[
    ["oman_radio_tv","Deputy President, Public Authority for Radio and Television - pre-2020 dissolution","board","v"]]},
  {id:"mohammed_bin_said", n:"Mohammed bin Said Al-Balushi", t:2, p:58, s:"comm", roles:[
    ["moinfo_oman","Undersecretary for the Ministry of Information","executive","v"],
    ["oman_radio_tv","Undersecretary, Ministry of Information (successor body after PART abolished)","executive","v"]]},
  {id:"said_bin_taman", n:"Said bin Taman al Amri", t:2, p:58, s:"comm", roles:[
    ["oman_radio_tv","Acting Director-General, Oman TV","executive","ns"]]},
  {id:"abdullah_al_salti", n:"Abdullah Al Salti", t:2, p:58, s:"health", roles:[
    ["khoula_hospital","Assistant Director General for Medical Affairs","executive","ns"]]},
  {id:"randa_sadik", n:"Randa Sadik", t:2, p:62, s:"finance", roles:[
    ["lst_oab","Deputy Chairman","board","v"]]},
  {id:"nabil_qaddumi", n:"Nabil Qaddumi", t:2, p:52, s:"finance", roles:[
    ["lst_oab","Board Member","board","v"]]},
  {id:"walid_samhouri", n:"Walid Samhouri", t:2, p:52, s:"finance", roles:[
    ["lst_oab","Board Member","board","v"]]},
  {id:"nasri_malhame", n:"Nasri Malhame", t:2, p:52, s:"finance", roles:[
    ["lst_oab","Board Member","board","v"]]},
  {id:"yasir_aqil_badri", n:"Yasir Aqil Badri", t:2, p:52, s:"finance", roles:[
    ["lst_oab","Board Member","board","v"]]},
  {id:"mohammed_al_ghanma", n:"Mohammed Al Ghanma", t:2, p:52, s:"finance", roles:[
    ["lst_oab","Board Member","board","v"]]},
  {id:"sulaiman_al_harthi", n:"Sulaiman Al Harthi", t:2, p:60, s:"finance", roles:[
    ["lst_oab","Chief Executive Officer","executive","v"]]},
  {id:"ali_saif_naseeb", n:"Ali Saif Naseeb Al Mani", t:2, p:62, s:"finance", roles:[
    ["lst_taoi","Chairman","board","ns"]]},
  {id:"mohamed_abdullah_al", n:"Mohamed Abdullah Al Khonji", t:2, p:62, s:"finance", roles:[
    ["lst_taoi","Deputy Chairman","board","ns"]]},
  {id:"khalil_ahmed_al", n:"Khalil Ahmed Al Harthy", t:2, p:62, s:"finance", roles:[
    ["lst_taoi","Board Member (Chair, Audit & Risk Committee)","board","ns"]]},
  {id:"hamza_ali_al", n:"Hamza Ali Al-Sadi", t:2, p:52, s:"finance", roles:[
    ["lst_taoi","Board Secretary","board","ns"]]},
  {id:"neelmani_bhardwaj", n:"Neelmani Bhardwaj", t:2, p:60, s:"finance", roles:[
    ["lst_taoi","Chief Executive Officer","executive","ns"]]},
  {id:"hassan_ali_ansari", n:"Hassan Ali Ansari", t:2, p:58, s:"finance", roles:[
    ["lst_taoi","Chief Financial Officer","executive","ns"]]},
  {id:"v_c_subbiah", n:"V.C. Subbiah", t:2, p:46, s:"finance", roles:[
    ["lst_taoi","Assistant General Manager, Technical","executive","ns"]]},
  {id:"hamdan_ali_nasser", n:"Hamdan Ali Nasser Al Hinai", t:2, p:62, s:"finance", roles:[
    ["lst_abob","Chairman","board","v"]]},
  {id:"sulaiman_abdullah_al", n:"Sulaiman Abdullah Al Balushi", t:2, p:52, s:"finance", roles:[
    ["lst_abob","Director","board","v"]]},
  {id:"abdul_hameed_ahmed", n:"Abdul Hameed Ahmed Al Bulushi", t:2, p:52, s:"finance", roles:[
    ["lst_abob","Director","board","v"]]},
  {id:"ibrahim_said_badar", n:"Ibrahim Said Badar Al Eisri", t:2, p:52, s:"finance", roles:[
    ["lst_abob","Director","board","v"]]},
  {id:"salim_ali_hamed", n:"Salim Ali Hamed Al Hasni", t:2, p:52, s:"finance", roles:[
    ["lst_abob","Director","board","v"]]},
  {id:"abdullah_saif_ali", n:"Abdullah Saif Ali Al Rajhi", t:2, p:52, s:"finance", roles:[
    ["lst_abob","Director","board","v"]]},
  {id:"said_abdullah_al", n:"Said Abdullah Al Hatmi", t:2, p:60, s:"finance", roles:[
    ["cbfs_oman","Board of Trustees Member (Ahli Bank)","board","v"],
    ["lst_abob","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_salim_al", n:"Abdullah Salim Al Jabri", t:2, p:58, s:"finance", roles:[
    ["lst_abob","Deputy CEO, Support Services","executive","v"]]},
  {id:"bilal_anwar", n:"Bilal Anwar", t:2, p:58, s:"finance", roles:[
    ["lst_abob","Deputy CEO, Business Group","executive","v"]]},
  {id:"fahad_freish_al", n:"Fahad Freish Al Shuaili", t:2, p:46, s:"finance", roles:[
    ["lst_abob","General Manager, Risk Management","executive","v"]]},
  {id:"abdulla_sulaiman_al", n:"Abdulla Sulaiman Al Harthi", t:2, p:62, s:"energy", roles:[
    ["lst_ngci","Chairman","board","ns"]]},
  {id:"hamdan_abdul_hafidh", n:"Hamdan Abdul Hafidh Al Farsi", t:2, p:62, s:"energy", roles:[
    ["lst_ngci","Board Member (Chair, Nomination & Remuneration Committee)","board","ns"]]},
  {id:"noor_khalfan_al", n:"Noor Khalfan Al Habsi", t:2, p:52, s:"energy", roles:[
    ["lst_ngci","Board Secretary","board","ns"]]},
  {id:"hisham_mohamed_al", n:"Hisham Mohamed Al Elwy", t:2, p:52, s:"energy", roles:[
    ["lst_ngci","Board Member","board","ns"]]},
  {id:"muath_al_balushi", n:"Muath Al Balushi", t:2, p:52, s:"energy", roles:[
    ["lst_ngci","Board Member","board","ns"]]},
  {id:"hashim_mohamed_al", n:"Hashim Mohamed Al Hashmi", t:2, p:52, s:"energy", roles:[
    ["lst_ngci","Board Member","board","ns"]]},
  {id:"ahmed_salim_abdullah", n:"Ahmed Salim Abdullah Al Wahaibi", t:2, p:52, s:"energy", roles:[
    ["lst_ngci","Board Member","board","ns"]]},
  {id:"rashid_mohamed_al", n:"Rashid Mohamed Al Ghailani", t:2, p:52, s:"energy", roles:[
    ["lst_ones","Chief Executive Officer","executive","ns"],
    ["lst_ngci","Board Member","board","ns"]]},
  {id:"rachid_majjad", n:"Rachid Majjad", t:2, p:60, s:"energy", roles:[
    ["lst_ngci","Chief Executive Officer","executive","ns"]]},
  {id:"mukesh_darji", n:"Mukesh Darji", t:2, p:46, s:"energy", roles:[
    ["lst_ngci","Head of Finance","executive","ns"]]},
  {id:"ghada_ghaithi", n:"Ghada Ghaithi", t:2, p:58, s:"energy", roles:[
    ["lst_ngci","Board Secretary & Compliance Officer","executive","ns"]]},
  {id:"majid_al_kharoosi", n:"Majid Al Kharoosi", t:2, p:60, s:"comm", roles:[
    ["oman_tower","Managing Director","executive","ns"]]},
  {id:"lujaina_mohsin_darwish", n:"Lujaina Mohsin Darwish", t:2, p:62, s:"conglomerate", roles:[
    ["mohsin_haider_darwish","Chairperson, Infrastructure Technology Industrial & Consumer Solutions (ITICS) cluster","board","ns"]]},
  {id:"areej_mohsin_darwish", n:"Areej Mohsin Darwish", t:2, p:62, s:"conglomerate", roles:[
    ["mohsin_haider_darwish","Chairperson, Automotive Construction Equipment & Renewable Energy (ACERE) cluster","board","ns"]]},
  {id:"rashid_zayid_al", n:"Rashid Zayid Al Ghassani", t:2, p:62, s:"education", roles:[
    ["cbfs_oman","Deputy Chairman (EVP, Central Bank of Oman)","board","v"]]},
  {id:"talal_said_al", n:"Talal Said Al Mamari", t:2, p:52, s:"education", roles:[
    ["cbfs_oman","Board of Trustees Member (Omantel)","board","v"]]},
  {id:"hatem_bakit_al", n:"Hatem Bakit Al Shanfari", t:2, p:52, s:"education", roles:[
    ["cbfs_oman","Board of Trustees Member","board","v"]]},
  {id:"al_mukhtar_saif", n:"Al Mukhtar Saif Al Abri", t:2, p:52, s:"education", roles:[
    ["cbfs_oman","Board of Trustees Member (Sultan Qaboos University)","board","v"]]},
  {id:"samra_suleiman_al", n:"Samra Suleiman Al Harthiya", t:2, p:52, s:"education", roles:[
    ["cbfs_oman","Board of Trustees Member (Oman Investment Authority)","board","v"]]},
  {id:"zahran_bin_salim", n:"Zahran bin Salim Al Salti", t:2, p:58, s:"education", roles:[
    ["cbfs_oman","Dean","executive","v"]]},
  {id:"shailesh_guntu", n:"Shailesh Guntu", t:2, p:58, s:"health", roles:[
    ["aster_al_raffah","CEO, Aster Hospitals & Clinics Oman","executive","ns"]]},
  {id:"sherbaz_bichu", n:"Sherbaz Bichu", t:2, p:58, s:"health", roles:[
    ["aster_al_raffah","Group CEO, Aster (UAE, Oman, Bahrain)","executive","ns"]]},
  {id:"rear_admiral_saif", n:"Rear Admiral Saif bin Nasser Al Rahbi", t:2, p:62, s:"gov", roles:[
    ["oman_msc","Chairman of the Maritime Security Committee / Commander, Royal Navy of Oman","board","ns"]]},
  {id:"commodore_abdullah_bin", n:"Commodore Abdullah bin Ali Al Hajri", t:2, p:46, s:"gov", roles:[
    ["oman_msc","Head of the Maritime Security Centre","executive","ns"]]},
  {id:"hamdan_bin_sulaiman", n:"Hamdan bin Sulaiman Al Fazari", t:2, p:58, s:"education", roles:[
    ["sohar_university","Vice Chancellor","executive","v"]]},
  {id:"professor_hamza_edrees", n:"Professor Hamza Edrees", t:2, p:58, s:"education", roles:[
    ["sohar_university","Deputy Vice Chancellor (Academic Affairs)","executive","v"]]},
  {id:"abdulaziz_khalifa_al", n:"Abdulaziz Khalifa Al Saadi", t:2, p:60, s:"finance", roles:[
    ["ubhar_capital","Chief Executive Officer","executive","ns"]]},
  {id:"sulaiman_bin_ali", n:"Sulaiman bin Ali bin Ahmed Al-Husseini", t:2, p:52, s:"gov", roles:[
    ["cdaa","President","board","v"]]},
  {id:"gen_sultan_bin", n:"Gen Sultan bin Mohammed al Nuamani", t:2, p:62, s:"gov", roles:[
    ["com_om","Minister of the Royal Office","board","ns"],
    ["cdaa","Chairman of the Board of Directors (Minister of the Royal Office, Head of the Office of the Supreme Commander)","board","v"]]},
  {id:"hassan_bin_mohsin", n:"Hassan bin Mohsin Al Shuraiqi", t:2, p:52, s:"gov", roles:[
    ["rop","Inspector General of Police and Customs","board","v"],
    ["cdaa","Board Member, ex officio (Inspector-General of Police and Customs)","board","ns"]]},
  {id:"vice_admiral_abdullah", n:"Vice Admiral Abdullah bin Khamis Al Raisi", t:2, p:52, s:"gov", roles:[
    ["cdaa","Board Member, ex officio (Chief of Staff of the Sultan's Armed Forces)","board","ns"]]},
  {id:"maj_gen_idris", n:"Maj Gen Idris bin Abdulrahman Al Kindi", t:2, p:52, s:"gov", roles:[
    ["cdaa","Board Member, ex officio (Secretary-General of the National Security Council)","board","ns"]]},
  {id:"shihab_salim_al", n:"Shihab Salim Al-Barwani", t:2, p:62, s:"materials", roles:[
    ["lst_atmi","Deputy/Vice Chairman of the Board","board","v"]]},
  {id:"bejoy_john", n:"Bejoy John", t:2, p:58, s:"materials", roles:[
    ["lst_atmi","Board Secretary and Chief Financial Officer","executive","v"]]},
  {id:"abdullah_bin_salim_b", n:"Abdullah bin Salim Al Shueili", t:2, p:58, s:"comm", roles:[
    ["oman_observer","Editor-in-Chief","executive","v"]]},
  {id:"sayyid_asaad_bin", n:"Sayyid Asaad bin Tariq Al Said", t:2, p:62, s:"education", roles:[
    ["com_om","Deputy Prime Minister for International Relations and Cooperation Affairs","board","ns"],
    ["univ_of_nizwa","Chairman of the Board of Trustees (Representative of His Majesty the Sultan)","board","v"]]},
  {id:"ahmed_bin_khalfan", n:"Ahmed bin Khalfan Al Rawahi", t:2, p:58, s:"education", roles:[
    ["univ_of_nizwa","Chancellor","executive","v"]]},
  {id:"abdulaziz_bin_yahya", n:"Abdulaziz bin Yahya Al Kindi", t:2, p:58, s:"education", roles:[
    ["univ_of_nizwa","Vice-Chancellor for Academic Affairs / Secretary-General of the Board of Trustees","executive","v"]]},
  {id:"abdullah_al_yahya", n:"Abdullah Al Yahya'ey", t:2, p:62, s:"utilities", roles:[
    ["lst_smnp","Chairman of the Board","board","v"]]},
  {id:"abdullah_al_naimi", n:"Abdullah Al Naimi", t:2, p:60, s:"utilities", roles:[
    ["lst_smnp","Acting Chief Executive Officer (also Chief Financial Officer)","executive","ns"]]},
  {id:"zhu_yaping", n:"Zhu Yaping", t:2, p:60, s:"materials", roles:[
    ["lst_ocoi","Chief Executive Officer","executive","v"]]},
  {id:"laila_bint_ahmed", n:"Laila bint Ahmed Al Najjar", t:2, p:58, s:"gov", roles:[
    ["min_social_dev","Minister","executive","v"]]},
  {id:"ghada_mohammed_al", n:"Ghada Mohammed Al Yousef", t:2, p:52, s:"conglomerate", roles:[
    ["lst_ndti","Deputy Chairman","board","v"],
    ["al_yousef","Board Member","board","ns"]]},
  {id:"abdul_latheef_uppala", n:"Abdul Latheef Uppala", t:2, p:60, s:"health", roles:[
    ["badr_al_samaa","Managing Director","executive","v"]]},
  {id:"moideen_bilal", n:"Moideen Bilal", t:2, p:58, s:"health", roles:[
    ["badr_al_samaa","Executive Director","executive","v"]]},
  {id:"sameer_p_t", n:"Sameer P T", t:2, p:60, s:"health", roles:[
    ["badr_al_samaa","Chief Executive Officer","executive","v"]]},
  {id:"jacob_oommen", n:"Jacob Oommen", t:2, p:58, s:"health", roles:[
    ["badr_al_samaa","Chief Operating Officer","executive","v"]]},
  {id:"alwin_george", n:"Alwin George", t:2, p:58, s:"health", roles:[
    ["badr_al_samaa","Director - Finance & Corporate Affairs","executive","v"]]},
  {id:"firasath_hassan", n:"Firasath Hassan", t:2, p:58, s:"health", roles:[
    ["badr_al_samaa","Executive Director","executive","v"]]},
  {id:"biju_radhakrishnan", n:"Biju Radhakrishnan", t:2, p:46, s:"health", roles:[
    ["badr_al_samaa","General Manager - Finance","executive","v"]]},
  {id:"fadi_kattar", n:"Fadi Kattar", t:2, p:58, s:"comm", roles:[
    ["muscat_media","Chief Operating Officer","executive","ns"]]},
  {id:"azad_moopen", n:"Azad Moopen", t:2, p:62, s:"health", roles:[
    ["aster_al_raffah","Founder Chairman and Managing Director","board","v"]]},
  {id:"alisha_moopen", n:"Alisha Moopen", t:2, p:60, s:"health", roles:[
    ["aster_al_raffah","Deputy Managing Director","executive","v"]]},
  {id:"hilal_bin_mohammed", n:"Hilal bin Mohammed bin Hamoud Al-Busaidi", t:2, p:60, s:"materials", roles:[
    ["pam_oman","Chief Executive Officer of the Public Authority for Mining","executive","v"]]},
  {id:"rashid_bin_ahmed", n:"Rashid bin Ahmed bin Rashid Al-Shamsi", t:2, p:58, s:"gov", roles:[
    ["min_social_dev","Undersecretary of the Ministry of Social Development","executive","v"]]},
  {id:"david_beaufays", n:"David Beaufays", t:2, p:62, s:"utilities", roles:[
    ["lst_smnp","Vice-Chairman","board","v"]]},
  {id:"mahinder_nath", n:"Mahinder Nath", t:2, p:52, s:"utilities", roles:[
    ["lst_smnp","Board Member","board","v"]]},
  {id:"ruben_ramalho", n:"Ruben Ramalho", t:2, p:52, s:"utilities", roles:[
    ["lst_smnp","Board Member","board","v"]]},
  {id:"imran_sheikh", n:"Imran Sheikh", t:2, p:52, s:"utilities", roles:[
    ["lst_smnp","Board Member","board","v"]]},
  {id:"mohammed_al_husseini", n:"Mohammed Al-Husseini", t:2, p:52, s:"utilities", roles:[
    ["lst_smnp","Board Member","board","v"]]},
  {id:"nujayma_al_maqbali", n:"Nujayma Al Maqbali", t:2, p:52, s:"utilities", roles:[
    ["lst_smnp","Board Member","board","v"]]},
  {id:"ahmed_al_azkawi", n:"Ahmed Al Azkawi", t:2, p:52, s:"energy", roles:[
    ["marsa_lng","Chief Executive Officer of OQ Exploration & Production (OQEP)","executive","v"],
    ["lst_abrj","Board Member","board","v"]]},
  {id:"khamis_al_saadi", n:"Khamis Al Saadi", t:2, p:52, s:"energy", roles:[
    ["lst_abrj","Board Member","board","v"]]},
  {id:"ben_charbit", n:"Ben Charbit", t:2, p:52, s:"energy", roles:[
    ["lst_abrj","Board Member","board","v"]]},
  {id:"sadhak_bindal", n:"Sadhak Bindal", t:2, p:52, s:"energy", roles:[
    ["lst_abrj","Board Member","board","v"]]},
  {id:"zahran_al_kindi", n:"Zahran Al Kindi", t:2, p:58, s:"energy", roles:[
    ["lst_abrj","Chief Operating Officer","executive","v"]]},
  {id:"hubert_lafeuille", n:"Hubert Lafeuille", t:2, p:58, s:"energy", roles:[
    ["lst_abrj","Chief Financial Officer","executive","v"]]},
  {id:"hilal_al_siyabi", n:"Hilal Al Siyabi", t:2, p:58, s:"energy", roles:[
    ["lst_abrj","Chief People Officer","executive","v"]]},
  {id:"salah_al_harthy", n:"Salah Al Harthy", t:2, p:58, s:"energy", roles:[
    ["lst_abrj","Chief Corporate Services Officer","executive","v"]]},
  {id:"hood_al_brashdi", n:"Hood Al Brashdi", t:2, p:58, s:"energy", roles:[
    ["lst_abrj","Acting Director of Business Development","executive","v"]]},
  {id:"abdul_raouf_al", n:"Abdul Raouf Al Tobi", t:2, p:58, s:"energy", roles:[
    ["lst_abrj","General Counsel","executive","v"]]},
  {id:"ahmed_mohammed_ahmed", n:"Ahmed Mohammed Ahmed Al-Humaidi", t:2, p:62, s:"gov", roles:[
    ["muscat_municipality","Chairman, Muscat Municipality","executive","v"]]},
  {id:"yousuf_al_harthy", n:"Yousuf Al Harthy", t:2, p:60, s:"finance", roles:[
    ["oman_tech_fund","Chief Executive Officer","executive","ns"]]},
  {id:"talal_alrahbi", n:"Talal Alrahbi", t:2, p:62, s:"finance", roles:[
    ["oman_tech_fund","Chairman of the Board","board","ns"]]},
  {id:"hanan_askalan", n:"Hanan Askalan", t:2, p:52, s:"finance", roles:[
    ["oman_tech_fund","Board Member","board","ns"]]},
  {id:"khalfan_bin_said", n:"Khalfan bin Said bin Mubarak Al Shuaili", t:2, p:52, s:"gov", roles:[
    ["mohup_oman","Minister of Housing and Urban Planning","board","v"]]},
  {id:"abdullah_bin_mohammed_b", n:"Abdullah bin Mohammed bin Said Al Saidi", t:2, p:52, s:"gov", roles:[
    ["mjla","Minister of Justice and Legal Affairs","board","v"]]},
  {id:"mohammed_bin_saeed", n:"Mohammed bin Saeed bin Khalfan Al Maamari", t:2, p:52, s:"gov", roles:[
    ["mara_oman","Minister of Endowments and Religious Affairs","board","v"]]},
  {id:"halima_bint_rashid", n:"Halima bint Rashid Al Zari", t:2, p:62, s:"finance", roles:[
    ["ria_oman","Board Member","board","v"],
    ["riyada","Chairperson of the Small and Medium Enterprises Development Authority (Riyada)","board","v"]]},
  {id:"mazin_bin_saif", n:"Mazin bin Saif Al Busaidi", t:2, p:62, s:"finance", roles:[
    ["riyada","Vice Chairperson for SME Development, Riyada","board","v"]]},
  {id:"qais_bin_rashid", n:"Qais bin Rashid Al-Toubi", t:2, p:62, s:"finance", roles:[
    ["riyada","Vice Chairperson for Financing and Investment, Riyada","board","v"]]},
  {id:"khalfan_bin_said_b", n:"Khalfan bin Said Al Shueili", t:2, p:58, s:"gov", roles:[
    ["mohup_oman","Minister of Housing and Urban Planning","executive","v"]]},
  {id:"abdullah_bin_hamoud", n:"Abdullah bin Hamoud Al Harthy", t:2, p:58, s:"gov", roles:[
    ["min_social_dev","Under-Secretary of the Ministry of Social Development for Persons with Disabilities Affairs","executive","v"]]},
  {id:"abdullah_bin_ali_b_b", n:"Abdullah bin Ali Al Harthy", t:2, p:52, s:"gov", roles:[
    ["rop","Assistant Inspector General for Operations","executive","ns"],
    ["opaz","Board Member (Major General)","board","v"]]},
  {id:"ahmed_bin_hassan_b", n:"Ahmed bin Hassan Al Theeb", t:2, p:62, s:"gov", roles:[
    ["opaz","Vice Chairman","board","ns"]]},
  {id:"nasser_bin_suleiman", n:"Nasser bin Suleiman Al Harthi", t:2, p:52, s:"gov", roles:[
    ["opaz","Board Member","board","ns"]]},
  {id:"ahmed_said_kashoub", n:"Ahmed Said Kashoub", t:2, p:52, s:"gov", roles:[
    ["opaz","Board Member","board","ns"]]},
  {id:"khalifa_bin_ali", n:"Khalifa bin Ali Al Siyabi", t:2, p:58, s:"gov", roles:[
    ["rop","Assistant Inspector General of Police and Customs for Administrative and Financial Affairs","executive","ns"]]},
  {id:"yahya_bin_nasser", n:"Yahya bin Nasser bin Mansour Al Khusaibi", t:2, p:58, s:"gov", roles:[
    ["mjla","Under-secretary of the Ministry of Justice and Legal Affairs","executive","ns"]]},
  {id:"ali_bin_mohammed_b", n:"Ali bin Mohammed bin Zahir Al-Abri", t:2, p:58, s:"gov", roles:[
    ["moafwr","Undersecretary for Water Resources, Ministry of Agriculture, Fisheries and Water Resources","executive","ns"]]},
  {id:"ahmed_bin_nasser", n:"Ahmed bin Nasser bin Abdullah Al-Bakri", t:2, p:58, s:"gov", roles:[
    ["moafwr","Undersecretary for Agriculture, Ministry of Agriculture, Fisheries and Water Resources","executive","ns"]]},
  {id:"yaqoub_bin_khalfan", n:"Yaqoub bin Khalfan bin Khamis Al-Busaidi", t:2, p:58, s:"gov", roles:[
    ["moafwr","Undersecretary for Fisheries, Ministry of Agriculture, Fisheries and Water Resources","executive","ns"]]},
  {id:"mohammed_bin_said_b", n:"Mohammed bin Said bin Khalfan Al Maamari", t:2, p:52, s:"gov", roles:[
    ["oman_endowment_fdn","Minister of Endowments and Religious Affairs; Chairman of the Board of Directors, Oman Endowment Foundation","board","ns"],
    ["mara_oman","Minister of Endowments and Religious Affairs","board","ns"]]},
  {id:"ahmed_bin_saleh", n:"Ahmed bin Saleh Al Rashidi", t:2, p:58, s:"gov", roles:[
    ["mara_oman","Undersecretary of the Ministry of Endowments and Religious Affairs","executive","ns"]]},
  {id:"musaveer_ahmed", n:"Musaveer Ahmed", t:2, p:58, s:"conglomerate", roles:[
    ["lst_ubar","Independent Non-Executive Director","board","ns"],
    ["mb","Chief Finance Officer - MB LLC","executive","v"]]},
  {id:"vinod", n:"Vinod", t:2, p:58, s:"conglomerate", roles:[
    ["mb","Chief Treasury Officer - MB LLC","executive","v"]]},
  {id:"sharifa_al_harthy", n:"Sharifa Al Harthy", t:2, p:62, s:"conglomerate", roles:[
    ["mb","Board Advisor, MB LLC / Chairwoman, MB Foundation","board","v"]]},
  {id:"ammar_al_ali", n:"Ammar Al Ali", t:2, p:52, s:"conglomerate", roles:[
    ["mb","Board Director - MB LLC","board","v"]]},
  {id:"iman_al_barwani", n:"Iman Al Barwani", t:2, p:60, s:"conglomerate", roles:[
    ["mb","Chief Executive Officer, MB Foundation","executive","v"]]},
  {id:"ali_bin_abdullah", n:"Ali bin Abdullah Al-Zadjali", t:2, p:62, s:"materials", roles:[
    ["raysut_cement","Chairman of the Board","board","v"]]},
  {id:"salim_abdul_qader", n:"Salim Abdul Qader", t:2, p:60, s:"materials", roles:[
    ["raysut_cement","Chief Executive Officer","executive","v"]]},
  {id:"salim_ahmed_alawi", n:"Salim Ahmed Alawi Al-Ibrahim", t:2, p:60, s:"materials", roles:[
    ["raysut_cement","Acting Deputy Group CEO","executive","v"]]},
  {id:"yousef_ahmed_alawi", n:"Yousef Ahmed Alawi Al Ibrahim", t:2, p:58, s:"materials", roles:[
    ["raysut_cement","Chief of Support Services and Business Development","executive","v"]]},
  {id:"afroz_ansari", n:"Afroz Ansari", t:2, p:58, s:"materials", roles:[
    ["raysut_cement","Plant Manager","executive","v"]]},
  {id:"mohammed_ahmed_aideed", n:"Mohammed Ahmed Aideed", t:2, p:46, s:"materials", roles:[
    ["raysut_cement","Head of Sales","executive","v"]]},
  {id:"girish_nanda", n:"Girish Nanda", t:2, p:60, s:"finance", roles:[
    ["thawani","Chief Executive Officer","executive","v"]]},
  {id:"majid_al_amri", n:"Majid Al Amri", t:2, p:60, s:"finance", roles:[
    ["thawani","Founder & Managing Director","executive","v"],
    ["thawani","Board Member","board","v"]]},
  {id:"ramki_g_v", n:"Ramki G.V", t:2, p:58, s:"finance", roles:[
    ["thawani","Chief Business Officer","executive","v"]]},
  {id:"guhan_srinivasan", n:"Guhan Srinivasan", t:2, p:46, s:"finance", roles:[
    ["thawani","Head of Finance & Accounts","executive","v"]]},
  {id:"ahmed_al_harthi", n:"Ahmed Al Harthi", t:2, p:46, s:"finance", roles:[
    ["thawani","Head of Corporate Affairs","executive","v"]]},
  {id:"mahra_al_juma", n:"Mahra Al Juma", t:2, p:58, s:"finance", roles:[
    ["thawani","HR Risk and Compliance Manager","executive","v"]]},
  {id:"aajay_girit", n:"Aajay Girit", t:2, p:58, s:"finance", roles:[
    ["thawani","Chief Marketing Officer","executive","v"]]},
  {id:"eyhab_al_haj", n:"Eyhab Al Haj", t:2, p:52, s:"energy", roles:[
    ["hema_energy","Board Member","board","v"]]},
  {id:"loay_al_haj", n:"Loay Al Haj", t:2, p:58, s:"energy", roles:[
    ["hema_energy","Group Technology Director","executive","v"]]},
  {id:"harssha_shetty", n:"Harssha Shetty", t:2, p:60, s:"materials", roles:[
    ["jindal_shadeed","Chief Executive Officer","executive","ns"]]},
  {id:"ilham_bint_murtada", n:"Ilham bint Murtada Al Humaid", t:2, p:62, s:"industry", roles:[
    ["al_hassan_eng","Vice Chairman","board","ns"]]},
  {id:"issam_munir_al", n:"Issam Munir Al Ismaili", t:2, p:58, s:"utilities", roles:[
    ["owwc","Chief Commercial Officer","executive","ns"]]},
  {id:"omar_bin_khalfan", n:"Omar bin Khalfan Al Wahaibi", t:2, p:62, s:"utilities", roles:[
    ["owwc","Chairman of the Board of Directors","board","ns"]]},
  {id:"ahmed_bin_mohammed_b", n:"Ahmed bin Mohammed Al Saeedi", t:2, p:62, s:"education", roles:[
    ["a_sharqiyah_univ","Chairman of the Board of Trustees","board","ns"]]},
  {id:"abdullah_bin_sulaiman", n:"Abdullah bin Sulaiman Al Harthy", t:2, p:62, s:"education", roles:[
    ["a_sharqiyah_univ","Chairman of the Board of Directors (Management Board)","board","ns"]]},
  {id:"khalid_al_siyabi", n:"Khalid Al Siyabi", t:2, p:58, s:"gov", roles:[
    ["pacp","Director of the Market Control Department","executive","ns"]]},
  {id:"aida_bint_issa", n:"Aida bint Issa Al Zadjaliyah", t:2, p:58, s:"gov", roles:[
    ["pacp","Director of the Innovation and Development Department","executive","ns"]]},
  {id:"khalifa_bin_hamoud", n:"Khalifa bin Hamoud Al Raqqadi", t:2, p:58, s:"gov", roles:[
    ["pacp","Director of the Information Technology Department","executive","ns"]]},
  {id:"abdulhakim_bin_abdullah", n:"Abdulhakim bin Abdullah Al Ghilani", t:2, p:58, s:"gov", roles:[
    ["pacp","Director General of the Consumer Protection Department - Al Batinah North Governorate","executive","ns"]]},
  {id:"abdulsalam_nasser_al", n:"Abdulsalam Nasser Al Kharusi", t:2, p:62, s:"consumer_stap", roles:[
    ["al_bashayer_meat","Chairman","board","ns"]]},
  {id:"kutaiba_mouhamad_hassan", n:"Kutaiba Mouhamad Hassan", t:2, p:52, s:"consumer_stap", roles:[
    ["al_bashayer_meat","Director","board","ns"]]},
  {id:"mohammed_salim_al", n:"Mohammed Salim Al Awaid", t:2, p:52, s:"consumer_stap", roles:[
    ["al_bashayer_meat","Director","board","ns"]]},
  {id:"askar_kukkadi", n:"Askar Kukkadi", t:2, p:60, s:"health", roles:[
    ["starcare_hospital","Managing Director","executive","ns"]]},
  {id:"david_healy", n:"David Healy", t:2, p:60, s:"finance", roles:[
    ["lst_liva","Group Chief Executive Officer","executive","ns"]]},
  {id:"mahmoud_hamad_al", n:"Mahmoud Hamad Al Rubaie", t:2, p:58, s:"finance", roles:[
    ["tax_authority_oman","Director General of Tax Operations and Services","executive","ns"]]},
  {id:"ahmed_bin_said", n:"Ahmed bin Said Al Amri", t:2, p:62, s:"gov", roles:[
    ["muscat_municipality","Chairman of Muscat Municipality","board","ns"]]},
  {id:"hamza_edrees", n:"Hamza Edrees", t:2, p:58, s:"education", roles:[
    ["sohar_university","Deputy Vice Chancellor (Academic Affairs)","executive","v"]]},
  {id:"mohammed_al_maqbali", n:"Mohammed Al-Maqbali", t:2, p:58, s:"education", roles:[
    ["sohar_university","Pro Vice Chancellor (Administration & Finance)","executive","v"]]},
  {id:"awadh_al_mamari", n:"Awadh Al Mamari", t:2, p:58, s:"education", roles:[
    ["sohar_university","Pro Vice Chancellor (Student Affairs)","executive","v"]]},
  {id:"ghassan_al_kindi", n:"Ghassan Al Kindi", t:2, p:58, s:"education", roles:[
    ["sohar_university","Pro Vice Chancellor (Research and Innovation)","executive","v"]]},
  {id:"anwar_al_jabri", n:"Anwar Al Jabri", t:2, p:62, s:"finance", roles:[
    ["ria_oman","Board Member","board","v"],
    ["ubhar_capital","Chairman","board","ns"]]},
  {id:"azzan_moghrob_rashid", n:"Azzan Moghrob Rashid Al Asmy", t:2, p:60, s:"energy", roles:[
    ["hema_energy","Group Managing Director","executive","ns"]]},
  {id:"hamad_bin_ali", n:"Hamad bin Ali Al Nazwani", t:2, p:58, s:"gov", roles:[
    ["mohup_oman","Undersecretary of the Ministry of Housing and Urban Planning for Housing","executive","ns"]]},
  {id:"mohammed_bin_ali_b", n:"Mohammed bin Ali Al Muttawa", t:2, p:58, s:"gov", roles:[
    ["mohup_oman","Undersecretary of the Ministry of Housing and Urban Planning for Urban Planning","executive","ns"]]},
  {id:"sayyid_khalifa_bin", n:"Sayyid Khalifa bin Al Mirdas bin Ahmed Al Busaidi", t:2, p:58, s:"gov", roles:[
    ["moin_om","Secretary General of the Ministry of Interior","executive","v"]]},
  {id:"mansour_al_moundhri", n:"Mansour Al Moundhri", t:2, p:62, s:"health", roles:[
    ["sqcccrc","Chairman of the Executive Committee","board","v"]]},
  {id:"ibrahim_salim_al", n:"Ibrahim Salim Al Salmi", t:2, p:58, s:"comm", roles:[
    ["oman_news_agency","Director-General and Editor-in-Chief","executive","v"]]},
  {id:"ahmed_al_azri", n:"Ahmed Al Azri", t:2, p:46, s:"health", roles:[
    ["khoula_hospital","Head of Department of Neurosurgery","executive","v"]]},
  {id:"ali_al_balushi", n:"Ali Al Balushi", t:2, p:46, s:"health", roles:[
    ["khoula_hospital","Head of Department of Neurology and Stroke Unit","executive","v"]]},
  {id:"hiba_bint_ibrahim", n:"Hiba bint Ibrahim Al-Ajmi", t:2, p:58, s:"health", roles:[
    ["khoula_hospital","Consultant Physician","executive","v"]]},
  {id:"salim_bin_hamed", n:"Salim bin Hamed Al Busaidy", t:2, p:58, s:"gov", roles:[
    ["muscat_municipality","Director General of Muscat Municipality in Al Seeb","executive","ns"]]},
  {id:"baha_bin_mohammed", n:"Baha bin Mohammed Ridha Al Lawati", t:2, p:52, s:"industry", roles:[
    ["al_hassan_eng","Board Member","board","ns"]]},
  {id:"alsalt_bin_mohammed", n:"Alsalt bin Mohammed Al Kharousi", t:2, p:52, s:"industry", roles:[
    ["al_hassan_eng","Board Member","board","ns"]]},
  {id:"ali_saif_nasib", n:"Ali Saif Nasib Al Mani", t:2, p:52, s:"industry", roles:[
    ["al_hassan_eng","Board Member","board","ns"]]},
  {id:"mohamed_abdullah_al_b", n:"Mohamed Abdullah Al Dhahab", t:2, p:52, s:"industry", roles:[
    ["al_hassan_eng","Board Member","board","ns"]]},
  {id:"murtaza_bin_mohsen", n:"Murtaza bin Mohsen bin Ali", t:2, p:58, s:"industry", roles:[
    ["al_hassan_eng","Company Secretary","executive","ns"]]},
  {id:"mohsin_hani_al", n:"Mohsin Hani Al Bahrani", t:2, p:60, s:"conglomerate", roles:[
    ["mohsin_haider_darwish","CEO of Automotive, Tyres and Batteries and Engineering Products and Commercial Vehicles","executive","v"]]},
  {id:"sayyid_bilarab_bin", n:"Sayyid Bilarab bin Haitham Al Said", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Minister of State and Governor of Muscat (Chairman of the Muscat Municipal Council)","executive","v"],
    ["com_om","Minister of State and Governor of Muscat","board","ns"]]},
  {id:"sayyid_saud_bin", n:"Sayyid Saud bin Hilal Al Busaidi", t:2, p:52, s:"gov", roles:[
    ["mocsy","Minister of Culture Sports and Youth","board","v"]]},
  {id:"basil_bin_ahmed", n:"Basil bin Ahmed Al Rawas", t:2, p:58, s:"gov", roles:[
    ["mocsy","Undersecretary of the Ministry of Culture Sports and Youth","executive","v"]]},
  {id:"said_bin_sultan", n:"Said bin Sultan Al Busaidi", t:2, p:58, s:"gov", roles:[
    ["mocsy","Undersecretary of the Ministry of Culture Sports and Youth","executive","v"]]},
  {id:"nasr_bin_khamis", n:"Nasr bin Khamis bin Mohammed Al Sawaee", t:2, p:52, s:"gov", roles:[
    ["public_prosecution","Attorney General","board","v"]]},
  {id:"sayyid_mohammed_bin", n:"Sayyid Mohammed bin Sultan bin Hamoud Al Busaidi", t:2, p:62, s:"gov", roles:[
    ["supreme_jud_council","Vice Chairman of the Supreme Judicial Council","board","v"]]},
  {id:"issa_bin_hamad", n:"Issa bin Hamad bin Mohammed Al Azri", t:2, p:58, s:"gov", roles:[
    ["supreme_jud_council","Secretary General of the Supreme Judicial Council","executive","v"]]},
  {id:"hamad_al_dhuwayani", n:"Hamad Al-Dhuwayani", t:2, p:62, s:"gov", roles:[
    ["nraa","Chairman of the Authority","board","v"]]},
  {id:"aladdin_bin_abdullah", n:"Aladdin bin Abdullah Baitfadhil", t:2, p:62, s:"tech", roles:[
    ["otech","Chairman","board","v"]]},
  {id:"maqbool_bin_salem", n:"Maqbool bin Salem Al Wahaibi", t:2, p:60, s:"tech", roles:[
    ["otech","Acting Chief Executive Officer","executive","v"]]},
  {id:"stefan_dijkers", n:"Stefan Dijkers", t:2, p:62, s:"utilities", roles:[
    ["lst_bwpc","Chairman of the Board of Directors","board","ns"]]},
  {id:"salim_bin_zahir", n:"Salim bin Zahir Al Sibani", t:2, p:60, s:"utilities", roles:[
    ["lst_bwpc","Chief Executive Officer","executive","ns"]]},
  {id:"mansour_bin_saif", n:"Mansour bin Saif Al Mandhari", t:2, p:62, s:"health", roles:[
    ["sqcccrc","Chairman of the Operating Committee","executive","ns"]]},
  {id:"khalid_al_baimani", n:"Khalid Al-Baimani", t:2, p:46, s:"health", roles:[
    ["sqcccrc","Head of Medical Oncology Department","executive","ns"]]},
  {id:"hamad_bin_mohammed", n:"Hamad bin Mohammed Al Dhawyani", t:2, p:62, s:"gov", roles:[
    ["nraa","Chairman","board","v"]]},
  {id:"juma_al_busaidi", n:"Juma Al Busaidi", t:2, p:58, s:"gov", roles:[
    ["nraa","Director General of the Directorate General for Research and Documents Exchange","executive","ns"]]},
  {id:"sergio_giorgi", n:"Sergio Giorgi", t:2, p:62, s:"energy", roles:[
    ["marsa_lng","CEO & Chairman","executive","ns"]]},
  {id:"sameer_s_sharma", n:"Sameer S Sharma", t:2, p:58, s:"materials", roles:[
    ["jindal_shadeed","Chief Marketing Officer","executive","ns"]]},
  {id:"hatim_al_taie", n:"Hatim Al Taie", t:2, p:62, s:"comm", roles:[
    ["al_roya","Chairman & Chief Executive Officer","board","ns"]]},
  {id:"ahmed_al_hashemi", n:"Ahmed Al Hashemi", t:2, p:60, s:"industry", roles:[
    ["hafeet_rail","Chief Executive Officer","executive","v"]]},
  {id:"mohammed_bin_zahran", n:"Mohammed bin Zahran Al Mahruqi", t:2, p:60, s:"industry", roles:[
    ["hafeet_rail","Deputy Chief Executive Officer","executive","v"]]},
  {id:"ahmed_bin_mohammed_b_b", n:"Ahmed bin Mohammed Al Abri", t:2, p:62, s:"industry", roles:[
    ["khazaen_dry_port","Chairman","board","ns"]]},
  {id:"saad_bait_naseeb", n:"Saad Bait Naseeb", t:2, p:60, s:"industry", roles:[
    ["khazaen_dry_port","Chief Executive Officer","executive","ns"]]},
  {id:"p_mohamed_ali", n:"P. Mohamed Ali", t:2, p:58, s:"education", roles:[
    ["natl_univ_sci","Chancellor","executive","v"]]},
  {id:"ali_al_badi", n:"Ali Al Badi", t:2, p:58, s:"education", roles:[
    ["gulf_college","Dean","executive","v"]]},
  {id:"abdullah_saif_ahmed", n:"Abdullah Saif Ahmed Al Sabahi", t:2, p:62, s:"education", roles:[
    ["middle_east_college","Chairperson of the Board of Trustees","board","v"]]},
  {id:"saleh_al_shaaibi", n:"Saleh Al Shaaibi", t:2, p:58, s:"education", roles:[
    ["middle_east_college","Dean","executive","v"]]},
  {id:"mohammed_al_kharusi", n:"Mohammed Al Kharusi", t:2, p:58, s:"education", roles:[
    ["bayan_college","Dean","executive","v"]]},
  {id:"siham_bint_salim", n:"Siham bint Salim bin Sultan Al Sinani", t:2, p:60, s:"health", roles:[
    ["univ_medical_city","Chief Executive Officer","executive","ns"]]},
  {id:"al_yaqdhan_al", n:"Al Yaqdhan Al Ghafri", t:2, p:58, s:"health", roles:[
    ["al_nahdha_hospital","Director","executive","ns"]]},
  {id:"munther_bin_hilal", n:"Munther bin Hilal Al Busaidy", t:2, p:62, s:"gov", roles:[
    ["vision_2040_unit","Deputy Chairman","board","ns"]]},
  {id:"khalid_bin_said", n:"Khalid bin Said Al Amri", t:2, p:62, s:"gov", roles:[
    ["omani_econ_assoc","Chairman","board","ns"]]},
  {id:"michael_cunningham", n:"Michael Cunningham", t:2, p:62, s:"utilities", roles:[
    ["lst_batp","Chairperson of the Board (temporary)","board","v"]]},
  {id:"aftab_patel", n:"Aftab Patel", t:2, p:60, s:"finance", roles:[
    ["lst_aofs","Chief Executive Officer","executive","ns"]]},
  {id:"p_rajkumar", n:"P. Rajkumar", t:2, p:58, s:"education", roles:[
    ["imco","Dean","executive","v"]]},
  {id:"bader_al_habsi", n:"Bader Al Habsi", t:2, p:58, s:"health", roles:[
    ["al_masarra_hospital","Executive Director","executive","v"]]},
  {id:"mahmoud_bin_ahmed", n:"Mahmoud bin Ahmed Al-Saadi", t:2, p:58, s:"gov", roles:[
    ["public_prosecution","Assistant Attorney General","executive","v"]]},
  {id:"khalifa_bin_said", n:"Khalifa bin Said Al Busaidi", t:2, p:62, s:"gov", roles:[
    ["supreme_jud_council","Chairman of the Supreme Court","board","v"]]},
  {id:"saif_bin_abdullah", n:"Saif bin Abdullah Al Hosni", t:2, p:58, s:"gov", roles:[
    ["supreme_jud_council","Assistant Secretary General for Courts, Public Prosecution, and Notary Public Affairs","executive","v"]]},
  {id:"salim_bin_zuwaid", n:"Salim bin Zuwaid Al Hashimi", t:2, p:58, s:"gov", roles:[
    ["supreme_jud_council","Assistant Secretary General for Planning and Digital Transformation","executive","v"]]},
  {id:"abdullah_bin_khalfan", n:"Abdullah bin Khalfan Al Rawahi", t:2, p:58, s:"gov", roles:[
    ["supreme_jud_council","Assistant Secretary General for Implementation Affairs","executive","v"]]},
  {id:"bader_bin_ahmed", n:"Bader bin Ahmed Al Yahyaee", t:2, p:58, s:"gov", roles:[
    ["supreme_jud_council","Assistant Secretary General for Administrative and Financial Affairs","executive","v"]]},
  {id:"badar_mohamed_al", n:"Badar Mohamed Al Nadabi", t:2, p:62, s:"industry", roles:[
    ["asyad_express","Chairman, Oman Post & Asyad Express Board of Directors","board","v"]]},
  {id:"ahmed_khamis_al", n:"Ahmed Khamis Al Shukaili", t:2, p:62, s:"industry", roles:[
    ["asyad_express","Deputy Chairman, Oman Post & Asyad Express Board of Directors","board","v"]]},
  {id:"ibrahim_bin_sultan", n:"Ibrahim bin Sultan Al Hosni", t:2, p:58, s:"industry", roles:[
    ["asyad_express","Acting CEO, Oman Post & Asyad Express","executive","ns"]]},
  {id:"maitha_al_mahrouqi", n:"Maitha Al Mahrouqi", t:2, p:62, s:"consumer_disc", roles:[
    ["oman_sail","Chairwoman","board","v"]]},
  {id:"nasser_bin_rashid_b", n:"Nasser bin Rashid Al Mawali", t:2, p:52, s:"gov", roles:[
    ["al_mazunah_fz","Board Member, OPAZ","board","v"]]},
  {id:"hamid_bin_ali", n:"Hamid bin Ali Bait Said", t:2, p:58, s:"industry", roles:[
    ["raysut_ind_city","Acting Director General, Raysut Industrial City","executive","ns"]]},
  {id:"abdul_qadir_bin", n:"Abdul Qadir bin Salim Al Balushi", t:2, p:58, s:"industry", roles:[
    ["raysut_ind_city","Director General, Raysut Industrial City","executive","ns"]]},
  {id:"khulood_bint_mohamed", n:"Khulood bint Mohamed Rashid Al Araimi", t:2, p:52, s:"education", roles:[
    ["natl_univ_sci","Director of the University Executive Board","board","v"]]},
  {id:"ali_saud_al", n:"Ali Saud Al Bimani", t:2, p:58, s:"education", roles:[
    ["natl_univ_sci","Vice-Chancellor","executive","v"]]},
  {id:"sheikh_salim_bin", n:"Sheikh Salim bin Saeed Hamed Al Fannah Al Araimi", t:2, p:58, s:"education", roles:[
    ["natl_univ_sci","Chancellor","executive","v"]]},
  {id:"a_nizamuddin_ahmed", n:"A Nizamuddin Ahmed", t:2, p:58, s:"education", roles:[
    ["natl_univ_sci","Assistant Vice-Chancellor (CE & P)","executive","v"]]},
  {id:"saleh_mohammed_al", n:"Saleh Mohammed Al-Shanfari", t:2, p:62, s:"consumer_stap", roles:[
    ["al_namaa_poultry","Chairman","board","ns"]]},
  {id:"yaqoob_al_ruqaishi", n:"Yaqoob Al Ruqaishi", t:2, p:46, s:"consumer_stap", roles:[
    ["al_namaa_poultry","General Manager","executive","ns"]]},
  {id:"sultan_al_owaisi", n:"Sultan Al-Owaisi", t:2, p:60, s:"energy", roles:[
    ["al_haditha_energy","CEO","executive","ns"]]},
  {id:"maroun_kyrillos", n:"Maroun Kyrillos", t:2, p:62, s:"finance", roles:[
    ["lst_afic","Chairman","board","ns"]]},
  {id:"roland_zaatar", n:"Roland Zaatar", t:2, p:60, s:"finance", roles:[
    ["lst_afic","CEO","executive","ns"]]},
  {id:"yousuf_ahmed_alawi", n:"Yousuf Ahmed Alawi", t:2, p:62, s:"materials", roles:[
    ["lst_gici","Chairman","board","v"]]},
  {id:"salah_murtadha_ahmed", n:"Salah Murtadha Ahmed", t:2, p:62, s:"materials", roles:[
    ["lst_gici","Vice Chairman","board","v"]]},
  {id:"waheed_murtadha_al", n:"Waheed Murtadha Al Hamid", t:2, p:52, s:"materials", roles:[
    ["lst_gici","Director","board","v"]]},
  {id:"mohammed_ahmed_alawi", n:"Mohammed Ahmed Alawi", t:2, p:52, s:"materials", roles:[
    ["lst_gici","Director","board","v"]]},
  {id:"ahmed_said_salim_b", n:"Ahmed Said Salim Al Marhun", t:2, p:52, s:"materials", roles:[
    ["lst_gici","Director","board","v"]]},
  {id:"faisal_bin_ali", n:"Faisal bin Ali bin Ibrahim Al Balushi", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Muscat)","board","v"]]},
  {id:"daoud_bin_sulaiman", n:"Daoud bin Sulaiman Al Jabri", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Muscat)","board","v"]]},
  {id:"murtadha_bin_mohammed", n:"Murtadha bin Mohammed Al Eisani", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Mutrah)","board","v"]]},
  {id:"hamad_bin_khalfan", n:"Hamad bin Khalfan Al Wuhaibi", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Mutrah)","board","v"]]},
  {id:"mazin_bin_sulaiman", n:"Mazin bin Sulaiman Al Hadi", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Al Amerat)","board","v"]]},
  {id:"haitham_bin_hamad", n:"Haitham bin Hamad Al Rahbi", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Al Amerat)","board","v"]]},
  {id:"hamad_bin_marhoon", n:"Hamad bin Marhoon Al Siyabi", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Bawshar)","board","v"]]},
  {id:"amer_bin_salim", n:"Amer bin Salim Al Hosni", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Bawshar)","board","v"]]},
  {id:"fida_ahmed_bin", n:"Fida Ahmed bin Abdulaziz Al Balushi", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Seeb)","board","v"]]},
  {id:"abdulrahman_bin_nasser", n:"Abdulrahman bin Nasser Al Hinai", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Seeb)","board","v"]]},
  {id:"yasser_bin_saud", n:"Yasser bin Saud Al Zadjali", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Qurayyat)","board","v"]]},
  {id:"ahmed_bin_abdullah", n:"Ahmed bin Abdullah Al Balushi", t:2, p:52, s:"gov", roles:[
    ["muscat_muni_council","Elected Member - Muscat Municipal Council (Wilayat Qurayyat)","board","v"]]},
  {id:"mohammed_al_abdullatif", n:"Mohammed Al Abdullatif", t:2, p:62, s:"comm", roles:[
    ["infoline","Chairman","board","v"]]},
  {id:"bushra_al_balushi", n:"Bushra Al Balushi", t:2, p:52, s:"comm", roles:[
    ["infoline","Board Member","board","v"]]},
  {id:"bakhit_salim_bakhit", n:"Bakhit Salim Bakhit Kashoob", t:2, p:52, s:"comm", roles:[
    ["infoline","Board Member","board","v"]]},
  {id:"saif_al_abri", n:"Saif Al Abri", t:2, p:52, s:"comm", roles:[
    ["infoline","Board Member","board","v"]]},
  {id:"ibrahim_al_harthi", n:"Ibrahim Al Harthi", t:2, p:52, s:"comm", roles:[
    ["infoline","Board Member","board","v"]]},
  {id:"hamed_al_ghabshi", n:"Hamed Al-Ghabshi", t:2, p:60, s:"comm", roles:[
    ["infoline","Chief Executive Officer","executive","v"]]},
  {id:"muadh_al_omairi", n:"Muadh Al Omairi", t:2, p:46, s:"comm", roles:[
    ["infoline","VP Commercial","executive","v"]]},
  {id:"qiraat_bhaamla", n:"Qiraat Bhaamla", t:2, p:58, s:"comm", roles:[
    ["infoline","Finance Director","executive","v"]]},
  {id:"mohammed_el_badri", n:"Mohammed El Badri", t:2, p:58, s:"comm", roles:[
    ["infoline","Strategy & Transformation Director","executive","v"]]},
  {id:"gamal_abdelkader", n:"Gamal Abdelkader", t:2, p:58, s:"comm", roles:[
    ["infoline","Director Operations","executive","v"]]},
  {id:"qaboos_bin_abdulla", n:"Qaboos bin Abdulla Al Khonji", t:2, p:62, s:"finance", roles:[
    ["lst_aaic","Director","board","ns"],
    ["fincorp","Deputy Chairman of the Board","board","v"]]},
  {id:"saud_ahmed_al", n:"Saud Ahmed Al Siyabi", t:2, p:52, s:"finance", roles:[
    ["fincorp","Board Member (Independent Non-Executive Director)","board","v"]]},
  {id:"faisal_ali_jaffar", n:"Faisal Ali Jaffar", t:2, p:52, s:"finance", roles:[
    ["lst_voes","Director","board","v"],
    ["fincorp","Board Member","board","v"]]},
  {id:"anees_redha_qamar", n:"Anees Redha Qamar Sultan", t:2, p:52, s:"finance", roles:[
    ["fincorp","Board Member (Independent Non-Executive Director)","board","v"]]},
  {id:"shailendra_singh", n:"Shailendra Singh", t:2, p:46, s:"finance", roles:[
    ["fincorp","General Manager","executive","ns"]]},
  {id:"nasser_ali_musallam", n:"Nasser Ali Musallam Bait Said", t:2, p:60, s:"consumer_stap", roles:[
    ["al_murooj_dairy","Chief Executive Officer","executive","ns"]]},
  {id:"mai_said_al", n:"Mai Said Al Abri", t:2, p:58, s:"comm", roles:[
    ["oman_observer","Managing Editor","executive","ns"]]},
  {id:"khalid_jolo", n:"Khalid Jolo", t:2, p:62, s:"utilities", roles:[
    ["lst_phpc","Chairman","board","v"]]},
  {id:"adrian_r_thlisberger", n:"Adrian Röthlisberger", t:2, p:62, s:"utilities", roles:[
    ["lst_phpc","Deputy Chairman","board","v"]]},
  {id:"fatih_abdel_kariem", n:"Fatih Abdel Kariem", t:2, p:52, s:"utilities", roles:[
    ["lst_phpc","Director","board","v"]]},
  {id:"sultan_al_tai", n:"Sultan Al Tai", t:2, p:52, s:"utilities", roles:[
    ["lst_phpc","Director","board","v"]]},
  {id:"hitoshi_nakahara", n:"Hitoshi Nakahara", t:2, p:52, s:"utilities", roles:[
    ["lst_phpc","Director","board","v"]]},
  {id:"naohiro_aoki", n:"Naohiro Aoki", t:2, p:52, s:"utilities", roles:[
    ["lst_phpc","Director","board","v"]]},
  {id:"ahmed_mahmoud_abdelati", n:"Ahmed Mahmoud Abdelati Ibrahim", t:2, p:52, s:"utilities", roles:[
    ["lst_phpc","Director","board","v"]]},
  {id:"mohamed_al_shuaili", n:"Mohamed Al Shuaili", t:2, p:60, s:"utilities", roles:[
    ["lst_phpc","Chief Executive Officer","executive","v"]]},
  {id:"ahmed_mohamed_abdullah", n:"Ahmed Mohamed Abdullah Al-Abri", t:2, p:58, s:"utilities", roles:[
    ["lst_phpc","Chief Financial Officer","executive","v"]]},
  {id:"yaarub_al_naabi", n:"Yaarub Al Naabi", t:2, p:58, s:"utilities", roles:[
    ["lst_phpc","Commercial Manager","executive","v"]]},
  {id:"sayyid_aymen_al", n:"Sayyid Aymen Al Busaidi", t:2, p:62, s:"industry", roles:[
    ["lst_voes","Chairman","board","v"]]},
  {id:"yousuf_salman_al", n:"Yousuf Salman Al Saleh", t:2, p:62, s:"industry", roles:[
    ["lst_occi","Board Member","board","v"],
    ["lst_voes","Vice Chairman","board","v"]]},
  {id:"marhoon_mubarak_darwish", n:"Marhoon Mubarak Darwish Al Oweisi", t:2, p:62, s:"industry", roles:[
    ["lst_voes","Audit Committee Chairman","board","v"]]},
  {id:"meyyan_bint_shihab", n:"Meyyan Bint Shihab Bin Tariq Al Said", t:2, p:52, s:"industry", roles:[
    ["lst_voes","Director","board","v"]]},
  {id:"khalid_abdullah_al", n:"Khalid Abdullah Al Esri", t:2, p:52, s:"industry", roles:[
    ["lst_voes","Director","board","v"]]},
  {id:"shahid_al_balushi", n:"Shahid Al Balushi", t:2, p:52, s:"industry", roles:[
    ["lst_voes","Director","board","v"]]},
  {id:"mohammed_ajmal_basha", n:"Mohammed Ajmal Basha", t:2, p:60, s:"industry", roles:[
    ["lst_voes","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_bin_mohammed_b_b", n:"Abdullah Bin Mohammed Salim Al Rawahi", t:2, p:60, s:"utilities", roles:[
    ["lst_suwp","Chief Executive Officer","executive","v"]]},
  {id:"preetam_saraf", n:"Preetam Saraf", t:2, p:58, s:"utilities", roles:[
    ["lst_suwp","Chief Financial Officer","executive","v"]]},
  {id:"yousuf_al_waili", n:"Yousuf Al Waili", t:2, p:58, s:"utilities", roles:[
    ["lst_suwp","Chief Technical Officer","executive","v"]]},
  {id:"nader_naguib_tayab", n:"Nader Naguib Tayab", t:2, p:60, s:"industry", roles:[
    ["lst_ajss","Chief Executive Officer","executive","ns"]]},
  {id:"sofyan_adnan_al", n:"Sofyan Adnan Al Khatib", t:2, p:52, s:"industry", roles:[
    ["lst_ajss","Director","board","ns"]]},
  {id:"shawqi_sajwani", n:"Shawqi Sajwani", t:2, p:52, s:"industry", roles:[
    ["lst_ajss","Director","board","ns"]]},
  {id:"essa_mohamed_ali", n:"Essa Mohamed Ali Ibrahim", t:2, p:52, s:"industry", roles:[
    ["lst_ajss","Director","board","ns"]]},
  {id:"mohammed_ali_al_b", n:"Mohammed Ali Al-Fannah Al-Araimi", t:2, p:52, s:"industry", roles:[
    ["lst_ajss","Director","board","ns"]]},
  {id:"hassan_al_naseeb", n:"Hassan Al-Naseeb", t:2, p:62, s:"finance", roles:[
    ["lst_gfic","Chairman","board","ns"]]},
  {id:"abdullah_humaid_saeed", n:"Abdullah Humaid Saeed Al Mamari", t:2, p:52, s:"finance", roles:[
    ["lst_gfic","Independent Non-Executive Director","board","ns"]]},
  {id:"hussam_hisham_omar", n:"Hussam Hisham Omar Al-Bostami", t:2, p:60, s:"finance", roles:[
    ["lst_gfic","Chief Executive Officer","executive","ns"]]},
  {id:"abdullah_salim_rashid", n:"Abdullah Salim Rashid Al Khayari", t:2, p:62, s:"finance", roles:[
    ["lst_ufci","Chairman","board","ns"]]},
  {id:"talal_hassan_ahsan", n:"Talal Hassan Ahsan Al Naseeb", t:2, p:62, s:"finance", roles:[
    ["lst_ufci","Deputy Chairman","board","ns"]]},
  {id:"salman_al_lawati", n:"Salman Al Lawati", t:2, p:52, s:"finance", roles:[
    ["lst_ufci","Independent Non-Executive Director","board","ns"]]},
  {id:"wasseem_abed_qaraeen", n:"Wasseem Abed Qaraeen", t:2, p:52, s:"finance", roles:[
    ["lst_ufci","Director","board","ns"]]},
  {id:"cheng_guan_tan", n:"Cheng Guan Tan", t:2, p:62, s:"utilities", roles:[
    ["lst_sspw","Chairman","board","ns"]]},
  {id:"yap_siew_leng", n:"Yap Siew Leng", t:2, p:52, s:"utilities", roles:[
    ["lst_sspw","Non-Executive Director","board","ns"]]},
  {id:"vipul_tuli", n:"Vipul Tuli", t:2, p:52, s:"utilities", roles:[
    ["lst_sspw","Director","board","ns"]]},
  {id:"koh_chiap_khiong", n:"Koh Chiap Khiong", t:2, p:52, s:"utilities", roles:[
    ["lst_sspw","Nominee Director","board","ns"]]},
  {id:"humaid_salim_al", n:"Humaid Salim Al Amri", t:2, p:60, s:"utilities", roles:[
    ["lst_sspw","Chief Executive Officer","executive","ns"]]},
  {id:"murshid_al_yarubi", n:"Murshid Al Yarubi", t:2, p:60, s:"utilities", roles:[
    ["lst_mspw","Chief Executive Officer","executive","ns"]]},
  {id:"khamis_bin_mubarak", n:"Khamis bin Mubarak Al-Kiyumi", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_gmpi","Independent Chairman","board","ns"]]},
  {id:"ali_bin_mohammed_b_b", n:"Ali bin Mohammed bin Ali Zaabanoot", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_gmpi","Independent Non-Executive Vice Chairman","board","ns"]]},
  {id:"awadh_salim_mustahail", n:"Awadh Salim Mustahail Al-Mashani", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_gmpi","Independent Non-Executive Director","board","ns"]]},
  {id:"abdullah_nasser_al", n:"Abdullah Nasser Al-Hadhrami", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_gmpi","Chief Executive Officer","executive","ns"]]},
  {id:"mohamed_darwish_mohamed", n:"Mohamed Darwish Mohamed Al-Khouri", t:2, p:62, s:"finance", roles:[
    ["lst_oeio","Non-Executive Chairman","board","ns"]]},
  {id:"raffy_manoug_kozadjian", n:"Raffy Manoug Kozadjian", t:2, p:60, s:"finance", roles:[
    ["lst_oeio","Acting Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_bin_mohammed_b_b_b", n:"Ahmed bin Mohammed Rashid Al-Sinani", t:2, p:52, s:"industry", roles:[
    ["lst_ones","Independent Non-Executive Director","board","ns"]]},
  {id:"salim_bin_nassir", n:"Salim bin Nassir Al-Busaidi", t:2, p:62, s:"finance", roles:[
    ["lst_ouic","Non-Independent Non-Executive Chairman","board","ns"]]},
  {id:"saud_ahmed_abdel", n:"Saud Ahmed Abdel Karim Al-Nahari", t:2, p:62, s:"finance", roles:[
    ["lst_ouic","Vice Chairman","board","ns"]]},
  {id:"hamed_bin_amur", n:"Hamed Bin Amur Rashid Al Hatmi", t:2, p:52, s:"finance", roles:[
    ["lst_ouic","Independent Non-Executive Director","board","ns"]]},
  {id:"nasser_bin_khamis_b", n:"Nasser bin Khamis Al-Hashar", t:2, p:52, s:"finance", roles:[
    ["lst_ouic","Independent Non-Executive Director","board","ns"]]},
  {id:"r_muthu_kumar", n:"R. Muthu Kumar", t:2, p:60, s:"finance", roles:[
    ["lst_ouic","Chief Executive Officer","executive","ns"]]},
  {id:"khalid_abdullah_al_b", n:"Khalid Abdullah Al-Eisri", t:2, p:60, s:"finance", roles:[
    ["lst_aaic","Chief Executive Officer","executive","ns"]]},
  {id:"shabir_moosa_abdullah", n:"Shabir Moosa Abdullah Al-Yousef", t:2, p:62, s:"finance", roles:[
    ["lst_amci","Deputy Chairman","board","v"],
    ["lst_aaic","Deputy Chairman","board","ns"]]},
  {id:"fahar_bin_fatik", n:"Fahar bin Fatik Al-Said", t:2, p:52, s:"finance", roles:[
    ["lst_aaic","Director","board","ns"]]},
  {id:"abdullah_al_khayari", n:"Abdullah Al Khayari", t:2, p:52, s:"finance", roles:[
    ["lst_aaic","Independent Director","board","ns"]]},
  {id:"hussain_ali_habib", n:"Hussain Ali Habib Sajwani", t:2, p:62, s:"materials", roles:[
    ["lst_aact","Chairman","board","v"]]},
  {id:"sofyan_khatib", n:"Sofyan Khatib", t:2, p:62, s:"materials", roles:[
    ["lst_aact","Deputy Chairman","board","v"]]},
  {id:"a_suresh", n:"A. Suresh", t:2, p:58, s:"materials", roles:[
    ["lst_aact","Company Secretary","executive","v"]]},
  {id:"ozgur_serin", n:"Ozgur Serin", t:2, p:62, s:"utilities", roles:[
    ["lst_dgen","Chairman","board","v"]]},
  {id:"ahmad_sulaiman", n:"Ahmad Sulaiman", t:2, p:62, s:"utilities", roles:[
    ["lst_dgen","Deputy Chairman","board","v"]]},
  {id:"salim_al_amri", n:"Salim Al Amri", t:2, p:58, s:"utilities", roles:[
    ["lst_dgen","Board Secretary","executive","v"]]},
  {id:"abdul_majid_syed", n:"Abdul Majid Syed", t:2, p:52, s:"utilities", roles:[
    ["lst_dgen","Director","board","v"]]},
  {id:"misato_morishima", n:"Misato Morishima", t:2, p:52, s:"utilities", roles:[
    ["lst_dgen","Director","board","v"]]},
  {id:"ahmed_hamed_saif", n:"Ahmed Hamed Saif Al Busaidi", t:2, p:52, s:"utilities", roles:[
    ["lst_dgen","Director","board","v"]]},
  {id:"anshul_rai", n:"Anshul Rai", t:2, p:52, s:"utilities", roles:[
    ["lst_dgen","Director","board","v"]]},
  {id:"tahir_salim_abdullah", n:"Tahir Salim Abdullah Al Amri", t:2, p:62, s:"finance", roles:[
    ["lst_dics","Chairman","board","v"]]},
  {id:"christos_patsalides", n:"Christos Patsalides", t:2, p:52, s:"finance", roles:[
    ["lst_dics","Director","board","v"]]},
  {id:"ahmed_mohammed_al", n:"Ahmed Mohammed Al Abri", t:2, p:52, s:"finance", roles:[
    ["lst_dics","Director","board","v"]]},
  {id:"hamed_salim_rashid", n:"Hamed Salim Rashid Al Rawahi", t:2, p:52, s:"finance", roles:[
    ["lst_dics","Director","board","v"]]},
  {id:"nutchydu_mohammed_ishtiyaq", n:"Nutchydu Mohammed Ishtiyaq", t:2, p:52, s:"finance", roles:[
    ["lst_dics","Director","board","v"]]},
  {id:"ahmed_saleh_al", n:"Ahmed Saleh Al Jahdhami", t:2, p:52, s:"finance", roles:[
    ["lst_dics","Director","board","v"]]},
  {id:"sunil_kohli", n:"Sunil Kohli", t:2, p:60, s:"finance", roles:[
    ["lst_dics","Chief Executive Officer","executive","v"]]},
  {id:"omar_ahmed_al", n:"Omar Ahmed Al Sheikh", t:2, p:60, s:"finance", roles:[
    ["lst_dics","Deputy CEO","executive","v"]]},
  {id:"venkatachalam_sekar", n:"Venkatachalam Sekar", t:2, p:58, s:"finance", roles:[
    ["lst_dics","Chief Financial Officer","executive","v"]]},
  {id:"aditya_ravikrishnan", n:"Aditya Ravikrishnan", t:2, p:58, s:"finance", roles:[
    ["lst_dics","Company Secretary","executive","v"]]},
  {id:"amar_awad_al", n:"Amar Awad Al Rawas", t:2, p:62, s:"finance", roles:[
    ["lst_amii","Deputy Chairman","board","v"]]},
  {id:"mansoor_nasser_al", n:"Mansoor Nasser Al Hatmi", t:2, p:58, s:"finance", roles:[
    ["lst_amii","Board Secretary","executive","v"]]},
  {id:"mohamed_ali_al", n:"Mohamed Ali Al Naqi", t:2, p:52, s:"finance", roles:[
    ["lst_amii","Director","board","v"]]},
  {id:"abdullah_ali_al", n:"Abdullah Ali Al Abdullah", t:2, p:52, s:"finance", roles:[
    ["lst_amii","Director","board","v"]]},
  {id:"bader_bin_sulaiman", n:"Bader bin Sulaiman bin Yaqoub Al-Nomani", t:2, p:52, s:"finance", roles:[
    ["lst_amii","Director","board","v"]]},
  {id:"salim_bin_saleem", n:"Salim bin Saleem bin Salim Al-Busaidi", t:2, p:52, s:"finance", roles:[
    ["lst_amii","Director","board","v"]]},
  {id:"said_bin_yahya", n:"Said bin Yahya bin Abdullah Al-Saqri", t:2, p:52, s:"finance", roles:[
    ["lst_amii","Director","board","v"]]},
  {id:"alexander_peterson", n:"Alexander Peterson", t:2, p:62, s:"utilities", roles:[
    ["lst_brde","Deputy Chairman","board","v"]]},
  {id:"zain_ahmed_siddiqui", n:"Zain Ahmed Siddiqui", t:2, p:58, s:"utilities", roles:[
    ["lst_brde","Board Secretary","executive","v"]]},
  {id:"asim_al_rashdi", n:"Asim Al Rashdi", t:2, p:60, s:"utilities", roles:[
    ["lst_brde","Chief Executive Officer","executive","v"]]},
  {id:"khalid_abdullah_mohammed", n:"Khalid Abdullah Mohammed Al-Jabri", t:2, p:62, s:"materials", roles:[
    ["lst_cmii","Chairman","board","v"]]},
  {id:"hussam_hisham_omar_b", n:"Hussam Hisham Omar Al Bustami", t:2, p:62, s:"materials", roles:[
    ["lst_cmii","Deputy Chairman","board","v"]]},
  {id:"amro_hussein_al", n:"Amro Hussein Al Sholi", t:2, p:58, s:"materials", roles:[
    ["lst_cmii","Board Secretary","executive","v"]]},
  {id:"ahmed_abdullah_mohammed", n:"Ahmed Abdullah Mohammed Al-Jabri", t:2, p:52, s:"materials", roles:[
    ["lst_cmii","Director","board","v"]]},
  {id:"jalal_hamad_abdulhameed", n:"Jalal Hamad Abdulhameed Al Qaisi", t:2, p:52, s:"materials", roles:[
    ["lst_cmii","Director","board","v"]]},
  {id:"bassam_attia_masarwa", n:"Bassam Attia Masarwa", t:2, p:52, s:"materials", roles:[
    ["lst_cmii","Director","board","v"]]},
  {id:"munther_bin_hilal_b", n:"Munther bin Hilal Al Busaidi", t:2, p:46, s:"gov", roles:[
    ["vision_2040_unit","Deputy Head of the Oman Vision 2040 Implementation Support Unit","executive","v"]]},
  {id:"mustafa_bin_mohammed", n:"Mustafa bin Mohammed Al Hinai", t:2, p:60, s:"industry", roles:[
    ["mawarid_green","Chief Executive Officer","executive","v"]]},
  {id:"ali_al_shihhi", n:"Ali al Shihhi", t:2, p:62, s:"health", roles:[
    ["nitaj","Acting Chief Financial Officer","executive","v"],
    ["natl_vet_vaccines","Chairman","board","ns"]]},
  {id:"nasser_bin_hamoud", n:"Nasser bin Hamoud Al Mabsali", t:2, p:58, s:"industry", roles:[
    ["sur_industrial_city","Director General","executive","ns"]]},
  {id:"nasr_bin_khamis_b", n:"Nasr bin Khamis bin Mohammed Al Sawai", t:2, p:58, s:"gov", roles:[
    ["public_prosecution","Attorney General","executive","v"]]},
  {id:"ali_bin_khalfan", n:"Ali bin Khalfan Al Jabri", t:2, p:58, s:"comm", roles:[
    ["moinfo_oman","Undersecretary of the Ministry of Information","executive","ns"]]},
  {id:"sayyid_firas_bin", n:"Sayyid Firas bin Fatik Al Said", t:2, p:62, s:"education", roles:[
    ["gulf_college","Board of Trustees Chairman","board","v"]]},
  {id:"amer_al_habsi", n:"Amer al Habsi", t:2, p:58, s:"education", roles:[
    ["imco","Assistant Dean for Academic Affairs","executive","v"]]},
  {id:"abdelghani_benayoune", n:"Abdelghani Benayoune", t:2, p:58, s:"education", roles:[
    ["imco","Assistant Dean for Graduate Studies and Research","executive","ns"]]},
  {id:"harib_bin_hamad", n:"Harib bin Hamad al Kitani", t:2, p:62, s:"education", roles:[
    ["imco","Board of Trustees Chairman","board","ns"]]},
  {id:"ali_salim_al", n:"Ali Salim Al Mashani", t:2, p:58, s:"industry", roles:[
    ["al_wadi_al","Director General","executive","ns"]]},
  {id:"ahmed_bin_jaafar", n:"Ahmed bin Jaafar Al Musalami", t:2, p:52, s:"finance", roles:[
    ["ifc_oman","Board Director; Governor of the Central Bank of Oman","board","v"]]},
  {id:"mahmoud_bin_abdullah", n:"Mahmoud bin Abdullah Al Awaini", t:2, p:52, s:"finance", roles:[
    ["ifc_oman","Board Director","board","v"]]},
  {id:"sheikh_ghuson_bin", n:"Sheikh Ghuson bin Hilal Al Alawi", t:2, p:62, s:"gov", roles:[
    ["state_audit_inst","Chairman of the State Audit Institution","board","v"]]},
  {id:"hani_mohammed_al", n:"Hani Mohammed Al Zubair", t:2, p:62, s:"finance", roles:[
    ["lst_nfci","Chairman of the Board","board","v"],
    ["zubair_automotive","Executive Chairman","board","ns"],
    ["sharakah","Chairman of the Board","board","v"]]},
  {id:"maryam_al_balushi", n:"Maryam Al Balushi", t:2, p:62, s:"finance", roles:[
    ["sharakah","Vice Chair of the Board","board","v"]]},
  {id:"rashad_jaffar_al", n:"Rashad Jaffar Al Shaikh", t:2, p:52, s:"finance", roles:[
    ["sharakah","Director","board","v"]]},
  {id:"hassan_abdul_amir", n:"Hassan Abdul Amir Shaban", t:2, p:52, s:"finance", roles:[
    ["sharakah","Director","board","v"]]},
  {id:"malvika_khimji", n:"Malvika Khimji", t:2, p:52, s:"finance", roles:[
    ["sharakah","Director","board","v"]]},
  {id:"said_bin_mohammed", n:"Said bin Mohammed Al Saqri", t:2, p:62, s:"education", roles:[
    ["royal_acad_mgmt","Vice Chairman of the Board of Trustees; Minister of Economy","board","v"]]},
  {id:"shihab_bin_tarik", n:"Shihab bin Tarik Al Said", t:2, p:58, s:"gov", roles:[
    ["mod_oman","Deputy Prime Minister for Defence Affairs","executive","v"]]},
  {id:"badr_bin_mohammed", n:"Badr bin Mohammed Al Nadabi", t:2, p:60, s:"industry", roles:[
    ["mwasalat","Chief Executive Officer","executive","v"]]},
  {id:"salaam_bin_said", n:"Salaam bin Said Al Shaqsi", t:2, p:62, s:"finance", roles:[
    ["oman_housing_bank","Chairman of the Board of Directors","board","v"]]},
  {id:"humaid_fadhil_al", n:"Humaid Fadhil Al Quraini", t:2, p:62, s:"finance", roles:[
    ["oman_housing_bank","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"moosa_masoud_al", n:"Moosa Masoud Al Jadidi", t:2, p:60, s:"finance", roles:[
    ["oman_housing_bank","Chief Executive Officer","executive","v"]]},
  {id:"umberto_fanni", n:"Umberto Fanni", t:2, p:58, s:"consumer_disc", roles:[
    ["royal_opera_house","Director General","executive","v"]]},
  {id:"badr_bin_salim", n:"Badr bin Salim Al Maamari", t:2, p:62, s:"gov", roles:[
    ["tender_board","President/Chairman, Authority for Projects, Tenders and Local Content (formerly Secretariat General of the Tender Board)","executive","v"]]},
  {id:"imad_bin_khamis", n:"Imad bin Khamis Al Shukaili", t:2, p:58, s:"gov", roles:[
    ["dgsm","Director General of the Directorate General for Standards and Metrology","executive","v"]]},
  {id:"mohammed_bin_nasser", n:"Mohammed bin Nasser Al Za'abi", t:2, p:58, s:"gov", roles:[
    ["mod_oman","Secretary General of the Ministry of Defence","executive","v"]]},
  {id:"ahmed_bin_salim", n:"Ahmed bin Salim Al Rujaibi", t:2, p:62, s:"gov", roles:[
    ["state_audit_inst","Deputy Chairman for Government Units Auditing","board","v"]]},
  {id:"zahra_bint_mohammed", n:"Zahra bint Mohammed Ridha Al Lawati", t:2, p:62, s:"gov", roles:[
    ["state_audit_inst","Deputy to the Chairman for Audit on Corporations Investments and Companies","board","v"]]},
  {id:"mohammed_ali_mohammed", n:"Mohammed Ali Mohammed Al Fannah", t:2, p:62, s:"finance", roles:[
    ["lst_sihc","Chairman","board","ns"]]},
  {id:"saleh_al_mahthuri", n:"Saleh Al Mahthuri", t:2, p:62, s:"materials", roles:[
    ["lst_oqbi","Deputy Chairman","board","v"]]},
  {id:"alzubair_al_mahri", n:"AlZubair Al Mahri", t:2, p:52, s:"materials", roles:[
    ["lst_oqbi","Board Secretary","board","v"]]},
  {id:"hamed_al_rumhi", n:"Hamed Al Rumhi", t:2, p:52, s:"materials", roles:[
    ["lst_oqbi","Board Member","board","v"]]},
  {id:"bader_al_hamad", n:"Bader Al Hamad", t:2, p:52, s:"materials", roles:[
    ["lst_oqbi","Board Member","board","v"]]},
  {id:"ali_al_kharusi", n:"Ali Al Kharusi", t:2, p:52, s:"materials", roles:[
    ["lst_oqbi","Board Member","board","v"]]},
  {id:"salim_al_habsi", n:"Salim Al Habsi", t:2, p:52, s:"materials", roles:[
    ["lst_oqbi","Board Member","board","v"]]},
  {id:"ihsan_al_jandal", n:"Ihsan Al Jandal", t:2, p:60, s:"materials", roles:[
    ["lst_oqbi","Acting Chief Executive Officer","executive","ns"]]},
  {id:"haythem_bin_mahmoud", n:"Haythem bin Mahmoud Macki", t:2, p:62, s:"industry", roles:[
    ["lst_afai","Chairman of the Board","board","v"]]},
  {id:"fatma_yusuf_alawi", n:"Fatma Yusuf Alawi Al Ibrahim", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_dtcs","Chairperson","board","v"]]},
  {id:"lamia_saud_salim", n:"Lamia Saud Salim Al Ansi", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_dtcs","Deputy Chairperson","board","v"]]},
  {id:"yousuf_abdullah_al", n:"Yousuf Abdullah Al Bulushi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dtcs","Board Member","board","v"]]},
  {id:"khaled_masud_ansari", n:"Khaled Masud Ansari", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dtcs","Board Member","board","v"]]},
  {id:"said_salim_al", n:"Said Salim Al Hajri", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dtcs","Board Member","board","v"]]},
  {id:"ali_ahmed_abdullah", n:"Ali Ahmed Abdullah Al Najjar", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_ghos","Chairman","board","ns"]]},
  {id:"haythem_bin_mahmood", n:"Haythem bin Mahmood bin Abdulnabi Macki", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_ghos","Deputy Chairman","board","ns"]]},
  {id:"mohammed_amer_satour", n:"Mohammed Amer Satour", t:2, p:62, s:"finance", roles:[
    ["lst_mcti","Chairman","board","v"]]},
  {id:"anand_budhia", n:"Anand Budhia", t:2, p:52, s:"finance", roles:[
    ["lst_mcti","Board Member (President of Audit Committee)","board","v"]]},
  {id:"bipin_dharamsey_nensey", n:"Bipin Dharamsey Nensey", t:2, p:52, s:"finance", roles:[
    ["lst_mcti","Board Member (President of Nomination and Remuneration Committee)","board","v"]]},
  {id:"salem_nasser_al", n:"Salem Nasser Al-Bortmany", t:2, p:52, s:"finance", roles:[
    ["lst_mcti","Board Member","board","v"]]},
  {id:"nasser_khalifa_al", n:"Nasser Khalifa Al-Kalbani", t:2, p:52, s:"finance", roles:[
    ["lst_mcti","Board Member","board","v"]]},
  {id:"prerna_singh", n:"Prerna Singh", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_nbii","Chairman","board","ns"]]},
  {id:"humaid_masoud_ali", n:"Humaid Masoud Ali Al-Maqbali", t:2, p:62, s:"materials", roles:[
    ["lst_occi","Board Chairman","board","v"]]},
  {id:"ali_abdullah_ali", n:"Ali Abdullah Ali Al-Badi", t:2, p:62, s:"materials", roles:[
    ["lst_occi","Board Deputy Chairman","board","v"]]},
  {id:"haitham_ahmed_mohammed", n:"Haitham Ahmed Mohammed Al-Bahrani", t:2, p:52, s:"materials", roles:[
    ["lst_occi","Board Member","board","v"]]},
  {id:"abdullah_nasser_al_b", n:"Abdullah Nasser Al Nuaimi", t:2, p:52, s:"materials", roles:[
    ["lst_occi","Board Member","board","v"]]},
  {id:"ma_an_abdullah", n:"Ma'an Abdullah Salim Al Salmi", t:2, p:52, s:"materials", roles:[
    ["lst_occi","Board Member","board","v"]]},
  {id:"farid_deen_muhammed", n:"Farid Deen Muhammed Khan", t:2, p:52, s:"materials", roles:[
    ["lst_occi","Board Member","board","v"]]},
  {id:"raymond_h_bejjani", n:"Raymond H. Bejjani", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_sahs","Director and Deputy Chairman","board","v"]]},
  {id:"amir_arafah", n:"Amir Arafah", t:2, p:62, s:"industry", roles:[
    ["lst_bacs","Chairman","board","v"]]},
  {id:"mansour_alsaid", n:"Mansour AlSaid", t:2, p:62, s:"industry", roles:[
    ["lst_bacs","Vice Chairman","board","v"]]},
  {id:"emad_assaf", n:"Emad Assaf", t:2, p:52, s:"industry", roles:[
    ["lst_bacs","Board Member","board","v"]]},
  {id:"mansour_alshamali", n:"Mansour AlShamali", t:2, p:52, s:"industry", roles:[
    ["lst_bacs","Board Member","board","v"]]},
  {id:"ahmed_ali_darweesh", n:"Ahmed Ali Darweesh", t:2, p:52, s:"industry", roles:[
    ["lst_bacs","Board Member","board","v"]]},
  {id:"anacin_kum", n:"Anacin Kum", t:2, p:60, s:"industry", roles:[
    ["hp_sohar","Chief Executive Officer","executive","ns"]]},
  {id:"dan_gill", n:"Dan Gill", t:2, p:60, s:"industry", roles:[
    ["ligentia","Group Chief Executive Officer","executive","v"]]},
  {id:"sameh_hassan_saleh", n:"Sameh Hassan Saleh Batook", t:2, p:62, s:"industry", roles:[
    ["mwasalat","Vice Chairman of the Board of Directors","board","v"]]},
  {id:"kamil_bin_fahd", n:"Kamil bin Fahd Al Said", t:2, p:52, s:"consumer_disc", roles:[
    ["royal_opera_house","Member of the Board of Directors","board","ns"]]},
  {id:"nasser_hamad_al", n:"Nasser Hamad Al Taee", t:2, p:52, s:"consumer_disc", roles:[
    ["royal_opera_house","Advisor to the Board of Directors","board","v"]]},
  {id:"jihad_bint_jabr", n:"Jihad bint Jabr Al Busaidi", t:2, p:58, s:"gov", roles:[
    ["dgsm","Director of the Standards Department","executive","v"]]},
  {id:"juma_saleh_al", n:"Juma Saleh Al Ghailani", t:2, p:62, s:"education", roles:[
    ["bayan_college","Chairman of the Board of Directors","board","v"]]},
  {id:"mohammed_bin_mubarak", n:"Mohammed bin Mubarak Al Araimi", t:2, p:62, s:"education", roles:[
    ["bayan_college","Chairman of the Board of Trustees","board","v"]]},
  {id:"marius_wolmarans", n:"Marius Wolmarans", t:2, p:46, s:"consumer_disc", roles:[
    ["natl_omani_hosp","Group General Manager Atana Hotels","executive","ns"]]},
  {id:"tariq_ali_al_b", n:"Tariq Ali Al Sahlani", t:2, p:46, s:"consumer_disc", roles:[
    ["natl_omani_hosp","Cluster General Manager Atana Hotels and Resorts (Musandam)","executive","v"]]},
  {id:"rashid_bin_hamad", n:"Rashid bin Hamad Al Balushi", t:2, p:62, s:"gov", roles:[
    ["ohrc","Chairman","board","v"]]},
  {id:"saud_saleh_al", n:"Saud Saleh Al Maawali", t:2, p:62, s:"gov", roles:[
    ["ohrc","Deputy Chairman","board","ns"]]},
  {id:"salim_bin_ahmed", n:"Salim bin Ahmed Sabah Al-Kathiry", t:2, p:62, s:"consumer_stap", roles:[
    ["national_feed","Chairman and Managing Director","board","ns"]]},
  {id:"jokha_abdullah_al", n:"Jokha Abdullah Al Shukaili", t:2, p:60, s:"education", roles:[
    ["oaaaqa","CEO","executive","ns"]]},
  {id:"rahma_ibrahim_al", n:"Rahma Ibrahim Al Mahrouqi", t:2, p:62, s:"education", roles:[
    ["oaaaqa","Chairman of the Board (Minister of Higher Education, Research and Innovation)","board","ns"]]},
  {id:"sreenath_hebbar", n:"Sreenath Hebbar", t:2, p:60, s:"utilities", roles:[
    ["lst_shps","Chief Executive Officer","executive","v"]]},
  {id:"fahad_khamis_al", n:"Fahad Khamis Al Bulushi", t:2, p:60, s:"finance", roles:[
    ["lst_tfci","Acting Chief Executive Officer (former CFO)","executive","ns"]]},
  {id:"tariq_sulaiman_al", n:"Tariq Sulaiman Al Farsi", t:2, p:60, s:"finance", roles:[
    ["lst_nfci","Chief Executive Officer","executive","ns"]]},
  {id:"saleh_ahmed_mohammed", n:"Saleh Ahmed Mohammed Al-Harthy", t:2, p:62, s:"finance", roles:[
    ["lst_sihc","Vice Chairman","board","ns"]]},
  {id:"abdullah_humaid_said", n:"Abdullah Humaid Said Al Mamary", t:2, p:62, s:"industry", roles:[
    ["lst_afai","Deputy Chairman","board","ns"]]},
  {id:"mohamed_talal_omar", n:"Mohamed Talal Omar", t:2, p:60, s:"industry", roles:[
    ["lst_afai","Group Chief Executive Officer","executive","ns"]]},
  {id:"sheikh_khalil_al", n:"Sheikh Khalil Al Harthy", t:2, p:60, s:"finance", roles:[
    ["lst_tfci","Chief Executive Officer","executive","ns"]]},
  {id:"mohammad_yahya_al", n:"Mohammad Yahya Al Farei", t:2, p:58, s:"consumer_disc", roles:[
    ["zubair_automotive","Chief Operating Officer","executive","ns"]]},
  {id:"sheikha_hind_bahwan", n:"Sheikha Hind Bahwan", t:2, p:62, s:"tech", roles:[
    ["bahwan_cybertek","Founder & Chairperson","board","ns"]]},
  {id:"amrinder_singh", n:"Amrinder Singh", t:2, p:60, s:"tech", roles:[
    ["bahwan_cybertek","Managing Director & CEO","executive","ns"]]},
  {id:"badr_ali_al", n:"Badr Ali Al Habsi", t:2, p:58, s:"health", roles:[
    ["al_masarra_hospital","Director of Al Masarra Hospital","executive","ns"]]},
  {id:"khalid_bin_saeed", n:"Khalid bin Saeed Al Amri", t:2, p:62, s:"gov", roles:[
    ["omani_econ_assoc","Executive Chairman of the Oman Economic Association","board","v"]]},
  {id:"ali_bin_salim_b_b", n:"Ali bin Salim Al Maashani", t:2, p:58, s:"industry", roles:[
    ["al_wadi_al","Director General of Al Wadi Al Kabir Industrial City","executive","ns"]]},
  {id:"tariq_bin_moosa", n:"Tariq bin Moosa Al Zidjali", t:2, p:62, s:"consumer_stap", roles:[
    ["nitaj","Deputy Chairman of the Board","board","v"]]},
  {id:"bashair_bint_abdullah", n:"Bashair bint Abdullah Al Riyami", t:2, p:52, s:"consumer_stap", roles:[
    ["nitaj","Board Member","board","v"]]},
  {id:"hamood_alrushaidi", n:"Hamood AlRushaidi", t:2, p:58, s:"consumer_stap", roles:[
    ["nitaj","Chief Strategy Officer","executive","v"]]},
  {id:"sayyidah_al_said", n:"Sayyidah Al-Said", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_hmci","Chairman","board","ns"]]},
  {id:"mosabah_saif_al", n:"Mosabah Saif Al-Mutairi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_hmci","Independent Non-Executive Director","board","ns"]]},
  {id:"karim_bizid", n:"Karim Bizid", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_hmci","Chief Executive Officer","executive","ns"]]},
  {id:"muhannad_hijazi", n:"Muhannad Hijazi", t:2, p:60, s:"realestate", roles:[
    ["lst_nred","Chief Executive Officer","executive","ns"]]},
  {id:"mohammed_bin_aufit", n:"Mohammed bin Aufit Abdullah Al Shanfari", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_dbci","Chairman","board","ns"]]},
  {id:"ahmed_bin_ali_b_b_b", n:"Ahmed bin Ali Salem Qatan", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_dbci","Vice Chairman","board","ns"]]},
  {id:"omar_bin_salem", n:"Omar bin Salem Abdullah Al Dhahab", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_dbci","Secretary of the Board","board","ns"]]},
  {id:"ashraf_jumaa", n:"Ashraf Jumaa", t:2, p:46, s:"consumer_stap", roles:[
    ["lst_dbci","General Manager","executive","ns"]]},
  {id:"vipul_bahl", n:"Vipul Bahl", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_dfin","Acting Chief Executive Officer","executive","ns"]]},
  {id:"tariq_mohammed_ali", n:"Tariq Mohammed Ali Al-Barwani", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_ubar","Chairman","board","ns"],
    ["lst_ubar","Chief Executive Officer","executive","ns"]]},
  {id:"faisal_said_al", n:"Faisal Said Al Omairi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ubar","Non-Independent Non-Executive Director","board","ns"]]},
  {id:"braik_musallam_al", n:"Braik Musallam Al Amri", t:2, p:62, s:"industry", roles:[
    ["lst_spsi","Chairman","board","v"]]},
  {id:"steven_yoogalingam", n:"Steven Yoogalingam", t:2, p:60, s:"industry", roles:[
    ["lst_spsi","Chief Executive Officer","executive","v"]]},
  {id:"bart_van_de", n:"Bart van de Graaf", t:2, p:58, s:"industry", roles:[
    ["lst_spsi","Chief Financial Officer","executive","v"]]},
  {id:"ahmed_aubad_qatan", n:"Ahmed Aubad Qatan", t:2, p:58, s:"industry", roles:[
    ["lst_spsi","Chief Commercial Officer","executive","v"]]},
  {id:"denis_le_mout", n:"Denis Le Mout", t:2, p:62, s:"utilities", roles:[
    ["lst_shrq","Chairman","board","ns"]]},
  {id:"philippe_paulissen", n:"Philippe Paulissen", t:2, p:60, s:"utilities", roles:[
    ["lst_shrq","Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_abdullah_said", n:"Ahmed Abdullah Said Al Rawas", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_sfmi","Chairman","board","ns"]]},
  {id:"ahmed_said_mustahil", n:"Ahmed Said Mustahil Al Mashani", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_sfmi","Vice Chairman","board","ns"]]},
  {id:"ali_kashoob", n:"Ali Kashoob", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_sfmi","Group Chief Executive Officer","executive","ns"]]},
  {id:"ahmed_amer_al", n:"Ahmed Amer Al Shanfari", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_sfmi","Chief Operations Officer","executive","ns"]]},
  {id:"marwa_ali_al", n:"Marwa Ali Al Kharusi", t:2, p:58, s:"finance", roles:[
    ["lst_nfci","Chief People Officer - General Manager","executive","ns"]]},
  {id:"ibtisam_bint_ahmed_b_b", n:"Ibtisam bint Ahmed Al Farooji", t:2, p:58, s:"gov", roles:[
    ["moci_om","Undersecretary of the Ministry of Commerce, Industry and Investment Promotion for Investment Promotion","executive","v"]]},
  {id:"ghalib_bin_said_b", n:"Ghalib bin Said Al Mamari", t:2, p:58, s:"gov", roles:[
    ["moci_om","Undersecretary of the Ministry of Commerce, Industry and Investment Promotion for Commerce and Industry","executive","v"]]},
  {id:"ibrahim_said_al_b", n:"Ibrahim Said Al Riyami", t:2, p:62, s:"comm", roles:[
    ["lst_ords_om","Vice Chairman","board","v"]]},
  {id:"said_faraj_al", n:"Said Faraj Al Rabeea", t:2, p:52, s:"comm", roles:[
    ["lst_ords_om","Director","board","v"]]},
  {id:"hamed_hashim_al", n:"Hamed Hashim Al Dhahab", t:2, p:52, s:"education", roles:[
    ["oaaaqa","Board Member","board","v"]]},
  {id:"sulaiman_mohammed_al", n:"Sulaiman Mohammed Al Balushi", t:2, p:52, s:"education", roles:[
    ["oaaaqa","Board Member","board","v"]]},
  {id:"yaqoub_bin_mansour", n:"Yaqoub bin Mansour Al Raqhishi", t:2, p:62, s:"health", roles:[
    ["natl_vet_vaccines","Chairman","board","ns"]]},
  {id:"abdullah_bin_khamis", n:"Abdullah bin Khamis Al Raisi", t:2, p:58, s:"gov", roles:[
    ["mod_oman","Chief of Staff of the Sultan's Armed Forces","executive","ns"]]},
  {id:"hicham_maalouf", n:"Hicham Maalouf", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_sahs","General Manager","executive","v"]]},
  {id:"sheikh_faisal_bin", n:"Sheikh Faisal bin Thani Al Thani", t:2, p:62, s:"comm", roles:[
    ["ooredoo","Chairman","board","v"]]},
  {id:"nasser_marafih", n:"Nasser Marafih", t:2, p:62, s:"comm", roles:[
    ["ooredoo","Vice Chairman","board","v"]]},
  {id:"nasser_rashid_al", n:"Nasser Rashid Al-Humaidi", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member","board","v"]]},
  {id:"saud_bin_nasser_b", n:"Saud Bin Nasser Al Thani", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member","board","v"]]},
  {id:"yousef_al_obaidly", n:"Yousef Al-Obaidly", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member","board","v"]]},
  {id:"essa_bin_hilal", n:"Essa Bin Hilal Al Kuwari", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member","board","v"]]},
  {id:"mohammed_bin_nasser_b", n:"Mohammed Bin Nasser Al-Hajri", t:2, p:52, s:"comm", roles:[
    ["ooredoo","Board Member","board","v"]]},
  {id:"aziz_aluthman_fakhroo", n:"Aziz Aluthman Fakhroo", t:2, p:60, s:"comm", roles:[
    ["ooredoo","Managing Director & Group CEO","executive","v"]]},
  {id:"abdulla_ahmad_al", n:"Abdulla Ahmad Al Zaman", t:2, p:58, s:"comm", roles:[
    ["ooredoo","Group Chief Financial Officer","executive","v"]]},
  {id:"ahmad_abdulaziz_al", n:"Ahmad Abdulaziz Al Neama", t:2, p:60, s:"comm", roles:[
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
  {id:"ibrahim_said_al_b_b", n:"Ibrahim Said Al Hosni", t:2, p:58, s:"gov", roles:[
    ["mjla","Director General of Judicial Affairs","executive","v"]]},
  {id:"munir_bin_mohammed", n:"Munir bin Mohammed Al Mughairy", t:2, p:62, s:"finance", roles:[
    ["lst_liva","Chairman of the Risk Committee","board","ns"]]},
  {id:"michael_thomssen", n:"Michael Thomssen", t:2, p:58, s:"finance", roles:[
    ["lst_liva","Group Chief Financial and Investment Officer","executive","ns"]]},
  {id:"abdullah_sarhan_al", n:"Abdullah Sarhan Al Alawi", t:2, p:58, s:"industry", roles:[
    ["carillion_alawi","Chief Operating Officer","executive","ns"]]},
  {id:"malcolm_mccrae", n:"Malcolm McCrae", t:2, p:58, s:"industry", roles:[
    ["carillion_alawi","Commercial Director","executive","ns"]]},
  {id:"albert_barclay", n:"Albert Barclay", t:2, p:58, s:"industry", roles:[
    ["carillion_alawi","Commercial Consultant","executive","ns"]]},
  {id:"stephen_cowgill", n:"Stephen Cowgill", t:2, p:58, s:"industry", roles:[
    ["carillion_alawi","Senior Leadership Team","executive","ns"]]},
  {id:"rashid_bin_saif", n:"Rashid bin Saif al Mardhoof al Saadi", t:2, p:62, s:"consumer_stap", roles:[
    ["nakheel_oman_dev","Vice-Chairman of Nakheel Oman Development Company","board","ns"]]},
  {id:"najla_zuhair_al", n:"Najla Zuhair Al Jamali", t:2, p:60, s:"materials", roles:[
    ["takamul_invest","Acting Executive Managing Director (since 2016)","executive","ns"]]},
  {id:"alawi_zawawi", n:"Alawi Zawawi", t:2, p:62, s:"materials", roles:[
    ["zawawi_minerals","Chairman","board","ns"]]},
  {id:"siham_zawawi", n:"Siham Zawawi", t:2, p:52, s:"materials", roles:[
    ["zawawi_minerals","Board Member","board","ns"]]},
  {id:"rama_ramachandran", n:"Rama Ramachandran", t:2, p:60, s:"materials", roles:[
    ["zawawi_minerals","Chief Executive Officer","executive","ns"]]},
  {id:"ghalib_al_maamari", n:"Ghalib Al Maamari", t:2, p:60, s:"energy", roles:[
    ["oq_alt_energy","Acting Chief Executive Officer (Oct 2025\u20132026)","executive","v","former:until Sep 2026"]]},
  {id:"rene_kofod_olsen", n:"Rene Kofod-Olsen", t:2, p:60, s:"energy", roles:[
    ["topaz_energy","Chief Executive Officer","executive","ns"]]},
  {id:"martin_helweg", n:"Martin Helweg", t:2, p:58, s:"energy", roles:[
    ["topaz_energy","Chief Operating Officer","executive","ns"]]},
  {id:"robert_desai", n:"Robert Desai", t:2, p:58, s:"energy", roles:[
    ["topaz_energy","Chief Commercial Officer","executive","ns"]]},
  {id:"hicham_hachkal", n:"Hicham Hachkal", t:2, p:58, s:"energy", roles:[
    ["topaz_energy","HR Director","executive","ns"]]},
  {id:"mehdi_bin_mohammed", n:"Mehdi bin Mohammed Al Abduwani", t:2, p:60, s:"industry", roles:[
    ["national_ferries","Chief Executive Officer","executive","ns"]]},
  {id:"vairali_mehta", n:"Vairali Mehta", t:2, p:58, s:"health", roles:[
    ["muscat_pharmacy","Chief Operating Officer","executive","ns"]]},
  {id:"faisal_al_balushi", n:"Faisal Al-Balushi", t:2, p:46, s:"health", roles:[
    ["muscat_pharmacy","Head of People and Culture","executive","ns"]]},
  {id:"humayun_kabir", n:"Humayun Kabir", t:2, p:60, s:"education", roles:[
    ["abq_education","Chief Executive Officer","executive","v"]]},
  {id:"anu_cherian_philip", n:"Anu Cherian Philip", t:2, p:46, s:"tech", roles:[
    ["ocs_infotech","General Manager","executive","ns"]]},
  {id:"balwinder_singh_panesar", n:"Balwinder Singh Panesar", t:2, p:62, s:"utilities", roles:[
    ["lst_mcde","Chairman of the Board (temporary)","board","v"]]},
  {id:"syahrunizam_bin_samsudin", n:"Syahrunizam bin Samsudin", t:2, p:62, s:"utilities", roles:[
    ["lst_mcde","Deputy Chairman of the Board (temporary)","board","v"]]},
  {id:"mohammed_bin_yahya", n:"Mohammed bin Yahya bin Mohammed Al-Kamali", t:2, p:52, s:"utilities", roles:[
    ["lst_mcde","Board Member (elected AGM 23 March 2025)","board","v"]]},
  {id:"megumi_kikuta", n:"Megumi Kikuta", t:2, p:60, s:"utilities", roles:[
    ["lst_mcde","Chief Executive Officer (effective 1 May 2025)","executive","ns"]]},
  {id:"omar_ahmed_salim", n:"Omar Ahmed Salim Qatan", t:2, p:62, s:"materials", roles:[
    ["lst_mgmc","Chairman","board","ns"]]},
  {id:"khaldoun_dib", n:"Khaldoun Dib", t:2, p:60, s:"materials", roles:[
    ["lst_mgmc","Chief Executive Officer (appointed effective 9 April 2026)","executive","ns"]]},
  {id:"mukhtar_hasan", n:"Mukhtar Hasan", t:2, p:62, s:"materials", roles:[
    ["lst_mtmi","Chairman","board","ns"]]},
  {id:"balachandran_t_chatoth", n:"Balachandran T Chatoth", t:2, p:62, s:"materials", roles:[
    ["lst_mtmi","Deputy Chairman","board","ns"]]},
  {id:"mithilesh_kumar_singh", n:"Mithilesh Kumar Singh", t:2, p:46, s:"materials", roles:[
    ["lst_mtmi","General Manager","executive","ns"]]},
  {id:"murali_sundar", n:"Murali Sundar", t:2, p:60, s:"materials", roles:[
    ["lst_ndti","Chief Executive Officer","executive","ns"]]},
  {id:"major_general_ret", n:"Major General (Ret.) Hassan bin Ihsan bin Naseeb Al-Naseeb", t:2, p:62, s:"industry", roles:[
    ["lst_oeti","Chairman of the Board","board","v"]]},
  {id:"jamal_bin_saeed", n:"Jamal bin Saeed bin Rajab Al-Ojeili", t:2, p:62, s:"industry", roles:[
    ["lst_oeti","Vice Chairman of the Board","board","v"]]},
  {id:"anis_mohammed_marhoun", n:"Anis Mohammed Marhoun Al-Mamaari", t:2, p:60, s:"industry", roles:[
    ["lst_oeti","Chief Executive Officer","executive","ns"]]},
  {id:"surya_arora", n:"Surya Arora", t:2, p:60, s:"materials", roles:[
    ["lst_opci","Chief Executive Officer","executive","ns"]]},
  {id:"h_ramakrishnan", n:"H. Ramakrishnan", t:2, p:46, s:"materials", roles:[
    ["lst_opci","General Manager & Company Secretary","executive","ns"]]},
  {id:"salem_khalaf_al", n:"Salem Khalaf Al Mannai", t:2, p:62, s:"finance", roles:[
    ["lst_oqic","Chairman of the Board of Directors","board","v"]]},
  {id:"hasan_al_lawati", n:"Hasan Al-Lawati", t:2, p:60, s:"finance", roles:[
    ["lst_oqic","Chief Executive Officer","executive","ns"]]},
  {id:"buti_obaid_al", n:"Buti Obaid Al Mulla", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_orci","Chairman of the Board","board","v"]]},
  {id:"hamoud_ahmed_mohamed", n:"Hamoud Ahmed Mohamed Al Hinai", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_orci","Vice Chairman of the Board","board","v"]]},
  {id:"youssef_ezzikhe", n:"Youssef Ezzikhe", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_orci","Chief Executive Officer","executive","v"]]},
  {id:"walid_abdul_hadi", n:"Walid Abdul Hadi Hamad", t:2, p:62, s:"energy", roles:[
    ["lst_somp","Chairman of the Board","board","ns"]]},
  {id:"ghalib_fawzi_salim", n:"Ghalib Fawzi Salim Al Busaidy", t:2, p:62, s:"energy", roles:[
    ["lst_somp","Deputy Chairman of the Board","board","ns"]]},
  {id:"mohammed_mahmood_al", n:"Mohammed Mahmood Al Balushi", t:2, p:60, s:"energy", roles:[
    ["lst_somp","Chief Executive Officer (Managing Director since 2016)","executive","ns"]]},
  {id:"masoud_al_harthy", n:"Masoud Al Harthy", t:2, p:62, s:"materials", roles:[
    ["lst_amci","Chairman","board","v"]]},
  {id:"rajeev_ranjan_singh", n:"Rajeev Ranjan Singh", t:2, p:60, s:"materials", roles:[
    ["lst_amci","Chief Executive Officer","executive","ns"]]},
  {id:"pramod_kumar_hiran", n:"Pramod Kumar Hiran", t:2, p:62, s:"finance", roles:[
    ["lst_mfci","Deputy Chairman of the Board","board","ns"]]},
  {id:"bikram_singh_rishi", n:"Bikram Singh Rishi", t:2, p:60, s:"finance", roles:[
    ["lst_mfci","Chief Executive Officer","executive","ns"]]},
  {id:"shankar_sharma", n:"Shankar Sharma", t:2, p:60, s:"finance", roles:[
    ["lst_mfci","Deputy Chief Executive Officer - Finance (effective 1 May 2023)","executive","ns"]]},
  {id:"rajesh_bansal", n:"Rajesh Bansal", t:2, p:58, s:"finance", roles:[
    ["lst_mfci","Chief Financial Officer (effective 3 September 2023)","executive","ns"]]},
  {id:"said_mohamed_ahmed", n:"Said Mohamed Ahmed Al Harthy", t:2, p:62, s:"materials", roles:[
    ["lst_ochl","Chairman","board","v"]]},
  {id:"shabir_moosa_al", n:"Shabir Moosa Al Yousuf", t:2, p:62, s:"materials", roles:[
    ["lst_ochl","Deputy Chairman","board","v"]]},
  {id:"fatma_bint_mohammed", n:"Fatma bint Mohammed bin Baqir Al-Ajmi", t:2, p:58, s:"education", roles:[
    ["omsb","Executive President","executive","v"]]},
  {id:"saif_bin_abdullah_b", n:"Saif bin Abdullah Al Haddabi", t:2, p:58, s:"gov", roles:[
    ["ria_oman","President","executive","v"]]},
  {id:"salim_al_kamyani", n:"Salim Al Kamyani", t:2, p:60, s:"energy", roles:[
    ["oq_alt_energy","Chief Executive Officer","executive","ns"]]},
  {id:"badr_bin_salim_b", n:"Badr bin Salim bin Marhoon Al-Mamari", t:2, p:62, s:"gov", roles:[
    ["tender_board","Chairman / President","board","v"]]},
  {id:"abdulrahman_bin_amer", n:"Abdulrahman bin Amer al Kiyoumi", t:2, p:60, s:"finance", roles:[
    ["ncfi_oman","Chief Executive Officer","executive","ns"]]},
  {id:"darren_tong", n:"Darren Tong", t:2, p:58, s:"industry", roles:[
    ["hp_sohar","Chief Financial Officer","executive","ns"]]},
  {id:"adnan_al_balushi", n:"Adnan Al Balushi", t:2, p:58, s:"industry", roles:[
    ["hp_sohar","Chief HR and Administration Officer","executive","ns"]]},
  {id:"gopal_hariharan", n:"Gopal Hariharan", t:2, p:62, s:"utilities", roles:[
    ["lst_batp","Deputy Chairperson of the Board","board","v"]]},
  {id:"faraz_kothari", n:"Faraz Kothari", t:2, p:58, s:"utilities", roles:[
    ["lst_batp","Chief Financial Officer","executive","v"]]},
  {id:"saud_hamed_ahmed", n:"Saud Hamed Ahmed Al Waili", t:2, p:60, s:"utilities", roles:[
    ["lst_batp","Chief Executive Officer","executive","v"]]},
  {id:"mazin_al_khabouri", n:"Mazin Al Khabouri", t:2, p:62, s:"health", roles:[
    ["al_nahdha_hospital","Chairperson of the Hospital Board","board","ns"]]},
  {id:"said_al_rubaii", n:"Said Al Rubaii", t:2, p:52, s:"gov", roles:[
    ["ria_oman","Board Member","board","v"]]},
  {id:"julien_diaz", n:"Julien Diaz", t:2, p:62, s:"utilities", roles:[
    ["lst_suwp","Chairman","board","ns"]]},
  {id:"said_salem_al", n:"Said Salem Al Wahaibi", t:2, p:62, s:"conglomerate", roles:[
    ["assarain","Board Chairman","board","ns"]]},
  {id:"khalid_bin_said_b", n:"Khalid bin Said Al Wahaibi", t:2, p:60, s:"conglomerate", roles:[
    ["assarain","Managing Director","executive","ns"]]},
  {id:"sheikh_al_muhannad", n:"Sheikh Al Muhannad Al Hashar", t:2, p:62, s:"consumer_disc", roles:[
    ["al_hashar","Chairman","board","ns"]]},
  {id:"sultan_al_kharusi", n:"Sultan Al Kharusi", t:2, p:60, s:"consumer_disc", roles:[
    ["al_hashar","Managing Director","executive","ns"]]},
  {id:"wahid_ali_said", n:"Wahid Ali Said Al Kharusi", t:2, p:62, s:"health", roles:[
    ["oman_cancer_assoc","Chairman","board","ns"]]},
  {id:"talib_bin_khamis", n:"Talib bin Khamis Al Muqbali", t:2, p:58, s:"health", roles:[
    ["sohar_hospital","Director","executive","ns"]]},
  {id:"khalid_bin_saif", n:"Khalid bin Saif Al Busaidi", t:2, p:58, s:"gov", roles:[
    ["govt_comm_centre","Director General","executive","ns"]]},
];

const OWNERSHIP = [
  ["natl_training_fund","mol","abolished by Royal Decree 89/2020, assets/staff transferred","v"],
  ["lst_oab","ominvest","major shareholder (~31%, per most recent disclosure; historically 51%)","ns"],
  ["lst_oqgn","oq","majority shareholder"],
  ["lst_oqep","oq","majority shareholder","ns"],
  ["lst_bkdb","lst_didi","anchor shareholder","ns"],
  ["lst_batp","lst_suwp","proposed merger of the two Barka/Sohar IPPs - FSA in-principle approval (Sep 2026) + lender no-objection on refinancing (Oct 2026), still awaiting APSR approval as of late Nov 2026, not yet closed","ns"],
  ["com_om","omgov","governs under"],
  ["mof_om","com_om"],["mofa_om","com_om"],["moci_om","com_om"],
  ["moem_om","com_om"],["moin_om","com_om"],["mtcit_om","com_om"],["moh_om","com_om"],["moht_om","com_om"],
  ["cbo","omgov"],
  ["oia","omgov","sovereign fund"],
  ["oq","oia"],["asyad","oia"],["omantel","oia","majority"],["omran","oia"],
  ["omanair","oia","state owner","ns"],
  ["pdo","omgov","60% state","ns"],
  ["omanlng","oq","majority stake","ns"],
  ["opaz","com_om"],["duqm","opaz"],["soharport","opaz","oversight","ns"],
  ["bankmuscat","oia","anchor state stakes","ns"],
  ["soharalum","oq","co-shareholder","ns"],
  ["omanflour","oia","state stake","ns"],
  ["royalhosp","com_om","Ministry of Health hospital","ns"],
  ["ithca","oia"],
  ["msx","oia","transferred to OIA","ns"],
  ["nama","oia","transferred to","ns"],
  ["almouj","omran","JV development","ns"],
  ["lst_ajss","msx","listed on MSX","ns"],
  ["lst_amat","msx","listed on MSX","ns"],
  ["lst_aofs","msx","listed on MSX","ns"],
  ["lst_bwpc","msx","listed on MSX","ns"],
  ["lst_batp","msx","listed on MSX","ns"],
  ["lst_bkdb","msx","listed on MSX","ns"],
  ["lst_bknz","msx","listed on MSX","ns"],
  ["lst_atmi","msx","listed on MSX","ns"],
  ["lst_didi","msx","listed on MSX","ns"],
  ["lst_gfic","msx","listed on MSX","ns"],
  ["lst_ufci","msx","listed on MSX","ns"],
  ["lst_voes","msx","listed on MSX","ns"],
  ["lst_suwp","msx","listed on MSX","ns"],
  ["lst_sspw","msx","listed on MSX","ns"],
  ["lst_spfi","msx","listed on MSX","ns"],
  ["lst_smnp","msx","listed on MSX","ns"],
  ["lst_rnss","msx","listed on MSX","ns"],
  ["lst_phpc","msx","listed on MSX","ns"],
  ["lst_mspw","msx","listed on MSX","ns"],
  ["lst_gmpi","msx","listed on MSX","ns"],
  ["lst_nbob","msx","listed on MSX","ns"],
  ["lst_ocai","msx","listed on MSX","ns"],
  ["lst_oeio","msx","listed on MSX","ns"],
  ["lst_ones","msx","listed on MSX","ns"],
  ["lst_ooms","msx","listed on MSX","ns"],
  ["lst_ouic","msx","listed on MSX","ns"],
  ["lst_aaic","msx","listed on MSX","ns"],
  ["lst_mhas","msx","listed on MSX","ns"],
  ["lst_ocoi","msx","listed on MSX","ns"],
  ["lst_ords_om","msx","listed on MSX","ns"],
  ["lst_ords_om","ooredoo","55%-owned by Ooredoo Q.P.S.C. (Qatar)","v"],
  ["lst_sihc","msx","listed on MSX","ns"],
  ["lst_brde","msx","listed on MSX","ns"],
  ["lst_abrj","msx","listed on MSX","ns"],
  ["lst_oqgn","msx","listed on MSX","ns"],
  ["lst_oqep","msx","listed on MSX","ns"],
  ["lst_oqbi","msx","listed on MSX","ns"],
  ["lst_cmii","msx","listed on MSX","ns"],
  ["lst_aact","msx","listed on MSX","ns"],
  ["lst_abob","msx","listed on MSX","ns"],
  ["lst_afai","msx","listed on MSX","ns"],
  ["lst_afic","msx","listed on MSX","ns"],
  ["lst_dtcs","msx","listed on MSX","ns"],
  ["lst_ghos","msx","listed on MSX","ns"],
  ["lst_hmci","msx","listed on MSX","ns"],
  ["lst_mcti","msx","listed on MSX","ns"],
  ["lst_nbii","msx","listed on MSX","ns"],
  ["lst_nred","msx","listed on MSX","ns"],
  ["lst_occi","msx","listed on MSX","ns"],
  ["lst_sahs","msx","listed on MSX","ns"],
  ["lst_amii","msx","listed on MSX","ns"],
  ["lst_bacs","msx","listed on MSX","ns"],
  ["lst_dbci","msx","listed on MSX","ns"],
  ["lst_dfin","msx","listed on MSX","ns"],
  ["lst_dgen","msx","listed on MSX","ns"],
  ["lst_dics","msx","listed on MSX","ns"],
  ["lst_gecs","msx","listed on MSX","ns"],
  ["lst_gici","msx","listed on MSX","ns"],
  ["lst_ubar","msx","listed on MSX","ns"],
  ["lst_tfci","msx","listed on MSX","ns"],
  ["lst_taoi","msx","listed on MSX","ns"],
  ["lst_spsi","msx","listed on MSX","ns"],
  ["lst_shrq","msx","listed on MSX","ns"],
  ["lst_shps","msx","listed on MSX","ns"],
  ["lst_sfmi","msx","listed on MSX","ns"],
  ["lst_mcde","msx","listed on MSX","ns"],
  ["lst_mgmc","msx","listed on MSX","ns"],
  ["lst_mtmi","msx","listed on MSX","ns"],
  ["lst_ndti","msx","listed on MSX","ns"],
  ["lst_liva","msx","listed on MSX","ns"],
  ["lst_oeti","msx","listed on MSX","ns"],
  ["lst_opci","msx","listed on MSX","ns"],
  ["lst_oqic","msx","listed on MSX","ns"],
  ["lst_orci","msx","listed on MSX","ns"],
  ["lst_somp","msx","listed on MSX","ns"],
  ["lst_nfci","msx","listed on MSX","ns"],
  ["lst_amci","msx","listed on MSX","ns"],
  ["lst_mfci","msx","listed on MSX","ns"],
  ["lst_ngci","msx","listed on MSX","ns"],
  ["lst_ochl","msx","listed on MSX","ns"],
  ["lst_oab","msx","listed on MSX","ns"],
  ["lst_oric","msx","listed on MSX","ns"],
  ["lst_omif","msx","listed on MSX","ns"],
  ["edo","oia","OIA portfolio company (national energy holding)","ns"],
  ["oq_trading","oq","wholly owned subsidiary","v"],
  ["oq8","oq","50% joint venture","v"],
  ["oq_rpi","oq","wholly owned subsidiary","v"],
  ["asyad_shipping","asyad","subsidiary (shipping)","v"],
  ["asyad_ports","asyad","subsidiary (Sohar/Duqm/Salalah ports)","v"],
  ["asyad_drydock","asyad","subsidiary (formerly Oman Drydock Company)","v"],
  ["asyad_express","asyad","subsidiary (formerly Oman Post)","v"],
  ["nama_distribution","nama","subsidiary","ns"],
  ["nama_pwp","nama","subsidiary","ns"],
  ["oetc","nama","subsidiary","ns"],
  ["nitaj","oia","OIA food-sector arm (merging with FDO into Oman Food Capital)","v"],
  ["fdo","oia","OIA subsidiary","v"],
  ["mdo","oia","majority owned by OIA","ns"],
  ["oman_broadband","ithca","wholly owned subsidiary","v"],
  ["oman_airports","oia","government company affiliated with OIA","v"],
  ["be_ah","oia","wholly government owned under OIA","v"],
  ["lst_oqep","oq","75% owned listed subsidiary","v"],
  ["lst_oqbi","oq","51% owned listed subsidiary","v"],
  ["lst_ooms","oq","49% owned","v"],
  ["lst_abrj","oq","51% owned subsidiary","v"],
  ["hydrom","edo","wholly owned subsidiary (green hydrogen)","v"],
  ["pdo","edo","60% government-owned via EDO","v"],
  ["omanflour","nitaj","portfolio company of Nitaj","v"],
  ["al_mazunah_fz","opaz","regulatory oversight","v"],
  ["mazoon_dairy","oia","subsidiary (via Oman Food Capital)","v"],
  ["al_bashayer_meat","oia","subsidiary (via Oman Food Capital / Nitaj)","v"],
  ["al_namaa_poultry","oia","subsidiary (via Oman Food Capital / Nitaj)","v"],
  ["al_murooj_dairy","oia","subsidiary (via Oman Food Capital / Nitaj)","v"],
  ["national_feed","oia","subsidiary (via Oman Food Capital / Nitaj)","v"],
  ["nakheel_oman_dev","oia","subsidiary (via Oman Food Capital / Nitaj)","v"],
  ["natl_vet_vaccines","oia","subsidiary (via Oman Food Capital / Nitaj)","v"],
  ["lst_omif","oia","50% joint-venture stake (via OQ)","v"],
  ["madayn","opaz","affiliated under (transferred from MoCIIP in 2022)","ns"],
  ["sur_industrial_city","madayn","industrial zone operated by","ns"],
  ["mol","com_om","cabinet ministry","ns"],
  ["oman_tower","ithca","subsidiary","v"],
  ["sct","ithca","subsidiary","v"],
  ["oman_tech_fund","ithca","subsidiary","v"],
  ["caa_oman","mtcit_om","aviation regulator","ns"],
  ["royalhosp","moh_om","under","v"],
  ["ocec","oia","subsidiary (via OMRAN Group)","ns"],
  ["oman_sail","oia","subsidiary (via OMRAN Group)","ns"],
  ["natl_omani_hosp","oia","subsidiary (via OMRAN Group)","ns"],
  ["salalah_free_zone","oia","subsidiary (via Asyad Group)","ns"],
  ["marsa_lng","oq","JV between OQ Alternative Energy and TotalEnergies (FID 2023) — LNG bunkering facility at Port of Sohar","ns"],
  ["khoula_hospital","moh_om","Ministry of Health hospital (national trauma/referral centre)","ns"],
  ["pld_space","oia","portfolio","ns"],
  ["raysut_ind_city","madayn","industrial zone operated by","ns"],
  ["future_fund_oman","oia","dedicated OMR 2bn (~$5.2bn) investment portfolio of OIA launched Jan 2024 to co-fund strategic projects; unveiled a new package of 105 projects worth $1.74bn in July 2026 (incl. flagship Orion Solar in Sohar Freezone)","v"],
  ["oman_jordan_inv","oia","50/50 joint venture with Jordan's Social Security Investment Fund, est. July 2026 with RO 38.5m (~$100m) capital, targeting telecom/IT, agri-food, energy, mining, tourism and logistics","v"],
  ["mohup_oman","com_om","ministry of","v"],
  ["moafwr","com_om","ministry of","v"],
  ["rop","omgov","security body reporting directly to the Sultan","v"],
  ["moinfo_oman","com_om","ministry of","v"],
  ["mjla","com_om","ministry of","v"],
  ["mara_oman","com_om","ministry of","v"],
  ["riyada","com_om","public authority","v"],
  ["mawarid_green","oq","subsidiary of (via O-Green platform, OQ Alternative Energy JV)","ns"],
  ["owwc","apsr_oman","regulated by","v"],
  ["sqcccrc","moh_om","government cancer referral and research centre established under state directives","ns"],
  ["otech","omantel","subsidiary","v"],
  ["mocsy","com_om","ministry of","v"],
  ["hafeet_rail","asyad","JV (with Etihad Rail","ns"],
  ["khazaen_dry_port","asyad","JV (50% via Marafi)","ns"],
  ["univ_medical_city","moh_om","reports to; absorbed Sultan Qaboos University Hospital, SQ Comprehensive Cancer Care & Research Centre and the Oman National Centre for Haematology & Marrow Transplantation under Royal Decree 11/2024","v"],
  ["al_nahdha_hospital","moh_om","Ministry of Health hospital","v"],
  ["al_masarra_hospital","moh_om","Ministry of Health hospital (sole national psychiatric hospital; renamed from Ibn Sina Hospital in 2013)","v"],
  ["vision_2040_unit","com_om","subordinate unit established by Royal Decree 100/2020","v"],
  ["imco","natl_univ_sci","constituent maritime college (branded NUST-IMCO)","ns"],
  ["oman_rail","asyad","subsidiary","v"],
  ["infoline","omantel","subsidiary","v"],
  ["fincorp","lst_oeio","subsidiary","ns"],
  ["al_wadi_al","madayn","industrial zone operated by","ns"],
  ["univ_medical_city","squ","operated by (teaching hospital on SQU campus)","v"],
  ["oman_endowment_fdn","mara_oman","reports to","v"],
  ["royal_acad_mgmt","omgov","board chaired by Diwan of Royal Court","v"],
  ["natl_fund_emerg","mof_om","established within","v"],
  ["mwasalat","asyad","subsidiary of","v"],
  ["dgsm","moci_om","directorate of","v"],
  ["hp_sohar","asyad","JV, Rakiza/OIA ~31%","v"],
  ["ligentia","asyad","subsidiary","v"],
  ["zubair_automotive","zubair","flagship operating company","ns"],
  ["carillion_alawi","zawawi","Zawawi Group facilities/construction joint-venture company (formerly Wimpey Alawi, then Tarmac Alawi)","v"],
  ["zawawi_minerals","zawawi","Zawawi Group portfolio company (minerals)","v"],
  ["oman_catering","zawawi","Zawawi Group food & hospitality portfolio company","v"],
  ["muscat_pharmacy","zawawi","Zawawi Group healthcare-distribution portfolio company","v"],
  ["lbh_zawawi_shipping","zawawi","Zawawi Group shipping & logistics portfolio company","v"],
  ["lst_sahs","zawawi","Zawawi Group hospitality company listed on the Muscat Securities Market since 2000; builds/operates PDO contractor accommodation","v"],
  ["topaz_energy","lst_rnss","wholly-owned subsidiary","ns"],
  ["takamul_invest","oq","wholly-owned subsidiary","ns"],
  ["lst_omif","oq","50% shareholder / joint venture partner","v"],
  ["national_ferries","asyad","principal subsidiary of Asyad Group per 2025 results reporting","ns"],
  ["oq_alt_energy","oq","wholly-owned OQ Group subsidiary; Oman's designated national champion for renewable energy","ns"],
  ["ocs_infotech","zubair","digitization/IT arm of The Zubair Corporation","ns"],
  ["abq_education","zubair","education arm of The Zubair Corporation (operates three international schools in Oman)","ns"],
  ["ria_oman","com_om","regulated_by","v"],
  ["govt_comm_centre","com_om","communications body under","ns"],
];

const FAMILY = [
  ["haitham","theyazin","father–son"],
  ["haitham","shihab","brothers"],
  ["haitham","fahd","kin (Al Said)"],
];

const AKA = {
  tender_board:["Tender Board","Secretariat General of the Tender Board"],
  pacp:["Public Authority for Consumer Protection", "PACP"],
  nitaj:["Nitaj","Oman Food Investment Holding Company"],
  haitham:["Sultan Haitham"],
  badr_fm:["Badr Albusaidi","Badr al-Busaidi"],
  oia:["Oman Investment Authority"],
  oq:["OQ"],
  pdo:["Petroleum Development Oman"],
  alhadhrami_pdo:["Aflah Al Hadhrami"],
  almusalmi_cbo:["Ahmed Al Musalmi"],
  oq_trading:["OQT"],
  oq8:["Duqm Refinery"],
  asyad_drydock:["Oman Drydock Company"],
  asyad_express:["Oman Post"],
  nama_pwp:["OPWP"],
  oetc:["Oman Grid"],
  nitaj:["OFIC"],
  oman_airports:["OAMC","Muscat International Airport","Muscat Airport","Salalah Airport"],
  fsa_oman:["Capital Market Authority"],
  tra_oman:["TRA","Telecommunications Regulatory Authority"],
  apsr_oman:["APSR","Authority for Electricity and Water Regulation"],
  mohsin_haider_darwish:["MHD"],
  al_mazunah_fz:["Al-Mazyunah Free Zone"],
  port_of_duqm:["PDC"],
  al_bashayer_meat:["Al Bashayer Red Meat"],
  madayn:["PEIE","Public Establishment for Industrial Estates"],
  environment_auth:["Ministry of Environment and Climate Affairs"],
  mol:["Ministry of Manpower"],
  oman_tower:["OTC"],
  sct:["Space Communication Technologies SPC"],
  oman_tech_fund:["OTF"],
  spf:["PASI"],
  majlis_a_shura:["Shura Council"],
  state_council:["Majlis Al Dawla"],
  caa_oman:["PACA","Public Authority for Civil Aviation"],
  al_hassan_eng:["AHEC"],
  mustafa_sultan_ent:["Mustafa Sultan Group"],
  oman_news_agency:["ONA"],
  salalah_free_zone:["SFZC"],
  dhofar_university:["DU"],
  sohar_university:["SU"],
  oman_radio_tv:["PART","Oman TV"],
  ubhar_capital:["U Capital"],
  muscat_media:["MMG","Times of Oman","Al Shabiba"],
  univ_of_buraimi:["UoB","University of Al Buraimi"],
  a_sharqiyah_univ:["ASU"],
  aster_al_raffah:["Al Raffah Hospital","Aster Al Raffah Multispecialty Hospital"],
  mcbs_oman:["MCBS"],
  cbfs_oman:["CBFS"],
  oman_msc:["MSC"],
  jindal_shadeed:["Jindal Steel Oman","JSIS"],
  cdaa:["Public Authority for Civil Defence and Ambulance"],
  oman_observer:["OEPPA"],
  univ_of_nizwa:["UoN"],
  insead:["European Institute of Business Administration"],
  tax_authority_oman:["OTA"],
  pam_oman:["PAM"],
  future_fund_oman:["FFO"],
  oman_jordan_inv:["Jordanian-Omani Investment Company","Jordan Oman Investment Company"],
  mohup_oman:["MoHUP"],
  moafwr:["Ministry of Agriculture and Fisheries Wealth","MAFWR"],
  rop:["Inspector General of Police and Customs"],
  moinfo_oman:["MoInfo"],
  mjla:["Ministry of Justice","Ministry of Legal Affairs"],
  mara_oman:["MARA","Ministry of Awqaf and Religious Affairs","Ministry of Awqaf and Islamic Affairs"],
  riyada:["SME Development Authority"],
  raysut_cement:["Raysut Cement Company SAOG"],
  mawarid_green:["O-Green","Mawarid Turbine"],
  owwc:["OWWSC","Diam","Haya Water","Oman Water and Wastewater Services Company"],
  otech:["Oman Data Park","ODP"],
  public_prosecution:["Office of the Attorney General","Attorney General's Office"],
  supreme_jud_council:["SJC"],
  nraa:["National Records and Archive Authority"],
  hafeet_rail:["https://www.omanobserver.om/article/1153201/oman/transport/preparations-underway-to-start-hafeet-rail-construction-ceo"],
  khazaen_dry_port:["KDP"],
  natl_univ_sci:["NU"],
  middle_east_college:["MEC"],
  univ_medical_city:["Sultan Qaboos University Hospital","SQUH","Medical University City"],
  al_masarra_hospital:["Ibn Sina Hospital"],
  vision_2040_unit:["Oman Vision 2040 Implementation Support and Follow-up Unit"],
  omani_econ_assoc:["OEA"],
  imco:["NUST-IMCO"],
  oman_rail:["ORC"],
  fincorp:["FINC"],
  armed_forces_hosp:["SAF Hospital"],
  ifc_oman:["OIFC"],
  ohrc:["National Human Rights Commission"],
  state_audit_inst:["SAI"],
  oman_endowment_fdn:["OEF","Omani Waqf Establishment"],
  royal_acad_mgmt:["RAM"],
  natl_fund_emerg:["NFE"],
  mwasalat:["ONTC","Oman National Transport Company"],
  natl_training_fund:["NTF"],
  sharakah:["Fund for Development of Youth Projects"],
  oman_housing_bank:["OHB"],
  royal_opera_house:["ROHM"],
  mod_oman:["MoD"],
  hp_sohar:["Oman International Container Terminal","OICT"],
  oaaaqa:["Oman Academic Accreditation Authority","OAAA"],
  ncfi_oman:["NCFI"],
  zubair_automotive:["ZAG"],
  bahwan_cybertek:["BCT","BCT Digital"],
  lbh_zawawi_shipping:["LBH Zawawi"],
  fsci_oman:["FSCI"],
  topaz_energy:["Topaz"],
  takamul_invest:["Takamul"],
  national_ferries:["NFC"],
  oq_alt_energy:["OQAE"],
  ria_oman:["RIA"],
  numa_health:["NMC Oman"],
  assarain:["Assarain Group of Cos."],
  al_tasnim:["Al Tasnim Enterprises LLC"],
  al_hashar:["Al Hashar Automotive","Al Hashar Automotive Group"],
  al_naba:["Al Naba Services","Al Naba Group"],
  shanfari:["Shanfari & Partners","Shanfari Group of Cos."],
  al_khonji:["Al-Khonji Group of Companies"],
  national_trading:["NTC","National Trading & Projects Co"],
  al_madina_real:["Al Madina Real Estate Company"],
  al_bahja:["Albahja Group"],
  kunooz_oman:["Kunooz Oman Holdings"],
  oman_cancer_assoc:["OCA"],
};
