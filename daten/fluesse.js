// Wortkette – Kategorie „Flüsse“ (deutsche Namen, Stand 2026-12-18)
// Deutschland, Österreich, Schweiz ausführlich, Europa und Welt mit den bekannten Flüssen, in deutscher Schreibweise
// (Themse, Weichsel, Jangtsekiang). Mehrwortnamen mit _ (Schwarze_Elster). Keine Seen, Meere oder Kanäle.
window.WORTLISTEN = window.WORTLISTEN || {};
WORTLISTEN.fluesse = {
  name: 'Flüsse',
  einzahl: 'Fluss',
  ein: 'einen Fluss',
  kein: 'kein Fluss',
  keinen: 'keinen Fluss',   // Akkusativ: „Ich kenne auch keinen Fluss mit …“
  eins: 'einen',
  bekannt: `
Aare Aller Altmühl Amazonas Donau Drau Ebro Eder Elbe Ems Enns Euphrat Fulda Ganges Havel Iller Ilm Inn Isar Jordan
Lahn Lech Leine Limmat Lippe Loire Main Maas Mekong Mississippi Moldau Mosel Mur Nahe Neckar Neiße Nil Oder Po Regen
Rhein Rhone Ruhr Saale Saar Salzach Seine Sieg Spree Tajo Themse Tiber Tigris Traun Unstrut Weichsel Werra Weser Wolga
Wupper Jangtsekiang Kongo Niger Ob Lena Amur Indus Donez Don
`,
  woerter: `
Rhein Donau Elbe Main Weser Ems Oder Neiße Mosel Neckar Saale Spree Havel Werra Fulda Lahn Ruhr Lippe Sieg Nahe Saar
Isar Inn Lech Iller Altmühl Naab Regen Vils Wertach Ammer Amper Loisach Würm Salzach Alz Traun Wörnitz Paar Ilm Abens
Große_Laaber Kleine_Laaber Pegnitz Rednitz Regnitz Aisch Fränkische_Saale Tauber Jagst Kocher Murr Enz Nagold Rems
Fils Glems Blau Riß Kinzig Murg Alb Dreisam Elz Wiese Wutach Schussen Argen Ahr Erft Rur Wupper Emscher Agger Dhünn
Volme Lenne Möhne Diemel Eder Schwalm Nidda Wetter Dill Ohm Wohra Leine Aller Oker Innerste Hunte Hase Vechte Wümme
Oste Ilmenau Jeetzel Seeve Este Lühe Schwinge Stör Trave Eider Treene Schwentine Warnow Recknitz Peene Uecker Tollense
Randow Elde Sude Stepenitz Löcknitz Dosse Rhin Nuthe Dahme Schwarze_Elster Weiße_Elster Pleiße Mulde Zwickauer_Mulde
Freiberger_Mulde Zschopau Flöha Chemnitz Göltzsch Unstrut Gera Helme Wipper Bode Holtemme Selke Ohre Tanger Aland
Biese Milde Orla Schwarza Hörsel Nesse Ulster Felda Itz Rodach Baunach Sinn Wern Kahl Mümling Gersprenz Modau
Weschnitz Queich Lauter Speyerbach Glan Alsenz Blies Prims Nied Kyll Sauer Our Prüm Lieser Ruwer Wied Nette Hamme
Delme Pader Alme Bega Werre Emmer Nethe Else Große_Aue Ilz Rott Mindel Zusam Günz Roth Schmutter Sempt Attel Mangfall
Leitzach Tiroler_Achen Prien Saalach Ramsauer_Ache Isen Große_Vils Kleine_Vils Schwarzach Pfreimd Haidenaab
Fichtelnaab Waldnaab Chamb Weißer_Main Roter_Main Steinach Kronach Haßlach Lauer Streu Brend Schondra
Umpfer Vorbach Bühler Lein Brenz Egau Kessach Elsenz Itter Sulm Zaber Bottwar Erms Echaz Steinlach
Starzel Eyach Schlichem Prim Breg Brigach Gutach Rench Acher Oos Pfinz Kraich Saalbach

Enns Ybbs Erlauf Traisen Kamp Krems Thaya March Leitha Mur Mürz Drau Gail Gurk Lavant Möll Isel Ziller Sill Ill
Bregenzer_Ach Raab Lafnitz Pinka Steyr Ager Aist Mühl Große_Mühl Gusen Url Pielach Fischa Schwechat Triesting Piesting
Liesing Wien Aare Reuss Limmat Linth Thur Töss Emme Saane Rhone Birs Glatt Sihl Kander Simme Zihl Doubs Orbe Broye
Sense Lütschine Hinterrhein Vorderrhein Albula Landquart Tamina Sitter Wigger Suhre Wyna Lorze Kleine_Emme Engelberger_Aa
Sarner_Aa Muota Maggia Verzasca Vispa Lonza Dranse

Nil Weißer_Nil Blauer_Nil Amazonas Mississippi Missouri Ohio Tennessee Arkansas Colorado Columbia Yukon Mackenzie
Hudson Potomac Delaware Rio_Grande Sankt-Lorenz-Strom Orinoko Orinoco Magdalena Rio_de_la_Plata Jangtsekiang Jangtse
Gelber_Fluss Hwangho Mekong Ganges Indus Brahmaputra Euphrat Tigris Jordan Wolga Don Dnjepr Dnjestr Dwina Ural Ob
Irtysch Jenissei Lena Amur Kolyma Angara Kongo Niger Sambesi Limpopo Oranje Senegal Volta Gambia Okavango Kunene
Murray Darling Themse Severn Trent Tyne Mersey Shannon Liffey Seine Loire Garonne Dordogne Somme Marne Oise Lot
Tarn Allier Vienne Maas Schelde Tiber Po Arno Etsch Piave Tagliamento Isonzo Ebro Tajo Tejo Duero Douro
Guadalquivir Guadiana Weichsel Warthe Netze Bug Narew Memel Düna Pregel Theiß Save Drina Morava Maritza Pruth Sereth
Moldau Eger Iser Beraun Sasau Olsa Waag Gran Neutra Kura Araxes Amudarja Syrdarja Irrawaddy Salween Menam
Chao_Phraya Sutlej Yamuna Jamuna Godavari Krishna Kaveri Hooghly Helmand Orontes Litani Kemi Torne Glomma Dalälven
Klarälven Göta_älv Petschora Kama Oka Desna Pripjet Donez Kuban Terek
`,
};
