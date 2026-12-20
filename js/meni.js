/* 
   MENI – ovde se menjaju jela, pića i cene.
   Format stavke: ["Naziv", cena, "opis", "oznaka"]
   - cena: broj (1590) ili dve cene [normalna, XL] npr. [1370, 1640]
   - opis i oznaka nisu obavezni (oznaka npr. "ljuto", "novo") */

const MENI_HRANA = {
  "Burgeri": {
    napomena: "Od junećeg mesa. Veličina 120 g, XL 240 g.",
    stavke: [
      ["Burger Classic / Gurman XL", [1310, 1590], "120/240 g junećeg mesa, burger sos, čedar, iceberg, paradajz, karamelizovani luk, 100 g pomfrita, 100 g pohovanog luka", "blago ljuto"],
      ["Chopper Burger", 1510, "120 g junećeg mesa, pohovana mozzarella, pančeta, iceberg, burger sos, 100 g pomfrita, 100 g pohovanog luka", "preporuka"],
      ["Bacon Burger / XL", [1370, 1640], "120/240 g junećeg mesa, burger sos, iceberg, pančeta, čedar, karamelizovani luk, 100 g pomfrita, 100 g pohovanog luka"],
      ["Double Cheese / XL", [1350, 1540], "120/240 g junećeg mesa, burger sos, iceberg, 2 vrste sira, karamelizovani luk, 100 g pomfrita, 100 g pohovanog luka"],
      ["Jalapeño Burger / XL", [1370, 1630], "120/240 g junećeg mesa, burger sos, pančeta, jalapeño paprika, iceberg, čedar, 100 g pomfrita, 100 g pohovanog luka", "ljuto"]
    ]
  },
  "Rebarca i kobasice": {
    stavke: [
      ["Rebarca velika porcija", 1990, "500 g svinjskih rebara, 100 g pohovanog luka, 100 g krompirića, 2 sosa"],
      ["Rebarca mala porcija", 1510, "250 g svinjskih rebara, 100 g pohovanog luka, 100 g krompirića, 2 sosa"],
      ["Rebarca mala + 2 kobasice", 1890, "250 g svinjskih rebara, 200 g kobasice, 100 g pohovanog luka, 100 g krompirića, 3 sosa"],
      ["Domaće kobasice", 1590, "300 g kobasica, 100 g pohovanog luka, 100 g krompirića, 3 sosa"]
    ]
  },
  "Piletina": {
    stavke: [
      ["Krilca terijaki / Krilca bafalo", 1340, "300 g krilaca, 100 g pohovanog luka, 100 g krompirića, 2 sosa. Bafalo su ljuta.", "bafalo ljuto"],
      ["Hrskava krilca", 1340, "300 g pohovanih krilaca, 100 g pohovanog luka, 100 g krompirića, 2 sosa"],
      ["Hrskava piletina", 1590, "300 g pohovanog pilećeg belog mesa, 100 g pohovane paprike, 100 g krompirića, 2 sosa"],
      ["Chopper činija", 1630, "200 g hrskave piletine, 200 g pomfrita, čedar, slanina"]
    ]
  },
  "Za društvo": {
    napomena: "Svinja i pile na jednom tanjiru.",
    stavke: [
      ["Chopper Mix", 2120, "250 g svinjskih rebara, 200 g kobasica, 200 g krilaca, 100 g pohovanog luka, 100 g krompirića, 3 sosa", "preporuka"],
      ["Rebarca + krilca", 1850, "250 g svinjskih rebara, 200 g krilaca, 100 g pohovanog luka, 100 g krompirića, 2 sosa"]
    ]
  },
  "Doručak": {
    stavke: [
      ["Engleski doručak", 660, "Kobasica, 2 jaja, kačkavalj, pomfrit, senf, tost, slatki sos"],
      ["Klub sendvič", 690, "Tost, suvi vrat, jaja, kačkavalj, pomfrit"],
      ["Punjene prženice", 710, "Tost, pavlaka, čvarci, iceberg, slanina"],
      ["Juneći burrito", 670, "Tortilja, juneće meso, pasulj, sir, pomfrit, sos"],
      ["Pileći burrito", 640, "Tortilja, pileće belo meso, kukuruz, paprika, sir, pomfrit, sos"],
      ["Omlet sa povrćem", 560, "3 jaja, kukuruz, paprika, crveni luk"],
      ["Omlet sa pančetom", 610, "3 jaja, pančeta, kačkavalj"],
      ["Tortilja omlet", 710, "3 jaja, pančeta, paprika, kačkavalj"]
    ]
  },
  "Supe": {
    stavke: [
      ["Francuska supa od luka", 490, "Supa, kačkavalj, krutoni"],
      ["Domaća supa", 460, "Supa, rezanci"]
    ]
  },
  "Grickalice uz pivo": {
    stavke: [
      ["Crunchy tortilje", 590, ""],
      ["Naćosi sa kačkavaljem", 580, "200 g naćosa, 100 g kačkavalja, 1 sos"],
      ["Pomfrit sa kačkavaljem", 590, "300 g pomfrita, 100 g kačkavalja, 1 sos"],
      ["Cheese fries", 710, "200 g pomfrita, čedar, slanina"],
      ["Onion rings porcija", 650, "200 g pohovanog luka, 1 sos"],
      ["Krompirići porcija", 570, "300 g začinjenih brodića"],
      ["Pohovani kačkavalj", 690, ""],
      ["Čips 90 g", 350], 
      ["Kikiriki classic 80 g", 320], 
      ["Kikiriki pikant 80 g", 340]
    ]
  },
  "Dezerti": {
    stavke: [
      ["Američke palačinke", 530, ""],
      ["Krofna", 430, ""],
      ["Tart", 510, ""],
      ["Mafin", 490, ""],
      ["Dodatak: sladoled", 50, "Uz bilo koji dezert"]
    ]
  }
};

const MENI_PICE = {
  "Kafa i topli napici": {
    stavke: [
      ["Espresso", 260], ["Espresso sa mlekom", 280], ["Dupli espresso", 420],
      ["Cappuccino", 290], ["Cafe Latte", 310], ["Domaća kafa", 250], ["Nes kafa", 295],
      ["Topla čokolada", 380], ["Čaj", 260], ["Čaj Dolcezza", 305], ["Kuvano vino 0,2", 370],
      ["Ledeni čaj (homemade)", 390], ["Frappe 0,2", 380],
      ["Šlag dodatak", 60], ["Soja dodatak", 70]
    ]
  },
  "Točeno pivo": {
    stavke: [
      ["Nikšićko svetlo 0,5", 395], ["Nikšićko svetlo 0,33", 340],
      ["Nikšićko tamno 0,5", 430], ["Nikšićko tamno 0,33", 380],
      ["Stella Artois 0,5", 470], ["Stella Artois 0,25", 390],
      ["Blue Moon 0,5", 580], ["Blue Moon 0,33", 470],
      ["Madri 0,5", 460], ["Madri 0,25", 360]
    ]
  },
  "Flaširano pivo": {
    stavke: [
      ["Jelen 0,33", 360], ["Staropramen 0,33", 430], ["Corona 0,33", 580],
      ["Bavaria 0,25", 425], ["Bavaria bezalkoholno 0,25", 420]
    ]
  },
  "Kokteli": {
    stavke: [
      ["Mohito", 680], ["Mai Tai", 680], ["Long Island", 750], ["Cuba Libre", 670],
      ["Margarita", 650], ["Cosmopolitan", 650], ["Blue Lagoon", 670], ["Melon Martini", 670],
      ["Aperol Spritz", 660], ["Hugo", 690], ["Negroni", 760],
      ["Bezalkoholni Mai Tai", 560, "", "bez alkohola"], ["Bezalkoholni Mohito", 580, "", "bez alkohola"]
    ]
  },
  "Sokovi": {
    stavke: [
      ["Coca-Cola 0,25", 310], ["Coca-Cola Zero 0,25", 310], ["Fanta 0,25", 310], ["Sprite 0,25", 310],
      ["Schweppes Tonic 0,25", 320], ["Schweppes Bitter Lemon 0,25", 320], ["Fuze Tea 0,20", 320],
      ["Cockta 0,25", 305], ["Ultra Energy", 340], ["Red Bull", 540],
      ["Voćni sokovi 0,20", 310, "Jabuka, borovnica, breskva, đus, jagoda"]
    ]
  },
  "Prirodni sokovi i voda": {
    stavke: [
      ["Ceđena pomorandža 0,2", 440], ["Limunada 0,3", 340], ["Limunada sa ukusom 0,3", 385],
      ["Ceđeni mix 0,3", 480], ["Cedevita", 280, "Narandža, limun, limun-zova, ananas-mango"],
      ["Rosa gazirana 0,33", 270], ["Rosa gazirana 0,7", 410],
      ["Rosa negazirana 0,33", 270], ["Rosa negazirana 0,7", 410],
      ["Römerquelle limunska trava 0,33", 395]
    ]
  },
  "Vino": {
    stavke: [
      ["Penušavo vino 0,15", 590], ["Penušavo vino 0,75", 2910],
      ["Vino kuće belo 0,15", 420, "Pinot Grigio, Italija"], ["Vino kuće crveno 0,15", 420, "Merlot, Veneto, Italija"],
      ["Pinot Grigio 0,75", 1990], ["Merlot Veneto 0,75", 1990],
      ["Alexandria belo 0,187", 435], ["Alexandria crveno 0,187", 435],
      ["Tikveš rose 0,15", 375], ["Tikveš rose 1 l", 2300],
      ["Tamjanika 0,15", 710], ["Tamjanika 1 l", 3430],
      ["Moje vino Plantaže 0,15", 340], ["Somersby", 415],
      ["Špricer 0,3", 435], ["Špricer rose 0,3", 395]
    ]
  },
  "Žestoko": {
    stavke: [
      ["Chivas Regal 0,03", 535], ["Jack Daniel's 0,03", 495], ["Jameson 0,03", 440],
      ["Johnnie Walker Red 0,03", 420], ["Johnnie Walker Black 0,03", 620], ["Glenfiddich 12 YO", 980],
      ["Domaća votka 0,03", 315], ["Smirnoff 0,03", 425], ["Absolut 0,03", 420], ["Finlandia 0,03", 450],
      ["Olmeca Blanco 0,03", 430], ["Olmeca Gold 0,03", 430],
      ["Old Pascas beli 0,03", 375], ["Old Pascas tamni 0,03", 375], ["Domaći rum 0,03", 275], ["Bacardi 0,03", 420],
      ["GMG Dry Gin 0,03", 360], ["Beefeater 0,03", 395],
      ["Šljivovica 0,03", 370], ["Lozovača 0,03", 370], ["Viljamovka 0,03", 370], ["Dunja 0,03", 390], ["Kajsija 0,03", 390],
      ["Vinjak 0,05", 350], ["Vinjak 5 0,03", 430]
    ]
  },
  "Aperitivi i biteri": {
    stavke: [
      ["Aperol 0,05", 415], ["Baileys 0,03", 405],
      ["Gorki list 0,05", 395], ["Jägermeister 0,05", 435], ["Martini (bianco, rosso) 0,05", 395],
      ["Campari 0,05", 405], ["Vermouth 0,05", 350], ["Amaretto 0,03", 385]
    ]
  }
};

// RADNO VREME – [dan, otvara, zatvara]

const RADNO_VREME = [
  ["Ponedeljak", "08:00", "00:00"],
  ["Utorak",     "08:00", "00:00"],
  ["Sreda",      "08:00", "00:00"],
  ["Četvrtak",   "08:00", "00:00"],
  ["Petak",      "08:00", "01:00"],
  ["Subota",     "17:00", "01:00"],
  ["Nedelja",    "17:00", "00:00"]
];
