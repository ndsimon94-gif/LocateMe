/**
 * Photographs and video excerpts from other people that appear in the remastered films,
 * with the credit and licence each one asks for. Taken from the credits supplied with each edition.
 */
export interface FilmImageCredit {
  what: string;
  by: string;
  license: string;
  url: string;
}

export const FILM_IMAGE_CREDITS: Record<string, FilmImageCredit[]> = {
  "tales-of-daming-lake": [
    { what: "Under-Moon Pavilion, Daming Lake, 2012", by: "rheins", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:%E6%9C%88%E4%B8%8B%E4%BA%AD_-_Under-Moon_Pavilion_-_2012.06_-_panoramio.jpg" },
  ],
  "a-canoe-from-the-forest": [
    { what: "Toran Bay, Fakfak Regency, West Papua", by: "Aldi bimantara22", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Teluk_Toran_Fakfak_Papua.jpg" },
    { what: "Wayob Beach, Fakfak, West Papua", by: "Aldi bimantara22", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Pantai_Wayob_Fakfak.jpg" },
    { what: "Wayob Beach on Panjang Island, Fakfak, West Papua", by: "Aldi bimantara22", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Sisi_Lain_Pantai_Wayob_di_Pulau_Panjang_Fakfak_%28doc.Aldi_Bimantara%29.jpg" },
  ],
  "a-horsemans-childhood": [
    { what: "Devil’s Kneading Trough, Kent Downs", by: "Tim Sheerman-Chase", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Devil%27s_Kneading_Trough,_Kent_Downs_2_-_54667096319.jpg" },
  ],
  "a-language-is-a-people": [
    { what: "Mountain landscape, Dagestan", by: "Liudmilaabramova", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Mountains%2C_Dagestan.jpg" },
    { what: "River between mountain ridges, Dagestan", by: "Liudmilaabramova", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Mountains%2C_Republick_of_Dagestan%2C_River.jpg" },
    { what: "Caspian Sea at Derbent, Dagestan", by: "kikiwis", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Caspian_sea._Derbent._Dagestan._Russia._%D0%9A%D0%B0%D1%81%D0%BF%D0%B8%D0%B9%D1%81%D0%BA%D0%BE%D0%B5_%D0%BC%D0%BE%D1%80%D0%B5._%D0%94%D0%B5%D1%80%D0%B1%D0%B5%D0%BD%D1%82._%D0%94%D0%B0%D0%B3%D0%B5%D1%81%D1%82%D0%B0%D0%BD._%D0%A0%D0%BE%D1%81%D1%81%D0%B8%D1%8F_-_panoramio.jpg" },
    { what: "Chirag village in 1960, Dagestan", by: "Askhab Dargo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B5%D0%BB%D0%BE_%D0%A7%D0%B8%D1%80%D0%B0%D0%B3%2C_1960_%D0%B3.jpg" },
  ],
  "a-small-world-in-yiddish": [
    { what: "Williamsburg Bridge at sunset, New York, 2018", by: "Mike Sinko", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Williamsburg_Bridge_at_sunset.jpg" },
  ],
  "a-village-of-three-worlds": [
    { what: "Sonar kila -Jaisalmer Fort after sunset (32507661086)", by: "Koshy Koshy from Faridabad, Haryana, India", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Sonar_kila_-Jaisalmer_Fort_after_sunset_(32507661086).jpg" },
  ],
  "a-voice-for-madagascar": [
    { what: "Independence Avenue, Antananarivo", by: "Rudolphfurtado", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:A_view_of_Independence_avenue_in_Antananarivo.jpg" },
  ],
  "after-labuyu": [
    { what: "Cagayan River, Quirino province, 2015", by: "Richardsmarcelo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Quirino_2.jpg" },
    { what: "Riverboats in Quirino province, 2015", by: "Richardsmarcelo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Quirino_1.jpg" },
    { what: "River cliffs in Quirino province, 2015", by: "Richardsmarcelo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Quirino_3.jpg" },
  ],
  "anansi-and-wisdom": [
    { what: "Forest in Ghana, 2024", by: "Awinsongyababa", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Forest_in_Ghana.jpg" },
  ],
  "children-of-the-crocodile": [
    { what: "Alor, Indonesia, beach and headland", by: "stuartriley", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Indonesia_-_Alor_-_beach_-_panoramio.jpg" },
  ],
  "children-of-wax": [
    { what: "Bees Gold, a detail of beeswax cappings", by: "Don Hankins", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Bees_Gold.jpg" },
  ],
  "fatik-and-the-speaking-bones": [
    { what: "Mount Köse, Eleşkirt, Ağrı, Türkiye", by: "David Bacon", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Mount_K%C3%B6se%2C_A%C4%9Fr%C4%B1%2C_Turkey.jpg" },
    { what: "Fields near Tatvan from Nemrut Dağı, Bitlis, Türkiye", by: "Raki_Man", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Tatvan_from_Nemrut_Dagi_-_panoramio.jpg" },
  ],
  "finding-my-voice-again": [
    { what: "Coast of Carrefour, Haiti", by: "oaurelien", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Coast_of_Carrefour,_Haiti.jpg" },
    { what: "View of Les Cayes, Haiti", by: "Michelle Walz Eriksson", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:View_of_Haitian_Landscape_hispaniola.jpg" },
    { what: "Haitian meal with rice, beans and plantains, reframed and retimed", by: "Coolsarahs at English Wikipedia", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Ayiti%26DR_2007_085.jpg" },
  ],
  "finding-my-welsh-again": [
    { what: "Cottages at Ffynnongroyw - geograph.org.uk - 128327", by: "Dot Potter", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Cottages_at_Ffynnongroyw_-_geograph.org.uk_-_128327.jpg" },
  ],
  "giving-gaelic-a-future": [
    { what: "South Uist machair", by: "Colin Wells", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:South_Uist_machair.jpg" },
  ],
  "hayna-and-the-ghoul": [
    { what: "High Atlas, Morocco, mountain landscape", by: "aliivibrio", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:High_Atlas,_Morocco_(23980862175).jpg" },
  ],
  "inkwano": [
    { what: "Igisabo, a Rwandan milk churn", by: "Abatagatifu", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Igisabo_1.jpg" },
  ],
  "kurunmi-the-warlord-who-would-not-bend": [
    { what: "Balogun Ajaye’s house, Ibadan, late nineteenth century", by: "The National Archive", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Balogun_Ajaye%27s_house_at_Hadan(Ibadan).jpg" },
    { what: "View over the roofs of modern Ibadan, Nigeria", by: "Mosope Omojola", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Brown_Ibadan.jpg" },
  ],
  "la-mona-del-tigre": [
    { what: "Aerial view of Tumaco, Colombia, March 2007", by: "U.S. Government", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Tumaco_from_Air.jpg" },
  ],
  "la-tunda": [
    { what: "La Viciosa, Tumaco, Nariño, Colombia", by: "El Tobias", license: "CC0 1.0", url: "https://commons.wikimedia.org/wiki/File:Panoramica_de_la_isla_la_Viciosa_en_Tumaco.JPG" },
  ],
  "levator-the-river-dragon": [
    { what: "East New Britain, Papua New Guinea, Rabaul from the Vulcanology Observatory", by: "Stefan Krasowski", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Rabaul_from_Vulcanology_Observatory.jpg" },
  ],
  "mulan-in-the-storytellers-words": [
    { what: "First Bend of the Yellow River near Tangke, Sichuan, China", by: "dayu490301", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:%E9%BB%84%E6%B2%B3%E7%AC%AC%E4%B8%80%E6%B9%BE%EF%BC%882%EF%BC%89_-_panoramio.jpg" },
    { what: "Jiayuguan Fortress, Gansu, China", by: "David Stanley", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Jiayuguan_Fortress_(27473074547).jpg" },
  ],
  "mulongo-and-the-ogre": [
    { what: "Mount Elgon, eastern Uganda", by: "Rod Waddington", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Mount_Elgon.jpg" },
  ],
  "piipiiana-and-the-two-giants": [
    { what: "Breadfruit (Artocarpus altilis), Kahanu Garden, Maui, botanical insert", by: "Forest and Kim Starr", license: "CC BY 3.0 US", url: "https://commons.wikimedia.org/wiki/File:Starr-091104-8766-Artocarpus_altilis-fruit_and_leaves-Kahanu_Gardens_NTBG_Kaeleku_Hana-Maui_(24357425904).jpg" },
  ],
  "prayers-before-the-boats": [
    { what: "Itoman Rotary seen from Santinmō, Okinawa, July 2013", by: "Abasaa (あばさー)", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Itoman_Rotary_view_from_Santinmoo.JPG" },
    { what: "Itoman Port, Okinawa, July 2013", by: "Abasaa (あばさー)", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Itoman_Port_01.JPG" },
  ],
  "rama-and-the-squirrel": [
    { what: "Three-striped Indian palm squirrel", by: "Kalyan Varma", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Indian_Palm_Squirrel_DSC_2978.jpg" },
  ],
  "so-that-our-script-may-live": [
    { what: "West Africa Vai Document, circa 1849, historical example of the Vai syllabary", by: "British Library", license: "CC0 1.0", url: "https://commons.wikimedia.org/wiki/File:West_Africa_Vai_Document_Lores.jpg" },
  ],
  "the-boy-who-collected-languages": [
    { what: "Bay of Kalabahi, Alor Island, Indonesia", by: "Herman Darnel Ibrahi…", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Bay_of_Kalabahi_Alor_Island_-_panoramio.jpg" },
    { what: "Alor, Indonesia, beach and headland", by: "stuartriley", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Indonesia_-_Alor_-_beach_-_panoramio.jpg" },
  ],
  "the-butterfly-lovers": [
    { what: "Two paper kite butterflies (Idea leuconoe), Taiwan", by: "Adonis Chen", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Taiwanese_butterflies.jpg" },
  ],
  "the-cape-of-tears": [
    { what: "Paddy fields near Sumbawa Besar, 2014", by: "Torbenbrinker", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:SumbawaPaddyFields.JPG" },
  ],
  "the-chicken-and-the-swamphen": [
    { what: "South Efate coast, Vanuatu, and Eratap, Efate (2008)", by: "Phillip Capper; colour correction by Aristeas", license: "CC BY 2.0", url: "https://www.flickr.com/photos/flissphil/3666865817/" },
  ],
  "the-day-the-earth-remembered": [
    { what: "Sierra Nevada de Santa Marta from the Palomino River", by: "Lobocordero5", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Sierra_Nevada_de_Santa_Marta_desde_r%C3%ADo_Palomino.jpg" },
  ],
  "the-fairies-of-the-apuan-alps": [
    { what: "Apuan Alps, Tuscany, Italy", by: "Sandra Ross", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:ALPI_APUANE.jpg" },
  ],
  "the-first-corn": [
    { what: "Black-fronted piping guan, Minas Gerais, Brazil", by: "André Ribeiro Cardoso", license: "CC BY 4.0", url: "https://www.inaturalist.org/photos/332571260" },
  ],
  "the-fox-who-came-before-dawn": [
    { what: "Madeira River, Brazil", by: "Brasil Silvaaa", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Rio_Madeira_Amaz%C3%B4nia_Brasil.webm" },
  ],
  "the-hare-who-took-off-his-skin": [
    { what: "African savanna hare, Ngorongoro Crater, Tanzania", by: "Lee R. Berger (Profberger at English Wikipedia)", license: "CC BY 2.5", url: "https://commons.wikimedia.org/wiki/File:African_savannah_hare_(Lepus_microtis)_Ngorongoro_crater.jpg" },
  ],
  "the-heart-of-the-world": [
    { what: "Sierra Nevada de Santa Marta, Colombia", by: "Taggen", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Sierra_Nevada_de_Santa_Marta.jpg" },
    { what: "Tropical butterfly taking moisture from river stones near Minca", by: "Mottenpriesterin", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Tropical_butterfly_(Perisama_sp.)_mud-puddling_on_wet_river_stones_near_Minca,_2025.jpg" },
  ],
  "the-honeyguides-revenge": [
    { what: "Greater honeyguide, Tanzania", by: "Dominic Sherony", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Greater_Honeyguide_(Indicator_indicator)_(45663851145).jpg" },
  ],
  "the-hot-springs-of-tuttaa": [
    { what: "Maimol Beach, Alor, Indonesia", by: "Sims8899", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Pantai_Maimol_Alor.jpg" },
  ],
  "the-humor-of-a-mother-tongue": [
    { what: "Zhengzhou CBDcity", by: "白诗棋", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Zhengzhou_CBDcity.jpg" },
  ],
  "the-languages-that-open-doors": [
    { what: "Ushguli, Georgia, from Panoramio", by: "Alen Ištoković", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Ushguli_-_panoramio.jpg" },
    { what: "Ushguli, Georgia", by: "Rkoster", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Ushguli_Georgie.jpg" },
  ],
  "the-legend-of-fausts-house": [
    { what: "Faust’s House, Charles Square, Prague", by: "Manka at Czech Wikipedia", license: "CC BY-SA 2.5", url: "https://commons.wikimedia.org/wiki/File:Prague_Faust_house3.jpg" },
    { what: "Faust’s House, Prague, 2014", by: "Øyvind Holmstad", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Prague_Praha_2014_Holmstad_Fausthuset_Faust_House_Faustuv_Dum_4.JPG" },
  ],
  "the-lion-who-pounded-bark-cloth": [
    { what: "Lion in Kruger National Park, South Africa. Silent excerpt", by: "Bernard DUPONT", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Lion_(Panthera_leo).webm" },
  ],
  "the-living-culture-of-asante": [
    { what: "Adowa Dance 01", by: "Quami43", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Adowa_Dance_01.webm" },
  ],
  "the-mango-and-the-giant": [
    { what: "Mount Bagana, Bougainville Island, Papua New Guinea, island landscape seen from orbit", by: "SentinelHub", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Mount_Bagana_2.jpg" },
  ],
  "the-meaning-of-makara-sankranti": [
    { what: "Sankranti gobbemmalu", by: "మురళీకృష్ణ ముసునూరి", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Sankranti_gobbemmalu.jpg" },
    { what: "Chakkira-pongali", by: "MVishnuV", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Chakkira-Pongali.JPG" },
  ],
  "the-mill-at-noon-summit": [
    { what: "Faraway peak, Dagestan", by: "Горбунова М.С", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Faraway_peak.jpg" },
  ],
  "the-monster-and-the-basket-of-stones": [
    { what: "Sobre o Rio Xingu, aerial view downstream in Pará, Brazil", by: "rodrigo leza", license: "CC BY 2.0", url: "https://www.flickr.com/photos/30419621@N07/6150304277/" },
  ],
  "the-mountains-unseen-door": [
    { what: "Cuchilla de San Lorenzo, Sierra Nevada de Santa Marta", by: "Alejandro Bayer Tamayo", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Cuchilla_de_San_Lorenzo_-_Sierra_Nevada_de_Santa_Marta_-_Panorama_-_Flickr_-_Alejandro_Bayer.jpg" },
  ],
  "the-owl-who-flew-low": [
    { what: "Eratap Lagoon, Efate, Vanuatu, April 2008", by: "Phillip Capper", license: "CC BY 2.0", url: "https://www.flickr.com/photos/flissphil/2445276832/" },
  ],
  "the-pigeon-the-rat-and-the-turtle": [
    { what: "Clownfish in an anemone, Mele Bay, Vanuatu", by: "Nickj", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Clownfish_in_anemone_off_Vanuatu.ogv" },
    { what: "Swimming with the sea turtle up close in Moalboal, Cebu, Philippines", by: "Lady01v", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Swimming_with_the_sea_turtle_up_close_in_Moalboal_Cebu.webm" },
    { what: "Vanua Lava, Banks Islands, Vanuatu, Landsat view", by: "NASA", license: "Public domain (NASA)", url: "https://commons.wikimedia.org/wiki/File:Vanua_Lava_Landsat.jpg" },
  ],
  "the-reef-that-carried-him-home": [
    { what: "Vanua Lava, Banks Islands, Vanuatu, Landsat view", by: "NASA", license: "Public domain (NASA)", url: "https://commons.wikimedia.org/wiki/File:Vanua_Lava_Landsat.jpg" },
  ],
  "the-riddle-of-the-rice-fields": [
    { what: "Sunrise over Sumbawa", by: "rv", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Sunrise_over_Sumbawa.jpg" },
    { what: "Landscape view with Sengeang volcano in Sumbawa, Indonesia; January 2020", by: "Tiket2", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Landscape_view_with_Sengeang_volcano_in_Sumbawa,_Indonesia;_January_2020.jpg" },
  ],
  "the-seed-that-carried-the-mountains-memory": [
    { what: "Coffee farms, Sierra Nevada de Santa Marta", by: "diego_cue", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Fincas_cafeteras_-_Sierra_Nevada_-_panoramio.jpg" },
  ],
  "the-shepherd-and-bazhuk": [
    { what: "Nizhnii Gunib, Dagestan", by: "Sergei Mikhailovich Prokudin-Gorskii, Library of Congress", license: "No known restrictions", url: "https://www.loc.gov/item/2018679948/" },
  ],
  "the-shepherds-of-stone": [
    { what: "Chirag, Dagestan, 1960", by: "Askhab Dargo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%B5%D0%BB%D0%BE_%D0%A7%D0%B8%D1%80%D0%B0%D0%B3,_1960_%D0%B3.jpg" },
  ],
  "the-silver-belt": [
    { what: "Tabasaran district, Dagestan, view toward Tsanak", by: "Urdac", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D1%81._%D0%A6%D0%B0%D0%BD%D0%B0%D0%BA_%D1%81%D0%BE_%D1%81%D1%82%D0%BE%D1%80%D0%BE%D0%BD%D1%8B_%D0%A5%D0%B5%D0%BB%D0%B8-%D0%9F%D0%B5%D0%BD%D0%B4%D0%B6%D0%B8%D0%BA..jpg" },
    { what: "Rubaschai River at Hapil, Tabasaran district", by: "Горбунова М.С", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Rubaschai_river_in_Hapil_01.jpg" },
    { what: "Mountain pasture, Dagestan, near Lower Karanay", by: "Alexander Novikov", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Dagestan-020.jpg" },
  ],
  "the-smooth-billed-ani": [
    { what: "Smooth-billed ani, Poconé, Mato Grosso, Brazil", by: "Bernard DUPONT", license: "CC BY-SA 2.0", url: "https://www.flickr.com/photos/berniedup/28138629925/" },
  ],
  "the-strength-of-working-together": [
    { what: "Lake Tondano", by: "Mardiansyah Nugraha", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Bagan_di_Danau_Tondao.jpg" },
    { what: "Paddy field near Lake Tondano, North Sulawesi", by: "Tanti Ruwani", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Paddyfield_near_Tondano_Lake.jpg" },
  ],
  "the-sweetness-of-the-palm": [
    { what: "Traditional palm sugar hearth, Jolle, Soppeng Regency, South Sulawesi", by: "Skyic", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Pembuatan_Gula_Aren.jpg" },
    { what: "Sugar from Arenga pinnata sap, Tomohon, North Sulawesi", by: "Midori", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Gula_aren.JPG" },
    { what: "Sugar palm and climbing ladder used for sap collection", by: "Nasution007", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Pohon_Aren.jpg" },
  ],
  "the-tale-of-kukufia": [
    { what: "Sago palms, East Sepik, Papua New Guinea", by: "Toksave", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Sago_(Metroxylon_sagu)_in_New_Guinea.jpg" },
  ],
  "the-taste-of-home": [
    { what: "Chipa in Paraguay", by: "Cmasi", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Chipa_131443.jpg" },
  ],
  "the-three-wives-who-sang-a-man-back-to-life": [
    { what: "September leaf flush in the miombo woodland of Mutinondo, Zambia", by: "Sybryn", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Mutinondo_Wilderness_Area_Leaf_flush.jpg" },
  ],
  "the-voice-of-the-conch": [
    { what: "Green sea turtles coming ashore, Hawaii", by: "Piyush Kumar", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Green_sea_turtles_(Chelonia_mydas)_in_Hawaii.webm" },
    { what: "Giant triton shell, a species used as a trumpet", by: "Milorad Mikota", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Triton's_trumpet_04.jpg" },
  ],
  "the-voice-of-the-great-river": [
    { what: "Город Кызыл с Хем-Белдири", by: "Валерий Иргит", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:%D0%93%D0%BE%D1%80%D0%BE%D0%B4_%D0%9A%D1%8B%D0%B7%D1%8B%D0%BB_%D1%81_%D0%A5%D0%B5%D0%BC-%D0%91%D0%B5%D0%BB%D0%B4%D0%B8%D1%80%D0%B8.jpg" },
  ],
  "the-widow-who-could-not-say-his-name": [
    { what: "Rice field, Balasore, Odisha, India", by: "Jnanaranjan sahu", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Rice_Field_in_Balasore.jpg" },
  ],
  "the-wife-who-fought-a-ghost": [
    { what: "Lake Mweru, Chienge District, Luapula Province, Zambia", by: "Chumat28", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:LAKE_MWERU,_CHIENGE_DISTRICT,_LUAPULA,_ZAMBIA.jpg" },
  ],
  "the-world-is-cruel": [
    { what: "Roan antelope, Kafue National Park, Zambia, November 2011", by: "Badboybenny", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Roan_Antelope,_Kafue_National_Park,_Zambia,_Nov_2011.jpg" },
    { what: "Bushbuck and young, Kruger National Park, South Africa, 2021. Silent excerpt", by: "Bernard DUPONT", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Bushbucks_(Tragelaphus_scriptus)_female_and_young_....webm" },
  ],
  "three-lessons-in-fortune": [
    { what: "Historic Mardin, Türkiye, regional architecture", by: "Senol Demir", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Old_town,_Mardin,_Turkey.jpg" },
    { what: "Blacksmith’s hammer on hot metal and anvil", by: "David Whelan", license: "CC0 1.0", url: "https://commons.wikimedia.org/wiki/File:Blacksmith's_hammer_on_hot_metal_and_anvil_(30162594246).jpg" },
  ],
  "until-we-grow-old": [
    { what: "Riverboats in Quirino province, 2015", by: "Richardsmarcelo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Quirino_1.jpg" },
    { what: "River cliffs in Quirino province, 2015", by: "Richardsmarcelo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Quirino_3.jpg" },
  ],
  "urujangu-the-wild-mouse": [
    { what: "Road from Kigali to Musanze, 2010", by: "John Cooke", license: "CC BY 2.0", url: "https://www.flickr.com/photos/11427889@N05/5263466925/" },
  ],
  "when-the-forest-fed-us": [
    { what: "Cagayan River, Quirino, Philippines", by: "Richardsmarcelo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Quirino_1.jpg" },
  ],
  "where-the-smoke-rose": [
    { what: "Island seen from Madang, Papua New Guinea", by: "eGuide Travel", license: "CC BY 2.0", url: "https://www.flickr.com/photos/eguidetravel/5502135120/" },
    { what: "Madang coastline, Papua New Guinea", by: "eGuide Travel", license: "CC BY 2.0", url: "https://www.flickr.com/photos/eguidetravel/5502135486/" },
  ],
  "yeyemoolu-the-queen-who-became-a-well": [
    { what: "Exterior of the Ooni’s palace, Ile-Ife, Nigeria", by: "Tunde Akangbe", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Ooni_of_Ife_Palace.jpg" },
  ],
};
