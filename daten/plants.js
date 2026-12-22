// Wortkette – category "Plants" (English common names, as of 2026-12-18)
// One word per whitespace; multi-word names use _ instead of a space (Water_lily), hyphens are kept (Forget-me-not).
// No apostrophes (Shepherd's purse is left out). Deliberately NOT included: fungi, algae, lichens and generic terms
// such as plant, tree, flower, grass, fern, herb, shrub, weed (they can be learned in the game).
// Duplicates do no harm (removed on loading).
window.WORTLISTEN = window.WORTLISTEN || {};
WORTLISTEN.plants = {
  name: 'Plants',
  einzahl: 'plant',
  mehrzahl: 'plants',
  wahl: 'Y',   // Y am Wortende: nächstes Wort darf mit Y oder dem vorletzten Buchstaben beginnen
  ein: 'a plant',
  // Common plants: the computer prefers these on "easy" and for hints
  bekannt: `
Aloe_vera Apple Apricot Ash Asparagus Aster Avocado Azalea Bamboo Banana Barley Basil Bean Beech Beetroot Begonia
Birch Blackberry Bluebell Blueberry Broccoli Buttercup Cabbage Cactus Carnation Carrot Cauliflower Cedar Celery
Cherry Chestnut Chives Clover Coconut Coffee Corn Cornflower Cotton Courgette Cress Crocus Cucumber Cypress Daffodil
Dahlia Daisy Dandelion Dill Edelweiss Eggplant Elder Elm Endive Eucalyptus Fennel Fig Fir Forget-me-not Foxglove
Garlic Geranium Ginger Gooseberry Grape Hazel Heather Hemp Holly Honeysuckle Hyacinth Hydrangea Iris Ivy Jasmine
Juniper Kale Kiwifruit Larch Lavender Leek Lemon Lettuce Lilac Lily Lime Lotus Lupin Magnolia Maize Mango Maple
Marigold Melon Mint Mistletoe Nectarine Nettle Nutmeg Oak Oat Olive Onion Orange Orchid Oregano Pansy Parsley Pea
Peach Pear Pepper Peony Pine Pineapple Plum Poplar Poppy Potato Primrose Pumpkin Quince Radish Raspberry Rhubarb Rice
Rose Rosemary Sage Snowdrop Spinach Spruce Strawberry Sunflower Thistle Thyme Tomato Tulip Turnip Violet Walnut
Wheat Willow Yam Yarrow Yew Yucca Zucchini
`,
  woerter: `
Abelia Abutilon Acacia Acanthus Aconite African_marigold African_violet Agapanthus Agave Ageratum Agrimony
Air_plant Ajuga Akebia Alder Alexanders Alfalfa Alkanet Allium Almond Aloe Aloe_vera Alpine_strawberry Alstroemeria
Alyssum Amaranth Amaryllis Amur_maple Anemone Angelica Anise Anthurium Apple Apple_mint Apricot Aquilegia Arborvitae
Areca_palm Arnica Aronia Arrowhead Arrowroot Artemisia Artichoke Arugula Arum Arum_lily Ash Asparagus Asparagus_fern
Aspen Aspidistra Aster Astilbe Atlas_cedar Aubergine Aubrieta Autumn_crocus Avens Avocado Azalea

Balsam Bamboo Banana Baneberry Banksia Baobab Barberry Barley Basil Bay_laurel Bean Bearberry Beech Beetroot Begonia
Bell_pepper Belladonna Bellflower Bergamot Bergenia Betony Bilberry Bindweed Birch Bird_cherry Bird-of-paradise
Birdsfoot_trefoil Bistort Bittersweet Black-eyed_Susan Blackberry Blackcurrant Blackthorn Bladder_campion
Bladderwort Blanket_flower Blazing_star Bleeding_heart Bloodroot Blue_poppy Blue_spruce Bluebell Blueberry
Bog_myrtle Bogbean Bok_choy Borage Boston_fern Bottlebrush Bougainvillea Box Box_elder Boxwood Bracken Bramble
Brazil_nut Breadfruit Briar Bristlecone_pine Broad_bean Broccoli Brooklime Broom Brussels_sprout Bryony Buckthorn
Buckwheat Buddleia Bugbane Bugle Bugloss Bulrush Burdock Burning_bush Busy_Lizzie Butterbur Buttercup Butterfly_bush
Butternut Butterwort

Cabbage Cactus Calamint Calendula Calla_lily Camellia Camomile Campanula Campion Candytuft Canna Cantaloupe
Cape_gooseberry Caper Caraway Cardamom Cardinal_flower Cardoon Carline_thistle Carnation Carob Carrot Cashew Cassava
Castor_oil_plant Catmint Catnip Cattail Cauliflower Ceanothus Cedar Cedar_of_Lebanon Celandine Celeriac Celery
Celosia Centaury Chamomile Chard Cherry Cherry_laurel Cherry_plum Chervil Chestnut Chickpea Chickweed Chicory Chili
Chilli Chinese_cabbage Chinese_lantern Chives Chokeberry Chokecherry Christmas_cactus Christmas_rose Chrysanthemum
Cineraria Cinnamon Cinquefoil Citron Clary_sage Cleavers Clematis Clementine Cloudberry Clove Clover Clubmoss
Coast_redwood Cobnut Cocklebur Cocoa Coconut Coconut_palm Coffee Coleus Coltsfoot Columbine Comfrey Common_reed
Coneflower Copper_beech Coriander Corn Corn_poppy Corn_salad Cornelian_cherry Cornflower Corydalis Cosmos Cotoneaster
Cotton Cotton_grass Cottonwood Couch_grass Courgette Cow_parsley Cowberry Cowpea Cowslip Crab_apple Cranberry
Cranesbill Creeping_Jenny Creeping_thistle Cress Crocosmia Crocus Croton Crown_imperial Cuckoo-pint Cuckooflower
Cucumber Cumin Currant Curry_plant Custard_apple Cycad Cyclamen Cypress

Daffodil Dahlia Daisy Damson Dandelion Daphne Date_palm Datura Daylily Dead-nettle Deadly_nightshade Delphinium
Deodar Desert_rose Deutzia Dewberry Dianthus Dill Dittany Dock Dog_rose Dogwood Douglas_fir Dracaena Dragon_fruit
Dragon_tree Dropwort Duckweed Dumb_cane Durian Dusty_miller Dutch_iris

Easter_lily Echinacea Edelweiss Eelgrass Eggplant Elder Elderberry Elecampane Elephant_ear Elm Endive English_ivy
English_oak Epimedium Escarole Eucalyptus Euonymus Euphorbia European_larch Evening_primrose Evergreen_oak Eyebright

Fairy_flax False_acacia Fat_hen Fennel Fenugreek Fescue Feverfew Fiddle-leaf_fig Field_maple Fig Filbert Fir Fireweed
Firethorn Flax Fleabane Flowering_currant Forget-me-not Forsythia Fountain_grass Foxglove Foxtail_lily Frangipani
Freesia French_bean French_marigold Fritillary Frogbit Fuchsia Fumitory

Gaillardia Galangal Garden_cress Garden_pea Gardenia Garlic Garlic_mustard Gentian Geranium Gerbera Gherkin
Giant_hogweed Giant_sequoia Ginger Ginkgo Ginseng Gladiolus Globe_amaranth Globe_artichoke Globe_thistle
Globeflower Gloxinia Goji_berry Goldenrod Gooseberry Goosegrass Gorse Gourd Granadilla Grape Grape_hyacinth
Grapefruit Grapevine Grass_of_Parnassus Greater_celandine Green_bean Greengage Ground_elder Ground_ivy Groundsel
Guava Guelder_rose Gum_tree Gunnera Gypsophila

Harebell Hawkweed Hawthorn Hazel Hazelnut Heartsease Heath Heather Hebe Hedge_bindweed Helenium Heliconia Heliotrope
Hellebore Hemlock Hemp Hemp_agrimony Henbane Herb_Paris Herb_Robert Hibiscus Hickory Himalayan_balsam Hogweed Holly
Hollyhock Holm_oak Honesty Honey_locust Honeysuckle Hop Hornbeam Horse_chestnut Horseradish Horsetail Hosta
Houseleek Huckleberry Hyacinth Hydrangea Hyssop

Ice_plant Iceberg_lettuce Iceland_poppy Impatiens Incense_cedar Indian_paintbrush Indigo Iris Ironwood Ivy
Ivy-leaved_toadflax Ixia

Jacaranda Jack-in-the-pulpit Jackfruit Jade_plant Japanese_anemone Japanese_cedar Japanese_knotweed Japanese_maple
Jasmine Jerusalem_artichoke Jimsonweed Joe-Pye_weed Jonquil Joshua_tree Judas_tree Juniper Jute

Kale Kalanchoe Kangaroo_paw Kapok Kentia_palm Kerria Kidney_bean King_protea Kingcup Kiwifruit Knapweed Knotgrass
Knotweed Kohlrabi Kudzu Kumquat

Laburnum Lady_fern Lantana Larch Larkspur Laurel Lavender Leek Lemon Lemon_balm Lemon_verbena Lemongrass Lentil
Lesser_celandine Lettuce Leyland_cypress Lilac Lily Lily_of_the_valley Lima_bean Lime Linden Ling Linseed Liquorice
Liverwort Lobelia Loganberry London_plane Loosestrife Loquat Lotus Lovage Love-in-a-mist Love-lies-bleeding Lucerne
Luffa Lungwort Lupin Lychee

Macadamia Madder Magnolia Mahogany Maidenhair_fern Maidenhair_tree Maize Mallow Mandarin Mandrake Mangetout Mango
Mangrove Manioc Maple Marigold Marjoram Marram_grass Marrow Marsh_marigold Marshmallow Mayweed Meadow_buttercup
Meadowsweet Medlar Melon Michaelmas_daisy Mignonette Milfoil Milk_thistle Milkweed Millet Mimosa Mint Mistletoe
Mock_orange Money_plant Monkey_flower Monkey_puzzle Monkshood Monstera Montbretia Moonflower Morning_glory
Moth_orchid Motherwort Mountain_ash Mugwort Mulberry Mullein Mung_bean Musk_mallow Mustard Myrrh Myrtle

Narcissus Nasturtium Navelwort Nectarine Nemesia Nerine Nettle New_Zealand_flax Nigella Nightshade Nipplewort
Nodding_thistle Nopal Norway_maple Norway_spruce Nutmeg

Oak Oat Oilseed_rape Okra Oleander Olive Onion Opium_poppy Orache Orange Orchid Oregano Oregon_grape Orpine
Osage_orange Osier Ostrich_fern Ox-eye_daisy Oxalis Oxlip Oxtongue

Pak_choi Pampas_grass Pansy Papaya Papyrus Parsley Parsnip Pasque_flower Passion_flower Passion_fruit Pawpaw Pea
Peace_lily Peach Peanut Pear Pecan Pelargonium Pellitory Pennyroyal Pennywort Peony Pepper Peppermint Periwinkle
Persimmon Petunia Phlox Pickerelweed Pignut Pigweed Pimpernel Pine Pineapple Pink Pistachio Pitcher_plant Plane_tree
Plantain Plum Plumbago Poinsettia Poison_ivy Pokeweed Polyanthus Pomegranate Pomelo Pondweed Ponytail_palm Poplar
Poppy Pot_marigold Potato Prayer_plant Prickly_pear Primrose Primula Privet Protea Pumpkin Purple_coneflower
Purple_loosestrife Purslane Pussy_willow Pyracantha Pyrethrum

Quaking_aspen Quaking_grass Quamash Queen_of_the_meadow Queen_of_the_night Quillwort Quince Quinoa

Radicchio Radish Ragged_robin Ragwort Rambutan Rampion Ramsons Ranunculus Rapeseed Raspberry Red_campion Red_clover
Red_hot_poker Red_oak Red_valerian Redcurrant Redwood Reed Reedmace Restharrow Rhododendron Rhubarb Ribwort Rice
Rock_cress Rock_rose Rock_samphire Rocket Rose Rose_of_Sharon Rosebay_willowherb Rosemary Rowan Royal_fern
Rubber_plant Rudbeckia Rue Runner_bean Rush Russian_sage Rutabaga Rye Ryegrass

Safflower Saffron_crocus Sage Sagebrush Sago_palm Sainfoin Salsify Salvia Samphire Sandalwood Sanicle Satsuma
Savory Savoy_cabbage Saxifrage Scabious Scarlet_pimpernel Scorzonera Scots_pine Sea_aster Sea_beet Sea_buckthorn
Sea_campion Sea_holly Sea_kale Sea_lavender Sea_pink Sedge Sedum Self-heal Senna Sensitive_plant Sequoia
Service_tree Sesame Shallot Shasta_daisy Silver_birch Silverweed Skullcap Skunk_cabbage Sloe Smoke_bush Snake_plant
Snapdragon Sneezewort Snow-in-summer Snowberry Snowdrop Snowflake Soapwort Sorghum Sorrel Sowthistle Soybean
Spanish_bluebell Spanish_moss Spearmint Speedwell Sphagnum Spider_plant Spinach Spindle Spiraea Spring_onion Spruce
Spurge Squash Squill Staghorn_fern Star_anise Star_jasmine Star_of_Bethlehem Starfruit Statice Stinging_nettle
Stitchwort Stock Stonecrop Strawberry Strawberry_tree Strelitzia Sugar_beet Sugar_cane Sugar_maple Sumac Sundew
Sunflower Swamp_cypress Swede Sweet_alyssum Sweet_chestnut Sweet_cicely Sweet_corn Sweet_pea Sweet_pepper
Sweet_potato Sweet_violet Sweet_William Sweet_woodruff Sweetgum Swiss_chard Swiss_cheese_plant Sycamore

Tamarind Tamarisk Tangerine Tansy Taro Tarragon Tea_plant Teak Teasel Thale_cress Thistle Thorn_apple Thrift Thyme
Tickseed Tiger_lily Timothy_grass Toadflax Tobacco Tomato Tormentil Tradescantia Tree_fern Tree_of_heaven Trefoil
Trillium Trumpet_vine Tuberose Tulip Tulip_tree Tumbleweed Tupelo Turmeric Turnip Tutsan Twayblade Twinflower

Ugli_fruit Umbrella_pine Umbrella_plant Urn_plant

Valerian Vanilla Velvetleaf Venus_flytrap Verbena Vervain Vetch Viburnum Vine Viola Violet Virginia_creeper

Wallflower Walnut Water_chestnut Water_hyacinth Water_lily Water_mint Water_plantain Watercress Watermelon
Wayfaring_tree Weeping_willow Wellingtonia Welsh_poppy Wheat White_clover Whitebeam Wild_carrot Wild_garlic Wild_oat
Wild_rice Wild_strawberry Wild_thyme Willow Willowherb Winter_aconite Winter_jasmine Wintergreen Wisteria Witch_hazel
Woad Wolfsbane Wood_anemone Wood_avens Wood_sorrel Woodbine Woodruff Wormwood Woundwort Wych_elm

Yam Yarrow Yaupon Yellow_archangel Yellow_birch Yellow_corydalis Yellow_flag Yellow_jasmine
Yellow_pond_lily Yellow_toadflax Yellowwood Yellow_loosestrife Yellow_rattle Yellow-wort Yerba_mate Yew Ylang-ylang
Yorkshire_fog Youngberry Yucca

Zebra_plant Zelkova Zinnia Zoysia Zucchini
`,
};
