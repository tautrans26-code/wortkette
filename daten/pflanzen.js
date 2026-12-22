// Wortkette – Kategorie „Pflanzen“ (deutsche Pflanzennamen, Stand 2026-12-18)
// Ein Wort je Leerraum, Großschreibung wie im Deutschen. Bindestrich erlaubt, Mehrwortnamen mit _ statt Leerzeichen
// (Tränendes_Herz); sie stehen gesammelt am Ende der Liste.
// Enthalten: Blumen, Kräuter, Bäume, Sträucher, Gräser, Farne, Moose, Gemüse, Obst und Getreide (die Pflanze
// heißt oft wie ihre Frucht: Apfel, Gurke). Bewusst NICHT: Pilze und Algen (keine Pflanzen), Sammelbegriffe wie
// Pflanze, Blume, Baum, Kraut (im Spiel lernbar).
window.WORTLISTEN = window.WORTLISTEN || {};
WORTLISTEN.pflanzen = {
  name: 'Pflanzen',
  einzahl: 'Pflanze',
  ein: 'eine Pflanze',
  kein: 'keine Pflanze',
  eins: 'eine',
  // Bekannte Pflanzen: Der Computer auf „leicht“ nimmt nur diese, Tipps schlagen sie zuerst vor.
  bekannt: `
Ahorn Akazie Aloe Ananas Anemone Apfel Aprikose Artischocke Aster Aubergine Avocado Azalee
Bambus Banane Bärlauch Basilikum Begonie Birke Birne Blaubeere Blumenkohl Bohne Brennnessel Brokkoli Brombeere Buche Buchsbaum
Chili Chrysantheme
Dahlie Dattel Distel Dill
Efeu Eibe Eiche Enzian Erbse Erdbeere Erdnuss Erle Esche Edelweiß
Farn Feige Fenchel Fichte Fingerhut Flieder Forsythie Fuchsie
Gänseblümchen Geranie Gerste Ginster Gladiole Glockenblume Granatapfel Gras Gurke
Hafer Hanf Haselnuss Heidekraut Heidelbeere Hibiskus Himbeere Holunder Hopfen Hortensie Hyazinthe
Ingwer Iris Immergrün
Jasmin Johannisbeere Johanniskraut
Kaffee Kaktus Kamille Kartoffel Karotte Kastanie Kiefer Kirsche Kiwi Klee Knoblauch Kohl Kohlrabi Kokospalme Koriander Kornblume Krokus Kürbis
Lärche Lauch Lavendel Lilie Linde Linse Lorbeer Löwenzahn Lupine
Magnolie Mais Maiglöckchen Malve Mandarine Mandel Mango Margerite Melone Minze Mistel Mohn Möhre Moos
Narzisse Nelke
Oleander Olive Orange Orchidee Oregano Osterglocke
Palme Paprika Pappel Petersilie Pfeffer Pfefferminze Pfingstrose Pfirsich Pflaume Primel
Quitte
Radieschen Raps Rhabarber Ringelblume Roggen Rose Rosenkohl Rosmarin Rotkohl
Salbei Sauerampfer Schilf Schneeglöckchen Schnittlauch Sellerie Senf Sonnenblume Spargel Spinat Stachelbeere Stiefmütterchen
Tabak Tanne Thymian Tomate Tulpe
Ulme
Vanille Veilchen Vergissmeinnicht
Wacholder Walnuss Wegerich Weide Wein Weizen Wirsing
Ysop
Zimt Zitrone Zucchini Zwiebel Zypresse
Fleißiges_Lieschen Rote_Bete Tränendes_Herz Wilder_Wein
`,
  woerter: `
Aaronstab Abelie Ackerbohne Ackerfuchsschwanz Ackerhellerkraut Ackerhundskamille Ackerkratzdistel Ackerminze
Ackerrittersporn Ackersalat Ackerschachtelhalm Ackersenf Ackerstiefmütterchen Ackerveilchen Ackerwinde Adlerfarn
Adonisröschen Afrikalilie Agave Ahorn Akanthus Akazie Akelei Alant Aloe Alpenaster Alpendost Alpenglöckchen
Alpenmohn Alpenrose Alpenveilchen Alraune Amaranth Amaryllis Amberbaum Ampfer Ananas Ananassalbei Andenbeere Andorn
Anemone Angelika Anis Anthurie Apfel Apfelbaum Apfelminze Apfelrose Apfelsine Aprikose Aralie Araukarie Arnika
Aronia Artischocke Arve Aspe Aster Astilbe Aubergine Augentrost Aurikel Avocado Azalee

Baldrian Bambus Banane Bananenstaude Bärenklau Bärlapp Bärlauch Bartnelke Bärwurz Basilikum Batate Baumfarn
Baumhasel Baumheide Baumwolle Bechermalve Begonie Beifuß Beinwell Belladonna Berberitze Bergahorn Bergamotte
Bergbohnenkraut Bergenie Bergflockenblume Bergkiefer Bergminze Bergulme Bertram Besenginster Besenheide Betonie
Bibernelle Bilsenkraut Bingelkraut Binse Birke Birnbaum Birne Bitterklee Bittersüß Blasenkirsche Blaubeere
Blauglockenbaum Blaukissen Blaukraut Blauraute Blauregen Blauschwingel Blaustern Bleiwurz Blumenbinse Blumenkohl
Blumenrohr Blutauge Blutbuche Blutpflaume Blutweiderich Blutwurz Bocksbart Bocksdorn Bockshornklee Bogenhanf Bohne
Bohnenkraut Borretsch Borstgras Bougainvillea Brautspiere Brechnuss Breitwegerich Brennnessel Brokkoli Brombeere
Brotfruchtbaum Brunnenkresse Bubikopf Buche Buchsbaum Buchweizen Buntnessel Buschbohne Buschwindröschen Butterblume

Calla Cashew Chicorée Chili Chinakohl Christrose Chrysantheme Clematis Clivie Cosmea Cranberry Currykraut

Dachwurz Dahlie Dattel Dattelpalme Deutzie Dickblatt Dickmännchen Dieffenbachie Dill Dinkel Dipladenie Diptam
Dirndlstrauch Distel Dornenkrone Dost Dotterblume Douglasie Drachenbaum Drachenwurz Dreimasterblume Duftnessel
Duftveilchen Duftwicke Durian

Eberesche Eberraute Eberwurz Echeverie Echinacea Edeldistel Edelflieder Edelgamander Edelgarbe Edelkastanie
Edelpelargonie Edelraute Edelrose Edeltanne Edelweiß Edelwicke Efeu Efeutute Ehrenpreis Eibe Eibisch Eichblattsalat
Eiche Eichenfarn Einbeere Einblatt Einkorn Eisbegonie Eisbergsalat Eisenholzbaum Eisenhut Eisenkraut Eiskraut
Elefantenfuß Elefantengras Elefantenohr Elfenblume Elfenkrokus Elfenspiegel Elsbeere Emmer Endivie Engelstrompete
Engelwurz Entengrütze Enzian Erbse Erbsenstrauch Erdapfel Erdbeerbaum Erdbeere Erdbeerklee Erdbeerspinat Erdbirne
Erdkastanie Erdkirsche Erdmandel Erdnuss Erdrauch Erika Erle Esche Eschenahorn Eselsdistel Eselsgurke Esparsette
Espe Essigbaum Esskastanie Estragon Etagenprimel Eukalyptus Euphorbie

Färberkamille Färberwaid Farn Faulbaum Federgras Federnelke Feige Feigenkaktus Feldahorn Feldmohn Feldrittersporn
Feldsalat Feldthymian Feldulme Felsenbirne Fenchel Fensterblatt Ferkelkraut Fetthenne Fettkraut Feuerbohne
Feuerdorn Feuerlilie Feuersalbei Fichte Fichtenspargel Fieberklee Fingerhut Fingerkraut Flachs Flammenbaum
Flammenblume Flaschenkürbis Flatterbinse Flieder Flockenblume Föhre Forsythie Fransenenzian Frauenhaarfarn
Frauenmantel Frauenschuh Freesie Froschbiss Froschlöffel Frühlingsknotenblume Fuchsie Fuchsschwanz Futterrübe

Gamander Gänseblümchen Gänsedistel Gänsefingerkraut Gänsekresse Gardenie Gartenbohne Gartenkresse Gartenmelde
Gauchheil Gauklerblume Geißbart Geißblatt Geißraute Gelbwurz Gemswurz Geranie Gerbera Germer Gerste Gewürznelke
Giersch Gilbweiderich Ginkgo Ginseng Ginster Gipskraut Gladiole Glatthafer Gleditschie Gliederkaktus Glockenblume
Glockenheide Glockenrebe Glyzinie Gnadenkraut Goldfelberich Goldhafer Goldkolben Goldlack Goldmelisse Goldmohn
Goldnessel Goldregen Goldrute Götterbaum Granatapfel Grapefruit Gras Graslilie Grasnelke Grauerle Graupappel
Greiskraut Grünkohl Grünlilie Guave Gummibaum Gundermann Günsel Gurke

Habichtskraut Hafer Haferwurz Hagebutte Hagedorn Hahnenfuß Hahnenkamm Hainbuche Hainsimse Hanf Hanfpalme Hängebirke
Hartriegel Hasel Haselnuss Haselwurz Hasenklee Hauhechel Hauswurz Heckenkirsche Heckenrose Hederich Heide
Heidekraut Heidelbeere Heiligenkraut Heilziest Helmkraut Hennastrauch Herbstanemone Herbstaster Herbstzeitlose
Herkulesstaude Herzblume Hibiskus Himbeere Himmelsleiter Himmelsschlüssel Hirschzunge Hirse Hirtentäschel Hohlzahn
Holunder Honigklee Hopfen Hornklee Hornkraut Hornmohn Hornveilchen Hortensie Huflattich Hundskamille Hundsrose
Hungerblümchen Husarenknopf Hyazinthe

Igelkolben Igelkopf Ilex Immenblatt Immergrün Immortelle Indianernessel Indigo Ingwer Inkalilie Iris
Ixie

Jakobskreuzkraut Jakobsleiter Jamswurzel Jasmin Jelängerjelieber Johannisbeere Johanniskraut Jojoba Jostabeere
Judasbaum Judenkirsche Jungfernrebe

Kaffee Kaiserkrone Kakao Kaktus Kalanchoe Kalmus Kamelie Kamille Kapernstrauch Kapuzinerkresse Karambole Kardamom
Karde Kardone Karfiol Karotte Kartoffel Kartoffelrose Kastanie Katzenminze Katzenpfötchen Katzenschwanz Kerbel
Kerbelrübe Kerrie Keulenlilie Kichererbse Kiefer Kirschbaum Kirsche Kirschlorbeer Kirschpflaume Kiwi Klatschmohn
Klebkraut Klebsame Klee Klette Kletterhortensie Kletterrose Knabenkraut Knäuelgras Knoblauch Knollenbegonie
Knotenblume Knöterich Kohl Kohlrabi Kohlrübe Kokardenblume Kokospalme Kolbenhirse Kolkwitzie Königskerze Kopfsalat
Korallenbeere Koriander Korkeiche Kornblume Kornelkirsche Kornrade Krähenbeere Kratzdistel Krausminze Kresse
Kreuzblume Kreuzdorn Kreuzkraut Krokus Kronwicke Kuchenbaum Küchenschelle Kuckuckslichtnelke Kugeldistel
Kugelprimel Kuhblume Kuhschelle Kümmel Kumquat Kürbis

Labkraut Lampenputzergras Lärche Lattich Lauch Lauchzwiebel Läusekraut Lavendel Lavendelheide Lebensbaum
Leberblümchen Lebermoos Leimkraut Lein Leindotter Leinkraut Lenzrose Lerchensporn Levkoje Lichtnelke Liebesgras
Liebesperlenstrauch Liebstöckel Liguster Lilie Limette Linde Linse Litschi Lobelie Löffelkraut Lorbeer Lorbeerrose
Losbaum Lotosblume Lotus Löwenmäulchen Löwenschwanz Löwenzahn Lungenkraut Lupine Luzerne

Mädesüß Magnolie Mahonie Maiglöckchen Mais Majoran Malve Mammutbaum Mammutblatt Mandarine Mandel Mango Mangold
Mangostane Maniok Mannstreu Maracuja Margerite Mariendistel Märzenbecher Märzveilchen Mauerlattich Mauerpfeffer
Mauerraute Maulbeere Meerkohl Meerrettich Mehlbeere Mehlprimel Meisterwurz Melde Melisse Melone Milchstern Mimose
Minze Mirabelle Mispel Mistel Mittagsblume Mittagsgold Mohn Möhre Mönchspfeffer Montbretie Moorbirke Moos Moosbeere
Moosrose Moschusmalve Mummel Mungbohne Muskatnuss Mutterkraut Mutterwurz Myrte

Nabelkraut Nabelmiere Nachtkerze Nachtschatten Nachtviole Narde Narzisse Nashi Natternkopf Natternzunge Nektarine
Nelke Nelkenpfeffer Nelkenwurz Nerine Nessel Neuseelandspinat Nieswurz Nordmanntanne Nussbaum

Ochsenauge Ochsenzunge Odermennig Ohrweide Okra Ölbaum Oleander Olive Olivenbaum Ölpalme Ölrettich Orange
Orangenbaum Orangenblume Orchidee Oregano Osterglocke Osterluzei

Palme Palmkohl Palmlilie Pampasgras Pantoffelblume Papaya Pappel Paprika Papyrus Paradiesvogelblume Passionsblume
Pastinake Pechnelke Pelargonie Perlgras Perlhyazinthe Perückenstrauch Pestwurz Petersilie Petunie Pfaffenhütchen
Pfeffer Pfefferminze Pfeifengras Pfeifenstrauch Pfeifenwinde Pfeilkraut Pfennigkraut Pferdebohne Pfingstrose
Pfirsich Pflaume Pflaumenbaum Phlox Physalis Pimpinelle Pinie Pippau Pistazie Platane Polsterphlox Pomelo Porree
Portulak Prachtkerze Prachtspiere Preiselbeere Primel Prunkwinde Puffbohne Purpurglöckchen Purpurweide Puschkinie
Pyramidenpappel

Quecke Queller Quellkraut Quendel Quinoa Quitte

Radieschen Rainfarn Ranunkel Raps Rapunzel Rauke Raygras Reiherschnabel Reis Reitgras Reneklode Reseda Rettich
Rhabarber Rhododendron Riesenbärenklau Ringelblume Rispengras Rittersporn Rizinus Robinie Roggen Rose Roseneibisch
Rosenkohl Rosenwurz Rosmarin Rosskastanie Rotbuche Rotdorn Roteiche Rotklee Rotkohl Rotkraut Rotschwingel Rübe
Ruchgras Rucola Ruprechtskraut Rutenhirse

Saatmohn Safran Salat Salbei Salomonssiegel Salweide Sandbirke Sanddorn Sandrohr Sanikel Saubohne Sauerampfer
Sauerdorn Sauerkirsche Sauerklee Schachblume Schachbrettblume Schachtelhalm Schafgarbe Schafschwingel Schalotte
Scharbockskraut Schaumkraut Scheinzypresse Schilf Schlafmohn Schlangenlauch Schlauchpflanze Schlehe Schleierkraut
Schlüsselblume Schmetterlingsflieder Schneeball Schneebeere Schneeglöckchen Schneeheide Schnittlauch Schöllkraut
Schönmalve Schusterpalme Schwarzdorn Schwarzerle Schwarzkiefer Schwarzkümmel Schwarzpappel Schwarzwurzel
Schwertlilie Schwingel Seegras Seerose Segge Seidelbast Seifenkraut Sellerie Senf Sesam Silberblatt Silberdistel
Silberpappel Silberweide Silberwurz Sinngrün Skabiose Sockenblume Sojabohne Sommeraster Sommerflieder Sommerlinde
Sommerwurz Sonnenblume Sonnenhut Sonnenröschen Sonnentau Sorghum Spargel Spierstrauch Spinat Spindelstrauch
Spitzahorn Spitzkohl Spitzwegerich Spornblume Springkraut Stachelbeere Stechapfel Stechpalme Steckrübe Steinbrech
Steinklee Sternanis Sternmiere Sternmoos Stiefmütterchen Stieleiche Stockrose Storchschnabel Strandaster
Strandflieder Strandhafer Strandkiefer Strelitzie Strohblume Studentenblume Sumach Sumpfdotterblume
Sumpfkratzdistel Sumpfschwertlilie Sumpfvergissmeinnicht Sumpfzypresse Süßdolde Süßholz Süßkartoffel Süßkirsche

Tabak Tagetes Taglilie Tamarinde Tamariske Tanne Tannenwedel Taro Taubnessel Tausendblatt Tausendgüldenkraut
Tausendschön Teestrauch Teichrose Teichsimse Teufelsabbiss Teufelskralle Thuja Thymian Tigerlilie Tollkirsche
Tomate Tomatillo Tonkabohne Topinambur Traubeneiche Traubenhyazinthe Traubenkirsche Trauerweide Trespe
Trichterwinde Tripmadam Trollblume Trompetenbaum Trompetenblume Tuberose Tulpe Tulpenbaum Tüpfelfarn Türkenbund

Ufersegge Uferwolfstrapp Ulme Urweltmammutbaum Usambaraveilchen

Vanille Vanilleblume Veilchen Venusfliegenfalle Verbene Vergissmeinnicht Vexiernelke Vogelbeere Vogelfuß
Vogelkirsche Vogelknöterich Vogelmiere Vogelwicke

Wacholder Waldgeißbart Waldkiefer Waldmeister Waldrebe Waldsauerklee Waldvögelein Walnuss Wandelröschen Wasabi
Wasserdost Wasserfeder Wasserhahnenfuß Wasserhyazinthe Wasserlinse Wassermelone Wasserminze Wasserpest
Wasserschierling Weberkarde Wegerich Wegwarte Weichsel Weide Weidelgras Weidenröschen Weihnachtsstern Wein
Weinraute Weinrebe Weißbuche Weißdorn Weißkohl Weißtanne Weizen Wermut Wicke Wiesenbärenklau Wiesenfuchsschwanz
Wiesenglockenblume Wiesenkerbel Wiesenklee Wiesenknopf Wiesenkümmel Wiesenmargerite Wiesenplatterbse Wiesenrispe
Wiesensalbei Wiesenschaumkraut Wiesenschwingel Wiesenstorchschnabel Wildrose Winde Windröschen Wintergrün
Winterheckenzwiebel Winterjasmin Winterling Wirsing Wolfsbohne Wolfsmilch Wolfstrapp Wollgras Wollziest Wucherblume
Wunderbaum Wunderblume Wurmfarn Wurzelpetersilie

Yamswurzel Ysop Yucca

Zackenschötchen Zahntrost Zahnwurz Zaubernuss Zaunrübe Zaunwinde Zeder Zichorie Zierapfel Zierkirsche Zierlauch
Ziest Zimmerlinde Zimt Zinnie Zinnkraut Zirbe Zirbelkiefer Zistrose Zitrone Zitronengras Zitronenmelisse
Zitronenverbene Zittergras Zitterpappel Zucchini Zuckerahorn Zuckererbse Zuckerhut Zuckermais Zuckerrohr Zuckerrübe
Zweizahn Zwenke Zwergbirke Zwergkiefer Zwergmispel Zwetschge Zwiebel Zyperngras Zypresse

Blauer_Eisenhut Brennende_Liebe Brennender_Busch Echte_Kamille Echter_Lavendel Echter_Salbei Falscher_Jasmin
Fleißiges_Lieschen Gefleckter_Schierling Gelbe_Rübe Gelber_Enzian Gelber_Fingerhut Gretel_im_Busch Grüne_Bohne Indisches_Springkraut
Japanischer_Ahorn Japanischer_Staudenknöterich Jungfer_im_Grünen Kalifornischer_Mohn Kanadische_Goldrute Kleiner_Wiesenknopf
Kleines_Immergrün Kriechender_Günsel Kriechender_Hahnenfuß Rote_Bete Rote_Johannisbeere Rote_Rübe Rote_Taubnessel Roter_Fingerhut
Roter_Holunder Scharfer_Hahnenfuß Schwarzäugige_Susanne Schwarze_Johannisbeere Schwarzer_Holunder Spanischer_Pfeffer Spanisches_Moos
Tränendes_Herz Türkischer_Mohn Weiße_Seerose Weiße_Taubnessel Wilde_Möhre Wilder_Wein Wolliger_Schneeball
`
};
