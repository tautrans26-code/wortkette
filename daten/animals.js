// Wortkette – category "Animals" (English common names, as of 2026-12-18)
// One word per whitespace; multi-word names use _ instead of a space (Polar_bear), hyphens are kept (Aye-aye).
// No apostrophes (Przewalski's horse is left out). Deliberately NOT included: generic terms such as animal, bird,
// fish, insect, mammal, reptile (they can be learned in the game). Duplicates do no harm (removed on loading).
window.WORTLISTEN = window.WORTLISTEN || {};
WORTLISTEN.animals = {
  name: 'Animals',
  einzahl: 'animal',
  mehrzahl: 'animals',
  wahl: 'Y',   // Y am Wortende: nächstes Wort darf mit Y oder dem vorletzten Buchstaben beginnen
  ein: 'an animal',
  // Common animals: the computer prefers these on "easy" and for hints
  bekannt: `
Aardvark Albatross Alligator Alpaca Anaconda Ant Anteater Antelope Armadillo Badger Bat Beagle Bear Beaver Bee Beetle
Bison Blackbird Boar Buffalo Bull Bulldog Butterfly Buzzard Camel Canary Cat Caterpillar Cheetah Chicken Chimpanzee
Chipmunk Cobra Cockroach Cod Cow Coyote Crab Crane Cricket Crocodile Crow Cuckoo Dachshund Dalmatian Deer Dingo Dog
Dolphin Donkey Dove Dragonfly Duck Eagle Earthworm Earwig Echidna Eel Egret Elephant Elk Emu Falcon Ferret Flamingo
Flea Fly Fox Frog Gazelle Gecko Gerbil Giraffe Gnu Goat Goldfish Goose Gorilla Grasshopper Grizzly_bear Guinea_pig Gull
Hamster Hare Hawk Hedgehog Hen Heron Herring Hippopotamus Hornet Horse Hummingbird Husky Hyena Ibis Iguana Impala
Jackal Jaguar Jay Jellyfish Kangaroo Kingfisher Kiwi Koala Ladybird Lamb Lark Leech Lemur Leopard Lion Lizard Llama
Lobster Lynx Macaw Magpie Mammoth Meerkat Mink Mole Monkey Moose Mosquito Moth Mouse Mule Mussel Newt Nightingale
Ocelot Octopus Opossum Orangutan Orca Ostrich Otter Owl Ox Oyster Panda Panther Parakeet Parrot Partridge Peacock
Pelican Penguin Pheasant Pig Pigeon Pike Piranha Platypus Polar_bear Pony Poodle Porcupine Possum Prawn Puffin Pug
Puma Python Quail Rabbit Raccoon Ram Rat Rattlesnake Raven Reindeer Rhinoceros Robin Rooster Salamander Salmon Sardine
Scorpion Seahorse Seal Shark Sheep Shrimp Skunk Sloth Slug Snail Snake Sparrow Spider Squid Squirrel Starfish Stoat
Stork Swallow Swan Swift Tadpole Tapir Termite Tick Tiger Toad Tortoise Toucan Trout Tuna Turkey Turtle Viper Vole
Vulture Wallaby Walrus Warthog Wasp Weasel Whale Wildcat Wolf Wombat Woodpecker Worm Wren Yak Zebra
`,
  woerter: `
Aardvark Aardwolf Abalone Abyssinian_cat Adder Addax Adelie_penguin Affenpinscher Afghan_hound African_buffalo
African_civet African_elephant African_fish_eagle African_grey_parrot African_penguin African_wild_dog Agama Agouti
Airedale_terrier Akita Albacore Albatross Aldabra_giant_tortoise Alewife Alligator Alligator_gar
Alligator_snapping_turtle Alpaca Alpine_chough Alpine_ibex Alpine_marmot Alpine_newt Amazon_parrot
Amazon_river_dolphin Amberjack American_alligator American_bison American_black_bear American_crow American_kestrel
American_mink American_robin Amur_leopard Amur_tiger Anaconda Anchovy Andean_bear Andean_condor Angelfish Angelshark
Anglerfish Angora_goat Angora_rabbit Anhinga Anole Ant Antarctic_krill Antbird Anteater Antelope Antlion Aoudad Ape
Aphid Apollo_butterfly Arabian_horse Arabian_oryx Arapaima Archerfish Arctic_char Arctic_fox Arctic_hare Arctic_skua
Arctic_tern Arctic_wolf Argali Armadillo Army_ant Arowana Asian_black_bear Asian_elephant Asiatic_lion Asp
Assassin_bug Atlantic_cod Atlantic_herring Atlantic_mackerel Atlantic_puffin Atlantic_salmon Atlas_beetle Atlas_moth
Auk Aurochs Australian_cattle_dog Australian_magpie Australian_shepherd Avocet Axis_deer Axolotl Aye-aye
Azure_damselfly

Baboon Backswimmer Bactrian_camel Badger Bald_eagle Banded_mongoose Bandicoot Bantam Banteng Barbary_macaque Barbel
Barn_owl Barn_swallow Barnacle Barnacle_goose Barracuda Barramundi Basenji Basilisk Basking_shark Bass Basset_hound
Bat Bat-eared_fox Beagle Bear Bearded_collie Bearded_dragon Bearded_vulture Beaver Bed_bug Bedlington_terrier Bee
Bee-eater Beetle Belgian_shepherd Beluga Bengal_tiger Bernese_mountain_dog Bichon_frise Bighorn_sheep Bilby
Binturong Bird-of-paradise Bison Bittern Black_bear Black_grouse Black_kite Black_mamba Black_rhinoceros Black_stork
Black_swan Black_widow Blackbird Blackbuck Blackcap Blenny Bloodhound Blowfish Blowfly Blue_jay Blue_marlin
Blue_shark Blue_tit Blue_whale Blue-ringed_octopus Bluebird Bluebottle Bluefin_tuna Bluegill Bluethroat Boa
Boa_constrictor Boar Bobcat Bobolink Bobwhite Bonefish Bongo Bonito Bonobo Bontebok Booby Booklouse Boomslang
Border_collie Border_terrier Borzoi Boston_terrier Bottlenose_dolphin Bowerbird Bowfin Bowhead_whale Box_jellyfish
Boxer Brambling Bream Brent_goose Brimstone Bristletail Brittle_star Brook_trout Brown_bear Brown_hare Brown_rat
Brown_trout Budgerigar Budgie Buffalo Bull Bull_shark Bull_terrier Bulldog Bullfinch Bullfrog Bullhead Bumblebee
Bunting Burbot Burmese_python Burrowing_owl Bush_cricket Bush_dog Bushbaby Bushbuck Bushmaster Bustard Butterfly
Butterflyfish Buzzard

Caecilian Caiman Calf Camel Camel_spider Canada_goose Canary Cane_toad Cape_buffalo Capercaillie Capuchin Capybara
Caracal Caracara Cardinal Cardinal_tetra Caribou Carp Carpet_python Cassowary Cat Catfish Catshark Caterpillar
Cattle Cattle_egret Cavalier_King_Charles_spaniel Centipede Chaffinch Chameleon Chamois Char Cheetah Chicken
Chickadee Chiffchaff Chihuahua Chimpanzee Chinchilla Chinook_salmon Chinstrap_penguin Chipmunk Chiton Chough
Chow_chow Chub Cicada Cichlid Cinnabar_moth Civet Clam Click_beetle Clothes_moth Clouded_leopard Clownfish Clydesdale
Coati Cobia Cobra Cockatiel Cockatoo Cockchafer Cocker_spaniel Cockerel Cockle Cockroach Cod Coelacanth Collie
Colobus Colorado_beetle Comma Common_blue Common_frog Common_seal Common_toad Conch Condor Conger_eel Coot Copperhead
Coral Coral_snake Corgi Cormorant Corn_snake Corncrake Cottonmouth Cottontail Cougar Cow Cowbird Coyote Coypu Crab
Crab_spider Crane Crane_fly Crappie Crayfish Crested_newt Crested_porcupine Crested_tit Cricket Crocodile Crossbill
Crow Cuckoo Curlew Cuscus Cutthroat_trout Cuttlefish

Dabchick Dace Dachshund Dall_sheep Dalmatian Damselfish Damselfly Daphnia Dartford_warbler Darter Deathwatch_beetle
Deer Deer_mouse Degu Desert_locust Desert_tortoise Dhole Diamondback_rattlesnake Dik-dik Dingo Dipper Discus
Diving_beetle Doberman Dodo Dog Dogfish Dolphin Donkey Dormouse Dory Dotterel Dove Dover_sole Downy_woodpecker Dragonfly
Drake Drill Dromedary Drongo Duck Duck-billed_platypus Dugong Duiker Dung_beetle Dunlin Dunnock Dust_mite
Dwarf_hamster

Eagle Eagle_owl Earthworm Earwig Eastern_bluebird Echidna Edible_dormouse Eel Egret Egyptian_cobra Egyptian_mau
Egyptian_vulture Eider Eland Electric_eel Electric_ray Elephant Elephant_seal Elephant_shrew Elk Emerald_tree_boa
Emperor_moth Emperor_penguin Emperor_scorpion Emperor_tamarin Emu English_setter Ermine Eurasian_lynx
European_badger Ewe

Fairy_penguin Falcon Fallow_deer Fennec Fennec_fox Ferret Fiddler_crab Field_mouse Field_vole Fieldfare Fin_whale
Finch Fire_ant Fire_salamander Fire-bellied_toad Firecrest Firefly Flamingo Flea Florida_panther Flounder Fly
Flycatcher Flying_fish Flying_fox Flying_squirrel Foal Fossa Fox Fox_squirrel Fox_terrier French_bulldog Frigatebird
Frilled_lizard Fritillary Frog Frogmouth Fruit_bat Fruit_fly Fulmar Funnel-web_spider Fur_seal

Gadwall Galago Galah Gannet Gar Garden_spider Garden_warbler Garganey Garter_snake Gaur Gazelle Gecko Gelada Gemsbok
Genet Gerbil Gerenuk German_shepherd Gharial Ghost_crab Giant_anteater Giant_otter Giant_panda Giant_squid
Giant_tortoise Gibbon Gila_monster Giraffe Glass_frog Glow-worm Gnat Gnu Goat Goby Godwit Goldcrest Golden_eagle
Golden_hamster Golden_lion_tamarin Golden_retriever Goldeneye Goldfinch Goldfish Goliath_beetle Goliath_frog
Goosander Goose Gopher Gopher_tortoise Gordon_setter Gorilla Goshawk Grass_carp Grass_snake Grasshopper Grayling
Great_auk Great_bustard Great_crested_grebe Great_Dane Great_horned_owl Great_tit Great_white_shark Grebe
Green_anaconda Green_iguana Green_turtle Green_woodpecker Greenfinch Grey_heron Grey_partridge Grey_seal
Grey_squirrel Grey_wolf Greyhound Grizzly_bear Ground_squirrel Groundhog Grouper Grouse Guanaco Gudgeon Guenon
Guillemot Guinea_fowl Guinea_pig Gull Gulper_eel Guppy Gypsy_moth Gyrfalcon

Haddock Hagfish Hake Halibut Hamadryas_baboon Hammerhead_shark Hamster Harbour_porpoise Harbour_seal Hare Harp_seal
Harpy_eagle Harrier Hartebeest Harvest_mouse Harvestman Havanese Hawfinch Hawk Hawk-moth Hawksbill_turtle
Hedge_sparrow Hedgehog Heifer Hellbender Hen Hen_harrier Hercules_beetle Hermit_crab Hermit_thrush Heron Herring
Herring_gull Highland_cattle Hippopotamus Hoatzin Hobby Hog Honey_badger Honeybee Honeyeater Hooded_crow
Hooded_seal Hoopoe Hornbill Horned_lizard Hornet Horse Horse_fly Horseshoe_bat Horseshoe_crab House_martin
House_mouse House_sparrow Housefly Hoverfly Howler_monkey Humboldt_penguin Hummingbird
Humpback_whale Huntsman_spider Husky Hyacinth_macaw Hyena Hyrax

Iberian_lynx Ibex Ibis Icefish Ichneumon_wasp Iguana Impala Inchworm Indian_cobra Indian_elephant Indian_rhinoceros
Indigo_bunting Indri Inland_taipan Irish_setter Irish_terrier Irish_wolfhound Italian_greyhound Ivory_gull

Jabiru Jacana Jack_Russell_terrier Jackal Jackdaw Jackrabbit Jaguar Jaguarundi Japanese_beetle Japanese_macaque
Javan_rhinoceros Javelina Jay Jellyfish Jerboa Jewel_beetle John_Dory Jumping_spider Junco Jungle_cat Junglefowl

Kakapo Kangaroo Kangaroo_rat Katydid Kea Keeshond Kerry_blue_terrier Kestrel Killer_whale Killifish King_cobra
King_penguin Kingfisher Kingsnake Kinkajou Kite Kittiwake Kiwi Klipspringer Koala Kodiak_bear Koi Komodo_dragon
Kookaburra Krill Kudu

Labrador Labrador_retriever Lacewing Ladybird Ladybug Lake_trout Lamb Lammergeier Lamprey Lancelet Langur Lapwing
Large_white Lark Leaf_insect Leaf-cutter_ant Leafhopper Leatherback_turtle Leech Lemming Lemon_shark Lemur Leopard
Leopard_frog Leopard_gecko Leopard_seal Lhasa_apso Limpet Linnet Lion Lionfish Little_owl Lizard Llama Loach Lobster
Locust Loggerhead_turtle Long-eared_owl Long-tailed_duck Long-tailed_tit Longhorn_beetle Loon Lorikeet Loris Louse
Lovebird Lugworm Luna_moth Lungfish Lurcher Lynx Lyrebird

Macaque Macaw Mackerel Magpie Maine_coon Malamute Mallard Maltese Mamba Mammoth Manatee Mandarin_duck Mandrill
Maned_wolf Mangabey Manta_ray Mantis Mantis_shrimp Mara Marabou Marbled_white Markhor Marlin Marmoset Marmot
Marsh_harrier Marten Martin Mastiff Mayfly Meadow_brown Meadow_pipit Meadowlark Mealworm Meerkat Merganser Merlin
Midge Midwife_toad Milk_snake Millipede Miniature_schnauzer Minke_whale Mink Minnow Mistle_thrush Mite Mockingbird
Mole Mole_cricket Mole_rat Monarch_butterfly Mongoose Monitor_lizard Monkey Monkfish Moon_jellyfish Moorhen Moose
Moray_eel Mosquito Mosquitofish Moth Mouflon Mountain_goat Mountain_gorilla Mountain_lion Mouse Mudpuppy Mudskipper
Mule Mullet Muntjac Musk_deer Musk_ox Muskrat Mussel Mustang Mute_swan Myna

Naked_mole-rat Narwhal Natterjack_toad Nautilus Needlefish Nematode Nene Neon_tetra Newfoundland Newt Night_heron
Nighthawk Nightingale Nightjar Nile_crocodile Nile_monitor Nile_perch Nilgai Noctule Northern_cardinal Northern_pike
Norway_lemming Norwegian_forest_cat Nudibranch Numbat Nurse_shark Nutcracker Nuthatch Nutria Nyala

Oarfish Ocean_sunfish Ocelot Octopus Okapi Old_English_sheepdog Olive_baboon Olive_ridley_turtle Olm Onager Opossum
Orange-tip Orangutan Orca Oriole Ortolan Oryx Osprey Ostrich Otter Otterhound Ovenbird Owl Owl_monkey Ox Oxpecker
Oyster Oystercatcher

Paca Pademelon Painted_lady Painted_turtle Palm_civet Panda Pangolin Panther Papillon Parakeet Parrot Parrotfish
Partridge Peacock Peacock_butterfly Peafowl Peccary Pekingese Pelican Penguin Perch Peregrine_falcon Persian_cat
Petrel Pheasant Pied_flycatcher Pied_wagtail Pig Pigeon Pika Pike Pilchard Pilot_whale Pine_marten Pink_salmon
Pintail Pipefish Pipistrelle Pipit Piranha Pistol_shrimp Pit_viper Plaice Platypus Plover Pochard Poison_dart_frog
Polar_bear Polecat Pollock Pomeranian Pond_skater Pond_snail Pond_turtle Pony Poodle Porcupine Porpoise
Portuguese_man-of-war Portuguese_water_dog Possum Potoo Potto Prairie_chicken Prairie_dog Prawn Praying_mantis
Proboscis_monkey Pronghorn Ptarmigan Pudu Puff_adder Pufferfish Puffin Pug Puma Purple_emperor Purple_heron
Pygmy_goat Pygmy_hippopotamus Pygmy_marmoset Pygmy_shrew Python

Quagga Quahog Quail Quarter_horse Queen_angelfish Queen_conch Queen_snake Queensland_lungfish Quetzal Quokka Quoll

Rabbit Raccoon Raccoon_dog Ragdoll Rainbow_trout Ram Rat Rat_snake Ratel Rattlesnake Raven Ray Razor_clam Razorbill
Red_admiral Red_deer Red_fox Red_grouse Red_kite Red_knot Red_panda Red_squirrel Red-eared_slider Redpoll Redshank
Redstart Redwing Reed_warbler Reef_shark Reindeer Rhea Rhesus_macaque Rhinoceros Rhinoceros_beetle Ring_ouzel
Ringed_seal Ringtail River_otter Roach Roadrunner Robber_fly Robin Rock_hyrax Rock_python Rockhopper_penguin
Roe_deer Rook Rooster Rosella Rottweiler Rough_collie Royal_python Ruby-throated_hummingbird Rudd Ruddy_duck Ruff
Russian_blue

Sable Sailfish Saint_Bernard Salamander Salmon Saluki Samoyed Sand_lizard Sand_martin Sanderling Sandpiper Sardine
Sawfish Sawfly Scallop Scarab Scarlet_ibis Scorpion Scorpionfish Sea_anemone Sea_bass Sea_bream Sea_cucumber
Sea_eagle Sea_lion Sea_otter Sea_slug Sea_snake Sea_turtle Sea_urchin Seahorse Seal Secretary_bird Sei_whale Serval
Setter Shad Shark Shearwater Sheep Sheepdog Shelduck Shetland_pony Shih_Tzu Shire_horse Shoebill Short-eared_owl
Shrew Shrike Shrimp Siamang Siamese_cat Siamese_fighting_fish Siberian_husky Siberian_tiger Sidewinder Sifaka
Sika_deer Silkworm Silverfish Siskin Skate Skink Skipper Skua Skunk Skylark Sloth Sloth_bear Slow_loris Slow-worm
Slug Smelt Smooth_newt Smooth_snake Snail Snake Snapper Snapping_turtle Snipe Snow_bunting Snow_goose Snow_leopard
Snow_monkey Snowshoe_hare Snowy_egret Snowy_owl Sockeye_salmon Sole Song_thrush Spadefoot_toad Sparrow Sparrowhawk
Spectacled_bear Sperm_whale Spider Spider_crab Spider_monkey Spinner_dolphin Spiny_lobster Sponge Spoonbill
Spotted_flycatcher Spotted_hyena Springbok Springer_spaniel Springhare Springtail Squid Squirrel Squirrel_monkey
Staffordshire_bull_terrier Stag Stag_beetle Stallion Starfish Starling Stick_insect Stickleback Stilt Stingray
Stoat Stone_curlew Stonechat Stonefish Stork Striped_hyena Sturgeon Sugar_glider Sumatran_orangutan Sumatran_tiger
Sun_bear Sunbird Sunfish Suricate Swallow Swallowtail Swan Swift Swordfish

Tadpole Tahr Takin Tamarin Tapeworm Tapir Tarantula Tarantula_hawk Tarpon Tarsier Tasmanian_devil Tawny_owl Teal
Tench Termite Tern Terrapin Terrier Thornback_ray Thoroughbred Three-toed_sloth Thresher_shark Thrush Thylacine
Tick Tiger Tiger_moth Tiger_salamander Tiger_shark Tiger_snake Tinamou Toad Topi Tortoise Tortoiseshell Toucan
Tree_frog Tree_kangaroo Tree_pipit Tree_sparrow Treecreeper Triggerfish Tropicbird Trout Trumpeter_swan Tsetse_fly
Tuatara Tufted_duck Tuna Turbot Turkey Turkey_vulture Turnstone Turtle Turtle_dove Twite Two-toed_sloth

Uakari Umbrellabird Unicornfish Ural_owl Urial

Vampire_bat Vampire_squid Vaquita Velvet_ant Vervet_monkey Vicuna Viper Viperfish Vireo Viscacha Vizsla Vole Vulture

Wagtail Wahoo Wallaby Wallaroo Walleye Walrus Wapiti Warbler Warthog Wasp Water_beetle Water_boatman Water_buffalo
Water_rat Water_snake Water_strider Water_vole Waterbuck Waxwing Weasel Weaver Weaverbird Weevil Weimaraner
Welsh_corgi West_Highland_terrier Whale Whale_shark Wheatear Whelk Whimbrel Whinchat Whippet White_rhinoceros
White_stork White-tailed_deer White-tailed_eagle Whitethroat Whiting Whooper_swan Whooping_crane Wigeon Wild_boar
Wild_turkey Wildcat Wildebeest Willow_warbler Wobbegong Wolf Wolf_spider Wolverine Wombat Wood_ant Wood_duck
Wood_mouse Wood_pigeon Wood_warbler Woodchuck Woodcock Woodlark Woodlouse Woodpecker Woodworm Woolly_mammoth Worm
Wrasse Wren Wryneck

Xenops Xerus X-ray_tetra Xoloitzcuintli

Yak Yapok Yellow_mongoose Yellow_perch Yellow_tang Yellow_wagtail Yellow_warbler Yellow-bellied_marmot
Yellow-eyed_penguin Yellowfin_tuna Yellowhammer Yellowjacket Yellowlegs Yellowtail Yellowthroat Yeti_crab Yorkshire_pig
Yorkshire_terrier

Zander Zebra Zebra_dove Zebra_finch Zebra_mussel Zebra_shark Zebra_spider Zebrafish Zebu Zorilla
`,
};
