// One page for each healing plant and fungus, under /topics/healing-plants/.
// Uses are told as history and credited; what studies show is kept apart from them. No doses, no treatments, nothing for sale.
// Pictures come from iNaturalist under open licences. by names the photographer; from is the original. own() is for Chris's own pictures: check in Google Photos that nobody else shared them.
import type { ImageMetadata } from 'astro';
const imgs = import.meta.glob<{ default: ImageMetadata }>('../assets/plants/*.jpg', { eager: true });
const img = (name: string) => imgs[`../assets/plants/${name}.jpg`].default;

export interface PlantPicture { img: ImageMetadata; alt: string; caption: string; by: string; from?: string; licence?: string; focus?: string }
export interface Plant {
  slug: string; kind: 'Plant' | 'Fungus'; title: string; latin: string; lead: string;
  photos: [PlantPicture, PlantPicture];
  facts: [string, string][];
  meet: string[]; used: string[]; shows: string[];
  grow: [string, string][]; care: string[]; ask: string;
  sources: [string, string?][];
}
const pic = (name: string, alt: string, caption: string, id: number, by?: string, focus?: string): PlantPicture =>
  ({ img: img(name), alt, caption, by: by ?? 'iNaturalist, public domain', from: `https://www.inaturalist.org/observations/${id}`, licence: by && 'https://creativecommons.org/licenses/by/4.0/', focus });
const own = (name: string, alt: string, caption: string, focus?: string): PlantPicture => ({ img: img(name), alt, caption, by: 'my own', focus });
const cc = (name: string) => name;
const sanbi = (what: string, node: number): [string, string] => [`${what}: South African National Biodiversity Institute`, `https://pza.sanbi.org/node/${node}`];
const zones = (n: string) => `It grows in ${n} of the ten Heineken Green Zones I worked on with Greenpop and our community partners.`;

export const plants: Plant[] = [
  {
    slug: 'wilde-als', kind: 'Plant', title: 'Wilde als', latin: 'Artemisia afra',
    lead: 'Brush past it once and you will know it again anywhere: grey, bitter and strongly scented.',
    photos: [
      own('wilde-als-own', 'A tall, soft bush of wilde als with finely cut grey-green leaves, in a garden bed in full sun', 'Wilde als in one of the Green Zones, June 2024.', '35% 50%'),
      pic('wilde-als-2', 'A flowering stem of wilde als with small nodding cream-yellow heads', 'In flower, with small nodding heads.', 72886134)
    ],
    facts: [['Names', 'Wilde als (Afrikaans), umhlonyane (isiXhosa), mhlonyane (isiZulu), lengana (Setswana), zengana (Sesotho), African wormwood (English)'], ['Family', 'Asteraceae, the daisies'], ['Where it belongs', 'Damp slopes, streamsides and forest edges, from the Cederberg to Ethiopia'], ['Size', 'A soft shrub, up to about 2 metres'], ['In the wild', 'Not threatened (Least Concern)']],
    meet: [`Wilde als grows in thick, slightly untidy clumps, woody at the base and soft at the tips. Fine white hairs under the leaves give the whole plant its grey look. ${zones('four')}`, 'It is a good plant to begin with. It is hard to kill, it roots from a cutting, and there will always be some to give away.'],
    used: ['It is one of the best known medicinal plants in the country, used across many languages and peoples. The records speak of coughs, colds, fever, headache, colic, poor appetite and intestinal worms. A fresh leaf rolled into the nostril to clear a blocked nose is still very common.', 'It has been drunk as a bitter tea, breathed in as steam, used in washes and poultices, and steeped in brandy. People turned to it widely in the influenza epidemic of 1918. Outside the body it keeps moths and other insects away.'],
    shows: ['The scent comes from volatile oils, and chemists have counted dozens of separate compounds in them. In the laboratory, extracts act against some microbes and against inflammation. Good trials in people are still scarce, so its long reputation has not been tested the way a modern medicine would be.', 'It has a famous Chinese relative, Artemisia annua, which gave the world the malaria medicine artemisinin. The chemistry studies in a 2024 review did not report artemisinin in wilde als. The World Health Organization does not support using Artemisia plant material in any form to prevent or treat malaria. If you may have malaria, go to a clinic.'],
    grow: [['Sun and soil', 'Full sun is best, though it will take some shade. It copes with sand, loam or clay.'], ['New plants', 'Take cuttings in spring or summer, or lift an old clump and divide it.'], ['Pruning', 'Cut it back hard in winter. It answers with lush new growth in spring.'], ['Harvest', 'Pick leaf tips on a dry morning and dry them in the shade.']],
    care: ['Keep away from it in pregnancy and while breastfeeding, and ask a health professional before using it alongside other medicine or for a child.'],
    ask: 'Who in your family still knows this plant by its smell?',
    sources: [sanbi('Artemisia afra', 9770), ['A review of its uses, chemistry and safety, 2024', 'https://link.springer.com/article/10.1007/s43450-024-00598-5'], ['Artemisia and malaria: World Health Organization, 2019', 'https://www.who.int/news/item/10-10-2019-the-use-of-non-pharmaceutical-forms-of-artemisia']]
  },
  {
    slug: 'kooigoed', kind: 'Plant', title: 'Kooigoed', latin: 'Helichrysum petiolare',
    lead: 'A silver plant, soft enough to sleep on, whose smoke has carried prayers for generations.',
    photos: [
      pic('kooigoed-1', 'Round, felted, silver-grey leaves of kooigoed seen close up', 'The felted leaves.', 79256360),
      pic('kooigoed-2', 'Clusters of small creamy-yellow kooigoed flowers above green foliage', 'In flower, around midsummer.', 418052233, cc('Martjie Fia Fourie'))
    ],
    facts: [['Names', 'Kooigoed or kruie (Afrikaans), imphepho (isiXhosa), silver bush everlasting (English)'], ['Family', 'Asteraceae, the daisies'], ['Where it belongs', 'Sheltered slopes and forest edges in the Western Cape, Eastern Cape and KwaZulu-Natal'], ['Size', 'Up to 1 metre tall and about as wide'], ['In the wild', 'Not threatened']],
    meet: [`The Afrikaans name means bedding. The Khoikhoi slept on the leaves and flowers, and people out camping still do. ${zones('two')}`, 'A garden map of Pachamama from 2017 marks imphepho among the vegetables, so somebody had planted it there before my time.'],
    used: ['The leaves have been used for coughs, colds, fever and chest complaints, and laid on wounds to keep them clean. Rastafarian herbalists make an infusion of them.', 'Imphepho is a name shared by several species of Helichrysum. Its smoke is burned to cleanse a home and to call on the ancestors. That is a living practice with its own teachers, and I will leave the explaining to them.'],
    shows: ['The leaf oil contains 1,8-cineole, the compound that gives eucalyptus its smell, along with caryophyllene and pinene. In the laboratory some extracts slow the growth of bacteria such as Staphylococcus aureus.', 'A 2021 review of the South African species found only a few studies behind the traditional uses, and it reported no trials in people. One laboratory study also saw damage to the genetic material of cells at the strengths it tested. That does not show harm in people, and it is a reason to want better research.'],
    grow: [['Sun and soil', 'Full sun, or half a day of it, in soil that drains well.'], ['New plants', 'Cuttings are easiest. Seed can be sown in autumn.'], ['Pruning', 'It spreads fast, so cut it back now and then.'], ['Good company', 'It makes a soft edge to a path or a cover for a bare bank.']],
    care: ['Any smoke irritates the lungs, so keep a window open, and keep it away from babies and from anyone with asthma. Several species look alike. Ask for it by its botanical name.'],
    ask: 'What does the smoke of this plant remember, and who may speak of it?',
    sources: [sanbi('Helichrysum petiolare', 10381), ['South African Helichrysum species, uses and laboratory studies: a review, 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8398148'], ['The imphepho on the 2017 garden map: my own records of Pachamama']]
  },
  {
    slug: 'kankerbos', kind: 'Plant', title: 'Kankerbos', latin: 'Lessertia frutescens',
    lead: 'Red flowers, papery pods that float like lanterns, and a name that promises more than any plant should.',
    photos: [
      pic('kankerbos-1', 'Inflated red and green papery pods of kankerbos on a silvery branch, against blue sky', 'The papery pods.', 161791256, cc('Jacobus Retief')),
      pic('kankerbos-2', 'Hanging clusters of narrow scarlet kankerbos flowers in warm light', 'In flower, from spring to early summer.', 35332014)
    ],
    facts: [['Names', 'Kankerbos (Afrikaans), umnwele (isiXhosa and isiZulu), sutherlandia, cancer bush or balloon pea (English)'], ['Older botanical name', 'Sutherlandia frutescens'], ['Family', 'Fabaceae, the peas'], ['Where it belongs', 'Dry country, from the Western Cape and Karoo to Namibia and Botswana'], ['Size', 'Half a metre to 1 metre'], ['In the wild', 'Not threatened (Least Concern)']],
    meet: ['This is a quick, generous shrub that lives only a few years and seeds itself before it goes. As a legume it belongs to the family of plants that feed the soil as well as the eye.', 'It was already growing among the vegetables on the 2017 garden map of Pachamama.'],
    used: ['The Khoi, San and Nama washed wounds with it and took it for fevers. Later settlers used it for chicken pox, stomach trouble and eye complaints. Today people reach for it when they are worn down, stressed or not eating, and as a bitter tonic before a meal.'],
    shows: ['The name comes from an old belief that it could treat cancer. Laboratory work has looked promising, and this has not been shown in people.', 'It is one of the few plants on this list with a careful South African trial behind it. Researchers gave it or a placebo to adults living with HIV. It did not change their viral load or their CD4 count. Two people who took it with isoniazid, a medicine that prevents tuberculosis, developed tuberculosis, and the researchers asked for that possible interaction to be studied.'],
    grow: [['Sun and soil', 'Full sun and drained soil. Once settled it needs little water.'], ['From seed', 'Soak the seed overnight in hot water and sow in autumn or spring. It comes up in two to three weeks.'], ['Placing', 'Plant three or five together for a fuller bush.'], ['Letting go', 'Pull out the old plants and let the seedlings take their place.']],
    care: ['Do not take it with isoniazid, with HIV medicine such as atazanavir, or with other regular medicine, without speaking to your doctor. Leave it alone in pregnancy. If you are being treated for cancer, tuberculosis or HIV, please stay with your treatment.'],
    ask: 'What do we do to a plant when we name it after our greatest fear?',
    sources: [sanbi('Lessertia frutescens', 11023), ['Evidence and cautions: Memorial Sloan Kettering Cancer Center', 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/sutherlandia-frutescens'], ['The South African trial, 2015', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4506018']]
  },
  {
    slug: 'buchu', kind: 'Plant', title: 'Buchu', latin: 'Agathosma betulina',
    lead: 'A small fynbos shrub with star-shaped flowers, a scent of blackcurrant, and a long history of being wanted.',
    photos: [
      pic('buchu-1', 'White, star-shaped buchu flowers on reddish upright stems with small rounded leaves', 'The small rounded leaves and starry flowers.', 97190255, cc('Matt Berger')),
      pic('buchu-2', 'A buchu bush covered in pale pink flowers on a dry fynbos slope', 'A pink-flowered bush on a fynbos slope.', 97280583, cc('Matt Berger'))
    ],
    facts: [['Names', 'Buchu, or boegoe (Afrikaans); round leaf buchu tells it from its relatives'], ['Family', 'Rutaceae, the citrus family'], ['Where it belongs', 'Rocky sandstone slopes in the mountains of the Western Cape'], ['After fire', 'It sprouts again from its base']],
    meet: ['Rub a leaf and you can smell the citrus family in it. Buchu belongs to the fynbos and to its fires, and it does not travel well. That makes it a harder garden plant than the others here.', 'It is also a lesson in demand. When prices climbed in the 1990s, wild plants were cut faster than they could recover.'],
    used: ['The Khoi and San used buchu for body and spirit long before anybody wrote it down. It was mixed with fat for the skin, and taken for the stomach, the kidneys and the bladder, for colds and for aching joints. In the 1800s it became a fashionable medicine in Europe and America.'],
    shows: ['The leaf oil holds diosphenol, limonene, menthone and a little pulegone. Diosphenol and some sulphur compounds give that blackcurrant note, and food makers buy the oil for its flavour.', 'For all its history, very little has been tested in people. A 2022 review found one placebo-controlled study, of 30 men, in which a gel containing the oil eased muscle pain after exercise. The reviewers say that clinical studies are urgently needed.'],
    grow: [['Soil', 'Poor, acid, sandy ground that drains fast. No manure and no rich compost.'], ['Sun', 'Full sun with moving air, as on a mountain slope.'], ['Which one', 'Buy a named plant from a fynbos nursery. Grown outside its home range, buchu has crossed with its relatives.'], ['Harvest', 'Cut lightly and then let it rest. A study in the Cape supports the older custom of three years between harvests.']],
    care: ['Avoid buchu in pregnancy, because it can stimulate the womb. It can also irritate the stomach and the kidneys. The oil of its relative, oval leaf buchu, carries more pulegone, which can harm the liver.'],
    ask: 'What would it mean to want something and still wait three years for it?',
    sources: [['Buchu, its history, chemistry and safety: a review, 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8859318/'], ['Cautions: Drugs.com, from the Review of Natural Products', 'https://www.drugs.com/npp/buchu.html'], ['How buchu recovers after harvest: a University of Cape Town thesis, 2003', 'https://science.uct.ac.za/media/145531']]
  },
  {
    slug: 'sceletium', kind: 'Plant', title: 'Sceletium', latin: 'Sceletium tortuosum',
    lead: 'A small creeping succulent of the dry country that people have chewed to lift the heart for a very long time.',
    photos: [
      pic('sceletium-1', 'Sceletium in full flower among stones, with many fine white petals and yellow centres', 'In flower among the stones.', 187630572, cc('Thomas Koffel')),
      pic('sceletium-2', 'Plump green and pink sceletium leaves wrapped in the lacy skeletons of older leaves', 'Old leaves dry to a lace of veins, which gives the plant its name.', 22559971)
    ],
    facts: [['Names', 'Kanna (Khoi), kougoed (Afrikaans, something to chew)'], ['Family', 'Aizoaceae, the vygies'], ['Where it belongs', 'Quartz patches and the half shade of bushes, from Namaqualand to Montagu and Aberdeen'], ['Lifespan', 'About 3 to 5 years'], ['In the wild', 'Listed as Least Concern, with heavy pressure from wild harvesting']],
    meet: ['You could walk straight past it. Then you notice the old leaves, dried to a skeleton of veins and wrapped around the new ones to shade them. It grows through the cooler months and sleeps through the summer.'],
    used: ['San hunters and Khoi herders chewed it, for company and for ceremony, to lift the mood and to quieten hunger and thirst. Traditionally the plant was crushed and fermented in the sun before it was dried.', 'That knowledge is now part of the law’s history too. In 2010 South Africa’s first bioprospecting licence was issued for a sceletium extract. Royalties go to the South African San Council, and half of the San’s share goes to the communities of Paulshoek and Nourivier.'],
    shows: ['Its main alkaloids are mesembrine, mesembrenone and their relatives. They slow the reuptake of serotonin, which is also how many antidepressants work.', 'The human trials are small and mostly in healthy volunteers. One brain imaging study of 16 people found a calmer response to fearful pictures. Others found modest changes in mood, sleep or thinking, or nothing clear at all. It is an interesting plant with a young science.'],
    grow: [['Soil', 'Open, gritty, loamy soil in a pot with good drainage.'], ['Light', 'A sunny windowsill, or bright light with some shelter from the fiercest sun.'], ['Water', 'Water in autumn, winter and spring. Keep it dry in summer while it rests.'], ['New plants', 'Cuttings root readily in sand. Seed is slower and less certain.']],
    care: ['Because it acts on serotonin, do not combine it with antidepressants, sedatives or medicine for anxiety unless your doctor agrees. Avoid it in pregnancy and while breastfeeding. Never collect it from the wild.'],
    ask: 'When something lifts your heart, do you know who found it first?',
    sources: [sanbi('Sceletium tortuosum', 10920), ['Traditional use, trials and cautions: Drugs.com, from the Review of Natural Products', 'https://www.drugs.com/npp/sceletium-tortuosum.html'], ['The first bioprospecting licence: South African government news, 2010', 'https://www.sanews.gov.za/south-africa/10-000-san-benefit-bio-prospecting-license']]
  },
  {
    slug: 'wilde-dagga', kind: 'Plant', title: 'Wilde dagga', latin: 'Leonotis leonurus',
    lead: 'Whorls of furry orange flowers, stacked up a square stem, with a sunbird at the top.',
    photos: [
      pic('wilde-dagga-2', 'A tall stand of wilde dagga with tiers of orange flowers at the edge of dark bush', 'A stand in full flower.', 11452942),
      pic('wilde-dagga-1', 'A spike of tubular orange wilde dagga flowers in dense whorls', 'The flowers open in tiers, one ring above another.', 11205664)
    ],
    facts: [['Names', 'Wildedagga or duiwelstabak (Afrikaans), umfincafincane (isiXhosa and isiZulu), lion’s ear (English)'], ['Family', 'Lamiaceae, the mints'], ['Where it belongs', 'Grassland, rocky ground and forest edges over much of South Africa, most of all in the wetter east and south'], ['Size', '2 to 3 metres tall'], ['In the wild', 'Not threatened (Least Concern)']],
    meet: [`This one feeds others first. Sunbirds drink from the long orange tubes, bees and butterflies come too, and ants carry off the seed. ${zones('seven')}`, 'It was in my 2017 planting plan for Lithos as well, at the feet of the young trees, to be cut for mulch. Healing plants can work for the soil before they do anything for us.'],
    used: ['Teas, baths and washes made from the leaves and flowers have a long history, for coughs, colds, fever, headache, itchy skin and muscle cramps. The plant was used for snakebite, and planted to keep snakes away. Farmers gave it to cattle and to poultry.', 'Early travellers wrote that the dried leaves and flowers were smoked, which is where the name comes from. It is a mint. It is not related to cannabis.'],
    shows: ['In mice and rats, extracts of the leaf eased pain and inflammation and lowered blood sugar. I found no good trials in people.', 'The animal studies also carry a warning. High doses harmed the organs and blood of rats and killed some of them, and the researchers advised caution. Please do not treat snakebite with this or any other plant. Go straight to a hospital.'],
    grow: [['Sun and soil', 'Full sun and well-drained soil with plenty of compost.'], ['Water and frost', 'Water it well in summer. It takes a dry winter and moderate frost under a thick mulch.'], ['Pruning', 'Cut it down almost to the ground at the end of winter, then feed it.'], ['New plants', 'Sow in spring, take cuttings or divide a big clump. It often seeds itself.']],
    care: ['Smoking it has caused dizziness, nausea and blurred vision. Avoid it in pregnancy, and do not use it with medicine for blood sugar without advice.'],
    ask: 'Who does your garden feed before it feeds you?',
    sources: [sanbi('Leonotis leonurus', 10505), ['The 2017 planting plan: my own records of Lithos']]
  },
  {
    slug: 'lions-mane', kind: 'Fungus', title: 'Lion’s mane', latin: 'Hericium erinaceus',
    lead: 'A white waterfall growing out of a tree. It is good to eat, and a careful subject to write about.',
    photos: [
      pic('lions-mane-1', 'A shaggy white lion’s mane mushroom hanging from the trunk of a forest tree', 'On a living trunk.', 9807255, cc('Katja Schulz')),
      pic('lions-mane-2', 'Long cream-coloured spines of a lion’s mane mushroom seen close up on bark', 'It carries its spores on spines, where other mushrooms have gills.', 4516268, cc('Katya on iNaturalist'))
    ],
    facts: [['Names', 'Yamabushitake (Japanese), lion’s mane (English)'], ['What it is', 'A toothed fungus that lives on hardwood trees'], ['Where it belongs', 'The forests of North America, Europe and Asia'], ['In South Africa', 'Grown indoors by specialist growers']],
    meet: ['Most mushrooms carry their spores on gills or in pores. This one lets down hundreds of soft white spines. In the kitchen it is tender and mild, and many people compare it to crab.'],
    used: ['It has been food and medicine in China and Japan for centuries, and it is listed in the Chinese pharmacopoeia, traditionally for the stomach and for general strength.'],
    shows: ['Two groups of compounds draw the interest: hericenones in the mushroom and erinacines in the mycelium. In the laboratory and in animals they encourage the growth of nerve cells.', 'The human trials are small and short, and they point in different directions. In one study of 30 people with mild memory problems, scores rose while they took it and fell again when they stopped. In other groups, mostly young and healthy, there was little or no change. It is a hopeful question, still open.'],
    grow: [['Substrate', 'Sterilised hardwood sawdust, usually enriched with bran, in a bag or a block.'], ['Air and damp', 'Cool, fresh, humid air. In stale air the spines grow long and thin.'], ['An easy start', 'A ready-made block from a local grower is the simplest way to see it happen.'], ['Harvest', 'Pick it while it is white and firm, before it yellows.']],
    care: ['Upset stomachs and skin rashes have been reported in trials. If you are allergic to mushrooms, leave it out. Never eat a wild mushroom unless someone trained has held it and named it.'],
    ask: 'What are you hoping to remember?',
    sources: [['The human trials so far: Alzheimer’s Drug Discovery Foundation', 'https://www.alzdiscovery.org/uploads/cognitive_vitality_media/Lion_s-Mane-UPDATE.pdf']]
  },
  {
    slug: 'reishi', kind: 'Fungus', title: 'Reishi', latin: 'Ganoderma lucidum',
    lead: 'A red bracket with a varnished shine. It eats dead wood and has been painted, carved and prized for centuries.',
    photos: [
      pic('reishi-1', 'Two glossy red-orange reishi brackets growing beside an old log', 'Two young brackets beside a log.', 86690130, cc('Tatiana Strus')),
      pic('reishi-2', 'A single dark red, ridged reishi bracket growing out of mossy wood', 'An older bracket on mossy wood.', 261255684, cc('Scott Shanks'))
    ],
    facts: [['Names', 'Lingzhi (Chinese), reishi (Japanese)'], ['What it is', 'A woody bracket fungus'], ['Where it belongs', 'Dead and dying hardwood. Ganoderma is a large family with many close relatives around the world, and they are easily confused'], ['Texture', 'Corky and bitter, never eaten as a vegetable']],
    meet: ['In May 2017 I took an advanced mushroom growing course, and two of the cultures I started there were reishi. The mushroom farm I was planning stayed on paper.', 'Fungi like this one are the forest’s recyclers. They take a fallen trunk apart and hand it back to the soil.'],
    used: ['It holds an important place in the traditional medicine of China, Japan and Korea, where it has been used for energy, for sleep and for a long life. It was simmered or steeped, because it is far too hard to chew.'],
    shows: ['The compounds studied most are beta-glucans, which are long sugars, and triterpenes, which make it bitter. Small studies report effects on the immune system, on anxiety and on urinary symptoms in men. Randomised trials did not support using it to protect the heart in people with type 2 diabetes.', 'Cancer centres have looked at it closely because so many patients ask. Their view is that more research is needed before anyone can say it is safe and useful beside treatment.'],
    grow: [['On logs', 'Freshly cut hardwood logs are drilled, filled with spawn and sealed with wax.'], ['Patience', 'The fungus needs 9 to 18 months to run through a log. The logs are then half buried under a little soil in a warm, damp place.'], ['On sawdust', 'Blocks are quicker, and take a few months from start to finish.'], ['Harvest', 'Cut it when the pale growing edge has turned red.']],
    care: ['Reishi can increase the risk of bleeding with blood thinners, and may work against medicine that calms the immune system. Liver injury has been reported, once with a death, in people taking the powder. Speak to your doctor first.'],
    ask: 'What in your life is ready to be taken apart and given back?',
    sources: [['Evidence and cautions: Memorial Sloan Kettering Cancer Center', 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/reishi-mushroom'], ['Growing reishi: Oregon State University', 'https://extension.oregonstate.edu/catalog/pub/em-9364-nontimber-forest-products-small-woodland-owners-reishi-mushroom-growing-guide'], ['The 2017 cultures: my own notes from the course']]
  },
  {
    slug: 'cordyceps', kind: 'Fungus', title: 'Cordyceps', latin: 'Cordyceps militaris',
    lead: 'A small orange club that grows out of an insect, and a good reason to look twice at a label.',
    photos: [
      pic('cordyceps-2', 'A single bright orange cordyceps club standing up from the forest floor', 'One orange club, a few centimetres tall.', 35697710, cc('Enrico Tomschke')),
      pic('cordyceps-1', 'Three orange cordyceps clubs growing out of a buried insect pupa among moss', 'Dug up to show the insect it grew from.', 178765004, cc('Alan Rockefeller'))
    ],
    facts: [['The one to grow', 'Cordyceps militaris, orange, cultivated on a large scale'], ['The famous one', 'Ophiocordyceps sinensis, the caterpillar fungus, yartsa gunbu in Tibetan'], ['What they are', 'Fungi that live on insects'], ['Where the famous one belongs', 'Alpine meadows above about 3,000 metres on the Tibetan Plateau and in the Himalaya']],
    meet: ['The spores of this fungus find an insect underground, feed on it, and send up a small bright club. It is strange, and it is also one of the ways a forest keeps its insects in balance.', 'Two different species share the name in the shops, so it matters which one you mean.'],
    used: ['The caterpillar fungus is prized in Tibetan and Chinese medicine, for strength, for the lungs and for recovery. For many mountain families the spring harvest is the largest part of a year’s cash.', 'That fame has a cost. Overharvesting and a warming climate are shrinking the wild populations, and people have died in conflicts over the harvest.'],
    shows: ['The compound that gets the attention is cordycepin, which resembles one of the building blocks of our own cells. Most of the research on it has been done in cells and animals.', 'Trials in people are few. In one, 40 healthy adults drank a cordyceps drink or a placebo for eight weeks. Some measures of immune activity went up, and no one withdrew because of side effects. The authors ask for larger studies.'],
    grow: [['Substrate', 'Growers use sterilised grain such as rice, so no insects are needed. In China it is also grown on silkworm pupae.'], ['Conditions', 'Clean work, cool rooms and light, which brings out the orange.'], ['Level', 'This is a grower’s project. Start with oyster mushrooms and work your way here.'], ['Buying', 'Look for the full name, Cordyceps militaris, and the word cultivated.']],
    care: ['Little is known about long use. Ask a doctor first if you take medicine for your immune system, blood sugar or blood clotting, and avoid it in pregnancy.'],
    ask: 'Does the thing you want need to come from the wild?',
    sources: [['The caterpillar fungus, its decline and its cultivation: a review, 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12734330/'], ['Cordyceps compounds and studies: a review', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7898063'], ['The trial with 40 healthy adults, 2024', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10997757/']]
  }
];
