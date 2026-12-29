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
  "the-crow-who-would-be-queen": [
    { what: "Jungle crow (Corvus macrorhynchos) in a park", by: "The Nature Box", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Jungle_crow_(Corvus_macrorhynchos)_in_a_park.webm" },
  ],
  "lisau-of-tassiriki": [
    { what: "Port Vila - Tassiriki Lagoon 1 - panoramio (1).jpg", by: "Jean Van Jean", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Port_Vila_-_Tassiriki_Lagoon_1_-_panoramio_(1).jpg" },
    { what: "Port Vila - Tassiriki Lagoon 1 - panoramio (5).jpg", by: "Jean Van Jean", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Port_Vila_-_Tassiriki_Lagoon_1_-_panoramio_(5).jpg" },
  ],
  "the-wind-and-the-sun": [
    { what: "Kalabahi Pier (48165031301)", by: "David Stanley from Nanaimo, Canada", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Kalabahi_Pier_(48165031301).jpg" },
  ],
  "leaving-bokaro": [
    { what: "Bokaro Steel Plant Main Gate, commonly known as Steel Gate.jpg", by: "Shibu Rai", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Bokaro_Steel_Plant_Main_Gate,_commonly_known_as_Steel_Gate.jpg" },
  ],
  "the-nineteenth-of-june": [
    { what: "Cotton in Texas", by: "Kimberly Vardeman", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Cotton_field_kv04.jpg" },
    { what: "Emancipation Day, Texas, 1900", by: "Grace Murray Stephenson", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Emancipation_Day_celebration_-_1900-06-19.jpg" },
  ],
  "the-house-inside-a-palm": [
    { what: "Culuene River, Mato Grosso", by: "Jialiang Gao, peace-on-earth.org", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Culuene_River_Upper_Xingu_Mato_Gross.jpg" },
  ],
  "when-our-father-went-into-the-earth": [
    { what: "Vaupés River", by: "CarlosE Duarte", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Imponente_rio_Vaupes_-_panoramio.jpg" },
    { what: "Cuduyari and Vaupés rivers", by: "CarlosE Duarte", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Ca%C3%B1o_Cuduyari_cayendo_al_r%C3%ADo_Vaupes_-_panoramio.jpg" },
    { what: "Sunset over the Vaupés", by: "CarlosE Duarte", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Atardecer_sobre_el_rio_Vaupes_-_panoramio.jpg" },
  ],
  "tea-on-the-thames": [
    { what: "Britain's Home Front 1939 - 1945- Civil Defence HU36144", by: "Press Agency photographer, Imperial War Museums HU 36144", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Britain%27s_Home_Front_1939_-_1945-_Civil_Defence_HU36144.jpg" },
  ],
  "the-letter-that-kept-me-singing": [
    { what: "Churston church from the southeast - geograph.org.uk - 991078", by: "Derek Harper", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Churston_church_from_the_southeast_-_geograph.org.uk_-_991078.jpg" },
  ],
  "the-cat-that-laid-sweets": [
    { what: "Iандийн-Эвл. ТIехахь гуш ериг Гагатли-Юрт", by: "Flandria12", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:I%D0%B0%D0%BD%D0%B4%D0%B8%D0%B9%D0%BD-%D0%AD%D0%B2%D0%BB._%D0%A2I%D0%B5%D1%85%D0%B0%D1%85%D1%8C_%D0%B3%D1%83%D1%88_%D0%B5%D1%80%D0%B8%D0%B3_%D0%93%D0%B0%D0%B3%D0%B0%D1%82%D0%BB%D0%B8-%D0%AE%D1%80%D1%82.jpg" },
  ],
  "when-i-speak-urdu": [
    { what: "City Gardens (29564466444)", by: "Muhammad Imran Saeed from City of London, Canada", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:City_Gardens_(29564466444).jpg" },
  ],
  "so-our-words-live-on": [
    { what: "Peñaparda, calle Rollo", by: "Rodelar", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Pe%C3%B1aparda,_calle_Rollo.jpg" },
    { what: "Salamanca - Plaza Mayor (13347610863)", by: "muffinn from Worcester, UK", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Salamanca_-_Plaza_Mayor_(13347610863).jpg" },
  ],
  "grand-cess-surrounded-by-water": [
    { what: "Canoes", by: "Foundation Digital Schools Liberia", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Canoes_1.2.jpg" },
  ],
  "blame-the-horse": [
    { what: "Nanmati, Myanmar (Burma) - panoramio (14).jpg", by: "mohigan", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Nanmati,_Myanmar_(Burma)_-_panoramio_(14).jpg" },
  ],
  "a-hook-among-the-stones": [
    { what: "Madang (5502135692).jpg", by: "eGuide Travel", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Madang_(5502135692).jpg" },
  ],
  "the-friend-i-found-in-taiwan": [
    { what: "Chang Gung University Campus.jpg", by: "Taiwankengo", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Chang_Gung_University_Campus.jpg" },
    { what: "Nankan Creek Night.jpg", by: "L. Chang", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Nankan_Creek_Night.jpg" },
  ],
  "when-the-smoke-could-give-us-away": [
    { what: "View south of the northern Sierra Madre from peak of Mt. Cagua - ZooKeys-266-001-g007.jpg", by: "L. J. Welton, Brown et al.", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:View_south_of_the_northern_Sierra_Madre_from_peak_of_Mt._Cagua_-_ZooKeys-266-001-g007.jpg" },
  ],
  "bring-in-the-salted-fish": [
    { what: "Nasi kuning nasi kotak.jpg", by: "Dnawdoc", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Nasi_kuning_nasi_kotak.jpg" },
    { what: "Drying fish in Pasir Panjang village on Rinca Island, Indonesia, 20250826 0923 3448.jpg", by: "Jakub Hałun", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Drying_fish_in_Pasir_Panjang_village_on_Rinca_Island,_Indonesia,_20250826_0923_3448.jpg" },
  ],
  "in-her-husbands-garden": [
    { what: "Culuene River, Mato Grosso", by: "Jialiang Gao, peace-on-earth.org", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Culuene_River_Upper_Xingu_Mato_Gross.jpg" },
    { what: "Cassava, Central America", by: "Ll1324", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Cassava_Field_in_Central_America.jpg" },
  ],
  "i-speak-differently": [
    { what: "Autumn Mountainside", by: "~jar()", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Autumn_Mountainside_-_Flickr_-_~jar().jpg" },
    { what: "Androscoggin River at Berlin", by: "Charles Steinhacker", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:VIEW_NORTH_ALONG_THE_ANDROSCOGGIN_RIVER_FROM_THE_BROWN_PAPER_COMPANY,_ONE_OF_THE_CITY%27S_INDUSTRIAL_PLANTS_-_NARA_-_550673.jpg" },
    { what: "Berlin, New Hampshire", by: "Ascended Dreamer", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Berlin_NH_10-25-25a.jpg" },
    { what: "Androscoggin River above Milan", by: "Charles Steinhacker", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:REFLECTIONS-ANDROSCOGGIN_RIVER_ABOVE_MILAN_-_NARA_-_550652.jpg" },
  ],
  "a-letter-anywhere-in-the-world": [
    { what: "Fountain pen and paper", by: "Aaron Burden", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Aaron_Burden_2016-08-13_(Unsplash_xG8IQMqMITM).jpg" },
    { what: "Caddo Lake at sunrise", by: "Shiva Shenoy", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Caddo_Lake_at_sunrise.jpg" },
  ],
  "right-there-in-the-middle": [
    { what: "Oak Ridge, Roatán, Honduras", by: "Thank You (23 Millions+) views", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:OAK_RIDGE_Fishing_Village.jpg" },
    { what: "Shibuya, Tokyo", by: "Hyppolyte de Saint-Rambert", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Shibuya_(Tokyo)_By_night_hdsr_S5_14.jpg" },
  ],
  "who-will-pass-it-on": [
    { what: "Cabo de la Vela, La Guajira", by: "Ottoluis1995", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cabo_de_la_vela_desde_el_pil%C3%B3n_de_az%C3%BAcar.jpg" },
  ],
  "as-strong-as-mannay-omar": [
    { what: "Кули (Кулинский район). Вид на с.Кули и с.Хосрех.jpg", by: "Tamdikatamdikabalebale", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%D0%9A%D1%83%D0%BB%D0%B8_(%D0%9A%D1%83%D0%BB%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D1%80%D0%B0%D0%B9%D0%BE%D0%BD)._%D0%92%D0%B8%D0%B4_%D0%BD%D0%B0_%D1%81.%D0%9A%D1%83%D0%BB%D0%B8_%D0%B8_%D1%81.%D0%A5%D0%BE%D1%81%D1%80%D0%B5%D1%85.jpg" },
  ],
  "what-my-patients-taught-me": [
    { what: ". Porte des forgerons, vue d'une ruelle.jpg", by: "Espirat", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:._Porte_des_forgerons,_vue_d%27une_ruelle.jpg" },
    { what: "Mulhouse, Alsace, Rue du Sauvage (32701038458).jpg", by: "Jorge Franganillo", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Mulhouse,_Alsace,_Rue_du_Sauvage_(32701038458).jpg" },
  ],
  "the-books-we-read-at-home": [
    { what: "Aerial Photo Of Sanandaj 13960613 01.jpg", by: "Bakhtiar Samadi", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Aerial_Photo_Of_Sanandaj_13960613_01.jpg" },
    { what: "View of Sulaymaniyah - Slemani - City in Winter 2016 - Kurdistan - Iraq (Diyar Mohammed Photography).jpg", by: "Diyar Mohammed", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:View_of_Sulaymaniyah_-_Slemani_-_City_in_Winter_2016_-_Kurdistan_-_Iraq_(Diyar_Mohammed_Photography).jpg" },
  ],
  "come-to-my-quarter": [
    { what: "Certosa di San Martino and Spanish Quarter seen from Renaissance Mediterraneo - Naples - Italy 2015.jpg", by: "José Luiz", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Certosa_di_San_Martino_and_Spanish_Quarter_seen_from_Renaissance_Mediterraneo_-_Naples_-_Italy_2015.jpg" },
    { what: "View of Naples with Vesuvio.jpg", by: "Livioandronico2013", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:View_of_Naples_with_Vesuvio.jpg" },
  ],
  "nothing-is-fast-enough-today": [
    { what: "A pear orchard off Santon Lane at Stourmouth Kent England 2.jpg", by: "Acabashi", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:A_pear_orchard_off_Santon_Lane_at_Stourmouth_Kent_England_2.jpg" },
    { what: "A meeting of footpaths - geograph.org.uk - 3833127.jpg", by: "Marathon", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:A_meeting_of_footpaths_-_geograph.org.uk_-_3833127.jpg" },
  ],
  "eight-hours-by-bamboo-light": [
    { what: "Liberia, Africa - panoramio (11)", by: "blk24ga", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Liberia%2C_Africa_-_panoramio_%2811%29.jpg" },
  ],
  "i-was-nursed-on-pular": [
    { what: "Ville de Mamou (Guinée)", by: "Aboubacarkhoraa", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Ville_de_Mamou_%28Guin%C3%A9e%29.jpg" },
  ],
  "the-cow-thief": [
    { what: "Sunset - panoramio (383).jpg", by: "mohigan", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Sunset_-_panoramio_(383).jpg" },
  ],
  "litog-and-the-reef": [
    { what: "Port Vila - Tassiriki Lagoon 1 - panoramio (3).jpg", by: "Jean Van Jean", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Port_Vila_-_Tassiriki_Lagoon_1_-_panoramio_(3).jpg" },
  ],
  "a-calendar-of-coconut-leaves": [
    { what: "Kalabahi Market (48175230342).jpg", by: "David Stanley from Nanaimo, Canada", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Kalabahi_Market_(48175230342).jpg" },
    { what: "Sunrise at Silapui Village - Alor Island - East Nusa Tenggara.jpg", by: "Sims8899", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Sunrise_at_Silapui_Village_-_Alor_Island_-_East_Nusa_Tenggara.jpg" },
  ],
  "who-left-the-fish": [
    { what: "Angel Eye", by: "Jackie Finn-Irwin", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Angel_Eye.jpg" },
    { what: "20110527 Sea Life Blankenberge (6)", by: "Donar Reiskoffer", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:20110527_Sea_Life_Blankenberge_(6).jpg" },
  ],
  "the-words-my-grandparents-stopped-using": [
    { what: "Parque Central, Totonicapán", by: "Rodrigobaaz", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Parque_Central_Totonicap%C3%A1n_2.jpg" },
  ],
  "the-french-my-grandpa-was-denied": [
    { what: "Downtown Lafayette, 2018", by: "TheLionHasSeen", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Lafayette_Louisiana_Downtown_2018.jpg" },
  ],
  "why-do-you-speak-mapudungun": [
    { what: "Copiapó at dusk", by: "ifranch", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Copiap%C3%B3,_atardecer_de_Oto%C3%B1o.jpg" },
    { what: "Atacama road", by: "Carlos Ebert", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Atacama_road_(467067090).jpg" },
    { what: "Cabracancha, Cusco", by: "Draceane", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cuzco,_Cabracancha,_2023_(01).jpg" },
  ],
  "straw-will-keep-ice": [
    { what: "Westmoreland Co. Va. (1872)", by: "C. D. Gedney", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Westmoreland_Co._Va._LCCN2004661696.jpg" },
  ],
  "granny-nazs-winter-stores": [
    { what: "Джульджаг.jpg", by: "Wister038", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%D0%94%D0%B6%D1%83%D0%BB%D1%8C%D0%B4%D0%B6%D0%B0%D0%B3.jpg" },
  ],
  "all-the-ways-to-say-fjord": [
    { what: "Hvalfjordur pa Island.jpg", by: "Ane Cecilie Blichfeldt", license: "CC BY 2.5 dk", url: "https://commons.wikimedia.org/wiki/File:Hvalfjordur_pa_Island.jpg" },
    { what: "Reykjavik aerial 1.jpg", by: "kallerna", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Reykjavik_aerial_1.jpg" },
  ],
  "six-years-in-the-shipyard": [
    { what: "Brixham from the sea.jpg", by: "Kicior99", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Brixham_from_the_sea.jpg" },
    { what: "Provident off Berry Head.jpg", by: "Partonez", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Provident_off_Berry_Head.jpg" },
  ],
  "the-honey-at-breakfast": [
    { what: "1964-07-05 Poiana Brașov, Sesselbahn mit Doppelsitz zum Postăvarul.jpg", by: "BK1950", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:1964-07-05_Poiana_Bra%C8%99ov,_Sesselbahn_mit_Doppelsitz_zum_Post%C4%83varul.jpg" },
  ],
  "the-bean-cakes-of-osu": [
    { what: "Beans Ball-Akara", by: "AkinkuotuFunmi", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Beans_Ball-Akara.jpg" },
  ],
  "hey-sister": [
    { what: "\"Hukaung Valley\".jpg", by: "Kyaw_Myo_Hlaing_(Tanai)", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:%22Hukaung_Valley%22.jpg" },
  ],
  "grandfather-kons-house": [
    { what: "Madang (5501560175).jpg", by: "eGuide Travel", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Madang_(5501560175).jpg" },
  ],
  "whose-arrow-is-this": [
    { what: "View of the forested west coast of Isabela Province (Dinapique) - ZooKeys-266-001-g003.jpg", by: "Brown et al., ZooKeys 266", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:View_of_the_forested_west_coast_of_Isabela_Province_(Dinapique)_-_ZooKeys-266-001-g003.jpg" },
  ],
  "cat-rat-and-the-rising-tide": [
    { what: "Вулкан Вануа-Лава (Вануату).jpg", by: "NASA Space Shuttle", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:%D0%92%D1%83%D0%BB%D0%BA%D0%B0%D0%BD_%D0%92%D0%B0%D0%BD%D1%83%D0%B0-%D0%9B%D0%B0%D0%B2%D0%B0_(%D0%92%D0%B0%D0%BD%D1%83%D0%B0%D1%82%D1%83).jpg" },
  ],
  "stay-on-my-back": [
    { what: "Angel Oak, Johns Island", by: "Galen Parks Smith", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Angel_Oak_Johns_Island_SC_horz.jpg" },
  ],
  "how-daddy-roasted-the-corn": [
    { what: "San Antonio de las Alazanas, Coahuila", by: "urbanomafia", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Paraje_turistico,_San_Antonio_de_las_Alazanas,_Arteaga_Coahuila_-_panoramio_(4).jpg" },
  ],
  "the-wings-of-ayar-cachi": [
    { what: "Anahuarque, Cusco (cropped)", by: "Mosoqkilla", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Anahuarque.jpg" },
    { what: "Chuspiyoq, Cusco", by: "Nina Reicer", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Chuspiyoq_archaeological_site_in_saqsaywaman_park_22.jpg" },
    { what: "Looking across Cusco", by: "Ordzonhyd Rudyard Tarco Palomino", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Vista_desde_Sitio_Arqueol%C3%B3gico_Muyo_Orqo_(A%C3%B1o_2021)_12.jpg" },
    { what: "Rain over Cusco", by: "Ordzonhyd Rudyard Tarco Palomino", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Lluvia_en_Cusco.jpg" },
    { what: "Qenqo, Cusco", by: "Nina Reicer", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Qenqo_archaeological_site_in_cusco_16.jpg" },
    { what: "Cusco today", by: "Ordzonhyd Rudyard Tarco Palomino", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Vista_desde_Sitio_Arqueol%C3%B3gico_Muyo_Orqo_(A%C3%B1o_2021)_06.jpg" },
  ],
  "why-my-uncle-kept-the-dolls": [
    { what: "Canal in Xochimilco", by: "Karpinico", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Arboles_acostados_sobre_el_agua.jpg" },
    { what: "Cabin, Island of the Dolls", by: "Karpinico", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cabana_de_las_munecas.jpg" },
  ],
  "the-photograph-the-water-spared": [
    { what: "Costanera Este, Santa Fe", by: "BugWarp", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Costanera_Este_Santa_Fe_-_BugWarp.jpg" },
  ],
  "ten-sheep-for-a-white-horse": [
    { what: "Chiragchay.jpg", by: "Горбунова М.С.", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Chiragchay.jpg" },
    { what: "Slopes of Chiragchay river.jpg", by: "Горбунова М.С.", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Slopes_of_Chiragchay_river.jpg" },
    { what: "Shinaz vid na gory.JPG", by: "Fred Schaerli", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Shinaz_vid_na_gory.JPG" },
  ],
  "the-language-of-our-street": [
    { what: "Haaltert Molenstraat 62 - 209696 - onroerenderfgoed.jpg", by: "Vlaamse Gemeenschap", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Haaltert_Molenstraat_62_-_209696_-_onroerenderfgoed.jpg" },
    { what: "Kerksken, kerk foto1 2011-10-02 15.11.JPG", by: "Michielverbeek", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Kerksken,_kerk_foto1_2011-10-02_15.11.JPG" },
  ],
  "the-door-that-wanted-to-travel": [
    { what: "Lingyin si.JPG", by: "Denis Yuen", license: "CC BY-SA 2.5", url: "https://commons.wikimedia.org/wiki/File:Lingyin_si.JPG" },
    { what: "Gate near Lingyin Temple 20090911 1.jpg", by: "DXR", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Gate_near_Lingyin_Temple_20090911_1.jpg" },
    { what: "Mahavira Hall of Lingyin Temple 20061010.jpg", by: "Yiwa", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Mahavira_Hall_of_Lingyin_Temple_20061010.jpg" },
  ],
  "the-second-sepeteri": [
    { what: "Okeho Hill 01", by: "Mayford22", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Okeho_Hill_01.jpg" },
  ],
  "why-igbo-ora-has-so-many-twins": [
    { what: "Aerial view of Igboora", by: "Damgeo lambert", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Igboora.jpg" },
  ],
  "two-welcomes": [
    { what: "A thousand hill western Rwanda", by: "Doltography", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:A_thousand_hill_western_Rwanda.jpg" },
  ],
  "the-wolfs-reward": [
    { what: "Malikha River, Northern Kachin State..JPG", by: "Tha", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Malikha_River,_Northern_Kachin_State..JPG" },
  ],
  "like-a-mothers-lullaby": [
    { what: "Aerial view, Patna (314731093).jpg", by: "Chandan Singh", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Aerial_view,_Patna_(314731093).jpg" },
  ],
  "the-tree-where-i-slept": [
    { what: "Madang (5502135692).jpg", by: "eGuide Travel", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Madang_(5502135692).jpg" },
  ],
  "who-will-inherit-our-words": [
    { what: "Trip to Astana (2015-10-24) 01.jpg", by: "Денис Гришкин", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Trip_to_Astana_(2015-10-24)_01.jpg" },
    { what: "Trip to Astana (2015-10-24) 02.jpg", by: "Денис Гришкин", license: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Trip_to_Astana_(2015-10-24)_02.jpg" },
  ],
  "the-flower-in-kiaba": [
    { what: "Kole-kole (perahu).jpg", by: "Lavoisier Alvearus", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kole-kole_(perahu).jpg" },
    { what: "Kota Fakfak, Papua Barat.jpg", by: "Tipank", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kota_Fakfak,_Papua_Barat.jpg" },
  ],
  "i-was-big-enough-to-carry-water": [
    { what: "Alabama River in Dallas County", by: "Civilengtiger", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Alabama_River_RM192_Selma.JPG" },
    { what: "Alabama River Swamp", by: "Bill Sutton", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Alabama_River_Swamp_(23995473987).jpg" },
    { what: "The Alabama River at Selma", by: "DXR", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Alabama_River,_near_Selma_AL_20160713_1.jpg" },
  ],
  "the-language-that-crossed-the-sea": [
    { what: "A sign in Chipilo Venetian", by: "CHUI372", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Chipilo_Venetian_sign.jpg" },
    { what: "The Piave at Belluno", by: "Zairon", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Belluno_Piave_2.jpg" },
    { what: "Chipilo, Puebla", by: "chipilo1882", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Chipilo-001.jpg" },
    { what: "Chipilo at night", by: "El Ágora", license: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Chipilo_church_night_1.JPG" },
  ],
  "fourteen-hours-almost-four-years": [
    { what: "La Guaira, port and airport", by: "Alexander Marcucci", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:La_Guaira,_puerto_y_aeropuerto.JPG" },
    { what: "São Paulo–Guarulhos Airport", by: "FernandoSantos", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Aeroporto_de_Cumbica_-_Guarulhos_-_panoramio_(1).jpg" },
  ],
  "now-its-my-turn-to-carve": [
    { what: "Plaza principal de Mito", by: "Guillermo Carlos Gómez", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Plaza_principal_de_Mito_01.jpg" },
    { what: "Iglesia Matriz de Mito", by: "Guillermo Carlos Gómez", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Iglesia_Matriz_de_Mito.jpg" },
  ],
  "twelve-days-on-the-roof": [
    { what: "Costanera Este, Santa Fe", by: "BugWarp", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Costanera_Este_Santa_Fe_-_BugWarp.jpg" },
    { what: "Santa Fe by night", by: "Phapyss", license: "CC0", url: "https://commons.wikimedia.org/wiki/File:Ciudad_de_Santa_Fe.jpg" },
  ],
  "the-jacket-in-the-cupboard": [
    { what: "Thames lighter at Wapping - geograph.org.uk - 898948.jpg", by: "Alan Murray-Rust", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Thames_lighter_at_Wapping_-_geograph.org.uk_-_898948.jpg" },
    { what: "\"The London\" - geograph.org.uk - 36866.jpg", by: "Glyn Baker", license: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:%22The_London%22_-_geograph.org.uk_-_36866.jpg" },
    { what: "Broomfield street before.JPG", by: "Helen New", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Broomfield_street_before.JPG" },
  ],
  "whos-got-what-ive-got": [
    { what: "Chiragchay in Duldug.jpg", by: "Горбунова М.С.", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Chiragchay_in_Duldug.jpg" },
    { what: "Shinaz 1.JPG", by: "Fred Schaerli", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Shinaz_1.JPG" },
  ],
  "pears-or-green-apples": [
    { what: "(ALB) P. communis - flower-2.jpg", by: "Philmarin", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:(ALB)_P._communis_-_flower-2.jpg" },
    { what: "2019-09-25 Pear.jpg", by: "Wouter Hagens", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:2019-09-25_Pear.jpg" },
  ],
  "a-stone-for-every-crop": [
    { what: "Port Vila - Tassiriki Lagoon 1 - panoramio (1).jpg", by: "Jean Van Jean", license: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Port_Vila_-_Tassiriki_Lagoon_1_-_panoramio_(1).jpg" },
  ],
  "five-doors-against-fate": [
    { what: "İshak Paşa Sarayı 1", by: "Ozlmktv", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%C4%B0shak_Pa%C5%9Fa_Saray%C4%B1_1.jpg" },
    { what: "İshak Paşa Sarayı 01", by: "ErhanKalkandelen", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%C4%B0shak_Pa%C5%9Fa_Saray%C4%B1_01.jpg" },
    { what: "General view of Moush, 1923", by: "Library of Congress, 00652001", license: "Public domain", url: "https://www.loc.gov/pictures/item/00652001/" },
  ],
};
