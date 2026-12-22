// Wortkette – Kategorie „Tiere“ (deutsche Tiernamen, Stand 2026-12-18)
// Ein Wort je Leerraum, Großschreibung wie im Deutschen. Bindestrich erlaubt (Orang-Utan), Mehrwortnamen mit _ statt Leerzeichen
// (Tränendes_Herz); sie stehen gesammelt am Ende der Liste.
// Bewusst NICHT enthalten: Sammelbegriffe wie Tier, Vogel, Fisch, Insekt, Reptil (im Spiel lernbar).
// Neue Wörter einfach an passender Stelle ergänzen; Dubletten schaden nicht (werden beim Laden entfernt).
window.WORTLISTEN = window.WORTLISTEN || {};
WORTLISTEN.tiere = {
  name: 'Tiere',
  einzahl: 'Tier',
  ein: 'ein Tier',
  kein: 'kein Tier',
  eins: 'eins',
  // Bekannte Tiere: Der Computer auf „leicht“ nimmt nur diese, Tipps schlagen sie zuerst vor.
  bekannt: `
Aal Adler Affe Alligator Alpaka Ameise Ameisenbär Amsel Antilope Ara Assel Auster
Bär Barsch Biber Biene Bison Blaumeise Blauwal Blindschleiche Bock Braunbär Bremse Buchfink Büffel Buntspecht Bussard
Chamäleon Chinchilla Collie
Dachs Dackel Dalmatiner Damhirsch Delfin Dingo Dohle Dorsch Drossel Dromedar
Eber Eichhörnchen Eidechse Eisbär Eisvogel Elch Elefant Elster Emu Ente Erdmännchen Erpel Esel Eule
Falke Fasan Faultier Feldhase Feldmaus Fischotter Flamingo Fledermaus Fliege Floh Flusspferd Forelle Frettchen Frosch Fuchs
Gans Gazelle Gecko Geier Gepard Gibbon Giraffe Glühwürmchen Gnu Goldfisch Goldhamster Gorilla Grashüpfer Grille Grizzly Gürteltier Guppy
Habicht Hahn Hai Hamster Hase Hecht Heuschrecke Hering Hirsch Hornisse Huhn Hummel Hummer Hund Hyäne
Ibis Igel Iltis Impala
Jaguar
Kabeljau Kakadu Kamel Känguru Kaninchen Karpfen Kater Katze Kiwi Koala Kobra Kolibri Kondor Kormoran Krabbe Krake Kranich Krebs Krokodil Kröte Kuckuck Kuh
Lachs Lama Laubfrosch Laus Lemming Leopard Lerche Libelle Löwe Luchs Lurch
Made Maikäfer Makrele Marder Marienkäfer Maulwurf Maus Meerschweinchen Meise Milbe Möwe Molch Mops Motte Mücke Murmeltier Muschel
Nachtigall Nashorn Nasenbär Natter Nerz Nilpferd
Ochse Okapi Oktopus Opossum Orang-Utan Orca Otter Ozelot
Panda Panther Papagei Pavian Pelikan Pfau Pferd Pinguin Piranha Pony Pudel Puma Pute Python
Qualle
Rabe Ratte Raupe Rebhuhn Regenwurm Reh Reiher Rentier Rind Robbe Rochen Rotkehlchen
Salamander Sardine Schaf Schakal Schildkröte Schimpanse Schlange Schmetterling Schnabeltier Schnecke Schwalbe Schwan
Schwein Seehund Seelöwe Seepferdchen Seestern Siebenschläfer Skorpion Spatz Specht Spinne Spitzmaus Stachelschwein Star
Steinbock Stier Stinktier Storch Strauß Stute
Tapir Tarantel Taube Termite Thunfisch Tiger Tintenfisch Truthahn Tukan
Uhu Unke
Vielfraß Viper Vogelspinne
Wal Walross Wanze Waran Waschbär Wels Wespe Wiesel Wildschwein Wolf Wombat Wurm
Yak
Zander Zaunkönig Zebra Zebu Zecke Ziege Ziesel Zitronenfalter Zobel
`,
  woerter: `
Aal Aalmutter Aalquappe Aasgeier Aaskäfer Aaskrähe Abendpfauenauge Abendsegler Abgottschlange Achatschnecke
Ackerhummel Ackerschnecke Adeliepinguin Adler Adlerbussard Adlerrochen Admiral Affe Afghane Aga Agakröte Agame
Aguti Akita Aland Albatros Alk Alligator Alpaka Alpenbraunelle Alpendohle Alpenkrähe Alpenmolch
Alpenmurmeltier Alpensalamander Alpenschneehuhn Alpensegler Alpensteinbock Alpenstrandläufer Amazonasdelfin
Amazone Ameise Ameisenbär Ameisenigel Ameisenjungfer Ameisenlöwe Ammenhai Ammer Amsel Amurleopard Amurtiger
Anakonda Anchovis Anemonenfisch Angorakatze Anglerfisch Anoa Anoli Antennenwels Antilope Apfelschnecke
Apfelwickler Apollofalter Ara Araber Arapaima Argali Arktisfuchs Assel Äsche Äskulapnatter Aspisviper
Atlasfalter Auerhahn Auerhuhn Auerochse Aurorafalter Auster Austernfischer Axishirsch Axolotl Azurjungfer

Bachflohkrebs Bachforelle Bachneunauge Bachschmerle Bachstelze Badeschwamm Bandikut Bandwurm Banteng Bär
Barasingha Barbe Bänderschnecke Bärenkrebs Bärenrobbe Bärenspinner Bärtierchen Baribal Barrakuda Barsch
Bartagame Bartenwal Bartfledermaus Bartgeier Bartkauz Bartmeise Bartrobbe Basilisk Basstölpel Baumfalke
Baumkänguru Baumläufer Baummarder Baumpieper Baumpython Baumschläfer Baumstachler Baumsteigerfrosch Beagle
Bechsteinfledermaus Beilfisch Bekassine Beluga Bengalkatze Beo Berberaffe Bergeidechse Bergente Bergfink
Bergmolch Bergpieper Bergzebra Bernhardiner Bettwanze Beutelmarder Beutelmaus Beutelmeise Beutelratte
Beutelteufel Beutelwolf Bezoarziege Biber Biene Bienenfresser Bilch Binturong Birkenspanner Birkenzeisig
Birkhuhn Bisamratte Bison Bitterling Blässgans Blässhuhn Blattkäfer Blattlaus Blattschneiderameise
Blattwespe Bläuling Blaufelchen Blauhai Blaukehlchen Blaumeise Blaumerle Blauracke Blauschaf Blauwal
Blauzungenskink Blindschlange Blindschleiche Blindwühle Blutbär Blutegel Bluthänfling Bluthund Boa Bobtail
Bock Bockkäfer Bohrmuschel Bongo Bonito Bonobo Borkenkäfer Borstenwurm Boxer Brachpieper Brachschwalbe
Brachvogel Brandgans Brandmaus Brandseeschwalbe Brasse Brassen Braunbär Braunkehlchen Brautente
Breitflügelfledermaus Breitmaulnashorn Bremse Brieftaube Brillenbär Brillenkaiman Brillenpinguin
Brillenschlange Brotkäfer Bruchwasserläufer Brückenechse Brüllaffe Buchdrucker Buchfink Buchsbaumzünsler
Buckelwal Büffel Bulldogge Bulle Bullterrier Buntbarsch Buntspecht Buschbock Buschhund Buschmeister
Buschschwein Bussard Butterfisch

Capybara Chamäleon Chihuahua Chinchilla Clownfisch Cockerspaniel Collie Corgi

Dachs Dachshund Dackel Dalmatiner Damhirsch Dasselfliege Davidshirsch Degu Delfin Delphin Desman Diamantfasan
Dickhornschaf Dickkopffalter Dikdik Dingo Diskus Distelfalter Döbel Dobermann Dogge Dohle Doktorfisch
Dompfaff Doppelschnepfe Dorngrasmücke Dornhai Dornschwanzagame Dornteufel Dorsch Dosenschildkröte
Dreizehenmöwe Dreizehenspecht Drill Dromedar Drongo Drossel Drosselrohrsänger Drückerfisch Dschelada Ducker
Dugong Dukatenfalter Dungkäfer

Eber Edelfalter Edelkrebs Edelmarder Eichelhäher Eichenprozessionsspinner Eichenwickler Eichhörnchen Eidechse
Eiderente Einsiedlerkrebs Eintagsfliege Eisbär Eisente Eisfuchs Eismöwe Eissturmvogel Eistaucher Eisvogel
Elch Elefant Elefantenrobbe Elefantenspitzmaus Elenantilope Eleonorenfalke Elritze Elster Emu Engelhai
Engerling Ente Entenmuschel Erdferkel Erdhörnchen Erdhummel Erdkröte Erdmaus Erdmännchen Erdwolf Erlenzeisig
Erpel Esel Eselspinguin Etruskerspitzmaus Eule
Edelkoralle Edelpapagei Eichenbock Eichenschrecke Eichenzipfelfalter Eidechsennatter Eilseeschwalbe Einhornfisch
Eisfisch Elchhund Elefantenfisch Elefantenschildkröte Elfenblauvogel Elfenkauz Engelfisch Entenwal Entlebucher
Erdeule Erdfloh Erdkuckuck Erdsittich Erdspecht Eremit Erlenblattkäfer Ernteameise Eskimobrachvogel Eulenfalter
Eulenschwalm Eurasier

Fadenmolch Fadenwurm Falbkatze Falke Falterfisch Fangschreckenkrebs Fasan Färse Faultier Feldgrille Feldhamster
Feldhase Feldlerche Feldmaus Feldschwirl Feldsperling Feldspitzmaus Feldwespe Felsenpinguin Felsenschwalbe
Felsentaube Fennek Ferkel Fetzenfisch Feuerfalter Feuerfisch Feuerqualle Feuersalamander Feuerwanze
Fichtenkreuzschnabel Fingertier Fink Finnwal Fischadler Fischkatze Fischotter Fischreiher Fitis Flamingo
Fledermaus Fliege Fliegenschnäpper Floh Flohkrebs Florfliege Flughörnchen Flughund Flugfisch Flugfrosch
Flunder Flussbarsch Flussdelfin Flusskrebs Flussneunauge Flussperlmuschel Flusspferd Flussregenpfeifer
Flussseeschwalbe Flussuferläufer Fohlen Forelle Fossa Foxterrier Fransenfledermaus Fregattvogel Frettchen
Friese Frosch Frostspanner Fuchs Fuchshai Fuchskusu

Gabelbock Gabunviper Galago Galapagospinguin Gämse Gangesdelfin Gans Gänsegeier Gänsesäger Garnele
Gartenbaumläufer Gartengrasmücke Gartenrotschwanz Gartenschläfer Gartenspitzmaus Gaur Gavial Gazelle
Gebirgsstelze Geburtshelferkröte Gecko Geier Geierschildkröte Geiß Gelbaugenpinguin Gelbbauchunke
Gelbhalsmaus Gelbrandkäfer Gelbspötter Gepard Gerenuk Gerfalke Gespenstschrecke Gibbon Giebel Ginsterkatze
Gimpel Giraffe Girlitz Glasfrosch Glattbutt Glattnatter Glattwal Gleithörnchen Gleitaar Glühwürmchen Gnu
Gockel Goldammer Goldfisch Goldhähnchen Goldhamster Goldkatze Goldlaufkäfer Goldmull Goldregenpfeifer
Goldschakal Goldwespe Goliathfrosch Gorilla Gottesanbeterin Grabwespe Grantgazelle Grasfrosch Grashüpfer
Grasmücke Grauammer Graufuchs Graugans Grauhörnchen Graupapagei Graureiher Grauschnäpper Grauspecht Grauwal
Grevyzebra Greyhound Grille Grindwal Grizzly Grizzlybär Grönlandwal Groppe Großtrappe Grottenolm Gründling
Grundel Grünfink Grünschenkel Grünspecht Gryllteiste Guanako Guereza Guppy Gürteltier

Habicht Habichtsadler Habichtskauz Haflinger Hahn Hai Halbesel Halsbandschnäpper Halsbandsittich Hamster
Hammerhai Hammerkopf Hänfling Hängebauchschwein Harpyie Hase Hasel Haselhuhn Haselmaus Haubenlerche
Haubenmeise Haubentaucher Hauhechelbläuling Hauskatze Hausmaus Hausratte Hausrotschwanz Hausschwein
Haussperling Hausspitzmaus Hausstaubmilbe Heckenbraunelle Heckrind Hecht Heidelerche Heidelibelle
Heidschnucke Heilbutt Heimchen Heldbock Helmkasuar Hengst Henne Hering Heringshai Heringsmöwe Hermelin
Herzmuschel Heupferd Heuschrecke Hirsch Hirscheber Hirschkäfer Hirschziegenantilope Höckerschwan Hohltaube Hokko
Holzbiene Holzbock Holzwespe Holzwurm Honigbiene Honigdachs Hornfrosch Hornhecht Hornisse Hornrabe Hornviper
Hovawart Huchen Hufeisennase Hufeisennatter Huhn Humboldtpinguin Hummel Hummer Hund Hundertfüßer Hundshai
Hüpferling Husarenaffe Husky Hyäne Hyänenhund Hyazinthara

Ibis Ibisschnabel Ichneumon Igel Igelfisch Igelwurm Iltis Imme Impala Indigonatter Indri Inkatäubchen Inlandtaipan
Irbis Isabellspinner Islandmuschel Islandpferd

Jagdspinne Jaguar Jaguarundi Jak Jakobsmuschel Javanashorn Javaneraffe Jägerliest Junikäfer Jungfernkranich

Kabeljau Kaffernbüffel Kaiman Kaiseradler Kaiserfisch Kaisermantel Kaiserpinguin Kaisertamarin Kakadu
Kakapo Kakerlake Kalb Kalmar Kamel Kamelhalsfliege Kammmolch Kampffisch Kampfläufer Kanadagans
Kanarienvogel Känguru Kaninchen Kaninchennasenbeutler Kantschil Kapuzineraffe Karakal Karausche
Karettschildkröte Karpfen Kartäuser Kartoffelkäfer Kasuar Kater Katta Katze Katzenbär Katzenfrett Katzenhai
Kaulbarsch Kaulquappe Kauz Kea Kegelrobbe Kegelschnecke Keiljungfer Kellerassel Kernbeißer Kiang Kiebitz
Kiebitzregenpfeifer Kitfuchs Kiwi Klammeraffe Klappergrasmücke Klapperschlange Klappmütze Kleiber
Kleidermotte Kleinabendsegler Kleinspecht Kliesche Klippschliefer Klippspringer Knäkente Knoblauchkröte
Knurrhahn Knutt Koala Kobra Koboldmaki Köcherfliege Kodiakbär Kofferfisch Köhler Kohlmeise Kohlweißling Koi
Kojote Kokoskrebs Kolbenente Kolbenwasserkäfer Kolibri Kolkrabe Komodowaran Kompassqualle Kondor Königsgeier
Königskobra Königskrabbe Königslibelle Königsnatter Königspinguin Königspython Koralle Kormoran Kornkäfer
Kornnatter Kornweihe Korsak Kragenbär Kragenechse Krabbe Krabbenfresser Krabbenspinne Krabbentaucher Krähe
Krähenscharbe Krake Krallenaffe Krallenfrosch Kranich Krebs Kreuzkröte Kreuzotter Kreuzschnabel Kreuzspinne
Krickente Krill Krokodil Kronenkranich Kröte Krustenechse Kuckuck Kudu Kugelassel Kugelfisch Kuh Kuhantilope
Kuhreiher Küken Kupferstecher Kurzkopfgleitbeutler Kurzschnabelgans Kusu Küstenseeschwalbe

Labrador Lachmöwe Lachs Lachseeschwalbe Lachtaube Lama Lamm Landschildkröte Langohr Langur Languste
Lannerfalke Lanzenotter Lappentaucher Laternenfisch Laubenvogel Laubfrosch Laubheuschrecke Laubsänger
Laufente Laufkäfer Laus Lebensmittelmotte Lederschildkröte Leguan Leierantilope Leierschwanz
Leistenkrokodil Lemming Lemur Leng Leonberger Leopard Leopardgecko Lerche Leuchtkäfer Libelle Ligusterschwärmer
Linsang Lipizzaner Lippenbär Lippfisch Lisztaffe Lodde Löffelente Löffelhund Löffler Lori Loris Löwe
Löwenäffchen Luchs Lumb Lumme Lumpfisch Lungenfisch Lurch

Made Magellanpinguin Maikäfer Makak Makohai Makrele Makrelenhecht Malaienbär Malteser Mamba Mammut Manati
Mandarinente Mandrill Manguste Mantarochen Mantelmöwe Mantelpavian Manul Mara Marabu Marder Marderhund
Margay Marienkäfer Markhor Mastodon Mauerassel Mauerbiene Mauereidechse Mauersegler Maulesel Maultier
Maultierhirsch Maulwurf Maulwurfsgrille Maus Mäusebussard Mausmaki Mausohr Mauswiesel Meeräsche Meerechse
Meerforelle Meerkatze Meerneunauge Meerschweinchen Mehlkäfer Mehlschwalbe Mehlwurm Meise Merinoschaf Merlin
Miesmuschel Milan Milbe Mink Misteldrossel Mistkäfer Mittelsäger Mittelspecht Moderlieschen Molch Molly
Mönchsgeier Mönchsgrasmücke Mönchsrobbe Mönchssittich Mondfisch Moorente Moorfrosch Moorschneehuhn Mops
Mopsfledermaus Mornellregenpfeifer Mosaikjungfer Moschusbock Moschusente Moschusochse Moschustier Moskito
Motte Möwe Mücke Mückenfledermaus Mufflon Mungo Muntjak Muräne Murmeltier Muschel Mustang

Nachtaffe Nachtfalter Nachtigall Nachtpfauenauge Nachtreiher Nachtschwalbe Nacktmull Nacktschnecke Nandu
Napfschnecke Narwal Nase Nasenaffe Nasenbär Nashorn Nashornkäfer Nashornvogel Natter Nautilus Nebelkrähe
Nebelparder Neonsalmler Nerz Netzpython Neufundländer Neunauge Neuntöter Nilgans Nilgau Nilhecht Nilkrokodil
Nilpferd Nilwaran Nimmersatt Nonne Nonnengans Nordseekrabbe Noriker Numbat Nutria Nyala Nymphensittich

Ochse Ochsenfrosch Odinshühnchen Ohrenlerche Ohrenqualle Ohrenrobbe Ohrentaucher Ohrwurm Okapi Oktopus Ölkäfer
Ohrenfasan Ohrengeier Olm Onager Opossum Orang-Utan Orca Orfe Orpheusgrasmücke Ortolan Oryx Oryxantilope Otter
Otterspitzmaus Ozelot

Paka Pampashase Panda Pandabär Pantoffeltierchen Panther Panzernashorn Panzerwels Papagei Papageifisch
Papageitaucher Paradiesvogel Pardelluchs Pavian Pekari Pekinese Pelikan Pelzrobbe Perlboot Perleidechse
Perlhuhn Perserkatze Petermännchen Pfau Pfauenauge Pfeifente Pfeifhase Pfeilgiftfrosch Pfeilschwanzkrebs
Pferd Pferdeantilope Pfuhlschnepfe Pilgermuschel Pillendreher Pinguin Pinseläffchen Pinselohrschwein Pinscher
Piranha Pirol Platy Plattbauch Plattwurm Plumplori Pointer Polarbär Polarfuchs Polarhase Pollack Polyp Pony
Posthornschnecke Pottwal Prachtkäfer Prachtlibelle Prachttaucher Präriehund Przewalskipferd Pudel Pudu
Puffotter Puma Puppenräuber Purpurhuhn Purpurreiher Purpurschnecke Pute Puter Putzerfisch Python

Quagga Qualle Quappe Quastenflosser Quetzal Quokka Quoll

Rabe Rabenkrähe Rallenreiher Ralle Rapfen Rappenantilope Rapsglanzkäfer Ratte Raubmöwe Raubseeschwalbe
Raubwürger Rauchschwalbe Raufußbussard Raufußkauz Rauhaardackel Rauhautfledermaus Raupe Rebhuhn
Regenbogenforelle Regenbrachvogel Regenpfeifer Regenwurm Reh Reiher Reiherente Ren Rennkuckuck Rennmaus
Rentier Retriever Rhesusaffe Riedbock Riesenalk Riesengürteltier Riesenhai Riesenkalmar Riesenkänguru
Riesenmuschel Riesenotter Riesenpanda Riesensalamander Riesenschildkröte Riesenwaldschwein Rind Ringdrossel
Ringelgans Ringelnatter Ringelrobbe Ringeltaube Robbe Rochen Rohrammer Rohrdommel Rohrsänger Rohrweihe
Rollassel Röhrenwurm Rosakakadu Rosenkäfer Rosenstar Rostgans Rostkatze Rotauge Rotbarsch Rotbauchunke
Rotdrossel Rötelfalke Rötelmaus Rotfeder Rotfuchs Rotfußfalke Rothalsgans Rothalstaucher Rothirsch Rothuhn
Rothund Rotkehlchen Rotkopfwürger Rotluchs Rotmilan Rotschenkel Rottweiler Rotzunge Rückenschwimmer Ruderente
Rundkopfdelfin Rüsselkäfer Rüsselspringer

Saatgans Saatkrähe Säbelantilope Säbelschnäbler Säbelzahntiger Saibling Saiga Saki Sakerfalke Salamander
Salm Sambar Samtente Sandaal Sandbiene Sanderling Sandkatze Sandlaufkäfer Sandotter Sandregenpfeifer
Sardelle Sardine Sattelrobbe Sau Schabe Schabrackenhyäne Schabrackenschakal Schabrackentapir Schachbrettfalter
Schaf Schäferhund Schafstelze Schakal Schellente Schelladler Schellfisch Scheltopusik Schermaus Schiffsbohrwurm
Schildkröte Schildlaus Schillerfalter Schimpanse Schlammpeitzger Schlammspringer Schlange Schlangenadler
Schlangenhalsvogel Schlangenstern Schleichkatze Schleie Schleiereule Schleierschwanz Schlingnatter
Schlitzrüssler Schlupfwespe Schmeißfliege Schmerle Schmetterling Schmuckschildkröte Schmutzgeier Schnabeltier
Schnabelwal Schnake Schnappschildkröte Schnatterente Schnauzer Schnecke Schneeammer Schneeeule Schneefink
Schneegans Schneehase Schneehuhn Schneeleopard Schneeziege Schnellkäfer Schnepfe Schnirkelschnecke Scholle
Schreiadler Schuhschnabel Schuppentier Schützenfisch Schwalbe Schwalbenschwanz Schwammspinner Schwan
Schwanzmeise Schwarzbär Schwarzdrossel Schwarzhalstaucher Schwarzkehlchen Schwarzkopfmöwe Schwarzmilan
Schwarzmundgrundel Schwarzspecht Schwarzstirnwürger Schwarzstorch Schwebfliege Schwein Schweinswal
Schwertfisch Schwertmuschel Schwertträger Schwertwal Seeadler Seeanemone Seebär Seeelefant Seefrosch Seegurke
Seehase Seehecht Seehund Seeigel Seekuh Seelachs Seeleopard Seelilie Seelöwe Seenadel Seeohr Seeotter
Seepferdchen Seepocke Seeregenpfeifer Seeschlange Seeschwalbe Seeskorpion Seestern Seeteufel Seewespe Seewolf
Seezunge Segelfalter Seidenäffchen Seidenhuhn Seidenraupe Seidenreiher Seidenschwanz Seidenspinner Seiwal
Sekretär Sekretärvogel Sepia Serval Setter Shetlandpony Siamang Siamkatze Sichelstrandläufer Sichler
Siebenschläfer Sifaka Signalkrebs Sikahirsch Silberfischchen Silberfuchs Silbermöwe Silberreiher Singdrossel
Singschwan Sitatunga Skalar Skink Skolopender Skorpion Skorpionsfisch Skorpionsfliege Skua Skunk
Smaragdeidechse Smaragdlibelle Sommergoldhähnchen Sonnenbär Sonnenbarsch Spaniel Spatz Specht Speckkäfer
Sperber Sperbereule Sperling Sperlingskauz Spießbock Spießente Spinne Spitz Spitzhörnchen Spitzmaulnashorn
Spitzmaus Spitzschlammschnecke Spornammer Springaffe Springbock Springfrosch Springmaus Springspinne Sprosser
Sprotte Spulwurm Stabheuschrecke Stabwanze Stachelrochen Stachelschwein Stadttaube Star Stechmücke Steinadler
Steinbeißer Steinbock Steinbutt Steinfisch Steinfliege Steinhuhn Steinhummel Steinkauz Steinläufer
Steinmarder Steinrötel Steinschmätzer Steinwälzer Stelzenläufer Steppenfuchs Steppenweihe Steppenzebra
Sterntaucher Stichling Stieglitz Stier Stint Stinktier Stockente Stör Storch Strandkrabbe Strandschnecke
Strauß Streifenhörnchen Streifenhyäne Strumpfbandnatter Stubenfliege Stummelaffe Sturmmöwe Sturmschwalbe
Sturmvogel Stute Sumatranashorn Sumpfbiber Sumpfmeise Sumpfohreule Sumpfschildkröte Suppenschildkröte
Surikate Süßwasserpolyp

Tafelente Taggecko Tagpfauenauge Tahr Taipan Takin Tamandua Tamarin Tangare Tannenhäher Tannenmeise Tapir
Tarantel Tarpan Taschenkrebs Taschenratte Taube Taubenschwänzchen Taumelkäfer Tausendfüßer Tayra Teckel
Teichfledermaus Teichfrosch Teichhuhn Teichmolch Teichmuschel Teichrohrsänger Tenrek Teppichpython Termite
Terrier Thomsongazelle Thorshühnchen Thunfisch Tiger Tigerhai Tigerpython Tigerschnegel Tintenfisch Tokeh
Tölpel Topi Tordalk Totengräber Totenkopfäffchen Totenkopfschwärmer Trakehner Trampeltier Trappe
Trauerente Trauermantel Trauerschnäpper Trauerschwan Trauerseeschwalbe Triel Trogon Tropikvogel
Trottellumme Truthahn Truthahngeier Tukan Tümmler Tupaja Tüpfelhyäne Tüpfelsumpfhuhn Türkentaube Turmfalke
Turteltaube

Uakari Uferaas Uferschnepfe Uferschwalbe Uhu Ukelei Ulmenzipfelfalter Umberfisch Unglückshäher Unke Ur Urial Urson
Urzeitkrebs

Vampir Vampirfledermaus Vari Vielfraß Vierhornantilope Vikunja Viper Vogelspinne

Wacholderdrossel Wachtel Wachtelkönig Waldameise Waldbaumläufer Waldeidechse Waldhund Waldkauz
Waldlaubsänger Waldmaus Waldohreule Waldrapp Waldschnepfe Waldspitzmaus Waldwasserläufer Walhai Walker
Wallaby Wallach Walross Wal Wanderalbatros Wanderfalke Wanderheuschrecke Wanderratte Wanze Wapiti Waran
Warzenschwein Waschbär Wasseramsel Wasserassel Wasserbock Wasserbüffel Wasserfledermaus Wasserfloh
Wasserfrosch Wasserläufer Wasserralle Wasserreh Wasserschwein Wasserskorpion Wasserspinne Wasserspitzmaus
Wattwurm Weberknecht Webervogel Wechselkröte Weddellrobbe Wegschnecke Weichkäfer Weichschildkröte
Weidenmeise Weimaraner Weinbergschnecke Weißhai Weißkopfseeadler Weißrückenspecht Weißstorch Weißwal
Weißwangengans Weißwedelhirsch Wellensittich Wellhornschnecke Welpe Wels Wendehals Wespe Wespenbussard
Wespenspinne Wickelbär Widder Wiedehopf Wiesel Wiesenpieper Wiesenweihe Wildkaninchen Wildkatze Wildpferd
Wildschwein Windenschwärmer Windhund Winkelspinne Winkerkrabbe Wintergoldhähnchen Wisent Wittling Wolf
Wolfsbarsch Wolfsspinne Wollaffe Wollhandkrabbe Wombat Wühlmaus Würfelnatter Würfelqualle Würger Wurm
Wüstenfuchs Wüstenrennmaus

Xerus

Yak Yapok Yorkshireterrier Ypsiloneule

Zackenbarsch Zahnwal Zährte Zander Zaunkönig Zauneidechse Zebra Zebrafink Zebu Zecke Zeisig Zibetkatze Zicklein
Ziege Ziegenmelker Ziesel Zikade Zilpzalp Zippammer Zitronenfalter Zitteraal Zitterrochen Zitterspinne
Zobel Zope Zornnatter Zuckmücke Zügelpinguin Zünsler Zweifarbfledermaus Zwergadler Zwergdommel
Zwergfledermaus Zwergflusspferd Zwerghamster Zwergkaninchen Zwergmanguste Zwergmaus Zwergmöwe Zwergohreule
Zwergpinguin Zwergpinscher Zwergsäger Zwergschnepfe Zwergschwan Zwergseeschwalbe Zwergseidenäffchen
Zwergspitzmaus Zwergstrandläufer Zwergtaucher Zwergtrappe Zwergwal Zwergwels Zwergziege

Afrikanischer_Elefant Afrikanischer_Wildhund Asiatischer_Elefant Berner_Sennenhund Brauner_Bär C-Falter Deutsche_Wespe
Deutscher_Schäferhund Englische_Bulldogge Fliegender_Fisch Französische_Bulldogge Gemeine_Wespe Golden_Retriever Große_Hufeisennase
Großer_Abendsegler Großer_Brachvogel Großer_Fuchs Großer_Panda Großer_Tümmler Großes_Mausohr Grüne_Mamba Grüne_Meerkatze Grüner_Leguan
Indischer_Elefant Irischer_Wolfshund Jack-Russell-Terrier Kleine_Hufeisennase Kleiner_Eisvogel Kleiner_Fuchs Kleiner_Panda
Lachender_Hans Portugiesische_Galeere Rote_Waldameise Roter_Panda Schwarze_Mamba Schwarze_Witwe Schwarzer_Panther Sibirischer_Tiger
Tasmanischer_Teufel Wandelndes_Blatt Weißer_Hai
`
};
