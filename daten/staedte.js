// Wortkette – Kategorie „Städte“ (deutsche Namen, Stand 2026-12-18)
// Deutschland, Österreich, Schweiz ausführlich (auch Kleinstädte), Europa und Welt mit den bekannten Städten,
// in deutscher Schreibweise (Mailand, Kopenhagen, Peking). Mehrwortnamen mit _ (Bad_Tölz, Frankfurt_am_Main).
// Namen mit Akzent oder Apostroph (São Paulo, Bogotá) fehlen bewusst: Sie lassen sich nicht in Regelschreibweise tippen.
// Doppelte Namen schaden nicht (werden beim Laden entfernt).
window.WORTLISTEN = window.WORTLISTEN || {};
WORTLISTEN.staedte = {
  name: 'Städte',
  einzahl: 'Stadt',
  ein: 'eine Stadt',
  kein: 'keine Stadt',
  eins: 'eine',
  bekannt: `
Aachen Amsterdam Ankara Athen Augsburg Bamberg Bangkok Barcelona Basel Bayreuth Berlin Bern Bielefeld Bochum Bonn
Boston Braunschweig Bremen Brüssel Budapest Buenos_Aires Bukarest Chemnitz Chicago Coburg Cottbus Dakar Danzig
Darmstadt Delhi Dortmund Dresden Dublin Duisburg Düsseldorf Edinburgh Eisenach Emden Erfurt Erlangen Essen Florenz
Frankfurt Freiburg Fulda Genf Genua Gera Gießen Glasgow Görlitz Goslar Gotha Göttingen Graz Hagen Halle Hamburg
Hameln Hamm Hannover Havanna Heidelberg Heilbronn Helsinki Hildesheim Hongkong Ingolstadt Innsbruck Istanbul Jena
Jerusalem Kairo Karlsruhe Kassel Kempten Kiel Kiew Koblenz Köln Konstanz Kopenhagen Krakau Krefeld Landshut Leipzig
Lima Linz Lissabon London Los_Angeles Lübeck Lüneburg Luzern Madrid Magdeburg Mailand Mainz Mannheim Marburg Marseille
Melbourne Mexiko-Stadt Minsk Moskau München Münster Neapel New_York Nizza Nürnberg Oldenburg Oslo Osnabrück Ottawa
Paderborn Paris Passau Peking Potsdam Prag Regensburg Riga Rio_de_Janeiro Rom Rostock Rotterdam Saarbrücken Salzburg
Schwerin Seoul Siegen Sofia Stockholm Stralsund Stuttgart Sydney Tokio Toronto Trier Tübingen Ulm Venedig Warschau
Weimar Wien Wiesbaden Wismar Wolfsburg Worms Wuppertal Würzburg Zürich Zwickau
`,
  woerter: `
Berlin Hamburg Bremen Bremerhaven

Kiel Lübeck Flensburg Neumünster Norderstedt Elmshorn Pinneberg Wedel Ahrensburg Itzehoe Geesthacht Rendsburg
Reinbek Bad_Oldesloe Schleswig Husum Heide Eckernförde Neustadt_in_Holstein Plön Preetz Eutin Ratzeburg Mölln
Bad_Segeberg Kaltenkirchen Quickborn Uetersen Glückstadt Brunsbüttel Meldorf Niebüll Tönning Friedrichstadt Kappeln
Bad_Schwartau Oldenburg_in_Holstein Fehmarn Lauenburg Schwarzenbek Bargteheide Barmstedt Tornesch Wilster Marne
Garding Bredstedt Wyk

Hannover Braunschweig Oldenburg Osnabrück Wolfsburg Göttingen Salzgitter Hildesheim Delmenhorst Wilhelmshaven
Lüneburg Celle Garbsen Hameln Lingen Langenhagen Nordhorn Wolfenbüttel Goslar Peine Emden Cuxhaven Stade Melle Gifhorn
Neustadt_am_Rübenberge Lehrte Laatzen Buxtehude Aurich Leer Papenburg Meppen Cloppenburg Vechta Verden Achim Nienburg
Uelzen Soltau Walsrode Rotenburg Buchholz Winsen Stadthagen Bückeburg Rinteln Holzminden Northeim Einbeck Osterode
Bad_Harzburg Clausthal-Zellerfeld Seesen Helmstedt Schöningen Königslutter Uslar Duderstadt Bad_Pyrmont Springe
Wunstorf Burgdorf Sehnde Barsinghausen Ronnenberg Hemmingen Pattensen Gehrden Seelze Alfeld Sarstedt Bad_Salzdetfurth
Bad_Gandersheim Herzberg Bad_Lauterberg Wittmund Jever Norden Esens Varel Nordenham Brake Elsfleth Westerstede
Wildeshausen Diepholz Sulingen Syke Bassum Twistringen Quakenbrück Bramsche Georgsmarienhütte Bad_Iburg Damme Lohne
Dinklage Friesoythe Löningen Haselünne Schüttorf Bad_Bentheim Osterholz-Scharmbeck Zeven Bremervörde Otterndorf
Dannenberg Lüchow Hitzacker Wittingen Bad_Bevensen Munster Bergen Schneverdingen Visselhövede Obernkirchen Weener
Borkum Norderney

Köln Düsseldorf Dortmund Essen Duisburg Bochum Wuppertal Bielefeld Bonn Münster Mönchengladbach Gelsenkirchen Aachen
Krefeld Oberhausen Hagen Hamm Herne Mülheim Mülheim_an_der_Ruhr Leverkusen Solingen Neuss Paderborn Bottrop
Recklinghausen Remscheid Bergisch_Gladbach Moers Siegen Gütersloh Witten Iserlohn Düren Ratingen Lünen Marl Velbert
Minden Dorsten Gladbeck Viersen Rheine Troisdorf Castrop-Rauxel Arnsberg Detmold Lüdenscheid Bocholt Dinslaken
Lippstadt Herford Kerpen Unna Grevenbroich Dormagen Herten Bergheim Wesel Sankt_Augustin Hürth Langenfeld Euskirchen
Stolberg Meerbusch Hilden Bad_Salzuflen Gronau Menden Ahlen Hattingen Erftstadt Frechen Bünde Bad_Oeynhausen Lemgo
Kamen Bergkamen Emsdetten Wülfrath Kleve Goch Emmerich Geldern Kevelaer Xanten Kempen Willich Tönisvorst Nettetal
Erkelenz Heinsberg Geilenkirchen Hückelhoven Übach-Palenberg Herzogenrath Alsdorf Würselen Eschweiler Jülich Zülpich
Mechernich Schleiden Monschau Bad_Münstereifel Rheinbach Meckenheim Bornheim Brühl Wesseling Pulheim Bedburg Elsdorf
Königswinter Bad_Honnef Siegburg Hennef Lohmar Overath Wipperfürth Gummersbach Wiehl Bergneustadt Radevormwald
Wermelskirchen Burscheid Leichlingen Monheim Haan Mettmann Erkrath Heiligenhaus Schwelm Gevelsberg Ennepetal
Sprockhövel Wetter Herdecke Schwerte Fröndenberg Werl Soest Geseke Erwitte Warstein Rüthen Brilon Marsberg Winterberg
Medebach Schmallenberg Meschede Sundern Olsberg Attendorn Olpe Lennestadt Plettenberg Altena Werdohl Meinerzhagen
Halver Kierspe Neuenrade Balve Hemer Kreuztal Hilchenbach Netphen Bad_Berleburg Bad_Laasphe Freudenberg Hückeswagen
Rheda-Wiedenbrück Harsewinkel Verl Werther Versmold Borgholzhausen Enger Spenge Vlotho Löhne Porta_Westfalica
Petershagen Espelkamp Lübbecke Preußisch_Oldendorf Rahden Bad_Driburg Brakel Höxter Warburg Beverungen Steinheim
Blomberg Lage Horn-Bad_Meinberg Oerlinghausen Bad_Lippspringe Delbrück Salzkotten Büren Coesfeld Dülmen
Haltern_am_See Lüdinghausen Olfen Selm Werne Datteln Waltrop Oer-Erkenschwick Gescher Stadtlohn Vreden Ahaus Borken
Rhede Isselburg Hamminkeln Voerde Kamp-Lintfort Neukirchen-Vluyn Rheinberg Greven Ibbenbüren Lengerich Tecklenburg
Steinfurt Ochtrup Hörstel Telgte Warendorf Oelde Beckum Ennigerloh Sendenhorst Drensteinfurt Sassenberg Rietberg
Kalkar Rees Straelen Velen Billerbeck Horstmar

Frankfurt Frankfurt_am_Main Wiesbaden Kassel Darmstadt Offenbach Hanau Gießen Marburg Fulda Rüsselsheim Bad_Homburg
Wetzlar Oberursel Rodgau Dreieich Bensheim Hofheim Maintal Langen Neu-Isenburg Limburg Mörfelden-Walldorf Dietzenbach
Bad_Vilbel Viernheim Lampertheim Friedberg Bad_Nauheim Butzbach Gelnhausen Büdingen Schlüchtern Bad_Hersfeld Alsfeld
Lauterbach Eschwege Witzenhausen Hofgeismar Baunatal Korbach Bad_Wildungen Fritzlar Homberg Melsungen
Rotenburg_an_der_Fulda Bebra Heppenheim Lorsch Groß-Gerau Griesheim Weiterstadt Pfungstadt Ober-Ramstadt Dieburg
Babenhausen Seligenstadt Obertshausen Heusenstamm Mühlheim Idstein Taunusstein Eltville Rüdesheim Geisenheim
Oestrich-Winkel Kelkheim Eschborn Bad_Soden Kronberg Königstein Usingen Weilburg Hadamar Herborn Dillenburg Haiger
Biedenkopf Frankenberg Bad_Arolsen Wolfhagen Stadtallendorf Kirchhain Hünfeld Bad_Orb Wächtersbach Steinau Nidda
Schotten Laubach Hungen Lich Grünberg Pohlheim Michelstadt Erbach Bad_König Groß-Umstadt Hattersheim Flörsheim
Hochheim Karben Nidderau Bruchköbel Erlensee Friedrichsdorf

Mainz Ludwigshafen Koblenz Trier Kaiserslautern Worms Neuwied Neustadt_an_der_Weinstraße Speyer Frankenthal
Bad_Kreuznach Landau Pirmasens Zweibrücken Idar-Oberstein Andernach Bingen Ingelheim Mayen Lahnstein
Bad_Neuenahr-Ahrweiler Sinzig Remagen Linz_am_Rhein Boppard Bad_Ems Diez Montabaur Westerburg Hachenburg Altenkirchen
Betzdorf Wissen Germersheim Wörth Kandel Bad_Bergzabern Bad_Dürkheim Grünstadt Eisenberg Kirchheimbolanden Alzey
Nierstein Oppenheim Bad_Sobernheim Kirn Simmern Kastellaun Cochem Zell Traben-Trarbach Bernkastel-Kues Wittlich
Bitburg Prüm Gerolstein Daun Hillesheim Saarburg Konz Hermeskeil Schweich Kusel Landstuhl Ramstein-Miesenbach
Rockenhausen Lauterecken Meisenheim Annweiler Edenkoben Deidesheim Bendorf Vallendar Höhr-Grenzhausen
Ransbach-Baumbach Nassau Braubach Sankt_Goar Oberwesel Bacharach Adenau Bad_Breisig Mendig Polch Münstermaifeld Kaub

Saarbrücken Neunkirchen Homburg Völklingen Sankt_Ingbert Saarlouis Merzig Dillingen Sankt_Wendel Blieskastel Bexbach
Ottweiler Lebach Püttlingen Friedrichsthal Sulzbach

Stuttgart Mannheim Karlsruhe Freiburg Heidelberg Ulm Heilbronn Pforzheim Reutlingen Esslingen Ludwigsburg Tübingen
Villingen-Schwenningen Konstanz Aalen Sindelfingen Schwäbisch_Gmünd Friedrichshafen Offenburg Göppingen Waiblingen
Baden-Baden Böblingen Ravensburg Heidenheim Rastatt Lörrach Leonberg Kehl Singen Weinheim Fellbach Bruchsal Schorndorf
Kornwestheim Bietigheim-Bissingen Sinsheim Lahr Herrenberg Nürtingen Kirchheim_unter_Teck Bad_Mergentheim Crailsheim
Schwäbisch_Hall Öhringen Backnang Ditzingen Ettlingen Bretten Bühl Achern Oberkirch Gaggenau Gernsbach Calw Nagold
Horb Freudenstadt Rottweil Tuttlingen Balingen Albstadt Hechingen Sigmaringen Biberach Ehingen Laupheim Wangen
Leutkirch Isny Bad_Waldsee Weingarten Überlingen Meersburg Markdorf Tettnang Radolfzell Stockach Engen Donaueschingen
Furtwangen Triberg Waldkirch Emmendingen Breisach Müllheim Bad_Krozingen Staufen Titisee-Neustadt Waldshut-Tiengen
Bad_Säckingen Rheinfelden Schopfheim Weil_am_Rhein Todtnau Schwetzingen Hockenheim Wiesloch Walldorf Leimen Eberbach
Mosbach Buchen Wertheim Tauberbischofsheim Bad_Rappenau Eppingen Neckarsulm Weinsberg Lauffen Brackenheim Besigheim
Marbach Vaihingen Mühlacker Bad_Wildbad Neuenbürg Remseck Ostfildern Filderstadt Leinfelden-Echterdingen Wendlingen
Plochingen Metzingen Bad_Urach Münsingen Rottenburg Mössingen Geislingen Eislingen Donzdorf Ellwangen Bopfingen
Giengen Herbrechtingen Blaubeuren Langenau Riedlingen Bad_Saulgau Pfullendorf Meßkirch Gengenbach Haslach Hausach
Wolfach Schiltach Schramberg Oberndorf Sulz Spaichingen Weikersheim Creglingen Künzelsau Murrhardt Welzheim
Winnenden Weinstadt Bad_Friedrichshall Möckmühl

München Nürnberg Augsburg Regensburg Ingolstadt Würzburg Fürth Erlangen Bamberg Bayreuth Landshut Aschaffenburg
Kempten Rosenheim Neu-Ulm Schweinfurt Passau Freising Straubing Dachau Hof Kaufbeuren Memmingen Weiden Amberg Coburg
Ansbach Erding Fürstenfeldbruck Germering Neumarkt Deggendorf Landsberg Kitzingen Lindau Bad_Reichenhall Traunstein
Burghausen Altötting Mühldorf Waldkraiburg Wasserburg Starnberg Weilheim Penzberg Bad_Tölz Geretsried Wolfratshausen
Garmisch-Partenkirchen Füssen Marktoberdorf Sonthofen Immenstadt Mindelheim Günzburg Donauwörth Nördlingen Neuburg
Eichstätt Schwabach Roth Weißenburg Gunzenhausen Dinkelsbühl Rothenburg_ob_der_Tauber Feuchtwangen Herzogenaurach
Höchstadt Forchheim Lauf Hersbruck Pegnitz Kulmbach Kronach Lichtenfels Marktredwitz Selb Wunsiedel Naila Münchberg
Rehau Tirschenreuth Waldsassen Neustadt_an_der_Waldnaab Sulzbach-Rosenberg Schwandorf Burglengenfeld Cham
Furth_im_Wald Bad_Kötzting Regen Zwiesel Grafenau Freyung Vilshofen Pocking Eggenfelden Pfarrkirchen Dingolfing
Landau_an_der_Isar Vilsbiburg Moosburg Mainburg Kelheim Abensberg Neustadt_an_der_Donau Pfaffenhofen Schrobenhausen
Aichach Königsbrunn Bobingen Schwabmünchen Gersthofen Neusäß Krumbach Illertissen Senden Vöhringen Weißenhorn
Ebersberg Grafing Unterschleißheim Garching Puchheim Olching Bad_Aibling Kolbermoor Trostberg Tittmoning Laufen
Freilassing Bad_Wörishofen Buchloe Schongau Ochsenfurt Marktheidenfeld Lohr Karlstadt Gemünden Hammelburg
Bad_Kissingen Bad_Neustadt Bad_Königshofen Haßfurt Gerolzhofen Volkach Iphofen Dettelbach Miltenberg Obernburg
Erlenbach Alzenau Klingenberg Amorbach Bad_Windsheim Neustadt_an_der_Aisch Scheinfeld Uffenheim Zirndorf Oberasbach
Stein Altdorf Dorfen Treuchtlingen Pappenheim Greding Beilngries Berching Parsberg Hemau Velburg Nabburg Pfreimd
Vohenstrauß Grafenwöhr Eschenbach Auerbach Vilseck Hirschau Bogen Plattling Osterhofen Hauzenberg Waldkirchen Viechtach
Rötz Roding Bad_Brückenau Ebern Seßlach Bad_Rodach Neustadt_bei_Coburg Burgkunstadt Weismain Bad_Staffelstein
Hollfeld Ebermannstadt Gräfenberg Waischenfeld Pottenstein Creußen Bad_Berneck Gefrees Helmbrechts Schwarzenbach
Kirchenlamitz Arzberg Mitterteich Kemnath Tegernsee Miesbach

Dresden Leipzig Chemnitz Zwickau Plauen Görlitz Freiberg Bautzen Pirna Freital Radebeul Riesa Meißen Grimma Delitzsch
Döbeln Markkleeberg Limbach-Oberfrohna Hoyerswerda Zittau Glauchau Crimmitschau Werdau Reichenbach Aue
Annaberg-Buchholz Marienberg Stollberg Schwarzenberg Oelsnitz Falkenstein Rodewisch Klingenthal Markneukirchen Adorf
Bad_Elster Oschatz Torgau Eilenburg Wurzen Borna Markranstädt Schkeuditz Taucha Zwenkau Pegau Groitzsch Geithain
Rochlitz Colditz Leisnig Mittweida Hainichen Flöha Zschopau Olbernhau Brand-Erbisdorf Oederan Augustusburg Lößnitz
Thalheim Schneeberg Johanngeorgenstadt Oberwiesenthal Kamenz Radeberg Bischofswerda Pulsnitz Großenhain Coswig
Heidenau Dippoldiswalde Altenberg Sebnitz Neustadt_in_Sachsen Bad_Schandau Weißwasser Niesky Löbau
Ebersbach-Neugersdorf Herrnhut Kirchberg Wilkau-Haßlau Meerane Hohenstein-Ernstthal Lichtenstein Burgstädt Penig
Waldenburg Frohburg Bad_Lausick Naunhof Brandis Dommitzsch Lommatzsch Nossen Roßwein Waldheim Hartha Ostritz

Erfurt Jena Gera Weimar Gotha Nordhausen Eisenach Suhl Mühlhausen Altenburg Ilmenau Saalfeld Rudolstadt Arnstadt
Sonneberg Sömmerda Meiningen Bad_Langensalza Apolda Greiz Zeulenroda-Triebes Schmalkalden Bad_Salzungen
Hildburghausen Leinefelde-Worbis Heiligenstadt Sondershausen Pößneck Schleiz Bad_Lobenstein Bad_Frankenhausen Artern
Stadtroda Kahla Hermsdorf Schmölln Ronneburg Neustadt_an_der_Orla Bad_Berka Blankenhain Bad_Sulza Kölleda Weißensee
Ohrdruf Waltershausen Friedrichroda Tambach-Dietharz Zella-Mehlis Oberhof Schleusingen Themar Bad_Liebenstein Ruhla
Treffurt Creuzburg Dingelstädt Bleicherode Ellrich Ebeleben Lauscha Neuhaus_am_Rennweg Steinach Bad_Blankenburg
Königsee Gräfenthal

Magdeburg Halle Dessau Dessau-Roßlau Wittenberg Lutherstadt_Wittenberg Halberstadt Stendal Weißenfels
Bitterfeld-Wolfen Merseburg Bernburg Naumburg Wernigerode Quedlinburg Schönebeck Zeitz Sangerhausen Köthen
Aschersleben Burg Eisleben Lutherstadt_Eisleben Hettstedt Staßfurt Wanzleben Oschersleben Haldensleben Wolmirstedt
Genthin Tangermünde Havelberg Salzwedel Gardelegen Osterburg Klötze Zerbst Jessen Gräfenhainichen Sandersdorf-Brehna
Zörbig Querfurt Mücheln Leuna Bad_Dürrenberg Freyburg Laucha Hohenmölsen Lützen Allstedt Arnstein Mansfeld Gerbstedt
Thale Blankenburg Ilsenburg Harzgerode Ballenstedt Seeland Egeln Calbe Barby Gommern Möckern Kalbe Arendsee Bismark

Potsdam Cottbus Brandenburg_an_der_Havel Frankfurt_an_der_Oder Oranienburg Falkensee Bernau Eberswalde
Königs_Wusterhausen Fürstenwalde Schwedt Senftenberg Neuruppin Strausberg Ludwigsfelde Hennigsdorf Teltow Werder
Rathenow Luckenwalde Eisenhüttenstadt Spremberg Forst Guben Lübben Lübbenau Finsterwalde Bad_Liebenwerda Elsterwerda
Lauchhammer Jüterbog Zossen Beelitz Bad_Belzig Nauen Premnitz Wittenberge Perleberg Pritzwalk Wittstock Kyritz Templin
Prenzlau Angermünde Seelow Müncheberg Erkner Beeskow Storkow Calau Vetschau Wildau Velten Hohen_Neuendorf Zehdenick
Gransee Fürstenberg Rheinsberg Lindow Mittenwalde Trebbin Baruth Dahme Luckau Doberlug-Kirchhain Mühlberg Ortrand
Ruhland Großräschen Drebkau Peitz Welzow Bad_Freienwalde Wriezen Oderberg Joachimsthal Biesenthal Liebenwalde Kremmen

Rostock Schwerin Neubrandenburg Stralsund Greifswald Wismar Güstrow Waren Neustrelitz Parchim Ludwigslust Hagenow
Boizenburg Grevesmühlen Bad_Doberan Kühlungsborn Ribnitz-Damgarten Barth Bergen_auf_Rügen Sassnitz Putbus Wolgast
Anklam Pasewalk Ueckermünde Torgelow Demmin Teterow Malchin Bützow Sternberg Crivitz Plau_am_See Malchow Röbel
Neustadt-Glewe Grabow Lübz Goldberg Penzlin Friedland Woldegk Strasburg Altentreptow Loitz Grimmen Tribsees
Richtenberg Usedom Gnoien Tessin Laage Schwaan Kröpelin Rerik Neukloster Warin Rehna Gadebusch Wittenburg Zarrentin
Lübtheen Dömitz Mirow Wesenberg

Wien Graz Linz Salzburg Innsbruck Klagenfurt Villach Wels Sankt_Pölten Dornbirn Wiener_Neustadt Steyr Feldkirch
Bregenz Leonding Klosterneuburg Baden Wolfsberg Leoben Krems Traun Amstetten Kapfenberg Mödling Hallein Kufstein
Traiskirchen Schwechat Braunau Stockerau Saalfelden Tulln Ansfelden Hohenems Ternitz Feldbach Bludenz Bad_Ischl
Eisenstadt Hall_in_Tirol Schwaz Wörgl Lienz Kitzbühel Imst Landeck Gmunden Vöcklabruck Ried Schärding Freistadt Enns
Bad_Hall Zwettl Horn Hollabrunn Mistelbach Gänserndorf Bruck_an_der_Mur Bruck_an_der_Leitha Berndorf Bad_Vöslau Melk
Ybbs Waidhofen Scheibbs Mürzzuschlag Judenburg Knittelfeld Liezen Leibnitz Weiz Gleisdorf Hartberg Fürstenfeld
Deutschlandsberg Voitsberg Köflach Bad_Radkersburg Mattersburg Neusiedl_am_See Oberwart Güssing Jennersdorf Rust
Sankt_Veit Feldkirchen Völkermarkt Sankt_Andrä Hermagor Spittal_an_der_Drau Radstadt Bischofshofen Zell_am_See
Mittersill Seekirchen Bad_Aussee Schladming Rottenmann Trieben Eisenerz Mariazell Gmünd Laa_an_der_Thaya Retz
Poysdorf Wolkersdorf Korneuburg Groß-Enzersdorf Fischamend Hainburg Pressbaum Purkersdorf Neulengbach Herzogenburg
Traismauer Mautern Dürnstein Pöchlarn

Zürich Genf Basel Bern Lausanne Winterthur Luzern Sankt_Gallen Lugano Biel Thun La_Chaux-de-Fonds Schaffhausen Chur
Uster Sitten Neuenburg Zug Rapperswil-Jona Dübendorf Montreux Dietikon Frauenfeld Wetzikon Wädenswil Aarau Bellinzona
Locarno Kreuzlingen Olten Solothurn Wil Grenchen Langenthal Bülach Kloten Opfikon Wallisellen Illnau-Effretikon
Adliswil Schlieren Arbon Rorschach Gossau Brig Visp Siders Martigny Monthey Delsberg Pruntrut Liestal Brugg Zofingen
Lenzburg Bremgarten Sursee Willisau Schwyz Glarus Steckborn Diessenhofen Stein_am_Rhein Bischofszell Weinfelden
Amriswil Altstätten Buchs Lichtensteig Murten Laupen Erlach Nidau Aarberg Huttwil Unterseen Vaduz

Amsterdam Rotterdam Den_Haag Utrecht Eindhoven Maastricht Groningen Antwerpen Brüssel Gent Brügge Lüttich Löwen Namur
Luxemburg Paris Marseille Lyon Toulouse Nizza Nantes Straßburg Montpellier Bordeaux Lille Rennes Reims Le_Havre Toulon
Grenoble Dijon Angers Avignon Cannes Calais Metz Nancy Colmar Versailles Rouen Caen Brest Lourdes Ajaccio London
Birmingham Manchester Liverpool Leeds Sheffield Bristol Newcastle Nottingham Leicester Coventry Bradford Cardiff
Belfast Glasgow Edinburgh Aberdeen Dundee Oxford Cambridge Brighton Southampton Portsmouth Plymouth York Bath
Canterbury Dover Dublin Cork Limerick Galway Madrid Barcelona Valencia Sevilla Saragossa Bilbao Granada Toledo
Salamanca Pamplona Palma Alicante Murcia Lissabon Porto Coimbra Faro Rom Mailand Neapel Turin Palermo Genua Bologna
Florenz Venedig Verona Bari Catania Messina Triest Padua Brescia Parma Modena Pisa Siena Perugia Rimini Ancona Bozen
Meran Trient Como Bergamo Ravenna Syrakus Cagliari Athen Thessaloniki Patras Heraklion Piräus Istanbul Ankara Izmir
Antalya Bursa Konya Adana Prag Brünn Pilsen Ostrau Budweis Karlsbad Marienbad Olmütz Pressburg Bratislava Kaschau
Budapest Debrecen Szeged Warschau Krakau Breslau Posen Danzig Stettin Gdingen Zoppot Kattowitz Lublin Thorn Bromberg
Allenstein Oppeln Gleiwitz Königsberg Kaliningrad Moskau Sankt_Petersburg Nowosibirsk Jekaterinburg Kasan Samara
Wolgograd Rostow Sotschi Murmansk Wladiwostok Irkutsk Omsk Perm Kiew Charkiw Odessa Lemberg Dnipro Minsk Riga Tallinn
Vilnius Wilna Kaunas Memel Helsinki Turku Tampere Stockholm Göteborg Malmö Uppsala Kiruna Oslo Trondheim Stavanger
Kopenhagen Aarhus Odense Aalborg Reykjavik Bukarest Klausenburg Hermannstadt Kronstadt Temeswar Konstanza Sofia
Plowdiw Warna Belgrad Novi_Sad Zagreb Split Dubrovnik Rijeka Pula Zadar Laibach Ljubljana Sarajevo Mostar Skopje
Tirana Podgorica Valletta Nikosia

Kairo Alexandria Luxor Assuan Tunis Algier Oran Casablanca Rabat Marrakesch Tanger Tripolis Bengasi Khartum
Addis_Abeba Nairobi Mombasa Daressalam Kampala Kigali Kinshasa Lagos Abuja Accra Dakar Bamako Timbuktu Niamey Luanda
Windhuk Johannesburg Kapstadt Durban Pretoria Harare Lusaka Maputo Antananarivo Mogadischu Dschidda Riad Mekka Medina
Dubai Abu_Dhabi Doha Maskat Bagdad Basra Mossul Teheran Isfahan Schiras Täbris Damaskus Aleppo Beirut Amman Jerusalem
Tel_Aviv Haifa Bethlehem Nazareth Gaza Eriwan Tiflis Baku Taschkent Samarkand Buchara Almaty Astana Bischkek Kabul
Islamabad Karatschi Lahore Delhi Neu-Delhi Mumbai Bombay Kalkutta Madras Chennai Bangalore Hyderabad Agra Varanasi
Jaipur Kathmandu Dhaka Colombo Rangun Bangkok Pattaya Phuket Hanoi Saigon Ho-Chi-Minh-Stadt Phnom_Penh Vientiane
Kuala_Lumpur Singapur Jakarta Manila Peking Schanghai Hongkong Kanton Shenzhen Wuhan Nanking Chengdu Xian Lhasa Macau
Taipeh Seoul Pjöngjang Busan Tokio Osaka Kyoto Yokohama Nagoya Kobe Sapporo Hiroshima Nagasaki Ulan-Bator Sydney
Melbourne Brisbane Perth Adelaide Canberra Darwin Hobart Auckland Wellington Christchurch New_York Washington Boston
Chicago Los_Angeles San_Francisco Seattle Miami Atlanta Houston Dallas Detroit Philadelphia Denver Phoenix Las_Vegas
New_Orleans San_Diego Baltimore Pittsburgh Cleveland Memphis Nashville Orlando Honolulu Anchorage Portland Minneapolis
Milwaukee Salt_Lake_City Austin Toronto Montreal Vancouver Ottawa Quebec Calgary Winnipeg Halifax Mexiko-Stadt
Acapulco Guadalajara Monterrey Havanna Kingston Panama-Stadt Caracas Lima Cusco Quito La_Paz Santiago Valparaiso
Buenos_Aires Montevideo Rio_de_Janeiro Salvador Manaus Recife Fortaleza Porto_Alegre Curitiba Ypern Yangon Yogyakarta Yamoussoukro
`,
};
