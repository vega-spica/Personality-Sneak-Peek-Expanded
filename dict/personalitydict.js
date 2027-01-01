// if a personality's opacity looks odd, set transparencyFix to "true" for the entry and compare.
// it's a bandage fix for now, but if it looks closer to the in-game render then it's better than nothing.
const personalityJson = {
	"[None]" : {
		"back" : "",
		"front" : ""
	},
	"1000-Day Light's": {
		"each": "aura_s_1000days",
		"back": "back",
		"front": "front"
	},
	/*test custom entry
	"1000-Day Light's (Numberless)": {
		"each": "aura_s_1000days_CUSTOM",
		"back": "back",
		"front": "front"
	},*/
	"1000-Day Night's": {
		"each": "aura_s_1000nights",
		"back": "back",
		"front": "front"
	},
	"Absolute": {
		"each": "aura_s_usirping_absolutic",
		"back": "back_a",
		"front": "front_a"
	},
	"Abundant" : {
		"back" : "aura_e_emart",
		"front" : "aura_e_emart"
	},
	"Abyssal" : {
		"back" : "aura_s_abyss",
		"front" : "aura_s_abyss"
	},
	"Adamant" : {
		"back" : "aura_b_navy",
		"front" : ""
	},
	"Affable" : {
		"back" : "aura_s_xmas_b",
		"front" : "aura_s_xmas_b"
	},
	"Affable Liberated": {
		"each": "aura_s_liberated",
		"back": "back_b",
		"front": "front_b"
	},
	"Amicable": {
		"each": "aura_s_affectionate",
		"transparencyFix": true,
		"back": "back",
		"front": "front"
	},
	"Angry": {
		"each": "aura_a4",
		"back": "back_a",
		"front": "front_a"
	},
	"Apocalyptic" : {
		"back" : "aura_s_end",
		"front" : "aura_s_end"
	},
	"Aristocratic": {
		"each": "aura_s_aristocratic",
		"back": "back",
		"front": "front"
	},
	"Arrogant" : {
		"back" : "aura_a_red",
		"front" : "a"
	},
	"Baleful" : {
		"back" : "aura_s_dark",
		"front" : "aura_s_dark"
	},
	"Bashful" : {
		"back" : "aura_b_whight",
		"front" : ""
	},
	"Benevolent" : {
		"back" : "aura_a2_pink",
		"front" : "a2"
	},
	"Black Moon": {
		"each": "aura_s_fullmoon",
		"back": "back_a",
		"front": "front_a"
	},
	"Black Moon (Fly) [Unused]": {
		"each": "aura_s_fullmoon",
		"back": "back_a_fly",
		"front": "front_a"
	},
	"Blazing": {
		"each": "aura_s_blazing_tenebris",
		"back": "back_a",
		"front": "front_a"
	},
	"Blessed": {
		"each": "aura_s_holy_blessed",
		"back": "back_b",
		"front": "front_b"
	},
	"Blue Moon" : {
		"back" : "aura_s_moon_blue",
		"front" : "aura_s_transparent_blue"
	},
	"Blue Moon (Fly)" : {
		"back" : "aura_s_moon_blue_fly",
		"front" : "aura_s_transparent_blue_fly"
	},
	"Bold" : {
		"back" : "aura_b_sky",
		"front" : ""
	},
	"Brave" : {
		"back" : "aura_b_red",
		"front" : ""
	},
	"Brilliant": {
		"each": "aura_a_dazzling",
		"back": "back",
		"front": "front"
	},
	"Bubbly": {
		"each": "aura_s_popping_melting",
		"back": "back_a",
		"front": "front_a"
	},
	"Bygone": {
		"each": "aura_s_former",
		"back": "back",
		"front": "front"
	},
	"Calm" : {
		"back" : "aura_b_brown",
		"front" : ""
	},
	"Capable" : {
		"back" : "aura_s_bluelight",
		"front" : "aura_s_bluelight"
	},
	"Careful" : {
		"back" : "aura_b_black",
		"front" : ""
	},
	"Changing": {
		"each": "aura_s_growth_evolving",
		"back": "back_b",
		"front": "front_b"
	},
	"Chaotic" : {
		"back" : "aura_s_blackblue",
		"front" : "aura_s_blackblue"
	},
	"Charming" : {
		"back" : "aura_a_yellow",
		"front" : "a"
	},
	"Chatty": {
		"each": "aura_a_talkative",
		"back": "back",
		"front": "front"
	},
	"Cheerful" : {
		"back" : "aura_a2_orange",
		"front" : "a2"
	},
	"Chilling Spring": {
		"each": "aura_s_frostyspring",
		"back": "back",
		"front": "front"
	},
	"Christmas" : {
		"back" : "aura_s_xmas_a",
		"front" : "aura_s_xmas_a"
	},
	"Classy" : {
		"back" : "aura_s_pearl",
		"front" : "aura_s_pearl"
	},
	"Clever" : {
		"each" : "aura_s_smart",
		"back" : "back",
		"front" : "front"
	},
	"Clumsy" : {
		"back" : "aura_a2_purple",
		"front" : "a2"
	},
	"Cold Moon": {
		"each": "aura_s_event_2509",
		"transparencyFix": true,
		"back": "back_c",
		"front": "front_c"
	},
	"Conqueror": {
		"each": "aura_s_conquerors",
		"back": "back",
		"front": "front"
	},
	"Cozy": {
		"each": "aura_s_signature",
		"back": "back_a",
		"front": "front_a"
	},
	"Creepy": {
		"each": "aura_s_halloween",
		"back": "back_a",
		"front": "front_a"
	},
	"Creepy (Fly) [Unused]": {
		"each": "aura_s_halloween",
		"back": "back_a_fly",
		"front": "front_a"
	},
	"Curious" : {
		"back" : "aura_a2_green",
		"front" : "a2"
	},
	"Cute": {
		"each": "aura_s_stardust",
		"back": "back_b",
		"front": "front_b"
	},
	"Dawn" : {
		"back" : "aura_a2_white",
		"front" : "a2_whitegold"
	},
	"Delicate": {
		"each": "aura_s_delicate",
		"back": "back",
		"front": "front"
	},
	"Destruction": {
		"each": "aura_s_ruinous",
		"back": "back",
		"front": "front"
	},
	"Determined": {
		"each": "aura_s_gritty",
		"back": "back",
		"front": "front"
	},
	"Developing": {
		"each": "aura_s_growth_evolving",
		"back": "back_a",
		"front": "front_a"
	},
	"Devouring": {
		"each": "aura_a_devouring",
		"back": "back",
		"front": "front"
	},
	"Dimensional": {
		"each": "aura_s_dimensional",
		"back": "back",
		"front": "front"
	},
	"Distorted Liberated": {
		"each": "aura_s_liberated",
		"back": "back_c",
		"front": "front_c"
	},
	"Distracted" : {
		"back" : "aura_s_mint",
		"front" : "aura_s_champion2"
	},
	"Docile" : {
		"back" : "aura_b_green",
		"front" : ""
	},
	"Double-Natured": {
		"each": "aura_s_twofold",
		"back": "back",
		"front": "front"
	},
	"Dreamy": {
		"each": "aura_s_dreamlike_enigmatic",
		"back": "back_a",
		"front": "front_a"
	},
	"Dreamy (Legacy)": {
		"each": "aura_s_dreamlike_enigmatic_legacy",
		"back": "back_a",
		"front": "front_a"
	},
	"Dull" : {
		"back" : "aura_a_babyblue",
		"front" : "a"
	},
	"Earnest": {
		"each": "aura_a_earnest",
		"back": "back",
		"front": "front"
	},
	"Ecstatic": {
		"each": "aura_s_gorgeous",
		"back": "back",
		"front": "front"
	},
	"Eerie": {
		"each": "aura_s_macabre",
		"transparencyFix": true,
		"back": "back",
		"front": "front"
	},
	"Elegant" : {
		"back" : "aura_s_blackhole",
		"front" : "aura_s_star"
	},
	"Energetic": {
		"each": "aura_s_persistent_lively",
		"back": "back_b",
		"front": "front_b"
	},
	"Eternal Subconscious": {
		"each": "aura_s_unconscious",
		"back": "back_c",
		"front": "front_c"
	},
	"Excited": {
		"each": "aura_s_exciting_blithe",
		"back": "back_a",
		"front": "front_a"
	},
	"Extroverted" : {
		"back" : "aura_s_prism",
		"front" : "aura_s_prism"
	},
	"Familiar": {
		"each": "aura_s_signature",
		"back": "back_b",
		"front": "front_b"
	},
	"Fantastical": {
		"each": "aura_s_hopeful",
		"back": "back_c",
		"front": "front_c"
	},
	"Fateful": {
		"each": "aura_s_fated",
		"back": "back_a",
		"front": "front_a"
	},
	"Fearful" : {
		"back" : "aura_a_mint",
		"front" : "a"
	},
	"Frenzied": {
		"each": "aura_a_ferocious",
		"back": "back",
		"front": "front"
	},
	"Frail" : {
		"back" : "aura_s_blackgreen",
		"front" : "aura_s_blackgreen"
	},
	"Fresh": {
		"each": "aura_a_breezy",
		"back": "back",
		"front": "front"
	},
	"Friendly": {
		"each": "aura_a_gentle",
		"back": "back",
		"front": "front"
	},
	"Full Moon" : {
		"back" : "aura_s_moon_yellow",
		"front" : "aura_s_transparent_yellow"
	},
	"Full Moon (Fly)" : {
		"back" : "aura_s_moon_yellow_fly",
		"front" : "aura_s_transparent_yellow_fly"
	},
	"Gleaming": {
		"each": "aura_s_glazed",
		"back": "back",
		"front": "front"
	},
	"Glorious": {
		"back" : "aura_s_pvp_b",
		"front" : "aura_s_pvp_b"
	},
	"Gluttonous": {
		"back" : "aura_s_greedy",
		"front" : "aura_s_greedy"
	},
	"Golden": {
		"each": "aura_a_goldenshimmer",
		"back": "back",
		"front": "front"
	},
	"Graceful": {
		"each": "aura_s_blessing",
		"back": "back",
		"front": "front"
	},
	"Guarding": {
		"each": "aura_s_gurdian",
		"back": "back",
		"front": "front"
	},
	"Hardy" : {
		"back" : "aura_b_darkbrown",
		"front" : ""
	},
	"Hasty" : {
		"back" : "aura_b_orangered",
		"front" : ""
	},
	"Holy": {
		"each": "aura_s_holy_blessed",
		"back": "back_a",
		"front": "front_a"
	},
	"Honorable": {
		"back" : "aura_s_pvp_a",
		"front" : "aura_s_pvp_a"
	},
	"Hopeful": {
		"each": "aura_s_hopeful",
		"back": "back_b",
		"front": "front_b"
	},
	"Horrendous" : {
		"back" : "aura_s_halloween_b",
		"front" : "aura_s_halloween_b"
	},
	"Horrendous (Fly)" : {
		"back" : "aura_s_halloween_b_fly",
		"front" : "aura_s_halloween_b"
	},
	"Immersed" : {
		"back" : "aura_s_universe2",
		"front" : "aura_s_universe2"
	},
	"Incomplete": {
		"each": "aura_s_incomplete",
		"back": "back",
		"front": "front"
	},
	"Indomitable": {
		"each": "aura_s_indomitable",
		"back": "back",
		"front": "front"
	},
	"Innocent" : {
		"each" : "aura_s_innocent",
		"back" : "back",
		"front" : "front"
	},
	"Inquisitive": {
		"each": "aura_s_deepdive",
		"back": "back",
		"front": "front"
	},
	"Introvert" : {
		"back" : "aura_a2_red",
		"front" : "a2"
	},
	"Iridescent": {
		"each": "aura_s_luminous",
		"back": "back",
		"front": "front"
	},
	"Jovial": {
		"each": "aura_a_jovial",
		"back": "back",
		"front": "front"
	},
	"Joyful": {
		"each": "aura_s_exciting_blithe",
		"back": "back_b",
		"front": "front_b"
	},
	"Judgmental": {
		"each": "aura_s_judgement",
		"back": "back",
		"front": "front"
	},
	"Lax" : {
		"back" : "aura_b_pink",
		"front" : ""
	},
	"Liberated": {
		"each": "aura_s_liberated",
		"back": "back_a",
		"front": "front_a"
	},
	"Libra" : {
		"each": "aura_s_equitable",
		"back": "back",
		"front": "front"
	},
	"Little Sea": {
		"each": "aura_s_littlestar_smallsea",
		"back": "back_b",
		"front": "front_b"
	},
	"Little Star": {
		"each": "aura_s_littlestar_smallsea",
		"back": "back_a",
		"front": "front_a"
	},
	"Lonely" : {
		"back" : "aura_a_lavender",
		"front" : "a"
	},
	"Longing": {
		"each": "aura_s_admiring",
		"back": "back",
		"front": "front"
	},
	"Lousy" : {
		"back" : "aura_a_navypurple",
		"front" : "a3_purple"
	},
	"Lovely" : {
		"back" : "aura_a_babypink",
		"front" : "a"
	},
	"Loyal": {
		"each": "aura_s_faithful",
		"back": "back",
		"front": "front"
	},
	"Lucid": {
		"each": "aura_s_lucid",
		"back": "back",
		"front": "front"
	},
	"Lunatic" : {
		"back" : "aura_s_purplelight",
		"front" : "aura_s_purplelight"
	},
	"Magnificent": {
		"each": "aura_s_grand",
		"back": "back_a",
		"front": "front_a"
	},
	"Melty": {
		"each": "aura_s_popping_melting",
		"transparencyFix": true,
		"back": "back_b",
		"front": "front_b"
	},
	"Meticulous" : {
		"back" : "aura_a_blacknavy",
		"front" : "a3_blue"
	},
	"Miraculous": {
		"each": "aura_s_prayer_miraculous",
		"transparencyFix": true,
		"back": "back_a",
		"front": "front_a"
	},
	"Mischievous" : {
		"each" : "aura_s_stardust",
		"back" : "back_a",
		"front" : "front_a"
	},
	"Misfated": {
		"each": "aura_s_fated",
		"back": "back_c",
		"front": "front_c"
	},
	"Mist Moon": {
		"each": "aura_a_mistmoon",
		"back": "back",
		"front": "front"
	},
	"My Heart": {
	},
	"My Own": {
	},
	"Mysterious": {
		"each": "aura_s_dreamlike_enigmatic",
		"back": "back_b",
		"front": "front_b"
	},
	"Mysterious (Legacy)": {
		"each": "aura_s_dreamlike_enigmatic_legacy",
		"back": "back_b",
		"front": "front_b"
	},
	"Mystical" : {
		"back" : "aura_a2_greenmint",
		"front" : "a2_l"
	},
	"Naive" : {
		"back" : "aura_b_yellow",
		"front" : ""
	},
	"Neat" : {
		"back" : "aura_s_transparent3",
		"front" : "aura_s_star"
	},
	"Noble" : {
		"back" : "aura_s_star",
		"front" : "aura_s_star2"
	},
	"Nostalgic": {
		"each": "aura_s_nostalgic",
		"back": "back",
		"front": "front"
	},
	"Passionate": {
		"each": "aura_s_passionate",
		"back": "back",
		"front": "front"
	},
	"Patient": {
		"each": "aura_s_persistent_lively",
		"back": "back_a",
		"front": "front_a"
	},
	"Peculiar": {
		"each": "aura_s_strange",
		"back": "back",
		"front": "front"
	},
	"Perfectionist" : {
		"back" : "aura_s_universe1",
		"front" : "aura_s_universe1"
	},
	"Philosophical": {
		"each": "aura_a_philosophical",
		"back": "back",
		"front": "front"
	},
	"Pleasant": {
		"each": "aura_s_melodious",
		"back": "back",
		"front": "front"
	},
	"Prayer": {
		"each": "aura_s_prayer_miraculous",
		"transparencyFix": true,
		"back": "back_b",
		"front": "front_b"
	},
	"Precious Memory": {
		"each": "aura_s_cherishedmemory",
		"back": "back_a",
		"front": "front_a"
	},
	"Pure" : {
		"back" : "aura_s_transparent",
		"front" : "aura_s_transparent"
	},
	"Purified": {
		"each": "aura_s_purifying",
		"back": "back",
		"front": "front"
	},
	"Quick Witted" : {
		"back" : "aura_b_yellowgreen",
		"front" : ""
	},
	"Quiet" : {
		"back" : "aura_b_blue",
		"front" : ""
	},
	"Quirky" : {
		"back" : "aura_b_purple",
		"front" : ""
	},
	"Radiant": {
		"each": "aura_s_refreshing",
		"back": "back",
		"front": "front"
	},
	"Rash" : {
		"back" : "aura_b_orange",
		"front" : ""
	},
	"Reckless": {
		"each": "aura_a4",
		"back": "back_b",
		"front": "front_a"
	},
	"Redemptive": {
		"each": "aura_s_redemptive",
		"back": "back",
		"front": "front"
	},
	"Red Moon": {
		"each": "aura_s_fullmoon",
		"back": "back_b",
		"front": "front_b"
	},
	"Red Moon (Fly) [Unused]": {
		"each": "aura_s_fullmoon",
		"back": "back_b_fly",
		"front": "front_b"
	},
	"Refined": {
		"each": "aura_a_lofty",
		"back": "back",
		"front": "front"
	},
	"Relaxed": {
		"each": "aura_a_placid",
		"back": "back",
		"front": "front"
	},
	"Reserved": {
		"each": "aura_a_shy",
		"back": "back",
		"front": "front"
	},
	"Resolute": {
		"each": "aura_a_determined",
		"back": "back",
		"front": "front"
	},
	"Rift": {
		"each": "aura_a_rifted",
		"back": "back",
		"front": "front"
	},
	"Sacred": {
		"each": "aura_s_mysical",
		"back": "back",
		"front": "front"
	},
	"Secretive": {
		"each": "aura_s_arcane",
		"back": "back",
		"front": "front"
	},
	"Serene": {
		"each": "aura_s_serene",
		"back": "back",
		"front": "front"
	},
	"Serious" : {
		"back" : "aura_a_lapislazuli",
		"front" : "a"
	},
	"Shadow Moon": {
		"each": "aura_s_fullmoon",
		"back": "back_c",
		"front": "front_c"
	},
	"Shadow Moon (Fly) [Unused]": {
		"each": "aura_s_fullmoon",
		"back": "back_c_fly",
		"front": "front_c"
	},
	"Silent" : {
		"back" : "aura_a2_darkblue",
		"front" : "a2"
	},
	"Silent Moon": {
		"each": "aura_s_event_2509",
		"transparencyFix": true,
		"back": "back_b",
		"front": "front_b"
	},
	"Silver Moon": {
		"each": "aura_s_event_2509",
		"transparencyFix": true,
		"back": "back_a",
		"front": "front_a"
	},
	"Skilled" : {
		"back" : "aura_s_game_a",
		"front" : "aura_s_game_a"
	},
	"Sky": {
		"each": "aura_s_heavenly",
		"back": "back",
		"front": "front"
	},
	"Smart" : {
		"back" : "aura_b_mint",
		"front" : ""
	},
	"Snowfield": {
		"each": "aura_s_snowfield",
		"transparencyFix": true,
		"back": "back",
		"front": "front"
	},
	"Snow-White": {
		"each": "aura_s_snowwhite",
		"back": "back",
		"front": "front"
	},
	"Snug": {
		"each": "aura_s_cozy",
		"back": "back",
		"front": "front"
	},
	"Sociable" : {
		"back" : "aura_a_pastelpink",
		"front" : "a3_purple"
	},
	"Soft": {
		"each": "aura_a_tenderhearted",
		"back": "back",
		"front": "front"
	},
	"Soft Happiness": {
		"each": "aura_s_tenderlove_tenderjoy",
		"back": "back_b",
		"front": "front_b"
	},
	"Soft Love": {
		"each": "aura_s_tenderlove_tenderjoy",
		"back": "back_a",
		"front": "front_a"
	},
	"Solitary" : {
		"back" : "aura_a2_warmgray",
		"front" : "a2"
	},
	"Somber" : {
		"back" : "aura_a2_brown",
		"front" : "a2_copper"
	},
	"Sparkling": {
		"each": "aura_s_twinkling",
		"back": "back",
		"front": "front"
	},
	"Spooky" : {
		"back" : "aura_s_halloween_a",
		"front" : "aura_s_halloween_a"
	},
	"Spooky (Fly)" : {
		"back" : "aura_s_halloween_a_fly",
		"front" : "aura_s_halloween_a"
	},
	"Spring Day": {
		"each": "aura_s_vernal",
		"transparencyFix": true,
		"back": "back",
		"front": "front"
	},
	"Starlight Moon": {
		"each": "aura_s_starmoon",
		"back": "back",
		"front": "front"
	},
	"Starry Sea": {
		"each": "aura_s_starsea",
		"back": "back",
		"front": "front"
	},
	"Strategic": {
		"each": "aura_a_strategist",
		"back": "back",
		"front": "front"
	},
	"Subconscious": {
		"each": "aura_s_unconscious",
		"back": "back_a",
		"front": "front_a"
	},
	"Supernova": {
		"each": "aura_s_supernova",
		"back": "back",
		"front": "front"
	},
	"Surreal": {
		"each": "aura_s_magical",
		"back": "back",
		"front": "front"
	},
	"Talented" : {
		"back" : "aura_s_game_b",
		"front" : "aura_s_game_b"
	},
	"Teasing": {
		"each": "aura_a_teasing",
		"transparencyFix": true,
		"back": "back",
		"front": "front"
	},
	"Terrifying": {
		"each": "aura_s_halloween",
		"back": "back_b",
		"front": "front_b"
	},
	"Terrifying (Fly) [Unused]": {
		"each": "aura_s_halloween",
		"back": "back_b_fly",
		"front": "front_b"
	},
	"Thanksful" : {
		"each": "aura_a_thanksful",
		"back": "back",
		"front": "front"
	},
	"Timid" : {
		"back" : "aura_a_orange",
		"front" : "a"
	},
	"Tired" : {
		"back" : "aura_a_skywhite",
		"front" : "a3_skywhite"
	},
	"Tranquil" : {
		"each": "aura_a_tranquil",
		"back": "back",
		"front": "front"
	},
	"Truefated": {
		"each": "aura_s_fated",
		"back": "back_b",
		"front": "front_b"
	},
	"Umbrous": {
		"each": "aura_s_blazing_tenebris",
		"back": "back_b",
		"front": "front_b"
	},
	"Unknown" : {
		"back" : "aura_s_universe3",
		"front" : "aura_s_universe3"
	},
	"Upright": {
		"each": "aura_s_robust",
		"back": "back",
		"front": "front"
	},
	"Usurper": {
		"each": "aura_s_usirping_absolutic",
		"back": "back_b",
		"front": "front_b"
	},
	"Void Subconscious": {
		"each": "aura_s_unconscious",
		"back": "back_b",
		"front": "front_b"
	},
	"Warmhearted" : {
		"each": "aura_s_heartwarming",
		"back": "back",
		"front": "front"
	},
	"Warm Memory": {
		"each": "aura_s_cherishedmemory",
		"back": "back_b",
		"front": "front_b"
	},
	"Wavering": {
		"each": "aura_a_fickle",
		"back": "back",
		"front": "front"
	},
	"Whimsical": {
		"each": "aura_a_eccentric",
		"back": "back",
		"front": "front"
	},
	"Wild" : {
		"back" : "aura_s_blackred",
		"front" : "aura_s_blackred"
	},
	"Wilderness" : {
		"back" : "aura_s_sunset",
		"front" : "aura_s_sunset"
	},
	"Wishful": {
		"each": "aura_s_wishful",
		"back": "back",
		"front": "front"
	},
	"Wishful (Legacy)": {
		"each": "aura_s_wishful_legacy",
		"back": "back",
		"front": "front"
	},
	"Yearning": {
		"each": "aura_s_hopeful",
		"back": "back_a",
		"front": "front_a"
	},
    "[DVE] Legendary (Hatch)": {
        "each": "goddragon_01",
        "back": "aura_idle",
        "front": ""
    },
    "[DVE] Legendary (Hatchling)": {
        "each": "goddragon_02",
        "back": "aura_idle",
        "front": ""
    },
    "[DVE] Legendary (Adult)": {
        "each": "goddragon_03",
        "back": "aura_idle",
        "front": ""
    },
    "[DVE] Mythic (Hatch)": {
        "each": "darknix_01",
        "back": "aura_idle",
        "front": ""
    },
    "[DVE] Mythic (Hatchling)": {
        "each": "darknix_02",
        "back": "aura_idle",
        "front": ""
    },
    "[DVE] Mythic (Adult)": {
        "each": "darknix_03",
        "back": "aura_idle",
        "front": ""
    },
    "[DV3] Absolute (Blue)": {
        "each": "aura_b_absolute_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Absolute (Crevasse)": {
        "each": "aura_s_crevasse",
        "back": "back",
        "front": "front"
    },
    "[DV3] Absolute (Dragon Slayer)": {
        "each": "aura_s_dragonslayer",
        "back": "back",
        "front": "front"
    },
    "[DV3] Absolute (Green)": {
        "each": "aura_b_absolute_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Absolute (Malcartis)": {
        "each": "aura_s_malcartis",
        "back": "back",
        "front": "front"
    },
    "[DV3] Absolute (Pink)": {
        "each": "aura_b_absolute_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Absolute (Purple)": {
        "each": "aura_b_absolute_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Absolute (Red)": {
        "each": "aura_b_absolute_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Abyssal (Blue)": {
        "each": "aura_b_abyssal_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Abyssal (Fides)": {
        "each": "aura_s_fides",
        "back": "back",
        "front": "front"
    },
    "[DV3] Abyssal (Green)": {
        "each": "aura_b_abyssal_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Abyssal (Illuid)": {
        "each": "aura_s_illuide",
        "back": "back",
        "front": "front"
    },
    "[DV3] Abyssal (Non)": {
        "each": "aura_s_non",
        "back": "back",
        "front": "front"
    },
    "[DV3] Abyssal (Pink)": {
        "each": "aura_b_abyssal_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Abyssal (Purple)": {
        "each": "aura_b_abyssal_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Abyssal (Red)": {
        "each": "aura_b_abyssal_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Ascension": {
        "each": "aura_c_rise",
        "back": "back",
        "front": ""
    },
    "[DV3] Beauty": {
        "each": "aura_s_beauty",
        "back": "back",
        "front": "front"
    },
    "[DV3] Brilliant Primordial [FLASHING]": {
        "each": "aura_ss_lightning",
        "back": "back",
        "front": "front"
    },
    "[DV3] Calm": {
        "each": "aura_a_serenity",
        "back": "back",
        "front": "front"
    },
    "[DV3] Combat": {
        "each": "aura_c_battle",
        "back": "back",
        "front": ""
    },
    "[DV3] Completion": {
        "each": "aura_a_complete",
        "back": "back",
        "front": "front"
    },
    "[DV3] Conquest": {
        "each": "aura_b_conquest",
        "back": "back",
        "front": "front"
    },
    "[DV3] Courage": {
        "each": "aura_c_courage",
        "back": "back",
        "front": ""
    },
    "[DV3] Crimson Lotus (Blue)": {
        "each": "aura_b_scarletlotus_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Crimson Lotus (Centura)": {
        "each": "aura_s_centura",
        "back": "back",
        "front": "front"
    },
    "[DV3] Crimson Lotus (Flamber)": {
        "each": "aura_s_flamber",
        "back": "back",
        "front": "front"
    },
    "[DV3] Crimson Lotus (Green)": {
        "each": "aura_b_scarletlotus_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Crimson Lotus (Pink)": {
        "each": "aura_b_scarletlotus_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Crimson Lotus (Plumos)": {
        "each": "aura_s_plumos",
        "back": "back",
        "front": "front"
    },
    "[DV3] Crimson Lotus (Purple)": {
        "each": "aura_b_scarletlotus_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Crimson Lotus (Red)": {
        "each": "aura_b_scarletlotus_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Cuteness": {
        "each": "aura_b_cute",
        "back": "back",
        "front": "front"
    },
    "[DV3] Dazzling Abyssal": {
        "each": "aura_ss_illuide",
        "back": "back",
        "front": "front"
    },
    "[DV3] Dazzling Heir": {
        "each": "aura_s_successor",
        "back": "back",
        "front": "front"
    },
    "[DV3] Dazzling Thunderclap": {
        "each": "aura_ss_citael",
        "back": "back",
        "front": "front"
    },
    "[DV3] Dazzling Primordial": {
        "each": "aura_ss_deva",
        "back": "back",
        "front": "front"
    },
    "[DV3] Dominance": {
        "each": "aura_a_control",
        "back": "back",
        "front": "front"
    },
    "[DV3] Emblem": {
        "each": "aura_a_emblem",
        "back": "back",
        "front": "front"
    },
    "[DV3] Enchanting Absolute": {
        "each": "aura_ss_malcartis",
        "back": "back",
        "front": "front"
    },
    "[DV3] Enchanting Crimson Lotus": {
        "each": "aura_ss_centura",
        "back": "back",
        "front": "front"
    },
    "[DV3] Enchanting Holy Night": {
        "each": "aura_ss_angeljr",
        "back": "back",
        "front": "front"
    },
    "[DV3] Enchanting Observer": {
        "each": "aura_ss_manus",
        "back": "back",
        "front": "front"
    },
    "[DV3] Enchanting Purge": {
        "each": "aura_ss_goddragon",
        "back": "back",
        "front": "front"
    },
    "[DV3] Excellence": {
        "each": "aura_b_excellent",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Absolute (Blue)": {
        "each": "aura_a_absolute_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Absolute (Green)": {
        "each": "aura_a_absolute_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Absolute (Pink)": {
        "each": "aura_a_absolute_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Absolute (Purple)": {
        "each": "aura_a_absolute_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Absolute (Red)": {
        "each": "aura_a_absolute_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Observer (Blue)": {
        "each": "aura_a_observer_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Observer (Green)": {
        "each": "aura_a_observer_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Observer (Purple)": {
        "each": "aura_a_observer_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Observer (Red)": {
        "each": "aura_a_observer_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Purge (Black)": {
        "each": "aura_a_lightdarkwar_black",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Purge (Blue)": {
        "each": "aura_a_lightdarkwar_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Purge (Green)": {
        "each": "aura_a_lightdarkwar_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Purge (Purple)": {
        "each": "aura_a_lightdarkwar_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Glowing Purge (Red)": {
        "each": "aura_a_lightdarkwar_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Growth": {
        "each": "aura_c_growth",
        "back": "back",
        "front": ""
    },
    "[DV3] Heir": {
        "each": "aura_b_successor",
        "back": "back",
        "front": "front"
    },
    "[DV3] Holy Night (Angel Jr)": {
        "each": "aura_s_angeljr",
        "back": "back",
        "front": "front"
    },
    "[DV3] Holy Night (Blue)": {
        "each": "aura_b_holynight_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Holy Night (God Jr)": {
        "each": "aura_s_goddragonjr",
        "back": "back",
        "front": "front"
    },
    "[DV3] Holy Night (Green)": {
        "each": "aura_b_holynight_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Holy Night (Noel)": {
        "each": "aura_s_noel",
        "back": "back",
        "front": "front"
    },
    "[DV3] Holy Night (Pink)": {
        "each": "aura_b_holynight_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Holy Night (Purple)": {
        "each": "aura_b_holynight_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Holy Night (Red)": {
        "each": "aura_b_holynight_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Indomitable": {
        "each": "aura_a_indomitable",
        "back": "back",
        "front": "front"
    },
    "[DV3] LIV's Aura": {
        "each": "aura_c_liv",
        "back": "back",
        "front": "front"
    },
    "[DV3] LIV's Aura (LIV)": {
        "each": "aura_a_liv",
        "back": "back",
        "front": "front"
    },
    "[DV3] Love": {
        "each": "aura_a_love",
        "back": "back",
        "front": "front"
    },
    "[DV3] Luminous Abyssal": {
        "each": "aura_ss_non",
        "back": "back",
        "front": "front"
    },
    "[DV3] Luminous Crimson Lotus": {
        "each": "aura_ss_plumos",
        "back": "back",
        "front": "front"
    },
    "[DV3] Lustrous Thunderclap": {
        "each": "aura_ss_darknix",
        "back": "back",
        "front": "front"
    },
    "[DV3] MAY's Aura": {
        "each": "aura_c_may",
        "back": "back",
        "front": "front"
    },
    "[DV3] MAY's Aura (MAY)": {
        "each": "aura_a_may",
        "back": "back",
        "front": "front"
    },
    "[DV3] MINAMI's Aura": {
        "each": "aura_c_minami",
        "back": "back",
        "front": "front"
    },
    "[DV3] MINAMI's Aura (MINAMI)": {
        "each": "aura_a_minami",
        "back": "back",
        "front": "front"
    },
    "[DV3] Mystic": {
        "each": "aura_a_mystic",
        "back": "back",
        "front": "front"
    },
    "[DV3] Observer (Blue)": {
        "each": "aura_b_observer_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Observer (Green)": {
        "each": "aura_b_observer_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Observer (Lucio)": {
        "each": "aura_s_lucio",
        "back": "back",
        "front": "front"
    },
    "[DV3] Observer (Manus)": {
        "each": "aura_s_manus",
        "back": "back",
        "front": "front"
    },
    "[DV3] Observer (Obex)": {
        "each": "aura_s_obex",
        "back": "back",
        "front": "front"
    },
    "[DV3] Observer (Pink)": {
        "each": "aura_b_observer_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Observer (Purple)": {
        "each": "aura_b_observer_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Observer (Red)": {
        "each": "aura_b_observer_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Patience": {
        "each": "aura_b_patience",
        "back": "back",
        "front": "front"
    },
    "[DV3] Perfection": {
        "each": "aura_a_perfect",
        "back": "back",
        "front": "front"
    },
    "[DV3] Popularity": {
        "each": "aura_c_popularity",
        "back": "back",
        "front": ""
    },
    "[DV3] Power": {
        "each": "aura_b_power",
        "back": "back",
        "front": "front"
    },
    "[DV3] Primordial (Blue)": {
        "each": "aura_b_primeval_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Primordial (Deva)": {
        "each": "aura_s_deva",
        "back": "back",
        "front": "front"
    },
    "[DV3] Primordial (Florea)": {
        "each": "aura_s_florea",
        "back": "back",
        "front": "front"
    },
    "[DV3] Primordial (Green)": {
        "each": "aura_b_primeval_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Primordial (Lightning Dragon) [FLASHING]": {
        "each": "aura_s_lightning",
        "back": "back",
        "front": "front"
    },
    "[DV3] Primordial (Purple)": {
        "each": "aura_b_primeval_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Primordial (Red)": {
        "each": "aura_b_primeval_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Primordial (Yellow)": {
        "each": "aura_b_primeval_yellow",
        "back": "back",
        "front": "front"
    },
    "[DV3] Purge (Black)": {
        "each": "aura_b_lightdarkwar_black",
        "back": "back",
        "front": "front"
    },
    "[DV3] Purge (Blue)": {
        "each": "aura_b_lightdarkwar_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Purge (Frost Dragon)": {
        "each": "aura_s_frost",
        "back": "back",
        "front": "front"
    },
    "[DV3] Purge (God Dragon)": {
        "each": "aura_s_goddragon",
        "back": "back",
        "front": "front"
    },
    "[DV3] Purge (Green)": {
        "each": "aura_b_lightdarkwar_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Purge (Purple)": {
        "each": "aura_b_lightdarkwar_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Purge (Red)": {
        "each": "aura_b_lightdarkwar_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Purge (Selora)": {
        "each": "aura_s_selora",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant Absolute": {
        "each": "aura_ss_dragonslayer",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant Abyssal": {
        "each": "aura_ss_fides",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant Crimson Lotus": {
        "each": "aura_ss_flamber",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant Heir": {
        "each": "aura_a_successor",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant Holy Night": {
        "each": "aura_ss_noel",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant LIV Aura": {
        "each": "aura_s_liv",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant MAY Aura": {
        "each": "aura_s_may",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant MINAMI Aura": {
        "each": "aura_s_minami",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant Observer": {
        "each": "aura_ss_obex",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant Purge": {
        "each": "aura_ss_selora",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant Thunderclap": {
        "each": "aura_ss_power",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant WONI Aura": {
        "each": "aura_s_woni",
        "back": "back",
        "front": "front"
    },
    "[DV3] Radiant ZENA Aura": {
        "each": "aura_s_zena",
        "back": "back",
        "front": "front"
    },
    "[DV3] Resplendent Absolute": {
        "each": "aura_ss_crevasse",
        "back": "back",
        "front": "front"
    },
    "[DV3] Resplendent Holy Night": {
        "each": "aura_ss_goddragonjr",
        "back": "back",
        "front": "front"
    },
    "[DV3] Resplendent Observer": {
        "each": "aura_ss_lucio",
        "back": "back",
        "front": "front"
    },
    "[DV3] Resplendent Primordial": {
        "each": "aura_ss_florea",
        "back": "back",
        "front": "front"
    },
    "[DV3] Resplendent Purge": {
        "each": "aura_ss_frost",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Abyssal (Blue)": {
        "each": "aura_a_abyssal_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Abyssal (Green)": {
        "each": "aura_a_abyssal_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Abyssal (Pink)": {
        "each": "aura_a_abyssal_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Abyssal (Purple)": {
        "each": "aura_a_abyssal_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Abyssal (Red)": {
        "each": "aura_a_abyssal_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Crimson Lotus (Blue)": {
        "each": "aura_a_scarletlotus_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Crimson Lotus (Green)": {
        "each": "aura_a_scarletlotus_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Crimson Lotus (Pink)": {
        "each": "aura_a_scarletlotus_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Crimson Lotus (Purple)": {
        "each": "aura_a_scarletlotus_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Crimson Lotus (Red)": {
        "each": "aura_a_scarletlotus_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Holy Night (Blue)": {
        "each": "aura_a_holynight_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Holy Night (Green)": {
        "each": "aura_a_holynight_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Holy Night (Pink)": {
        "each": "aura_a_holynight_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Holy Night (Purple)": {
        "each": "aura_a_holynight_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Holy Night (Red)": {
        "each": "aura_a_holynight_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining LIV's Aura": {
        "each": "aura_b_liv",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining MAY's Aura": {
        "each": "aura_b_may",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining MINAMI's Aura": {
        "each": "aura_b_minami",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Observer (Pink)": {
        "each": "aura_a_observer_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Primordial (Blue)": {
        "each": "aura_a_primeval_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Primordial (Green)": {
        "each": "aura_a_primeval_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Primordial (Purple)": {
        "each": "aura_a_primeval_purple",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Primordial (Red)": {
        "each": "aura_a_primeval_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Primordial (Yellow)": {
        "each": "aura_a_primeval_yellow",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Thunderclap (Blue)": {
        "each": "aura_a_thunderclap_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Thunderclap (Green)": {
        "each": "aura_a_thunderclap_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Thunderclap (Pink)": {
        "each": "aura_a_thunderclap_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Thunderclap (Indigo)": {
        "each": "aura_a_thunderclap_navy",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining Thunderclap (Red)": {
        "each": "aura_a_thunderclap_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining WONI's Aura": {
        "each": "aura_b_woni",
        "back": "back",
        "front": "front"
    },
    "[DV3] Shining ZENA's Aura": {
        "each": "aura_b_zena",
        "back": "back",
        "front": "front"
    },
    "[DV3] Thunderclap (Blue)": {
        "each": "aura_b_thunderclap_blue",
        "back": "back",
        "front": "front"
    },
    "[DV3] Thunderclap (Citael)": {
        "each": "aura_s_citael",
        "back": "back",
        "front": "front"
    },
    "[DV3] Thunderclap (Darknix)": {
        "each": "aura_s_darknix",
        "back": "back",
        "front": "front"
    },
    "[DV3] Thunderclap (Green)": {
        "each": "aura_b_thunderclap_green",
        "back": "back",
        "front": "front"
    },
    "[DV3] Thunderclap (Pink)": {
        "each": "aura_b_thunderclap_pink",
        "back": "back",
        "front": "front"
    },
    "[DV3] Thunderclap (Power Dragon)": {
        "each": "aura_s_power",
        "back": "back",
        "front": "front"
    },
    "[DV3] Thunderclap (Indigo)": {
        "each": "aura_b_thunderclap_navy",
        "back": "back",
        "front": "front"
    },
    "[DV3] Thunderclap (Red)": {
        "each": "aura_b_thunderclap_red",
        "back": "back",
        "front": "front"
    },
    "[DV3] WONI's Aura": {
        "each": "aura_c_woni",
        "back": "back",
        "front": "front"
    },
    "[DV3] WONI's Aura (WONI)": {
        "each": "aura_a_woni",
        "back": "back",
        "front": "front"
    },
    "[DV3] ZENA's Aura": {
        "each": "aura_c_zena",
        "back": "back",
        "front": "front"
    },
    "[DV3] ZENA's Aura (ZENA)": {
        "each": "aura_a_zena",
        "back": "back",
        "front": "front"
    },
	"(a_apricot)": {
		"back": "aura_a_apricot",
		"front": "a"
	},
	"(a_black)": {
		"back": "aura_a_black",
		"front": "a"
	},
	"(a_darknavy)": {
		"back": "aura_a_darknavy",
		"front": "a"
	},
	"(a_peridot)": {
		"back": "aura_a_peridot",
		"front": "a"
	},
	"(a_vivamagenta)": {
		"back": "aura_a_vivamagenta",
		"front": "a"
	},
	"(a_whight)": {
		"back": "aura_a_whight",
		"front": "a"
	},
	"(a2_blue)": {
		"back": "aura_a2_blue",
		"front": "a2"
	},
	"(a2_darkgreen)": {
		"back": "aura_a2_darkgreen",
		"front": "a2"
	},
	"(a2_darkpurple)": {
		"back": "aura_a2_darkpurple",
		"front": "a2"
	},
	"(s_black)": {
		"back": "aura_s_black",
		"front": "a2"
	},
	"(s_pearl2)": {
		"back": "aura_s_pearl2",
		"front": "aura_s_pearl"
	},
	"(s_transparent2)": {
		"back": "aura_s_transparent2",
		"front": "aura_s_star"
	}
}