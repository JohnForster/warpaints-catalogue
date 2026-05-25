export interface PaintSet {
  id: string;
  label: string;
  count: number;
  color: string;
  border: string;
  group: 'warpaint' | 'gm';
}

export const SETS: PaintSet[] = [
  { id: 'starter',    label: 'Starter Set',          count: 11,  color: '#4CAF50', border: '#2E7D32', group: 'warpaint' },
  { id: 'mostwanted', label: 'Most Wanted Set',       count: 22,  color: '#2196F3', border: '#0D47A1', group: 'warpaint' },
  { id: 'mega',       label: 'Mega Set',              count: 50,  color: '#FF9800', border: '#E65100', group: 'warpaint' },
  { id: 'wargamers',  label: 'Wargamers Set',         count: 102, color: '#9C27B0', border: '#4A148C', group: 'warpaint' },
  { id: 'adventure',  label: 'Adventure Starter',     count: 15,  color: '#E53935', border: '#7f0000', group: 'gm' },
  { id: 'wandering',  label: 'Wandering Monsters',    count: 15,  color: '#00897B', border: '#004D40', group: 'gm' },
  { id: 'wilderness', label: 'Wilderness Adventures', count: 15,  color: '#827717', border: '#3E2723', group: 'gm' },
];

export const setMembership: Record<string, Set<string>> = {
  starter: new Set([
    'Matt Black','Matt White','Leather Brown','Ultramarine Blue','Greenskin','Daemonic Yellow',
    'Pure Red','Plate Mail Metal','Greedy Gold','Strong Tone','Brush-On Primer',
  ]),
  mostwanted: new Set([
    'Night Sky','Uniform Grey','Skeleton Bone','Brainmatter Beige','Dragon Red','Basilisk Red',
    'Talisman Teal','Wild Green','Olive Drab','Warped Yellow','Burning Ore','Warlock Magenta',
    'Cultist Purple','Baron Blue','Jasper Skin','Onyx Skin','Dark Skin Shade','True Copper',
    'Gun Metal','Disgusting Slime','Dry Blood','Brush-On Primer',
  ]),
  mega: new Set([
    'Matt Black','Deep Grey','Ash Grey','Matt White','Dorado Skin','Barbarian Flesh','Topaz Skin',
    'Onyx Skin','Thunderous Blue','Wolf Grey','Ultramarine Blue','Imperial Navy','Crystal Blue',
    'Bright Sapphire','Abyssal Blue','Hydra Turquoise','Marine Mist','Pharaoh Guard','Aqua Alchemy',
    'Angel Green','Greenskin','Rainforest','Autumn Sage','Army Green','Necrotic Flesh','Desert Yellow',
    'Daemonic Yellow','Ice Yellow','Ancient Stone','Oak Brown','Fur Brown','Pure Red','Lava Orange',
    'Wicked Pink','Alien Purple','Magecast Magenta','Mulled Berry','Basilisk Red','Wyvern Fury',
    'Weapon Bronze','Greedy Gold','Plate Mail Metal','True Blood','Fresh Rust','Oozing Vomit',
    'Soft Tone','Strong Skin Shade','Dark Tone','Strong Tone',
  ]),
  wargamers: new Set([
    'Matt Black','Uniform Grey','Grey Castle','Great Hall Grey','Brainmatter Beige','Matt White',
    'Night Sky','Stratos Blue','Runic Cobalt','Triumphant Navy','Gothic Blue','Alpha Blue','Baron Blue',
    'Regal Blue','Royal Blue','Arctic Gem','Deep Ocean Blue','Tidal Blue','Aegis Aqua','Deep Azure',
    'Turquoise Siren','Aquamarine','Neptune Glow','Scarab Green','Temple Gate Teal','Aqua Alchemy',
    'Guardian Green','Eternal Hunt','Ferocious Green','Emerald Forest','Leafy Green','Electric Lime',
    'Afterglow','Evergreen Fog','Patagon Pine','Forest Faun','Tundra Taupe','Prairie Ochre',
    'Woodland Camo','Camouflage Green','Olive Drab','Grotesque Green','Brigandine Brown','Bootstrap Brown',
    'Leather Brown','Paratrooper Tan','Command Khaki','Urban Buff','Wasteland Clay','Barren Dune',
    'Dusty Skull','Tomb King Tan','Skeleton Bone','Pale Sand','Demigod Flames','Warped Yellow',
    'Space Dust','Burning Ore','Flickering Flame','Inner Light','Resplendent Red','Legendary Red',
    'Violent Vermillion','Tree Ancient','Dryad Brown','Ruddy Umber','Buffed Hide','Molten Lava',
    'Glowing Inferno','Fiendish Yellow','Mossy Green','Amulet Aqua','Vivid Volt','Medieval Forest',
    'Boney Spikes','Ancient Stone','Obsidian Skin','Mocca Skin','Amber Skin','Quartz Skin','Opal Skin',
    'Pearl Skin','Carnelian Skin','Tiger Eye Skin','Raging Rouge','Sacred Scarlet','Blood Chalice',
    'Raging Rose','Angelic Red','Spellbound Fuchsia','Enchanted Pink','Diviner Light','Impish Rouge',
    'Pixie Pink','Weird Elixir','Pink Potion','Doomfire Drab','Elder Flower','Forbidden Fruit',
    'Figgy Pink','Wilted Rose','Diabolic Plum','Hexed Violet','Violet Lavender','Kraken Lavender',
    'Terrestial Titan','Augur Blue','Shieldwall Blue','Phalanx Blue','Worn Stone','Company Grey',
    'Brigade Grey','Gargoyle Grey','True Copper','Gun Metal','Weapon Bronze',
  ]),
  adventure: new Set([
    'Matt Black','Uniform Grey','Matt White','Daemonic Yellow','Crystal Blue','Pure Red','Greenskin',
    'Leather Brown','Barbarian Flesh','Burning Ore','Plate Mail Metal','Greedy Gold','Strong Tone',
    'True Blood','Brush-On Primer',
  ]),
  wandering: new Set([
    'Mulled Berry','Glowing Inferno','Boney Spikes','Magecast Magenta','Deep Ocean Blue','Wolf Grey',
    'Marine Mist','Brigandine Brown','Prairie Ochre','Necrotic Flesh','Eternal Hunt','True Copper',
    'Dark Tone','Fresh Rust','Brush-On Primer',
  ]),
  wilderness: new Set([
    'Leafy Green','Scarab Green','Medieval Forest','Ultramarine Blue','Dragon Red','Alien Purple',
    'Ice Yellow','Oak Brown','Carnelian Skin','Topaz Skin','Plate Mail Metal','Dark Tone',
    'Fresh Rust','Oozing Vomit','Brush-On Primer',
  ]),
};

export const gmNames: Record<string, Record<string, string>> = {
  adventure: {
    'Matt Black': 'Chaotic Black', 'Uniform Grey': 'Orc Grey', 'Matt White': 'Lawful White',
    'Daemonic Yellow': 'Angelic Yellow', 'Crystal Blue': 'Kraken Blue', 'Pure Red': 'Neutral Red',
    'Greenskin': 'Elven Green', 'Leather Brown': 'Soft Leather', 'Barbarian Flesh': 'Rosy Skin',
    'Burning Ore': 'Wildfire Orange', 'Plate Mail Metal': 'Plate Mail Metal', 'Greedy Gold': 'Dwarf Gold',
    'Strong Tone': 'Strong Tone', 'True Blood': 'Fresh Blood', 'Brush-On Primer': 'Brush-On Primer',
  },
  wandering: {
    'Mulled Berry': 'Dungeon Fungus', 'Glowing Inferno': 'Phantasmal Illusion', 'Boney Spikes': 'Skeleton Bones',
    'Magecast Magenta': 'Mutant Purple', 'Deep Ocean Blue': 'Magi Missile', 'Wolf Grey': 'Lycanthrope Grey',
    'Marine Mist': 'Gorgon Skin', 'Brigandine Brown': 'Rigid Leather', 'Prairie Ochre': 'Warlock Hex',
    'Necrotic Flesh': 'Zombie Flesh', 'Eternal Hunt': 'Cursed Weapon', 'True Copper': 'Copper Coin',
    'Dark Tone': 'Dark Tone', 'Fresh Rust': 'True Rust', 'Brush-On Primer': 'Brush-On Primer',
  },
  wilderness: {
    'Leafy Green': 'Dryad Green', 'Scarab Green': 'Polymorph Green', 'Medieval Forest': 'Poisoned Leaf',
    'Ultramarine Blue': 'Aesir Gem', 'Dragon Red': 'Fire Dragon', 'Alien Purple': 'Wyrm Blood',
    'Ice Yellow': 'Hobgoblin Yellow', 'Oak Brown': 'Bear Brown', 'Carnelian Skin': 'Carnelian Skin',
    'Topaz Skin': 'Topaz Skin', 'Plate Mail Metal': 'Meteorite Metal', 'Dark Tone': 'Swamp Tone',
    'Fresh Rust': 'Rust Tone', 'Oozing Vomit': 'Cauldron Ooze', 'Brush-On Primer': 'Brush-On Primer',
  },
};
