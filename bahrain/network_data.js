/* ================================================================
   BAHRAIN POWER NETWORK — DATASET (V1 backbone)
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
  {id:"bhgov",     n:"Royal Court of Bahrain (Al Khalifa)", s:"gov", t:0, p:100, short:"Royal Court"},
  {id:"cabinet_bh", n:"Cabinet of Bahrain",           s:"gov", t:0, p:90, short:"Cabinet"},
  {id:"mofin_bh",  n:"Ministry of Finance & National Economy", s:"gov", t:1, p:82, short:"MoF"},
  {id:"mofa_bh",   n:"Ministry of Foreign Affairs",   s:"gov", t:1, p:78, short:"MoFA"},
  {id:"moi_bh",    n:"Ministry of Interior",          s:"gov", t:1, p:82, short:"MoI"},
  {id:"moic_bh",   n:"Ministry of Industry & Commerce", s:"gov", t:1, p:74, short:"MoIC"},
  {id:"mtt_bh",    n:"Ministry of Transportation & Telecommunications", s:"gov", t:1, p:70, short:"MTT"},
  {id:"moo_bh",    n:"Ministry of Oil & Environment",  s:"energy", t:1, p:76, short:"MoO"},
  {id:"moh_bh",    n:"Ministry of Housing & Urban Planning", s:"gov", t:1, p:66, short:"MoH"},
  {id:"cbb",       n:"Central Bank of Bahrain",       s:"finance", t:1, p:80, short:"CBB"},
  {id:"edb",       n:"Bahrain Economic Development Board", s:"gov", t:1, p:76, short:"EDB"},
  {id:"mumtalakat", n:"Mumtalakat (sovereign fund)",  s:"sovereign", t:1, p:84, short:"Mumtalakat"},
  {id:"bapco",     n:"Bapco Energies",                s:"energy", t:1, p:78, short:"Bapco"},
  {id:"alba",      n:"Aluminium Bahrain (Alba)",      s:"materials", t:1, p:72, short:"Alba"},
  {id:"beyon",     n:"Beyon (Batelco Group)",         s:"comm", t:1, p:70, short:"Beyon"},
  {id:"gulfair",   n:"Gulf Air Group",                s:"industry", t:1, p:70, short:"Gulf Air"},
  {id:"investcorp", n:"Investcorp",                   s:"finance", t:1, p:76, short:"Investcorp"},
  {id:"gfh",       n:"GFH Bank B.S.C.",           s:"finance", t:2, p:64, short:"GFH"},
  {id:"abc",       n:"Bank ABC",                      s:"finance", t:2, p:64, short:"Bank ABC"},
  {id:"nbb",       n:"National Bank of Bahrain",      s:"finance", t:2, p:64, short:"NBB"},
  {id:"bic",       n:"Bahrain International Circuit (F1)", s:"consumer_disc", t:2, p:64, short:"BIC"},
  {id:"bfb",       n:"Bahrain FinTech Bay",           s:"tech", t:2, p:56, short:"FinTech Bay"},
  {id:"bhb",       n:"Bahrain Bourse",                s:"finance", t:2, p:64, short:"Bahrain Bourse"},
  {id:"bmmi",      n:"BMMI Group",                    s:"consumer_stap", t:2, p:58, short:"BMMI"},
  {id:"amh",       n:"American Mission Hospital",     s:"health", t:2, p:56, short:"AMH"},
  {id:"ewa_bh",    n:"Electricity & Water Authority", s:"utilities", t:1, p:66, short:"EWA"},
  {id:"edamah",    n:"Edamah (Bahrain Real Estate)",  s:"realestate", t:2, p:60, short:"Edamah"},
  {id:"kanoo",     n:"Yusuf bin Ahmed Kanoo Group",   s:"conglomerate", t:3, p:64, short:"Kanoo"},
  {id:"alzayani",  n:"Al Zayani Investments",         s:"conglomerate", t:3, p:60, short:"Al Zayani"},
  {id:"fakhro",    n:"Fakhro Group",                  s:"conglomerate", t:3, p:56, short:"Fakhro"},
  {id:"lst_kfh", n:"Kuwait Finance House K.S.C.P.", s:"finance", t:2, p:70, short:"KFH"},
  {id:"lst_bbk", n:"Bank of Bahrain and Kuwait B.S.C.", s:"finance", t:2, p:63, short:"BBK"},
  {id:"lst_salam", n:"Al Salam Bank B.S.C.", s:"finance", t:2, p:68, short:"Al Salam Bank"},
  {id:"lst_ugh", n:"United Gulf Holding Company B.S.C.", s:"finance", t:2, p:56, short:"UGH"},
  {id:"lst_ghg", n:"Gulf Hotels Group B.S.C.", s:"consumer_disc", t:2, p:58, short:"GHG"},
  {id:"lst_apmtb", n:"APM Terminals Bahrain B.S.C.", s:"industry", t:2, p:62, short:"APMTB"},
  {id:"lst_khaleeji", n:"Khaleeji Bank B.S.C.", s:"finance", t:2, p:56, short:"Khaleeji Bank"},
  {id:"lst_bisb", n:"Bahrain Islamic Bank B.S.C.", s:"finance", t:2, p:60, short:"BISB"},
  {id:"lst_arig", n:"Arab Insurance Group B.S.C.", s:"finance", t:2, p:58, short:"ARIG"},
  {id:"lst_solid", n:"Solidarity Bahrain B.S.C.", s:"finance", t:2, p:66, short:"Solidarity Bahrain"},
  {id:"lst_bkic", n:"Bahrain Kuwait Insurance Company B.S.C.", s:"finance", t:2, p:58, short:"BKIC"},
  {id:"lst_bnh", n:"Bahrain National Holding Company B.S.C.", s:"finance", t:2, p:64, short:"BNH"},
  {id:"lst_seef", n:"Seef Properties B.S.C.", s:"realestate", t:2, p:58, short:"Seef Properties"},
  {id:"lst_dutyf", n:"Bahrain Duty Free Shop Complex B.S.C.", s:"consumer_disc", t:2, p:56, short:"DUTYF"},
  {id:"lst_bcfc", n:"Bahrain Commercial Facilities Company B.S.C.", s:"finance", t:2, p:58, short:"BCFC"},
  {id:"lst_zainbh", n:"Zain Bahrain B.S.C.", s:"comm", t:2, p:62, short:"Zain Bahrain"},
  {id:"lst_inovest", n:"Inovest B.S.C.", s:"finance", t:2, p:54, short:"Inovest"},
  {id:"lst_esterad", n:"Esterad Investment Company B.S.C.", s:"finance", t:2, p:55, short:"ESTERAD"},
  {id:"lst_nhotel", n:"National Hotels Company B.S.C.", s:"consumer_disc", t:2, p:53, short:"NHOTEL"},
  {id:"lst_ithmr", n:"Ithmaar Holding B.S.C.", s:"finance", t:2, p:62, short:"Ithmaar"},
  {id:"lst_basrec", n:"The Bahrain Ship Repairing and Engineering Company B.S.C.", s:"industry", t:2, p:50, short:"BASREC"},
  {id:"lst_trafco", n:"Trafco Group B.S.C.", s:"consumer_stap", t:2, p:57, short:"Trafco Group"},
  {id:"lst_cpark", n:"Bahrain Car Parks Company (Amakin) B.S.C.", s:"industry", t:2, p:50, short:"CPARK"},
  {id:"lst_cineco", n:"Bahrain Cinema Company B.S.C.", s:"consumer_disc", t:2, p:50, short:"CINECO"},
  {id:"lst_bfm", n:"Bahrain Flour Mills Company B.S.C.", s:"consumer_stap", t:2, p:56, short:"BFM"},
  {id:"lst_silah", n:"Silah Gulf B.S.C. Closed", s:"industry", t:2, p:56, short:"SILAH"},
  {id:"lst_ugic", n:"United Gulf Investment Corporation B.S.C.", s:"finance", t:2, p:55, short:"UGIC"},
  {id:"lst_poltry", n:"Delmon Poultry Company B.S.C.", s:"consumer_stap", t:2, p:50, short:"POLTRY"},
  {id:"lst_family", n:"Bahrain Family Leisure Company B.S.C.", s:"consumer_disc", t:2, p:50, short:"FAMILY"},
  {id:"lst_nass", n:"Nass Corporation B.S.C.", s:"industry", t:2, p:58, short:"NASS"},
  {id:"lst_ebrit", n:"Eskan Bank Realty Income Trust", s:"realestate", t:2, p:50, short:"EBRIT"},
  {id:"lst_abraaj", n:"Al Abraaj Restaurants Group B.S.C.", s:"consumer_disc", t:2, p:50, short:"ABRAAJ"},
  {id:"lst_barka", n:"Al Baraka Banking Group B.S.C.", s:"finance", t:2, p:66, short:"Al Baraka"},
  {id:"bahrain_airport", n:"Bahrain Airport Company", s:"industry", t:2, p:64, short:"Bahrain Airport Co"},
  {id:"bahrain_golf_course", n:"Bahrain International Golf Course Company", s:"consumer_disc", t:3, p:52, short:"Bahrain Golf Course"},
  {id:"garmco", n:"Gulf Aluminium Rolling Mill Company", s:"materials", t:3, p:58, short:"GARMCO"},
  {id:"amana_healthcare", n:"Amana Healthcare Bahrain", s:"health", t:3, p:54, short:"Amana Healthcare"},
  {id:"array_innovation", n:"ARRAY Innovation", s:"tech", t:3, p:52, short:"ARRAY Innovation"},
  {id:"gulf_cryo", n:"Gulf Cryo", s:"materials", t:3, p:54, short:"Gulf Cryo"},
  {id:"premo", n:"Premo Group", s:"industry", t:3, p:52, short:"Premo Group"},
  {id:"ghitha_bahrain", n:"Bahrain Food Holding Company (Ghitha)", s:"consumer_stap", t:3, p:54, short:"Ghitha Bahrain"},
  {id:"danat", n:"Bahrain Institute for Pearls and Gemstones (DANAT)", s:"consumer_disc", t:3, p:52, short:"DANAT"},
  {id:"radio_bahrain", n:"Radio Bahrain", s:"comm", t:3, p:52, short:"Radio Bahrain"},
  {id:"al_dana_theatre", n:"Beyon Al Dana Amphitheatre", s:"consumer_disc", t:3, p:52, short:"Al Dana Theatre"},
  {id:"arcapita", n:"Arcapita", s:"finance", t:2, p:60, short:"Arcapita"},
  {id:"gib", n:"Gulf International Bank", s:"finance", t:2, p:64, short:"GIB"},
  {id:"bapco_refining", n:"Bapco Refining", s:"energy", t:2, p:68, short:"Bapco Refining"},
  {id:"bapco_upstream", n:"Bapco Upstream", s:"energy", t:2, p:66, short:"Bapco Upstream"},
  {id:"bapco_gas", n:"Bapco Gas", s:"energy", t:2, p:64, short:"Bapco Gas"},
  {id:"gpic", n:"Gulf Petrochemical Industries Company", s:"materials", t:2, p:62, short:"GPIC"},
  {id:"asry", n:"Arab Shipbuilding and Repair Yard", s:"industry", t:2, p:60, short:"ASRY"},
  {id:"tamkeen", n:"Labour Fund (Tamkeen)", s:"gov", t:2, p:66, short:"Tamkeen"},
  {id:"slrb", n:"Survey and Land Registration Bureau", s:"gov", t:2, p:60, short:"SLRB"},
  {id:"iga", n:"Information & eGovernment Authority", s:"gov", t:2, p:62, short:"iGA"},
  {id:"bapco_tazweed", n:"Bapco Tazweed", s:"energy", t:3, p:56, short:"Bapco Tazweed"},
  {id:"bapco_air_fueling", n:"Bapco Air Fueling", s:"energy", t:3, p:54, short:"Bapco Air Fueling"},
  {id:"beventures", n:"BeVentures", s:"tech", t:3, p:52, short:"BeVentures"},
  {id:"bxt_trading", n:"BxT Trading", s:"energy", t:3, p:56, short:"BxT Trading"},
  {id:"bahrain_lng", n:"Bahrain LNG", s:"energy", t:2, p:60, short:"Bahrain LNG"},
  {id:"almoayyed_sons", n:"Y.K. Almoayyed & Sons", s:"conglomerate", t:3, p:57, short:"Almoayyed & Sons"},
  {id:"sico_bank", n:"SICO Bank", s:"finance", t:2, p:60, short:"SICO Bank"},
  {id:"united_gulf_bank", n:"United Gulf Bank B.S.C.(c)", s:"finance", t:2, p:58, short:"United Gulf Bank"},
  {id:"general_poultry", n:"General Poultry Company", s:"consumer_stap", t:2, p:54, short:"General Poultry"},
  {id:"gheras", n:"Bahrain Agriculture Development Company", s:"consumer_stap", t:2, p:52, short:"Gheras"},
  {id:"beyon_money", n:"Beyon Money", s:"finance", t:3, p:54, short:"Beyon Money"},
  {id:"beyon_cyber", n:"Beyon Cyber", s:"tech", t:3, p:52, short:"Beyon Cyber"},
  {id:"king_hamad_univ", n:"King Hamad University Hospital", s:"health", t:2, p:60, short:"King Hamad Univ Hosp"},
  {id:"al_hilal", n:"Al Hilal Group", s:"comm", t:3, p:52, short:"Al Hilal Group"},
  {id:"derasat", n:"Bahrain Center for Strategic International and Energy Studies", s:"education", t:2, p:56, short:"Derasat"},
  {id:"beyon_solutions", n:"Beyon Solutions", s:"tech", t:3, p:56, short:"Beyon Solutions"},
  {id:"beyon_connect", n:"Beyon Connect", s:"tech", t:3, p:52, short:"Beyon Connect"},
  {id:"balexco", n:"Bahrain Aluminium Extrusion Co.", s:"materials", t:3, p:52, short:"Balexco"},
  {id:"ajm_kooheji", n:"AJM Kooheji Group", s:"conglomerate", t:3, p:54, short:"AJM Kooheji"},
  {id:"haji_hassan", n:"Haji Hassan Group", s:"materials", t:3, p:54, short:"Haji Hassan"},
  {id:"bdb", n:"Bahrain Development Bank", s:"finance", t:2, p:58, short:"BDB"},
  {id:"ama", n:"AMA Group (Ahmed Mansoor Al Aali)", s:"conglomerate", t:3, p:54, short:"AMA Group"},
  {id:"al_jishi", n:"Al-Jishi Corporation", s:"health", t:3, p:52, short:"Al-Jishi Corp"},
  {id:"arabian_gulf_univ", n:"Arabian Gulf University", s:"education", t:2, p:56, short:"Arabian Gulf Univ"},
  {id:"salmaniya_hospital", n:"Salmaniya Medical Complex", s:"health", t:2, p:60, short:"Salmaniya Hospital"},
  {id:"bahrain_news_agency", n:"Bahrain News Agency", s:"comm", t:2, p:54, short:"Bahrain News Agency"},
  {id:"gulf_aviation_acad", n:"Gulf Aviation Academy", s:"education", t:3, p:54, short:"Gulf Aviation Acad"},
  {id:"bahrain_airport_svcs", n:"Bahrain Airport Services", s:"industry", t:2, p:58, short:"Bahrain Airport Svcs"},
  {id:"gulf_handling", n:"Gulf Handling Company", s:"industry", t:3, p:54, short:"Gulf Handling Co"},
  {id:"ssp_bahrain", n:"SSP Bahrain", s:"consumer_disc", t:3, p:52, short:"SSP Bahrain"},
  {id:"hala_bahrain", n:"Hala Bahrain", s:"consumer_disc", t:3, p:52, short:"Hala Bahrain"},
  {id:"bac_jet_fuel", n:"BAC Jet Fuel Company", s:"energy", t:3, p:54, short:"BAC Jet Fuel Co"},
  {id:"rera_bahrain", n:"Real Estate Regulatory Authority (Bahrain)", s:"realestate", t:2, p:60, short:"RERA Bahrain"},
  {id:"tra_bahrain", n:"Telecommunications Regulatory Authority of Bahrain", s:"tech", t:2, p:62, short:"TRA Bahrain"},
  {id:"nhra_bahrain", n:"National Health Regulatory Authority (Bahrain)", s:"health", t:2, p:60, short:"NHRA Bahrain"},
  {id:"lmra_bahrain", n:"Labour Market Regulatory Authority (Bahrain)", s:"gov", t:2, p:62, short:"LMRA Bahrain"},
  {id:"bahrain_moh", n:"Ministry of Health (Bahrain)", s:"health", t:1, p:70, short:"Bahrain MoH"},
  {id:"bahrain_moe", n:"Ministry of Education (Bahrain)", s:"education", t:1, p:68, short:"Bahrain MoE"},
  {id:"bahrain_scw", n:"Supreme Council for Women (Bahrain)", s:"gov", t:2, p:58, short:"Bahrain SCW"},
  {id:"stc_bahrain", n:"stc Bahrain B.S.C.", s:"comm", t:2, p:58, short:"stc Bahrain"},
  {id:"bcci", n:"Bahrain Chamber of Commerce and Industry", s:"gov", t:2, p:54, short:"BCCI"},
  {id:"univ_of_bahrain", n:"University of Bahrain", s:"education", t:2, p:60, short:"Univ of Bahrain"},
  {id:"ahlia_university", n:"Ahlia University", s:"education", t:3, p:52, short:"Ahlia University"},
  {id:"rcsi_bahrain", n:"RCSI Medical University of Bahrain", s:"education", t:2, p:56, short:"RCSI Bahrain"},
  {id:"bibf", n:"Bahrain Institute of Banking and Finance", s:"education", t:3, p:54, short:"BIBF"},
  {id:"bahrain_spec_hosp", n:"Bahrain Specialist Hospital", s:"health", t:3, p:52, short:"Bahrain Spec. Hosp"},
  {id:"gulf_daily_news", n:"Gulf Daily News", s:"comm", t:3, p:52, short:"Gulf Daily News"},
  {id:"asb_capital", n:"ASB Capital", s:"finance", t:3, p:52, short:"ASB Capital"},
  {id:"sico_wealth", n:"SICO Wealth", s:"finance", t:2, p:54, short:"SICO Wealth"},
  {id:"bfc", n:"BFC Group Holdings", s:"finance", t:3, p:54, short:"BFC Group"},
  {id:"asu_bahrain", n:"Applied Science University", s:"education", t:2, p:54, short:"ASU Bahrain"},
  {id:"royal_univ_women", n:"Royal University for Women", s:"education", t:2, p:53, short:"Royal Univ Women"},
  {id:"kingdom_university", n:"Kingdom University", s:"education", t:2, p:53, short:"Kingdom University"},
  {id:"bahrain_polytechnic", n:"Bahrain Polytechnic", s:"education", t:2, p:57, short:"Bahrain Polytechnic"},
  {id:"ucb_bahrain", n:"University College of Bahrain", s:"education", t:3, p:51, short:"UCB Bahrain"},
  {id:"aleastur", n:"Aleastur (Asturiana de Aleaciones, S.A.)", s:"materials", t:3, p:54, short:"Aleastur"},
  {id:"shura_council", n:"Shura Council", s:"gov", t:1, p:70, short:"Shura Council"},
  {id:"council_of_reps", n:"Council of Representatives", s:"gov", t:1, p:70, short:"Council of Reps"},
  {id:"benefit", n:"BENEFIT (The Benefit Company)", s:"finance", t:2, p:62, short:"BENEFIT"},
  {id:"bdf_hospital", n:"Bahrain Defence Force Royal Medical Services", s:"health", t:2, p:56, short:"BDF Hospital"},
  {id:"insead", n:"INSEAD", s:"education", t:3, p:54, short:"INSEAD"},
  {id:"sio_bahrain", n:"Social Insurance Organisation", s:"finance", t:2, p:62, short:"SIO Bahrain"},
  {id:"csb_bahrain", n:"Civil Service Bureau", s:"gov", t:2, p:58, short:"CSB Bahrain"},
  {id:"btea", n:"Bahrain Tourism and Exhibitions Authority", s:"consumer_disc", t:2, p:58, short:"BTEA"},
  {id:"tarabut_gateway", n:"Tarabut Gateway", s:"tech", t:3, p:58, short:"Tarabut Gateway"},
  {id:"coinmena", n:"CoinMENA", s:"tech", t:3, p:56, short:"CoinMENA"},
  {id:"jalal_sons", n:"Mohammed Jalal & Sons Company W.L.L.", s:"conglomerate", t:3, p:56, short:"Jalal & Sons"},
  {id:"mclaren_racing", n:"McLaren Racing", s:"consumer_disc", t:1, p:68, short:"McLaren Racing"},
  {id:"bluefive_capital", n:"BlueFive Capital", s:"finance", t:2, p:58, short:"BlueFive Capital"},
  {id:"moj", n:"Ministry of Justice, Islamic Affairs and Endowments", s:"gov", t:1, p:68, short:"MoJ"},
  {id:"mol_bahrain", n:"Ministry of Labour", s:"gov", t:1, p:66, short:"MoL Bahrain"},
  {id:"mmaa", n:"Ministry of Municipalities Affairs and Agriculture", s:"gov", t:1, p:66, short:"MMAA"},
  {id:"moya_bahrain", n:"Ministry of Youth Affairs", s:"gov", t:2, p:58, short:"MoYA Bahrain"},
  {id:"iaa", n:"Information Affairs Authority", s:"gov", t:1, p:64, short:"IAA"},
  {id:"baca", n:"Bahrain Authority for Culture and Antiquities", s:"gov", t:2, p:58, short:"BACA"},
  {id:"nao_bahrain", n:"National Audit Office", s:"gov", t:1, p:64, short:"NAO Bahrain"},
  {id:"moca_bahrain", n:"Ministry of Cabinet Affairs", s:"gov", t:1, p:64, short:"MoCA Bahrain"},
  {id:"eskan_bank", n:"Eskan Bank", s:"finance", t:2, p:58, short:"Eskan Bank"},
  {id:"national_motor", n:"National Motor Company", s:"consumer_disc", t:3, p:52, short:"National Motor Co"},
  {id:"al_ayam_publishing", n:"Al Ayam Publishing Group", s:"comm", t:3, p:52, short:"Al Ayam Publishing"},
  {id:"racing_force", n:"Racing Force Group S.p.A.", s:"industry", t:3, p:54, short:"Racing Force"},
  {id:"sbpc", n:"Saudi Bahrain Pipeline Company", s:"energy", t:3, p:57, short:"SBPC"},
  {id:"nssa", n:"National Space Science Agency", s:"tech", t:2, p:54, short:"NSSA"},
  {id:"sce", n:"Supreme Council for Environment", s:"gov", t:1, p:60, short:"SCE"},
  {id:"kanoo_shipping", n:"Kanoo Shipping", s:"industry", t:3, p:58, short:"Kanoo Shipping"},
  {id:"kanoo_logistics", n:"Kanoo Logistics", s:"industry", t:3, p:56, short:"Kanoo Logistics"},
  {id:"kanoo_machinery", n:"Kanoo Machinery", s:"industry", t:3, p:55, short:"Kanoo Machinery"},
  {id:"kanoo_energy", n:"Kanoo Energy", s:"energy", t:3, p:56, short:"Kanoo Energy"},
  {id:"kanoo_property", n:"Kanoo Property", s:"realestate", t:3, p:54, short:"Kanoo Property"},
  {id:"kanoo_travel", n:"Kanoo Travel", s:"consumer_disc", t:3, p:54, short:"Kanoo Travel"},
  {id:"al_hawaj", n:"Yousuf A. Wahab Al Hawaj and Sons Co. WLL", s:"consumer_disc", t:3, p:52, short:"Al Hawaj Group"},
  {id:"brtc", n:"Bahrain Radio and Television Corporation", s:"comm", t:2, p:60, short:"BRTC"},
  {id:"akhbar_al_khaleej", n:"Akhbar Al Khaleej", s:"comm", t:3, p:54, short:"Akhbar Al Khaleej"},
  {id:"infracorp", n:"Infracorp B.S.C.(c)", s:"realestate", t:2, p:60, short:"Infracorp"},
  {id:"jawad", n:"Jawad Business Group", s:"consumer_disc", t:3, p:54, short:"Jawad Group"},
  {id:"yasira", n:"Yasira Financial Services", s:"finance", t:3, p:54, short:"Yasira"},
  {id:"shaikh_ibrahim_ctr", n:"Shaikh Ibrahim bin Mohammed Al Khalifa Center for Culture and Research", s:"gov", t:2, p:55, short:"Shaikh Ibrahim Ctr"},
  {id:"arc_wh", n:"Arab Regional Centre for World Heritage", s:"gov", t:3, p:54, short:"ARC-WH"},
  {id:"aubh", n:"American University of Bahrain", s:"education", t:3, p:52, short:"AUBH"},
  {id:"daily_tribune", n:"The Daily Tribune", s:"comm", t:3, p:51, short:"Daily Tribune"},
  {id:"synergy_shared_svcs", n:"Synergy Shared Services Company W.L.L.", s:"industry", t:2, p:56, short:"Synergy Shared Svcs"},
  {id:"singapore_gulf_bank", n:"Singapore Gulf Bank", s:"finance", t:2, p:56, short:"Singapore Gulf Bank"},
  {id:"areen_hospitality", n:"Areen Hospitality", s:"consumer_disc", t:2, p:54, short:"Areen Hospitality"},
  {id:"univ_of_tech", n:"University of Technology Bahrain", s:"education", t:2, p:56, short:"Univ of Tech Bahrain"},
  {id:"royal_bahrain_hosp", n:"Royal Bahrain Hospital", s:"health", t:3, p:52, short:"Royal Bahrain Hosp"},
  {id:"ibn_al_nafees", n:"Ibn Al-Nafees Hospital", s:"health", t:3, p:51, short:"Ibn Al-Nafees Hosp"},
  {id:"bipd", n:"Bahrain Institute for Political Development", s:"gov", t:2, p:55, short:"BIPD"},
  {id:"gulf_university", n:"Gulf University, Bahrain", s:"education", t:3, p:51, short:"Gulf University"},
  {id:"credimax", n:"CrediMax B.S.C.(c)", s:"finance", t:2, p:58, short:"CrediMax"},
  {id:"kfh_bahrain", n:"Kuwait Finance House – Bahrain B.S.C.(c)", s:"finance", t:2, p:62, short:"KFH Bahrain"},
  {id:"invita", n:"Invita W.L.L.", s:"industry", t:3, p:52, short:"Invita"},
  {id:"abc_islamic_bank", n:"ABC Islamic Bank (E.C.)", s:"finance", t:2, p:56, short:"ABC Islamic Bank"},
  {id:"min_social_dev", n:"Ministry of Social Development", s:"gov", t:1, p:62, short:"Min. Social Dev"},
  {id:"defence_affairs", n:"Ministry of Defence Affairs", s:"gov", t:1, p:66, short:"Defence Affairs"},
  {id:"judicial_council", n:"Supreme Judicial Council", s:"gov", t:1, p:64, short:"Judicial Council"},
  {id:"public_prosecution", n:"Public Prosecution", s:"gov", t:2, p:60, short:"Public Prosecution"},
  {id:"national_guard", n:"National Guard", s:"gov", t:1, p:66, short:"National Guard"},
  {id:"nihr", n:"National Institution for Human Rights", s:"gov", t:2, p:56, short:"NIHR"},
  {id:"gic", n:"Gulf Investment Corporation (GIC)", s:"finance", t:2, p:64, short:"GIC"},
  {id:"nbr", n:"National Bureau for Revenue", s:"gov", t:2, p:62, short:"NBR"},
  {id:"vcbank", n:"Venture Capital Bank B.S.C.(c)", s:"finance", t:3, p:52, short:"VCBank"},
  {id:"diyar_al_muharraq", n:"Diyar Al Muharraq W.L.L.", s:"realestate", t:2, p:60, short:"Diyar Al Muharraq"},
  {id:"takaful_intl", n:"Takaful International Company B.S.C.", s:"finance", t:2, p:56, short:"Takaful Intl"},
  {id:"blboc", n:"Bahrain Lube Base Oil Company", s:"energy", t:3, p:54, short:"BLBOC"},
  {id:"foulath", n:"Foulath Holding B.S.C.(c)", s:"materials", t:2, p:60, short:"Foulath Holding"},
  {id:"bahrain_steel", n:"Bahrain Steel", s:"materials", t:3, p:56, short:"Bahrain Steel"},
  {id:"sulb", n:"United Steel Company (SULB)", s:"materials", t:3, p:54, short:"SULB"},
  {id:"usco", n:"United Stainless Steel Company (USCO)", s:"materials", t:3, p:52, short:"USCO"},
  {id:"devmark", n:"Devmark Real Estate", s:"realestate", t:3, p:52, short:"Devmark"},
  {id:"miebach", n:"Miebach", s:"industry", t:3, p:52, short:"Miebach"},
  {id:"faysal_bank", n:"Faysal Bank Limited", s:"finance", t:2, p:62, short:"Faysal Bank"},
  {id:"gbcorp", n:"GBCORP B.S.C.(c)", s:"finance", t:2, p:56, short:"GBCORP"},
  {id:"al_areen", n:"Al Areen Holding Company B.S.C.", s:"realestate", t:2, p:54, short:"Al Areen Holding"},
  {id:"euro_motors", n:"Euro Motors Co. W.L.L.", s:"consumer_disc", t:3, p:54, short:"Euro Motors"},
  {id:"first_motors", n:"First Motors W.L.L.", s:"consumer_disc", t:3, p:52, short:"First Motors"},
  {id:"zayani_motors", n:"Zayani Motors", s:"consumer_disc", t:3, p:52, short:"Zayani Motors"},
  {id:"doo", n:"DOO", s:"tech", t:3, p:52, short:"DOO"},
  {id:"eazypay", n:"Eazy Financial Services (EazyPay)", s:"tech", t:2, p:60, short:"EazyPay"},
  {id:"rain", n:"Rain", s:"tech", t:2, p:60, short:"Rain"},
  {id:"nass_contracting", n:"Nass Contracting Co. W.L.L.", s:"industry", t:3, p:52, short:"Nass Contracting"},
  {id:"nass_mechanical", n:"Nass Mechanical Contracting W.L.L.", s:"industry", t:3, p:50, short:"Nass Mechanical"},
  {id:"nass_electrical", n:"Nass Electrical Contracting W.L.L.", s:"industry", t:3, p:50, short:"Nass Electrical"},
  {id:"nass_dredging", n:"Nass Dredging Company", s:"industry", t:3, p:52, short:"Nass Dredging"},
  {id:"al_baraka_islamic", n:"Al Baraka Islamic Bank B.S.C.", s:"finance", t:3, p:58, short:"Al Baraka Islamic"},
  {id:"midal_cables", n:"Midal Cables Limited", s:"materials", t:3, p:56, short:"Midal Cables"},
  {id:"gulf_closures", n:"Gulf Closures W.L.L.", s:"materials", t:3, p:50, short:"Gulf Closures"},
  {id:"alosra", n:"Alosra W.L.L.", s:"consumer_stap", t:3, p:52, short:"Alosra"},
  {id:"banader_hotels", n:"Banader Hotels Company B.S.C.", s:"consumer_disc", t:3, p:50, short:"Banader Hotels"},
  {id:"tanami_capital", n:"Tanami Capital", s:"finance", t:3, p:52, short:"Tanami Capital"},
  {id:"investcorp_fin_svcs", n:"Investcorp Financial Services B.S.C. (c)", s:"finance", t:3, p:54, short:"Investcorp Fin. Svcs"},
  {id:"dallah_albaraka_hldg", n:"Dallah Albaraka Holding Company", s:"finance", t:2, p:58, short:"Dallah Albaraka Hldg"},
  {id:"safa", n:"Safa", s:"tech", t:3, p:52, short:"Safa"},
  {id:"bh_maritime_hldg", n:"Bahrain Maritime Holding Company", s:"industry", t:2, p:58, short:"BH Maritime Hldg"},
  {id:"mazad", n:"Mazad", s:"consumer_disc", t:3, p:54, short:"Mazad"},
  {id:"masar", n:"Masar Group", s:"consumer_disc", t:3, p:54, short:"Masar Group"},
  {id:"al_dhaen_boats", n:"H. Al Dhaen Boats", s:"industry", t:3, p:52, short:"Al Dhaen Boats"},
  {id:"civil_aviation", n:"Civil Aviation Affairs", s:"gov", t:2, p:60, short:"Civil Aviation"},
  {id:"tender_board", n:"Bahrain Tender Board", s:"gov", t:2, p:62, short:"Tender Board"},
  {id:"youth_sports_cncl", n:"Supreme Council for Youth and Sports", s:"gov", t:1, p:68, short:"Youth & Sports Cncl"},
  {id:"npra", n:"Nationality, Passports and Residence Affairs", s:"gov", t:2, p:62, short:"NPRA"},
  {id:"capital_governorate", n:"Capital Governorate", s:"gov", t:2, p:58, short:"Capital Governorate"},
  {id:"muharraq_governorate", n:"Muharraq Governorate", s:"gov", t:2, p:55, short:"Muharraq Governorate"},
  {id:"islamic_affairs_cncl", n:"Supreme Council for Islamic Affairs", s:"gov", t:1, p:64, short:"Islamic Affairs Cncl"},
  {id:"traffic_directorate", n:"General Directorate of Traffic", s:"gov", t:3, p:52, short:"Traffic Directorate"},
  {id:"genl_sports_auth", n:"General Sports Authority", s:"gov", t:2, p:60, short:"Genl Sports Auth"},
  {id:"al_kindi_hospital", n:"Al Kindi Specialised Hospital", s:"health", t:3, p:52, short:"Al Kindi Hospital"},
  {id:"kimshealth_hosp", n:"KIMSHEALTH Hospital", s:"health", t:3, p:52, short:"KIMSHEALTH Hosp"},
];

const PEOPLE = [
  {id:"kinghamad", n:"King Hamad bin Isa Al Khalifa", t:0, p:100, s:"gov", roles:[
    ["judicial_council","Chairman (ex officio under the Judicial Authority Law)","board","v"],
    ["bhgov","King of Bahrain","political","v"]]},
  {id:"salman_cp", n:"Crown Prince Salman bin Hamad Al Khalifa", t:0, p:96, s:"gov", roles:[
    ["bhgov","Crown Prince","political","v"],
    ["cabinet_bh","Prime Minister","political","v"]],
    note:"Runs the government and the economic reform program; the operational center of the state."},
  {id:"nasser_bh", n:"Sheikh Nasser bin Hamad Al Khalifa", t:0, p:78, s:"energy", roles:[
    ["youth_sports_cncl","Chairman (until Dec 2026)","board","v","former:until Dec 2026"],
    ["bapco_gas","Chairman of the Board (Bapco Energies)","board","v"],
    ["bhgov","National Security Adviser (royal portfolios)","political","v"],
    ["bapco","Chairman","board","v"]]},
  {id:"khalid_bh", n:"Sheikh Khalid bin Hamad Al Khalifa", t:0, p:70, s:"consumer_disc", roles:[
    ["genl_sports_auth","Chairman / President","board","v"],
    ["youth_sports_cncl","Chairman (Dec 2026–, Royal Order No. 48/2026; previously First Deputy President)","board","ns"]]},
  {id:"salman_khalifa_fin", n:"Sheikh Salman bin Khalifa Al Khalifa", t:1, p:82, s:"finance", roles:[
    ["cabinet_bh","Minister of Finance and National Economy","executive","v"],
    ["bapco_gas","Board Member (Bapco Energies)","board","v"],
    ["bapco_refining","Deputy Chairman","board","v"],
    ["mofin_bh","Minister of Finance & National Economy","political","v"],
    ["mumtalakat","Chairman","board","v"]]},
  {id:"zayani_fm", n:"Dr. Abdullatif bin Rashid Al Zayani", t:1, p:78, s:"gov", roles:[
    ["mofa_bh","Minister of Foreign Affairs","political","v"]]},
  {id:"humaidan", n:"Khalid Humaidan", t:1, p:76, s:"finance", roles:[
    ["tra_bahrain","Board Member","board","v"],
    ["cbb","Governor","executive","v"]]},
  {id:"noor", n:"Noor bint Ali Alkhulaif", t:1, p:74, s:"gov", roles:[
    ["tamkeen","Board Member (Minister of Sustainable Development)","board","v"],
    ["cabinet_bh","Minister of Sustainable Development","political","v"],
    ["edb","Chief Executive","executive","v"]]},
  {id:"alardhi", n:"Mohammed Alardhi", t:1, p:76, s:"finance", roles:[
    ["investcorp","Executive Chairman","executive","v"]],
    note:"Omani ex-air force chief running the Gulf's best-known alternative asset manager from Bahrain."},
  {id:"baqali", n:"Ali Al Baqali", t:2, p:64, s:"materials", roles:[
    ["alba","CEO","executive","v"]]},
  {id:"salman_isa_bic", n:"Sheikh Salman bin Isa Al Khalifa", t:2, p:62, s:"consumer_disc", roles:[
    ["singapore_gulf_bank","Independent Director","board","ns"],
    ["benefit","Board Member","board","v"],
    ["bic","CEO","executive","v"]]},
  {id:"fawzi_kanoo", n:"Fawzi Ahmed Kanoo", t:2, p:60, s:"conglomerate", roles:[
    ["lst_basrec","Chairman","board","v"],
    ["kanoo_logistics","Chairman, YBA Kanoo Group","board","v"],
    ["kanoo_shipping","Chairman, YBA Kanoo Group","board","v"],
    ["lst_ghg","Chairman of the Board of Directors","board","v"],
    ["kanoo","Chairman","board","v"]]},
  {id:"kvalseth", n:"Andrew Kvålseth", t:2, p:68, s:"comm", roles:[
    ["beyon","Chief Executive Officer","executive","v"]]},
  {id:"gauss_gulfair", n:"Martin Gauss", t:2, p:66, s:"industry", roles:[
    ["gulfair","Group Chief Executive Officer","executive","v"]]},
  {id:"kamal_ewa", n:"Eng. Kamal bin Ahmed Mohammed", t:1, p:74, s:"utilities", roles:[
    ["gulf_aviation_acad","Chairman","board","ns"],
    ["ewa_bh","President","executive","v"]]},
  {id:"alrayes_gfh", n:"Hisham Ahmed Al-Rayes", t:2, p:68, s:"finance", roles:[
    ["al_areen","Chairman","board","v"],
    ["infracorp","Chairman","board","v"],
    ["gfh","Group Chief Executive Officer","executive","v"]]},
  {id:"jennings_abc", n:"Paul Jennings", t:2, p:66, s:"finance", roles:[
    ["abc","Group Chief Executive Officer","executive","v"]]},
  {id:"usman_nbb", n:"Usman Ahmed", t:2, p:68, s:"finance", roles:[
    ["sico_bank","Executive Director","board","v"],
    ["nbb","Group Chief Executive Officer (until 31 Dec 2026; succeeded by Isa Hasan Maseeh from 1 Jan 2027, departing for Masraf Al Rayan GCEO)","executive","v"]]},
  {id:"almajed_edamah", n:"Khaled Abdulrahman Al Majed", t:2, p:60, s:"realestate", roles:[
    ["edamah","Chief Executive Officer","executive","v"]]},

  // ===== ADDED SEP 2026 — KEY MINISTRIES PREVIOUSLY MISSING FROM THE MAP =====
  {id:"rashid_moi_bh", n:"Lt. Gen. Sheikh Rashid bin Abdullah Al Khalifa", t:0, p:84, s:"gov", roles:[
    ["cabinet_bh","Minister of Interior","executive","v"],
    ["moi_bh","Minister of Interior","political","v"]],
    note:"Minister of Interior since 2004 — one of Bahrain's longest-serving ministers."},
  {id:"fakhro_moic", n:"H.E. Abdulla bin Adel Fakhro", t:1, p:70, s:"gov", roles:[
    ["fakhro","Managing Director (former)","executive","v"],
    ["moic_bh","Minister of Industry & Commerce","political","v"]],
    note:"In office since November 2022; from the Fakhro business family (McDonald's Bahrain franchise, GAC Bahrain)."},
  {id:"abdullah_mtt", n:"H.E. Dr. Shaikh Abdullah bin Ahmed Al Khalifa", t:1, p:70, s:"gov", roles:[
    ["derasat","Chairman of the Board of Trustees","board","v"],
    ["mtt_bh","Minister of Transportation & Telecommunications","political","v"]]},
  {id:"daina_oil", n:"H.E. Dr. Mohamed bin Mubarak bin Daina", t:1, p:74, s:"energy", roles:[
    ["sce","Chief Executive Officer","executive","v"],
    ["bapco_gas","Board Member (Bapco Energies)","board","v"],
    ["bapco_refining","Board Member","board","v"],
    ["gpic","Chairman of the Board","board","v"],
    ["moo_bh","Minister of Oil & Environment","political","v"]],
    note:"Also holds the title Special Envoy for Climate Affairs; Bahrain's lead voice at COP and other climate forums."},
  {id:"alromaihi_housing", n:"H.E. Aminah bint Ahmad Al Romaihi", t:1, p:64, s:"realestate", roles:[
    ["moh_bh","Minister of Housing & Urban Planning","political","v"]]},
  {id:"naji_mohamed_issa", n:"Naji Mohamed Issa Belgasem", t:2, p:62, s:"finance", roles:[
    ["abc","Chairman","board","v"]]},
  {id:"abdulaziz_fahad_alhudaibh", n:"Abdulaziz Fahad Alhudaibh", t:2, p:62, s:"finance", roles:[
    ["abc","Deputy Chairman","board","v"]]},
  {id:"amer_mohamed_karkar", n:"Amer Mohamed Karkar", t:2, p:52, s:"finance", roles:[
    ["abc","Board Member","board","v"]]},
  {id:"mohamed_hassadi", n:"Mohamed Hassadi", t:2, p:52, s:"finance", roles:[
    ["abc","Board Member","board","v"]]},
  {id:"edrees_ahmad", n:"Edrees Ahmad", t:2, p:52, s:"finance", roles:[
    ["abc","Board Member","board","v"]]},
  {id:"khalil_ibrahim_nooruddin", n:"Khalil Ibrahim Nooruddin", t:2, p:52, s:"finance", roles:[
    ["abc","Board Member","board","v"]]},
  {id:"dr_marouane_el", n:"Dr. Marouane El Abassi", t:2, p:52, s:"finance", roles:[
    ["abc","Board Member","board","v"]]},
  {id:"dr_ibrahim_eldanfour", n:"Dr. Ibrahim Eldanfour", t:2, p:52, s:"finance", roles:[
    ["abc","Board Member","board","v"]]},
  {id:"manaf_abdulaziz_al", n:"Manaf Abdulaziz Al Hajiri", t:2, p:52, s:"finance", roles:[
    ["abc","Board Member","board","v"]]},
  {id:"brendon_hopkins", n:"Brendon Hopkins", t:2, p:58, s:"finance", roles:[
    ["abc","Acting Group Chief Executive Officer (Feb–Aug 2026)","executive","v","former:until Aug 2026"]]},
  {id:"hala_ali_husain", n:"Hala Ali Husain Yateem", t:2, p:62, s:"finance", roles:[
    ["bibf","Board Member","board","v"],
    ["nbb","Chairwoman","board","v"]]},
  {id:"yusuf_abdulla_yusuf", n:"Yusuf Abdulla Yusuf Alireza", t:2, p:62, s:"finance", roles:[
    ["nbb","Vice Chairman","board","v"]]},
  {id:"rashed_bin_salman", n:"Rashed Bin Salman Mohamed Al Khalifa", t:2, p:52, s:"finance", roles:[
    ["nbb","Board Member","board","v"]]},
  {id:"rishi_kapoor", n:"Rishi Kapoor", t:2, p:52, s:"finance", roles:[
    ["nbb","Board Member","board","v"]]},
  {id:"vincent_van_den", n:"Vincent Van Den Boogert", t:2, p:52, s:"finance", roles:[
    ["nbb","Board Member","board","v"]]},
  {id:"dr_paul_david", n:"Dr. Paul David Pester", t:2, p:52, s:"finance", roles:[
    ["nbb","Board Member","board","v"]]},
  {id:"mohamed_farouk_almoayyed", n:"Mohamed Farouk Almoayyed", t:2, p:52, s:"finance", roles:[
    ["almoayyed_sons","Chairman of the Board","board","v"],
    ["nbb","Board Member","board","v"]]},
  {id:"ahmed_fawzi_kanoo", n:"Ahmed Fawzi Kanoo", t:2, p:52, s:"finance", roles:[
    ["nbb","Board Member","board","v"]]},
  {id:"abdulmohsen_rashed_alrashed", n:"Abdulmohsen Rashed Alrashed", t:2, p:62, s:"finance", roles:[
    ["gfh","Chairman","board","v"]]},
  {id:"ghazi_faisal_ebrahim", n:"Ghazi Faisal Ebrahim Alhajeri", t:2, p:62, s:"finance", roles:[
    ["gfh","Vice Chairman","board","v"]]},
  {id:"ali_murad", n:"Ali Murad", t:2, p:52, s:"finance", roles:[
    ["gfh","Board Member","board","v"]]},
  {id:"abdulla_jehad_alzain", n:"Abdulla Jehad AlZain", t:2, p:52, s:"finance", roles:[
    ["bapco_gas","Board Member (Bapco Energies)","board","v"],
    ["bapco_refining","Chairman","board","v"],
    ["gfh","Board Member","board","v"]]},
  {id:"darwish_abdulla_alketbi", n:"Darwish Abdulla AlKetbi", t:2, p:52, s:"finance", roles:[
    ["gfh","Board Member","board","v"]]},
  {id:"abdulaziz_abdulhamid_albassa", n:"Abdulaziz Abdulhamid AlBassam", t:2, p:52, s:"finance", roles:[
    ["gfh","Board Member","board","v"]]},
  {id:"salah_sharif", n:"Salah Sharif", t:2, p:58, s:"finance", roles:[
    ["infracorp","Director","board","v"],
    ["gfh","Chief Operating Officer","executive","v"]]},
  {id:"bhaskar_mehta", n:"Bhaskar Mehta", t:2, p:58, s:"finance", roles:[
    ["gfh","Chief Risk Officer and Acting CFO","executive","v"]]},
  {id:"khalid_al_rumaihi", n:"Khalid Al Rumaihi", t:2, p:62, s:"materials", roles:[
    ["alba","Chairman","board","v"]]},
  {id:"shaikh_isa_bin", n:"Shaikh Isa bin Khalid Al Khalifa", t:2, p:52, s:"materials", roles:[
    ["lst_khaleeji","Independent Board Member","board","v"],
    ["alba","Board Member","board","v"]]},
  {id:"tim_murray", n:"Tim Murray", t:2, p:52, s:"materials", roles:[
    ["alba","Board Member","board","v"]]},
  {id:"roselyne_renel", n:"Roselyne Renel", t:2, p:52, s:"materials", roles:[
    ["alba","Board Member","board","v"]]},
  {id:"omar_syed", n:"Omar Syed", t:2, p:52, s:"materials", roles:[
    ["insead","International Board and Governance Certification (IDP-C)","alumni","v"],
    ["ghitha_bahrain","Board Member","board","v"],
    ["alba","Board Member","board","v"]]},
  {id:"ahmed_al_shaikh", n:"Ahmed Al Shaikh", t:2, p:52, s:"materials", roles:[
    ["alba","Board Member","board","v"]]},
  {id:"khaled_al_rowais", n:"Khaled Al Rowais", t:2, p:52, s:"materials", roles:[
    ["alba","Board Member","board","v"]]},
  {id:"rasha_sabkar", n:"Rasha Sabkar", t:2, p:52, s:"materials", roles:[
    ["edamah","Board Member (Chair - Audit and Risk Committee)","board","v"],
    ["alba","Board Member","board","v"]]},
  {id:"hala_abdul_hameed", n:"Hala Abdul Hameed Mufeez", t:2, p:52, s:"materials", roles:[
    ["alba","Board Member","board","v"]]},
  {id:"mark_horncastle", n:"Mark Horncastle", t:2, p:60, s:"finance", roles:[
    ["investcorp","General Counsel (Managing Director)","executive","v"]]},
  {id:"abbas_rizvi", n:"Abbas Rizvi", t:2, p:58, s:"finance", roles:[
    ["investcorp","Group Chief Financial Officer","executive","v"]]},
  {id:"dave_tayeh", n:"Dave Tayeh", t:2, p:58, s:"finance", roles:[
    ["investcorp","Leader - Private Equity","executive","v"]]},
  {id:"herb_myers", n:"Herb Myers", t:2, p:58, s:"finance", roles:[
    ["investcorp","Co-leader - Real Assets","executive","v"]]},
  {id:"mike_o_brien", n:"Mike O'Brien", t:2, p:58, s:"finance", roles:[
    ["investcorp","Co-leader - Real Assets","executive","v"]]},
  {id:"jeremy_ghose", n:"Jeremy Ghose", t:2, p:58, s:"finance", roles:[
    ["investcorp","Leader - Credit","executive","v"]]},
  {id:"yusef_al_yusef", n:"Yusef Al-Yusef", t:2, p:58, s:"finance", roles:[
    ["investcorp_fin_svcs","Global Head of Distribution, Investcorp; Board Member, Investcorp Financial Services B.S.C.(c)","board","v"],
    ["investcorp","Leader - Global Distribution Platform","executive","v"]]},
  {id:"shaikh_abdulla_bin", n:"Shaikh Abdulla bin Khalifa Al Khalifa", t:2, p:62, s:"comm", roles:[
    ["beyon_money","Board Member, Beyon Money Investments B.S.C. (Closed)","board","v"],
    ["edamah","Chairman","board","v"],
    ["beyon","Chairman","board","v"],
    ["mumtalakat","Chief Executive Officer","executive","v"]]},
  {id:"shaikh_ali_bin", n:"Shaikh Ali bin Khalifa Al Khalifa", t:2, p:62, s:"comm", roles:[
    ["beyon","Deputy Chairman","board","v"]]},
  {id:"maha_khaled_abdulrahman", n:"Maha Khaled Abdulrahman", t:2, p:52, s:"comm", roles:[
    ["beyon","Independent Non-Executive Director","board","v"]]},
  {id:"fatema_ghazi_alarayedh", n:"Fatema Ghazi Alarayedh", t:2, p:52, s:"comm", roles:[
    ["beyon","Director","board","v"]]},
  {id:"brig_gen_waleed", n:"Brig. Gen. Waleed Bin Hindi", t:2, p:52, s:"comm", roles:[
    ["beyon","Director","board","v"]]},
  {id:"abdulla_abdulrazaq_bukhowa", n:"Abdulla Abdulrazaq Bukhowa", t:2, p:52, s:"comm", roles:[
    ["beyon","Director","board","v"]]},
  {id:"abdulla_ahmed_kamal", n:"Abdulla Ahmed Kamal", t:2, p:52, s:"comm", roles:[
    ["sico_bank","Chairman of the Board of Directors","board","v"],
    ["beyon","Director","board","v"]]},
  {id:"ahmad_mazhar", n:"Ahmad Mazhar", t:2, p:58, s:"comm", roles:[
    ["beyon","Director","board","v"],
    ["mumtalakat","Executive Director - International Investments","executive","v"]]},
  {id:"sambamurthy_natarajan", n:"Sambamurthy Natarajan", t:2, p:52, s:"comm", roles:[
    ["beyon","Director","board","v"]]},
  {id:"saleh_romeih", n:"Saleh Romeih", t:2, p:52, s:"comm", roles:[
    ["beyon_money","Board Member, Beyon Money Investments B.S.C. (Closed)","board","v"],
    ["beyon","Director","board","v"]]},
  {id:"reem_altajer", n:"Reem Altajer", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief Financial Officer","executive","v"]]},
  {id:"maitham_abdulla", n:"Maitham Abdulla", t:2, p:60, s:"comm", roles:[
    ["beyon","CEO - Batelco by Beyon","executive","v"]]},
  {id:"shaikh_mohamed_bin", n:"Shaikh Mohamed bin Khalifa Al Khalifa", t:2, p:60, s:"comm", roles:[
    ["bahrain_polytechnic","Board Member","board","v"],
    ["beyon","CEO - Beyon Digital Growth","executive","v"]]},
  {id:"shaikh_bader_bin", n:"Shaikh Bader bin Rashid Al Khalifa", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief Communications & Sustainability Officer","executive","v"]]},
  {id:"faisal_al_jalahma", n:"Faisal Al Jalahma", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief Human Resources Officer","executive","v"]]},
  {id:"jehan_hasan", n:"Jehan Hasan", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief Strategy Officer","executive","v"]]},
  {id:"miguel_angel_fuentes", n:"Miguel-Angel Fuentes", t:2, p:58, s:"comm", roles:[
    ["beyon","General Counsel","executive","v"]]},
  {id:"rashed_mohamed", n:"Rashed Mohamed", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief Technology Officer","executive","v"]]},
  {id:"buddhadeb_samanta", n:"Buddhadeb Samanta", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief of Internal Audit","executive","v"]]},
  {id:"shaikh_mohamed_bin_b", n:"Shaikh Mohamed bin Isa Al Khalifa", t:2, p:52, s:"sovereign", roles:[
    ["national_guard","Commander","executive","ns"],
    ["bluefive_capital","Chairman","board","ns"],
    ["mumtalakat","Board Member","board","v"]]},
  {id:"hamad_bin_faisal", n:"Hamad bin Faisal Al Malki", t:2, p:52, s:"sovereign", roles:[
    ["moca_bahrain","Minister of Cabinet Affairs","board","v"],
    ["tamkeen","Board Member (Minister of Cabinet Affairs)","board","v"],
    ["mumtalakat","Board Member (Minister of Cabinet Affairs)","board","v"]]},
  {id:"dr_samer_aljishi", n:"Dr. Samer Aljishi", t:2, p:52, s:"sovereign", roles:[
    ["bahrain_airport_svcs","Director","board","v"],
    ["edb","Board Member","board","v"],
    ["mumtalakat","Board Member","board","v"]]},
  {id:"elham_hasan", n:"Elham Hasan", t:2, p:52, s:"sovereign", roles:[
    ["mumtalakat","Board Member","board","v"]]},
  {id:"khalid_hussain_taqi", n:"Khalid Hussain Taqi", t:2, p:62, s:"sovereign", roles:[
    ["beyon_money","Board Member, Beyon Money Investments B.S.C. (Closed) (until Dec 2024)","board","v"],
    ["array_innovation","Chairman of the Board","board","v"],
    ["amana_healthcare","Board Member (Managing Director - Local Impact Investments, Mumtalakat)","board","ns"],
    ["bahrain_airport","Chairman","board","v"],
    ["mumtalakat","Managing Director - Local Investments","executive","v"],
    ["gulfair","Chairman","board","v"]]},
  {id:"suha_karzoon", n:"Suha Karzoon", t:2, p:60, s:"sovereign", roles:[
    ["mumtalakat","Managing Director - Finance & Technology","executive","v"]]},
  {id:"marwa_al_saad", n:"Marwa Al Saad", t:2, p:60, s:"sovereign", roles:[
    ["mazad","Chairman of the Board of Directors","board","v"],
    ["mumtalakat","Managing Director - Human Capital","executive","v"],
    ["alba","Director","board","v"]]},
  {id:"husain_alqaseer", n:"Husain AlQaseer", t:2, p:58, s:"sovereign", roles:[
    ["masar","Chairman of the Board","board","v"],
    ["bh_maritime_hldg","Chairman of the Board of Directors (Masar Group subsidiary)","board","v"],
    ["mumtalakat","Executive Director - Local Investments","executive","v"]]},
  {id:"noor_sharafi", n:"Noor Sharafi", t:2, p:58, s:"sovereign", roles:[
    ["mazad","Board Member","board","v"],
    ["mumtalakat","General Counsel","executive","v"]]},
  {id:"shaikh_fahad_bin", n:"Shaikh Fahad bin Abdulrahman Al Khalifa", t:2, p:52, s:"industry", roles:[
    ["bahrain_airport","Board Member","board","v"],
    ["edamah","Board Member","board","v"],
    ["gulfair","Board Member","board","v"]]},
  {id:"sara_ahmed_buhiji", n:"Sara Ahmed Buhiji", t:2, p:52, s:"industry", roles:[
    ["btea","Chief Executive Officer","executive","v"],
    ["bahrain_airport","Board Member","board","v"],
    ["gulfair","Board Member","board","v"]]},
  {id:"faisal_ali_al", n:"Faisal Ali Al Jalahma", t:2, p:52, s:"industry", roles:[
    ["bahrain_airport","Board Member","board","v"],
    ["gulfair","Board Member","board","v"]]},
  {id:"alaa_abdulkhaleq_saeed", n:"Alaa Abdulkhaleq Saeed", t:2, p:52, s:"industry", roles:[
    ["array_innovation","Founder and Chief Executive Officer","executive","v"],
    ["bibf","Board Member","board","v"],
    ["bahrain_airport","Board Member","board","v"],
    ["gulfair","Board Member","board","v"]]},
  {id:"sael_al_waary", n:"Sael Al Waary", t:2, p:52, s:"industry", roles:[
    ["bahrain_airport","Board Member","board","v"],
    ["gulfair","Board Member","board","v"]]},
  {id:"julia_simpson", n:"Julia Simpson", t:2, p:52, s:"industry", roles:[
    ["bahrain_airport","Board Member","board","v"],
    ["gulfair","Board Member","board","v"]]},
  {id:"captain_qasim_albastaki", n:"Captain Qasim AlBastaki", t:2, p:58, s:"industry", roles:[
    ["gulfair","Chief Operating Officer","executive","v"]]},
  {id:"mazin_saleh", n:"Mazin Saleh", t:2, p:58, s:"industry", roles:[
    ["gulfair","Chief Technical Officer","executive","v"]]},
  {id:"ahmed_naeemi", n:"Ahmed Naeemi", t:2, p:58, s:"industry", roles:[
    ["gulfair","Chief Information Officer","executive","v"]]},
  {id:"mohamed_matar", n:"Mohamed Matar", t:2, p:58, s:"industry", roles:[
    ["gulfair","Chief People Officer","executive","v"]]},
  {id:"hasan_al_sharaf", n:"Hasan Al Sharaf", t:2, p:58, s:"industry", roles:[
    ["gulfair","Chief Financial Officer","executive","v"]]},
  {id:"fahad_almudhahka", n:"Fahad Almudhahka", t:2, p:58, s:"industry", roles:[
    ["gulfair","Chief Corporate Affairs Officer","executive","v"]]},
  {id:"jenan_alaskari", n:"Jenan Alaskari", t:2, p:58, s:"industry", roles:[
    ["gulfair","Senior Vice President - Corporate Communications","executive","v"]]},
  {id:"buthaina_traif", n:"Buthaina Traif", t:2, p:58, s:"industry", roles:[
    ["gulfair","Senior Vice President - Network Strategy & Partnerships","executive","v"]]},
  {id:"renato_juric", n:"Renato Juric", t:2, p:60, s:"consumer_stap", roles:[
    ["bmmi","Chief Executive Officer","executive","v"]]},
  {id:"basel_al_madani", n:"Basel Al Madani", t:2, p:60, s:"consumer_stap", roles:[
    ["bmmi","Deputy Chief Executive Officer","executive","v"]]},
  {id:"masooma_alturkamani", n:"Masooma AlTurkamani", t:2, p:46, s:"consumer_stap", roles:[
    ["bmmi","Head of People","executive","v"]]},
  {id:"vinicius_almeida", n:"Vinicius Almeida", t:2, p:46, s:"consumer_stap", roles:[
    ["bmmi","Head of Supply Chain","executive","v"]]},
  {id:"santosh_kumar", n:"Santosh Kumar", t:2, p:46, s:"consumer_stap", roles:[
    ["bmmi","Head of Finance","executive","v"]]},
  {id:"tariq_jaleel_alsaffar", n:"Tariq Jaleel AlSaffar", t:2, p:62, s:"finance", roles:[
    ["lst_bbk","Chairperson","board","v"]]},
  {id:"aref_haider_rahimi", n:"Aref Haider Rahimi", t:2, p:52, s:"finance", roles:[
    ["lst_bnh","Chairman","board","v"],
    ["lst_bbk","Board Member","board","v"]]},
  {id:"ghaneya_mohsen_alderazi", n:"Ghaneya Mohsen AlDerazi", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"munther_abdulaziz_al", n:"Munther Abdulaziz Al Kooheji", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"mohamed_abdulhakeem_abdulmal", n:"Mohamed Abdulhakeem Abdulmalek", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"khaled_mohamed_alasfour", n:"Khaled Mohamed AlAsfour", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"ghanem_ebrahim_al", n:"Ghanem Ebrahim Al Fodhala", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"nada_waleed_almojil", n:"Nada Waleed AlMojil", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"sara_khalil_nooruddin", n:"Sara Khalil Nooruddin", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"yaser_alsharifi", n:"Yaser Alsharifi", t:2, p:60, s:"finance", roles:[
    ["credimax","Chairman","board","v"],
    ["bibf","Board Member","board","v"],
    ["lst_bbk","Group Chief Executive Officer","executive","v"]]},
  {id:"hassaan_burshaid", n:"Hassaan Burshaid", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Operating Officer","executive","v"]]},
  {id:"mohammed_abdulla_isa", n:"Mohammed Abdulla Isa", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Financial Officer","executive","v"]]},
  {id:"nadeem_al_kooheji", n:"Nadeem Al Kooheji", t:2, p:58, s:"finance", roles:[
    ["credimax","Deputy Chairman","board","v"],
    ["lst_bbk","Chief Wholesale Banking Officer","executive","v"]]},
  {id:"mohamed_al_rayes", n:"Mohamed Al Rayes", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Treasury and Investments Officer","executive","v"]]},
  {id:"salman_al_hasan", n:"Salman Al Hasan", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief International Banking Officer","executive","v"]]},
  {id:"ahmed_taqi", n:"Ahmed Taqi", t:2, p:58, s:"finance", roles:[
    ["benefit","Board Member","board","v"],
    ["lst_bbk","Chief Retail Banking Officer","executive","v"]]},
  {id:"aqeel_ghaith", n:"Aqeel Ghaith", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Private Banking Officer","executive","v"]]},
  {id:"sarah_jamal", n:"Sarah Jamal", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Human Resources Officer","executive","v"]]},
  {id:"simone_carminati", n:"Simone Carminati", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Corporate and Business Development Officer","executive","v"]]},
  {id:"mohamed_alaali", n:"Mohamed Alaali", t:2, p:58, s:"finance", roles:[
    ["credimax","Board Member","board","v"],
    ["lst_bbk","Group Chief Strategy and Transformation Officer","executive","v"]]},
  {id:"vidhu_mittal", n:"Vidhu Mittal", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Information Officer","executive","v"]]},
  {id:"nadeen_al_shirawi", n:"Nadeen Al Shirawi", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Compliance Officer and MLRO","executive","v"]]},
  {id:"ebrahim_mashal", n:"Ebrahim Mashal", t:2, p:58, s:"finance", roles:[
    ["sico_bank","Board Member (Non-Executive Director)","board","v"],
    ["lst_bbk","Group Chief Risk Officer","executive","v"]]},
  {id:"khaled_al_naser", n:"Khaled Al Naser", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Internal Audit","executive","v"]]},
  {id:"ahmed_a_qudoos", n:"Ahmed A. Qudoos", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Corporate Secretariat","executive","v"]]},
  {id:"salah_al_jassas", n:"Salah Al Jassas", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Remedial Officer","executive","v"]]},
  {id:"layla_radhi", n:"Layla Radhi", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Credit Assessment Officer","executive","v"]]},
  {id:"iris_edwards", n:"Iris Edwards", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Legal Counsel","executive","v"]]},
  {id:"nasser_bin_hamad", n:"Nasser bin Hamad Al Khalifa", t:2, p:62, s:"energy", roles:[
    ["bapco","Chairman of the Board of Directors","board","v"]]},
  {id:"salman_bin_khalifa", n:"Salman bin Khalifa Al Khalifa", t:2, p:62, s:"energy", roles:[
    ["bapco","Deputy Chairman","board","v"]]},
  {id:"mohamed_bin_mubarak", n:"Mohamed bin Mubarak Bin Daina", t:2, p:52, s:"energy", roles:[
    ["bapco","Board Member","board","v"]]},
  {id:"khalid_amro_al", n:"Khalid Amro Al Rumaihi", t:2, p:52, s:"energy", roles:[
    ["edb","Board Member","board","v"],
    ["bapco_gas","Board Member (Bapco Energies)","board","v"],
    ["bapco_refining","Board Member","board","v"],
    ["bapco","Board Member","board","v"]]},
  {id:"faisal_mohamed_al", n:"Faisal Mohamed Al Mahroos", t:2, p:52, s:"energy", roles:[
    ["bapco_upstream","Chairman","board","v"],
    ["bapco_refining","Board Member","board","v"],
    ["bapco","Board Member","board","v"]]},
  {id:"robert_warren_dudley", n:"Robert Warren Dudley", t:2, p:52, s:"energy", roles:[
    ["bapco_refining","Board Member","board","v"],
    ["bapco","Board Member","board","v"]]},
  {id:"mark_thomas", n:"Mark Thomas", t:2, p:60, s:"energy", roles:[
    ["bac_jet_fuel","Chairman","board","ns"],
    ["bapco_gas","Group Chief Executive Officer (Bapco Energies)","executive","v"],
    ["bapco_upstream","Board Member","board","v"],
    ["bapco_refining","Group Chief Executive Officer","executive","v"],
    ["bapco","Board Member and Chief Executive Officer","executive","v"]]},
  {id:"anthony_hayward", n:"Anthony Hayward", t:2, p:52, s:"energy", roles:[
    ["bapco_refining","Board Member","board","v"],
    ["bapco","Board Member","board","v"]]},
  {id:"hadyah_mohammed_fathalla", n:"Hadyah Mohammed Fathalla", t:2, p:52, s:"energy", roles:[
    ["bapco_gas","Board Member (Bapco Energies)","board","v"],
    ["bapco_refining","Board Member","board","v"],
    ["bapco","Board Member","board","v"]]},
  {id:"abdul_hussain_bin", n:"Abdul-Hussain Bin Ali Mirza", t:2, p:52, s:"energy", roles:[
    ["bapco_gas","Board Member (Bapco Energies)","board","v"],
    ["bapco_refining","Advisor to the Board","board","v"],
    ["bapco","Advisor to the Board","board","v"]]},
  {id:"naji_belgasem", n:"Naji Belgasem", t:2, p:62, s:"finance", roles:[
    ["abc","Chairman, Non-Executive Director, Non Independent","board","v"]]},
  {id:"abdulaziz_alhudaib", n:"Abdulaziz Alhudaib", t:2, p:62, s:"finance", roles:[
    ["abc","Deputy Chairman, Non-Executive Director, Non Independent","board","v"]]},
  {id:"amer_karkar", n:"Amer Karkar", t:2, p:52, s:"finance", roles:[
    ["abc","Director, Non-Executive Director, Non Independent","board","v"]]},
  {id:"manaf_alhajeri", n:"Manaf Alhajeri", t:2, p:52, s:"finance", roles:[
    ["gic","Board Member (Kuwait)","board","v"],
    ["abc","Director, Non-Executive Director, Independent","board","v"]]},
  {id:"abdelkhalig_shaib", n:"Abdelkhalig Shaib", t:2, p:58, s:"finance", roles:[
    ["abc","Group Chief Legal & Corporate Affairs Officer","executive","v"]]},
  {id:"noor_jamal_alhakam", n:"Noor Jamal AlHakam", t:2, p:58, s:"finance", roles:[
    ["abc","Assistant to Board Secretary","executive","v"]]},
  {id:"paul_henry_jennings", n:"Paul Henry Jennings", t:2, p:60, s:"finance", roles:[
    ["abc","Group Chief Executive Officer","executive","v"]]},
  {id:"gabriel_basbous", n:"Gabriel Basbous", t:2, p:58, s:"finance", roles:[
    ["abc","Board Audit Committee Secretary","executive","v"]]},
  {id:"maadian_botha", n:"Maadian Botha", t:2, p:58, s:"finance", roles:[
    ["abc","Group Chief Compliance Officer","executive","v"]]},
  {id:"fatema_yusuf", n:"Fatema Yusuf", t:2, p:46, s:"finance", roles:[
    ["abc","Group Head of Communications and Marketing","executive","v"]]},
  {id:"ameera_almoosa", n:"Ameera AlMoosa", t:2, p:58, s:"finance", roles:[
    ["abc","Digital Communication Coordinator","executive","v"]]},
  {id:"fatima_abdulhakeem_albastaki", n:"Fatima Abdulhakeem AlBastaki", t:2, p:58, s:"finance", roles:[
    ["abc","Deputy Manager - Digital Communications","executive","v"]]},
  {id:"nael_nasr", n:"Nael Nasr", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Integration Management Office","executive","v"]]},
  {id:"sridhar_aiyangar", n:"Sridhar Aiyangar", t:2, p:58, s:"finance", roles:[
    ["abc","Group Head, Balance Sheet & Liquidity Management","executive","v"]]},
  {id:"suresh_padmanabhan", n:"Suresh Padmanabhan", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Group Finance","executive","v"]]},
  {id:"jalila_sayed_adnan", n:"Jalila Sayed Adnan Majed", t:2, p:58, s:"finance", roles:[
    ["abc","AVP, Internal Reporting","executive","v"]]},
  {id:"jayakumar_muthumani", n:"Jayakumar Muthumani", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Group MIS","executive","v"]]},
  {id:"shafeeque_ansari", n:"Shafeeque Ansari", t:2, p:58, s:"finance", roles:[
    ["abc","AVP, Regulatory Reporting","executive","v"]]},
  {id:"m_n_ramkumar", n:"M.N. Ramkumar", t:2, p:58, s:"finance", roles:[
    ["abc","Group Chief Accountant","executive","v"]]},
  {id:"manoj_rajan_padinzhara", n:"Manoj Rajan Padinzhara", t:2, p:58, s:"finance", roles:[
    ["abc","AVP / Financial Analysis & Reporting","executive","v"]]},
  {id:"ranjith_kumar", n:"Ranjith Kumar", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Group Taxation and Special Projects","executive","v"]]},
  {id:"hardik_chauhan", n:"Hardik Chauhan", t:2, p:58, s:"finance", roles:[
    ["abc","AVP, Capital Planning & Portfolio Analytics","executive","v"]]},
  {id:"nicolas_hurtrez", n:"Nicolas Hurtrez", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Group Strategy","executive","v"]]},
  {id:"wasif_naeem", n:"Wasif Naeem", t:2, p:58, s:"finance", roles:[
    ["abc","AVP, Structural Liquidity Planning & Analytics","executive","v"]]},
  {id:"sunil_natarjan", n:"Sunil Natarjan", t:2, p:58, s:"finance", roles:[
    ["abc","AVP, Capital Planning & Portfolio Analytics","executive","v"]]},
  {id:"ahmed_al_ansari", n:"Ahmed Al Ansari", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Strategic KPI's","executive","v"]]},
  {id:"ismail_mokthar", n:"Ismail Mokthar", t:2, p:58, s:"finance", roles:[
    ["abc","SVP, Group Chief Operating Officer","executive","v"]]},
  {id:"paul_baker", n:"Paul Baker", t:2, p:46, s:"finance", roles:[
    ["abc","Group Head of Operations","executive","v"]]},
  {id:"rogerio_farias", n:"Rogerio Farias", t:2, p:58, s:"finance", roles:[
    ["abc","Group Chief Information Security Officer","executive","v"]]},
  {id:"nelson_villate", n:"Nelson Villate", t:2, p:46, s:"finance", roles:[
    ["abc","Group Head of IT","executive","v"]]},
  {id:"ehab_al_maskati", n:"Ehab Al Maskati", t:2, p:58, s:"finance", roles:[
    ["abc","Group Chief Human Resources Officer","executive","v"]]},
  {id:"patrick_abi_habib", n:"Patrick Abi Habib", t:2, p:58, s:"finance", roles:[
    ["abc","Chief Credit & Risk Officer","executive","v"]]},
  {id:"tomy_james", n:"Tomy James", t:2, p:46, s:"finance", roles:[
    ["abc","VP - Credit Risk Management","executive","v"]]},
  {id:"giyas_gokkent", n:"Giyas Gokkent", t:2, p:58, s:"finance", roles:[
    ["abc","Group Chief Economist","executive","v"]]},
  {id:"muhammad_atif_baig", n:"Muhammad Atif Baig", t:2, p:58, s:"finance", roles:[
    ["abc","Group Chief Credit Officer","executive","v"]]},
  {id:"kevin_o_rourke", n:"Kevin O Rourke", t:2, p:46, s:"finance", roles:[
    ["abc","Group Head of Risk","executive","v"]]},
  {id:"hussain_abbas_ali", n:"Hussain Abbas Ali AlJurdabi", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Policy Procedures Portfolio Review & Credit Support","executive","v"]]},
  {id:"anthony_maina_williams", n:"Anthony Maina Williams", t:2, p:46, s:"finance", roles:[
    ["abc","VP Risk Governance & Analytics - Risk Management","executive","v"]]},
  {id:"faisal_abdulnaser_mohamed", n:"Faisal Abdulnaser Mohamed", t:2, p:46, s:"finance", roles:[
    ["abc","Head of IFRS9 & ECL Reporting - Risk Management","executive","v"]]},
  {id:"david_cole", n:"David Cole", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Remedial Loans Unit - Head Office Credit","executive","v"]]},
  {id:"christopher_wilmot", n:"Christopher Wilmot", t:2, p:58, s:"finance", roles:[
    ["abc","Group Chief Treasury and Financial Markets Officer","executive","v"]]},
  {id:"mazen_ladki", n:"Mazen Ladki", t:2, p:46, s:"finance", roles:[
    ["abc","Group Head of Corporate Treasury and Proprietary Investments","executive","v"]]},
  {id:"karim_el_sherif", n:"Karim El Sherif", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Asset Management","executive","v"]]},
  {id:"abdulla_abdulaziz_alahmed", n:"Abdulla Abdulaziz Alahmed", t:2, p:46, s:"finance", roles:[
    ["abc","Acting Head of Financial Markets Sales","executive","v"]]},
  {id:"tariq_amin", n:"Tariq Amin", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Syndications, Capital Markets","executive","v"]]},
  {id:"nadia_zubairi", n:"Nadia Zubairi", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Debt Capital Markets","executive","v"]]},
  {id:"ali_asaad", n:"Ali Asaad", t:2, p:58, s:"finance", roles:[
    ["abc","Chief Operating Officer, GTFM","executive","v"]]},
  {id:"fouad_salameh", n:"Fouad Salameh", t:2, p:46, s:"finance", roles:[
    ["abc","Group Head of Financial Institutions","executive","v"]]},
  {id:"hammad_hasan", n:"Hammad Hasan", t:2, p:58, s:"finance", roles:[
    ["abc","Group Chief Wholesale Banking Officer & Group Head of Islamic Banking (pending successor)","executive","ns"]]},
  {id:"jeremy_dixon", n:"Jeremy Dixon", t:2, p:46, s:"finance", roles:[
    ["abc","Group Head of Specialized Finance","executive","v"]]},
  {id:"khalid_durra", n:"Khalid Durra", t:2, p:58, s:"finance", roles:[
    ["abc","Group Head Corporates","executive","v"]]},
  {id:"zoltan_geza_hevesy", n:"Zoltan Geza Hevesy", t:2, p:46, s:"finance", roles:[
    ["abc","VP, Head of WB Portfolio Management","executive","v"]]},
  {id:"nawaf_abdulla_saif", n:"Nawaf Abdulla Saif", t:2, p:46, s:"finance", roles:[
    ["abc","VP, Head of WB Performance Management","executive","v"]]},
  {id:"assad_riyany", n:"Assad Riyany", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Libyan Business","executive","v"]]},
  {id:"mohamed_almaraj", n:"Mohamed Almaraj", t:2, p:58, s:"finance", roles:[
    ["bibf","Board Member","board","v"],
    ["abc","Group Chief Retail & Digital Banking Officer","executive","v"]]},
  {id:"ammar_yousif_raheemi", n:"Ammar Yousif Raheemi", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Finance, ila Bank Bahrain","executive","v"]]},
  {id:"nada_tarada", n:"Nada Tarada", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Business and Customer, ila Bank Bahrain","executive","v"]]},
  {id:"cian_bracken", n:"Cian Bracken", t:2, p:58, s:"finance", roles:[
    ["abc","Chief Operating Officer, ila Bank Bahrain","executive","v"]]},
  {id:"alaa_al_hamad", n:"Alaa Al Hamad", t:2, p:58, s:"finance", roles:[
    ["abc","Chief Compliance & Regulatory Affairs, ila Bank Bahrain","executive","v"]]},
  {id:"luma_alshaikh", n:"Luma AlShaikh", t:2, p:46, s:"finance", roles:[
    ["abc","Head of Legal - ila Bank","executive","v"]]},
  {id:"hamad_rashed_hilal", n:"Hamad Rashed Hilal Isa", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_abraaj","Chairman","board","v"]]},
  {id:"abdulla_rashed_hilal", n:"Abdulla Rashed Hilal Isa", t:2, p:62, s:"consumer_disc", roles:[
    ["al_hilal","Director, Al Hilal Stonework","executive","v"],
    ["lst_abraaj","Vice Chairman","board","v"]]},
  {id:"ali_rashed_hilal", n:"Ali Rashed Hilal Isa", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_abraaj","Executive Director","board","v"]]},
  {id:"moayed_tawfeeq_almoayed", n:"Moayed Tawfeeq Almoayed", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_abraaj","Director","board","v"]]},
  {id:"faisal_rashed_hilal", n:"Faisal Rashed Hilal Isa", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_abraaj","Director","board","v"]]},
  {id:"wissam_fareed_haddad", n:"Wissam Fareed Haddad", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_abraaj","Director","board","v"]]},
  {id:"khaled_mohamed_mattar", n:"Khaled Mohamed Mattar", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_silah","Board Member","board","ns"],
    ["radio_bahrain","Chairman of the Board of Directors","board","ns"],
    ["lst_abraaj","Director","board","v"]]},
  {id:"muhammad_ramzan", n:"Muhammad Ramzan", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_abraaj","CFO","executive","v"]]},
  {id:"ali_ibrahim_ali", n:"Ali Ibrahim Ali Ali Emara", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_abraaj","Group General Manager","executive","v"]]},
  {id:"yasmine_mahmood_dib", n:"Yasmine Mahmood Dib", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_abraaj","Head of Marketing","executive","v"]]},
  {id:"hashmeya_ali_alsaba", n:"Hashmeya Ali Alsaba", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_abraaj","Legal, Compliance & Board Secretary","executive","v"]]},
  {id:"geraldine_sablan_liamco", n:"Geraldine Sablan Liamco", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_abraaj","Administrative Manager/Coordinator","executive","v"]]},
  {id:"khaled_omar_mohamed", n:"Khaled Omar Mohamed AlRomaihi", t:2, p:62, s:"materials", roles:[
    ["alba","Chairman","board","v"]]},
  {id:"shaikh_isa_bin_b", n:"Shaikh Isa Bin Khalid Abdulla Al Khalifa", t:2, p:52, s:"materials", roles:[
    ["alba","Director","board","v"]]},
  {id:"khalid_salem_m", n:"Khalid Salem M Al Rowais", t:2, p:52, s:"materials", roles:[
    ["alba","Director","board","v"]]},
  {id:"ahmad_abdulaziz_a", n:"Ahmad Abdulaziz A Al Shaikh", t:2, p:52, s:"materials", roles:[
    ["alba","Director","board","v"]]},
  {id:"bruce_cox", n:"Bruce Cox", t:2, p:52, s:"materials", roles:[
    ["alba","Director","board","v"]]},
  {id:"armando_martinez", n:"Armando Martinez", t:2, p:52, s:"materials", roles:[
    ["alba","Director","board","v"]]},
  {id:"riccardo_picca", n:"Riccardo Picca", t:2, p:52, s:"materials", roles:[
    ["alba","Director","board","v"]]},
  {id:"amin_sultan", n:"Amin Sultan", t:2, p:58, s:"materials", roles:[
    ["alba","Chief Power Officer","executive","v"]]},
  {id:"waleed_tamimi", n:"Waleed Tamimi", t:2, p:58, s:"materials", roles:[
    ["alba","Chief Supply Officer","executive","v"]]},
  {id:"abdulla_habib_ahmed", n:"Abdulla Habib Ahmed Ali", t:2, p:58, s:"materials", roles:[
    ["alba","Chief Operations Officer","executive","v"]]},
  {id:"ricardo_fontes_santana", n:"Ricardo Fontes Santana", t:2, p:58, s:"materials", roles:[
    ["alba","Chief Financial Officer","executive","v"]]},
  {id:"hisham_al_kooheji", n:"Hisham Al Kooheji", t:2, p:58, s:"materials", roles:[
    ["alba","Chief Marketing Officer","executive","v"]]},
  {id:"sohaila_abdul_rahman", n:"Sohaila Abdul Rahman", t:2, p:58, s:"materials", roles:[
    ["alba","Chief Legal and Governance Officer","executive","v"]]},
  {id:"fahad_danish", n:"Fahad Danish", t:2, p:58, s:"materials", roles:[
    ["alba","Chief Human Resources Officer","executive","v"]]},
  {id:"eline_hilal", n:"Eline Hilal", t:2, p:58, s:"materials", roles:[
    ["alba","Director of Investor Relations & Insurance","executive","v"]]},
  {id:"faisal_khalid_kanoo", n:"Faisal Khalid Kanoo", t:2, p:52, s:"industry", roles:[
    ["lst_apmtb","Executive Director","board","v"],
    ["kanoo_property","President","executive","ns","former"]]},
  {id:"soren_sjostrand_jakobsen", n:"Soren Sjostrand Jakobsen", t:2, p:52, s:"industry", roles:[
    ["lst_apmtb","Executive Director","board","v"]]},
  {id:"jonathan_goldner", n:"Jonathan Goldner", t:2, p:52, s:"industry", roles:[
    ["lst_apmtb","Executive Director","board","v"]]},
  {id:"kevin_donegan", n:"Kevin Donegan", t:2, p:58, s:"industry", roles:[
    ["lst_apmtb","Non- Executive Director","executive","v"]]},
  {id:"tala_abdulrahman_fakhro", n:"Tala Abdulrahman Fakhro", t:2, p:52, s:"industry", roles:[
    ["sico_bank","Director","board","ns"],
    ["lst_apmtb","Independent Director","board","v"]]},
  {id:"rakan_abdulrahman_alotaishan", n:"Rakan Abdulrahman AlOtaishan", t:2, p:52, s:"industry", roles:[
    ["lst_apmtb","Independent Director","board","v"]]},
  {id:"matthew_luckhurst", n:"Matthew Luckhurst", t:2, p:60, s:"industry", roles:[
    ["lst_apmtb","Chief Executive Offier","executive","v"]]},
  {id:"farooq_zaheer_zuberi", n:"Farooq Zaheer Zuberi", t:2, p:58, s:"industry", roles:[
    ["lst_apmtb","Chief Financial Officer","executive","v"]]},
  {id:"sanjay_ranjit_singh", n:"Sanjay Ranjit Singh", t:2, p:46, s:"industry", roles:[
    ["lst_apmtb","Head of HSE","executive","v"]]},
  {id:"aryavansh_shukla", n:"Aryavansh Shukla", t:2, p:58, s:"industry", roles:[
    ["lst_apmtb","Chief Commercial Officer","executive","v"]]},
  {id:"kamal_alhraishat", n:"Kamal Alhraishat", t:2, p:58, s:"industry", roles:[
    ["lst_apmtb","Chief Operations Officer","executive","v"]]},
  {id:"ahmed_gamal", n:"Ahmed Gamal", t:2, p:46, s:"industry", roles:[
    ["lst_apmtb","Head of Asset Maintenance","executive","v"]]},
  {id:"rahim_ali_abbas", n:"Rahim Ali Abbas", t:2, p:46, s:"industry", roles:[
    ["lst_apmtb","Head of People Function","executive","v"]]},
  {id:"mansour_shams_alkhoori", n:"Mansour Shams Alkhoori", t:2, p:62, s:"finance", roles:[
    ["lst_arig","Chairman","board","v"]]},
  {id:"h_e_saeed", n:"H.E Saeed Mohamed Al Shehhi", t:2, p:62, s:"finance", roles:[
    ["lst_arig","Vice Chairman","board","v"]]},
  {id:"mohamed_ahmed_alkarbi", n:"Mohamed Ahmed Alkarbi", t:2, p:52, s:"finance", roles:[
    ["lst_arig","Board Member","board","v"]]},
  {id:"ashraf_mukhtar_musbah", n:"Ashraf Mukhtar Musbah", t:2, p:52, s:"finance", roles:[
    ["lst_arig","Board Member","board","v"]]},
  {id:"ahmed_omar_alkarbi", n:"Ahmed Omar Alkarbi", t:2, p:52, s:"finance", roles:[
    ["lst_arig","Board Member","board","v"]]},
  {id:"younis_jamal_alsayed", n:"Younis Jamal Alsayed", t:2, p:52, s:"finance", roles:[
    ["lst_arig","Board Member","board","v"]]},
  {id:"fetooh_abdulaziz_alzayani", n:"Fetooh Abdulaziz Alzayani", t:2, p:52, s:"finance", roles:[
    ["lst_arig","Board Member","board","v"]]},
  {id:"abdulla_nooruddin_abdulla", n:"Abdulla Nooruddin Abdulla", t:2, p:52, s:"finance", roles:[
    ["lst_arig","Board Member","board","v"]]},
  {id:"abdulla_saeed_eid", n:"Abdulla Saeed Eid Al Ghefli", t:2, p:52, s:"finance", roles:[
    ["lst_arig","Board Member","board","v"]]},
  {id:"general_pension_and", n:"General Pension and Social Security Authority", t:2, p:52, s:"finance", roles:[
    ["lst_arig","Board Member - Represented by Mr. Abdulla Saeed Alghafeli","board","v"]]},
  {id:"tindivanam_somu_devanand", n:"Tindivanam Somu Devanand", t:2, p:46, s:"finance", roles:[
    ["lst_arig","Other Staff in Key Function - Head of Investment","executive","v"]]},
  {id:"safdar_jaffer", n:"Safdar Jaffer", t:2, p:58, s:"finance", roles:[
    ["lst_arig","Principal & Consulting Actuary - External Firm","executive","v"]]},
  {id:"mohamed_asad_irshad", n:"Mohamed Asad Irshad", t:2, p:58, s:"finance", roles:[
    ["lst_arig","Actuary - External Firm","executive","v"]]},
  {id:"siddharth_mehra", n:"Siddharth Mehra", t:2, p:58, s:"finance", roles:[
    ["lst_arig","Actuary - External Firm","executive","v"]]},
  {id:"syed_mustafa_hasan", n:"Syed Mustafa Hasan Rizwi", t:2, p:58, s:"finance", roles:[
    ["lst_arig","Actuary - External Firm","executive","v"]]},
  {id:"abhay_seth", n:"Abhay Seth", t:2, p:58, s:"finance", roles:[
    ["lst_arig","Actuary - External Firm","executive","v"]]},
  {id:"waleed_cheema", n:"Waleed Cheema", t:2, p:58, s:"finance", roles:[
    ["lst_arig","Actuary - External Firm","executive","v"]]},
  {id:"ali_nasar_qurashi", n:"Ali Nasar Qurashi", t:2, p:58, s:"finance", roles:[
    ["lst_arig","Actuary - External Firm","executive","v"]]},
  {id:"yassin_alhamwi", n:"Yassin Alhamwi", t:2, p:58, s:"finance", roles:[
    ["lst_arig","Actuary - External Firm","executive","v"]]},
  {id:"nabeel_khalid_kanoo", n:"Nabeel Khalid Kanoo", t:2, p:62, s:"industry", roles:[
    ["bahrain_airport_svcs","Chairman","board","v"],
    ["bcci","Chairman","board","v"],
    ["lst_basrec","Deputy Chairman","board","v"]]},
  {id:"yusuf_abdulla_alireza", n:"Yusuf Abdulla Alireza", t:2, p:58, s:"industry", roles:[
    ["lst_basrec","Board Director","executive","v"]]},
  {id:"mona_mubark_kanoo", n:"Mona Mubark Kanoo", t:2, p:58, s:"industry", roles:[
    ["lst_basrec","Board Director","executive","v"]]},
  {id:"talal_fawzi_kanoo", n:"Talal Fawzi Kanoo", t:2, p:58, s:"industry", roles:[
    ["lst_basrec","Board Director","executive","v"]]},
  {id:"zaid_khalid_abdulrahman", n:"Zaid Khalid Abdulrahman", t:2, p:62, s:"industry", roles:[
    ["lst_basrec","Board Director","executive","v"],
    ["lst_bisb","Chairman","board","v"],
    ["nbb","Director","board","v"]]},
  {id:"ali_abdulaziz_abdalmalk", n:"Ali Abdulaziz Abdalmalk", t:2, p:58, s:"industry", roles:[
    ["lst_basrec","Board Director","executive","v"]]},
  {id:"narjis_haider_mohamed", n:"Narjis Haider Mohamed", t:2, p:60, s:"industry", roles:[
    ["lst_basrec","Acting Chief Executive Officer","executive","v"]]},
  {id:"mahmood_abduljalil", n:"Mahmood AbdulJalil", t:2, p:46, s:"industry", roles:[
    ["lst_basrec","Senior Manager","executive","v"]]},
  {id:"aref_haider_ali", n:"Aref Haider Ali Ismaeel Rahimi", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"],
    ["lst_bnh","Director","board","v"]]},
  {id:"khaled_mohammed_abdullah", n:"Khaled Mohammed Abdullah Alasfour", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"munther_a_aziz", n:"Munther A.Aziz Al Kooheji", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"major_general_ghanem", n:"Major General, Ghanem Ebrahim Al Fodhala", t:2, p:52, s:"finance", roles:[
    ["lst_bbk","Board Member","board","v"]]},
  {id:"yaser_abduljalil_ali", n:"Yaser Abduljalil Ali Al Sharifi", t:2, p:60, s:"finance", roles:[
    ["lst_bbk","Group Chief Executive","executive","v"]]},
  {id:"mohammed_abdulla_isa_b", n:"Mohammed Abdulla Isa Ghuloom", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Financial Officer","executive","v"]]},
  {id:"hassaan_mohammed_khalifa", n:"Hassaan Mohammed Khalifa Burshaid", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Operating Officer","executive","v"]]},
  {id:"nadeem_a_aziz", n:"Nadeem A.Aziz Mahmood Al Kooheji", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Wholesale Banking Officer","executive","v"]]},
  {id:"ahmed_abdulqader_saleh", n:"Ahmed Abdulqader Saleh Taqi", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Retail Banking Officer","executive","v"]]},
  {id:"mohamed_ahmed_noor", n:"Mohamed Ahmed Noor AlRayes", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Treasury & Investments Officer","executive","v"]]},
  {id:"salah_ahmed_mohammed", n:"Salah Ahmed Mohammed Al Jassas", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Remedial Officer","executive","v"]]},
  {id:"sarah_abdulaziz_jamal", n:"Sarah AbdulAziz Jamal", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Human Resources Officer","executive","v"]]},
  {id:"nadeen_nabeel_al", n:"Nadeen Nabeel Al Shirawi", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Compliance Officer & MLRO","executive","v"]]},
  {id:"raafat_tarek_rached", n:"Raafat Tarek Rached Kaddoura", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Executive Senior Manager -Corporate Communication","executive","v"]]},
  {id:"ahmed_a_qudoos_b", n:"Ahmed A.Qudoos Ahmed Agha Baba", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Corporate Secretariat","executive","v"]]},
  {id:"abeer_ebrahim_khalil", n:"Abeer Ebrahim Khalil Swar", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Senior Assistant Head of Group Corporate Secretariat","executive","v"]]},
  {id:"jawad_mohamed_mandakar", n:"Jawad Mohamed Mandakar", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Executive Senior Manager - Financial Planning and Control","executive","v"]]},
  {id:"zainab_isa_ali", n:"Zainab Isa Ali Husain Buhassan", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Manager - Financial Planning and Control","executive","v"]]},
  {id:"mahmood_taher_ali", n:"Mahmood Taher Ali Mohamed Taheri", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Assistant General Manager - Financial Accounting and Reporting","executive","v"]]},
  {id:"mohamed_abdulnabi_hajeeh", n:"Mohamed Abdulnabi Hajeeh", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Head of Marketing","executive","v"]]},
  {id:"srinivas_ganti", n:"Srinivas Ganti", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Head of Enterprise Risk","executive","v"]]},
  {id:"ebrahim_yousef_hamed", n:"Ebrahim Yousef Hamed Yousef Mashal", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Group Chief Risk Officer","executive","v"]]},
  {id:"noor_mohammed_ebrahim", n:"Noor Mohammed Ebrahim", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Senior Manager - Financial Planning & Control","executive","v"]]},
  {id:"reema_hameed_hussain", n:"Reema Hameed Hussain", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Senior Manager - Financial Planning & Control","executive","v"]]},
  {id:"husain_abdulmajeed_maseeh", n:"Husain Abdulmajeed Maseeh Bahrooz Toorani", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Assistant General Manager - Treasury","executive","v"]]},
  {id:"mona_mustafa_ali", n:"Mona Mustafa Ali Al Sayed", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Assistant General Manager - Operations","executive","v"]]},
  {id:"saud_ebrahim_ali", n:"Saud Ebrahim Ali Mohamed Abdulla", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Section Head - Financial Crime & Deputy MLRO","executive","v"]]},
  {id:"fathi_abbas_mansoor", n:"Fathi Abbas Mansoor Yusuf AlTeraifi", t:2, p:46, s:"finance", roles:[
    ["lst_bbk","Assistant General Manager - Information Security","executive","v"]]},
  {id:"ali_ahmed_ali", n:"Ali Ahmed Ali Kamal", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Manager - Payroll, Benefits & HR Services","executive","v"]]},
  {id:"mohamed_kadhem_ahmed", n:"Mohamed Kadhem Ahmed Al Aali", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Strategy & Sustainability Officer","executive","v"]]},
  {id:"layla_hasan_radhi", n:"Layla Hasan Radhi", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Credit Assessment Officer","executive","v"]]},
  {id:"aqeel_mohammed_ghaith", n:"Aqeel Mohammed Ghaith", t:2, p:58, s:"finance", roles:[
    ["lst_bbk","Chief Private Banking Officer","executive","v"]]},
  {id:"najla_mohammed_alshirawi", n:"Najla Mohammed Alshirawi", t:2, p:62, s:"finance", roles:[
    ["eskan_bank","Board Member","board","v"],
    ["sico_wealth","Chairperson, SICO Wealth","board","v"],
    ["sico_bank","Group Chief Executive Officer","executive","v"],
    ["lst_bcfc","Chairperson","board","v"]]},
  {id:"yaser_abduljalil_alsharifi", n:"Yaser Abduljalil AlSharifi", t:2, p:62, s:"finance", roles:[
    ["lst_bcfc","Vice Chairman","board","v"]]},
  {id:"shaik_salman_bin", n:"Shaik Salman Bin Isa Al Khalifa", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Director","board","v"]]},
  {id:"areej_abdulla_abdulghaffar", n:"Areej Abdulla Abdulghaffar", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Director","board","v"]]},
  {id:"mahmood_taher_taheri", n:"Mahmood Taher Taheri", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Director","board","v"]]},
  {id:"abdulaziz_abdulla_al", n:"Abdulaziz Abdulla Al Ahmed", t:2, p:60, s:"finance", roles:[
    ["lst_bcfc","Director","board","v"],
    ["nbb","Chief Executive-Strategic Accounts","executive","v"],
    ["nbb","Chief Excutive - Strategic Accounts","executive","v"]]},
  {id:"sami_mohamed_zainal", n:"Sami Mohamed Zainal", t:2, p:52, s:"finance", roles:[
    ["lst_bnh","Director","board","v"],
    ["general_poultry","Chairman of the Board of Directors","board","v"],
    ["lst_bcfc","Director","board","v"]]},
  {id:"hasan_bader_kaiksow", n:"Hasan Bader Kaiksow", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Director","board","v"]]},
  {id:"yusuf_abdulrahman_fakhro", n:"Yusuf Abdulrahman Fakhro", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Director","board","v"]]},
  {id:"ameen_murad_ali", n:"Ameen Murad Ali Murad", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Director","board","v"]]},
  {id:"yahya_ebrahim_nooruddin", n:"Yahya Ebrahim Nooruddin", t:2, p:58, s:"finance", roles:[
    ["takaful_intl","Director","board","v"],
    ["lst_bcfc","Director - TISCO","executive","v"]]},
  {id:"mohamed_jehad_bukamal", n:"Mohamed Jehad Bukamal", t:2, p:60, s:"finance", roles:[
    ["lst_bcfc","Deputy CEO","executive","v"]]},
  {id:"sayed_ali_hashem", n:"Sayed Ali Hashem Khalaf", t:2, p:58, s:"finance", roles:[
    ["lst_bcfc","Group Chief Financial Officer","executive","v"]]},
  {id:"fatima_hashim_salman", n:"Fatima Hashim Salman", t:2, p:46, s:"finance", roles:[
    ["lst_bcfc","Acting Head of Internal Audit","executive","v"]]},
  {id:"ali_ebrahim_al", n:"Ali Ebrahim Al-Marzooq", t:2, p:58, s:"finance", roles:[
    ["lst_bcfc","Chief Technology Officer","executive","v"]]},
  {id:"huda_faisal_janahi", n:"Huda Faisal Janahi", t:2, p:58, s:"finance", roles:[
    ["lst_bcfc","Chief Risk Officer and Acting Head of Compliance","executive","v"]]},
  {id:"hanan_ahmed_alali", n:"Hanan Ahmed AlAli", t:2, p:58, s:"finance", roles:[
    ["lst_bcfc","Chief People & Culture Officer","executive","v"]]},
  {id:"kubra_aghayar", n:"Kubra Aghayar", t:2, p:58, s:"finance", roles:[
    ["lst_bcfc","Chief Commercial & SME Officer","executive","v"]]},
  {id:"maryam_abdulrahman_hussain", n:"Maryam Abdulrahman Hussain", t:2, p:58, s:"finance", roles:[
    ["lst_bcfc","Chief Legal Officer","executive","v"]]},
  {id:"tareq_abdulaziz_fathalla", n:"Tareq Abdulaziz Fathalla", t:2, p:58, s:"finance", roles:[
    ["lst_bcfc","Chief Remedial Officer","executive","v"]]},
  {id:"mohamed_alalawi", n:"Mohamed Alalawi", t:2, p:58, s:"finance", roles:[
    ["edb","Chief of Marketing & Communications","executive","v"],
    ["lst_bcfc","Chief Compliance, Governance and MLRO Officer","executive","v"]]},
  {id:"sayed_jalal_jafaar", n:"Sayed Jalal Jafaar Hashim", t:2, p:58, s:"finance", roles:[
    ["lst_bcfc","Group Corporate Secretary","executive","v"]]},
  {id:"abdelmohsen_ahmed_kassem", n:"Abdelmohsen Ahmed Kassem", t:2, p:60, s:"finance", roles:[
    ["lst_bcfc","Group Automotive CEO","executive","v"]]},
  {id:"mohamed_yusuf_shehabi", n:"Mohamed Yusuf Shehabi", t:2, p:46, s:"finance", roles:[
    ["lst_bcfc","General Manager - TISCO","executive","v"]]},
  {id:"fadi_jamal_mohamed", n:"Fadi Jamal Mohamed", t:2, p:46, s:"finance", roles:[
    ["lst_bcfc","General Manager - TRESCO","executive","v"]]},
  {id:"abbas_yousif_yahya", n:"Abbas Yousif Yahya", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Director Accounts","board","v"]]},
  {id:"tareq_abdulaziz_shaaban", n:"Tareq Abdulaziz Shaaban", t:2, p:46, s:"finance", roles:[
    ["lst_bcfc","Senior Manager - Financial Reporting","executive","v"]]},
  {id:"salem_mohamed_s", n:"Salem Mohamed S. Al Tehmazi", t:2, p:58, s:"finance", roles:[
    ["lst_bcfc","Manager - Legal Department","executive","v"]]},
  {id:"mohamed_mahmood_al", n:"Mohamed Mahmood Al Haddad", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Director Marketing & Public Relations","board","v"]]},
  {id:"ahmed_majed_alhashili", n:"Ahmed Majed Alhashili", t:2, p:46, s:"finance", roles:[
    ["lst_bcfc","Senior Manager - Strategic Planning","executive","v"]]},
  {id:"shaikh_osama_bahar", n:"Shaikh Osama Bahar", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Sharia Supervisory Board","board","v"]]},
  {id:"shaikh_naji_alarabi", n:"Shaikh Naji Alarabi", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Sharia Supervisory Board","board","v"]]},
  {id:"shaikh_waleed_almahmood", n:"Shaikh Waleed AlMahmood", t:2, p:52, s:"finance", roles:[
    ["lst_bcfc","Sharia Supervisory Board","board","v"]]},
  {id:"shaikh_abdulla_khalifa", n:"Shaikh Abdulla Khalifa Salman Alkhalifa", t:2, p:62, s:"comm", roles:[
    ["beyon","Chairman","board","v"]]},
  {id:"shaikh_ali_khalifa", n:"Shaikh Ali Khalifa Alkhalifa", t:2, p:58, s:"comm", roles:[
    ["beyon","Board Director","executive","v"]]},
  {id:"ahmed_mazhar", n:"Ahmed Mazhar", t:2, p:58, s:"comm", roles:[
    ["beyon","Board Director","executive","v"]]},
  {id:"saleh_romieh", n:"Saleh Romieh", t:2, p:58, s:"comm", roles:[
    ["beyon","Board Director","executive","v"]]},
  {id:"waleed_abdulrahman_saleh", n:"Waleed Abdulrahman Saleh M. Binhindi", t:2, p:58, s:"comm", roles:[
    ["beyon","Board Director","executive","v"]]},
  {id:"sambamurthy_natrajan", n:"Sambamurthy Natrajan", t:2, p:58, s:"comm", roles:[
    ["beyon","Board Director","executive","v"]]},
  {id:"andrew_kvaalseth", n:"Andrew Kvaalseth", t:2, p:60, s:"comm", roles:[
    ["beyon","Chief Executive Officer","executive","v"]]},
  {id:"shaikh_mohamed_khalifa", n:"Shaikh Mohamed Khalifa Al Khalifa", t:2, p:60, s:"comm", roles:[
    ["beyon","CEO Beyon Digital Growth","executive","v"]]},
  {id:"shaikh_bader_rashed", n:"Shaikh Bader Rashed Alkhalifa", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief Communications & Sustainability Officer","executive","v"]]},
  {id:"miguel_angel_fuentes_b", n:"Miguel Angel Fuentes Torre", t:2, p:58, s:"comm", roles:[
    ["beyon","General Counsel","executive","v"]]},
  {id:"faisal_fakhroo", n:"Faisal Fakhroo", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief Financial Officer Digital Growth","executive","v"]]},
  {id:"rashed_mohamed_rashed", n:"Rashed Mohamed Rashed", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief Technology Officer","executive","v"]]},
  {id:"haitham_al_balooshi", n:"Haitham Al Balooshi", t:2, p:58, s:"comm", roles:[
    ["beyon","Chief Financial Officer - Batelco Key Person","executive","v"]]},
  {id:"manal_al_sarraf", n:"Manal Al Sarraf", t:2, p:58, s:"comm", roles:[
    ["beyon","Director of Compliance","executive","v"]]},
  {id:"nicolas_di_vara", n:"Nicolas Di Vara", t:2, p:52, s:"comm", roles:[
    ["beyon","Director Beyon Strategy","board","v"]]},
  {id:"mohamed_ziyard_mohamed", n:"Mohamed Ziyard Mohamed Amjad", t:2, p:52, s:"comm", roles:[
    ["beyon","Director Financial Control","board","v"]]},
  {id:"nabeel_murad", n:"Nabeel Murad", t:2, p:52, s:"comm", roles:[
    ["beyon","Director Financial Control","board","v"]]},
  {id:"noor_anwar_ahmed", n:"Noor Anwar Ahmed Bu Kamal", t:2, p:58, s:"comm", roles:[
    ["beyon","Director Corporate Governance & Board Secretary","executive","v"]]},
  {id:"sara_alansari", n:"Sara Alansari", t:2, p:58, s:"comm", roles:[
    ["beyon","Board Secretary Specialist","executive","v"]]},
  {id:"amira_turani", n:"Amira Turani", t:2, p:58, s:"comm", roles:[
    ["beyon","Board Secretary Specialist","executive","v"]]},
  {id:"marina_lovrek", n:"Marina Lovrek", t:2, p:46, s:"comm", roles:[
    ["beyon","Head of Creative & Branding","executive","v"]]},
  {id:"kaj_gradevik", n:"Kaj Gradevik", t:2, p:46, s:"comm", roles:[
    ["beyon","Interim Head of M&A","executive","v"]]},
  {id:"marwan_khaled_tabbara", n:"Marwan Khaled Tabbara", t:2, p:52, s:"finance", roles:[
    ["lst_bisb","Board Member","board","v"]]},
  {id:"mohamed_abdulla_nooruddin", n:"Mohamed Abdulla Nooruddin", t:2, p:52, s:"finance", roles:[
    ["lst_bisb","Board Member","board","v"]]},
  {id:"naser_alhamad", n:"Naser Alhamad", t:2, p:52, s:"finance", roles:[
    ["lst_bisb","Board Member","board","v"]]},
  {id:"mohamed_bucheeri", n:"Mohamed Bucheeri", t:2, p:52, s:"finance", roles:[
    ["eskan_bank","Vice Chairman","board","v"],
    ["lst_bisb","Board Member","board","v"]]},
  {id:"rana_abdulaziz_qambar", n:"Rana Abdulaziz Qambar", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Board Member","board","v"],
    ["nbb","Group Chief Compliance Officer","executive","v"]]},
  {id:"ali_ehsan", n:"Ali Ehsan", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Board Member","board","v"],
    ["nbb","Group Chief Risk Officer","executive","v"]]},
  {id:"husain_almohri", n:"Husain Almohri", t:2, p:60, s:"finance", roles:[
    ["sico_bank","Board Member (Executive Director)","board","v"],
    ["lst_bisb","Board Member","board","v"],
    ["nbb","Group Chief Executive - Markets & Clients solutions","executive","v"]]},
  {id:"shaikh_abdullatif_mahmood", n:"Shaikh Abdullatif Mahmood Al-Mahmood", t:2, p:62, s:"finance", roles:[
    ["lst_bisb","Shari'a Supervisory Chairman","board","v"]]},
  {id:"shaikh_nidham_yaqoobi", n:"Shaikh Nidham Yaqoobi", t:2, p:62, s:"finance", roles:[
    ["lst_bisb","Shari'a Supervisory Vice Chairman","board","v"]]},
  {id:"shaikh_adnan_abdulla", n:"Shaikh Adnan Abdulla Al-Qattan", t:2, p:52, s:"finance", roles:[
    ["lst_bisb","Sharia Board Member","board","v"]]},
  {id:"shaikh_mohammed_jaffar", n:"Shaikh Mohammed Jaffar Al-Juffairi", t:2, p:52, s:"finance", roles:[
    ["lst_bisb","Sharia Board Member","board","v"]]},
  {id:"fatema_moosa_shubbar", n:"Fatema Moosa Shubbar Alalawi", t:2, p:60, s:"finance", roles:[
    ["lst_bisb","Chief Executive Officer","executive","v"]]},
  {id:"salman_mahmood_mubarak", n:"Salman Mahmood Mubarak Sayyar", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Chief Internal Audit Officer","executive","v"]]},
  {id:"faisal_hamed_al", n:"Faisal Hamed Al Abdulla", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Chief Retail Banking Officer","executive","v"]]},
  {id:"ameer_a_ghani", n:"Ameer A.Ghani Dairi", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Chief Financial and Strategy Officer","executive","v"]]},
  {id:"ajay_kumar_jha", n:"Ajay Kumar Jha", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Chief Risk Officer - Risk Management Department","executive","v"]]},
  {id:"nada_ishaq_a", n:"Nada Ishaq A. Kareem", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Board Secretary","executive","v"]]},
  {id:"craig_abel_d", n:"Craig Abel D'Souza", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","Group Head of Finance Transformation","executive","v"],
    ["nbb","Group Head of Finance Operations","executive","v"]]},
  {id:"zeyad_yousif_abdul", n:"Zeyad Yousif Abdul Latif Deen", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","Senior Manager - Compliance","executive","v"]]},
  {id:"jawad_abdulhadi_humaidan", n:"Jawad Abdulhadi Humaidan", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","BisB - Head Of Financial Institution & Transaction Banking Unit","executive","v"]]},
  {id:"hamad_hussain_al", n:"Hamad Hussain Al Qattan", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Deputy Money Laundering Reporting Officer","executive","v"]]},
  {id:"andrew_mario_stefan", n:"Andrew Mario Stefan Corera", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Chief Applications Officer","executive","v"],
    ["nbb","BisB- Chief Applications Officer","executive","v"]]},
  {id:"ammar_almuharraqi", n:"Ammar AlMuharraqi", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","BisB - Head of IT, Operations and Support Audits","executive","v"]]},
  {id:"salah_yaseen_ahmed", n:"Salah Yaseen Ahmed", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","Head of BisB Legal and Governance","executive","v"]]},
  {id:"sara_ahmed_alammadi", n:"Sara Ahmed Alammadi", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","Head of Marketing & Corporate Communication","executive","v"]]},
  {id:"shaikha_shekar", n:"Shaikha Shekar", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","Head of AFC and MLRO","executive","v"]]},
  {id:"reem_a_rahman", n:"Reem A. Rahman Mohamed", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","Head of Financial & Regulatory Reporting","executive","v"]]},
  {id:"amal_saif_ahmed", n:"Amal Saif Ahmed Ali", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","BisB - Head of Islamic Operations","executive","v"]]},
  {id:"muhammad_zohaib_hafeez", n:"Muhammad Zohaib Hafeez", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","Head of Regulatory Compliance - Compliance Department","executive","v"]]},
  {id:"hamad_farooq_al", n:"Hamad Farooq Al-Shaikh", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Head of Shari'a Coordination & Implementation","executive","v"]]},
  {id:"afnan_ahmed_noor", n:"Afnan Ahmed Noor Saleh", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Chief Of Human Resource","executive","v"]]},
  {id:"hussain_ebrahim_al", n:"Hussain Ebrahim Al Banna", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","Head of Treasury","executive","v"]]},
  {id:"sohail_kabir", n:"Sohail Kabir", t:2, p:46, s:"finance", roles:[
    ["lst_bisb","Head of Corporate Treasury","executive","v"],
    ["nbb","BISB - Head of Corporate Treasury","executive","v"]]},
  {id:"shehzad_hakim_ali", n:"Shehzad Hakim Ali Hassan", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Risk MIS & Analytics","executive","v"]]},
  {id:"ahmed_majeed_askar", n:"Ahmed Majeed Askar", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Chief Credit and Remedial Officer","executive","v"]]},
  {id:"yusuf_adel_alnoaimi", n:"Yusuf Adel Alnoaimi", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Sharia Coordination & Implementation Assistant","executive","v"]]},
  {id:"asma_hasan_al", n:"Asma Hasan Al Arayyedh", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Manager - Legal Affairs","executive","v"]]},
  {id:"arwa_hashim_al", n:"Arwa Hashim Al Sharaf", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","Regulatory Affairs Manager - Compliance","executive","v"]]},
  {id:"yusuf_abdulla_yusuf_b", n:"Yusuf Abdulla Yusuf Akbar Alireza", t:2, p:62, s:"finance", roles:[
    ["nbb","Deputy Chairman","board","v"]]},
  {id:"shaikh_rashid_salman", n:"Shaikh Rashid Salman Mohamed Al Khalifa", t:2, p:52, s:"finance", roles:[
    ["nbb","Director","board","v"]]},
  {id:"paul_david_pester", n:"Paul David Pester", t:2, p:52, s:"finance", roles:[
    ["nbb","Director","board","v"],
    ["nbb","Director","board","v"]]},
  {id:"mohamed_farooq_yusuf", n:"Mohamed Farooq Yusuf Almoayyed", t:2, p:52, s:"finance", roles:[
    ["banader_hotels","Director","board","v"],
    ["nbb","Director","board","v"]]},
  {id:"alaa_abulkhaleq_saeed", n:"Alaa Abulkhaleq Saeed", t:2, p:52, s:"finance", roles:[
    ["nbb","Director","board","v"]]},
  {id:"yogesh_kale", n:"Yogesh Kale", t:2, p:60, s:"finance", roles:[
    ["nbb","CEO UAE","executive","v"],
    ["nbb","CEO -UAE","executive","v"]]},
  {id:"mansour_al_saghayer", n:"Mansour Al Saghayer", t:2, p:60, s:"finance", roles:[
    ["nbb","CEO KSA","executive","v"]]},
  {id:"gaby_alhakim", n:"Gaby AlHakim", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Chief Legal Officer & Corporate Secretary","executive","v"]]},
  {id:"mohsin_rahim", n:"Mohsin Rahim", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Chief Financial Officer","executive","v"],
    ["nbb","Group Chief Financial Officer","executive","v"]]},
  {id:"kumaill_alnoaimi", n:"Kumaill Alnoaimi", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Capital Market Sales & Distribution","executive","v"],
    ["nbb","Group Head of Capital Market Sales & Distribution","executive","v"]]},
  {id:"haytham_seyadi", n:"Haytham Seyadi", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Property, Administration and Business Continuity","executive","v"],
    ["nbb","Group Head of Property, Administration and Business Continuity","executive","v"]]},
  {id:"ali_akbar_assiri", n:"Ali Akbar Assiri", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of MIS & Financial Reporting","executive","v"],
    ["nbb","Head of MIS & Financial Reporting","executive","v"]]},
  {id:"zainab_yusuf_almadhi", n:"Zainab Yusuf Almadhi", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Credit & Treasury Audit","executive","v"],
    ["nbb","Head of Credit & Trasury Audit","executive","v"]]},
  {id:"ameer_alderazi", n:"Ameer Alderazi", t:2, p:58, s:"finance", roles:[
    ["nbb","Head of Data Analytics","executive","v"],
    ["nbb","Group Head- Finance Data Analytics","executive","v"]]},
  {id:"zuhair_mahmood_yusuf", n:"Zuhair Mahmood Yusuf", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Head - Treasury Operations","executive","v"],
    ["nbb","Group Head - Treasury Operations","executive","v"]]},
  {id:"saud_qanati", n:"Saud Qanati", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Commercial Banking","executive","v"],
    ["nbb","Head of Commercial Banking","executive","v"]]},
  {id:"mohamed_fouad_kamal", n:"Mohamed Fouad Kamal", t:2, p:58, s:"finance", roles:[
    ["nbb","Head of Corporate & Public Sector","executive","v"],
    ["nbb","Head of Corporate & Public Sector","executive","v"]]},
  {id:"afnan_bastaki", n:"Afnan Bastaki", t:2, p:58, s:"finance", roles:[
    ["nbb","Executive Secretary - GCEO Office","executive","v"],
    ["nbb","Executive Secretary- GCEO Office","executive","v"]]},
  {id:"mohamed_jasim_al", n:"Mohamed Jasim Al Haiki", t:2, p:58, s:"finance", roles:[
    ["lst_bisb","NBB Group Head- Investor Relations & Insurance","executive","v"],
    ["nbb","Group Head - Insurance & Investor Relations","executive","v"]]},
  {id:"ali_ahmed_abdulkarim", n:"Ali Ahmed Abdulkarim", t:2, p:60, s:"finance", roles:[
    ["nbb","Group Chief Executive- Corporate and Commercial Banking","executive","v"],
    ["nbb","Group Chief Executive - Corporate & Commercial Banking","executive","v"]]},
  {id:"jasim_alabbasi", n:"Jasim Alabbasi", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Head Financial Crime & MLRO","executive","v"],
    ["nbb","Group Head Financial Crime & MLRO","executive","v"]]},
  {id:"luay_yaqoob_seyadi", n:"Luay Yaqoob Seyadi", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Central Operations","executive","v"],
    ["nbb","Group Head of Central Operations","executive","v"]]},
  {id:"zied_ali_mohammed", n:"Zied Ali Mohammed Jalali", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Corporate Finance","executive","v"],
    ["nbb","Group Head of Corporate Finance","executive","v"]]},
  {id:"philip_luyun", n:"Philip Luyun", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Head Data & Analytics","executive","v"],
    ["nbb","Group Head Data & Analytics","executive","v"]]},
  {id:"razi_amin", n:"Razi Amin", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Chief Technology Officer","executive","v"],
    ["nbb","Group Chief Technology Officer","executive","v"]]},
  {id:"hisham_abu_alfateh", n:"Hisham Abu Alfateh", t:2, p:58, s:"finance", roles:[
    ["nbb","Chief Corporate Communications Officer","executive","v"],
    ["nbb","Chief Corporate Communications Officer","executive","v"]]},
  {id:"ali_hussain_a", n:"Ali Hussain A.Wahab", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Banking Audit","executive","v"],
    ["nbb","Head of Banking Audit","executive","v"]]},
  {id:"fatema_khaled_murad", n:"Fatema Khaled Murad", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Retail Products","executive","v"],
    ["nbb","Head of Retail Products","executive","v"]]},
  {id:"abdulla_adel_ebrahim", n:"Abdulla Adel Ebrahim Alsherooqi", t:2, p:58, s:"finance", roles:[
    ["nbb","Assistant Board Secretary and Legal Counsel","executive","v"],
    ["nbb","Assistant Board Secretary and Legal Counsel","executive","v"]]},
  {id:"khalid_minwir_al", n:"Khalid Minwir Al Shammari", t:2, p:58, s:"finance", roles:[
    ["nbb","Legal Counsel and Board Secretary","executive","v"],
    ["nbb","Legal Counsel and Board Secretary","executive","v"]]},
  {id:"reem_nabeel_aldoy", n:"Reem Nabeel Aldoy", t:2, p:46, s:"finance", roles:[
    ["nbb","In-Business Risk & Control Senior Manager","executive","v"],
    ["nbb","Group First Line Risk, and Control Senior Manager","executive","v"]]},
  {id:"zaina_mohamed_al", n:"Zaina Mohamed Al Zayani", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Chief of Strategy & Sustainability","executive","v"],
    ["nbb","Group Chief of Strategy & Sustainability","executive","v"]]},
  {id:"hend_mohamed_mahmood", n:"Hend Mohamed Mahmood", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Chief Human Resources Officer","executive","v"],
    ["nbb","Group Chief Human Resources Officer","executive","v"]]},
  {id:"ali_abdulhasan_almajed", n:"Ali Abdulhasan Almajed", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Chief Information Security Officer","executive","v"],
    ["nbb","Group Chief Information Security Officer","executive","v"]]},
  {id:"omar_saad_aladhami", n:"Omar Saad AlAdhami", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Retail Digital Banking","executive","v"],
    ["nbb","Head of Retail Digital Banking","executive","v"]]},
  {id:"husain_majeed_askar", n:"Husain Majeed Askar Husain", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Capital Markets Trading","executive","v"],
    ["nbb","Head of Capital Markets Trading","executive","v"]]},
  {id:"subah_a_latif", n:"Subah A.Latif Al Zayani", t:2, p:60, s:"finance", roles:[
    ["nbb","Chief Executive, Retail Banking","executive","v"],
    ["nbb","Chief Executive, Retail Banking","executive","v"]]},
  {id:"rashid_abdulrehman_din", n:"Rashid Abdulrehman Din", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Head - Infrastructure Delivery","executive","v"],
    ["nbb","Group Head - Infrastructure Delivery","executive","v"]]},
  {id:"ali_al_moulani", n:"Ali Al-Moulani", t:2, p:58, s:"finance", roles:[
    ["nbb","Head of Treasury & ALM","executive","v"],
    ["nbb","Group Head Treasury & Asset Liability Management","executive","v"]]},
  {id:"ali_fareed_alshehab", n:"Ali Fareed Alshehab", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of HR Operations","executive","v"],
    ["nbb","Head of HR Operations","executive","v"]]},
  {id:"maram_buallay", n:"Maram Buallay", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Talent Acquisition, Performance Management & Business Partnerships","executive","v"],
    ["nbb","Head of Talent Acquisition, Performance Management & Business Partnerships","executive","v"]]},
  {id:"abdul_nasir_m", n:"Abdul Nasir M Rafique", t:2, p:58, s:"finance", roles:[
    ["nbb","Head of In Business Risk, Control & Governance","executive","v"],
    ["nbb","Group Head- First Line Risk, Control & Governance","executive","v"]]},
  {id:"aqeel_habib_hussain", n:"Aqeel Habib Hussain", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Enterprise Architecture","executive","v"],
    ["nbb","Head of Enterprise Architecture","executive","v"]]},
  {id:"p_gowri_shankar", n:"P.Gowri Shankar", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Core Solutions","executive","v"],
    ["nbb","Head of Core Solutions","executive","v"]]},
  {id:"ali_hasan_muslem", n:"Ali Hasan Muslem", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Liquidity & Market Risk","executive","v"],
    ["nbb","Group Head of Liquidity & Market Risk","executive","v"]]},
  {id:"jaafar_alansari", n:"Jaafar AlAnsari", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Retail Banking Branches","executive","v"],
    ["nbb","Head of Retail Banking Branches","executive","v"]]},
  {id:"osama_hasan_ali", n:"Osama Hasan Ali Zainaldeen", t:2, p:46, s:"finance", roles:[
    ["nbb","Senior Manager - Group Business Support","executive","v"],
    ["nbb","Senior Manager - Group Business Support","executive","v"]]},
  {id:"shadi_riad_barakat", n:"Shadi Riad Barakat", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Card Business","executive","v"]]},
  {id:"ali_mohamed_ghuloom", n:"Ali Mohamed Ghuloom", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Technology & Enterprise Architecture","executive","v"],
    ["nbb","Group Head of Technology & Enterprise Architecture","executive","v"]]},
  {id:"fatema_mohamed_ahmed", n:"Fatema Mohamed Ahmed", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Quality Assurance & Data Analytics","executive","v"],
    ["nbb","Head of Quality Assurance & Data Analytics","executive","v"]]},
  {id:"nabeel_mustafa", n:"Nabeel Mustafa", t:2, p:58, s:"finance", roles:[
    ["benefit","Vice Chairman","board","v"],
    ["nbb","Group Chief Operating Officer","executive","v"],
    ["nbb","Group Chief Operating Officer","executive","v"]]},
  {id:"sadeq_jaafar_kadhem", n:"Sadeq Jaafar Kadhem Dakail", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Regulatory & Overseas Branches Audit","executive","v"],
    ["nbb","Head Of Regulatory & Overseas Branches Audit","executive","v"]]},
  {id:"ahmed_faisal_almaskati", n:"Ahmed Faisal Almaskati", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Retail Products and Projects","executive","v"]]},
  {id:"murad_a_murad", n:"Murad A. Murad", t:2, p:52, s:"finance", roles:[
    ["lst_bkic","Director","board","v"]]},
  {id:"emad_jawad_bu", n:"Emad Jawad Bu Khamsin", t:2, p:52, s:"finance", roles:[
    ["lst_bkic","Director","board","v"]]},
  {id:"muna_sayed_ali", n:"Muna Sayed Ali Ebrahim Husain AlHashemi", t:2, p:52, s:"finance", roles:[
    ["benefit","Chairperson of the Board of Directors","board","v"],
    ["lst_bkic","Director","board","v"]]},
  {id:"mohamed_ebrahim_mohamed", n:"Mohamed Ebrahim Mohamed Ali Zainal", t:2, p:52, s:"finance", roles:[
    ["lst_bkic","Director","board","v"]]},
  {id:"bijan_khosrowshahi", n:"Bijan Khosrowshahi", t:2, p:52, s:"finance", roles:[
    ["lst_bkic","Director","board","v"]]},
  {id:"mohamed_ahmed_noor_b", n:"Mohamed Ahmed Noor Abdulqader Alrayed", t:2, p:52, s:"finance", roles:[
    ["lst_bkic","Director","board","v"]]},
  {id:"farid_joseph_saber", n:"Farid Joseph Saber", t:2, p:52, s:"finance", roles:[
    ["lst_bkic","Director","board","v"]]},
  {id:"abdulrahman_ali_saif", n:"Abdulrahman Ali Saif", t:2, p:52, s:"finance", roles:[
    ["lst_bkic","Director","board","v"]]},
  {id:"alaa_mohamed_aly", n:"Alaa Mohamed Aly ElZoheiry", t:2, p:52, s:"finance", roles:[
    ["lst_bkic","Director","board","v"]]},
  {id:"abdulla_salah_saleh", n:"Abdulla Salah Saleh Sultan Yusuf", t:2, p:60, s:"finance", roles:[
    ["lst_bkic","Chief Executive Officer","executive","v"]]},
  {id:"abdulla_a_a", n:"Abdulla A A Rahim", t:2, p:58, s:"finance", roles:[
    ["lst_bkic","Board Secretary","executive","v"]]},
  {id:"govindarajan_murali", n:"Govindarajan Murali", t:2, p:46, s:"finance", roles:[
    ["lst_bkic","Senior Manager - IT","executive","v"]]},
  {id:"amhed_abdulrahman_bucheeri", n:"Amhed Abdulrahman Bucheeri", t:2, p:46, s:"finance", roles:[
    ["lst_bkic","Senior Manager - Investment","executive","v"]]},
  {id:"abdulla_hassan_buhindi", n:"Abdulla Hassan Buhindi", t:2, p:62, s:"consumer_stap", roles:[
    ["bmmi","Chairman","board","v"],
    ["lst_dutyf","Chairman","board","v"]]},
  {id:"mohammed_farooq_almoayyed", n:"Mohammed Farooq Almoayyed", t:2, p:62, s:"consumer_stap", roles:[
    ["tamkeen","Board Member (BCCI Representative)","board","v"],
    ["bmmi","Vice-Chairman","board","v"]]},
  {id:"suhail_mohamed_hajee", n:"Suhail Mohamed Hajee", t:2, p:52, s:"consumer_stap", roles:[
    ["banader_hotels","Director","board","v"],
    ["bfc","Director","board","ns"],
    ["bmmi","Director","board","v"]]},
  {id:"ahmed_hussain_yateem", n:"Ahmed Hussain Yateem", t:2, p:52, s:"consumer_stap", roles:[
    ["bmmi","Director","board","v"]]},
  {id:"ahmed_ebrahim_yaqoob", n:"Ahmed Ebrahim Yaqoob Al Saad", t:2, p:52, s:"consumer_stap", roles:[
    ["bmmi","Director","board","v"]]},
  {id:"yusuf_abdulrahman_fakhroo", n:"Yusuf Abdulrahman Fakhroo", t:2, p:52, s:"consumer_stap", roles:[
    ["bmmi","Director","board","v"]]},
  {id:"ali_shawki_fakhroo", n:"Ali Shawki Fakhroo", t:2, p:52, s:"consumer_stap", roles:[
    ["bmmi","Director","board","v"]]},
  {id:"abbas_radhi", n:"Abbas Radhi", t:2, p:52, s:"consumer_stap", roles:[
    ["bmmi","Director","board","v"]]},
  {id:"ayachi_jomaa", n:"Ayachi Jomaa", t:2, p:46, s:"consumer_stap", roles:[
    ["alosra","Head of Alosra & FPU (Alosra Director)","executive","v"],
    ["bmmi","Head of Alosra & FPU","executive","v"]]},
  {id:"sami_haji", n:"Sami Haji", t:2, p:46, s:"consumer_stap", roles:[
    ["bmmi","Senior Manager of Facilities Management","executive","v"]]},
  {id:"ali_al_jabal", n:"Ali Al Jabal", t:2, p:46, s:"consumer_stap", roles:[
    ["bmmi","Senior Manager of Information Technology","executive","v"]]},
  {id:"may_almousawi", n:"May Almousawi", t:2, p:58, s:"consumer_stap", roles:[
    ["bmmi","Corporate Communications & CSR Manager / Board Secretary","executive","v"]]},
  {id:"ghassan_qassim_fakhroo", n:"Ghassan Qassim Fakhroo", t:2, p:62, s:"finance", roles:[
    ["lst_bnh","Vice Chairman","board","v"]]},
  {id:"jehad_yusuf_abdulla", n:"Jehad Yusuf Abdulla Amin", t:2, p:52, s:"finance", roles:[
    ["banader_hotels","Vice Chairman","board","v"],
    ["lst_bnh","Director","board","v"]]},
  {id:"ayad_saad_k", n:"Ayad Saad K Al Gosaibi", t:2, p:52, s:"finance", roles:[
    ["lst_bnh","Director","board","v"]]},
  {id:"sami_mohd_sharif", n:"Sami Mohd Sharif Zainal", t:2, p:52, s:"finance", roles:[
    ["lst_bnh","Director","board","v"]]},
  {id:"hala_farooq_yusuf", n:"Hala Farooq Yusuf Almoayyed", t:2, p:52, s:"finance", roles:[
    ["lst_bnh","Director","board","v"],
    ["lst_solid","Board Member","board","v"]]},
  {id:"hazem_alshaikh_mubarak", n:"Hazem Alshaikh Mubarak", t:2, p:52, s:"finance", roles:[
    ["lst_bnh","Director","board","v"]]},
  {id:"raed_abdulla_mohammed", n:"Raed Abdulla Mohammed Fakhri", t:2, p:60, s:"finance", roles:[
    ["bhb","Board Member","board","v"],
    ["lst_bnh","Group CEO","executive","v"]]},
  {id:"basel_ghali", n:"Basel Ghali", t:2, p:58, s:"finance", roles:[
    ["lst_bnh","Chief Financial Officer","executive","v"]]},
  {id:"ahmed_alaseeri", n:"Ahmed Alaseeri", t:2, p:58, s:"finance", roles:[
    ["lst_bnh","Chief Investment Officer - Direct Investments","executive","v"]]},
  {id:"dr_esam_a", n:"Dr. Esam A. Fakhro", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_cineco","Chairman","board","v"]]},
  {id:"abdulla_esam_abdulla", n:"Abdulla Esam Abdulla Fakhro", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_cineco","Vice-Chairman","board","v"]]},
  {id:"khaled_mohamed_j", n:"Khaled Mohamed J. Alhammadi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_family","Non-Executive Director","board","v"],
    ["lst_cineco","Director","board","v"]]},
  {id:"faisal_mohamed_yusuf", n:"Faisal Mohamed Yusuf A.R. Engineer", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_cineco","Director","board","v"]]},
  {id:"yusuf_fareed_yusuf", n:"Yusuf Fareed Yusuf AlMoayyed", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_cineco","Director","board","v"]]},
  {id:"yusuf_nabeel_yusuf", n:"Yusuf Nabeel Yusuf Ameen", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_cineco","Director","board","v"]]},
  {id:"ahmed_ebrahim_s", n:"Ahmed Ebrahim S. Ebrahim", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_cineco","Director","board","v"]]},
  {id:"fadel_mahmoud_mustafa", n:"Fadel Mahmoud Mustafa Abdulla", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_cineco","Deputy CEO","executive","v"]]},
  {id:"karima_farhad_hussain", n:"Karima Farhad Hussain Ridha", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_cineco","Chief Administrative Officer","executive","v"]]},
  {id:"nihal_ranjit_manahunga", n:"Nihal Ranjit Manahunga", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_cineco","Chief Accountant","executive","v"]]},
  {id:"jehad_yusuf_amin", n:"Jehad Yusuf Amin", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_bnh","Non-Executive Director","board","v"],
    ["lst_dutyf","Vice Chairman","board","v"]]},
  {id:"h_h_sh", n:"H.H Sh. Khalid Bin Ali Bin Khalifa Al Khalifa", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dutyf","Director","board","v"]]},
  {id:"shaikh_mohamed_bin_b_b", n:"Shaikh Mohamed Bin Ali Bin Mohamed Al Khalifa", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dutyf","Director","board","v"]]},
  {id:"mohamed_nabeel_al", n:"Mohamed Nabeel Al Zain", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dutyf","Director","board","v"]]},
  {id:"mohammed_a_rahman", n:"Mohammed A.Rahman Al Khan", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dutyf","Director","board","v"]]},
  {id:"ghassan_ebrahim_al", n:"Ghassan Ebrahim Al Sabbagh", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dutyf","Director","board","v"]]},
  {id:"jalal_mohammed_jalal", n:"Jalal Mohammed Jalal", t:2, p:52, s:"consumer_disc", roles:[
    ["jalal_sons","Chairman","board","v"],
    ["lst_dutyf","Director","board","v"]]},
  {id:"mohammed_farouk_yousif", n:"Mohammed Farouk Yousif Almoayyed", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dutyf","Director","board","v"]]},
  {id:"mohammed_jassim_mohammed", n:"Mohammed Jassim Mohammed Al Shaikh", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dutyf","Director","board","v"]]},
  {id:"amal_sayed_moustafa", n:"Amal Sayed Moustafa Mehles", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_dutyf","Director","board","v"]]},
  {id:"bassam_jassim_al", n:"Bassam Jassim Al Wardi", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_dutyf","Consultant to the Board of Directors","executive","v"]]},
  {id:"abdul_rauf_muhammad", n:"Abdul Rauf Muhammad", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_dutyf","Chief Financial Officer","executive","v"]]},
  {id:"nezar_yousif_kamal", n:"Nezar Yousif Kamal", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_dutyf","General Manager","executive","v"]]},
  {id:"sadeq_ismaeel_abdulaziz", n:"Sadeq Ismaeel Abdulaziz", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_dutyf","Board Secretary and CG Officer","executive","v"]]},
  {id:"nabeel_nooruddin_abdulla", n:"Nabeel Nooruddin Abdulla Nooruddin", t:2, p:62, s:"finance", roles:[
    ["lst_esterad","Chairman","board","v"]]},
  {id:"zayed_al_amin", n:"Zayed Al Amin", t:2, p:62, s:"finance", roles:[
    ["lst_esterad","Deputy Chairman","board","v"]]},
  {id:"fahad_abdulla_yateem", n:"Fahad Abdulla Yateem", t:2, p:52, s:"finance", roles:[
    ["lst_esterad","Director","board","v"]]},
  {id:"razi_al_merbati", n:"Razi Al Merbati", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Chief Executive Officer and Board Member","executive","v"],
    ["lst_esterad","Director","board","v"]]},
  {id:"ali_isa_ahmed", n:"Ali Isa Ahmed Abdulrahim Abdulla", t:2, p:52, s:"finance", roles:[
    ["lst_esterad","Director","board","v"]]},
  {id:"faris_al_kooheji", n:"Faris Al Kooheji", t:2, p:52, s:"finance", roles:[
    ["lst_esterad","Director","board","v"]]},
  {id:"mazen_ibrahim_abdulkarim", n:"Mazen Ibrahim Abdulkarim", t:2, p:52, s:"finance", roles:[
    ["gic","Board Member (Bahrain)","board","v"],
    ["lst_esterad","Director","board","v"]]},
  {id:"ahmed_abdulrahman", n:"Ahmed Abdulrahman", t:2, p:60, s:"finance", roles:[
    ["vcbank","Acting Chief Executive Officer","executive","v"],
    ["vcbank","Vice Chairman of the Board","board","v"],
    ["lst_esterad","Chief Executive Officer","executive","v"]]},
  {id:"nasir_maqsood", n:"Nasir Maqsood", t:2, p:58, s:"finance", roles:[
    ["lst_esterad","Chief Financial Officer","executive","v"]]},
  {id:"tareq_abdulmalek", n:"Tareq Abdulmalek", t:2, p:46, s:"finance", roles:[
    ["lst_esterad","Head of Finance, Operations & Administration","executive","v"]]},
  {id:"sameera_albulushi", n:"Sameera AlBulushi", t:2, p:58, s:"finance", roles:[
    ["lst_esterad","Board Secretary","executive","v"]]},
  {id:"abdul_latif_khalid", n:"Abdul Latif Khalid Al-Aujan", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_family","Chairman (until Jul 2026)","board","v","former:until Jul 2026"]]},
  {id:"ahmed_janahi", n:"Ahmed Janahi", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_family","Vice Chairman (until Jul 2026)","board","v","former:until Jul 2026"],
    ["lst_ghg","Group CEO","executive","v"]]},
  {id:"bashar_mohammed_ali", n:"Bashar Mohammed Ali Al Hassan", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_family","Director (until Jul 2026)","board","v","former:until Jul 2026"]]},
  {id:"farooq_mohamed_h", n:"Farooq Mohamed H. Alkhaja", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_family","Independent Director","board","v"]]},
  {id:"sharif_mohamed_sharif", n:"Sharif Mohamed Sharif Ahmadi", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_family","Director (until Jul 2026)","board","v","former:until Jul 2026"]]},
  {id:"reem_alrayes", n:"Reem Alrayes", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_family","Director (until Jul 2026)","board","v","former:until Jul 2026"],
    ["lst_ghg","Legal Counsel, Compliance and Board Secretary","executive","v"]]},
  {id:"mohamed_algharbi", n:"Mohamed Algharbi", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_family","Director (until Jul 2026)","board","v","former:until Jul 2026"],
    ["lst_ghg","Chief Financial Officer","executive","v"]]},
  {id:"abdul_haseeb", n:"Abdul Haseeb", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_family","Financial Controller, Compliance and Board Secretary","executive","v"]]},
  {id:"ghazi_faisal_alhajeri", n:"Ghazi Faisal Alhajeri", t:2, p:62, s:"finance", roles:[
    ["gfh","Vice Chairman","board","v"]]},
  {id:"rashid_nasser_al", n:"Rashid Nasser Al Kaabi", t:2, p:52, s:"finance", roles:[
    ["gfh","Board Member","board","v"]]},
  {id:"fawaz_talal_al", n:"Fawaz Talal Al Tamimi", t:2, p:52, s:"finance", roles:[
    ["gfh","Board Member","board","v"]]},
  {id:"darwish_abdulla_darwish", n:"Darwish Abdulla Darwish Ahmed Alketbi", t:2, p:52, s:"finance", roles:[
    ["gfh","Board Member","board","v"]]},
  {id:"abdulaziz_albassam", n:"Abdulaziz AlBassam", t:2, p:52, s:"finance", roles:[
    ["gfh","Board Member","board","v"]]},
  {id:"george_nicholas_judd", n:"George Nicholas Judd", t:2, p:60, s:"finance", roles:[
    ["gfh","CEO London Office","executive","v"]]},
  {id:"rajeev_gogia", n:"Rajeev Gogia", t:2, p:58, s:"finance", roles:[
    ["gfh","Group Chief Financial Officer","executive","v"]]},
  {id:"luay_hasan_hussain", n:"Luay Hasan Hussain Ahmadi", t:2, p:60, s:"finance", roles:[
    ["gfh","Managing Director Global Haed of Institution","executive","v"]]},
  {id:"nael_mustafa", n:"Nael Mustafa", t:2, p:60, s:"finance", roles:[
    ["gfh","Managing Director","executive","v"]]},
  {id:"karim_mohamed_ali", n:"Karim Mohamed Ali Ziwar", t:2, p:58, s:"finance", roles:[
    ["gfh","Manager Director","executive","v"]]},
  {id:"shaikha_minwa_bint", n:"Shaikha Minwa Bint Ali Bin Khalifa Al khalifa", t:2, p:52, s:"finance", roles:[
    ["gfh","Independent Director","board","v"]]},
  {id:"abdulla_jehad_abdulla", n:"Abdulla Jehad Abdulla Al Zain", t:2, p:52, s:"finance", roles:[
    ["gfh","Independent Director","board","v"]]},
  {id:"mohamed_alhusaini", n:"Mohamed Alhusaini", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"khurshid_alam", n:"Khurshid Alam", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"ameen_murad", n:"Ameen Murad", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"azam_haq", n:"Azam Haq", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"sahar_khunji", n:"Sahar Khunji", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"mohamed_zainal", n:"Mohamed Zainal", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"zeyad_alhaj", n:"Zeyad Alhaj", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"sahar_qanati", n:"Sahar Qanati", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"ameen_ameeri", n:"Ameen Ameeri", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"muhammad_sameer_azam", n:"Muhammad Sameer Azam", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"samana_abdulkarim", n:"Samana AbdulKarim", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"kapil_kothari", n:"Kapil Kothari", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"hayk_aramyan", n:"Hayk Aramyan", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"salman_matar", n:"Salman Matar", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"nader_moustafa_fouad", n:"Nader Moustafa Fouad", t:2, p:58, s:"finance", roles:[
    ["gfh","Director- Placement & Relationship","executive","v"]]},
  {id:"niraj_varia", n:"Niraj Varia", t:2, p:52, s:"finance", roles:[
    ["gfh","Director IT Audit","board","v"]]},
  {id:"hazem_hebaishi", n:"Hazem Hebaishi", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"mohammad_yahya_ahmad", n:"Mohammad Yahya Ahmad", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"khalid_waheed_abdulrahman", n:"Khalid Waheed Abdulrahman", t:2, p:58, s:"finance", roles:[
    ["gfh","Director - Chief Information Security Officer","executive","v"]]},
  {id:"mohamed_jaafar_akbar", n:"Mohamed Jaafar Akbar Ali", t:2, p:58, s:"finance", roles:[
    ["gfh","Sr. Director","executive","v"]]},
  {id:"saleh_khan", n:"Saleh Khan", t:2, p:60, s:"finance", roles:[
    ["gfh","Managing Director","executive","v"]]},
  {id:"aala_faisal_al", n:"Aala Faisal Al Saleh", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Executive Director","executive","v"]]},
  {id:"ahmed_abdullatif", n:"Ahmed Abdullatif", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"yousif_al_ansari", n:"Yousif Al Ansari", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"thamer_ghaith", n:"Thamer Ghaith", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"mohamed_alshehabi", n:"Mohamed Alshehabi", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"mohamed_al_mualla", n:"Mohamed Al Mualla", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"hussein_allie", n:"Hussein Allie", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"ashraf_emam", n:"Ashraf Emam", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"amani_abdulla_alaradi", n:"Amani Abdulla AlAradi", t:2, p:60, s:"finance", roles:[
    ["gfh","CEO Office Manager","executive","v"]]},
  {id:"ayat_hafadh", n:"Ayat Hafadh", t:2, p:60, s:"finance", roles:[
    ["gfh","CEO Office Manager","executive","v"]]},
  {id:"hesham_alrayes", n:"Hesham Alrayes", t:2, p:60, s:"finance", roles:[
    ["gfh","Chief Executive Officer and Board Member","executive","v"]]},
  {id:"hammad_younis", n:"Hammad Younis", t:2, p:58, s:"finance", roles:[
    ["gfh","Chief Investment Management","executive","v"]]},
  {id:"ali_abdulla_almutawa", n:"Ali Abdulla Almutawa", t:2, p:58, s:"finance", roles:[
    ["gfh","Chief Information Security Officer","executive","v"]]},
  {id:"bahaa_al_marzooq", n:"Bahaa Al Marzooq", t:2, p:58, s:"finance", roles:[
    ["gfh","Chief Internal Audit","executive","v"]]},
  {id:"pietro_giuseppe_lorenzo", n:"Pietro Giuseppe Lorenzo Bruno de Libero", t:2, p:58, s:"finance", roles:[
    ["gfh","Board Secretary and Chief Legal Officer","executive","v"]]},
  {id:"ayman_zaidan", n:"Ayman Zaidan", t:2, p:58, s:"finance", roles:[
    ["gfh","Group Chief - Treasury & Financial Institutions","executive","v"]]},
  {id:"ali_alshamma", n:"Ali Alshamma", t:2, p:58, s:"finance", roles:[
    ["singapore_gulf_bank","Chief Financial Officer","executive","ns"],
    ["gfh","CFO Treasury & Capital Market","executive","v"]]},
  {id:"husain_abbas", n:"Husain Abbas", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Executive Director","executive","v"]]},
  {id:"salma_nader_dahwa", n:"Salma Nader Dahwa", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Executive Director","executive","v"]]},
  {id:"h_e_sheikh", n:"H.E. Sheikh Abdullah S M Al-Manea", t:2, p:62, s:"finance", roles:[
    ["gfh","Chairman of Sharia Supervisory Board","board","v"]]},
  {id:"nidham_mohamed_saleh", n:"Nidham Mohamed Saleh Yaqoubi", t:2, p:52, s:"finance", roles:[
    ["gfh","Sharia Supervisory Board Member","board","v"]]},
  {id:"fareed_mohamed_hadi", n:"Fareed Mohamed Hadi AlAbbasi", t:2, p:52, s:"finance", roles:[
    ["gfh","Sharia Supervisory Board Member","board","v"]]},
  {id:"dr_abdulaziz_khalifa", n:"Dr.AbdulAziz Khalifa Al-Qassar", t:2, p:52, s:"finance", roles:[
    ["gfh","Sharia Supervisory Board Member","board","v"]]},
  {id:"maryam_jowhary", n:"Maryam Jowhary", t:2, p:58, s:"finance", roles:[
    ["gfh","Executive Director - Compliance and AML","executive","v"]]},
  {id:"hamza_salem", n:"Hamza Salem", t:2, p:58, s:"finance", roles:[
    ["gfh","Executive Director- Legal","executive","v"]]},
  {id:"fatema_kamal", n:"Fatema Kamal", t:2, p:60, s:"finance", roles:[
    ["gfh","Managing Director","executive","v"]]},
  {id:"talal_nabeel_al", n:"Talal Nabeel Al Mahroos", t:2, p:58, s:"finance", roles:[
    ["infracorp","Chief Executive Officer (succeeding Majed Al Khan)","executive","v"],
    ["gfh","Chief of Development Infrastructure Investments","executive","v"]]},
  {id:"bashar_ali_al", n:"Bashar Ali Al Shaikh", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"nasr_bayoumi", n:"Nasr Bayoumi", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"khaled_basri", n:"Khaled Basri", t:2, p:60, s:"finance", roles:[
    ["gfh","Managing Director","executive","v"]]},
  {id:"ahmed_jamsheer", n:"Ahmed Jamsheer", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"mazin_al_ghareeb", n:"Mazin Al Ghareeb", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"farhan_khan", n:"Farhan Khan", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"naser_abdulhameed_al", n:"Naser Abdulhameed Al Naser", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"abdulrahman_saif", n:"Abdulrahman Saif", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"noor_burdestani", n:"Noor Burdestani", t:2, p:58, s:"finance", roles:[
    ["gfh","Executive Secretary","executive","v"]]},
  {id:"hesham_al_qassab", n:"Hesham Al Qassab", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Executive Director","executive","v"]]},
  {id:"mohamed_abdulsalam", n:"Mohamed AbdulSalam", t:2, p:46, s:"finance", roles:[
    ["gfh","Head of Sharia","executive","v"]]},
  {id:"khaled_abdulla_al", n:"Khaled Abdulla Al Awadhi", t:2, p:46, s:"finance", roles:[
    ["gfh","Head of Internal Control","executive","v"]]},
  {id:"mohamed_khonji", n:"Mohamed Khonji", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Executive Director","executive","v"]]},
  {id:"muneera_isa", n:"Muneera Isa", t:2, p:46, s:"finance", roles:[
    ["gfh","Head of Human Resources Management","executive","v"]]},
  {id:"mohamed_abdulmalik", n:"Mohamed AbdulMalik", t:2, p:46, s:"finance", roles:[
    ["gfh","Head of Placement managment","executive","v"]]},
  {id:"nupur_daga", n:"Nupur Daga", t:2, p:46, s:"finance", roles:[
    ["gfh","Head of Administration & Finance","executive","v"]]},
  {id:"harri_ashford", n:"Harri Ashford", t:2, p:46, s:"finance", roles:[
    ["gfh","Head of Compliance - GFH Partners","executive","v"]]},
  {id:"hamad_khaled_alhammad", n:"Hamad Khaled AlHammad", t:2, p:46, s:"finance", roles:[
    ["gfh","Head of Compliance - GFH Capital Kuwait","executive","v"]]},
  {id:"mohamed_altamimi", n:"Mohamed Altamimi", t:2, p:60, s:"finance", roles:[
    ["gfh","Managing Director","executive","v"]]},
  {id:"isa_yusuf_hatem", n:"Isa Yusuf Hatem Sultan", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"ali_zeitoun", n:"Ali Zeitoun", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"ahmed_yousif_mohamed", n:"Ahmed Yousif Mohamed", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"yastil_kunnie", n:"Yastil Kunnie", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"eman_mohamed", n:"Eman Mohamed", t:2, p:52, s:"finance", roles:[
    ["gfh","Executive Director","board","v"]]},
  {id:"anand_krishnan", n:"Anand Krishnan", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"hardik_gor", n:"Hardik Gor", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"zain_al_mulla", n:"Zain Al Mulla", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"fuad_alalem", n:"Fuad Alalem", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"aleksandr_vasilev", n:"Aleksandr Vasilev", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"mohamed_alwazzan", n:"Mohamed Alwazzan", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"robert_everson", n:"Robert Everson", t:2, p:58, s:"finance", roles:[
    ["gfh","Director - Real Estate","executive","v"]]},
  {id:"khaled_abdulmajeed_abdulkari", n:"Khaled Abdulmajeed Abdulkarim", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"ruqaya_hameed_neama", n:"Ruqaya Hameed Neama", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"ashish_agrawal", n:"Ashish Agrawal", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"hesham_hadi_h", n:"Hesham Hadi H. Hasan", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"issam_kerriou", n:"Issam Kerriou", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"shaima_jaffar_radhi", n:"Shaima Jaffar Radhi", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"talal_hashem", n:"Talal Hashem", t:2, p:58, s:"finance", roles:[
    ["gfh","Senior Director","executive","v"]]},
  {id:"imran_khalid_rafiq", n:"Imran Khalid Rafiq", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"anant_kumar", n:"Anant Kumar", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"dhruv_gupta", n:"Dhruv Gupta", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"jayesh_shesmal_malvi", n:"Jayesh Shesmal Malvi", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"huggins_kayira", n:"Huggins Kayira", t:2, p:58, s:"finance", roles:[
    ["gfh","Deputy Manager IT Audit","executive","v"]]},
  {id:"farah_baqer", n:"Farah Baqer", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"sheireen_ebrahim_seroori", n:"Sheireen Ebrahim Seroori", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"hanan_abdulhameed_ahmed", n:"Hanan Abdulhameed Ahmed", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"marwa_aloraibi", n:"Marwa AlOraibi", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"khaled_fuad_zainal", n:"Khaled Fuad Zainal", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"ahmed_abdulqasim", n:"Ahmed Abdulqasim", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"agzayle_saleh_al", n:"Agzayle Saleh Al Jowaied", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"ammar_mohammed_bureshaid", n:"Ammar Mohammed Bureshaid", t:2, p:52, s:"finance", roles:[
    ["gfh","Director","board","v"]]},
  {id:"ali_abudrees", n:"Ali Abudrees", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager","executive","v"]]},
  {id:"bassam_ghassan_beidas", n:"Bassam Ghassan Beidas", t:2, p:46, s:"finance", roles:[
    ["gfh","Senior Manager - ALM","executive","v"]]},
  {id:"latifa_salah_abdulla", n:"Latifa Salah Abdulla Ghali", t:2, p:58, s:"finance", roles:[
    ["gfh","Officer - Sharia and Corporate Secretary","executive","v"]]},
  {id:"fatima_mohamed_salem", n:"Fatima Mohamed Salem", t:2, p:58, s:"finance", roles:[
    ["gfh","Coordinator","executive","v"]]},
  {id:"sara_redha_ghuloom", n:"Sara Redha Ghuloom Ali", t:2, p:58, s:"finance", roles:[
    ["gfh","Officer - Board Secretary & Corporate Governance","executive","v"]]},
  {id:"lamya_darwish", n:"Lamya Darwish", t:2, p:58, s:"finance", roles:[
    ["gfh","Coordinator","executive","v"]]},
  {id:"hala_almoayyed", n:"Hala Almoayyed", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_ghg","Vice Chairman","board","v"]]},
  {id:"mohammed_jassim_buzizi", n:"Mohammed Jassim Buzizi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ghg","Director","board","v"]]},
  {id:"adel_husain_mahdi", n:"Adel Husain Mahdi Al Maskati", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ghg","Director","board","v"]]},
  {id:"jasim_hasan_yusuf", n:"Jasim Hasan Yusuf Abdulaal", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ghg","Director","board","v"]]},
  {id:"suha_saeed_ali", n:"Suha Saeed Ali Karzoon", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ghg","Director","board","v"]]},
  {id:"mohamed_sharif_ahmadi", n:"Mohamed Sharif Ahmadi", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ghg","Director","board","v"]]},
  {id:"zain_al_amer", n:"Zain Al Amer", t:2, p:52, s:"consumer_disc", roles:[
    ["bahrain_golf_course","Board Member","board","v"],
    ["lst_ghg","Director","board","v"]]},
  {id:"fahad_kanoo", n:"Fahad Kanoo", t:2, p:52, s:"consumer_disc", roles:[
    ["kanoo_logistics","President, Kanoo Logistics","executive","v"],
    ["lst_ghg","Director","board","v"],
    ["kanoo_machinery","Vice President, Kanoo Industrial & Energy","executive","ns"],
    ["kanoo_energy","Vice President, Kanoo Industrial & Energy","executive","ns"]]},
  {id:"yousif_al_manea", n:"Yousif Al Manea", t:2, p:46, s:"consumer_disc", roles:[
    ["kanoo_logistics","Chief Executive Officer (former)","executive","v","former:until 2021"]]},
  {id:"andrew_john_day", n:"Andrew John Day", t:2, p:52, s:"consumer_disc", roles:[
    ["edamah","Board Member (Non-Executive Director)","board","v"],
    ["lst_ghg","Director","board","v"]]},
  {id:"husain_al_shehab", n:"Husain Al Shehab", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ghg","Director","board","v"]]},
  {id:"feras_ali_abdulla", n:"Feras Ali Abdulla Almari", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_ghg","Manager - Finance & Reporting","executive","v"]]},
  {id:"amit_puri", n:"Amit Puri", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_ghg","Director of Human Resources and Development","executive","v"]]},
  {id:"shuvendu_bakshi", n:"Shuvendu Bakshi", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_ghg","Director of Projects","executive","v"]]},
  {id:"amit_kumar", n:"Amit Kumar", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_ghg","Director of Finance (GBI)","executive","v"]]},
  {id:"maria_victorina_urbano", n:"Maria Victorina Urbano Guarin", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_ghg","PA to CFO","executive","v"]]},
  {id:"somaya_hasan_ali", n:"Somaya Hasan Ali", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_ghg","PA to CEO","executive","v"]]},
  {id:"majd_hamamouchi", n:"Majd Hamamouchi", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_ghg","Director - Acquisition & Business Development","executive","v"]]},
  {id:"charbel_hanna", n:"Charbel Hanna", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_ghg","Area General Manager","executive","v"]]},
  {id:"yaqoub_bander", n:"Yaqoub Bander", t:2, p:52, s:"finance", roles:[
    ["lst_inovest","Board Member- Independent Director","board","v"]]},
  {id:"hazem_el_bakry", n:"Hazem El Bakry", t:2, p:52, s:"finance", roles:[
    ["lst_inovest","Board Member - Executive Director","board","v"]]},
  {id:"ahmed_al_bassam", n:"Ahmed Al Bassam", t:2, p:52, s:"finance", roles:[
    ["lst_inovest","Board Member- Independent Director","board","v"]]},
  {id:"abdulaziz_fahad_dakheel", n:"Abdulaziz Fahad Dakheel", t:2, p:52, s:"finance", roles:[
    ["lst_inovest","Board Member - Executive Director","board","v"]]},
  {id:"abdulla_mohamed_alabduljader", n:"Abdulla Mohamed Alabduljader", t:2, p:52, s:"finance", roles:[
    ["lst_inovest","Board Member- Independent Director","board","v"]]},
  {id:"hussain_abdulhameed_al", n:"Hussain Abdulhameed Al Shehab", t:2, p:52, s:"finance", roles:[
    ["lst_inovest","Board Member- Independent Director","board","v"]]},
  {id:"mohammed_abdulwahab_almatook", n:"Mohammed Abdulwahab Almatook", t:2, p:52, s:"finance", roles:[
    ["lst_inovest","Board Member- Independent Director","board","v"]]},
  {id:"sheikh_dr_hamad", n:"Sheikh Dr. Hamad Al-Mazrouei", t:2, p:62, s:"finance", roles:[
    ["lst_inovest","Sharia Supervisory Board - Chairman","board","v"]]},
  {id:"shaikh_dr_abdulrahman", n:"Shaikh Dr. Abdulrahman Al-Baloul", t:2, p:62, s:"finance", roles:[
    ["lst_inovest","Sharia Supervisory Board - Vice Chairman","board","v"]]},
  {id:"shaikh_dr_mohamad", n:"Shaikh Dr. Mohamad AlShurafa", t:2, p:52, s:"finance", roles:[
    ["lst_inovest","Sharia Supervisory Board - Member","board","v"]]},
  {id:"abdulqawi_radman", n:"Abdulqawi Radman", t:2, p:58, s:"finance", roles:[
    ["lst_inovest","Chief Investment Officer","executive","v"]]},
  {id:"khalil_jaafar_hasan", n:"Khalil Jaafar Hasan", t:2, p:58, s:"finance", roles:[
    ["lst_inovest","Director-Investment","executive","v"]]},
  {id:"lamya_bineid", n:"Lamya Bineid", t:2, p:58, s:"finance", roles:[
    ["lst_inovest","Director - Humen Resources","executive","v"]]},
  {id:"ali_abdulnabi_haji", n:"Ali Abdulnabi Haji", t:2, p:58, s:"finance", roles:[
    ["lst_inovest","Director - Risk Management","executive","v"]]},
  {id:"yusuf_ebrahim_khalil", n:"Yusuf Ebrahim Khalil Maraghi", t:2, p:46, s:"finance", roles:[
    ["lst_inovest","Head of HR and Finance","executive","v"]]},
  {id:"riyadh_mahmood_mulla", n:"Riyadh Mahmood Mulla", t:2, p:58, s:"finance", roles:[
    ["lst_inovest","Board Secretary and Shareholder Affairs","executive","v"]]},
  {id:"ahmed_mahmood_khameeri", n:"Ahmed Mahmood Khameeri", t:2, p:46, s:"finance", roles:[
    ["lst_inovest","Head of Compliance Department","executive","v"]]},
  {id:"hamad_abdulla_zainalabedeen", n:"Hamad Abdulla Zainalabedeen", t:2, p:46, s:"finance", roles:[
    ["lst_inovest","Head of Internal Audit","executive","v"]]},
  {id:"dalal_yousif_al", n:"Dalal Yousif Al Qahtani", t:2, p:58, s:"finance", roles:[
    ["lst_inovest","Executive Secretary","executive","v"]]},
  {id:"prince_amr_mohamed", n:"Prince Amr Mohamed AlFaisal Aal-Saud", t:2, p:62, s:"finance", roles:[
    ["lst_ithmr","Chairman","board","v"]]},
  {id:"tunko_dato_ya", n:"Tunko Dato Ya'acob Bin Tunku Abdulla", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Board Member","board","v"]]},
  {id:"juma_hasan_abull", n:"Juma Hasan Abull", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Board Member","board","v"]]},
  {id:"amani_khaled_mohammad", n:"Amani Khaled Mohammad Bouresli", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Board Member","board","v"]]},
  {id:"sheikh_mohamed_el", n:"Sheikh Mohamed El Khereiji", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Board Member","board","v"]]},
  {id:"elham_ebrahim_abdulla", n:"Elham Ebrahim Abdulla Hasan", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Board Member","board","v"]]},
  {id:"sheikh_abdullah_sulaiman", n:"Sheikh Abdullah Sulaiman Al Manee a", t:2, p:62, s:"finance", roles:[
    ["lst_ithmr","Chairman - Sharia Supervisory Board","board","v"]]},
  {id:"sheikh_dr_nedham", n:"Sheikh Dr. Nedham Yaqouby", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Member - Sharia Supervisory Board","board","v"]]},
  {id:"sheikh_dr_osama", n:"Sheikh Dr. Osama Mohamed Saad Bahar", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Member - Sharia Supervisory Board","board","v"]]},
  {id:"sheikh_mohsin_al", n:"Sheikh Mohsin Al Asfoor", t:2, p:52, s:"finance", roles:[
    ["lst_ithmr","Member - Sharia Supervisory Board","board","v"]]},
  {id:"mohamed_ahmed_bucheeri", n:"Mohamed Ahmed Bucheeri", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Senior Manager - Asset Management","executive","v"]]},
  {id:"einas_mohamed_raheemi", n:"Einas Mohamed Raheemi", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Ex. Sr. Manager - Head of Enterprise Support Services & Sustainability","executive","v"]]},
  {id:"khalil_ebrahim_ali", n:"Khalil Ebrahim Ali Alasfoor", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Head of Risk Management Department","executive","v"]]},
  {id:"saqib_mustafa_mahmood", n:"Saqib Mustafa Mahmood", t:2, p:58, s:"finance", roles:[
    ["lst_ithmr","Chief Financial Officer","executive","v"]]},
  {id:"maysan_faisal_salih", n:"Maysan Faisal Salih Almaskati", t:2, p:60, s:"finance", roles:[
    ["lst_ithmr","Chief Executive Officer","executive","v"]]},
  {id:"hani_ali_ghayath", n:"Hani Ali Ghayath", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Head of IT","executive","v"]]},
  {id:"nayef_naser_yusuf", n:"Nayef Naser Yusuf Mohamed AlNaser", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Executive Senior Manager","executive","v"]]},
  {id:"husain_ahmed_husain", n:"Husain Ahmed Husain Haider", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Senior Manager","executive","v"]]},
  {id:"khalid_ahmed_al", n:"Khalid Ahmed Al-Abbasi", t:2, p:58, s:"finance", roles:[
    ["lst_ithmr","Manager - Financial Control Ithmaar Holding B.S.C.","executive","v"]]},
  {id:"sreejith_kp", n:"Sreejith KP", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Senior Manager - Financial Control","executive","v"]]},
  {id:"bushra_ahmed_baqer", n:"Bushra Ahmed Baqer", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Senior Manager - Risk Management","executive","v"]]},
  {id:"mohamed_jamal_aish", n:"Mohamed Jamal Aish", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Senior Manager - Compliance & AML","executive","v"]]},
  {id:"mohamed_malalla_mohamed", n:"Mohamed Malalla Mohamed Ali Hasan", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Senior Manager","executive","v"]]},
  {id:"ramla_a_redha", n:"Ramla A.Redha Hussain Ali", t:2, p:58, s:"finance", roles:[
    ["lst_ithmr","Manager - Credit Administration","executive","v"]]},
  {id:"nada_albastaki", n:"Nada Albastaki", t:2, p:58, s:"finance", roles:[
    ["lst_ithmr","Manager - Credit Risk and Governance","executive","v"]]},
  {id:"mohammed_ali_mohammed", n:"Mohammed Ali Mohammed Safar", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Assistant General Manager, Business Group","executive","v"]]},
  {id:"murtaza_saiffdeen", n:"Murtaza SaiffDeen", t:2, p:58, s:"finance", roles:[
    ["lst_ithmr","Account Director (Gulf Marcom Marketing Co.WLL)","executive","v"]]},
  {id:"fatema_abdulla_mufeez", n:"Fatema Abdulla Mufeez", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Head of Legal, Compliance & AML and Corporate Secretary","executive","v"]]},
  {id:"amr_al_shaher", n:"Amr Al Shaher", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Head of Corporate Banking","executive","v"]]},
  {id:"noora_abdulkarim_murad", n:"Noora Abdulkarim Murad", t:2, p:58, s:"finance", roles:[
    ["lst_ithmr","Manager - Financial Control","executive","v"]]},
  {id:"yusuf_abdulla_taqi", n:"Yusuf Abdulla Taqi", t:2, p:62, s:"finance", roles:[
    ["lst_khaleeji","Chairman","board","v"]]},
  {id:"razi_abdulghaffar_almurbati", n:"Razi Abdulghaffar Almurbati", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Director","board","v"]]},
  {id:"sh_ahmed_bin", n:"SH. Ahmed Bin Isa Al Khalifa", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Director","board","v"]]},
  {id:"riyadh_eid_al", n:"Riyadh Eid Al Yaqoob", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Director","board","v"]]},
  {id:"ali_murad_ali", n:"Ali Murad Ali Murad", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Director","board","v"]]},
  {id:"mazen_ebrahim_abdulkarim", n:"Mazen Ebrahim Abdulkarim", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Director","board","v"]]},
  {id:"h_e_ayman", n:"H.E. Ayman Tawfiq Almoayed", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Director","board","v"]]},
  {id:"dawood_mohammad_alghoul", n:"Dawood Mohammad AlGhoul", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Director","board","v"]]},
  {id:"sattam_sulaiman_algosaibi", n:"Sattam Sulaiman Algosaibi", t:2, p:60, s:"finance", roles:[
    ["lst_khaleeji","CEO","executive","v"]]},
  {id:"amena_samir_saffy", n:"Amena Samir Saffy", t:2, p:60, s:"finance", roles:[
    ["lst_khaleeji","CEO office Manager","executive","v"]]},
  {id:"abdulkarim_mohamed_al", n:"Abdulkarim Mohamed Al Zakari", t:2, p:58, s:"finance", roles:[
    ["lst_khaleeji","Chief Financial Officer","executive","v"]]},
  {id:"amit_yashpal", n:"Amit Yashpal", t:2, p:58, s:"finance", roles:[
    ["lst_khaleeji","Chief Risk Officer","executive","v"]]},
  {id:"muna_ghuloom_hussain", n:"Muna Ghuloom Hussain Abdulla", t:2, p:46, s:"finance", roles:[
    ["lst_khaleeji","Head of Credit Management","executive","v"]]},
  {id:"osama_ali_nasr", n:"Osama Ali Nasr", t:2, p:58, s:"finance", roles:[
    ["lst_khaleeji","Chief Technology Officer","executive","v"]]},
  {id:"nawaf_abdulsalam_yousif", n:"Nawaf Abdulsalam Yousif Al-Hosani", t:2, p:58, s:"finance", roles:[
    ["lst_khaleeji","Manager- Sharia'a Department","executive","v"]]},
  {id:"fatima_ahmed_al", n:"Fatima Ahmed Al Binali", t:2, p:46, s:"finance", roles:[
    ["lst_khaleeji","Head of HR","executive","v"]]},
  {id:"kaltham_ghuloom_ismail", n:"Kaltham Ghuloom Ismail", t:2, p:46, s:"finance", roles:[
    ["lst_khaleeji","Head of Internal Control Unit","executive","v"]]},
  {id:"fajer_sami_albusmait", n:"Fajer Sami AlBusmait", t:2, p:46, s:"finance", roles:[
    ["lst_khaleeji","Head of Compliance","executive","v"]]},
  {id:"ameera_ahmed_al", n:"Ameera Ahmed Al Abbasi", t:2, p:46, s:"finance", roles:[
    ["lst_khaleeji","Head of Retail Banking","executive","v"]]},
  {id:"roomi_siddiqui", n:"Roomi Siddiqui", t:2, p:46, s:"finance", roles:[
    ["lst_khaleeji","Head of Treasury","executive","v"]]},
  {id:"mohamed_ebrahim_al", n:"Mohamed Ebrahim Al Hashimi", t:2, p:46, s:"finance", roles:[
    ["lst_khaleeji","Head of Operations","executive","v"]]},
  {id:"ahmed_mohamed_burashid", n:"Ahmed Mohamed Burashid", t:2, p:46, s:"finance", roles:[
    ["sico_wealth","Chief Executive Officer","executive","ns"],
    ["lst_khaleeji","Head of Corporate Banking, Investment","executive","v"]]},
  {id:"maitham_abdulhameed_abbas", n:"Maitham Abdulhameed Abbas", t:2, p:46, s:"finance", roles:[
    ["lst_khaleeji","Head of Business Development","executive","v"]]},
  {id:"mohamed_abbas_radhi", n:"Mohamed Abbas Radhi", t:2, p:46, s:"finance", roles:[
    ["lst_khaleeji","Head of Anti-Finacial Crime","executive","v"]]},
  {id:"nezam_mohammed_saleh", n:"Nezam Mohammed Saleh Yaquby", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Sharia'a Superisory Board Member","board","v"]]},
  {id:"dr_fareed_mohammed", n:"Dr.Fareed Mohammed Abdulqader Hadi", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Sharia'a Superisory Board Member","board","v"]]},
  {id:"dr_fareed_yakub", n:"Dr.Fareed Yakub Yousif Al Muftah", t:2, p:62, s:"finance", roles:[
    ["lst_khaleeji","Sharia'a Superisory Chairman","board","v"]]},
  {id:"abdulla_ahmed_nass", n:"Abdulla Ahmed Nass", t:2, p:62, s:"industry", roles:[
    ["lst_nass","Chairman","board","v"]]},
  {id:"sameer_abdulla_nass", n:"Sameer Abdulla Nass", t:2, p:62, s:"industry", roles:[
    ["nass_dredging","Chairman and Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_electrical","Chairman and Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_mechanical","Chairman and Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_contracting","Chairman and Executive Director (Nass Corporation group board)","board","ns"],
    ["asu_bahrain","Chairman, Board of Directors","board","v"],
    ["lst_nass","Deputy Chairman &Managing Director","executive","v"]]},
  {id:"ghazi_abdulla_nass", n:"Ghazi Abdulla Nass", t:2, p:52, s:"industry", roles:[
    ["lst_nass","Director","board","v"]]},
  {id:"adel_abdulla_nass", n:"Adel Abdulla Nass", t:2, p:52, s:"industry", roles:[
    ["asu_bahrain","Board of Trustees Member","board","v"],
    ["lst_nass","Director","board","v"]]},
  {id:"ahmed_abdulla_nass", n:"Ahmed Abdulla Nass", t:2, p:52, s:"industry", roles:[
    ["lst_nass","Director","board","v"]]},
  {id:"fawzi_abdulla_nass", n:"Fawzi Abdulla Nass", t:2, p:52, s:"industry", roles:[
    ["lst_nass","Director","board","v"]]},
  {id:"hisham_al_saie", n:"Hisham Al Saie", t:2, p:52, s:"industry", roles:[
    ["aubh","Chairman of the Board of Trustees","board","v"],
    ["insead","Young Managers Programme (executive)","alumni","v"],
    ["lst_nass","Director","board","v"]]},
  {id:"mustafa_al_sayed", n:"Mustafa Al Sayed", t:2, p:52, s:"industry", roles:[
    ["lst_nass","Director","board","v"]]},
  {id:"sami_abdulla_nass", n:"Sami Abdulla Nass", t:2, p:52, s:"industry", roles:[
    ["nass_dredging","Deputy Chairman and Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_electrical","Deputy Chairman and Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_mechanical","Deputy Chairman and Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_contracting","Deputy Chairman and Executive Director (Nass Corporation group board)","board","ns"],
    ["lst_nass","Director","board","v"]]},
  {id:"saleh_salim_al", n:"Saleh Salim Al Nashwan", t:2, p:52, s:"industry", roles:[
    ["lst_nass","Director","board","v"]]},
  {id:"jamal_a_al", n:"Jamal A Al Hazeem", t:2, p:52, s:"industry", roles:[
    ["lst_nass","Director","board","v"]]},
  {id:"abdulla_nooruddin_abdullanoo", n:"Abdulla Nooruddin Abdullanooruddin", t:2, p:52, s:"industry", roles:[
    ["lst_nass","Director","board","v"]]},
  {id:"eyad_yusuf_sater", n:"Eyad Yusuf Sater", t:2, p:52, s:"industry", roles:[
    ["lst_nass","Independent Director","board","v"]]},
  {id:"khalid_mohamad_mattar", n:"Khalid Mohamad Mattar", t:2, p:52, s:"industry", roles:[
    ["lst_nass","Independent Director","board","v"]]},
  {id:"mazen_mohamed_ahmed", n:"Mazen Mohamed Ahmed Matar", t:2, p:60, s:"industry", roles:[
    ["asry","Managing Director","executive","v"],
    ["lst_nass","Chief Executive Officer","executive","v"]]},
  {id:"bassam_sami_awdi", n:"Bassam Sami Awdi", t:2, p:58, s:"industry", roles:[
    ["lst_nass","Chief Financial Officer","executive","v"]]},
  {id:"bashar_a_nass", n:"Bashar A Nass", t:2, p:46, s:"industry", roles:[
    ["lst_nass","General Manager","executive","v"]]},
  {id:"jon_mottram", n:"Jon Mottram", t:2, p:46, s:"industry", roles:[
    ["lst_nass","General Manager","executive","v"]]},
  {id:"yusuf_ahmed_isa", n:"Yusuf Ahmed Isa Nass", t:2, p:46, s:"industry", roles:[
    ["lst_nass","General Manager","executive","v"]]},
  {id:"nigel_barrie_hector", n:"Nigel Barrie Hector", t:2, p:46, s:"industry", roles:[
    ["lst_nass","General Manager","executive","v"]]},
  {id:"sunil_nair", n:"Sunil Nair", t:2, p:46, s:"industry", roles:[
    ["lst_nass","General Manager","executive","v"]]},
  {id:"sean_hickinson", n:"Sean Hickinson", t:2, p:46, s:"industry", roles:[
    ["lst_nass","Regional General Manager","executive","v"]]},
  {id:"hala_ali_yateem", n:"Hala Ali Yateem", t:2, p:62, s:"finance", roles:[
    ["nbb","Chairperson","board","v"]]},
  {id:"yusuf_abdulla_yusuf_b_b", n:"Yusuf Abdulla Yusuf Akber Alireza", t:2, p:62, s:"finance", roles:[
    ["nbb","Deputy Chairperson","board","v"]]},
  {id:"shaikh_rashid_bin", n:"Shaikh Rashid Bin Salman Al Khalifa", t:2, p:52, s:"finance", roles:[
    ["nbb","Director","board","v"]]},
  {id:"mohamed_farooq_yusuf_b", n:"Mohamed Farooq Yusuf Almoayed", t:2, p:52, s:"finance", roles:[
    ["nbb","Director","board","v"]]},
  {id:"gaby_el_hakim", n:"Gaby El Hakim", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Chief Legal Officer & Corporate Secretary","executive","v"]]},
  {id:"mansour_abdulaziz_al", n:"Mansour Abdulaziz Al Saghayer", t:2, p:60, s:"finance", roles:[
    ["nbb","CEO - KSA","executive","v"]]},
  {id:"fatema_moosa_alalawi", n:"Fatema Moosa Alalawi", t:2, p:60, s:"finance", roles:[
    ["nbb","BISB - Chief Executive Officer","executive","v"]]},
  {id:"ameer_a_ghani_b", n:"Ameer A.Ghani Shaban", t:2, p:58, s:"finance", roles:[
    ["nbb","BISB- Chief Financial & Strategy Officer","executive","v"]]},
  {id:"shehab_fadhel", n:"Shehab Fadhel", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Regulatory Affairs","executive","v"]]},
  {id:"husain_hameed_baker", n:"Husain Hameed Baker", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Compliance Governance & Risk Conduct","executive","v"]]},
  {id:"esra_nezar_shakeeb", n:"Esra Nezar Shakeeb", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of AML & Sanctions","executive","v"]]},
  {id:"nada_abduljalil_almuhafda", n:"Nada Abduljalil Almuhafda", t:2, p:46, s:"finance", roles:[
    ["nbb","Head of Financial Reporting","executive","v"]]},
  {id:"mohammed_ebrahim_mahri", n:"Mohammed Ebrahim Mahri", t:2, p:58, s:"finance", roles:[
    ["nbb","Group Chief Credit Officer","executive","v"]]},
  {id:"shehzad_hakim", n:"Shehzad Hakim", t:2, p:46, s:"finance", roles:[
    ["nbb","Group Head of Risk MIS & Analytics","executive","v"]]},
  {id:"husain_ebrahim_albanna", n:"Husain Ebrahim Albanna", t:2, p:46, s:"finance", roles:[
    ["nbb","BISB-Head of Treasury","executive","v"]]},
  {id:"asma_alarayyedh", n:"Asma AlArayyedh", t:2, p:58, s:"finance", roles:[
    ["nbb","Manager- Legal Affairs","executive","v"]]},
  {id:"zeyad_yousif_deen", n:"Zeyad Yousif Deen", t:2, p:46, s:"finance", roles:[
    ["nbb","Senior Manager Compliance","executive","v"]]},
  {id:"maryam_radhi_ahmed", n:"Maryam Radhi Ahmed", t:2, p:58, s:"finance", roles:[
    ["nbb","Executive Assistant- GCEO Office","executive","v"]]},
  {id:"faisal_ahmed_al", n:"Faisal Ahmed Al Zayani", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_nhotel","Chairman","board","v"]]},
  {id:"adel_n_hamadah", n:"Adel N Hamadah", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_nhotel","Vice Chairman & Managing Director","executive","v"]]},
  {id:"abdulaziz_abdulla_alisa", n:"Abdulaziz Abdulla Alisa", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_nhotel","Chairman - Executive Committee","board","v"]]},
  {id:"abdul_rahman_ali", n:"Abdul Rahman Ali Morshed", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_nhotel","Chairman- Audit & Corporate Governance Committee","board","v"]]},
  {id:"mishari_zaid_al", n:"Mishari Zaid Al Khalid", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_nhotel","Director","board","v"]]},
  {id:"ghazi_q_al", n:"Ghazi Q. Al-Nisf", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_nhotel","Director","board","v"]]},
  {id:"abdullah_al_nasrallah", n:"Abdullah Al-Nasrallah", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_nhotel","Director","board","v"]]},
  {id:"abdulla_jasim_ebrahim", n:"Abdulla Jasim Ebrahim Alahmed", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_nhotel","Director","board","v"]]},
  {id:"shehab_ahmed_mohamed", n:"Shehab Ahmed Mohamed Ali", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_nhotel","Director","board","v"]]},
  {id:"zaher_mohammad_sulaiman", n:"Zaher Mohammad Sulaiman AlAjjawi", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_nhotel","CEO","executive","v"]]},
  {id:"petr_dubsky", n:"Petr Dubsky", t:2, p:46, s:"consumer_disc", roles:[
    ["lst_nhotel","General Manager - Hotel","executive","v"]]},
  {id:"robin_thomas_thomas", n:"Robin Thomas Thomas", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_nhotel","Group Chief Accountant","executive","v"]]},
  {id:"mohammad_imran_saeed", n:"Mohammad Imran Saeed", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_nhotel","Manager- Financial Affairs","executive","v"]]},
  {id:"fatema_jaafar_ahmed", n:"Fatema Jaafar Ahmed Madan Talaq", t:2, p:58, s:"consumer_disc", roles:[
    ["lst_nhotel","Executive Secretary","executive","v"]]},
  {id:"h_e_shaikh", n:"H.E. Shaikh Khalid bin Mustahail Al Mashani", t:2, p:62, s:"finance", roles:[
    ["lst_salam","Chairman","board","v"]]},
  {id:"matar_mohamed_al", n:"Matar Mohamed Al Blooshi", t:2, p:62, s:"finance", roles:[
    ["lst_salam","Vice Chairman","board","v"]]},
  {id:"salman_saleh_al", n:"Salman Saleh Al Mahmeed", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Board Member","board","v"]]},
  {id:"salim_abdullah_al", n:"Salim Abdullah Al Awadi", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Board Member","board","v"]]},
  {id:"alhur_mohammed_alsuwaidi", n:"AlHur Mohammed AlSuwaidi", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Board Member","board","v"]]},
  {id:"khalid_salim_mousa", n:"Khalid Salim Mousa Mubarak Al Halyan", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Board Member","board","v"]]},
  {id:"zayed_ali_rashid", n:"Zayed Ali Rashid Al Amin", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Board Member","board","v"]]},
  {id:"hisham_saleh_al", n:"Hisham Saleh Al Saie", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Board Member","board","v"]]},
  {id:"ahmed_habib_ahmed", n:"Ahmed Habib Ahmed Kassim", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Board Member","board","v"],
    ["lst_seef","Director","board","v"]]},
  {id:"tareq_al_aujaili", n:"Tareq Al Aujaili", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Board Member","board","v"]]},
  {id:"shaikh_adnan_al", n:"Shaikh Adnan Al Qattan", t:2, p:62, s:"finance", roles:[
    ["lst_salam","Shari'a Chairman","board","v"]]},
  {id:"dr_fareed_yaqoub", n:"Dr Fareed Yaqoub Al Meftah", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Shari'a Board Member","board","v"]]},
  {id:"dr_nizam_mohammed", n:"Dr Nizam Mohammed Yaquby", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Shari'a Board Member","board","v"]]},
  {id:"dr_osama_mohamed", n:"Dr. Osama Mohamed Bahar", t:2, p:52, s:"finance", roles:[
    ["lst_salam","Shari'a Board Member","board","v"]]},
  {id:"rafik_nayed", n:"Rafik Nayed", t:2, p:60, s:"finance", roles:[
    ["asb_capital","Managing Director, ASB Capital (also Group CEO, Al Salam Bank)","executive","v"],
    ["lst_salam","Chief Executive Officer","executive","v"]]},
  {id:"anwar_murad", n:"Anwar Murad", t:2, p:60, s:"finance", roles:[
    ["lst_salam","Deputy CEO","executive","v"]]},
  {id:"dr_mohammed_burhan", n:"Dr. Mohammed Burhan Arbuna", t:2, p:46, s:"finance", roles:[
    ["lst_salam","EVP, Head of Sharia","executive","v"]]},
  {id:"yusuf_abdulla_mohamed", n:"Yusuf Abdulla Mohamed Alkhan", t:2, p:46, s:"finance", roles:[
    ["lst_salam","EVP-IT Intrgration","executive","v"]]},
  {id:"mohammed_hasan_janahi", n:"Mohammed Hasan Janahi", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Executive Vice President, Retail Banking","executive","v"]]},
  {id:"hasan_mohamed_alkaabi", n:"Hasan Mohamed AlKaabi", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Deputy Head of Compliance","executive","v"]]},
  {id:"ahmed_abdulla_saif", n:"Ahmed Abdulla Saif", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Strategy & Planning","executive","v"]]},
  {id:"eihab_abd_alatif", n:"Eihab Abd Alatif Osman Ahmed", t:2, p:62, s:"finance", roles:[
    ["lst_salam","Group Chief Legal Officer, Corporate Secretary and Advisor to Chairman","executive","v"]]},
  {id:"ali_yousif_al", n:"Ali Yousif Al Khaja", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Compliance & MLRO","executive","v"]]},
  {id:"rashed_khaled_al", n:"Rashed Khaled Al Khan", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Wealth Management","executive","v"]]},
  {id:"yusuf_ahmed_ebrahim", n:"Yusuf Ahmed Ebrahim Hasan", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Group Chief Financial Officer","executive","v"]]},
  {id:"haitham_alhaddad", n:"Haitham AlHaddad", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Digital Channels","executive","v"]]},
  {id:"hamed_yousef_mashal", n:"Hamed Yousef Mashal", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Real Estate and Investments","executive","v"]]},
  {id:"hussain_ali_abdulhaq", n:"Hussain Ali Abdulhaq", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Treasury & Financial Market","executive","v"]]},
  {id:"qasim_haji_mohamed", n:"Qasim Haji Mohamed Taqawi", t:2, p:58, s:"finance", roles:[
    ["lst_salam","General Counsel","executive","v"]]},
  {id:"abdulkarim_turki", n:"AbdulKarim Turki", t:2, p:58, s:"finance", roles:[
    ["lst_salam","COO","executive","v"]]},
  {id:"don_hemantha_wijesinghe", n:"Don Hemantha Wijesinghe", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Chief Technology Officer","executive","v"]]},
  {id:"muna_al_balooshi", n:"Muna Al Balooshi", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of HR & Administration","executive","v"]]},
  {id:"ali_qassim", n:"Ali Qassim", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Private Banking","executive","v"]]},
  {id:"mohammed_buhijji", n:"Mohammed Buhijji", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Retail","executive","v"]]},
  {id:"sameh_mohamed_fadhel", n:"Sameh Mohamed Fadhel Ahmed Mahmandar", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Finance","executive","v"]]},
  {id:"mahmood_abdulredha_qannati", n:"Mahmood Abdulredha Qannati", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Marketing & Communications","executive","v"]]},
  {id:"ahmed_murad", n:"Ahmed Murad", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Head of Corporate Banking","executive","v"]]},
  {id:"krishnan_hariharan", n:"Krishnan Hariharan", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Chief Risk Officer","executive","v"]]},
  {id:"zuhair_maki_abdulla", n:"Zuhair Maki Abdulla", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Manager - Risk MIS","executive","v"]]},
  {id:"majed_merza_abdulhusain", n:"Majed Merza Abdulhusain", t:2, p:58, s:"finance", roles:[
    ["lst_salam","AVP- Risk MIS","executive","v"]]},
  {id:"ousama_beshara_elya", n:"Ousama Beshara Elya Nusseir", t:2, p:58, s:"finance", roles:[
    ["lst_salam","COO Private Banking","executive","v"]]},
  {id:"ayman_matter_al", n:"Ayman Matter Al Mahari", t:2, p:46, s:"finance", roles:[
    ["lst_salam","SVP-Treasury & Capital Markets","executive","v"]]},
  {id:"ahmed_abdulshaheed_salman", n:"Ahmed Abdulshaheed Salman Bin Jamal", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Senior Manager-Marketing & Communication","executive","v"]]},
  {id:"omran_ebrahim_abbas", n:"Omran Ebrahim Abbas AlBalooshi", t:2, p:58, s:"finance", roles:[
    ["lst_salam","AVP - Shari'a Compliance","executive","v"]]},
  {id:"abdulla_almedfaa", n:"Abdulla Almedfaa", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Senior Manager- Strategy and Planning","executive","v"]]},
  {id:"fatima_mandi", n:"Fatima Mandi", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Manager-Finance","executive","v"]]},
  {id:"maryam_ahmed_albahar", n:"Maryam Ahmed Albahar", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Manager- Finance","executive","v"]]},
  {id:"yusuf_abdulla_hamza", n:"Yusuf Abdulla Hamza Janahi", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Manager- Marketing & Communications","executive","v"]]},
  {id:"mariam_al_hashimi", n:"Mariam Al Hashimi", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Manager - Finance","executive","v"]]},
  {id:"seema_kooheji", n:"Seema Kooheji", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Senior Manager- Board Secertary Office","executive","v"]]},
  {id:"mahmood_abdulla", n:"Mahmood Abdulla", t:2, p:58, s:"finance", roles:[
    ["lst_salam","AVP - Strategy & Planning","executive","v"]]},
  {id:"abdulrahman_abdulla_khalil", n:"Abdulrahman Abdulla Khalil", t:2, p:46, s:"finance", roles:[
    ["lst_salam","Senior Manager","executive","v"]]},
  {id:"sadeq_mohamed_ali", n:"Sadeq Mohamed Ali Shaikh Hasan", t:2, p:46, s:"finance", roles:[
    ["lst_salam","EVP - Head Of Intl Banking","executive","v"]]},
  {id:"sanjeev_srinivasan", n:"Sanjeev Srinivasan", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Vice President - Finance","executive","v"]]},
  {id:"ahmed_buqais", n:"Ahmed Buqais", t:2, p:58, s:"finance", roles:[
    ["lst_salam","Vice President","executive","v"]]},
  {id:"praburajan_chandrasekaran", n:"Praburajan Chandrasekaran", t:2, p:46, s:"finance", roles:[
    ["lst_salam","VP - Finance","executive","v"]]},
  {id:"ankit_nalin_saraf", n:"Ankit Nalin Saraf", t:2, p:46, s:"finance", roles:[
    ["lst_salam","VP - Finance","executive","v"]]},
  {id:"muhammad_urooj_riaz", n:"Muhammad Urooj Riaz", t:2, p:46, s:"finance", roles:[
    ["lst_salam","VP - Finance","executive","v"]]},
  {id:"essa_mohamed_yusuf", n:"Essa Mohamed Yusuf Najibi", t:2, p:62, s:"realestate", roles:[
    ["lst_seef","Chairman","board","v"]]},
  {id:"mohamed_ebrahim_mohamed_b", n:"Mohamed Ebrahim Mohamed Al Bastaki", t:2, p:52, s:"realestate", roles:[
    ["lst_seef","Director","board","v"]]},
  {id:"sattam_suleiman_abdulmohsen", n:"Sattam Suleiman Abdulmohsen Al Gosaibi", t:2, p:52, s:"realestate", roles:[
    ["lst_seef","Director","board","v"]]},
  {id:"majed_abdulla_mohamed", n:"Majed Abdulla Mohamed Al Khan", t:2, p:52, s:"realestate", roles:[
    ["infracorp","Board Member","board","v"],
    ["infracorp","Chief Executive Officer (–Dec 2026)","executive","v","former:until Dec 2026"],
    ["lst_seef","Director","board","v"]]},
  {id:"zayed_ali_rashed", n:"Zayed Ali Rashed Alamin", t:2, p:52, s:"realestate", roles:[
    ["lst_seef","Director","board","v"]]},
  {id:"anwar_mohamed_ali", n:"Anwar Mohamed Ali Murad", t:2, p:52, s:"realestate", roles:[
    ["lst_seef","Director","board","v"]]},
  {id:"sahar_rashed_al", n:"Sahar Rashed Al Mannai", t:2, p:52, s:"realestate", roles:[
    ["lst_seef","Director","board","v"]]},
  {id:"ahmed_fouad_almutawa", n:"Ahmed Fouad Almutawa", t:2, p:52, s:"realestate", roles:[
    ["lst_seef","Director","board","v"]]},
  {id:"ahmed_yusuf_abdulla", n:"Ahmed Yusuf Abdulla Yusuf", t:2, p:60, s:"realestate", roles:[
    ["lst_seef","Chief Executive Officer","executive","v"]]},
  {id:"yusuf_ahmed_mustafa", n:"Yusuf Ahmed Mustafa", t:2, p:58, s:"realestate", roles:[
    ["lst_seef","Chief Technical Officer","executive","v"]]},
  {id:"mohamed_ahmed_mohamed", n:"Mohamed Ahmed Mohamed Baqi Mohamed", t:2, p:58, s:"realestate", roles:[
    ["lst_seef","Chief Financial Officer","executive","v"]]},
  {id:"duaij_al_rumaihi", n:"Duaij Al Rumaihi", t:2, p:58, s:"realestate", roles:[
    ["lst_seef","Chief Commercial Officer","executive","v"]]},
  {id:"fahad_abdulaziz_al", n:"Fahad Abdulaziz Al Abbasi", t:2, p:46, s:"realestate", roles:[
    ["lst_seef","Senior Manager - Internal Audit","executive","v"]]},
  {id:"feras_ahmed", n:"Feras Ahmed", t:2, p:60, s:"industry", roles:[
    ["lst_silah","CEO","executive","v"]]},
  {id:"bimalendu_shanker", n:"Bimalendu Shanker", t:2, p:58, s:"industry", roles:[
    ["lst_silah","CFO","executive","v"]]},
  {id:"abdulrahman_benshams", n:"Abdulrahman Benshams", t:2, p:58, s:"industry", roles:[
    ["lst_silah","COO","executive","v"]]},
  {id:"isa_ishaq", n:"Isa Ishaq", t:2, p:58, s:"industry", roles:[
    ["lst_silah","Director of Operations","executive","v"]]},
  {id:"noor_bubshait", n:"Noor Bubshait", t:2, p:58, s:"industry", roles:[
    ["lst_silah","Director of Business Development and Marketing","executive","v"]]},
  {id:"hussain_al_fardan", n:"Hussain Al Fardan", t:2, p:58, s:"industry", roles:[
    ["lst_silah","Director of Operations","executive","v"]]},
  {id:"dheya_al_shakar", n:"Dheya Al Shakar", t:2, p:58, s:"industry", roles:[
    ["lst_silah","Director of Human Resources","executive","v"]]},
  {id:"ashraf_adnan_nureddin", n:"Ashraf Adnan Nureddin Bseisu", t:2, p:52, s:"finance", roles:[
    ["lst_solid","Board Member","board","v"]]},
  {id:"tariq_abdulhafidh_al", n:"Tariq Abdulhafidh Al Aujaili", t:2, p:52, s:"finance", roles:[
    ["lst_solid","Board Member","board","v"]]},
  {id:"anwar_mohamed_murad", n:"Anwar Mohamed Murad", t:2, p:52, s:"finance", roles:[
    ["lst_solid","Board Member","board","v"]]},
  {id:"nawaf_faisal_al", n:"Nawaf Faisal Al Hamar", t:2, p:52, s:"finance", roles:[
    ["lst_solid","Board Member","board","v"]]},
  {id:"ahmed_habib_kassim", n:"Ahmed Habib Kassim", t:2, p:52, s:"finance", roles:[
    ["lst_solid","Board Member","board","v"]]},
  {id:"fawaz_fuad_ebrahim", n:"Fawaz Fuad Ebrahim Kanoo", t:2, p:52, s:"finance", roles:[
    ["lst_solid","Board Member","board","v"]]},
  {id:"jawad_mohammed", n:"Jawad Mohammed", t:2, p:60, s:"finance", roles:[
    ["lst_solid","Chief Executive Officer","executive","v"]]},
  {id:"ebrahim_alawadhi", n:"Ebrahim Alawadhi", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Secretary to the Board of Directors","executive","v"]]},
  {id:"enas_asiri", n:"Enas Asiri", t:2, p:60, s:"finance", roles:[
    ["lst_solid","Deputy Chief Executive Officer - Life & Medical","executive","v"]]},
  {id:"amer_janahi", n:"Amer Janahi", t:2, p:60, s:"finance", roles:[
    ["lst_solid","Deputy Chief Executive Officer - Corporate Support","executive","v"]]},
  {id:"jai_prakash", n:"Jai Prakash", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Chief Business Development Officer","executive","v"]]},
  {id:"sanjeev_aggarwal", n:"Sanjeev Aggarwal", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Chief Financial Officer","executive","v"]]},
  {id:"hussain_sabt", n:"Hussain Sabt", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Chief Innovation & Strategy Officer","executive","v"]]},
  {id:"ali_shaban", n:"Ali Shaban", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Chief Motor Insurance Officer","executive","v"]]},
  {id:"yasmeen_ameeri", n:"Yasmeen Ameeri", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Chief General Insurance Officer","executive","v"]]},
  {id:"rashid_turk", n:"Rashid Turk", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Chief Medical Operations Officer Solidarity Bahrain B.S.C","executive","v"]]},
  {id:"eman_alghannami", n:"Eman Alghannami", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Chief Medical Underwriting Officer","executive","v"]]},
  {id:"omar_alaseeri", n:"Omar Alaseeri", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Chief Life Insurance Officer","executive","v"]]},
  {id:"shaikh_dr_osama", n:"Shaikh Dr. Osama Bahar", t:2, p:62, s:"finance", roles:[
    ["lst_solid","Shari'a Chairman","board","v"]]},
  {id:"shaikh_abdul_nasser", n:"Shaikh Abdul Nasser Al Mahmood", t:2, p:52, s:"finance", roles:[
    ["lst_solid","Shari'a Board Member","board","v"]]},
  {id:"shaikh_mohsin_a", n:"Shaikh Mohsin A. Hussain Al Asfoor", t:2, p:52, s:"finance", roles:[
    ["lst_solid","Shari'a Board Member","board","v"]]},
  {id:"layla_mukhtar", n:"Layla Mukhtar", t:2, p:46, s:"finance", roles:[
    ["lst_solid","Head of Internal Audit","executive","v"]]},
  {id:"abdulla_albasteki", n:"Abdulla AlBasteki", t:2, p:46, s:"finance", roles:[
    ["lst_solid","Head of Compliance, Legal & MLRO","executive","v"]]},
  {id:"ali_khalil", n:"Ali Khalil", t:2, p:46, s:"finance", roles:[
    ["lst_solid","Senior Manager - Finance","executive","v"]]},
  {id:"safa_isa", n:"Safa Isa", t:2, p:46, s:"finance", roles:[
    ["lst_solid","Compliance Senior Manager & DMLRO","executive","v"]]},
  {id:"muna_almarzooq", n:"Muna Almarzooq", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Deputy Manager - Corporate Communications","executive","v"]]},
  {id:"husain_moosa", n:"Husain Moosa", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Deputy Manager - Investments","executive","v"]]},
  {id:"jasim_alrowaiei", n:"Jasim Alrowaiei", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Manager - Risk Management","executive","v"]]},
  {id:"reem_aldoseri", n:"Reem Aldoseri", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Coordinator - Corporate Governance and Board Secretariat","executive","v"]]},
  {id:"zohair_ayyad", n:"Zohair Ayyad", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Deputy Manager - Finance","executive","v"]]},
  {id:"mohsin_ali", n:"Mohsin Ali", t:2, p:46, s:"finance", roles:[
    ["lst_solid","VP - Finance","executive","v"]]},
  {id:"hassan_ahmed", n:"Hassan Ahmed", t:2, p:58, s:"finance", roles:[
    ["lst_solid","Deputy Manager - Finance","executive","v"]]},
  {id:"ebrahim_zainal", n:"Ebrahim Zainal", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_trafco","Chairman","board","v"]]},
  {id:"yousuf_alsaleh", n:"Yousuf Alsaleh", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_trafco","Vice-Chairman","board","v"]]},
  {id:"jehad_yousuf_amin", n:"Jehad Yousuf Amin", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_trafco","Director","board","v"]]},
  {id:"sami_mohammed_jalal", n:"Sami Mohammed Jalal", t:2, p:52, s:"consumer_stap", roles:[
    ["jalal_sons","Director","board","v"],
    ["lst_trafco","Director","board","v"]]},
  {id:"abdulredha_aldailami", n:"Abdulredha Aldailami", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_trafco","Director","board","v"]]},
  {id:"ebrahim_salahuddin_ahmed", n:"Ebrahim Salahuddin Ahmed", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_trafco","Director","board","v"]]},
  {id:"fuad_ebrahim_kanoo", n:"Fuad Ebrahim Kanoo", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_trafco","Director","board","v"]]},
  {id:"sofyan_khalid_almoayed", n:"Sofyan Khalid Almoayed", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_trafco","Director","board","v"]]},
  {id:"abdulla_esam_fakhro", n:"Abdulla Esam Fakhro", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_trafco","Director","board","v"]]},
  {id:"faisal_mohammed_engineer", n:"Faisal Mohammed Engineer", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_trafco","Director","board","v"]]},
  {id:"azzam_mohammed_amin", n:"Azzam Mohammed Amin Moutragi", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_trafco","Group Chief Executive Officer","executive","v"]]},
  {id:"fatima_asghar_bushihri", n:"Fatima Asghar Bushihri", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_trafco","Board Secretary & Compliance & Corporate Governance Officer","executive","v"]]},
  {id:"ashwaq_abdulla_sahel", n:"Ashwaq Abdulla Sahel", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_trafco","Executive Secretary","executive","v"]]},
  {id:"shaikh_adana_naser", n:"Shaikh Adana Naser Sabah Al Sabah", t:2, p:62, s:"finance", roles:[
    ["lst_ugh","Chairman (–Mar 2026)","board","v","former:until Mar 2026"]],
    note:"Succeeded as UGH Chairman by Masaud M.J. Hayat per Bahrain Bourse's Mar 2026 AGM notice."},
  {id:"masaud_m_j", n:"Masaud M.J. Hayat", t:2, p:64, s:"finance", roles:[
    ["lst_ugh","Chairman","board","v"]]},
  {id:"he_abdelkarim_alawi", n:"HE. Abdelkarim Alawi Saleh Kabariti", t:2, p:52, s:"finance", roles:[
    ["lst_ugh","Director","board","v"]]},
  {id:"samer_mohammad_imad", n:"Samer Mohammad Imad Abbouchi", t:2, p:52, s:"finance", roles:[
    ["lst_ugh","Director","board","v"]]},
  {id:"moustapha_samir_chami", n:"Moustapha Samir Chami", t:2, p:52, s:"finance", roles:[
    ["lst_ugh","Director","board","v"]]},
  {id:"mohammed_haroon", n:"Mohammed Haroon", t:2, p:52, s:"finance", roles:[
    ["lst_ugh","Director","board","v"]]},
  {id:"mubarak_m_al", n:"Mubarak M. Al Maskati", t:2, p:52, s:"finance", roles:[
    ["lst_ugh","Director","board","v"]]},
  {id:"sadoun_a_h", n:"Sadoun A H Ali", t:2, p:52, s:"finance", roles:[
    ["lst_ugh","Director","board","v"]]},
  {id:"hussain_lalani", n:"Hussain Lalani", t:2, p:60, s:"finance", roles:[
    ["lst_ugh","CEO","executive","v"]]},
  {id:"nirmal_parik", n:"Nirmal Parik", t:2, p:58, s:"finance", roles:[
    ["lst_ugh","Chief Financial Officer & Head of Investments","executive","v"]]},
  {id:"hesham_sulaiman_hasan", n:"Hesham Sulaiman Hasan", t:2, p:58, s:"finance", roles:[
    ["lst_ugh","Chief Compliance Officer, MLRO & Corporate Secretary","executive","v"]]},
  {id:"wadeea_majeed_hasan", n:"Wadeea Majeed Hasan Abdulla Sultan", t:2, p:46, s:"finance", roles:[
    ["lst_ugh","Head of Human Resources & Administration","executive","v"]]},
  {id:"osamah_othman_al", n:"Osamah Othman Al Furaih", t:2, p:62, s:"comm", roles:[
    ["lst_zainbh","Vice Chairman","board","v"]]},
  {id:"bader_nasser_alkharafi", n:"Bader Nasser Alkharafi", t:2, p:52, s:"comm", roles:[
    ["lst_zainbh","Board Member","board","v"]]},
  {id:"yousef_alabdulrazzaq", n:"Yousef Alabdulrazzaq", t:2, p:52, s:"comm", roles:[
    ["lst_zainbh","Board Member","board","v"]]},
  {id:"shaikh_rashid_bin_b", n:"Shaikh Rashid bin Abdulrahman Al Khalifa", t:2, p:52, s:"comm", roles:[
    ["lst_zainbh","Board Member","board","v"]]},
  {id:"ali_hasan_ali", n:"Ali Hasan Ali Al Khaja", t:2, p:52, s:"comm", roles:[
    ["lst_zainbh","Board Member","board","v"]]},
  {id:"nasser_al_harthy", n:"Nasser Al Harthy", t:2, p:52, s:"comm", roles:[
    ["lst_zainbh","Board Member","board","v"]]},
  {id:"mohammed_abdulla_zainalabedi", n:"Mohammed Abdulla Zainalabedin", t:2, p:60, s:"comm", roles:[
    ["lst_zainbh","Managing Director","executive","v"]]},
  {id:"rana_a_aziz", n:"Rana A.Aziz Ghuloom Mohamed Abdulla Almajed", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Chief Human Resources Officer","executive","v"]]},
  {id:"shereen_khaled_saeed", n:"Shereen Khaled Saeed Abdulla Al Aliwat", t:2, p:46, s:"comm", roles:[
    ["lst_zainbh","Senior Manager, Treasury","executive","v"]]},
  {id:"nayef_abdulaziz_alalawi", n:"Nayef Abdulaziz Alalawi", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Senior Director, B2B and Government Sales","executive","v"]]},
  {id:"safwan_zain", n:"Safwan Zain", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Senior Director, B2B Product, Solutions and ICT- B2B and Wholesale","executive","v"]]},
  {id:"hussain_alaswad", n:"Hussain Alaswad", t:2, p:52, s:"comm", roles:[
    ["lst_zainbh","Director Digital, Data and Analytics","board","v"]]},
  {id:"amar_abdulrahman_buali", n:"Amar Abdulrahman Buali", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Director- Access Network , IP , Cyber Security and Facilities Management","executive","v"]]},
  {id:"mohammed_habib_marhoon", n:"Mohammed Habib Marhoon", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Director, Consumer Products & Services","executive","v"]]},
  {id:"nadia_jabur", n:"Nadia Jabur", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Director, Legal & Compliance","executive","v"]]},
  {id:"ibrahim_shibli_ibrahim", n:"Ibrahim Shibli Ibrahim Dababneh", t:2, p:52, s:"comm", roles:[
    ["lst_zainbh","Director Financial Planning and Business Assurance","board","v"]]},
  {id:"ali_darwish_ghuloom", n:"Ali Darwish Ghuloom", t:2, p:46, s:"comm", roles:[
    ["lst_zainbh","Senior Manager, Research and Strategy","executive","v"]]},
  {id:"ashvin_verghese", n:"Ashvin Verghese", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Director, Financial Operations","executive","v"]]},
  {id:"iyadh_borgi", n:"Iyadh Borgi", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Chief Financial Officer","executive","v"]]},
  {id:"ali_ahmed_mustafa", n:"Ali Ahmed Mustafa", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Chief B2B &Wholesales Officer","executive","v"]]},
  {id:"shaikh_abdulla_khaled", n:"Shaikh Abdulla Khaled Alkhalifa", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Chief Communications& Investor Relations Officer","executive","v"]]},
  {id:"ammar_al_ketbi", n:"Ammar Al Ketbi", t:2, p:60, s:"comm", roles:[
    ["lst_zainbh","Acting Chief Executive Officer","executive","v"]]},
  {id:"abdulla_yusuf_salmeen", n:"Abdulla Yusuf Salmeen", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Chief Customer Care Officer","executive","v"]]},
  {id:"mohamed_abdulazizi_alalawi", n:"Mohamed Abdulazizi Alalawi", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Chief Strategy & Data Analytics Officer","executive","v"]]},
  {id:"ali_isa_jasim", n:"Ali Isa Jasim Alyaham", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Chief Technology Officer","executive","v"]]},
  {id:"nadeya_ahmed_aqeel", n:"Nadeya Ahmed Aqeel Mohamed Al Awadhi", t:2, p:58, s:"comm", roles:[
    ["lst_zainbh","Chief Legal, Regulatory & Compliance Officer","executive","v"]]},
  {id:"shaikh_abdulla_saleh", n:"Shaikh Abdulla Saleh Kamel", t:2, p:62, s:"finance", roles:[
    ["dallah_albaraka_hldg","Chairman of the Board","board","v"],
    ["lst_barka","Chairman","board","v"]]},
  {id:"mohamed_ebrahim_alshroogi", n:"Mohamed Ebrahim Alshroogi", t:2, p:62, s:"finance", roles:[
    ["lst_barka","Vice Chairman","board","v"]]},
  {id:"musa_abdelaziz_shehadeh", n:"Musa AbdelAziz Shehadeh", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Board Member","board","v"]]},
  {id:"masood_ahmed_albastaki", n:"Masood Ahmed AlBastaki", t:2, p:52, s:"finance", roles:[
    ["al_baraka_islamic","Board Member","board","ns"],
    ["lst_barka","Board Member","board","v"]]},
  {id:"dalia_hazem_khorshid", n:"Dalia Hazem Khorshid", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Board Member","board","v"]]},
  {id:"naser_mohamed_al", n:"Naser Mohamed Al Nuwais", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Board Member","board","v"]]},
  {id:"fahd_ibrahim_almufarrij", n:"Fahd Ibrahim AlMufarrij", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Board Member","board","v"]]},
  {id:"ziad_ahmed_bahaaeldin", n:"Ziad Ahmed Bahaaeldin", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Board Member","board","v"]]},
  {id:"abdulelah_sabbahi", n:"AbdulElah Sabbahi", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Board member","board","v"]]},
  {id:"saud_saleh_alsaleh", n:"Saud Saleh Alsaleh", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Board member","board","v"]]},
  {id:"dr_khalid_abdulla", n:"Dr. Khalid Abdulla Mohamed Ateeq", t:2, p:52, s:"finance", roles:[
    ["al_baraka_islamic","Vice Chairman","board","ns"],
    ["lst_barka","Board member","board","v"]]},
  {id:"tawfig_shaikh_mohamed", n:"Tawfig Shaikh Mohamed Mufti", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Board member","board","v"]]},
  {id:"houssem_ben_haj", n:"Houssem Ben Haj Amor", t:2, p:60, s:"finance", roles:[
    ["al_baraka_islamic","Board Member","board","ns"],
    ["lst_barka","Group Chief Executive Officer and Board Member","executive","v"]]},
  {id:"wajeeha_husain_ramadhan", n:"Wajeeha Husain Ramadhan Awadh", t:2, p:58, s:"finance", roles:[
    ["lst_barka","Chief Digital Officeer","executive","v"]]},
  {id:"azhar_aziz_dogar", n:"Azhar Aziz Dogar", t:2, p:58, s:"finance", roles:[
    ["lst_barka","Chief Risk Officer","executive","v"]]},
  {id:"mohsin_ghulam_dashti", n:"Mohsin Ghulam Dashti", t:2, p:46, s:"finance", roles:[
    ["lst_barka","Head of Operations & Support Department","executive","v"]]},
  {id:"suhail_tohami_abdulmutaleb", n:"Suhail Tohami AbdulMutaleb Tohami", t:2, p:58, s:"finance", roles:[
    ["lst_barka","Senior Vice President - Head of Treasury and Investment","executive","v"]]},
  {id:"abdulmalek_shehadeh_ibrahim", n:"Abdulmalek Shehadeh Ibrahim Mezher", t:2, p:46, s:"finance", roles:[
    ["lst_barka","SVP Head of Compliance, Governance & Board Affairs","executive","v"]]},
  {id:"el_tigani_el", n:"El Tigani El Tayeb Mohammed", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Vice President Sharia Officer, Secretary of the Unified Sharia Board","board","v"]]},
  {id:"ahmed_mahmood_abdulghaffar", n:"Ahmed Mahmood AbdulGhaffar", t:2, p:58, s:"finance", roles:[
    ["lst_barka","First Vice President -Investors Relations","executive","v"]]},
  {id:"adel_ateyah_hasan", n:"Adel Ateyah Hasan Basha", t:2, p:58, s:"finance", roles:[
    ["lst_barka","First Vice President -Legal","executive","v"]]},
  {id:"aliasgar_shabbirhusein_manda", n:"AliAsgar ShabbirHusein Mandasorwala", t:2, p:58, s:"finance", roles:[
    ["lst_barka","First Vice President -Head of Finance","executive","v"]]},
  {id:"mohamed_mustapha_khemira", n:"Mohamed Mustapha Khemira", t:2, p:58, s:"finance", roles:[
    ["lst_barka","First Vice President- Head of Strategic Planning","executive","v"]]},
  {id:"mohammed_alalawi", n:"Mohammed AlAlawi", t:2, p:58, s:"finance", roles:[
    ["lst_barka","Senior Vice President- Internal Audit","executive","v"]]},
  {id:"abdulla_talal_alqannas", n:"Abdulla Talal Alqannas", t:2, p:46, s:"finance", roles:[
    ["lst_barka","VP - Finance","executive","v"]]},
  {id:"ali_adel_husain", n:"Ali Adel Husain", t:2, p:58, s:"finance", roles:[
    ["lst_barka","Deputy Manager","executive","v"]]},
  {id:"ali_abbas_almualem", n:"Ali Abbas AlMualem", t:2, p:58, s:"finance", roles:[
    ["lst_barka","Manager - Finance Department","executive","v"]]},
  {id:"yousif_h_khalawi", n:"Yousif H. Khalawi", t:2, p:52, s:"finance", roles:[
    ["lst_barka","Sharia Supervisory member, Compliance and Government","board","v"]]},
  {id:"mohamed_abdulaziz_mohamed", n:"Mohamed Abdulaziz Mohamed Jamsheer", t:2, p:58, s:"finance", roles:[
    ["lst_barka","First Vice President- Acting Head of IT","executive","v"]]},
  {id:"basim_mohamed_ahmed", n:"Basim Mohamed Ahmed Al Saie", t:2, p:62, s:"consumer_stap", roles:[
    ["ghitha_bahrain","Chairman","board","v"],
    ["garmco","Vice Chairman of the Board","board","v"],
    ["tamkeen","Board Member (BCCI Representative)","board","v"],
    ["lst_bfm","Chairman","board","v"]]},
  {id:"salah_m_m", n:"Salah M M A Alkulaib", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_bfm","Vice-Chairman","board","v"]]},
  {id:"ayman_abdulhameed_zainal", n:"Ayman Abdulhameed Zainal Mohamed Zainal", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_bfm","Board Member","board","v"]]},
  {id:"ahmed_mazhar_ui", n:"Ahmed Mazhar UI Haq", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_bfm","Board Member","board","v"]]},
  {id:"mohamed_sadiq_al", n:"Mohamed Sadiq Al Rahma", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_bfm","Board Member","board","v"]]},
  {id:"ali_shawki_ali", n:"Ali Shawki Ali Fakhroo", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_bfm","Board Member","board","v"]]},
  {id:"raghdan_saleh_qasim", n:"Raghdan Saleh Qasim Abdulrasool", t:2, p:52, s:"consumer_stap", roles:[
    ["lst_bfm","Board Member","board","v"]]},
  {id:"ahmed_jasim_ali", n:"Ahmed Jasim Ali Isa Baqer", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_bfm","Administation Affairs Executive Manager / Board Secretary","executive","v"]]},
  {id:"wayne_henry_craig", n:"Wayne Henry Craig", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_bfm","Chief Executive Officer","executive","v"]]},
  {id:"ayman_ahmed_dawood", n:"Ayman Ahmed Dawood Karim", t:2, p:46, s:"consumer_stap", roles:[
    ["lst_bfm","Finance Senior Manager","executive","v"]]},
  {id:"khalifa_hassan_khalifa", n:"Khalifa Hassan Khalifa Al Jalahma", t:2, p:62, s:"industry", roles:[
    ["lst_cpark","Chairman","board","v"]]},
  {id:"areej_abdulla_abdulghaffar_b", n:"Areej Abdulla Abdulghaffar Abdulla", t:2, p:62, s:"industry", roles:[
    ["lst_cpark","Vice Chairman","board","v"]]},
  {id:"fahad_abdulrahman_mohammed", n:"Fahad Abdulrahman Mohammed AlSaad", t:2, p:52, s:"industry", roles:[
    ["lst_cpark","Director","board","v"]]},
  {id:"badriah_bader_jassim", n:"Badriah Bader Jassim Alyacoub", t:2, p:52, s:"industry", roles:[
    ["lst_cpark","Director","board","v"]]},
  {id:"marwa_khalid_ebrahim", n:"Marwa Khalid Ebrahim Alsabbagh", t:2, p:52, s:"industry", roles:[
    ["lst_silah","Vice Chairman","board","v"],
    ["lst_cpark","Director","board","v"]]},
  {id:"hasan_bader_ahmed", n:"Hasan Bader Ahmed Kaiksow", t:2, p:52, s:"industry", roles:[
    ["lst_cpark","Director","board","v"]]},
  {id:"salah_yousuf_salahuddin", n:"Salah Yousuf Salahuddin Ebrahim", t:2, p:52, s:"industry", roles:[
    ["lst_cpark","Director","board","v"]]},
  {id:"mohamed_rasheed_mohamed", n:"Mohamed Rasheed Mohamed Almaraj", t:2, p:52, s:"industry", roles:[
    ["lst_cpark","Director","board","v"]]},
  {id:"naser_khaled_a", n:"Naser Khaled A.Rahman Alraee", t:2, p:52, s:"industry", roles:[
    ["lst_cpark","Director","board","v"]]},
  {id:"sarah_abduljabbar_mohammed", n:"Sarah Abduljabbar Mohammed Alabbasi", t:2, p:52, s:"industry", roles:[
    ["lst_cpark","Director","board","v"]]},
  {id:"tariq_ali_husain", n:"Tariq Ali Husain Aljowder", t:2, p:60, s:"industry", roles:[
    ["lst_cpark","Chief Executive Officer","executive","v"]]},
  {id:"hasan_ali_abdulnabi", n:"Hasan Ali Abdulnabi Isa AlShalaa", t:2, p:58, s:"industry", roles:[
    ["lst_cpark","Finance Director","executive","v"]]},
  {id:"abdulla_isa_amralla", n:"Abdulla Isa Amralla Qudrat", t:2, p:58, s:"industry", roles:[
    ["lst_cpark","Senior Director -Business Development & Operations","executive","v"]]},
  {id:"ehsan_ali_mohamed", n:"Ehsan Ali Mohamed Abdulla AlKooheji", t:2, p:58, s:"industry", roles:[
    ["lst_cpark","IT Director","executive","v"]]},
  {id:"rahma_ali_shaker", n:"Rahma Ali Shaker Husain Altawash", t:2, p:58, s:"industry", roles:[
    ["lst_cpark","Manager- Board Secretary/ Corporate Governance","executive","v"]]},
  {id:"dr_nedham_mohamed", n:"Dr. Nedham Mohamed Yaqoobi", t:2, p:62, s:"realestate", roles:[
    ["lst_ebrit","Chairman of Shari a Supervisory Board","board","v"]]},
  {id:"dr_abdulaziz_alqassar", n:"Dr. Abdulaziz AlQassar", t:2, p:62, s:"realestate", roles:[
    ["lst_ebrit","Vice Chairman of Shari a Supervisory Board","board","v"]]},
  {id:"wajdi_yousif_ebrahim", n:"Wajdi Yousif Ebrahim Aljallad", t:2, p:52, s:"realestate", roles:[
    ["lst_ebrit","Board Member of Issuer and Trustee","board","v"]]},
  {id:"nandakumar_narasimhan", n:"Nandakumar Narasimhan", t:2, p:52, s:"realestate", roles:[
    ["lst_ebrit","Board Member of Issuer and Trustee","board","v"]]},
  {id:"muhammad_saeed_butt", n:"Muhammad Saeed Butt", t:2, p:52, s:"realestate", roles:[
    ["eskan_bank","Assistant General Manager Financial Control","executive","v"],
    ["lst_ebrit","Board Member of issuer and AGM financial controller of Investment Manager","board","v"]]},
  {id:"guruparan_kumarasamy", n:"Guruparan Kumarasamy", t:2, p:52, s:"realestate", roles:[
    ["lst_ebrit","Board Member of Trustee","board","v"]]},
  {id:"peter_j_griffiths", n:"Peter J Griffiths", t:2, p:52, s:"realestate", roles:[
    ["lst_ebrit","Board Member of Trustee","board","v"]]},
  {id:"yogesh_raghavendra", n:"Yogesh Raghavendra", t:2, p:58, s:"realestate", roles:[
    ["lst_ebrit","Director of Trustee","executive","v"]]},
  {id:"ahmad_karim_tayara", n:"Ahmad Karim Tayara", t:2, p:58, s:"realestate", roles:[
    ["eskan_bank","Chief Business Officer and Deputy General Manager","executive","v"],
    ["lst_ebrit","Chief Business Officer","executive","v"]]},
  {id:"fatima_habib_al", n:"Fatima Habib Al Ansari", t:2, p:46, s:"realestate", roles:[
    ["lst_ebrit","Senior Manager","executive","v"]]},
  {id:"abrar_ali_alabdulqader", n:"Abrar Ali Alabdulqader", t:2, p:58, s:"realestate", roles:[
    ["lst_ebrit","Manager - Shariaa Compliance Review","executive","v"]]},
  {id:"mark_gravener", n:"Mark Gravener", t:2, p:46, s:"realestate", roles:[
    ["lst_ebrit","Head of Property & Facility Management","executive","v"]]},
  {id:"mustafa_yaqoob", n:"Mustafa Yaqoob", t:2, p:58, s:"realestate", roles:[
    ["lst_ebrit","Coordinator - House Me Broker W.L.L","executive","v"]]},
  {id:"esam_abdul_hameed", n:"Esam Abdul Hameed Zainal", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_poltry","Chairman","board","v"]]},
  {id:"abdulla_jasim_al", n:"Abdulla Jasim Al Ahmed", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_poltry","Vice Chairman","board","v"]]},
  {id:"abdulredha_mohamed_al", n:"Abdulredha Mohamed Al Daylami", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","Board Director","executive","v"]]},
  {id:"talal_mohamed_almanai", n:"Talal Mohamed Almanai", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","Board Director","executive","v"]]},
  {id:"shaikh_rashid_khalifa", n:"Shaikh Rashid Khalifa Al Khalifa", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","Board Director","executive","v"]]},
  {id:"rana_fouad_al", n:"Rana Fouad Al Mutawa", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","Board Director","executive","v"]]},
  {id:"ali_shawki_fakhro", n:"Ali Shawki Fakhro", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","Board Director","executive","v"]]},
  {id:"abdulhameed_mohamed_dawani", n:"Abdulhameed Mohamed Dawani", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","Board Director","executive","v"]]},
  {id:"basel_yusuf_al", n:"Basel Yusuf Al Saleh", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","Board Director","executive","v"]]},
  {id:"abdul_hadi_mirza", n:"Abdul Hadi Mirza Jaafar", t:2, p:60, s:"consumer_stap", roles:[
    ["lst_poltry","CEO","executive","v"]]},
  {id:"aatef_al_saleh", n:"Aatef Al Saleh", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","COO","executive","v"]]},
  {id:"alya_saeed_al", n:"Alya Saeed Al Khayat", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","Board Secretary- Compliance Officer","executive","v"]]},
  {id:"ali_marhoon_ali", n:"Ali Marhoon Ali Marhoon Jasim", t:2, p:58, s:"consumer_stap", roles:[
    ["lst_poltry","Finance Director","executive","v"]]},
  {id:"hassan_khalifa_al", n:"Hassan Khalifa Al Jalahma", t:2, p:62, s:"finance", roles:[
    ["cbb","Chairman","board","v"]]},
  {id:"khalid_ebrahim_humaidan", n:"Khalid Ebrahim Humaidan", t:2, p:52, s:"finance", roles:[
    ["bibf","Chairman","board","v"],
    ["cbb","Board Member","board","v"]]},
  {id:"yousef_abdullah_humood", n:"Yousef Abdullah Humood", t:2, p:52, s:"finance", roles:[
    ["cbb","Board Member","board","v"]]},
  {id:"shaikha_mai_bint", n:"Shaikha Mai Bint Mohammed Al Khalifa", t:2, p:52, s:"finance", roles:[
    ["arc_wh","Chairperson, Governing Board","board","v"],
    ["shaikh_ibrahim_ctr","Chairwoman of the Board of Trustees","board","v"],
    ["cbb","Board Member","board","v"]]},
  {id:"ahmed_mohamed_buhejji", n:"Ahmed Mohamed Buhejji", t:2, p:52, s:"finance", roles:[
    ["cbb","Board Member","board","v"]]},
  {id:"amaal_ahmed_al", n:"Amaal Ahmed Al Abbasi", t:2, p:52, s:"finance", roles:[
    ["cbb","Board Member","board","v"]]},
  {id:"abdulwahed_aljanahi", n:"Abdulwahed AlJanahi", t:2, p:62, s:"tech", roles:[
    ["bfb","Chairman","board","v"]]},
  {id:"yousif_alnefaiei", n:"Yousif AlNefaiei", t:2, p:62, s:"tech", roles:[
    ["bfb","Vice Chairman","board","v"]]},
  {id:"nezar_maroof", n:"Nezar Maroof", t:2, p:52, s:"tech", roles:[
    ["bfb","Board Member","board","v"]]},
  {id:"hessa_hussain", n:"Hessa Hussain", t:2, p:52, s:"tech", roles:[
    ["bfb","Board Member","board","v"]]},
  {id:"layla_alqassab", n:"Layla Alqassab", t:2, p:52, s:"tech", roles:[
    ["bfb","Board Member","board","v"],
    ["alba","Director Finance","executive","v"]]},
  {id:"ali_al_mudaifa", n:"Ali Al Mudaifa", t:2, p:52, s:"tech", roles:[
    ["edb","Chief of Business Development","executive","v"],
    ["bfb","Board Member","board","v"]]},
  {id:"dalal_buhejji", n:"Dalal Buhejji", t:2, p:52, s:"tech", roles:[
    ["bahrain_polytechnic","Board Member","board","v"],
    ["bfb","Board Member","board","v"]]},
  {id:"isa_bin_khalid", n:"Isa bin Khalid Al Khalifa", t:2, p:52, s:"materials", roles:[
    ["alba","Director","board","v"]]},
  {id:"khalid_al_rowais", n:"Khalid Al Rowais", t:2, p:52, s:"materials", roles:[
    ["alba","Director","board","v"]]},
  {id:"saud_abdulaziz_kanoo", n:"Saud Abdulaziz Kanoo", t:2, p:52, s:"conglomerate", roles:[
    ["kanoo","Board Member","board","v"]]},
  {id:"mohamed_abdullatif_kanoo", n:"Mohamed Abdullatif Kanoo", t:2, p:52, s:"conglomerate", roles:[
    ["kanoo","Board Member","board","v"]]},
  {id:"ali_abdulla_kanoo", n:"Ali Abdulla Kanoo", t:2, p:62, s:"conglomerate", roles:[
    ["kanoo","Board Member","board","v"],
    ["kanoo_machinery","President, Kanoo Industrial & Energy","executive","ns"],
    ["kanoo_energy","President, Kanoo Industrial & Energy","executive","ns"],
    ["kanoo_travel","Chairman, SBU Trading Divisions","board","ns"]]},
  {id:"nandi_mehta", n:"Nandi Mehta", t:2, p:52, s:"conglomerate", roles:[
    ["kanoo","Board Member","board","v"]]},
  {id:"michael_shakesheff", n:"Michael Shakesheff", t:2, p:52, s:"conglomerate", roles:[
    ["kanoo","Independent Board Member","board","v"]]},
  {id:"amro_shawli", n:"Amro Shawli", t:2, p:52, s:"conglomerate", roles:[
    ["kanoo","Independent Board Member","board","v"]]},
  {id:"khalid_mohd_turani", n:"Khalid Mohd Turani", t:2, p:58, s:"materials", roles:[
    ["alba","Chief Internal Auditor","executive","v"]]},
  {id:"fuad_a_hussain", n:"Fuad A. Hussain Alasfoor", t:2, p:58, s:"materials", roles:[
    ["alba","Director Reduction Lines and Services","executive","v"]]},
  {id:"mohamed_khalil_saeed", n:"Mohamed Khalil Saeed", t:2, p:58, s:"materials", roles:[
    ["alba","Director Safety & Health","executive","v"]]},
  {id:"taleb_al_ansari", n:"Taleb Al Ansari", t:2, p:58, s:"materials", roles:[
    ["alba","Director Casthouse & CTS","executive","v"]]},
  {id:"eskandar_abdulnabi_alsari", n:"Eskandar Abdulnabi Alsari", t:2, p:58, s:"materials", roles:[
    ["alba","Director Power","executive","v"]]},
  {id:"andrew_kvalseth", n:"Andrew Kvalseth", t:2, p:60, s:"comm", roles:[
    ["beyon","Chief Executive Officer Beyon","executive","v"]]},
  {id:"abdulaziz_hamad_aljomaih", n:"Abdulaziz Hamad Aljomaih", t:2, p:62, s:"finance", roles:[
    ["arcapita","Chairman of the Board","board","v"]]},
  {id:"hisham_abdulrahman_al", n:"Hisham Abdulrahman Al Raee", t:2, p:60, s:"finance", roles:[
    ["arcapita","Founding Partner & Chief Executive Officer","executive","v"]]},
  {id:"atif_a_abdulmalik", n:"Atif A. Abdulmalik", t:2, p:52, s:"finance", roles:[
    ["shaikh_ibrahim_ctr","Board Member","board","v"],
    ["arcapita","Board Member (Founding Partner)","board","v"]]},
  {id:"ali_bin_harmal", n:"Ali Bin Harmal Aldhaheri", t:2, p:52, s:"finance", roles:[
    ["arcapita","Board Member","board","v"]]},
  {id:"abdulaziz_mohamed_al", n:"Abdulaziz Mohamed Al Mana", t:2, p:52, s:"finance", roles:[
    ["arcapita","Board Member","board","v"]]},
  {id:"abdulatif_ali_al", n:"Abdulatif Ali Al Fozan", t:2, p:52, s:"finance", roles:[
    ["arcapita","Board Member","board","v"]]},
  {id:"fahad_bin_abduljalil", n:"Fahad bin Abduljalil AlSaif", t:2, p:62, s:"finance", roles:[
    ["gib","Chairman of the Board","board","v"]]},
  {id:"najem_bin_abdullah", n:"Najem bin Abdullah Al Zaid", t:2, p:52, s:"finance", roles:[
    ["gib","Board Member","board","v"]]},
  {id:"abdulaziz_bin_abdulrahman", n:"Abdulaziz bin Abdulrahman Al-Helaissi", t:2, p:60, s:"finance", roles:[
    ["bibf","Board Member","board","v"],
    ["gib","Group Chief Executive Officer","executive","v"]]},
  {id:"rajeev_kakar", n:"Rajeev Kakar", t:2, p:52, s:"finance", roles:[
    ["gib","Board Member","board","v"]]},
  {id:"frank_schwab", n:"Frank Schwab", t:2, p:52, s:"finance", roles:[
    ["gib","Board Member","board","v"]]},
  {id:"sultan_bin_abdulmalek", n:"Sultan bin Abdulmalek Al-Sheikh", t:2, p:52, s:"finance", roles:[
    ["gib","Board Member","board","v"]]},
  {id:"jamal_al_kishi", n:"Jamal Al Kishi", t:2, p:60, s:"finance", roles:[
    ["gib","CEO of GIB B.S.C. and Deputy Group CEO","executive","v"]]},
  {id:"aymen_bin_tawfeeq", n:"Aymen bin Tawfeeq AlMoayed", t:2, p:62, s:"industry", roles:[
    ["asry","Chairman of the Board","board","v"]]},
  {id:"ahmed_alabri", n:"Ahmed AlAbri", t:2, p:60, s:"industry", roles:[
    ["asry","Chief Executive Officer","executive","v"]]},
  {id:"sahar_ataaei", n:"Sahar Ataaei", t:2, p:60, s:"industry", roles:[
    ["asry","Deputy Chief Executive Officer","executive","v"]]},
  {id:"isa_bin_salman", n:"Isa bin Salman bin Hamad Al Khalifa", t:2, p:62, s:"gov", roles:[
    ["cabinet_bh","Minister of the Prime Minister's Court","executive","v"],
    ["tamkeen","Chairman of the Board","board","v"]]},
  {id:"maha_abdulhameed_mofeez", n:"Maha Abdulhameed Mofeez", t:2, p:60, s:"gov", roles:[
    ["tamkeen","Chief Executive","executive","v"]]},
  {id:"waleed_ebrahim_kanoo", n:"Waleed Ebrahim Kanoo", t:2, p:52, s:"gov", roles:[
    ["tamkeen","Board Member (BCCI Representative)","board","v"]]},
  {id:"yousif_yaqoob_almas", n:"Yousif Yaqoob Almas", t:2, p:52, s:"gov", roles:[
    ["tamkeen","Board Member (Financial Sector Representative)","board","v"]]},
  {id:"basim_alsaei", n:"Basim Alsaei", t:2, p:52, s:"materials", roles:[
    ["garmco","Board Member","board","v"]]},
  {id:"jean_baptiste_lucas", n:"Jean-Baptiste Lucas", t:2, p:52, s:"materials", roles:[
    ["garmco","Chief Executive Officer (2015-2017)","executive","ns","former:until 2017"]]},
  {id:"yousif_abdullah_al", n:"Yousif Abdullah Al Yousif", t:2, p:62, s:"finance", roles:[
    ["bhb","Chairman of the Board","board","v"]]},
  {id:"yousif_abdullah_ali", n:"Yousif Abdullah Ali Reza", t:2, p:62, s:"finance", roles:[
    ["bhb","Vice Chairman","board","v"]]},
  {id:"nabeel_saleh_abdulaal", n:"Nabeel Saleh Abdulaal", t:2, p:52, s:"finance", roles:[
    ["eskan_bank","Board Member","board","v"],
    ["bhb","Board Member","board","v"]]},
  {id:"eman_jawad_al", n:"Eman Jawad Al Asfoor", t:2, p:52, s:"finance", roles:[
    ["bhb","Board Member","board","v"]]},
  {id:"habib_jawad_habib", n:"Habib Jawad Habib", t:2, p:52, s:"finance", roles:[
    ["bhb","Board Member","board","v"]]},
  {id:"fatema_hamad_abul", n:"Fatema Hamad Abul", t:2, p:52, s:"finance", roles:[
    ["bhb","Board Member","board","v"]]},
  {id:"abdulla_abdulrazzaq_bukhowa", n:"Abdulla Abdulrazzaq Bukhowa", t:2, p:52, s:"finance", roles:[
    ["bhb","Board Member","board","v"]]},
  {id:"aisha_mohammed_abdulmalik", n:"Aisha Mohammed Abdulmalik", t:2, p:52, s:"finance", roles:[
    ["bhb","Board Member","board","v"]]},
  {id:"khalifa_bin_ebrahim", n:"Khalifa bin Ebrahim Al Khalifa", t:2, p:60, s:"finance", roles:[
    ["bhb","Chief Executive Officer","executive","v"]]},
  {id:"dan_thomas_walters", n:"Dan Thomas Walters", t:2, p:62, s:"health", roles:[
    ["amh","Chairman of the Board","board","ns"]]},
  {id:"george_cheriyan", n:"George Cheriyan", t:2, p:60, s:"health", roles:[
    ["amh","Corporate Chief Executive Officer","executive","v"]]},
  {id:"julia_tovey", n:"Julia Tovey", t:2, p:60, s:"health", roles:[
    ["amh","Group Chief Executive Officer","executive","v"]]},
  {id:"amer_huneidi", n:"Amer Huneidi", t:2, p:62, s:"materials", roles:[
    ["gulf_cryo","Chairman & Chief Executive Officer","executive","v"]]},
  {id:"qaisar_zaman", n:"Qaisar Zaman", t:2, p:62, s:"energy", roles:[
    ["bahrain_lng","Chairman","board","v"]]},
  {id:"fareed_yousuf_almoayyed", n:"Fareed Yousuf Almoayyed", t:2, p:62, s:"conglomerate", roles:[
    ["almoayyed_sons","Deputy Chairman","board","v"]]},
  {id:"mona_yousuf_almoayyed", n:"Mona Yousuf Almoayyed", t:2, p:60, s:"conglomerate", roles:[
    ["almoayyed_sons","Managing Director","board","v"]]},
  {id:"alok_gupta", n:"Alok Gupta", t:2, p:60, s:"conglomerate", roles:[
    ["almoayyed_sons","Chief Executive Officer","executive","v"]]},
  {id:"abdul_rahman_shamsuddin", n:"Abdul Rahman Shamsuddin", t:2, p:62, s:"materials", roles:[
    ["gpic","Deputy Chairman","board","v"]]},
  {id:"anwar_saeed_bin", n:"Anwar Saeed bin Salama", t:2, p:52, s:"materials", roles:[
    ["gpic","Board Member","board","v"]]},
  {id:"isa_bin_ali", n:"Isa Bin Ali Al Khalifa", t:2, p:52, s:"materials", roles:[
    ["sce","Director of the Mohammed bin Zayed Nature Reserve Directorate","executive","v"],
    ["moca_bahrain","Undersecretary of Cabinet Affairs","executive","ns"],
    ["gpic","Board Member","board","v"]]},
  {id:"nasser_ahmed_al", n:"Nasser Ahmed Al Sayyari", t:2, p:52, s:"materials", roles:[
    ["gpic","Board Member","board","v"]]},
  {id:"yousef_a_rahman", n:"Yousef A. Rahman Al Zamel", t:2, p:52, s:"materials", roles:[
    ["gpic","Board Member","board","v"]]},
  {id:"mohammed_a_rahman_b", n:"Mohammed A. Rahman Al-Terkait", t:2, p:52, s:"materials", roles:[
    ["gpic","Board Member","board","v"]]},
  {id:"yusuf_hamad_alateeqi", n:"Yusuf Hamad Alateeqi", t:2, p:52, s:"materials", roles:[
    ["gpic","Board Member","board","v"]]},
  {id:"yasser_abdulrahim_alabbasi", n:"Yasser Abdulrahim Alabbasi", t:2, p:60, s:"materials", roles:[
    ["bahrain_polytechnic","Board Member","board","v"],
    ["gpic","Chief Executive Officer & President","executive","v"]]},
  {id:"adnan_a_razaq", n:"Adnan A. Razaq ALMahmood", t:2, p:60, s:"materials", roles:[
    ["gpic","Deputy Chief Executive Officer - Support","executive","v"]]},
  {id:"zayed_rashid_alzayani", n:"Zayed Rashid Alzayani", t:2, p:62, s:"conglomerate", roles:[
    ["alzayani","Chairman of the Board","board","v"]]},
  {id:"khalid_rashid_alzayani", n:"Khalid Rashid Alzayani", t:2, p:62, s:"conglomerate", roles:[
    ["alzayani","Honorary Chairman","board","v"]]},
  {id:"hamid_rashid_alzayani", n:"Hamid Rashid Alzayani", t:2, p:52, s:"conglomerate", roles:[
    ["gulf_closures","Founder and Chairman of Alzayani Investments (Gulf Closures parent/JV partner)","board","ns"],
    ["bahrain_spec_hosp","Chairman","board","ns"],
    ["alzayani","Founder & Partner","board","v"]]},
  {id:"nawaf_khalid_alzayani", n:"Nawaf Khalid Alzayani", t:2, p:62, s:"conglomerate", roles:[
    ["first_motors","Managing Director","executive","ns"],
    ["bcci","Second Vice Chairman","board","v"],
    ["alzayani","Vice Chairman of the Board","board","v"]]},
  {id:"majid_alzayani", n:"Majid Alzayani", t:2, p:60, s:"conglomerate", roles:[
    ["alzayani","Managing Director","executive","v"]]},
  {id:"krishnan_kavasseri", n:"Krishnan Kavasseri", t:2, p:58, s:"conglomerate", roles:[
    ["alzayani","Group Chief Financial Officer","executive","v"]]},
  {id:"essam_abdulla_fakhro", n:"Essam Abdulla Fakhro", t:2, p:62, s:"conglomerate", roles:[
    ["fakhro","Chairman","board","ns"]]},
  {id:"yousif_abdulla_fakhro", n:"Yousif Abdulla Fakhro", t:2, p:60, s:"conglomerate", roles:[
    ["fakhro","Managing Director","executive","ns"]]},
  {id:"abdulrahman_jawahery", n:"Abdulrahman Jawahery", t:2, p:60, s:"energy", roles:[
    ["derasat","Board of Trustees Member","board","v"],
    ["bapco_refining","Chief Executive Officer, Bapco Refining","executive","v"]]},
  {id:"abdullatif_khalid_deen", n:"Abdullatif Khalid Deen", t:2, p:58, s:"energy", roles:[
    ["bapco_refining","Group Chief Financial Officer","executive","v"]]},
  {id:"alexander_van_veldhoven", n:"Alexander van Veldhoven", t:2, p:58, s:"energy", roles:[
    ["bapco_refining","Group Chief Strategy Officer","executive","v"]]},
  {id:"nouf_al_sowaidi", n:"Nouf Al-Sowaidi", t:2, p:58, s:"energy", roles:[
    ["bapco_refining","Group Chief Human Resources Officer","executive","v"]]},
  {id:"mohamed_al_shehab", n:"Mohamed Al Shehab", t:2, p:58, s:"energy", roles:[
    ["bapco_tazweed","Deputy Chairman","board","ns"],
    ["bapco_refining","Group Chief Commercial and Investment Officer","executive","v"]]},
  {id:"ismaeel_husain", n:"Ismaeel Husain", t:2, p:58, s:"energy", roles:[
    ["bapco_refining","Group Vice President - Health, Safety, Security & Environment (HSSE)","executive","v"]]},
  {id:"ali_a_karim", n:"Ali A. Karim", t:2, p:58, s:"energy", roles:[
    ["bapco_gas","Senior Vice President - Utilities and Offsites","executive","v"],
    ["bapco_refining","Senior Vice President Utilities and Offsites and BMP Startup Manager","executive","v"]]},
  {id:"firdaus_panthaki", n:"Firdaus Panthaki", t:2, p:46, s:"energy", roles:[
    ["bapco_refining","General Manager Marketing, Sales & Supply","executive","v"]]},
  {id:"sheikh_mohammed_bin", n:"Sheikh Mohammed bin Abdulrahman Al-Khalifa", t:2, p:52, s:"energy", roles:[
    ["bapco_upstream","Board Member","board","v"]]},
  {id:"rainer_seele", n:"Rainer Seele", t:2, p:52, s:"energy", roles:[
    ["bapco_upstream","Board Member","board","v"]]},
  {id:"ali_qasim", n:"Ali Qasim", t:2, p:52, s:"energy", roles:[
    ["bapco_upstream","Board Member","board","v"]]},
  {id:"johann_pleininger", n:"Johann Pleininger", t:2, p:60, s:"energy", roles:[
    ["bapco_upstream","Chief Executive Officer","executive","v"]]},
  {id:"gabriel_selischi", n:"Gabriel Selischi", t:2, p:46, s:"energy", roles:[
    ["bapco_upstream","Deputy CE - Technical, EVP Upstream Operations","executive","v"]]},
  {id:"yousif_abdullah_al_b", n:"Yousif Abdullah Al Humood", t:2, p:58, s:"gov", roles:[
    ["mofin_bh","Undersecretary for Financial Affairs","executive","v"]]},
  {id:"maryam_adnan_al", n:"Maryam Adnan Al Ansari", t:2, p:58, s:"gov", roles:[
    ["mofin_bh","Undersecretary for National Economy","executive","v"]]},
  {id:"fayez_ramzy_fayez", n:"Fayez Ramzy Fayez", t:2, p:58, s:"consumer_disc", roles:[
    ["bic","Chief Operating Officer","executive","v"]]},
  {id:"adnan_hashim", n:"Adnan Hashim", t:2, p:58, s:"consumer_disc", roles:[
    ["bic","Chief Financial Officer","executive","v"]]},
  {id:"arif_rahimi", n:"Arif Rahimi", t:2, p:62, s:"consumer_disc", roles:[
    ["garmco","Chairman of the Board of Directors","board","v"],
    ["bic","Chairman","board","v"]]},
  {id:"hisham_ahmad_alrayes", n:"Hisham Ahmad Alrayes", t:2, p:52, s:"realestate", roles:[
    ["edamah","Board Member","board","v"]]},
  {id:"talal_shafeeq_al", n:"Talal Shafeeq Al Theyabi", t:2, p:52, s:"realestate", roles:[
    ["edamah","Board Member","board","v"]]},
  {id:"maher_abdulaziz_alshaer", n:"Maher Abdulaziz Alshaer", t:2, p:52, s:"realestate", roles:[
    ["edamah","Board Member","board","v"]]},
  {id:"nasser_hasan_al", n:"Nasser Hasan Al Jalahma", t:2, p:52, s:"realestate", roles:[
    ["lst_ghg","Board Member","board","v"],
    ["edamah","Board Member","board","v"]]},
  {id:"manal_albayat", n:"Manal AlBayat", t:2, p:58, s:"realestate", roles:[
    ["edamah","Chief Operating Officer","executive","v"]]},
  {id:"azzan_al_ghamdi", n:"Azzan Al Ghamdi", t:2, p:46, s:"energy", roles:[
    ["bapco_gas","General Manager - Bapco Gas","executive","ns"]]},
  {id:"adel_bin_khalifa", n:"Adel bin Khalifa Al Fadhel", t:2, p:58, s:"gov", roles:[
    ["moi_bh","Deputy Interior Minister","executive","v"]]},
  {id:"sheikh_nasser_bin", n:"Sheikh Nasser bin Abdulrahman Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["moi_bh","Interior Ministry Undersecretary","executive","v"]]},
  {id:"sheikh_hisham_bin", n:"Sheikh Hisham bin Abdulrahman Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["npra","Undersecretary for NPRA Affairs","executive","ns"],
    ["moi_bh","Undersecretary for Nationality Passports and Residence Affairs (NPRA)","executive","ns"]]},
  {id:"tariq_al_hassan", n:"Tariq Al Hassan", t:2, p:58, s:"gov", roles:[
    ["moi_bh","Chief of Public Security","executive","v"]]},
  {id:"elham_almajed", n:"Elham AlMajed", t:2, p:52, s:"finance", roles:[
    ["sico_bank","Director","board","ns"]]},
  {id:"dana_raees", n:"Dana Raees", t:2, p:52, s:"finance", roles:[
    ["sico_bank","Director","board","ns"]]},
  {id:"mohammed_abdulla", n:"Mohammed Abdulla", t:2, p:52, s:"finance", roles:[
    ["sico_bank","Director","board","ns"]]},
  {id:"naseema_haider", n:"Naseema Haider", t:2, p:52, s:"finance", roles:[
    ["sico_bank","Director","board","ns"]]},
  {id:"fadi_alqutub", n:"Fadi AlQutub", t:2, p:52, s:"finance", roles:[
    ["sico_bank","Director","board","ns"]]},
  {id:"k_krishnan", n:"K. Shyam Krishnan", t:2, p:58, s:"finance", roles:[
    ["sico_bank","Group Chief Financial Officer","executive","v"]]},
  {id:"anantha_narayanan", n:"Anantha Narayanan", t:2, p:58, s:"finance", roles:[
    ["sico_bank","Chief Operating Officer","executive","ns"]]},
  {id:"haifa_ajlan", n:"Haifa Ajlan", t:2, p:46, s:"finance", roles:[
    ["sico_bank","Head of Human Resources & Administration","executive","ns"]]},
  {id:"mohamed_juma", n:"Mohamed Juma", t:2, p:46, s:"finance", roles:[
    ["sico_bank","Head of Compliance & MLRO","executive","ns"]]},
  {id:"shakeel_sarwar", n:"Shakeel Sarwar", t:2, p:46, s:"finance", roles:[
    ["sico_bank","Head of Equities Asset Management","executive","ns"]]},
  {id:"nadeen_oweis", n:"Nadeen Oweis", t:2, p:46, s:"finance", roles:[
    ["sico_bank","Head of Sustainability & Corporate Communications","executive","ns"]]},
  {id:"simone_del_nevo", n:"Simone Del Nevo", t:2, p:46, s:"finance", roles:[
    ["sico_bank","Head of Legal & Board Secretary","executive","ns"]]},
  {id:"noora_janahi", n:"Noora Janahi", t:2, p:58, s:"finance", roles:[
    ["sico_bank","Group Chief Legal Officer","executive","ns"]]},
  {id:"fadhel_makhlooq", n:"Fadhel Makhlooq", t:2, p:58, s:"finance", roles:[
    ["sico_bank","Chief Capital Markets Officer","executive","ns"]]},
  {id:"mariam_isa", n:"Mariam Isa", t:2, p:46, s:"finance", roles:[
    ["sico_bank","Head of Brokerage","executive","ns"]]},
  {id:"yousif_bucheeri", n:"Yousif Bucheeri", t:2, p:60, s:"finance", roles:[
    ["sico_bank","Group Deputy Chief Executive Officer (Sell Side)","executive","ns"]]},
  {id:"masaud_j_hayat", n:"Masaud J. Hayat", t:2, p:62, s:"finance", roles:[
    ["united_gulf_bank","Chairman (2010–2026)","board","v","former:until Sep 2026"]],
    note:"Chairman since 2010 per the bank's own 2019 CEO-appointment release. Succeeded as UGB Chairman by Sheikh Abdullah Nasser Sabah Al-Ahmad Al-Sabah (Chairman of parent Burgan Bank Group) per the 3 Sep 2026 EGM approving UGB's rebrand to 'Burgan Bank Bahrain', confirming Al-Sabah now holds the subsidiary chairmanship directly (not just the former United Gulf Holding parent chairmanship as previously flagged here)."},
  {id:"samer_alabed", n:"Samer AlAbed", t:2, p:60, s:"finance", roles:[
    ["united_gulf_bank","Chief Executive Officer","executive","v"]]},
  {id:"rehan_ashraf", n:"Rehan Ashraf", t:2, p:58, s:"finance", roles:[
    ["united_gulf_bank","Senior Vice President & Chief Financial Officer","executive","ns"]]},
  {id:"mohammed_alqumaish", n:"Mohammed Alqumaish", t:2, p:58, s:"finance", roles:[
    ["united_gulf_bank","AGM & Corporate Secretary / Chief Audit Executive","executive","ns"]]},
  {id:"deepa_chandrasekhar", n:"Deepa Chandrasekhar", t:2, p:58, s:"finance", roles:[
    ["united_gulf_bank","Senior Vice President, Chief Compliance Officer & MLRO","executive","ns"]]},
  {id:"ahmed_mohamed_janahi", n:"Ahmed Mohamed Janahi", t:2, p:60, s:"industry", roles:[
    ["bahrain_airport","Chief Executive Officer","executive","v"]]},
  {id:"mohamed_alkhenaizi", n:"Mohamed AlKhenaizi", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport","Chief Commercial Officer","executive","ns"]]},
  {id:"ali_rashed_alaraifi", n:"Ali Rashed Alaraifi", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport","Chief Financial Officer","executive","ns"]]},
  {id:"hesham_nieama", n:"Hesham Nieama", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport","Chief Operating Officer","executive","ns"]]},
  {id:"abdulla_janahi", n:"Abdulla Janahi", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport","Chief Development and Technical Officer","executive","ns"]]},
  {id:"eman_marhoon", n:"Eman Marhoon", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport","Vice President, Corporate Communications","executive","ns"]]},
  {id:"isa_mohammed_najibi", n:"Isa Mohammed Najibi", t:2, p:62, s:"energy", roles:[
    ["bapco_tazweed","Chairman","board","ns"]]},
  {id:"mohammed_ahmed_al", n:"Mohammed Ahmed Al-Sada", t:2, p:52, s:"energy", roles:[
    ["danat","Chairman of the Board of Directors","board","v"],
    ["bapco_tazweed","Board Member","board","ns"]]},
  {id:"ibrahim_mohammed_kanoo", n:"Ibrahim Mohammed Kanoo", t:2, p:52, s:"energy", roles:[
    ["bapco_tazweed","Board Member","board","ns"]]},
  {id:"mahran_jamsheer_mirza", n:"Mahran Jamsheer Mirza", t:2, p:52, s:"energy", roles:[
    ["bapco_tazweed","Board Member","board","ns"]]},
  {id:"sahar_kamran_ataei", n:"Sahar Kamran Ataei", t:2, p:52, s:"energy", roles:[
    ["bapco_tazweed","Board Member","board","ns"]]},
  {id:"basema_al_mahroos", n:"Basema Al Mahroos", t:2, p:60, s:"energy", roles:[
    ["bapco_tazweed","Chief Executive Officer","executive","ns"]]},
  {id:"eric_vial", n:"Eric Vial", t:2, p:60, s:"energy", roles:[
    ["bxt_trading","Chief Executive Officer","executive","ns"]]},
  {id:"sanjeev_chadha", n:"Sanjeev Chadha", t:2, p:58, s:"energy", roles:[
    ["bxt_trading","Chief Financial Officer","executive","ns"]]},
  {id:"fr_d_ric", n:"Frédéric Lassau", t:2, p:46, s:"energy", roles:[
    ["bxt_trading","Head of Trading","executive","ns"]]},
  {id:"salman_bin_hamad", n:"Salman bin Hamad Al Khalifa", t:2, p:62, s:"gov", roles:[
    ["cabinet_bh","Crown Prince, Deputy Supreme Commander and Prime Minister","executive","v"],
    ["edb","Chairman of the Board of Directors","board","v"]]},
  {id:"khalid_bin_abdulla", n:"Khalid bin Abdulla Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["cabinet_bh","Deputy Prime Minister","executive","v"]]},
  {id:"majid_bin_ali", n:"Majid bin Ali Al Nuaimi", t:2, p:58, s:"gov", roles:[
    ["cabinet_bh","Minister of Education","executive","v"]]},
  {id:"faeqa_bint_saeed", n:"Faeqa bint Saeed Al-Saleh", t:2, p:58, s:"gov", roles:[
    ["cabinet_bh","Minister of Health","executive","v"]]},
  {id:"ghanim_bin_fadhel", n:"Ghanim bin Fadhel Al Buainain", t:2, p:58, s:"gov", roles:[
    ["cabinet_bh","Minister of Shura and Representatives Councils Affairs","executive","v"]]},
  {id:"jameel_bin_mohammed", n:"Jameel bin Mohammed Ali Humaidan", t:2, p:58, s:"gov", roles:[
    ["lmra_bahrain","Chairman of the Board of Directors (Minister of Labour)","board","v"],
    ["cabinet_bh","Minister of Labour","executive","v"]]},
  {id:"wael_bin_nasser", n:"Wael bin Nasser Al Mubarak", t:2, p:58, s:"gov", roles:[
    ["mmaa","Minister of Municipalities Affairs and Agriculture","board","v"],
    ["gheras","Chairman","executive","ns"],
    ["cabinet_bh","Minister of Municipalities Affairs and Agriculture","executive","v"],
    ["ewa_bh","Electricity and Water Affairs Minister","executive","v"]]},
  {id:"nawaf_bin_mohammed", n:"Nawaf bin Mohammed Al Maawda", t:2, p:58, s:"gov", roles:[
    ["moj","Minister of Justice, Islamic Affairs and Endowments","board","v"],
    ["cabinet_bh","Minister of Justice, Islamic Affairs and Waqf","executive","v"]]},
  {id:"abdullah_bin_hassan", n:"Abdullah bin Hassan Al Nuaimi", t:2, p:58, s:"gov", roles:[
    ["defence_affairs","Minister of Defence Affairs","board","v"],
    ["cabinet_bh","Minister of Defence Affairs","executive","v"]]},
  {id:"ibrahim_bin_hassan", n:"Ibrahim bin Hassan Al Hawaj", t:2, p:58, s:"gov", roles:[
    ["cabinet_bh","Minister of Works","executive","v"]]},
  {id:"aymen_bin_tawfiq", n:"Aymen bin Tawfiq Almoayyed", t:2, p:58, s:"gov", roles:[
    ["cabinet_bh","Minister of Youth and Sports Affairs","executive","v"]]},
  {id:"osama_bin_ahmed", n:"Osama bin Ahmed Khalaf Al Asfoor", t:2, p:58, s:"gov", roles:[
    ["cabinet_bh","Minister of Social Development (2022-Nov 2024)","executive","v","former:until Nov 2024"]]},
  {id:"ezz_ahmed_almannai", n:"Ezz Ahmed Almannai", t:2, p:58, s:"energy", roles:[
    ["moo_bh","Undersecretary","executive","v"]]},
  {id:"mariam_isa_awadh", n:"Mariam Isa Awadh", t:2, p:58, s:"energy", roles:[
    ["moo_bh","Director of Human Resources & Financial","executive","v"]]},
  {id:"adnan_saeed_al", n:"Adnan Saeed Al Mukhareq", t:2, p:58, s:"energy", roles:[
    ["moo_bh","Acting Director of Policy","executive","v"]]},
  {id:"elham_abdullah_hassan", n:"Elham Abdullah Hassan", t:2, p:52, s:"gov", roles:[
    ["edb","Board Member","board","v"]]},
  {id:"ahmed_yousif_abdulghani", n:"Ahmed Yousif Abdulghani", t:2, p:58, s:"gov", roles:[
    ["edb","Chief Investment Officer","executive","v"]]},
  {id:"linda_janahi", n:"Linda Janahi", t:2, p:58, s:"gov", roles:[
    ["edb","Chief of Corporate Services","executive","v"]]},
  {id:"nada_al_saeed", n:"Nada Al Saeed", t:2, p:58, s:"gov", roles:[
    ["edb","Chief of Strategy","executive","v"]]},
  {id:"eman_ahmed_al", n:"Eman Ahmed Al Doseri", t:2, p:58, s:"gov", roles:[
    ["moic_bh","Undersecretary of the Ministry of Industry and Commerce","executive","v"]]},
  {id:"hamad_bin_salman", n:"Hamad bin Salman Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["moic_bh","Assistant Undersecretary for Domestic and Foreign Trade","executive","v"]]},
  {id:"khalid_fahad_al", n:"Khalid Fahad Al Alawi", t:2, p:58, s:"gov", roles:[
    ["moic_bh","Assistant Undersecretary for Industrial Development","executive","v"]]},
  {id:"muna_ali_al", n:"Muna Ali Al Heshemi", t:2, p:58, s:"utilities", roles:[
    ["ewa_bh","Vice President, Customer Services & Digital Transformation","executive","v"]]},
  {id:"ali_al_nemah", n:"Ali Al Nemah", t:2, p:58, s:"utilities", roles:[
    ["ewa_bh","Vice President of Electricity Affairs","executive","v"]]},
  {id:"mohammed_a_aziz", n:"Mohammed A. Aziz Al-Atawi", t:2, p:58, s:"utilities", roles:[
    ["ewa_bh","Vice President, Electricity & Water Transmission","executive","v"]]},
  {id:"ebrahim_abdulla_al", n:"Ebrahim Abdulla Al-Kaabi", t:2, p:58, s:"utilities", roles:[
    ["ewa_bh","Vice President, Planning & Projects","executive","v"]]},
  {id:"ali_ashoor_abdullatif", n:"Ali Ashoor Abdullatif", t:2, p:58, s:"utilities", roles:[
    ["ewa_bh","Vice President, Resources & Services","executive","v"]]},
  {id:"mohammed_ali_al", n:"Mohammed Ali Al-Qaed", t:2, p:60, s:"gov", roles:[
    ["lst_silah","Chairman","board","v"],
    ["iga","Chief Executive","executive","v"]]},
  {id:"khalid_ahmed_almutawa", n:"Khalid Ahmed AlMutawa", t:2, p:60, s:"gov", roles:[
    ["iga","Deputy Chief Executive, Operations & Governance","executive","v"]]},
  {id:"duaa_sultan_mohamed", n:"Duaa Sultan Mohamed Salman", t:2, p:60, s:"gov", roles:[
    ["iga","Deputy Chief Executive, Statistics and Population Registry","executive","v"]]},
  {id:"bassem_bin_yaqoub", n:"Bassem bin Yaqoub Al Hamar", t:2, p:58, s:"gov", roles:[
    ["slrb","President of the Survey and Land Registration Bureau","executive","v"]]},
  {id:"mohamed_rafea", n:"Mohamed Rafea", t:2, p:60, s:"materials", roles:[
    ["garmco","Chief Executive Officer","executive","v"]]},
  {id:"mohamed_ali_bahzad", n:"Mohamed Ali Bahzad", t:2, p:58, s:"gov", roles:[
    ["mofa_bh","Undersecretary for Consular & Administrative Affairs","executive","v"]]},
  {id:"khalid_bin_daij", n:"Khalid bin Daij Al Khalifa", t:2, p:60, s:"tech", roles:[
    ["beyon_cyber","Chief Executive Officer","executive","v"]]},
  {id:"abubakar_mohd", n:"Abubakar Mohd", t:2, p:58, s:"tech", roles:[
    ["beyon_cyber","Chief Technology Officer","executive","v"]]},
  {id:"ahmed_hashim_alyushaa", n:"Ahmed Hashim Alyushaa", t:2, p:52, s:"education", roles:[
    ["derasat","Board of Trustees Member","board","v"]]},
  {id:"waheeb_essa_alnasser", n:"Waheeb Essa Alnasser", t:2, p:52, s:"education", roles:[
    ["derasat","Board of Trustees Member","board","v"]]},
  {id:"tawfiq_ahmed_al", n:"Tawfiq Ahmed Al Mansour", t:2, p:52, s:"education", roles:[
    ["derasat","Board of Trustees Member","board","v"]]},
  {id:"khalifa_ali_alfadhel", n:"Khalifa Ali Alfadhel", t:2, p:52, s:"education", roles:[
    ["derasat","Board of Trustees Member","board","v"]]},
  {id:"hamad_ebrahim_al", n:"Hamad Ebrahim Al Abdulla", t:2, p:58, s:"education", roles:[
    ["derasat","Executive Director","executive","v"]]},
  {id:"fatima_abdulla_al", n:"Fatima Abdulla Al Dhaen", t:2, p:58, s:"gov", roles:[
    ["mtt_bh","Undersecretary for Land Transport and Postal Affairs","executive","v"]]},
  {id:"bader_hood_al", n:"Bader Hood Al Mahmood", t:2, p:58, s:"gov", roles:[
    ["mtt_bh","Undersecretary for Ports and Maritime Affairs","executive","v"]]},
  {id:"husain_al_shuail", n:"Husain Al Shuail", t:2, p:58, s:"gov", roles:[
    ["mtt_bh","Acting Undersecretary for Civil Aviation Affairs","executive","v"]]},
  {id:"salman_bin_ateyatalla", n:"Salman bin Ateyatalla Al Khalifa", t:2, p:60, s:"health", roles:[
    ["king_hamad_univ","Chief Executive Officer","executive","v"]]},
  {id:"ghassan_qasim_fakhroo", n:"Ghassan Qasim Fakhroo", t:2, p:62, s:"consumer_stap", roles:[
    ["lst_bnh","Vice Chairman","board","v"],
    ["general_poultry","Vice Chairman","board","v"]]},
  {id:"wael_itani", n:"Wael Itani", t:2, p:60, s:"consumer_stap", roles:[
    ["general_poultry","Chief Executive Officer","executive","v"]]},
  {id:"puzant_dakessian", n:"Puzant Dakessian", t:2, p:52, s:"consumer_stap", roles:[
    ["general_poultry","Board Member","board","v"]]},
  {id:"nawaf_zainal", n:"Nawaf Zainal", t:2, p:52, s:"consumer_stap", roles:[
    ["general_poultry","Board Member","board","v"]]},
  {id:"abdulaziz_salmeen", n:"Abdulaziz Salmeen", t:2, p:60, s:"consumer_stap", roles:[
    ["gheras","Chief Executive Officer","executive","v"]]},
  {id:"naji_sabt", n:"Naji Sabt", t:2, p:58, s:"gov", roles:[
    ["slrb","Director General of Survey","executive","v"]]},
  {id:"diana_faisal_sarhan", n:"Diana Faisal Sarhan", t:2, p:58, s:"gov", roles:[
    ["slrb","Director-General of Resources and Information Systems","executive","v"]]},
  {id:"abdulla_bin_ahmed", n:"Shaikh Abdulla bin Ahmed bin Abdulla Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["mofa_bh","Undersecretary for Political Affairs","executive","v"]]},
  {id:"yusuf_mohamed_abdulla", n:"Yusuf Mohamed Abdulla Jameel", t:2, p:58, s:"gov", roles:[
    ["mofa_bh","Assistant Undersecretary for GCC And Arab Countries Affairs","executive","v"]]},
  {id:"faisal_sultan", n:"Faisal Sultan", t:2, p:46, s:"finance", roles:[
    ["lst_solid","Head of Marketing and Corporate Communications","executive","ns"]]},
  {id:"amna_bint_ahmed", n:"Amna bint Ahmed Al Rumaihi", t:2, p:58, s:"gov", roles:[
    ["eskan_bank","Chairperson","board","v"],
    ["moh_bh","Minister of Housing and Urban Planning","executive","v"]]},
  {id:"sheikh_khalid_bin", n:"Sheikh Khalid bin Hamoud Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["moh_bh","Undersecretary of the Ministry of Housing and Urban Planning","executive","v"]]},
  {id:"reda_al_adraj", n:"Reda Al-Adraj", t:2, p:58, s:"gov", roles:[
    ["moh_bh","Assistant Undersecretary for Housing Projects","executive","v"]]},
  {id:"dunya_faisal_sarhan", n:"Dunya Faisal Sarhan", t:2, p:58, s:"gov", roles:[
    ["moh_bh","Assistant Undersecretary for Resources and Information","executive","ns"]]},
  {id:"jassim_abdulaal", n:"Jassim Abdulaal", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ghg","Board Member","board","v"]]},
  {id:"adel_maskati", n:"Adel Maskati", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ghg","Board Member","board","ns"]]},
  {id:"hesham_khonji", n:"Hesham Khonji", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_ghg","Board Member","board","ns"]]},
  {id:"mohamed_al_kayed", n:"Mohamed Al Kayed", t:2, p:60, s:"consumer_disc", roles:[
    ["lst_ghg","Deputy Chief Executive Officer","executive","ns"]]},
  {id:"mazen_ibrahim_abdulkareem", n:"Mazen Ibrahim Abdulkareem", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Board Member","board","v"]]},
  {id:"hisham_abdulrahman_al_b", n:"Hisham Abdulrahman Al Bin Ali", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Board Member","board","v"]]},
  {id:"riyadh_eid_al_b", n:"Riyadh Eid Al Ya'qoub", t:2, p:52, s:"finance", roles:[
    ["lst_khaleeji","Independent Board Member","board","v"]]},
  {id:"noof_abdulrahman_jamsheer", n:"Noof Abdulrahman Jamsheer", t:2, p:60, s:"gov", roles:[
    ["lmra_bahrain","Chief Executive Officer","executive","v"]]},
  {id:"jaleela_bint_sayed", n:"Jaleela bint Sayed Jawad Hassan", t:2, p:52, s:"health", roles:[
    ["bahrain_moh","Minister of Health","board","v"]]},
  {id:"mohammed_bin_mubarak", n:"Mohammed bin Mubarak Juma", t:2, p:52, s:"education", roles:[
    ["bahrain_polytechnic","Chairman of the Board of Trustees","board","v"],
    ["bahrain_moe","Minister of Education","board","v"]]},
  {id:"lulwa_saleh_al", n:"Lulwa Saleh Al-Awadhi", t:2, p:58, s:"gov", roles:[
    ["bahrain_scw","Secretary General","executive","v"]]},
  {id:"sheikh_hisham_bin_b", n:"Sheikh Hisham bin Abdulaziz Al Khalifa", t:2, p:62, s:"health", roles:[
    ["salmaniya_hospital","Chairman of the Board of Trustees of Governmental Hospitals","board","v"]]},
  {id:"abdulaziz_yousef_hamzah", n:"Abdulaziz Yousef Hamzah", t:2, p:52, s:"health", roles:[
    ["salmaniya_hospital","Vice President of the Board of Trustees of Governmental Hospitals","board","v"]]},
  {id:"mariam_athbi_al", n:"Mariam Athbi Al-Jalahma", t:2, p:60, s:"health", roles:[
    ["salmaniya_hospital","Chief Executive Officer of Government Hospitals","executive","v"]]},
  {id:"lulwa_rashid_showaiter", n:"Lulwa Rashid Showaiter", t:2, p:58, s:"health", roles:[
    ["bahrain_moh","Undersecretary","executive","v"]]},
  {id:"samya_ali_bahram", n:"Samya Ali Bahram", t:2, p:58, s:"health", roles:[
    ["bahrain_moh","Assistant Undersecretary for Public Health","executive","v"]]},
  {id:"hesham_yusuf_ali", n:"Hesham Yusuf Ali", t:2, p:60, s:"health", roles:[
    ["king_hamad_univ","Deputy Chief Executive Officer","executive","v"]]},
  {id:"ghassan_ghaleb_abdulaal", n:"Ghassan Ghaleb Abdulaal", t:2, p:62, s:"finance", roles:[
    ["lst_silah","Board Member","board","ns"],
    ["bdb","Chairman","board","v"]]},
  {id:"amna_ali_alarrayedh", n:"Amna Ali Alarrayedh", t:2, p:52, s:"finance", roles:[
    ["bdb","Board Member","board","v"]]},
  {id:"aysha_abdulmalek", n:"Aysha Abdulmalek", t:2, p:52, s:"finance", roles:[
    ["bdb","Board Member","board","v"]]},
  {id:"hani_redha", n:"Hani Redha", t:2, p:52, s:"finance", roles:[
    ["bdb","Board Member","board","v"]]},
  {id:"sandeep_bose", n:"Sandeep Bose", t:2, p:52, s:"finance", roles:[
    ["bdb","Board Member","board","v"]]},
  {id:"dalal_al_qais", n:"Dalal Al Qais", t:2, p:60, s:"finance", roles:[
    ["danat","Board Member","board","ns"],
    ["bdb","Group Chief Executive Officer","executive","v"]]},
  {id:"ali_yusuf_al", n:"Ali Yusuf Al Aradi", t:2, p:58, s:"finance", roles:[
    ["bdb","Chief Banking Officer","executive","v"]]},
  {id:"yaser_ismaeel_mudhafar", n:"Yaser Ismaeel Mudhafar", t:2, p:58, s:"finance", roles:[
    ["bdb","Chief Financial Officer","executive","v"]]},
  {id:"nareen_ahmed_agha", n:"Nareen Ahmed Agha", t:2, p:46, s:"finance", roles:[
    ["bdb","Head of Legal & Board Secretary","executive","v"]]},
  {id:"khalid_mahmood_abdulla", n:"Khalid Mahmood Abdulla", t:2, p:46, s:"finance", roles:[
    ["bdb","Head of Operations","executive","v"]]},
  {id:"sabeeka_bint_ibrahim", n:"Sabeeka Bint Ibrahim Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["bahrain_scw","President","board","v"]]},
  {id:"mariam_bint_hassan", n:"Mariam bint Hassan Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["bahrain_scw","Deputy President / Vice President","board","v"]]},
  {id:"fatima_mohammed_albuloshi", n:"Fatima Mohammed AlBuloshi", t:2, p:52, s:"gov", roles:[
    ["bahrain_scw","Council Member","board","v"]]},
  {id:"zain_bint_khalid", n:"Zain bint Khalid Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["bahrain_scw","Council Member","board","v"]]},
  {id:"nicholas_toon", n:"Nicholas Toon", t:2, p:60, s:"tech", roles:[
    ["beyon_solutions","Chief Executive Officer","executive","v"]]},
  {id:"muhammad_wasif_sheikh", n:"Muhammad Wasif Sheikh", t:2, p:58, s:"tech", roles:[
    ["beyon_solutions","Head - Managed Services & Solutions Engineering","executive","v"]]},
  {id:"abdulrahman_alhosaani", n:"Abdulrahman AlHosaani", t:2, p:58, s:"tech", roles:[
    ["beyon_solutions","Head - Business Operations","executive","v"]]},
  {id:"saad_bin_saud", n:"Saad bin Saud Al-Fuhaid", t:2, p:58, s:"education", roles:[
    ["arabian_gulf_univ","President","executive","v"]]},
  {id:"abdulrahman_yousif_ismael", n:"Abdulrahman Yousif Ismael", t:2, p:58, s:"education", roles:[
    ["arabian_gulf_univ","Vice President for Administrative Affairs","executive","v"]]},
  {id:"ghazi_bin_abdulrahman", n:"Ghazi Bin Abdulrahman Al Otaibi", t:2, p:58, s:"education", roles:[
    ["arabian_gulf_univ","Vice President for Academic Affairs and Scientific Research","executive","v"]]},
  {id:"mohammed_saleh_madadin", n:"Mohammed Saleh Madadin", t:2, p:58, s:"education", roles:[
    ["arabian_gulf_univ","Dean of the College of Medicine and Health Sciences","executive","v"]]},
  {id:"omar_bin_awadh", n:"Omar bin Awadh bin Salem Al Rawas", t:2, p:52, s:"education", roles:[
    ["arabian_gulf_univ","Head of Board of Trustees","board","v"]]},
  {id:"mohammed_ibrahim_al", n:"Mohammed Ibrahim Al Moala", t:2, p:52, s:"education", roles:[
    ["arabian_gulf_univ","Board of Trustees Member (Director","board","ns"]]},
  {id:"diana_aljahromi", n:"Diana Aljahromi", t:2, p:52, s:"education", roles:[
    ["arabian_gulf_univ","Board of Trustees Member (Secretary-General of the Higher Education Council)","board","v"]]},
  {id:"muna_mohamed_al", n:"Muna Mohamed Al Balooshi", t:2, p:52, s:"education", roles:[
    ["arabian_gulf_univ","Board of Trustees Member (Advisor to the Minister of Education)","board","v"]]},
  {id:"bassam_bin_abdullah", n:"Bassam bin Abdullah Al-Bassam", t:2, p:52, s:"education", roles:[
    ["arabian_gulf_univ","Board of Trustees Member (Secretary General","board","ns"]]},
  {id:"mohammed_bin_saud", n:"Mohammed Bin Saud Al Mogbil", t:2, p:52, s:"education", roles:[
    ["arabian_gulf_univ","Board of Trustees Member (Director-General","board","ns"]]},
  {id:"hareb_mohammed_al", n:"Hareb Mohammed Al Jabri", t:2, p:52, s:"education", roles:[
    ["arabian_gulf_univ","Board of Trustees Member (Acting Assistant Undersecretary for Higher Education Affairs)","board","v"]]},
  {id:"mazin_omar_obaid", n:"Mazin Omar Obaid Hasanah", t:2, p:58, s:"education", roles:[
    ["arabian_gulf_univ","Board of Trustees Member (Head","executive","ns"]]},
  {id:"mohammad_abdulatif_al", n:"Mohammad Abdulatif Al Fares", t:2, p:52, s:"education", roles:[
    ["arabian_gulf_univ","Board of Trustees Member (Deputy Prime Minister and Minister of State for Council of Ministers Affairs)","board","v"]]},
  {id:"lamya_abdulaziz_al", n:"Lamya Abdulaziz Al Melhem", t:2, p:52, s:"education", roles:[
    ["arabian_gulf_univ","Board of Trustees Member (Undersecretary","board","ns"]]},
  {id:"abdulsalam_al_mazro", n:"Abdulsalam Al Mazro", t:2, p:62, s:"materials", roles:[
    ["gulf_cryo","Vice Chairman","board","v"]]},
  {id:"nader_sultan", n:"Nader Sultan", t:2, p:52, s:"materials", roles:[
    ["gulf_cryo","Director","board","v"]]},
  {id:"mike_huggon", n:"Mike Huggon", t:2, p:52, s:"materials", roles:[
    ["gulf_cryo","Director","board","v"]]},
  {id:"omer_syed", n:"Omer Syed", t:2, p:52, s:"materials", roles:[
    ["gulf_cryo","Director","board","v"]]},
  {id:"sami_huneidi", n:"Sami Huneidi", t:2, p:58, s:"materials", roles:[
    ["gulf_cryo","Chief Administrative Officer","executive","v"]]},
  {id:"jayaseelan_anbalagan", n:"Jayaseelan Anbalagan", t:2, p:58, s:"materials", roles:[
    ["gulf_cryo","Vice President Engineering","executive","v"]]},
  {id:"mahmood_zainal", n:"Mahmood Zainal", t:2, p:60, s:"consumer_stap", roles:[
    ["ghitha_bahrain","Chief Executive Officer","executive","v"]]},
  {id:"khaled_ali_al", n:"Khaled Ali Al Amin", t:2, p:52, s:"consumer_stap", roles:[
    ["ghitha_bahrain","Board Member","board","v"]]},
  {id:"yousif_khalifa_al", n:"Yousif Khalifa Al Manea", t:2, p:52, s:"consumer_stap", roles:[
    ["masar","Chief Executive Officer","executive","v"],
    ["bh_maritime_hldg","Chief Executive Officer (Masar Group subsidiary)","executive","ns"],
    ["ghitha_bahrain","Board Member","board","v"]]},
  {id:"eyad_redha_faraj", n:"Eyad Redha Faraj", t:2, p:52, s:"consumer_stap", roles:[
    ["ghitha_bahrain","Board Member","board","v"]]},
  {id:"tawfeeq_ahmed_mansoor", n:"Tawfeeq Ahmed Mansoor Al A'ali", t:2, p:62, s:"conglomerate", roles:[
    ["ama","Chairman","board","v"]]},
  {id:"stefan_mathis", n:"Stefan Mathis", t:2, p:62, s:"conglomerate", roles:[
    ["ama","Vice Chairman","board","v"],
    ["ama","Group Chief Financial Officer","executive","v"]]},
  {id:"abdulhameed_alnaser", n:"Abdulhameed AlNaser", t:2, p:52, s:"conglomerate", roles:[
    ["ama","Director","board","v"]]},
  {id:"jo_o_pedro", n:"João Pedro Lopes", t:2, p:60, s:"conglomerate", roles:[
    ["ama","Group Chief Executive Officer","executive","v"]]},
  {id:"vinay_bhaskaran_chembakasher", n:"Vinay Bhaskaran Chembakasheri", t:2, p:46, s:"conglomerate", roles:[
    ["ama","General Manager - Structural & Mechanical","executive","v"]]},
  {id:"jose_antonio_escalera", n:"Jose Antonio Escalera Ferrandez", t:2, p:46, s:"conglomerate", roles:[
    ["ama","General Manager - Building Materials","executive","v"]]},
  {id:"john_joseph", n:"John Joseph", t:2, p:46, s:"conglomerate", roles:[
    ["ama","General Manager - AMA Motors","executive","v"]]},
  {id:"adel_hasan_al", n:"Adel Hasan Al A'ali", t:2, p:62, s:"materials", roles:[
    ["haji_hassan","Chairman","board","v"]]},
  {id:"ahmed_waheed_al", n:"Ahmed Waheed Al Aali", t:2, p:62, s:"materials", roles:[
    ["haji_hassan","Vice Chairman","board","v"]]},
  {id:"jalal_al_aali", n:"Jalal Al Aali", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Executive Director","board","v"]]},
  {id:"hana_hasan_al", n:"Hana Hasan Al A'ali", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Executive Director","board","v"]]},
  {id:"hani_hasan_al", n:"Hani Hasan Al A'ali", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Executive Director","board","v"]]},
  {id:"maitham_al_aali", n:"Maitham Al Aali", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Executive Director","board","v"]]},
  {id:"najah_hasan_al", n:"Najah Hasan Al A'ali", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Board Member","board","v"]]},
  {id:"ali_al_aali", n:"Ali Al Aali", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Board Member","board","v"]]},
  {id:"saleh_husain", n:"Saleh Husain", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Independent Board Member","board","v"]]},
  {id:"ahmed_al_nuaimi", n:"Ahmed Al Nuaimi", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Independent Board Member","board","v"]]},
  {id:"husain_al_mulla", n:"Husain Al Mulla", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Board Member","board","v"]]},
  {id:"kurt_mathiasen", n:"Kurt Mathiasen", t:2, p:52, s:"materials", roles:[
    ["haji_hassan","Board Member","board","v"]]},
  {id:"sahar_rashid_abdulrahman", n:"Sahar Rashid Abdulrahman Al Mannai", t:2, p:52, s:"gov", roles:[
    ["sio_bahrain","Chief Executive Officer","executive","v"],
    ["lmra_bahrain","Board Member","board","v"]]},
  {id:"fatima_abdulghani_ismail", n:"Fatima Abdulghani Ismail", t:2, p:52, s:"gov", roles:[
    ["lmra_bahrain","Board Member","board","v"]]},
  {id:"adnan_abdulwahab_ishaq", n:"Adnan Abdulwahab Ishaq", t:2, p:52, s:"gov", roles:[
    ["lmra_bahrain","Board Member","board","v"]]},
  {id:"abdulaziz_abdulrahman_al", n:"Abdulaziz Abdulrahman Al Doseri", t:2, p:52, s:"gov", roles:[
    ["lmra_bahrain","Board Member","board","v"]]},
  {id:"mohammed_abduljabbar_mahmood", n:"Mohammed Abduljabbar Mahmood Al Kooheji", t:2, p:52, s:"gov", roles:[
    ["ajm_kooheji","Vice Chairman","board","v"],
    ["lmra_bahrain","Board Member","board","v"]]},
  {id:"sonia_mohammed_janahi", n:"Sonia Mohammed Janahi", t:2, p:52, s:"gov", roles:[
    ["lmra_bahrain","Board Member","board","v"],
    ["bcci","Board Member","board","ns"]]},
  {id:"yousif_ahmed_hassan", n:"Yousif Ahmed Hassan Ahmed", t:2, p:52, s:"gov", roles:[
    ["lmra_bahrain","Board Member","board","v"]]},
  {id:"alaa_hassan_abdulrahman", n:"Alaa Hassan Abdulrahman", t:2, p:52, s:"gov", roles:[
    ["lmra_bahrain","Board Member","board","v"]]},
  {id:"nibras_mohamed_ali", n:"Nibras Mohamed Ali Taleb", t:2, p:60, s:"gov", roles:[
    ["lmra_bahrain","Chief Executive Officer","executive","v"]]},
  {id:"mariam_ahmed_jamaan", n:"Mariam Ahmed Jamaan", t:2, p:62, s:"tech", roles:[
    ["tra_bahrain","Chairperson of the Board of Directors","board","v"]]},
  {id:"essam_bin_abdullah", n:"Essam bin Abdullah Khalaf", t:2, p:62, s:"realestate", roles:[
    ["rera_bahrain","Chairman of the Board","board","v"]]},
  {id:"ibrahim_mohammed_abul", n:"Ibrahim Mohammed Abul", t:2, p:60, s:"realestate", roles:[
    ["rera_bahrain","Chief Executive Officer","executive","v"]]},
  {id:"abdulla_abdulrahman_alkoohej", n:"Abdulla Abdulrahman Alkooheji", t:2, p:58, s:"realestate", roles:[
    ["rera_bahrain","Director of Policies and Strategic Planning Directorate","executive","v"]]},
  {id:"sheikh_khalifa_bin", n:"Sheikh Khalifa bin Duaij bin Khalifa Al Khalifa", t:2, p:58, s:"realestate", roles:[
    ["rera_bahrain","Director of Operations Directorate","executive","v"]]},
  {id:"wejdan_ahmed_albinali", n:"Wejdan Ahmed Albinali", t:2, p:58, s:"realestate", roles:[
    ["rera_bahrain","Director of Human & Financial Resources Directorate","executive","v"]]},
  {id:"ahmed_abdulaziz_al", n:"Ahmed Abdulaziz Al-Khayyat", t:2, p:52, s:"realestate", roles:[
    ["rera_bahrain","Board Member","board","v"]]},
  {id:"may_ashoor", n:"May Ashoor", t:2, p:52, s:"realestate", roles:[
    ["rera_bahrain","Board Member","board","v"]]},
  {id:"ammar_rashid_al", n:"Ammar Rashid Al Khashram", t:2, p:52, s:"realestate", roles:[
    ["rera_bahrain","Board Member","board","v"]]},
  {id:"abdulghaffar_abdulraheem_al", n:"Abdulghaffar Abdulraheem Al Kooheji", t:2, p:52, s:"realestate", roles:[
    ["rera_bahrain","Board Member","board","v"]]},
  {id:"mohamed_rajab_ayoub", n:"Mohamed Rajab Ayoub", t:2, p:52, s:"realestate", roles:[
    ["rera_bahrain","Board Member","board","v"]]},
  {id:"khalid_ali_yousif", n:"Khalid Ali Yousif Abdulrahman", t:2, p:52, s:"realestate", roles:[
    ["rera_bahrain","Board Member","board","ns"]]},
  {id:"sheikh_mohamed_bin", n:"Sheikh Mohamed bin Abdullah Al-Khalifa", t:2, p:62, s:"health", roles:[
    ["nhra_bahrain","Chairman of the Supreme Council of Health","board","v"]]},
  {id:"mariam_adhbi_al", n:"Mariam Adhbi Al-Jalahma", t:2, p:60, s:"health", roles:[
    ["nhra_bahrain","Chief Executive Officer","executive","v"]]},
  {id:"sofia_adel_shaaban", n:"Sofia Adel Shaaban Al Dairi", t:2, p:58, s:"health", roles:[
    ["nhra_bahrain","Director of Regulatory Affairs","executive","ns"]]},
  {id:"abdulla_mohammed_taher", n:"Abdulla Mohammed Taher Al Raies", t:2, p:58, s:"health", roles:[
    ["nhra_bahrain","Director of Healthcare Facilities Oversight","executive","ns"]]},
  {id:"yousif_salahuddin_ibrahim", n:"Yousif Salahuddin Ibrahim", t:2, p:62, s:"gov", roles:[
    ["bcci","First Vice Chairman","board","v"]]},
  {id:"mohammed_adel_fakhro", n:"Mohammed Adel Fakhro", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"hassan_bader_kaiksow", n:"Hassan Bader Kaiksow", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"khalid_abdulrahman_juma", n:"Khalid Abdulrahman Juma", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"ahmed_sabah_al", n:"Ahmed Sabah Al Salloom", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"abeer_tariq_al", n:"Abeer Tariq Al Moayed", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"khalid_ali_abdulrahman", n:"Khalid Ali Abdulrahman", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"mohammed_nader_diwani", n:"Mohammed Nader Diwani", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"jameel_al_ghanah", n:"Jameel Al Ghanah", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"waheeb_ahmed_al", n:"Waheeb Ahmed Al Khaja", t:2, p:52, s:"gov", roles:[
    ["asu_bahrain","Chairman, Board of Trustees","board","v"],
    ["bcci","Board Member","board","ns"]]},
  {id:"mohamed_abduljabbar_al", n:"Mohamed Abduljabbar Al Kooheji", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"rashad_ibrahim_zainal", n:"Rashad Ibrahim Zainal", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"abdulwahab_yousif_al", n:"Abdulwahab Yousif Al Hawaj", t:2, p:52, s:"gov", roles:[
    ["al_hawaj","General Manager, Al Hawaj Group","executive","v"],
    ["bcci","Board Member","board","ns"]]},
  {id:"sawsan_abulhassan_ibrahim", n:"Sawsan Abulhassan Ibrahim", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"bhagwan_das_chellaram", n:"Bhagwan das Chellaram Tikamdas Thacker", t:2, p:52, s:"gov", roles:[
    ["bcci","Board Member","board","ns"]]},
  {id:"philip_marnick", n:"Philip Marnick", t:2, p:58, s:"tech", roles:[
    ["tra_bahrain","General Director (CEO)","executive","v"]]},
  {id:"sh_nasser_bin", n:"Sh. Nasser Bin Mohamed Al Khalifa", t:2, p:58, s:"tech", roles:[
    ["tra_bahrain","Deputy General Director & Chief Operating Officer","executive","v"]]},
  {id:"sh_mohamed_bin", n:"Sh. Mohamed Bin Salman Al Khalifa", t:2, p:58, s:"tech", roles:[
    ["tra_bahrain","Director of Corporate Services","executive","v"]]},
  {id:"sh_abdullah_bin", n:"Sh. Abdullah Bin Hamoud Al Khalifa", t:2, p:58, s:"tech", roles:[
    ["tra_bahrain","Director of Consumer and Communications","executive","v"]]},
  {id:"mohammed_al_noaimi", n:"Mohammed Al Noaimi", t:2, p:58, s:"tech", roles:[
    ["tra_bahrain","Director of Technology and Network Security","executive","v"]]},
  {id:"mohamed_al_binali", n:"Mohamed Al Binali", t:2, p:58, s:"tech", roles:[
    ["tra_bahrain","Director of Telecommunications Competition","executive","v"]]},
  {id:"hasan_mohamed_hasan", n:"Hasan Mohamed Hasan", t:2, p:58, s:"tech", roles:[
    ["tra_bahrain","Director of Spectrum","executive","v"]]},
  {id:"ghazi_adel_alhusaini", n:"Ghazi Adel Alhusaini", t:2, p:58, s:"tech", roles:[
    ["tra_bahrain","Acting Director of Legal Affairs","executive","v"]]},
  {id:"eng_mohammed_abdullatif", n:"Eng. Mohammed Abdullatif Al-Mahmoud", t:2, p:52, s:"tech", roles:[
    ["tra_bahrain","Board Member","board","v"]]},
  {id:"sh_salman_bin", n:"Sh. Salman Bin Mohamad Al Khalifa", t:2, p:52, s:"tech", roles:[
    ["tra_bahrain","Board Member","board","v"]]},
  {id:"aamal_ahmed_al", n:"Aamal Ahmed Al-Abbasi", t:2, p:52, s:"tech", roles:[
    ["tra_bahrain","Board Member","board","v"]]},
  {id:"fuad_mohammed_al", n:"Fuad Mohammed Al-Ansari", t:2, p:58, s:"education", roles:[
    ["univ_of_bahrain","President","executive","v"]]},
  {id:"hessa_jassim_al", n:"Hessa Jassim Al Junaid", t:2, p:58, s:"education", roles:[
    ["univ_of_bahrain","Vice President for Academic Affairs","executive","v"]]},
  {id:"esra_ahmed_wali", n:"Esra Ahmed Wali", t:2, p:58, s:"education", roles:[
    ["univ_of_bahrain","Vice President for Partnerships and Development","executive","v"]]},
  {id:"ali_salman_ali", n:"Ali Salman Ali", t:2, p:58, s:"education", roles:[
    ["univ_of_bahrain","Dean of the College of Science","executive","v"]]},
  {id:"abdulla_khalid_al", n:"Abdulla Khalid Al-Jalahma", t:2, p:58, s:"education", roles:[
    ["univ_of_bahrain","Dean of the College of Business Administration","executive","v"]]},
  {id:"dheya_abdulla_al", n:"Dheya Abdulla Al Kaabi", t:2, p:58, s:"education", roles:[
    ["univ_of_bahrain","Dean of the College of Arts","executive","v"]]},
  {id:"mazen_mohamed_ali", n:"Mazen Mohamed Ali", t:2, p:58, s:"education", roles:[
    ["univ_of_bahrain","Dean of the College of Information Technology","executive","v"]]},
  {id:"hussain_mohsen_al", n:"Hussain Mohsen Al Arayedh", t:2, p:58, s:"education", roles:[
    ["univ_of_bahrain","Dean of the College of Applied Studies","executive","v"]]},
  {id:"abdulhakim_khalil_al", n:"Abdulhakim Khalil Al Mutawa", t:2, p:52, s:"industry", roles:[
    ["bahrain_airport_svcs","Director","board","v"]]},
  {id:"farooq_mahmood_al", n:"Farooq Mahmood Al Mahmood", t:2, p:52, s:"industry", roles:[
    ["bahrain_airport_svcs","Director","board","v"]]},
  {id:"ahmed_abdulla_nurudin", n:"Ahmed Abdulla Nurudin", t:2, p:52, s:"industry", roles:[
    ["bahrain_airport_svcs","Director","board","v"]]},
  {id:"eshaq_ebrahim_eshaq", n:"Eshaq Ebrahim Eshaq", t:2, p:52, s:"industry", roles:[
    ["bahrain_airport_svcs","Director","board","v"]]},
  {id:"ali_abdulaziz_abdulmalek", n:"Ali Abdulaziz Abdulmalek", t:2, p:52, s:"industry", roles:[
    ["bahrain_airport_svcs","Director","board","v"]]},
  {id:"mohamed_khalil", n:"Mohamed Khalil", t:2, p:60, s:"industry", roles:[
    ["bahrain_airport_svcs","Chief Executive Officer","executive","v"]]},
  {id:"tony_smith", n:"Tony Smith", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport_svcs","Chief Operations Officer","executive","v"]]},
  {id:"fahad_alqadhi", n:"Fahad AlQadhi", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport_svcs","Chief Central Support Officer","executive","v"]]},
  {id:"haneen_a_rahman", n:"Haneen A. Rahman", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport_svcs","Chief Financial Officer","executive","v"]]},
  {id:"zaeem_gama", n:"Zaeem Gama", t:2, p:58, s:"industry", roles:[
    ["kanoo_travel","Divisional Chief Executive Officer","executive","ns"],
    ["bahrain_airport_svcs","Chief Commercial Officer","executive","v"]]},
  {id:"abubakr_mohamed", n:"Abubakr Mohamed", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport_svcs","Chief Human Capital Officer","executive","v"]]},
  {id:"jamil_salman", n:"Jamil Salman", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport_svcs","General Counsel, Company Secretary & Corporate Governance Officer","executive","v"]]},
  {id:"mark_harrison", n:"Mark Harrison", t:2, p:58, s:"industry", roles:[
    ["bahrain_airport_svcs","Senior Vice President, Catering","executive","v"]]},
  {id:"moaeed_al_saloom", n:"Moaeed Al Saloom", t:2, p:62, s:"comm", roles:[
    ["stc_bahrain","Chairman","board","v"]]},
  {id:"abdullah_alabdulqader", n:"Abdullah Alabdulqader", t:2, p:52, s:"comm", roles:[
    ["stc_bahrain","Board Member","board","v"]]},
  {id:"abdulla_al_zamil", n:"Abdulla Al Zamil", t:2, p:52, s:"comm", roles:[
    ["stc_bahrain","Board Member","board","v"]]},
  {id:"bandar_allehyani", n:"Bandar Allehyani", t:2, p:52, s:"comm", roles:[
    ["stc_bahrain","Board Member","board","v"]]},
  {id:"hamoud_alrumayan", n:"Hamoud Alrumayan", t:2, p:52, s:"comm", roles:[
    ["stc_bahrain","Board Member","board","v"]]},
  {id:"mohammed_alkhushail", n:"Mohammed Alkhushail", t:2, p:52, s:"comm", roles:[
    ["stc_bahrain","Board Member","board","v"]]},
  {id:"saad_al_saif", n:"Saad Al Saif", t:2, p:52, s:"comm", roles:[
    ["stc_bahrain","Board Member","board","v"]]},
  {id:"khalid_al_osaimi", n:"Khalid Al Osaimi", t:2, p:60, s:"comm", roles:[
    ["stc_bahrain","Chief Executive Officer","executive","v"]]},
  {id:"karim_tabbouche", n:"Karim Tabbouche", t:2, p:58, s:"comm", roles:[
    ["stc_bahrain","Chief Consumer Officer","executive","v"]]},
  {id:"ahmed_aljawder", n:"Ahmed Aljawder", t:2, p:58, s:"comm", roles:[
    ["stc_bahrain","Chief Finance Officer","executive","v"]]},
  {id:"ahmed_alsharif", n:"Ahmed Alsharif", t:2, p:58, s:"comm", roles:[
    ["stc_bahrain","Chief Technology & Digital Officer","executive","v"]]},
  {id:"fahad_alowaini", n:"Fahad Alowaini", t:2, p:58, s:"comm", roles:[
    ["stc_bahrain","Chief Human Resources Officer","executive","v"]]},
  {id:"hesham_mustafa", n:"Hesham Mustafa", t:2, p:58, s:"comm", roles:[
    ["stc_bahrain","Chief Business Officer","executive","v"]]},
  {id:"sheikh_zeyad_al", n:"Sheikh Zeyad Al Khalifa", t:2, p:58, s:"comm", roles:[
    ["stc_bahrain","Chief Government Affairs Officer","executive","v"]]},
  {id:"hasan_al_qassimi", n:"Hasan Al Qassimi", t:2, p:58, s:"comm", roles:[
    ["stc_bahrain","Chief Internal Audit Officer","executive","v"]]},
  {id:"laura_viani", n:"Laura Viani", t:2, p:62, s:"education", roles:[
    ["rcsi_bahrain","Chair, Board of Governors (President, RCSI Dublin)","board","v"]]},
  {id:"may_bint_sulaiman", n:"May bint Sulaiman Al Otaibi", t:2, p:52, s:"education", roles:[
    ["rcsi_bahrain","Board of Governors Member","board","v"]]},
  {id:"fahad_khalifa_al", n:"Fahad Khalifa Al-Khalifa", t:2, p:52, s:"education", roles:[
    ["bdf_hospital","Commander of the Royal Medical Services","executive","ns"],
    ["rcsi_bahrain","Board of Governors Member","board","v"]]},
  {id:"sameer_otoom", n:"Sameer Otoom", t:2, p:58, s:"education", roles:[
    ["rcsi_bahrain","President, RCSI Medical University of Bahrain","executive","v"]]},
  {id:"alfred_nicholson", n:"Alfred Nicholson", t:2, p:58, s:"education", roles:[
    ["rcsi_bahrain","Vice President for Academic Affairs & Head of School of Medicine","executive","v"]]},
  {id:"stephen_atkin", n:"Stephen Atkin", t:2, p:46, s:"education", roles:[
    ["rcsi_bahrain","Head of School of Postgraduate Studies and Research","executive","v"]]},
  {id:"kathryn_strachan", n:"Kathryn Strachan", t:2, p:58, s:"education", roles:[
    ["rcsi_bahrain","Director of Quality and Academic Development","executive","v"]]},
  {id:"abdulla_khalil_buhejji", n:"Abdulla Khalil Buhejji", t:2, p:58, s:"comm", roles:[
    ["bahrain_news_agency","Director-General (appointed by Royal Decree, rank of Assistant Undersecretary)","executive","v"]]},
  {id:"abdulhakeem_yaqoob_alkhayyat", n:"Abdulhakeem Yaqoob Alkhayyat", t:2, p:60, s:"finance", roles:[
    ["diyar_al_muharraq","Chairman of the Board","board","v"],
    ["lst_kfh","Managing Director & Chief Executive Officer, KFH-Bahrain","executive","v"]]},
  {id:"hamad_abdulmohsen_almarzouq", n:"Hamad Abdulmohsen Almarzouq", t:2, p:62, s:"finance", roles:[
    ["kfh_bahrain","Chairman","board","v"],
    ["lst_kfh","Chairman","board","v"]]},
  {id:"adel_a_el", n:"Adel A. El-Labban", t:2, p:62, s:"finance", roles:[
    ["kfh_bahrain","Deputy Chairman","board","v"],
    ["lst_kfh","Deputy Chairman","board","v"]]},
  {id:"khalid_mohamed_najibi", n:"Khalid Mohamed Najibi", t:2, p:62, s:"finance", roles:[
    ["lst_kfh","Deputy Chairman","board","v"]]},
  {id:"khalid_salem_al", n:"Khalid Salem Al Nisf", t:2, p:52, s:"finance", roles:[
    ["lst_kfh","Director","board","v"]]},
  {id:"muad_saud_al", n:"Muad Saud Al Osaimi", t:2, p:52, s:"finance", roles:[
    ["lst_kfh","Director","board","v"]]},
  {id:"khaled_yousif_al", n:"Khaled Yousif Al-Shamlan", t:2, p:52, s:"finance", roles:[
    ["kfh_bahrain","Board Member","board","v"],
    ["lst_kfh","Director","board","v"]]},
  {id:"haitham_abdulaziz_al", n:"Haitham Abdulaziz Al-Terkait", t:2, p:52, s:"finance", roles:[
    ["lst_kfh","Executive Director","board","v"]]},
  {id:"rashed_abdulla_al", n:"Rashed Abdulla Al Suwaiket Al Hajri", t:2, p:62, s:"finance", roles:[
    ["lst_ugic","Chairman","board","v"]]},
  {id:"abdulla_fahad_al", n:"Abdulla Fahad Al-Subaie", t:2, p:62, s:"finance", roles:[
    ["lst_ugic","Vice Chairman","board","v"]]},
  {id:"qusay_al_khalili", n:"Qusay Al-Khalili", t:2, p:60, s:"finance", roles:[
    ["lst_ugic","Director","board","v"],
    ["lst_ugic","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_mubarak_al", n:"Abdullah Mubarak Al-Suwiket", t:2, p:52, s:"finance", roles:[
    ["lst_ugic","Director","board","v"]]},
  {id:"waleed_fahad_al", n:"Waleed Fahad Al Tharman", t:2, p:52, s:"finance", roles:[
    ["lst_ugic","Director","board","v"]]},
  {id:"nawal_ibrahim_al", n:"Nawal Ibrahim Al Khater", t:2, p:58, s:"education", roles:[
    ["sio_bahrain","Board Member - Government Employers' Representative","board","ns"],
    ["bahrain_moe","Undersecretary of the Ministry of Education","executive","v"]]},
  {id:"kefaya_habib_al", n:"Kefaya Habib Al Anzoor", t:2, p:58, s:"education", roles:[
    ["bahrain_moe","Assistant Undersecretary for Educational Services","executive","v"]]},
  {id:"samah_mohamed_al", n:"Samah Mohamed Al Ajjawi", t:2, p:58, s:"education", roles:[
    ["bahrain_moe","Assistant Undersecretary for Education and Learning Policies Development","executive","v"]]},
  {id:"sanaa_saeed_alhaddad", n:"Sanaa Saeed Alhaddad", t:2, p:58, s:"education", roles:[
    ["bahrain_moe","Assistant Undersecretary for Planning and Educational Licensing","executive","v"]]},
  {id:"bader_al_buqaishi", n:"Bader Al Buqaishi", t:2, p:60, s:"energy", roles:[
    ["bahrain_lng","Interim Chief Executive Officer","executive","v"]]},
  {id:"owais_ahmad", n:"Owais Ahmad", t:2, p:58, s:"energy", roles:[
    ["bahrain_lng","Chief Financial Officer","executive","v"]]},
  {id:"abdulla_sultan", n:"Abdulla Sultan", t:2, p:52, s:"education", roles:[
    ["takaful_intl","Director","board","v"],
    ["bibf","Board Member","board","v"]]},
  {id:"michel_sawaya", n:"Michel Sawaya", t:2, p:52, s:"education", roles:[
    ["bibf","Board Member","board","v"]]},
  {id:"maryam_janahi", n:"Maryam Janahi", t:2, p:52, s:"education", roles:[
    ["bibf","Board Member","board","v"]]},
  {id:"andreas_buelow", n:"Andreas Buelow", t:2, p:52, s:"education", roles:[
    ["bibf","Board Member","board","v"]]},
  {id:"ahmed_abdul_hameed", n:"Ahmed Abdul Hameed AlShaikh", t:2, p:58, s:"education", roles:[
    ["bibf","Director","executive","v"]]},
  {id:"jassim_mohammed_seyadi", n:"Jassim Mohammed Seyadi", t:2, p:62, s:"materials", roles:[
    ["balexco","Chairman","board","v"]]},
  {id:"fouad_a_al", n:"Fouad A. Al-Jishi", t:2, p:58, s:"health", roles:[
    ["al_jishi","General Manager/Director","executive","v"]]},
  {id:"mahmood_al_kooheji", n:"Mahmood Al Kooheji", t:2, p:62, s:"conglomerate", roles:[
    ["ajm_kooheji","Chairman","board","v"]]},
  {id:"saleem_al_kooheji", n:"Saleem Al Kooheji", t:2, p:52, s:"conglomerate", roles:[
    ["ajm_kooheji","Board Member","board","v"]]},
  {id:"isa_al_kooheji", n:"Isa Al Kooheji", t:2, p:60, s:"conglomerate", roles:[
    ["ajm_kooheji","Chief Executive Officer","executive","v"]]},
  {id:"hamad_al_kooheji", n:"Hamad Al Kooheji", t:2, p:58, s:"conglomerate", roles:[
    ["ajm_kooheji","Executive","executive","v"]]},
  {id:"matthew_deakin", n:"Matthew Deakin", t:2, p:52, s:"conglomerate", roles:[
    ["ajm_kooheji","Independent Board Member","board","v"]]},
  {id:"abdullah_khalil_mohammed", n:"Abdullah Khalil Mohammed Buhaji", t:2, p:58, s:"comm", roles:[
    ["bahrain_news_agency","Director-General","executive","ns"]]},
  {id:"riyad_y_hamzah", n:"Riyad Y. Hamzah", t:2, p:58, s:"education", roles:[
    ["royal_univ_women","President","executive","v"]]},
  {id:"fahad_abdulla_al", n:"Fahad Abdulla Al-Zamil", t:2, p:62, s:"education", roles:[
    ["royal_univ_women","Chairman of the Board of Trustees","board","v"]]},
  {id:"mariam_al_shaikh", n:"Mariam Al Shaikh", t:2, p:52, s:"education", roles:[
    ["royal_univ_women","Board Member (Osool representative)","board","v"]]},
  {id:"hassan_rafdan_alhajhoj", n:"Hassan Rafdan AlHajhoj", t:2, p:58, s:"education", roles:[
    ["kingdom_university","President","executive","v"]]},
  {id:"mohammed_rashid_al", n:"Mohammed Rashid Al-Faqih", t:2, p:62, s:"education", roles:[
    ["kingdom_university","Chairman of the Board of Trustees","board","v"]]},
  {id:"nader_mohamed_saleh", n:"Nader Mohamed Saleh AlBastaki", t:2, p:58, s:"education", roles:[
    ["kingdom_university","Vice President for Academic Affairs and Scientific Research","executive","v"]]},
  {id:"ciaran_o_cathain", n:"Ciaran O Cathain", t:2, p:60, s:"education", roles:[
    ["bahrain_polytechnic","Chief Executive Officer","executive","v"]]},
  {id:"louise_o_nolan", n:"Louise O'Nolan", t:2, p:60, s:"education", roles:[
    ["bahrain_polytechnic","Deputy CEO Academic Affairs and Registrar","executive","v"]]},
  {id:"rawya_al_mannaei", n:"Rawya Al-Mannaei", t:2, p:60, s:"education", roles:[
    ["bahrain_polytechnic","Deputy CEO Corporate Affairs","executive","v"]]},
  {id:"ali_hassan_al", n:"Ali Hassan Al-Baqali", t:2, p:62, s:"education", roles:[
    ["bahrain_polytechnic","Deputy Chairman of the Board of Trustees","board","v"]]},
  {id:"yousuf_farouq_al", n:"Yousuf Farouq Al Moayyed", t:2, p:52, s:"education", roles:[
    ["bahrain_polytechnic","Board Member","board","v"]]},
  {id:"ahmed_sami_al", n:"Ahmed Sami Al-Tajer", t:2, p:52, s:"education", roles:[
    ["bahrain_polytechnic","Board Member","board","v"]]},
  {id:"dalal_ahmed_abdulla", n:"Dalal Ahmed Abdulla Al Ghais", t:2, p:52, s:"education", roles:[
    ["bahrain_polytechnic","Board Member","board","v"]]},
  {id:"khaled_bin_mohammed", n:"Khaled bin Mohammed Al Khalifa", t:2, p:62, s:"education", roles:[
    ["ucb_bahrain","Founder and Chairman of the Board of Trustees","board","v"]]},
  {id:"sh_ebrahim_bin", n:"Sh. Ebrahim bin Khaled Al Khalifa", t:2, p:62, s:"education", roles:[
    ["ucb_bahrain","Vice-Chairman of the Board of Trustees","board","v"]]},
  {id:"rana_sawaya", n:"Rana Sawaya", t:2, p:58, s:"education", roles:[
    ["ucb_bahrain","President","executive","v"]]},
  {id:"fareed_bader", n:"Fareed Bader", t:2, p:52, s:"education", roles:[
    ["ucb_bahrain","Board Member","board","v"]]},
  {id:"fared_ahmed_al", n:"Fared Ahmed Al Mulla", t:2, p:52, s:"education", roles:[
    ["ucb_bahrain","Board Member","board","v"]]},
  {id:"fahad_altattan", n:"Fahad Altattan", t:2, p:52, s:"education", roles:[
    ["ucb_bahrain","Board Member","board","v"]]},
  {id:"amina_buallay", n:"Amina Buallay", t:2, p:62, s:"education", roles:[
    ["ucb_bahrain","Chairman's Advisor","executive","v"]]},
  {id:"mohamed_alsaati", n:"Mohamed AlSaati", t:2, p:60, s:"health", roles:[
    ["amana_healthcare","Acting CEO of M42 Bahrain and CEO of Amana Healthcare Bahrain","executive","ns"]]},
  {id:"ala_ghawas", n:"Ala Ghawas", t:2, p:60, s:"comm", roles:[
    ["radio_bahrain","Chief Executive Officer","executive","ns"]]},
  {id:"abdulla_al_hawaj", n:"Abdulla Al-Hawaj", t:2, p:62, s:"education", roles:[
    ["ahlia_university","Founding President and Chairman of the Board of Trustees","board","ns"]]},
  {id:"mansoor_alaali", n:"Mansoor Alaali", t:2, p:58, s:"education", roles:[
    ["ahlia_university","President","executive","ns"]]},
  {id:"esra_saleh_al", n:"Esra Saleh Al-Dhaen", t:2, p:58, s:"education", roles:[
    ["ahlia_university","Vice-President for Administrative and Financial Affairs","executive","ns"]]},
  {id:"ammar_al_hawaj", n:"Ammar Al-Hawaj", t:2, p:58, s:"education", roles:[
    ["ahlia_university","Assistant President for Communications and International Relations","executive","ns"]]},
  {id:"mukhtar_alhashimi", n:"Mukhtar Alhashimi", t:2, p:58, s:"education", roles:[
    ["ahlia_university","Vice President for Academic Affairs","executive","ns"]]},
  {id:"anwar_abdulrahman", n:"Anwar Abdulrahman", t:2, p:58, s:"comm", roles:[
    ["akhbar_al_khaleej","Chairman of the Board and Editor-in-Chief","board","v"],
    ["gulf_daily_news","Editor-in-Chief","executive","ns"]]},
  {id:"andrews_victor", n:"Andrews Victor", t:2, p:58, s:"comm", roles:[
    ["gulf_daily_news","Associate Editor","executive","ns"]]},
  {id:"stanley_szecowka", n:"Stanley Szecowka", t:2, p:58, s:"comm", roles:[
    ["gulf_daily_news","Associate Editor","executive","ns"]]},
  {id:"najah_al_zayani", n:"Najah Al Zayani", t:2, p:62, s:"health", roles:[
    ["bahrain_spec_hosp","Founder and Vice Chairman","board","ns"]]},
  {id:"kasim_ardati", n:"Kasim Ardati", t:2, p:60, s:"health", roles:[
    ["bahrain_spec_hosp","Managing Director","executive","ns"]]},
  {id:"maryam_mansour_kazerooni", n:"Maryam Mansour Kazerooni", t:2, p:52, s:"consumer_disc", roles:[
    ["danat","Board Member","board","ns"]]},
  {id:"noof_ramzi_alkhawaja", n:"Noof Ramzi Alkhawaja", t:2, p:52, s:"consumer_disc", roles:[
    ["danat","Board Member","board","ns"]]},
  {id:"amal_ishaq_alkooheji", n:"Amal Ishaq Alkooheji", t:2, p:52, s:"consumer_disc", roles:[
    ["danat","Board Member","board","ns"]]},
  {id:"mohammed_abdulrazaq_shirazi", n:"Mohammed Abdulrazaq Shirazi", t:2, p:52, s:"consumer_disc", roles:[
    ["danat","Board Member","board","ns"]]},
  {id:"danielle_pasquarelli_algosai", n:"Danielle Pasquarelli Algosaibi", t:2, p:52, s:"consumer_disc", roles:[
    ["danat","Board Member","board","ns"]]},
  {id:"safa_abdul_khaliq", n:"Safa Abdul Khaliq", t:2, p:60, s:"consumer_disc", roles:[
    ["danat","Chief Executive Officer","executive","ns"]]},
  {id:"andres_garcia", n:"Andres Garcia", t:2, p:60, s:"industry", roles:[
    ["premo","Chief Executive Officer","executive","v"]]},
  {id:"ali_bin_saleh", n:"Ali bin Saleh Al Saleh", t:2, p:62, s:"gov", roles:[
    ["shura_council","Chairman","board","v"]]},
  {id:"jamal_mohammed_fakhro", n:"Jamal Mohammed Fakhro", t:2, p:62, s:"gov", roles:[
    ["shura_council","First Deputy Chairman (21st consecutive term","board","ns"]]},
  {id:"jehad_abdulla_alfadhel", n:"Jehad Abdulla Alfadhel", t:2, p:62, s:"gov", roles:[
    ["shura_council","Second Deputy Chairman","board","v"]]},
  {id:"kareema_mohammed_al", n:"Kareema Mohammed Al-Abbasi", t:2, p:52, s:"gov", roles:[
    ["shura_council","Secretary-General","board","v"]]},
  {id:"ahmed_bin_salman", n:"Ahmed bin Salman Al-Musallam", t:2, p:52, s:"gov", roles:[
    ["council_of_reps","Speaker","board","v"]]},
  {id:"jalila_al_sayed", n:"Jalila Al Sayed", t:2, p:52, s:"gov", roles:[
    ["council_of_reps","First Deputy Speaker (elected 11 Oct 2026; Bahrain's first woman in this post; seat vacant since May 2026 after predecessor Abdulnabi Salman was stripped of membership)","board","v"]]},
  {id:"ahmed_abdulwahid_qarata", n:"Ahmed Abdulwahid Qarata", t:2, p:52, s:"gov", roles:[
    ["council_of_reps","Second Deputy Speaker","board","v"]]},
  {id:"mohammed_ibrahim_al_b", n:"Mohammed Ibrahim Al Sisi Al Buainain", t:2, p:52, s:"gov", roles:[
    ["council_of_reps","Secretary-General (appointed by Royal Decree No. 83 of 2024)","board","v"]]},
  {id:"yusuf_al_fadhel", n:"Yusuf Al Fadhel", t:2, p:52, s:"finance", roles:[
    ["benefit","Board Member","board","v"]]},
  {id:"alaa_bushehri", n:"Alaa Bushehri", t:2, p:52, s:"finance", roles:[
    ["benefit","Board Member","board","v"]]},
  {id:"samih_abutaleb", n:"Samih Abutaleb", t:2, p:52, s:"finance", roles:[
    ["benefit","Board Member","board","v"]]},
  {id:"khaled_abi_khalil", n:"Khaled Abi Khalil", t:2, p:52, s:"finance", roles:[
    ["benefit","Board Member","board","v"]]},
  {id:"mohamed_buhejji", n:"Mohamed Buhejji", t:2, p:52, s:"finance", roles:[
    ["benefit","Board Member","board","v"]]},
  {id:"samir_rabadi", n:"Samir Rabadi", t:2, p:52, s:"finance", roles:[
    ["benefit","Board Member","board","v"]]},
  {id:"jawad_zabar", n:"Jawad Zabar", t:2, p:58, s:"finance", roles:[
    ["bfc","Group General Counsel & Board Secretary","executive","ns"]]},
  {id:"kerry_rutherford", n:"Kerry Rutherford", t:2, p:46, s:"energy", roles:[
    ["bapco_air_fueling","General Manager","executive","v"]]},
  {id:"ahmed_abdulla_khamis", n:"Ahmed Abdulla Khamis", t:2, p:58, s:"energy", roles:[
    ["bapco_air_fueling","Operations Manager","executive","v"]]},
  {id:"amin_ali_amini", n:"Amin Ali Amini", t:2, p:58, s:"energy", roles:[
    ["bapco_air_fueling","Finance & Administration Manager","executive","v"]]},
  {id:"ibrahim_bin_khalid", n:"Ibrahim bin Khalid Al Khalifa", t:2, p:60, s:"energy", roles:[
    ["bapco_air_fueling","Chief Executive","executive","ns"]]},
  {id:"roberto_mancone", n:"Roberto Mancone", t:2, p:60, s:"finance", roles:[
    ["beyon_money","CEO Beyon Money","executive","v"]]},
  {id:"dhafer_al_abbasi", n:"Dhafer Al Abbasi", t:2, p:60, s:"education", roles:[
    ["gulf_aviation_acad","Chief Executive","executive","ns"]]},
  {id:"mahmood_al_balooshi", n:"Mahmood Al-Balooshi", t:2, p:58, s:"education", roles:[
    ["gulf_aviation_acad","Chief Operations Officer","executive","ns"]]},
  {id:"mohamed_yousif_al", n:"Mohamed Yousif Al Binfalah", t:2, p:62, s:"energy", roles:[
    ["bac_jet_fuel","Chairman","board","ns"]]},
  {id:"mohamed_bin_rashed", n:"Mohamed bin Rashed bin Abdulrahman AlKhalifa", t:2, p:60, s:"industry", roles:[
    ["asry","Deputy CEO","executive","ns"]]},
  {id:"yousif_al_nefaie", n:"Yousif Al Nefaie", t:2, p:62, s:"tech", roles:[
    ["bfb","Vice Chairman (Deputy CEO, BENEFIT)","board","v"]]},
  {id:"hessa_husain", n:"Hessa Husain", t:2, p:52, s:"tech", roles:[
    ["bfb","Board Member","board","v"]]},
  {id:"rashad_faraj", n:"Rashad Faraj", t:2, p:52, s:"tech", roles:[
    ["arc_wh","Director","executive","v"],
    ["bfb","Board Member","board","v"]]},
  {id:"areije_al_shakar", n:"Areije Al Shakar", t:2, p:60, s:"tech", roles:[
    ["beventures","Chief Executive Officer","executive","v"]]},
  {id:"khalid_al_jassim", n:"Khalid Al-Jassim", t:2, p:52, s:"finance", roles:[
    ["sico_bank","Board Member (Independent Director)","board","v"],
    ["lst_bisb","Board Member","board","v"]]},
  {id:"sh_fahad_al", n:"Sh. Fahad Al Khalifa", t:2, p:52, s:"finance", roles:[
    ["sico_bank","Board Member (Independent Director)","board","v"]]},
  {id:"sh_waleed_al", n:"Sh. Waleed Al Hashar", t:2, p:52, s:"finance", roles:[
    ["sico_bank","Board Member (Executive Director)","board","v"]]},
  {id:"ali_marshad", n:"Ali Marshad", t:2, p:60, s:"finance", roles:[
    ["sico_bank","Group Deputy Chief Executive Officer (Buyside Business)","executive","v"]]},
  {id:"maryam_almohri", n:"Maryam AlMohri", t:2, p:58, s:"finance", roles:[
    ["sico_bank","Acting Chief Risk Officer","executive","v"]]},
  {id:"fatima_mohamed_yousif", n:"Fatima Mohamed Yousif Al-Balooshi", t:2, p:62, s:"education", roles:[
    ["asu_bahrain","Vice Chairman, Board of Trustees","board","v"]]},
  {id:"fayez_hashim_al", n:"Fayez Hashim Al-Sadah", t:2, p:52, s:"education", roles:[
    ["asu_bahrain","Board of Trustees Member","board","v"]]},
  {id:"hatem_masri", n:"Hatem Masri", t:2, p:58, s:"education", roles:[
    ["asu_bahrain","President","executive","v"]]},
  {id:"bruce_rayner", n:"Bruce Rayner", t:2, p:60, s:"finance", roles:[
    ["beyon_money","Chief Executive Officer, Beyon Money","executive","v"]]},
  {id:"loay_sperinck", n:"Loay Sperinck", t:2, p:58, s:"tech", roles:[
    ["beventures","Investment Manager, BeVentures","executive","v"]]},
  {id:"sara_alsharif", n:"Sara Alsharif", t:2, p:58, s:"tech", roles:[
    ["beventures","Investment Manager, BeVentures","executive","v"]]},
  {id:"ronnie_middleton", n:"Ronnie Middleton", t:2, p:60, s:"comm", roles:[
    ["al_hilal","Managing Director, Al Hilal Publishing & Marketing Group","executive","v"]]},
  {id:"jubran_abdulrahman", n:"Jubran Abdulrahman", t:2, p:58, s:"comm", roles:[
    ["al_hilal","Executive Director, Al Hilal Group","executive","v"]]},
  {id:"ian_dench", n:"Ian Dench", t:2, p:58, s:"comm", roles:[
    ["al_hilal","Executive Director, Al Hilal Group","executive","v"]]},
  {id:"christopher_core", n:"Christopher Core", t:2, p:58, s:"comm", roles:[
    ["al_hilal","Group Business Development Executive, Al Hilal Stonework","executive","v"]]},
  {id:"abdulhussain_khalil_dewani", n:"Abdulhussain Khalil Dewani", t:2, p:62, s:"finance", roles:[
    ["lst_bnh","Chairman (prior to March 2026 election)","board","v"]]},
  {id:"abdulrahman_mohamed_juma", n:"Abdulrahman Mohamed Juma", t:2, p:52, s:"finance", roles:[
    ["lst_bnh","Director","board","v"]]},
  {id:"ali_hasan_mahmood", n:"Ali Hasan Mahmood", t:2, p:52, s:"finance", roles:[
    ["lst_bnh","Director","board","v"]]},
  {id:"maj_gen_dr", n:"Maj. Gen. Dr. Shaikh Fahad bin Khalifa Al Khalifa", t:2, p:58, s:"health", roles:[
    ["bdf_hospital","Commander of the Royal Medical Services","executive","ns"]]},
  {id:"basim_bin_yacob", n:"Basim bin Yacob Al Hamer", t:2, p:58, s:"gov", roles:[
    ["slrb","President","executive","v"]]},
  {id:"rasheed_mohamed_al", n:"Rasheed Mohamed Al Maraj", t:2, p:62, s:"finance", roles:[
    ["sio_bahrain","Chairman","board","v"]]},
  {id:"duaij_bin_salman", n:"Duaij bin Salman bin Duaij Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","President","executive","ns"]]},
  {id:"ebrahim_nonoo", n:"Ebrahim Nonoo", t:2, p:60, s:"finance", roles:[
    ["bfc","Managing Director and Chief Executive Officer","executive","v"]]},
  {id:"abdulla_almoayed", n:"Abdulla Almoayed", t:2, p:60, s:"tech", roles:[
    ["tarabut_gateway","Founder and Chief Executive Officer","executive","v"]]},
  {id:"tariq_sanad", n:"Tariq Sanad", t:2, p:58, s:"tech", roles:[
    ["tarabut_gateway","Chief Financial Officer","executive","v"]]},
  {id:"chun_ong", n:"Chun Ong", t:2, p:58, s:"tech", roles:[
    ["tarabut_gateway","Chief Operating Officer","executive","v"]]},
  {id:"nino_ocampo", n:"Nino Ocampo", t:2, p:58, s:"tech", roles:[
    ["tarabut_gateway","Chief Product Officer","executive","ns"]]},
  {id:"adnan_erriade", n:"Adnan Erriade", t:2, p:58, s:"tech", roles:[
    ["tarabut_gateway","Chief Commercial Officer","executive","ns"]]},
  {id:"talal_tabbaa", n:"Talal Tabbaa", t:2, p:58, s:"tech", roles:[
    ["coinmena","Co-Founder","executive","v"]]},
  {id:"dina_sam_an", n:"Dina Sam'an", t:2, p:58, s:"tech", roles:[
    ["coinmena","Co-Founder","executive","v"]]},
  {id:"yazan_barghuthi", n:"Yazan Barghuthi", t:2, p:58, s:"tech", roles:[
    ["coinmena","Co-Founder","executive","v"]]},
  {id:"faizan_jawed", n:"Faizan Jawed", t:2, p:58, s:"tech", roles:[
    ["coinmena","Responsible Individual (Senior Management)","executive","v"]]},
  {id:"daij_bin_salman", n:"Daij bin Salman bin Daij Al Khalifa", t:2, p:52, s:"finance", roles:[
    ["sio_bahrain","Board Member - Government Employers' Representative","board","ns"]]},
  {id:"osama_saleh_al", n:"Osama Saleh Al Alawi", t:2, p:52, s:"finance", roles:[
    ["min_social_dev","Minister of Social Development","board","v"],
    ["sio_bahrain","Board Member - Government Employers' Representative","board","ns"]]},
  {id:"hesham_yousef_ali", n:"Hesham Yousef Ali Al Rayes", t:2, p:60, s:"health", roles:[
    ["bdf_hospital","Deputy Chief Executive Officer and Director General of Medical Affairs","executive","ns"]]},
  {id:"noora_majid_alghatam", n:"Noora Majid Alghatam", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","Director of the Wages and Benefits Directorate","executive","v"]]},
  {id:"sabeeka_rashid_abdulrahman", n:"Sabeeka Rashid Abdulrahman Al-Mannai", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","Director of the Promotions Directorate","executive","v"]]},
  {id:"amal_isa_abdullah", n:"Amal Isa Abdullah Ateeq", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","Director of the Organizational Performance Directorate","executive","v"]]},
  {id:"rihab_ibrahim_ahmed", n:"Rihab Ibrahim Ahmed Al Fadhel", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","Director of the Human Resources Operations Directorate","executive","v"]]},
  {id:"muath_bin_duaij", n:"Muath bin Duaij Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","General Director of Organisation and Workforce Planning","executive","ns"]]},
  {id:"rana_bint_abdulrahman", n:"Rana bint Abdulrahman Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","General Director of Institutional Efficiency","executive","ns"]]},
  {id:"ali_yousif_ali", n:"Ali Yousif Ali Al Hammadi", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","General Director of Human Resources Affairs","executive","ns"]]},
  {id:"mohammed_salman_mohsen", n:"Mohammed Salman Mohsen Al Aradi", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","General Director of Institutional Services","executive","ns"]]},
  {id:"reem_hassan_hameed", n:"Reem Hassan Hameed Marhoon", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","General Director of Strategies and Policies","executive","ns"]]},
  {id:"abdulrahman_abdulla_abdulazi", n:"Abdulrahman Abdulla Abdulaziz Al Shomali", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","General Director of Shared Human Resources Services","executive","ns"]]},
  {id:"haitham_ali_khalil", n:"Haitham Ali Khalil Nass", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","Director of the Policies and Regulations Affairs Directorate","executive","ns"]]},
  {id:"hamad_mohammed_abdulrahman", n:"Hamad Mohammed Abdulrahman Al Mulla", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","Director of the Shared Human Resources Services Control Directorate","executive","ns"]]},
  {id:"rehab_ebrahim_ahmed", n:"Rehab Ebrahim Ahmed Al Fadhel", t:2, p:58, s:"gov", roles:[
    ["csb_bahrain","Director of the Shared Human Resources Services Operations Directorate","executive","ns"]]},
  {id:"dana_osama_yousif", n:"Dana Osama Yousif Al Saad", t:2, p:60, s:"consumer_disc", roles:[
    ["btea","Deputy Chief Executive Officer for Resources and Projects","executive","ns"]]},
  {id:"fatima_bint_jaafar", n:"Fatima bint Jaafar Al Sairafi", t:2, p:62, s:"consumer_disc", roles:[
    ["btea","Minister of Tourism and Chairwoman of the BTEA Board of Directors","board","ns"]]},
  {id:"noura_khamis_khalifa", n:"Noura Khamis Khalifa Al Saadoun", t:2, p:58, s:"consumer_disc", roles:[
    ["btea","Director of the Policy and Planning Department","executive","v"]]},
  {id:"majeed_mohammed_majeed", n:"Majeed Mohammed Majeed Al Majid", t:2, p:58, s:"consumer_disc", roles:[
    ["btea","Director of Business Development and Licensing","executive","v"]]},
  {id:"mohamed_ahmed_sanad", n:"Mohamed Ahmed Sanad", t:2, p:58, s:"consumer_disc", roles:[
    ["btea","Director of Tourism Control","executive","v"]]},
  {id:"ahmed_yousef_taqi", n:"Ahmed Yousef Taqi", t:2, p:58, s:"consumer_disc", roles:[
    ["btea","Director of Projects and Facilities Management","executive","v"]]},
  {id:"maryam_ahmed_maseeh", n:"Maryam Ahmed Maseeh Toorani", t:2, p:58, s:"consumer_disc", roles:[
    ["btea","Director of Marketing and Promotion","executive","v"]]},
  {id:"ali_ahmed_abdullah", n:"Ali Ahmed Abdullah Dhaif", t:2, p:58, s:"consumer_disc", roles:[
    ["btea","Director of Resources and Information","executive","v"]]},
  {id:"ahmed_m_jalal", n:"Ahmed M. Jalal", t:2, p:60, s:"conglomerate", roles:[
    ["jalal_sons","Managing Director","executive","v"]]},
  {id:"fuad_m_jalal", n:"Fuad M. Jalal", t:2, p:52, s:"conglomerate", roles:[
    ["jalal_sons","Director","board","v"]]},
  {id:"zak_brown", n:"Zak Brown", t:2, p:60, s:"consumer_disc", roles:[
    ["mclaren_racing","Chief Executive Officer","executive","v"]]},
  {id:"andrea_stella", n:"Andrea Stella", t:2, p:58, s:"consumer_disc", roles:[
    ["mclaren_racing","Team Principal","executive","v"]]},
  {id:"paul_walsh", n:"Paul Walsh", t:2, p:62, s:"consumer_disc", roles:[
    ["mclaren_racing","Executive Chairman","board","v"]]},
  {id:"laura_bowden", n:"Laura Bowden", t:2, p:58, s:"consumer_disc", roles:[
    ["mclaren_racing","Chief Financial Officer","executive","v"]]},
  {id:"louise_mcewen", n:"Louise McEwen", t:2, p:58, s:"consumer_disc", roles:[
    ["mclaren_racing","Chief Marketing Officer","executive","v"]]},
  {id:"gianpiero_lambiase", n:"GianPiero Lambiase", t:2, p:58, s:"consumer_disc", roles:[
    ["mclaren_racing","Chief Racing Officer","executive","v"]]},
  {id:"james_barclay", n:"James Barclay", t:2, p:58, s:"consumer_disc", roles:[
    ["mclaren_racing","Executive Director, McLaren Endurance Racing / Team Principal, McLaren Hypercar Team","executive","v"]]},
  {id:"nada_kazerooni", n:"Nada Kazerooni", t:2, p:46, s:"finance", roles:[
    ["lst_ithmr","Head of Financial Institutions & Treasury (Ithmaar Bank)","executive","v"]]},
  {id:"yousif_bin_abdulhussain", n:"Yousif bin Abdulhussain Khalaf", t:2, p:52, s:"gov", roles:[
    ["mol_bahrain","Minister of Labour","board","v"]]},
  {id:"rawan_bint_najeeb", n:"Rawan bint Najeeb Tawfiqi", t:2, p:52, s:"gov", roles:[
    ["moya_bahrain","Minister of Youth Affairs","board","ns"]]},
  {id:"ramzan_bin_abdulla", n:"Ramzan bin Abdulla Al Nuaimi", t:2, p:52, s:"gov", roles:[
    ["iaa","Minister of Information Affairs","board","v"]]},
  {id:"khalifa_bin_ahmed", n:"Khalifa bin Ahmed bin Abdulla Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["arc_wh","Chairman of the Governing Board","board","v"],
    ["baca","President of the Bahrain Authority for Culture and Antiquities","board","v"]]},
  {id:"ahmed_bin_mohammed", n:"Ahmed bin Mohammed Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["nao_bahrain","Auditor-General / President of the National Audit Office","board","v"]]},
  {id:"yousef_abdullah_hamood", n:"Yousef Abdullah Hamood", t:2, p:58, s:"gov", roles:[
    ["mofin_bh","Undersecretary for Financial Affairs","executive","v"]]},
  {id:"lulwa_rashid_shuwaiter", n:"Lulwa Rashid Shuwaiter", t:2, p:58, s:"health", roles:[
    ["bahrain_moh","Undersecretary of the Ministry of Health","executive","v"]]},
  {id:"isa_abdulla_zainal", n:"Isa Abdulla Zainal", t:2, p:52, s:"finance", roles:[
    ["eskan_bank","Board Member","board","v"]]},
  {id:"reem_abdulghaffar_al", n:"Reem Abdulghaffar Al Alawi", t:2, p:52, s:"finance", roles:[
    ["eskan_bank","Board Member","board","v"]]},
  {id:"abdullatif_khalid_abdullatif", n:"Abdullatif Khalid Abdullatif", t:2, p:52, s:"finance", roles:[
    ["eskan_bank","Board Member","board","v"]]},
  {id:"mubarak_nabeel_mattar", n:"Mubarak Nabeel Mattar", t:2, p:52, s:"finance", roles:[
    ["eskan_bank","Board Member","board","v"]]},
  {id:"balsam_ali_alsalman", n:"Balsam Ali Alsalman", t:2, p:52, s:"finance", roles:[
    ["eskan_bank","Board Member","board","v"]]},
  {id:"abdulla_talib", n:"Abdulla Talib", t:2, p:46, s:"finance", roles:[
    ["eskan_bank","General Manager","executive","v"]]},
  {id:"parween_ali", n:"Parween Ali", t:2, p:46, s:"finance", roles:[
    ["eskan_bank","Assistant General Manager Retail Banking","executive","v"]]},
  {id:"sarah_qasim", n:"Sarah Qasim", t:2, p:46, s:"finance", roles:[
    ["eskan_bank","Assistant General Manager Risk Management and Remedial Solutions","executive","v"]]},
  {id:"khalifa_bin_salman", n:"Khalifa bin Salman bin Mohammed Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["mol_bahrain","Undersecretary","executive","v"]]},
  {id:"aqeel_abd_ali", n:"Aqeel Abd Ali Buhussein", t:2, p:58, s:"gov", roles:[
    ["mol_bahrain","Assistant Undersecretary for Labour Relations","executive","v"]]},
  {id:"sheikh_mohammed_bin_b", n:"Sheikh Mohammed bin Ahmed Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["mmaa","Undersecretary for Municipalities Affairs","executive","v"]]},
  {id:"asim_abdul_latif", n:"Asim Abdul Latif Abdullah", t:2, p:58, s:"gov", roles:[
    ["mmaa","Undersecretary for Agriculture and Animal Wealth Affairs","executive","v"]]},
  {id:"faeq_ali_dhaif", n:"Faeq Ali Dhaif", t:2, p:58, s:"gov", roles:[
    ["nao_bahrain","Deputy Auditor-General Financial and Performance Audit","executive","v"]]},
  {id:"abdulla_bin_khalid", n:"Abdulla bin Khalid Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["nao_bahrain","Deputy Auditor-General Administrative Audit","executive","v"]]},
  {id:"qassim_ahmed_almadhoob", n:"Qassim Ahmed Almadhoob", t:2, p:58, s:"gov", roles:[
    ["nao_bahrain","Assistant Auditor-General Performance Audit","executive","v"]]},
  {id:"basma_abdulrahman_alahmed", n:"Basma Abdulrahman Alahmed", t:2, p:58, s:"gov", roles:[
    ["nao_bahrain","Assistant Auditor-General Regularity Audit","executive","v"]]},
  {id:"isa_nasser_alnoaimi", n:"Isa Nasser Alnoaimi", t:2, p:58, s:"gov", roles:[
    ["nao_bahrain","Assistant Auditor-General Administrative Audit","executive","v"]]},
  {id:"nawaf_bin_mohammed_b", n:"Nawaf bin Mohammed Al-Mawada", t:2, p:52, s:"gov", roles:[
    ["moj","Minister of Justice, Islamic Affairs and Endowments","board","ns"]]},
  {id:"yousef_mohammed_albinkhalil", n:"Yousef Mohammed AlBinkhalil", t:2, p:58, s:"gov", roles:[
    ["iaa","Undersecretary of the Ministry of Information","executive","v"]]},
  {id:"khalid_bin_ali", n:"Khalid bin Ali bin Jaber Al Khalifa", t:2, p:62, s:"tech", roles:[
    ["nssa","Chairman","board","v"]]},
  {id:"hamad_bin_mohammed", n:"Hamad bin Mohammed bin Hamad Al Khalifa", t:2, p:52, s:"tech", roles:[
    ["nssa","Board Member","board","v"]]},
  {id:"ali_abdulaziz_janahi", n:"Ali Abdulaziz Janahi", t:2, p:52, s:"tech", roles:[
    ["nssa","Board Member","board","v"]]},
  {id:"amal_ahmed_al", n:"Amal Ahmed Al Abbasi", t:2, p:52, s:"tech", roles:[
    ["nssa","Board Member","board","v"]]},
  {id:"khalid_saleh_asheer", n:"Khalid Saleh Asheer", t:2, p:52, s:"tech", roles:[
    ["nssa","Board Member","board","v"]]},
  {id:"mohamed_ebrahim_al_b", n:"Mohamed Ebrahim Al-Aseeri", t:2, p:60, s:"tech", roles:[
    ["nssa","Chief Executive","executive","v"]]},
  {id:"abdullah_bin_hamad", n:"Abdullah bin Hamad Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["sce","President","board","ns"]]},
  {id:"faisal_bin_rashid", n:"Faisal bin Rashid bin Isa Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["sce","Vice President","board","ns"]]},
  {id:"isa_al_shaiji", n:"Isa Al Shaiji", t:2, p:62, s:"comm", roles:[
    ["al_ayam_publishing","Chairman of the Editorial Board","executive","ns"]]},
  {id:"afnan_rashid_al", n:"Afnan Rashid Al-Zayanni", t:2, p:52, s:"comm", roles:[
    ["al_ayam_publishing","Board Member","board","ns"]]},
  {id:"christopher_hild", n:"Christopher Hild", t:2, p:60, s:"tech", roles:[
    ["beyon_connect","CEO Beyon Connect","executive","ns"]]},
  {id:"christian_rasmussen", n:"Christian Rasmussen", t:2, p:60, s:"tech", roles:[
    ["beyon_connect","Chief Executive Officer International Markets & CEO Egypt - Beyon Connect","executive","ns"]]},
  {id:"reyadh_yusuf_sater", n:"Reyadh Yusuf Sater", t:2, p:62, s:"consumer_disc", roles:[
    ["national_motor","Chairman of the Automotive Companies (National Motor Company)","board","ns"]]},
  {id:"mohsen_kassem", n:"Mohsen Kassem", t:2, p:60, s:"consumer_disc", roles:[
    ["national_motor","Chief Executive Officer - National Motor Company Tasheelat Automotive Company and Tasheelat Car Leasing Company","executive","ns"]]},
  {id:"abdulla_al_wedaei", n:"Abdulla Al Wedaei", t:2, p:46, s:"consumer_disc", roles:[
    ["national_motor","General Manager - National Motor Company","executive","ns"]]},
  {id:"hazem_ben_gacem", n:"Hazem Ben-Gacem", t:2, p:60, s:"finance", roles:[
    ["bluefive_capital","Founder & Chief Executive","executive","ns"]]},
  {id:"marwan_fouad_kamal", n:"Marwan Fouad Kamal", t:2, p:58, s:"gov", roles:[
    ["moya_bahrain","Under-Secretary for Youth Affairs","executive","ns"]]},
  {id:"mahmoud_al_mardi", n:"Mahmoud Al Mardi", t:2, p:52, s:"comm", roles:[
    ["akhbar_al_khaleej","Founder (1976)","board","v"]]},
  {id:"janaka_hewage", n:"Janaka Hewage", t:2, p:46, s:"industry", roles:[
    ["kanoo_shipping","General Manager, Bahrain","executive","v"]]},
  {id:"jonathan_bygrave", n:"Jonathan Bygrave", t:2, p:46, s:"industry", roles:[
    ["kanoo_shipping","Executive General Manager","executive","ns"]]},
  {id:"manoj_tripathy", n:"Manoj Tripathy", t:2, p:60, s:"industry", roles:[
    ["kanoo_machinery","Chief Executive Officer Kanoo Industrial and Energy","executive","ns"],
    ["kanoo_energy","Chief Executive Officer Kanoo Industrial and Energy","executive","ns"]]},
  {id:"jawad_yousef_abdulwahab", n:"Jawad Yousef Abdulwahab Al-Hawaj", t:2, p:62, s:"consumer_disc", roles:[
    ["al_hawaj","Chairman and Managing Director","board","ns"]]},
  {id:"mohamed_al_kooheji", n:"Mohamed Al Kooheji", t:2, p:60, s:"conglomerate", roles:[
    ["kanoo_property","CEO, Kanoo Real Estate","executive","ns"],
    ["kanoo","Group Chief Executive Officer","executive","ns"]]},
  {id:"paul_perris", n:"Paul Perris", t:2, p:60, s:"finance", roles:[
    ["yasira","Chief Executive Officer","executive","v"]]},
  {id:"ahmad_al_najjar", n:"Ahmad Al Najjar", t:2, p:58, s:"finance", roles:[
    ["yasira","Chief Operating Officer","executive","v"]]},
  {id:"michael_pankhurst", n:"Michael Pankhurst", t:2, p:46, s:"finance", roles:[
    ["yasira","Head of Corporate & Trust Services","executive","v"]]},
  {id:"faisal_jawad", n:"Faisal Jawad", t:2, p:62, s:"consumer_disc", roles:[
    ["jawad","Chairman","board","v"],
    ["jawad","Chief Executive Officer","executive","v"]]},
  {id:"sabah_jawad", n:"Sabah Jawad", t:2, p:52, s:"consumer_disc", roles:[
    ["jawad","Board Member","board","v"]]},
  {id:"kareem_jawad", n:"Kareem Jawad", t:2, p:60, s:"consumer_disc", roles:[
    ["jawad","Board Member","board","v"],
    ["jawad","Deputy CEO","executive","ns"]]},
  {id:"hassan_jawad", n:"Hassan Jawad", t:2, p:52, s:"consumer_disc", roles:[
    ["jawad","Board Member","board","v"]]},
  {id:"jawad_m_jawad", n:"Jawad M. Jawad", t:2, p:52, s:"consumer_disc", roles:[
    ["jawad","Board Member","board","v"]]},
  {id:"sujoy_mallik", n:"Sujoy Mallik", t:2, p:52, s:"consumer_disc", roles:[
    ["jawad","Board Member","board","v"]]},
  {id:"abdulrahman_khamis_al", n:"Abdulrahman Khamis Al Zayani", t:2, p:58, s:"comm", roles:[
    ["brtc","Director, Television Directorate","executive","v"]]},
  {id:"bader_mohammed_hassan", n:"Bader Mohammed Hassan Abdullah", t:2, p:58, s:"comm", roles:[
    ["brtc","Director, Radio Directorate","executive","v"]]},
  {id:"mishal_kanoo", n:"Mishal Kanoo", t:2, p:62, s:"energy", roles:[
    ["kanoo_energy","Chairman, The Kanoo Group","board","v"],
    ["kanoo_property","Chairman, The Kanoo Group","board","v"]]},
  {id:"raman_marwaha", n:"Raman Marwaha", t:2, p:46, s:"energy", roles:[
    ["kanoo_energy","General Manager, Kanoo Energy UAE & Oman","executive","v"]]},
  {id:"piero_paolo_delprato", n:"Piero Paolo Delprato", t:2, p:62, s:"industry", roles:[
    ["racing_force","Chairman and Chief Executive Officer","board","v"]]},
  {id:"silvia_portaluri", n:"Silvia Portaluri", t:2, p:52, s:"industry", roles:[
    ["racing_force","Director","board","v"]]},
  {id:"stephane_alexandre_cohen", n:"Stephane Alexandre Cohen", t:2, p:52, s:"industry", roles:[
    ["racing_force","Director","board","v"]]},
  {id:"alexandros_haristos", n:"Alexandros Haristos", t:2, p:52, s:"industry", roles:[
    ["racing_force","Director","board","v"]]},
  {id:"guido_maria_pedone", n:"Guido Maria Pedone", t:2, p:52, s:"industry", roles:[
    ["racing_force","Director","board","v"]]},
  {id:"filippo_salomone", n:"Filippo Salomone", t:2, p:52, s:"industry", roles:[
    ["racing_force","Director","board","v"]]},
  {id:"marco_caneva", n:"Marco Caneva", t:2, p:52, s:"industry", roles:[
    ["racing_force","Independent Director","board","v"]]},
  {id:"mohammed_jalal", n:"Mohammed Jalal", t:2, p:62, s:"conglomerate", roles:[
    ["jalal_sons","Chairperson","board","ns"]]},
  {id:"ebrahim_bin_humood", n:"Ebrahim bin Humood bin Ebrahim Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["arc_wh","Deputy Director","executive","v"],
    ["baca","Director of the Antiquities Directorate","executive","ns"]]},
  {id:"batool_abdulaziz_ali", n:"Batool Abdulaziz Ali Al Sheikh Ahmed", t:2, p:58, s:"gov", roles:[
    ["baca","Director of the Archaeological Sites Directorate","executive","v"]]},
  {id:"wafa_almansoori", n:"Wafa Almansoori", t:2, p:58, s:"education", roles:[
    ["aubh","Interim President and Provost","executive","v"]]},
  {id:"mahmood_yousif_al", n:"Mahmood Yousif Al Mahmood", t:2, p:58, s:"comm", roles:[
    ["daily_tribune","Editor-in-Chief","executive","v"]]},
  {id:"waleed_al_alawi", n:"Waleed Al-Alawi", t:2, p:62, s:"consumer_disc", roles:[
    ["bahrain_golf_course","Chairman","board","ns"]]},
  {id:"tomas_de_prat", n:"Tomas de Prat Gay", t:2, p:46, s:"consumer_disc", roles:[
    ["ssp_bahrain","General Manager","executive","ns"]]},
  {id:"george_antoniou", n:"George Antoniou", t:2, p:60, s:"consumer_disc", roles:[
    ["ssp_bahrain","Managing Director, Eastern Europe & Middle East (SSP Group)","executive","ns"]]},
  {id:"noora_abdulrahman_jamsheer", n:"Noora Abdulrahman Jamsheer", t:2, p:60, s:"industry", roles:[
    ["synergy_shared_svcs","Chief Executive Officer","executive","v"]]},
  {id:"edmund_lee", n:"Edmund Lee", t:2, p:62, s:"finance", roles:[
    ["singapore_gulf_bank","Chairman","board","v"]]},
  {id:"ali_moosa", n:"Ali Moosa", t:2, p:62, s:"finance", roles:[
    ["singapore_gulf_bank","Executive Vice-Chairman","executive","ns"]]},
  {id:"elaine_leong", n:"Elaine Leong", t:2, p:58, s:"finance", roles:[
    ["singapore_gulf_bank","Chief Operating Officer","executive","ns"]]},
  {id:"xiang_bing", n:"Xiang Bing", t:2, p:52, s:"finance", roles:[
    ["singapore_gulf_bank","Independent Director","board","ns"]]},
  {id:"abdullah_nasser_sabah", n:"Abdullah Nasser Sabah Al Ahmad Al Sabah", t:2, p:62, s:"finance", roles:[
    ["united_gulf_bank","Chairman","board","v"]]},
  {id:"khalid_bin_ahmed", n:"Khalid bin Ahmed Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["shaikh_ibrahim_ctr","Board Member","board","v"]]},
  {id:"hala_bint_mohammed", n:"Hala bint Mohammed Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["shaikh_ibrahim_ctr","Board Member","board","v"]]},
  {id:"ebrahim_khalifa_mattar", n:"Ebrahim Khalifa Mattar", t:2, p:52, s:"gov", roles:[
    ["shaikh_ibrahim_ctr","Board Member","board","v"]]},
  {id:"essa_faqeeh", n:"Essa Faqeeh", t:2, p:60, s:"consumer_disc", roles:[
    ["areen_hospitality","Chief Executive Officer","executive","ns"]]},
  {id:"nahed_guiga", n:"Nahed Guiga", t:2, p:58, s:"consumer_disc", roles:[
    ["areen_hospitality","Director of Sales","executive","ns"]]},
  {id:"p_unnikrishnan", n:"P. Unnikrishnan", t:2, p:62, s:"comm", roles:[
    ["daily_tribune","Chairman & Managing Director","board","v"]]},
  {id:"najeb_yacob_alhamer", n:"Najeb Yacob Alhamer", t:2, p:62, s:"comm", roles:[
    ["daily_tribune","Honorary Chairman","board","v"]]},
  {id:"hichem_djouhri", n:"Hichem Djouhri", t:2, p:58, s:"finance", roles:[
    ["asb_capital","Senior Executive Officer","executive","v"]]},
  {id:"hasan_almulla", n:"Hasan Almulla", t:2, p:58, s:"education", roles:[
    ["univ_of_tech","President","executive","v"]]},
  {id:"haitham_alqahtani", n:"Haitham Alqahtani", t:2, p:58, s:"education", roles:[
    ["univ_of_tech","Vice President for Academic Affairs","executive","v"]]},
  {id:"adnan_altamimi", n:"Adnan Altamimi", t:2, p:58, s:"education", roles:[
    ["univ_of_tech","Vice President for Administration and Finance","executive","v"]]},
  {id:"ali_bin_mohammed", n:"Ali bin Mohammed Al Rumaihi", t:2, p:62, s:"gov", roles:[
    ["bipd","Chairman of the Board of Trustees","board","ns"]]},
  {id:"eman_faisal_janahi", n:"Eman Faisal Janahi", t:2, p:58, s:"gov", roles:[
    ["bipd","Executive Director","executive","ns"]]},
  {id:"andrew_mark_hocking", n:"Andrew Mark Hocking", t:2, p:60, s:"finance", roles:[
    ["credimax","Chief Executive Officer","executive","ns"]]},
  {id:"shadi_zahran", n:"Shadi Zahran", t:2, p:60, s:"finance", roles:[
    ["kfh_bahrain","Group Chief Executive Officer","executive","v"]]},
  {id:"khalid_mohamad_al", n:"Khalid Mohamad Al-Saad", t:2, p:52, s:"finance", roles:[
    ["kfh_bahrain","Board Member","board","v"]]},
  {id:"ahmed_alumran", n:"Ahmed Alumran", t:2, p:62, s:"education", roles:[
    ["aubh","Vice Chairman of the Board of Trustees","board","v"]]},
  {id:"hammad_hassan", n:"Hammad Hassan", t:2, p:60, s:"finance", roles:[
    ["abc_islamic_bank","Managing Director and Chief Executive Officer","executive","v"]]},
  {id:"khaled_saud_al", n:"Khaled Saud Al Hassan", t:2, p:62, s:"finance", roles:[
    ["lst_bkic","Vice Chairman","board","v"]]},
  {id:"ali_ahmed_alderazi", n:"Ali Ahmed Alderazi", t:2, p:62, s:"gov", roles:[
    ["nihr","Chairperson, Council of Commissioners","board","v"]]},
  {id:"mal_allah_al", n:"Mal Allah Al-Hammadi", t:2, p:62, s:"gov", roles:[
    ["nihr","Vice-Chairperson, Council of Commissioners","board","v"]]},
  {id:"ahmed_jawahery", n:"Ahmed Jawahery", t:2, p:58, s:"health", roles:[
    ["kimshealth_hosp","President","executive","ns"],
    ["royal_bahrain_hosp","President","executive","v"]]},
  {id:"m_i_sahadulla", n:"M.I. Sahadulla", t:2, p:62, s:"health", roles:[
    ["royal_bahrain_hosp","Group Chairman and Managing Director","board","v"]]},
  {id:"sheriff_m_sahadulla", n:"Sheriff M. Sahadulla", t:2, p:60, s:"health", roles:[
    ["royal_bahrain_hosp","Group Chief Executive Officer","executive","v"]]},
  {id:"jacob_thomas", n:"Jacob Thomas", t:2, p:58, s:"health", roles:[
    ["royal_bahrain_hosp","Group Executive Director - Operations and Projects (GCC)","executive","v"]]},
  {id:"g_vijaya_raghavan", n:"G. Vijaya Raghavan", t:2, p:52, s:"health", roles:[
    ["royal_bahrain_hosp","Board Advisor","board","v"]]},
  {id:"mona_rashid_al", n:"Mona Rashid Al-Zayani", t:2, p:62, s:"education", roles:[
    ["gulf_university","Chairperson of the Board of Trustees and Board of Directors","board","ns"]]},
  {id:"mohanned_al_ani", n:"Mohanned Al-Ani", t:2, p:62, s:"education", roles:[
    ["gulf_university","Vice Chairman of the Board","board","ns"]]},
  {id:"ali_bin_fadhul", n:"Ali bin Fadhul Al Buainain", t:2, p:52, s:"gov", roles:[
    ["public_prosecution","Attorney General","board","ns"]]},
  {id:"amr_elnokaly", n:"Amr ElNokaly", t:2, p:62, s:"finance", roles:[
    ["abc_islamic_bank","Chairman","board","v"]]},
  {id:"nadir_aziz_shaikh", n:"Nadir Aziz Shaikh", t:2, p:52, s:"finance", roles:[
    ["abc_islamic_bank","Director","board","v"]]},
  {id:"abhijit_choudhury", n:"Abhijit Choudhury", t:2, p:52, s:"finance", roles:[
    ["abc_islamic_bank","Director","board","v"]]},
  {id:"rida_gargab", n:"Rida Gargab", t:2, p:52, s:"finance", roles:[
    ["abc_islamic_bank","Director","board","v"]]},
  {id:"sergio_martinez", n:"Sergio Martinez", t:2, p:60, s:"materials", roles:[
    ["aleastur","Chief Executive Officer, ALEASTUR Group","executive","v"]]},
  {id:"ibrahim_a_al", n:"Ibrahim A. Al-Qadhi", t:2, p:60, s:"finance", roles:[
    ["gic","Chief Executive Officer","executive","v"]]},
  {id:"rana_ibrahim_faqihi", n:"Rana Ibrahim Faqihi", t:2, p:60, s:"gov", roles:[
    ["nbr","Chief Executive","executive","ns"]]},
  {id:"khalid_rowais", n:"Khalid Rowais", t:2, p:52, s:"materials", roles:[
    ["alba","Independent Board Member","board","v"]]},
  {id:"abdulsalam_al_murshidi", n:"Abdulsalam Al-Murshidi", t:2, p:62, s:"finance", roles:[
    ["gic","Chairman of the Board","board","v"]]},
  {id:"fahad_faisal_al", n:"Fahad Faisal Al-Thani", t:2, p:62, s:"finance", roles:[
    ["gic","Deputy Chairman of the Board","board","v"]]},
  {id:"hussain_ali_al", n:"Hussain Ali Al-Abdullah", t:2, p:52, s:"finance", roles:[
    ["gic","Board Member / Minister of State (Qatar)","board","v"]]},
  {id:"thuraiya_ahmed_suwaidan", n:"Thuraiya Ahmed Suwaidan Al-Balushi", t:2, p:52, s:"finance", roles:[
    ["gic","Board Member (Oman)","board","v"]]},
  {id:"bader_fawaz_al", n:"Bader Fawaz Al-Qattan", t:2, p:62, s:"finance", roles:[
    ["gic","Board Member, Chairman of Audit Committee (Kuwait)","board","v"]]},
  {id:"saeed_rashid_al", n:"Saeed Rashid Al-Yateem", t:2, p:62, s:"finance", roles:[
    ["gic","Board Member, Chairman of Risk Management Committee (UAE)","board","v"]]},
  {id:"younis_haji_al", n:"Younis Haji Al-Khoori", t:2, p:52, s:"finance", roles:[
    ["gic","Board Member (UAE)","board","v"]]},
  {id:"rana_ebrahim_faqeehi", n:"Rana Ebrahim Faqeehi", t:2, p:60, s:"gov", roles:[
    ["nbr","Chief Executive","executive","ns"]]},
  {id:"ahmed_al_ammadi", n:"Ahmed Al Ammadi", t:2, p:60, s:"realestate", roles:[
    ["diyar_al_muharraq","Chief Executive Officer","executive","v"]]},
  {id:"juhaina_al_rumaihi", n:"Juhaina Al Rumaihi", t:2, p:46, s:"realestate", roles:[
    ["diyar_al_muharraq","Head of Human Resources and Administration","executive","v"]]},
  {id:"layth_al_fayez", n:"Layth Al Fayez", t:2, p:58, s:"realestate", roles:[
    ["diyar_al_muharraq","General Counsel & Board Secretary","executive","v"]]},
  {id:"fajer_al_hashimi", n:"Fajer Al Hashimi", t:2, p:58, s:"realestate", roles:[
    ["diyar_al_muharraq","Senior Development Manager, Projects & Development","executive","v"]]},
  {id:"mohamed_al_mahmood", n:"Mohamed Al Mahmood", t:2, p:46, s:"realestate", roles:[
    ["diyar_al_muharraq","Head of Sales","executive","v"]]},
  {id:"meshary_al_judaimi", n:"Meshary Al-Judaimi", t:2, p:62, s:"materials", roles:[
    ["foulath","Chairman of the Board","board","ns"],
    ["bahrain_steel","Chairman of the Board","board","ns"]]},
  {id:"dilip_george", n:"Dilip George", t:2, p:60, s:"materials", roles:[
    ["sulb","Group CEO","executive","v"],
    ["usco","Group Chief Executive Officer (Foulath Holding)","executive","v"],
    ["bahrain_steel","Group Chief Executive Officer (Foulath Holding)","executive","v"],
    ["foulath","Group Chief Executive Officer","executive","ns"]]},
  {id:"ebrahim_mohamed_sharif", n:"Ebrahim Mohamed Sharif Alrayes", t:2, p:62, s:"finance", roles:[
    ["takaful_intl","Chairman","board","v"]]},
  {id:"abdulrahman_abdulla_mohammed", n:"AbdulRahman Abdulla Mohammed", t:2, p:52, s:"finance", roles:[
    ["takaful_intl","Director","board","v"]]},
  {id:"khaled_saud_al_b", n:"Khaled Saud Al Hasan", t:2, p:52, s:"finance", roles:[
    ["takaful_intl","Director","board","v"]]},
  {id:"ahmed_abdulrahman_bucheeri", n:"Ahmed AbdulRahman Bucheeri", t:2, p:52, s:"finance", roles:[
    ["takaful_intl","Director","board","v"]]},
  {id:"osama_kamel_kishk", n:"Osama Kamel Kishk", t:2, p:52, s:"finance", roles:[
    ["takaful_intl","Director","board","v"]]},
  {id:"osama_t_albaharna", n:"Osama T. Albaharna", t:2, p:52, s:"finance", roles:[
    ["takaful_intl","Director","board","v"]]},
  {id:"rashed_ali_abdulrahim", n:"Rashed Ali Abdulrahim", t:2, p:52, s:"finance", roles:[
    ["takaful_intl","Director","board","v"]]},
  {id:"fatema_taqi_al", n:"Fatema Taqi Al Saffar", t:2, p:52, s:"finance", roles:[
    ["takaful_intl","Director","board","v"]]},
  {id:"ali_hasan_fardan", n:"Ali Hasan Fardan", t:2, p:52, s:"finance", roles:[
    ["takaful_intl","Director","board","v"]]},
  {id:"essam_al_ansari", n:"Essam Al Ansari", t:2, p:60, s:"finance", roles:[
    ["takaful_intl","Chief Executive Officer","executive","v"]]},
  {id:"a_aziz_al", n:"A. Aziz Al Othman", t:2, p:60, s:"finance", roles:[
    ["takaful_intl","Deputy Chief Executive Officer","executive","v"]]},
  {id:"sheikh_khaled_salem", n:"Sheikh Khaled Salem Al Sabah", t:2, p:62, s:"materials", roles:[
    ["usco","Chairman","board","ns"]]},
  {id:"bashar_al_mutawa", n:"Bashar Al Mutawa", t:2, p:62, s:"finance", roles:[
    ["vcbank","Chairman of the Board","board","v"]]},
  {id:"fajer_al_pachachi", n:"Fajer Al Pachachi", t:2, p:58, s:"finance", roles:[
    ["vcbank","Chief Operating Officer","executive","v"]]},
  {id:"abesh_chatterjee", n:"Abesh Chatterjee", t:2, p:58, s:"finance", roles:[
    ["vcbank","Chief Risk Officer","executive","v"]]},
  {id:"hana_al_murran", n:"Hana Al Murran", t:2, p:46, s:"finance", roles:[
    ["vcbank","Head of Compliance and MLRO","executive","v"]]},
  {id:"damian_bush", n:"Damian Bush", t:2, p:60, s:"consumer_disc", roles:[
    ["al_dana_theatre","Chief Executive Officer","executive","ns"]]},
  {id:"dimitris_moulavasilis", n:"Dimitris Moulavasilis", t:2, p:62, s:"health", roles:[
    ["amana_healthcare","Chairman, Amana Healthcare Bahrain (also Group CEO, M42)","board","v"]]},
  {id:"fernando_gomez", n:"Fernando Gomez", t:2, p:58, s:"industry", roles:[
    ["premo","Corporate HR Director","executive","ns"]]},
  {id:"zeyad_adel_darwish", n:"Zeyad Adel Darwish", t:2, p:58, s:"gov", roles:[
    ["mazad","Board Member","board","v"],
    ["min_social_dev","Undersecretary","executive","v"]]},
  {id:"mahmood_abdulwahed_matrook", n:"Mahmood Abdulwahed Matrook", t:2, p:58, s:"gov", roles:[
    ["min_social_dev","Assistant Undersecretary for Welfare and Social Rehabilitation","executive","v"]]},
  {id:"isa_hasan_maseeh", n:"Isa Hasan Maseeh", t:2, p:60, s:"finance", roles:[
    ["nbb","Board Member","board","v"],
    ["nbb","Group CEO-designate (named 2 Dec 2026, effective 1 Jan 2027, succeeding Usman Ahmed)","executive","v"]]},
  {id:"sean_mccauley", n:"Sean McCauley", t:2, p:60, s:"realestate", roles:[
    ["devmark","Chief Executive Officer","executive","v"]]},
  {id:"richard_aybar", n:"Richard Aybar", t:2, p:60, s:"realestate", roles:[
    ["devmark","Managing Director","executive","v"]]},
  {id:"jorge_motje", n:"Jorge Motje", t:2, p:60, s:"industry", roles:[
    ["miebach","Co-Chief Executive Officer","executive","v"]]},
  {id:"jurgen_hess", n:"Jurgen Hess", t:2, p:60, s:"industry", roles:[
    ["miebach","Co-Chief Executive Officer","executive","v"]]},
  {id:"rahul_bhalla", n:"Rahul Bhalla", t:2, p:60, s:"industry", roles:[
    ["invita","Chief Executive","executive","ns"]]},
  {id:"robert_holtkamp", n:"Robert Holtkamp", t:2, p:46, s:"materials", roles:[
    ["balexco","General Manager","executive","v"]]},
  {id:"yousaf_hussain", n:"Yousaf Hussain", t:2, p:60, s:"finance", roles:[
    ["faysal_bank","President & CEO","executive","v"]]},
  {id:"ahlam_zainal", n:"Ahlam Zainal", t:2, p:60, s:"realestate", roles:[
    ["al_areen","Chief Executive Officer","executive","v"]]},
  {id:"mian_muhammad_younis", n:"Mian Muhammad Younis", t:2, p:62, s:"finance", roles:[
    ["faysal_bank","Chairman / Non-Executive Director","board","v"]]},
  {id:"khaldoon_saeed_subhi", n:"Khaldoon Saeed Subhi Al Haj Hasan", t:2, p:60, s:"finance", roles:[
    ["gbcorp","Chief Executive Officer (GFH Equities, formerly GBCORP B.S.C.(c))","executive","v"]]},
  {id:"isa_sami_ahmed", n:"Isa Sami Ahmed Al Mannai", t:2, p:58, s:"gov", roles:[
    ["moj","Undersecretary of Justice and Islamic Affairs and Waqf","executive","v"]]},
  {id:"dana_khamees_abdulrahman", n:"Dana Khamees Abdulrahman Al Zayani", t:2, p:58, s:"gov", roles:[
    ["moj","Undersecretary for Planning, Family Reconciliation and Alimony","executive","v"]]},
  {id:"mohammed_taher_mohammed", n:"Mohammed Taher Mohammed Saleh Al Qattan", t:2, p:58, s:"gov", roles:[
    ["moj","Assistant Undersecretary for Islamic Affairs","executive","v"]]},
  {id:"khalil_abdulrasool_hassan", n:"Khalil Abdulrasool Hassan Bucheeri", t:2, p:58, s:"gov", roles:[
    ["moj","Assistant Undersecretary for Research and Resources","executive","v"]]},
  {id:"ahmed_mohammed_ahmed", n:"Ahmed Mohammed Ahmed Al Namrooti", t:2, p:58, s:"gov", roles:[
    ["nbr","Director of the Tax Policies Directorate","executive","ns"]]},
  {id:"marwan_elaraby", n:"Marwan Elaraby", t:2, p:58, s:"finance", roles:[
    ["bluefive_capital","President - MENA","executive","ns"]]},
  {id:"ashish_mehta", n:"Ashish Mehta", t:2, p:58, s:"finance", roles:[
    ["bluefive_capital","Director (Head of Muscat Office)","executive","ns"]]},
  {id:"noor_abdulla_alkooheji", n:"Noor Abdulla AlKooheji", t:2, p:58, s:"realestate", roles:[
    ["al_areen","Chief Financial Officer","executive","ns"]]},
  {id:"gabriela_da_silva", n:"Gabriela da Silva Ferrao", t:2, p:46, s:"materials", roles:[
    ["bahrain_steel","General Manager, Raw Materials","executive","ns"]]},
  {id:"eman_ebrahim", n:"Eman Ebrahim", t:2, p:46, s:"materials", roles:[
    ["bahrain_steel","General Manager, Sales and Marketing","executive","ns"]]},
  {id:"hind_jamal_alsabbagh", n:"Hind Jamal Alsabbagh", t:2, p:58, s:"materials", roles:[
    ["bahrain_steel","Group Brand and Content Manager (Foulath Holding)","executive","ns"]]},
  {id:"rashid_zayed_alzayani", n:"Rashid Zayed Alzayani", t:2, p:60, s:"consumer_disc", roles:[
    ["zayani_motors","Managing Director","executive","v"],
    ["euro_motors","Managing Director","executive","ns"]]},
  {id:"rizwan_tariq", n:"Rizwan Tariq", t:2, p:46, s:"consumer_disc", roles:[
    ["zayani_motors","General Manager","executive","ns"]]},
  {id:"enrique_sela", n:"Enrique Sela", t:2, p:46, s:"materials", roles:[
    ["aleastur","Country Manager of Aleastur Middle East W.L.L.","executive","ns"]]},
  {id:"leopoldo_galan", n:"Leopoldo Galan", t:2, p:60, s:"materials", roles:[
    ["aleastur","Managing Director of Aleastur Aluminium Business Unit and COO","executive","ns"]]},
  {id:"richard_gough", n:"Richard Gough", t:2, p:46, s:"consumer_disc", roles:[
    ["euro_motors","General Manager of Euro Motors","executive","ns"]]},
  {id:"mohammed_zaki", n:"Mohammed Zaki", t:2, p:46, s:"consumer_disc", roles:[
    ["first_motors","General Manager of First Motors","executive","ns"]]},
  {id:"ahmed_abdulrahim_mohamed", n:"Ahmed Abdulrahim Mohamed Abdulla Bucheery", t:2, p:62, s:"finance", roles:[
    ["faysal_bank","Vice Chairman/Non-Executive Director","board","v"]]},
  {id:"imtiaz_ahmad_pervez", n:"Imtiaz Ahmad Pervez", t:2, p:52, s:"finance", roles:[
    ["faysal_bank","Non-Executive Director","board","v"]]},
  {id:"ali_munir", n:"Ali Munir", t:2, p:52, s:"finance", roles:[
    ["faysal_bank","Independent Director","board","v"]]},
  {id:"juma_hasan_ali", n:"Juma Hasan Ali Abul", t:2, p:52, s:"finance", roles:[
    ["faysal_bank","Non-Executive Director","board","v"]]},
  {id:"abdulelah_ebrahim_mohamed", n:"Abdulelah Ebrahim Mohamed AlQasimi", t:2, p:52, s:"finance", roles:[
    ["faysal_bank","Non-Executive Director","board","v"]]},
  {id:"fatima_asad_khan", n:"Fatima Asad Khan", t:2, p:52, s:"finance", roles:[
    ["faysal_bank","Non-Executive Director","board","v"]]},
  {id:"mohsin_tariq", n:"Mohsin Tariq", t:2, p:52, s:"finance", roles:[
    ["faysal_bank","Independent Director","board","v"]]},
  {id:"sadia_khan", n:"Sadia Khan", t:2, p:52, s:"finance", roles:[
    ["faysal_bank","Independent Director","board","v"]]},
  {id:"muhammad_mohib_ul", n:"Muhammad Mohib-ul-Haq Siddiqui", t:2, p:62, s:"finance", roles:[
    ["faysal_bank","Chairman of the Shariah Board","board","v"]]},
  {id:"khalil_ahmad_aazami", n:"Khalil Ahmad Aazami", t:2, p:52, s:"finance", roles:[
    ["faysal_bank","Shariah Board Member","board","v"]]},
  {id:"muhammad_najeeb_khan", n:"Muhammad Najeeb Khan", t:2, p:52, s:"finance", roles:[
    ["faysal_bank","Shariah Board Member","board","v"]]},
  {id:"alaa_ghaith", n:"Alaa Ghaith", t:2, p:58, s:"realestate", roles:[
    ["infracorp","Director of Compliance & Risk Management","executive","v"]]},
  {id:"mahmood_al_kamel", n:"Mahmood Al Kamel", t:2, p:58, s:"realestate", roles:[
    ["infracorp","Senior Director of Property Management","executive","v"]]},
  {id:"mohammad_alabed", n:"Mohammad Alabed", t:2, p:46, s:"realestate", roles:[
    ["infracorp","Head of Project Management","executive","v"]]},
  {id:"abdulaziz_tawfeeqi", n:"Abdulaziz Tawfeeqi", t:2, p:58, s:"realestate", roles:[
    ["infracorp","Executive Director of Development","executive","v"]]},
  {id:"husain_alshaikh", n:"Husain AlShaikh", t:2, p:58, s:"realestate", roles:[
    ["infracorp","Senior Director of Information Technology","executive","v"]]},
  {id:"abdulaziz_bin_saud", n:"Abdulaziz bin Saud Al Khalifa", t:2, p:52, s:"gov", roles:[
    ["national_guard","Staff Director of the National Guard","board","ns"]]},
  {id:"ebrahim_al_sairafi", n:"Ebrahim Al Sairafi", t:2, p:46, s:"consumer_disc", roles:[
    ["al_dana_theatre","Senior Manager of Facilities","executive","ns"]]},
  {id:"nada_al_gassab", n:"Nada Al Gassab", t:2, p:52, s:"industry", roles:[
    ["lst_silah","Board Member","board","ns"]]},
  {id:"nayef_tawfeeq_al", n:"Nayef Tawfeeq Al Alawi", t:2, p:60, s:"tech", roles:[
    ["eazypay","Founder, Managing Director and CEO","executive","v"]]},
  {id:"talal_al_zain", n:"Talal Al Zain", t:2, p:52, s:"tech", roles:[
    ["tanami_capital","Chairman (Non-executive)","board","v"],
    ["rain","Board Member","board","v"]]},
  {id:"john_robson", n:"John Robson", t:2, p:60, s:"industry", roles:[
    ["lst_basrec","Chief Executive Officer","executive","v"]]},
  {id:"narjis_almoosawi", n:"Narjis AlMoosawi", t:2, p:58, s:"industry", roles:[
    ["lst_basrec","Board Secretary","executive","v"]]},
  {id:"mohamed_nedham_khonji", n:"Mohamed Nedham Khonji", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_family","Chairman","board","v"]]},
  {id:"mahmood_mohammed_ali", n:"Mahmood Mohammed Ali", t:2, p:62, s:"consumer_disc", roles:[
    ["lst_family","Vice Chairman","board","v"]]},
  {id:"wissam_hussein", n:"Wissam Hussein", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_family","Non-Executive Director","board","v"]]},
  {id:"faisal_hassan_aljalahma", n:"Faisal Hassan AlJalahma", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_family","Non-Executive Director","board","v"]]},
  {id:"ayman_moussa_abdelghany", n:"Ayman Moussa Abdelghany Gadallah", t:2, p:52, s:"consumer_disc", roles:[
    ["lst_family","Independent Director","board","v"]]},
  {id:"khalid_showaiter", n:"Khalid Showaiter", t:2, p:58, s:"tech", roles:[
    ["eazypay","Chief Business Officer","executive","ns"]]},
  {id:"dominic_francis", n:"Dominic Francis", t:2, p:58, s:"tech", roles:[
    ["eazypay","Chief Financial Officer","executive","ns"]]},
  {id:"ali_shukeralla", n:"Ali Shukeralla", t:2, p:58, s:"tech", roles:[
    ["eazypay","Chief Operations Officer","executive","ns"]]},
  {id:"layal_ebrahim", n:"Layal Ebrahim", t:2, p:58, s:"tech", roles:[
    ["eazypay","Chief Human Resources Officer","executive","ns"]]},
  {id:"abdulla_hamad_aloqab", n:"Abdulla Hamad Aloqab", t:2, p:58, s:"tech", roles:[
    ["eazypay","Chief Technology Officer, Head of Innovation and IT","executive","ns"]]},
  {id:"joseph_dallago", n:"Joseph Dallago", t:2, p:60, s:"tech", roles:[
    ["rain","Chief Executive Officer and Co-Founder","executive","ns"]]},
  {id:"abdullah_almoaiqel", n:"Abdullah Almoaiqel", t:2, p:58, s:"tech", roles:[
    ["rain","Co-Founder","executive","ns"]]},
  {id:"yehia_badawy", n:"Yehia Badawy", t:2, p:58, s:"tech", roles:[
    ["rain","Co-Founder","executive","ns"]]},
  {id:"adam_jon_nelson", n:"Adam Jon Nelson", t:2, p:58, s:"tech", roles:[
    ["rain","Co-Founder","executive","ns"]]},
  {id:"mohamed_khalid_ateeq", n:"Mohamed Khalid Ateeq", t:2, p:46, s:"tech", roles:[
    ["rain","General Manager, Rain Management Bahrain","executive","ns"]]},
  {id:"khalid_bin_ali_b", n:"Khalid bin Ali bin Abdullah Al Khalifa", t:2, p:62, s:"gov", roles:[
    ["judicial_council","Deputy Chairman, Supreme Judicial Council","board","ns"]]},
  {id:"wael_rashid_buallay", n:"Wael Rashid Buallay", t:2, p:58, s:"gov", roles:[
    ["public_prosecution","Assistant to the Attorney General","executive","ns"]]},
  {id:"ahmed_al_hammadi", n:"Ahmed Al-Hammadi", t:2, p:46, s:"gov", roles:[
    ["public_prosecution","Head of Judicial Inspection","executive","ns"]]},
  {id:"ali_al_muraikhi", n:"Ali Al Muraikhi", t:2, p:62, s:"materials", roles:[
    ["foulath","Vice Chairman of the Board","board","ns"]]},
  {id:"simon_haslam", n:"Simon Haslam", t:2, p:52, s:"finance", roles:[
    ["credimax","Board Member","board","v"]]},
  {id:"abdullah_al_ahmad", n:"Abdullah Al-Ahmad", t:2, p:58, s:"education", roles:[
    ["derasat","Executive Director","executive","v"]]},
  {id:"farooq_al_moayyed", n:"Farooq Al Moayyed", t:2, p:62, s:"education", roles:[
    ["ahlia_university","Chairman, Board of Directors","board","v"]]},
  {id:"hemant_joshi", n:"Hemant Joshi", t:2, p:52, s:"industry", roles:[
    ["nass_contracting","Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_mechanical","Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_electrical","Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_dredging","Executive Director (Nass Corporation group board)","board","ns"]]},
  {id:"feryal_abdulla_nass", n:"Feryal Abdulla Nass", t:2, p:52, s:"industry", roles:[
    ["nass_contracting","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_mechanical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_electrical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_dredging","Non-Executive Director (Nass Corporation group board)","board","ns"]]},
  {id:"mariam_abdulla_nass", n:"Mariam Abdulla Nass", t:2, p:52, s:"industry", roles:[
    ["nass_contracting","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_mechanical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_electrical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_dredging","Non-Executive Director (Nass Corporation group board)","board","ns"]]},
  {id:"abdulla_sami_nass", n:"Abdulla Sami Nass", t:2, p:52, s:"industry", roles:[
    ["nass_contracting","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_mechanical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_electrical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_dredging","Non-Executive Director (Nass Corporation group board)","board","ns"]]},
  {id:"khaled_adel_nass", n:"Khaled Adel Nass", t:2, p:52, s:"industry", roles:[
    ["nass_contracting","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_mechanical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_electrical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_dredging","Non-Executive Director (Nass Corporation group board)","board","ns"]]},
  {id:"abdulla_fawzi_nass", n:"Abdulla Fawzi Nass", t:2, p:52, s:"industry", roles:[
    ["nass_contracting","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_mechanical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_electrical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_dredging","Non-Executive Director (Nass Corporation group board)","board","ns"]]},
  {id:"abdulla_ghazi_nass", n:"Abdulla Ghazi Nass", t:2, p:52, s:"industry", roles:[
    ["nass_contracting","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_mechanical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_electrical","Non-Executive Director (Nass Corporation group board)","board","ns"],
    ["nass_dredging","Non-Executive Director (Nass Corporation group board)","board","ns"]]},
  {id:"akram_yassin", n:"Akram Yassin", t:2, p:62, s:"finance", roles:[
    ["al_baraka_islamic","Chairman","board","ns"]]},
  {id:"adnan_al_bassam", n:"Adnan Al Bassam", t:2, p:52, s:"finance", roles:[
    ["al_baraka_islamic","Board Member","board","ns"]]},
  {id:"faisal_alshowaikh", n:"Faisal Alshowaikh", t:2, p:52, s:"finance", roles:[
    ["al_baraka_islamic","Board Member","board","ns"]]},
  {id:"sawsan_abualhasan", n:"Sawsan Abualhasan", t:2, p:52, s:"finance", roles:[
    ["al_baraka_islamic","Board Member","board","ns"]]},
  {id:"abdulla_edham", n:"Abdulla Edham", t:2, p:52, s:"finance", roles:[
    ["al_baraka_islamic","Board Member","board","ns"]]},
  {id:"abdul_malek_mezher", n:"Abdul Malek Mezher", t:2, p:52, s:"finance", roles:[
    ["al_baraka_islamic","Board Member","board","ns"]]},
  {id:"adel_abdullah_salem", n:"Adel Abdullah Salem", t:2, p:60, s:"finance", roles:[
    ["al_baraka_islamic","Chief Executive Officer","executive","ns"]]},
  {id:"yasser_mohamed_al", n:"Yasser Mohamed Al Saad", t:2, p:58, s:"finance", roles:[
    ["al_baraka_islamic","Chief Treasury and Investment Officer","executive","ns"]]},
  {id:"mohammed_ali_al_b", n:"Mohammed Ali Al Tamimi", t:2, p:58, s:"finance", roles:[
    ["al_baraka_islamic","Chief Compliance Officer and MLRO","executive","ns"]]},
  {id:"hussain_yousif_atiyah", n:"Hussain Yousif Atiyah", t:2, p:58, s:"finance", roles:[
    ["al_baraka_islamic","Chief Corporate and Institutional Banking Officer","executive","ns"]]},
  {id:"khalid_a_latif", n:"Khalid A. Latif", t:2, p:60, s:"materials", roles:[
    ["midal_cables","Group Chief Executive Officer","executive","ns"]]},
  {id:"janaka_mendis", n:"Janaka Mendis", t:2, p:58, s:"materials", roles:[
    ["midal_cables","Group Chief Financial Officer","executive","ns"]]},
  {id:"simon_baker", n:"Simon Baker", t:2, p:58, s:"materials", roles:[
    ["midal_cables","Group Chief Operating Officer","executive","ns"]]},
  {id:"rashed_hamed_alzayani", n:"Rashed Hamed Alzayani", t:2, p:60, s:"materials", roles:[
    ["midal_cables","Managing Director and Board Member","board","ns"]]},
  {id:"rashid_hamid_alzayani", n:"Rashid Hamid Alzayani", t:2, p:60, s:"materials", roles:[
    ["gulf_closures","Managing Director of Zayani Industries (Gulf Closures parent/JV partner)","executive","ns"]]},
  {id:"faisal_al_roomi", n:"Faisal Al Roomi", t:2, p:62, s:"materials", roles:[
    ["sulb","Chairman","board","v"]]},
  {id:"ahmed_sabt_kalifa", n:"Ahmed Sabt Kalifa", t:2, p:62, s:"materials", roles:[
    ["sulb","Vice Chairman","board","v"]]},
  {id:"bader_al_hamad", n:"Bader Al Hamad", t:2, p:52, s:"materials", roles:[
    ["sulb","Board Member","board","v"]]},
  {id:"ravi_singh", n:"Ravi Singh", t:2, p:60, s:"materials", roles:[
    ["sulb","Chief Executive Officer","executive","v"]]},
  {id:"abdulla_hasan_abdulla", n:"Abdulla Hasan Abdulla Buhindi", t:2, p:62, s:"consumer_disc", roles:[
    ["banader_hotels","Chairman","board","v"]]},
  {id:"ahmed_mohamed_husain", n:"Ahmed Mohamed Husain Ali Yateem", t:2, p:52, s:"consumer_disc", roles:[
    ["banader_hotels","Director","board","v"]]},
  {id:"redha_abdulla_ali", n:"Redha Abdulla Ali Faraj", t:2, p:52, s:"consumer_disc", roles:[
    ["banader_hotels","Director","board","v"]]},
  {id:"nael_jamil_issa", n:"Nael Jamil Issa Hashweh", t:2, p:52, s:"consumer_disc", roles:[
    ["banader_hotels","Director","board","v"]]},
  {id:"jad_moukheiber", n:"Jad Moukheiber", t:2, p:46, s:"consumer_disc", roles:[
    ["banader_hotels","General Manager","executive","ns"]]},
  {id:"khalid_alyahya", n:"Khalid Alyahya", t:2, p:52, s:"finance", roles:[
    ["tanami_capital","Board Member","board","v"]]},
  {id:"nawaf_almaskati", n:"Nawaf Almaskati", t:2, p:60, s:"finance", roles:[
    ["tanami_capital","CEO (KSA), Head of Asset Management, Board Member","executive","v"]]},
  {id:"mohamed_sharaf", n:"Mohamed Sharaf", t:2, p:58, s:"finance", roles:[
    ["tanami_capital","Chief Technology Officer","executive","ns"]]},
  {id:"mark_mortensen", n:"Mark Mortensen", t:2, p:58, s:"education", roles:[
    ["insead","Associate Dean, Middle East Campus","executive","v"]]},
  {id:"ali_mohsen", n:"Ali Mohsen", t:2, p:60, s:"tech", roles:[
    ["doo","Chief Executive Officer & Co-Founder","executive","ns"]]},
  {id:"mohammed_alkhabbaz", n:"Mohammed Alkhabbaz", t:2, p:58, s:"tech", roles:[
    ["doo","Co-Founder","executive","ns"]]},
  {id:"mohyedin_saleh_kamel", n:"Mohyedin Saleh Kamel", t:2, p:62, s:"finance", roles:[
    ["dallah_albaraka_hldg","Vice Chairman of the Board","board","v"]]},
  {id:"hadeel_saleh_kamel", n:"Hadeel Saleh Kamel", t:2, p:52, s:"finance", roles:[
    ["dallah_albaraka_hldg","Board Member","board","v"]]},
  {id:"abdulellah_sabahi", n:"Abdulellah Sabahi", t:2, p:52, s:"finance", roles:[
    ["dallah_albaraka_hldg","Board Member","board","v"]]},
  {id:"osama_baryyan", n:"Osama Baryyan", t:2, p:52, s:"finance", roles:[
    ["dallah_albaraka_hldg","Board Member","board","v"]]},
  {id:"abdulaziz_yamani", n:"Abdulaziz Yamani", t:2, p:60, s:"finance", roles:[
    ["dallah_albaraka_hldg","Chief Executive Officer","executive","v"]]},
  {id:"abdullah_alhumaidhi", n:"Abdullah Alhumaidhi", t:2, p:62, s:"finance", roles:[
    ["investcorp_fin_svcs","Chairman of the Board of Investcorp Financial Services B.S.C.(c)","board","v"]]},
  {id:"hussain_ahmed_rashid", n:"Hussain Ahmed Rashid Al Shuail", t:2, p:58, s:"gov", roles:[
    ["civil_aviation","Undersecretary for Civil Aviation Affairs","executive","ns"]]},
  {id:"yaser_bin_ebrahim", n:"Yaser bin Ebrahim Humaidan", t:2, p:62, s:"gov", roles:[
    ["tender_board","Chairman (also Minister of Electricity & Water Affairs)","board","v"]]},
  {id:"jamal_bin_abdulaziz", n:"Jamal bin Abdulaziz Al Alawi", t:2, p:58, s:"gov", roles:[
    ["tender_board","Secretary General","executive","v"]]},
  {id:"sheikh_khalid_bin_b", n:"Sheikh Khalid bin Humood Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["capital_governorate","Governor of Capital Governorate","executive","v"]]},
  {id:"salman_bin_isa", n:"Salman bin Isa bin Hindi Al Mannai", t:2, p:58, s:"gov", roles:[
    ["muharraq_governorate","Governor of Muharraq","executive","ns"]]},
  {id:"abdulrahman_bin_mohammed", n:"Abdulrahman bin Mohammed bin Rashid Al Khalifa", t:2, p:62, s:"gov", roles:[
    ["islamic_affairs_cncl","Chairman","board","v"]]},
  {id:"abdulrahman_bin_abdulwahab", n:"Abdulrahman bin Abdulwahab Al Khalifa", t:2, p:58, s:"gov", roles:[
    ["traffic_directorate","Major General, Director-General of Traffic","executive","ns"]]},
  {id:"talal_al_araifi", n:"Talal Al Araifi", t:2, p:60, s:"tech", roles:[
    ["safa","Chief Executive Officer of SAFA","executive","ns"]]},
  {id:"nezar_hasan_habib", n:"Nezar Hasan Habib", t:2, p:60, s:"consumer_disc", roles:[
    ["mazad","Chief Executive Officer","executive","v"]]},
  {id:"tameem_salman_almosawi", n:"Tameem Salman Almosawi", t:2, p:52, s:"consumer_disc", roles:[
    ["mazad","Board Member","board","v"]]},
  {id:"husain_ahmad_marzooq", n:"Husain Ahmad Marzooq", t:2, p:52, s:"consumer_disc", roles:[
    ["mazad","Board Member","board","v"]]},
  {id:"ahmed_hisham_al", n:"Ahmed Hisham Al Rawi", t:2, p:52, s:"consumer_disc", roles:[
    ["mazad","Board Member","board","v"]]},
  {id:"hesham_ahmed_al", n:"Hesham Ahmed Al Saati", t:2, p:52, s:"consumer_disc", roles:[
    ["mazad","Board Member","board","v"]]},
  {id:"abdulla_bin_isa", n:"Abdulla bin Isa Al Khalifa", t:2, p:62, s:"industry", roles:[
    ["bh_maritime_hldg","Chairman","board","ns"]]},
  {id:"ezequiel_navarro", n:"Ezequiel Navarro", t:2, p:60, s:"industry", roles:[
    ["premo","Chief Executive Officer","executive","ns"]]},
  {id:"mohanad_alfiras", n:"Mohanad Alfiras", t:2, p:58, s:"education", roles:[
    ["gulf_university","President","executive","ns"]]},
  {id:"abdulla_abdulrazzaq_al", n:"Abdulla Abdulrazzaq Al Murbati", t:2, p:60, s:"industry", roles:[
    ["al_dhaen_boats","Chief Executive Officer","executive","ns"]]},
  {id:"abdulhussain_khalaf_al", n:"Abdulhussain Khalaf Al Asfoor", t:2, p:52, s:"gov", roles:[
    ["islamic_affairs_cncl","Vice President","board","ns"]]},
  {id:"abdulrahman_sadiq_askar", n:"Abdulrahman Sadiq Askar", t:2, p:60, s:"gov", roles:[
    ["genl_sports_auth","Chief Executive Officer","executive","ns"]]},
  {id:"dana_mohammad_ahmad", n:"Dana Mohammad Ahmad Muzaffar", t:2, p:60, s:"gov", roles:[
    ["genl_sports_auth","Deputy CEO for Facilities and Projects","executive","ns"]]},
  {id:"abdullah_nabeel_mohammed", n:"Abdullah Nabeel Mohammed Al Mutawa'a", t:2, p:58, s:"gov", roles:[
    ["npra","Director of the Visa and Residence Directorate","executive","ns"]]},
  {id:"abdulla_hasan_alqadhi", n:"Abdulla Hasan AlQadhi", t:2, p:58, s:"gov", roles:[
    ["civil_aviation","Director of Aviation Safety and Security","executive","v"]]},
  {id:"raoof_abdulaziz_alalawi", n:"Raoof Abdulaziz AlAlawi", t:2, p:58, s:"gov", roles:[
    ["civil_aviation","Director of Aeronautical Licensing","executive","v"]]},
  {id:"maisa_mohamed_hazeem", n:"Maisa Mohamed Hazeem", t:2, p:58, s:"gov", roles:[
    ["civil_aviation","Director of Air Traffic Management","executive","v"]]},
  {id:"khalid_hussain_yaseen", n:"Khalid Hussain Yaseen", t:2, p:58, s:"gov", roles:[
    ["civil_aviation","Director of Meteorology","executive","v"]]},
  {id:"ebtisam_al_dallal", n:"Ebtisam Al Dallal", t:2, p:60, s:"health", roles:[
    ["al_kindi_hospital","Chief Executive Officer","executive","ns"]]},
];

const OWNERSHIP = [
  ["lst_apmtb","kanoo","16% shareholder (A.P. Moller-Maersk holds 64% via APM Terminals B.V.)","ns"],
  ["lst_bfm","mumtalakat","majority shareholder (~65.73%, per financial-data aggregator, not an official filing)","ns"],
  ["cabinet_bh","bhgov","governs under"],
  ["mofin_bh","cabinet_bh"],["mofa_bh","cabinet_bh"],
  ["moi_bh","cabinet_bh"],["moic_bh","cabinet_bh"],["mtt_bh","cabinet_bh"],["moo_bh","cabinet_bh"],["moh_bh","cabinet_bh"],
  ["cbb","bhgov"],["edb","bhgov"],
  ["mumtalakat","bhgov","sovereign fund"],
  ["bapco","bhgov","state energy holding","ns"],
  ["alba","bhb","listed on Bahrain Bourse","ns"],
  ["beyon","mumtalakat","anchor shareholder","ns"],
  ["gulfair","bhgov","state owner"],
  ["nbb","mumtalakat","anchor shareholder","ns"],
  ["bic","bhgov"],
  ["bfb","edb","backed by","ns"],
  ["ewa_bh","bhgov"],
  ["edamah","mumtalakat"],
  ["lst_ghg","mumtalakat","portfolio company","v"],
  ["lst_bfm","mumtalakat","65.73% stake (indirect, via Bahrain Food Holding Company)","v"],
  ["lst_poltry","mumtalakat","15% stake (indirect, via Bahrain Food Holding Company)","v"],
  ["bhb","bhgov","state-owned exchange","ns"],
  ["lst_kfh","bhb","listed on Bahrain Bourse","ns"],
  ["lst_bbk","bhb","listed on Bahrain Bourse","ns"],
  ["lst_salam","bhb","listed on Bahrain Bourse","ns"],
  ["lst_ugh","bhb","listed on Bahrain Bourse","ns"],
  ["lst_ghg","bhb","listed on Bahrain Bourse","ns"],
  ["lst_apmtb","bhb","listed on Bahrain Bourse","ns"],
  ["lst_khaleeji","bhb","listed on Bahrain Bourse","ns"],
  ["lst_bisb","bhb","listed on Bahrain Bourse","ns"],
  ["lst_bisb","nbb","majority shareholder","ns"],
  ["lst_arig","bhb","listed on Bahrain Bourse","ns"],
  ["lst_solid","bhb","listed on Bahrain Bourse","ns"],
  ["lst_bkic","bhb","listed on Bahrain Bourse","ns"],
  ["lst_bnh","bhb","listed on Bahrain Bourse","ns"],
  ["lst_seef","bhb","listed on Bahrain Bourse","ns"],
  ["lst_dutyf","bhb","listed on Bahrain Bourse","ns"],
  ["lst_bcfc","bhb","listed on Bahrain Bourse","ns"],
  ["lst_zainbh","bhb","listed on Bahrain Bourse","ns"],
  ["lst_inovest","bhb","listed on Bahrain Bourse","ns"],
  ["lst_esterad","bhb","listed on Bahrain Bourse","ns"],
  ["lst_nhotel","bhb","listed on Bahrain Bourse","ns"],
  ["lst_ithmr","bhb","listed on Bahrain Bourse","ns"],
  ["lst_basrec","bhb","listed on Bahrain Bourse","ns"],
  ["lst_trafco","bhb","listed on Bahrain Bourse","ns"],
  ["lst_cpark","bhb","listed on Bahrain Bourse","ns"],
  ["lst_cineco","bhb","listed on Bahrain Bourse","ns"],
  ["lst_bfm","bhb","listed on Bahrain Bourse","ns"],
  ["lst_silah","bhb","listed on Bahrain Bourse","ns"],
  ["lst_ugic","bhb","listed on Bahrain Bourse","ns"],
  ["lst_poltry","bhb","listed on Bahrain Bourse","ns"],
  ["lst_family","bhb","listed on Bahrain Bourse","ns"],
  ["lst_nass","bhb","listed on Bahrain Bourse","ns"],
  ["lst_ebrit","bhb","listed on Bahrain Bourse","ns"],
  ["lst_abraaj","bhb","listed on Bahrain Bourse","ns"],
  ["lst_barka","dallah_albaraka_hldg","controlling shareholder, 63.15% per Bahrain Bourse major-shareholder disclosure","v"],
  ["lst_barka","bhb","listed on Bahrain Bourse","ns"],
  ["bahrain_airport","gulfair","wholly owned subsidiary (airport operator)","v"],
  ["bahrain_golf_course","mumtalakat","Mumtalakat portfolio company","v"],
  ["garmco","mumtalakat","shareholder / portfolio company","v"],
  ["amana_healthcare","mumtalakat","portfolio company","v"],
  ["array_innovation","mumtalakat","portfolio company","v"],
  ["gulf_cryo","mumtalakat","portfolio company","v"],
  ["premo","mumtalakat","portfolio company","v"],
  ["ghitha_bahrain","mumtalakat","portfolio company","v"],
  ["danat","mumtalakat","portfolio company","v"],
  ["radio_bahrain","mumtalakat","portfolio company","v"],
  ["al_dana_theatre","mumtalakat","portfolio company","v"],
  ["arcapita","mumtalakat","portfolio company","v"],
  ["gib","mumtalakat","government holding / shareholder","v"],
  ["bapco_refining","bapco","wholly owned subsidiary","v"],
  ["bapco_upstream","bapco","wholly owned subsidiary (formerly Tatweer Petroleum)","v"],
  ["bapco_gas","bapco","subsidiary (formerly Banagas)","v"],
  ["gpic","bapco","joint venture / portfolio company","v"],
  ["asry","bapco","portfolio company / JV interest","v"],
  ["bapco_tazweed","bapco","wholly owned subsidiary (fuel retail)","v"],
  ["bapco_air_fueling","bapco","wholly owned subsidiary (aviation fueling)","v"],
  ["beventures","bapco","venture capital arm","v"],
  ["bxt_trading","bapco","joint venture with TotalEnergies","v"],
  ["bahrain_lng","bapco","joint venture / portfolio company","v"],
  ["gulfair","mumtalakat","Mumtalakat portfolio company (aviation holding)","v"],
  ["bic","mumtalakat","wholly owned subsidiary","v"],
  ["alba","mumtalakat","majority shareholder","v"],
  ["general_poultry","mumtalakat","indirect subsidiary (via Bahrain Food Holding Company)","v"],
  ["gheras","mumtalakat","indirect subsidiary (via Bahrain Food Holding Company)","v"],
  ["beyon_money","beyon","subsidiary of","ns"],
  ["beyon_cyber","beyon","subsidiary of","ns"],
  ["beyon_solutions","beyon","subsidiary","v"],
  ["beyon_connect","beyon","subsidiary","v"],
  ["gulf_aviation_acad","gulfair","wholly owned subsidiary (via Gulf Air Group Holding)","v"],
  ["bahrain_airport_svcs","gulfair","portfolio company - 44% stake via Gulf Air Group Holding","v"],
  ["gulf_handling","gulfair","portfolio company (via Gulf Air Group Holding)","v"],
  ["ssp_bahrain","gulfair","portfolio company (via Gulf Air Group Holding)","v"],
  ["hala_bahrain","gulfair","portfolio company (via Gulf Air Group Holding)","v"],
  ["bac_jet_fuel","gulfair","portfolio company (via Gulf Air Group Holding)","v"],
  ["sico_wealth","sico_bank","subsidiary of","ns"],
  ["aleastur","mumtalakat","49% stake; built the GCC's first aluminium grain-refiner plant in Bahrain","ns"],
  ["rera_bahrain","slrb","board chaired by head of","v"],
  ["mclaren_racing","mumtalakat","majority/controlling shareholder alongside CYVN Holdings (Abu Dhabi); took full ownership of remaining minority stakes Sep 2025, valuing the team at $4.1bn","ns"],
  ["bluefive_capital","mumtalakat","strategic minority stake investor (Aug 2025) in this $2.6bn-AUM GCC private markets platform, chaired by Sheikh Mohamed Isa Al Khalifa","v"],
  ["moj","cabinet_bh","ministry of","v"],
  ["mol_bahrain","cabinet_bh","ministry of","v"],
  ["mmaa","cabinet_bh","ministry of","v"],
  ["moya_bahrain","cabinet_bh","ministry of","v"],
  ["iaa","cabinet_bh","ministerial-rank authority","v"],
  ["baca","cabinet_bh","affiliate authority","v"],
  ["moca_bahrain","cabinet_bh","ministry of","v"],
  ["national_motor","lst_bcfc","subsidiary","ns"],
  ["racing_force","mumtalakat","strategic minority stake investor in","ns"],
  ["sbpc","bapco","majority-owned subsidiary of","ns"],
  ["kanoo_shipping","kanoo","business division (shipping agency and logistics)","v"],
  ["kanoo_logistics","kanoo","business division (freight and logistics)","v"],
  ["kanoo_machinery","kanoo","business division (equipment supply/rental)","v"],
  ["kanoo_energy","kanoo","business division (Kanoo Industrial and Energy)","v"],
  ["kanoo_property","kanoo","business division (real estate)","v"],
  ["kanoo_travel","kanoo","business division (travel and MICE)","v"],
  ["brtc","iaa","state broadcaster operating under ministry executive authority","ns"],
  ["infracorp","gfh","wholly-owned subsidiary (infrastructure & real estate platform, spun out Jan 2022)","v"],
  ["shaikh_ibrahim_ctr","baca","cultural institution placed under BACA's authority","ns"],
  ["arc_wh","baca","Governing Board chaired by the President of BACA","v"],
  ["synergy_shared_svcs","mumtalakat","wholly-owned subsidiary","v"],
  ["singapore_gulf_bank","mumtalakat","strategic investor (minority stake)","v"],
  ["univ_of_tech","gfh","owns (acquired Dec 2020 for >$100m)","v"],
  ["credimax","lst_bbk","wholly owned subsidiary of","v"],
  ["kfh_bahrain","lst_kfh","wholly owned subsidiary of","v"],
  ["invita","lst_silah","acquired by (subsidiary of)","v"],
  ["lst_silah","mumtalakat","69.30% owned via Marsat W.L.L. (Bahrain Investment Holding subsidiary) per Bahrain Bourse major-shareholder filing","v"],
  ["abc_islamic_bank","abc","wholly owned subsidiary of","v"],
  ["gic","mumtalakat","portfolio company (1/6 government stake)","v"],
  ["nbr","mofin_bh","subordinate agency","v"],
  ["takaful_intl","lst_bkic","subsidiary (88.12% owned)","v"],
  ["blboc","bapco","subsidiary","v"],
  ["foulath","gic","subsidiary (50% owned)","ns"],
  ["bahrain_steel","foulath","wholly-owned subsidiary","ns"],
  ["sulb","foulath","JV (51% Foulath / 49% Yamato Kogyo)","ns"],
  ["usco","foulath","wholly-owned subsidiary","ns"],
  ["devmark","gfh","portfolio company","v"],
  ["miebach","investcorp","portfolio company","v"],
  ["faysal_bank","lst_ithmr","indirect majority shareholder (~66.7% stake, held via wholly-owned Ithmaar Bank, itself not yet its own node)","v"],
  ["gbcorp","gfh","majority shareholder (stake raised from 50.41% to 62.91% via share swaps, Mar 2022)","v"],
  ["al_areen","gfh","subsidiary of GFH Financial Group, develops the ~2m sqm Al Areen masterplan","v"],
  ["euro_motors","alzayani","automotive dealership subsidiary","v"],
  ["first_motors","alzayani","automotive dealership subsidiary","v"],
  ["zayani_motors","alzayani","automotive dealership subsidiary","ns"],
  ["doo","mumtalakat","portfolio company (strategic investment in Bahraini Arabic-first AI customer-experience startup)","ns"],
  ["nass_contracting","lst_nass","100% subsidiary","ns"],
  ["nass_mechanical","lst_nass","100% subsidiary","ns"],
  ["nass_electrical","lst_nass","100% subsidiary","ns"],
  ["nass_dredging","lst_nass","wholly-owned subsidiary","ns"],
  ["al_baraka_islamic","lst_barka","wholly-owned retail banking subsidiary","v"],
  ["midal_cables","alzayani","majority-owned subsidiary (exact % not disclosed in source)","ns"],
  ["gulf_closures","alzayani","joint venture (with Aptar Group)","ns"],
  ["alosra","bmmi","subsidiary (supermarket chain)","v"],
  ["banader_hotels","bmmi","subsidiary (hospitality arm)","v"],
  ["tanami_capital","mumtalakat","portfolio","ns"],
  ["investcorp_fin_svcs","investcorp","Bahrain-incorporated subsidiary of Investcorp Holdings; licensed by the Central Bank of Bahrain as a Category 1 investment business firm","v"],
  ["safa","mumtalakat","wholly owned subsidiary; voluntary carbon-offsetting platform launched Dec 2023","v"],
  ["bh_maritime_hldg","mumtalakat","newly established wholly owned entity under Mumtalakat, consolidating its maritime assets","v"],
  ["mazad","mumtalakat","portfolio company; digital auction/marketplace platform founded 2017","v"],
  ["masar","bh_maritime_hldg","wholly owned subsidiary (direct Mumtalakat subsidiary since 2013; now consolidated under Bahrain Maritime Holding Company)","v"],
  ["al_dhaen_boats","bh_maritime_hldg","majority-owned portfolio company (Industrial Manufacturing); now consolidated under Bahrain Maritime Holding Company","v"],
  ["civil_aviation","mtt_bh","civil aviation regulator under","v"],
  ["tender_board","cabinet_bh","independent procurement regulator reporting to","ns"],
  ["npra","moi_bh","directorate under","ns"],
  ["capital_governorate","moi_bh","governorate administered under","ns"],
  ["muharraq_governorate","moi_bh","governorate administered under","ns"],
  ["traffic_directorate","moi_bh","directorate under","ns"],
  ["genl_sports_auth","youth_sports_cncl","affiliated authority under (Royal Decree 61/2021)","v"],
];

const FAMILY = [
  ["kinghamad","salman_cp","father–son"],
  ["kinghamad","nasser_bh","father–son"],
  ["kinghamad","khalid_bh","father–son"],
  ["salman_cp","nasser_bh","half-brothers"],
];

const AKA = {
  almoayyed_sons:["Asia Motors"],
  gfh:["GFH Financial Group","GFH"],
  kinghamad:["King Hamad"],
  salman_cp:["Salman bin Hamad","Crown Prince Salman"],
  mumtalakat:["Mumtalakat"],
  alzayani:["Alzayani Investments","Zayani Group"],
  lst_bnh:["Bahrain National Holding"],
  investcorp:["Investcorp"],
  beyon:["Batelco"],
  kvalseth:["Andrew Kvalseth"],
  kamal_ewa:["Kamal bin Ahmed"],
  jennings_abc:["Paul Jennings"],
  bahrain_airport:["BAC"],
  bahrain_golf_course:["BIGCC"],
  ghitha_bahrain:["Ghitha"],
  bapco_upstream:["Tatweer Petroleum"],
  bapco_gas:["Banagas","Bahrain National Gas Company"],
  tamkeen:["Bahrain Labour Fund"],
  bapco_air_fueling:["BAFCO"],
  sico_bank:["SICO","Securities & Investment Company"],
  united_gulf_bank:["UGB","Burgan Bank Bahrain (pending)","c"],
  king_hamad_univ:["KHUH"],
  al_hilal:["Al Hilal Publishing & Marketing"],
  balexco:["BALEXCO"],
  ama:["Ahmed Mansoor Al Aali Group","Al Aali Group","Ahmed Mansoor Al Aali"],
  al_jishi:["AlJishi"],
  arabian_gulf_univ:["AGU"],
  salmaniya_hospital:["SMC"],
  bahrain_news_agency:["BNA"],
  gulf_aviation_acad:["GAA"],
  bahrain_airport_svcs:["BAS"],
  gulf_handling:["GHC"],
  rera_bahrain:["RERA","Bahrain"],
  tra_bahrain:["TRA"],
  nhra_bahrain:["NHRA","Bahrain"],
  lmra_bahrain:["LMRA","Bahrain"],
  bahrain_moh:["Bahrain"],
  bahrain_moe:["MOE","Bahrain"],
  bahrain_scw:["SCW","Bahrain"],
  stc_bahrain:["Viva Bahrain","VIVA"],
  univ_of_bahrain:["UoB"],
  bahrain_spec_hosp:["BSH"],
  gulf_daily_news:["GDN"],
  bfc:["Bahrain Financing Company","BFC"],
  asu_bahrain:["ASU"],
  royal_univ_women:["RUW"],
  ucb_bahrain:["UCB"],
  aleastur:["Asturiana de Aleaciones","Asturiana de Aleaciones, S.A."],
  shura_council:["Majlis Al-Shura","Consultative Council","Consultative Assembly"],
  council_of_reps:["Chamber of Deputies","Majlis Al-Nuwab","House of Representatives","Parliament of Bahrain"],
  benefit:["Benefit Company;Benefit Trade Finance Registry;Trade Finance Registry;BenefitPay;GCCNet;EFTS","The Benefit Company"],
  bdf_hospital:["BDFRMS","Bahrain Royal Medical Services"],
  insead:["European Institute of Business Administration"],
  sio_bahrain:["SIO"],
  csb_bahrain:["CSB"],
  tarabut_gateway:["Tarabut"],
  jalal_sons:["MJS","Mohammed Jalal and Sons"],
  moj:["Ministry of Justice and Islamic Affairs","Ministry of Justice Islamic Affairs and Waqf"],
  mol_bahrain:["MoL"],
  mmaa:["Ministry of Works Municipalities Affairs and Urban Planning","Ministry of Municipalities Affairs and Urban Planning"],
  moya_bahrain:["MYA","Ministry of Youth and Sports Affairs"],
  iaa:["Ministry of Information Affairs"],
  nao_bahrain:["NAO","National Audit Court"],
  moca_bahrain:["MoCA","Minister of State for Cabinet Affairs"],
  national_motor:["NMC"],
  al_ayam_publishing:["Alayam","Dar Al Ayam"],
  nssa:["Bahrain Space Agency"],
  brtc:["Bahrain TV"],
  infracorp:["GFH Infracorp","c"],
  jawad:["JBG"],
  shaikh_ibrahim_ctr:["Shaikh Ibrahim Center"],
  arc_wh:["ARCWH"],
  aubh:["American Univ of Bahrain"],
  daily_tribune:["DT News"],
  synergy_shared_svcs:["Synergy"],
  singapore_gulf_bank:["SGB"],
  univ_of_tech:["UTB","AMA International University Bahrain","AMAIUB"],
  gulf_university:["GU"],
  credimax:["c"],
  kfh_bahrain:["Ahli United Bank B.S.C.(c)","AUB Bahrain","c"],
  abc_islamic_bank:["formerly ABC Investment and Services Company","E.C."],
  min_social_dev:["MSD"],
  judicial_council:["SJC"],
  national_guard:["Bahrain National Guard"],
  nbr:["National Bureau for Taxation"],
  vcbank:["c"],
  takaful_intl:["TAKAFUL"],
  foulath:["Foulath","c"],
  faysal_bank:["FBL"],
  gbcorp:["Global Banking Corporation","GB Corp","c"],
  euro_motors:["BMW Bahrain"],
  zayani_motors:["Z Motors","ZMotors"],
  eazypay:["Eazy Financial Services","EazyPay.com"],
  rain:["Rain Management"],
  al_baraka_islamic:["AIB"],
  investcorp_fin_svcs:["IFS","c"],
  bh_maritime_hldg:["Bahrain Maritime and Logistics Holding Company"],
  masar:["Southern Tourism Company","STC"],
  al_dhaen_boats:["Al Dhaen Marine"],
  civil_aviation:["CAA"],
  youth_sports_cncl:["SCYS"],
  islamic_affairs_cncl:["SCIA"],
  genl_sports_auth:["GSA"],
  kimshealth_hosp:["KIMSHEALTH"],
};
