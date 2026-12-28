// The 88 constellations: their names, and what each one stands for
export const CON=Object.fromEntries(`And Andromeda|the princess
Ant Antlia|the air pump
Aps Apus|the bird of paradise
Aqr Aquarius|the water carrier
Aql Aquila|the eagle
Ara Ara|the altar
Ari Aries|the ram
Aur Auriga|the charioteer
Boo Boötes|the herdsman
Cae Caelum|the chisel
Cam Camelopardalis|the giraffe
Cnc Cancer|the crab
CVn Canes Venatici|the hunting dogs
CMa Canis Major|the great dog
CMi Canis Minor|the little dog
Cap Capricornus|the sea goat
Car Carina|the keel of a ship
Cas Cassiopeia|the queen
Cen Centaurus|the centaur
Cep Cepheus|the king
Cet Cetus|the sea monster
Cha Chamaeleon|the chameleon
Cir Circinus|the compasses
Col Columba|the dove
Com Coma Berenices|Berenice’s hair
CrA Corona Australis|the southern crown
CrB Corona Borealis|the northern crown
Crv Corvus|the crow
Crt Crater|the cup
Cru Southern Cross|also called Crux
Cyg Cygnus|the swan
Del Delphinus|the dolphin
Dor Dorado|the dolphinfish
Dra Draco|the dragon
Equ Equuleus|the little horse
Eri Eridanus|the river
For Fornax|the furnace
Gem Gemini|the twins
Gru Grus|the crane
Her Hercules|the hero
Hor Horologium|the clock
Hya Hydra|the water snake
Hyi Hydrus|the southern water snake
Ind Indus|named for a person of the Indies
Lac Lacerta|the lizard
Leo Leo|the lion
LMi Leo Minor|the little lion
Lep Lepus|the hare
Lib Libra|the scales
Lup Lupus|the wolf
Lyn Lynx|the lynx
Lyr Lyra|the lyre
Men Mensa|named after Table Mountain
Mic Microscopium|the microscope
Mon Monoceros|the unicorn
Mus Musca|the fly
Nor Norma|the set square
Oct Octans|the octant, home of the south pole of the sky
Oph Ophiuchus|the serpent bearer
Ori Orion|the hunter
Pav Pavo|the peacock
Peg Pegasus|the winged horse
Per Perseus|the hero
Phe Phoenix|the firebird
Pic Pictor|the painter’s easel
Psc Pisces|the fishes
PsA Piscis Austrinus|the southern fish
Pup Puppis|the stern of a ship
Pyx Pyxis|the ship’s compass
Ret Reticulum|the net
Sge Sagitta|the arrow
Sgr Sagittarius|the archer
Sco Scorpius|the scorpion
Scl Sculptor|the sculptor
Sct Scutum|the shield
Ser Serpens|the serpent
Sex Sextans|the sextant
Tau Taurus|the bull
Tel Telescopium|the telescope
Tri Triangulum|the triangle
TrA Triangulum Australe|the southern triangle
Tuc Tucana|the toucan
UMa Ursa Major|the great bear
UMi Ursa Minor|the little bear
Vel Vela|the sails
Vir Virgo|the maiden
Vol Volans|the flying fish
Vul Vulpecula|the little fox`.split('\n').map(r=>{const [a,b]=r.split('|');return[a.slice(0,3),[a.slice(4),b]]}));
// the ones most people look for, named first when space is short
export const WELL='Ori Cru Sco CMa Tau Cen Leo Gem Sgr Car Vir Aur Peg Cyg Aql Lyr UMa Cas Psc Aqr Ari Cnc Lib Cap Eri Gru Pav Lep Tuc Phe Vel Pup'.split(' ');
