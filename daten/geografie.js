// Wortkette – Kategorie „Geografie“ (deutsche Namen, Stand 2026-12-18)
// Alles gemischt wie bei Stadt-Land-Fluss: übernimmt die Listen „Länder“, „Städte“ und „Flüsse“ (Feld aus) und ergänzt
// hier Kontinente, Meere, Meerengen, Kanäle, Seen, Inseln, Gebirge, Berge, Landschaften, Bundesländer, Kantone, Wüsten.
// Mehrwortnamen mit _ (Schwarzes_Meer). Doppelte Namen schaden nicht (werden beim Laden entfernt).
window.WORTLISTEN = window.WORTLISTEN || {};
WORTLISTEN.geografie = {
  name: 'Geografie',
  mehrzahl: 'Namen',
  einzahl: 'geografischen Namen',
  ein: 'einen geografischen Namen',
  kein: 'kein geografischer Name',
  keinen: 'keinen geografischen Namen',
  eins: 'einen',
  aus: ['laender', 'staedte', 'fluesse'],
  bekannt: `
Afrika Alpen Amerika Antarktis Arktis Asien Atlantik Australien Bodensee Chiemsee Europa Harz Himalaja Nordsee Ostsee
Mittelmeer Pazifik Rügen Sylt Schwarzwald Zugspitze Mallorca Sizilien Korsika Kreta Bayern Sachsen Hessen Thüringen
Tirol Toskana Sahara Sibirien Matterhorn Mount_Everest Kilimandscharo Brocken Eifel Erzgebirge Allgäu Ruhrgebiet
Rotes_Meer Totes_Meer Gardasee Teneriffa Hawaii Island Grönland Pyrenäen Anden Kaukasus Ural Karibik Adria Helgoland
`,
  woerter: `
Afrika Amerika Nordamerika Südamerika Mittelamerika Lateinamerika Asien Europa Australien Ozeanien Antarktis Arktis
Antarktika Eurasien

Atlantik Pazifik Indischer_Ozean Nordsee Ostsee Mittelmeer Schwarzes_Meer Rotes_Meer Totes_Meer Kaspisches_Meer Adria
Ägäis Karibik Nordpolarmeer Südpolarmeer Beringmeer Barentssee Ochotskisches_Meer Japanisches_Meer Gelbes_Meer
Südchinesisches_Meer Arabisches_Meer Tyrrhenisches_Meer Ionisches_Meer Ligurisches_Meer Irische_See Keltische_See
Norwegische_See Weißes_Meer Marmarameer Asowsches_Meer Sargassosee Golf_von_Mexiko Persischer_Golf Ärmelkanal Bosporus
Dardanellen Skagerrak Kattegat Öresund Bottnischer_Meerbusen Finnischer_Meerbusen Biskaya Wattenmeer Jadebusen
Kieler_Förde Flensburger_Förde Lübecker_Bucht Panamakanal Suezkanal Nord-Ostsee-Kanal Mittellandkanal Dortmund-Ems-Kanal
Main-Donau-Kanal Beringstraße Magellanstraße Straße_von_Gibraltar

Bodensee Chiemsee Starnberger_See Ammersee Tegernsee Königssee Walchensee Kochelsee Staffelsee Schliersee Müritz
Plauer_See Schweriner_See Steinhuder_Meer Dümmer Edersee Möhnesee Titisee Schluchsee Kummerower_See Scharmützelsee
Großer_Plöner_See Selenter_See Laacher_See Maschsee Alster Mondsee Wolfgangsee Attersee Traunsee Hallstätter_See
Wörthersee Millstätter_See Ossiacher_See Neusiedler_See Zeller_See Achensee Genfer_See Vierwaldstättersee Zürichsee
Lago_Maggiore Gardasee Comer_See Luganer_See Thunersee Brienzersee Bielersee Neuenburgersee Walensee Zugersee
Baikalsee Ladogasee Onegasee Plattensee Balaton Ohridsee Titicacasee Victoriasee Tanganjikasee Malawisee Tschadsee
Aralsee Michigansee Oberer_See Huronsee Eriesee Ontariosee Großer_Salzsee Loch_Ness Peipussee Vänern Vättern Saimaa

Rügen Usedom Fehmarn Sylt Föhr Amrum Pellworm Helgoland Borkum Juist Norderney Baltrum Langeoog Spiekeroog Wangerooge
Hiddensee Poel Reichenau Mainau Lindau Herreninsel Fraueninsel Mallorca Menorca Ibiza Formentera Teneriffa Gran_Canaria
Lanzarote Fuerteventura La_Palma La_Gomera El_Hierro Madeira Azoren Kanarische_Inseln Balearen Korsika Sardinien
Sizilien Elba Capri Ischia Kreta Rhodos Korfu Kos Santorin Mykonos Gozo Jersey Guernsey Shetlandinseln Orkneyinseln
Hebriden Spitzbergen Bornholm Gotland Öland Seeland Fünen Lolland Ösel Krk Hvar Sansibar Kapverden Bali Java Sumatra
Borneo Sulawesi Neuguinea Tasmanien Hawaii Tahiti Hispaniola Bermuda Galapagosinseln Feuerland Falklandinseln Sachalin
Hokkaido Honshu Kyushu Shikoku Okinawa Hainan Neufundland Baffininsel Osterinsel Luzon Mindanao Sri_Lanka Zypern Malta

Alpen Pyrenäen Karpaten Apenninen Dinariden Balkan Kaukasus Ural Himalaja Himalaya Karakorum Hindukusch Pamir Tienschan
Altai Anden Rocky_Mountains Appalachen Sierra_Nevada Atlas Drakensberge Harz Schwarzwald Erzgebirge Thüringer_Wald
Bayerischer_Wald Fichtelgebirge Frankenwald Rhön Spessart Odenwald Taunus Westerwald Eifel Hunsrück Pfälzerwald
Rothaargebirge Teutoburger_Wald Wiehengebirge Weserbergland Solling Deister Vogelsberg Knüll Kaufunger_Wald Hainich
Kyffhäuser Elbsandsteingebirge Zittauer_Gebirge Lausitzer_Bergland Schwäbische_Alb Fränkische_Alb Fränkische_Schweiz
Sächsische_Schweiz Karwendel Wettersteingebirge Allgäuer_Alpen Berchtesgadener_Alpen Dolomiten Riesengebirge Böhmerwald
Sudeten Vogesen Jura Ardennen Tatra Hohe_Tauern Niedere_Tauern Ötztaler_Alpen Zillertaler_Alpen Stubaier_Alpen Rätikon
Silvretta Glarner_Alpen Berner_Alpen Walliser_Alpen Totes_Gebirge

Kilimandscharo Mount_Everest Mont_Blanc Matterhorn Eiger Mönch Jungfrau Dufourspitze Zugspitze Watzmann Großglockner
Wildspitze Ortler Dachstein Piz_Bernina Säntis Pilatus Rigi Titlis Brocken Feldberg Fichtelberg Wasserkuppe
Großer_Arber Kahler_Asten Hohe_Acht Großer_Feldberg Inselsberg Schneekoppe Hohentwiel Hesselberg Wendelstein Herzogstand
Ätna Vesuv Stromboli Olymp Fuji Fudschijama Aconcagua Denali Mont_Ventoux Popocatepetl Elbrus Ararat Annapurna
Nanga_Parbat Uluru Ayers_Rock Tafelberg Hekla Teide

Bayern Sachsen Thüringen Hessen Brandenburg Saarland Niedersachsen Schleswig-Holstein Mecklenburg-Vorpommern Mecklenburg
Vorpommern Nordrhein-Westfalen Rheinland-Pfalz Baden-Württemberg Sachsen-Anhalt Westfalen Rheinland Pfalz Franken
Schwaben Baden Württemberg Oberbayern Niederbayern Oberpfalz Oberfranken Mittelfranken Unterfranken Ostfriesland
Friesland Holstein Dithmarschen Nordfriesland Lüneburger_Heide Emsland Münsterland Ruhrgebiet Bergisches_Land
Niederrhein Sauerland Siegerland Ostwestfalen Altmark Uckermark Prignitz Lausitz Spreewald Oberlausitz Niederlausitz
Vogtland Eichsfeld Kraichgau Hohenlohe Breisgau Markgräflerland Ortenau Hegau Oberschwaben Chiemgau Werdenfelser_Land
Wetterau Rheingau Allgäu Tirol Vorarlberg Kärnten Steiermark Burgenland Niederösterreich Oberösterreich Salzkammergut
Wachau Waldviertel Weinviertel Mühlviertel Innviertel Zillertal Ötztal Montafon Pinzgau Pongau Lungau Wallis Graubünden
Tessin Engadin Berner_Oberland Emmental Thurgau Aargau Uri Obwalden Nidwalden Waadt Baselland

Sahara Gobi Kalahari Namib Atacama Sinai Negev Arabien Sibirien Skandinavien Lappland Patagonien Amazonien Toskana
Umbrien Lombardei Piemont Venetien Südtirol Kalabrien Apulien Provence Bretagne Normandie Burgund Elsass Lothringen
Champagne Andalusien Katalonien Kastilien Galicien Algarve Kalifornien Texas Florida Alaska Nevada Arizona Oregon
Montana Bengalen Kaschmir Tibet Mandschurei Anatolien Kappadokien Mesopotamien Galiläa Kurdistan Siebenbürgen Banat
Masuren Pommern Schlesien Ostpreußen Böhmen Mähren Galizien Bukowina Krim Kap_der_Guten_Hoffnung Kap_Hoorn Nordkap
`,
};
