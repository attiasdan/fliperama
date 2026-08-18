const CATEGORIES = {
  classic: { label: "Clássico", color: "#b388ff" },
  platform: { label: "Plataforma", color: "#ffe600" },
  shooter: { label: "Tiro", color: "#00f0ff" },
  fighting: { label: "Luta", color: "#ff00e5" },
  racing: { label: "Corrida", color: "#ff9f1c" },
  sports: { label: "Esporte", color: "#39ff14" },
  adventure: { label: "Aventura", color: "#ff4d6d" }
};

const GAMES = [
  {
    item: "arcade_invaders", title: "Space Invaders", year: 1978, cat: "classic",
    alts: [
      { label: "Space Invaders Anniversary (MAME)", item: "arcade_sianniv" },
      { label: "Atari 2600", item: "atari_2600_space_invaders_1980_atari_richard_maurer_-_sears_cx2632_-_49-75153" },
      { label: "PlayStation", item: "spaceinvaders_psx" }
    ]
  },
  {
    item: "arcade_20pacgal", title: "Ms. Pac-Man / Galaga 20th Anniversary", year: 1981, cat: "classic",
    alts: [
      { label: "Ms. Pac-Man (Arcade)", item: "mspacman_mame" },
      { label: "Pac-Man (Arcade)", item: "pacman_mame_3" },
      { label: "Galaga · Atari 7800", item: "Galaga_1987_Atari_NTSC" }
    ]
  },
  {
    item: "arcade_ckong", title: "Crazy Kong", year: 1981, cat: "classic",
    alts: [
      { label: "Crazy Kong Part II (MAME)", item: "arcade_ckongpt2" },
      { label: "ZX Spectrum", item: "zx_Crazy_Kong_1983_Roland_G._Huelsmann_de" }
    ]
  },
  {
    item: "arcade_centiped", title: "Centipede", year: 1981, cat: "classic",
    alts: [
      { label: "ColecoVision", item: "centipede_coleco" },
      { label: "Atari 7800", item: "Centipede_1987_Atari_NTSC" },
      { label: "PlayStation", item: "psx_centiped" }
    ]
  },
  {
    item: "arcade_digdug", title: "Dig Dug", year: 1982, cat: "classic",
    alts: [
      { label: "NES", item: "digdug_nes_2" },
      { label: "Atari 2600", item: "digdug_a2600" }
    ]
  },
  {
    item: "arcade_qbert", title: "Q*Bert", year: 1982, cat: "classic",
    alts: [
      { label: "Atari 2600", item: "atari_2600_q-bert_1983_parker_brothers_dave_hampton_tom_sloper_pb5360" },
      { label: "Intellivision", item: "intv_Q_bert_1983_Parker_Bros" }
    ]
  },
  {
    item: "arcade_pengo", title: "Pengo", year: 1982, cat: "classic",
    alts: [
      { label: "Game Gear", item: "gg_Pengo_1990SegaJPen" },
      { label: "Bandai (portátil)", item: "hh_bpengo" }
    ]
  },
  {
    item: "arcade_mrdo", title: "Mr. Do!", year: 1982, cat: "classic",
    alts: [
      { label: "Game Boy", item: "mrdo_gb" },
      { label: "ColecoVision", item: "mrdo_coleco" }
    ]
  },
  {
    item: "arcade_pacmania", title: "Pac-Mania", year: 1987, cat: "classic",
    alts: [
      { label: "Sega Genesis", item: "Pac-maniasegaGenesis" },
      { label: "Commodore 64", item: "pacmania_c64" }
    ]
  },
  {
    item: "arcade_congo", title: "Congo Bongo", year: 1983, cat: "platform",
    alts: [
      { label: "Atari 800", item: "a8b_Congo_Bongo_1983_Sega_US_a_k_file" },
      { label: "Commodore 64", item: "Congo_Bongo_1985_Sega_cr_N0_t_5" }
    ]
  },
  {
    item: "arcade_marble", title: "Marble Madness", year: 1984, cat: "platform",
    alts: [
      { label: "MS-DOS", item: "msdos_Marble_Madness_1986" },
      { label: "Atari Lynx", item: "marble_202311" },
      { label: "Game Gear", item: "gg_Marble_Madness_1992Atari_Tengen" }
    ]
  },
  {
    item: "arcade_paperboy", title: "Paperboy", year: 1985, cat: "platform",
    alts: [
      { label: "Game Boy", item: "paperboy_gb" },
      { label: "Sega Genesis", item: "Paperboy_UE_h1C" }
    ]
  },
  {
    item: "arcade_defender", title: "Defender", year: 1981, cat: "shooter",
    alts: [
      { label: "Atari 2600", item: "atari_2600_defender_1982_atari_robert_c._polaro_alan_j._murphy_-_sears_cx2609_-_4" }
    ]
  },
  {
    item: "arcade_gorf", title: "Gorf", year: 1981, cat: "shooter",
    alts: [
      { label: "Atari 5200", item: "a52_Gorf_USA" },
      { label: "Atari 800", item: "atr_Gorf_1982_Roklan" }
    ]
  },
  {
    item: "arcade_commsega", title: "Commando", year: 1985, cat: "shooter",
    alts: [
      { label: "ZX Spectrum", item: "zx_Commando_1985_Elite_Systems_a4" },
      { label: "Commodore 64", item: "Commando_1985_Elite_cr_BYG" }
    ]
  },
  {
    item: "arcade_galaga88", title: "Galaga '88", year: 1987, cat: "shooter",
    alts: [
      { label: "Galaga · Atari 7800", item: "Galaga_1987_Atari_NTSC" }
    ]
  },
  {
    item: "arcade_rtype", title: "R-Type", year: 1987, cat: "shooter",
    alts: [
      { label: "R-Type II (MAME)", item: "arcade_rtype2" },
      { label: "Master System (proto)", item: "rtypeproto" }
    ]
  },
  {
    item: "arcade_aburner2", title: "After Burner II", year: 1987, cat: "shooter",
    alts: [
      { label: "Sega Genesis", item: "After_Burner_II_J_p1_" },
      { label: "After Burner · Genesis", item: "After_Burner" }
    ]
  },
  {
    item: "arcade_doubledr", title: "Double Dragon", year: 1987, cat: "fighting",
    alts: [
      { label: "Arcade (MAME)", item: "ddragon_mame" },
      { label: "Game Boy", item: "ddragon_gb" }
    ]
  },
  {
    item: "arcade_umk3", title: "Ultimate Mortal Kombat 3", year: 1995, cat: "fighting",
    alts: [
      { label: "MK3 · Bootleg Mega Drive (MAME)", item: "arcade_mk3mdb" },
      { label: "Sega Genesis", item: "sg_Ultimate_Mortal_Kombat_3_1996_Acclaim_Midway_Sculptured_Software_Williams_US" }
    ]
  },
  {
    item: "arcade_xmvsf", title: "X-Men vs. Street Fighter", year: 1996, cat: "fighting",
    alts: [
      { label: "PlayStation", item: "psx_xmvsf" }
    ]
  },
  {
    item: "arcade_outrun", title: "Out Run", year: 1986, cat: "racing",
    alts: [
      { label: "Sega Genesis", item: "sg_Out_Run_1991_Sega" },
      { label: "Game Gear", item: "gg_Out_Run_1991_Sega" },
      { label: "Commodore 64", item: "c64_Out-Run" }
    ]
  },
  {
    item: "arcade_smgp", title: "Super Monaco GP", year: 1990, cat: "racing",
    alts: [
      { label: "Master System", item: "segasms_Super_Monaco_GP_Rev_1_1990_Sega_US" },
      { label: "Game Gear", item: "gg_Super_Monaco_GP_1991_Sega" }
    ]
  },
  {
    item: "arcade_nbajamte", title: "NBA Jam TE", year: 1994, cat: "sports",
    alts: [
      { label: "PlayStation", item: "psx_nbajamte" },
      { label: "Game Gear", item: "gg_NBA_Jam_Tournament_Edition_1994Acclaim_Iguana_Entertainment_Midway" },
      { label: "SNES", item: "nbajam_snes" }
    ]
  },
  {
    item: "arcade_tron", title: "Tron", year: 1982, cat: "adventure",
    alts: [
      { label: "Adventures of Tron · Atari 2600", item: "atari_2600_adventures_of_tron" }
    ]
  },
  {
    item: "arcade_joust", title: "Joust", year: 1982, cat: "adventure",
    alts: [
      { label: "Atari 2600", item: "atari_2600_joust_1983_atari_-_gcc_mike_feinstein_kevin_osborn_cx2691" },
      { label: "Atari 800", item: "atr_Joust_v3" }
    ]
  },
  {
    item: "arcade_ga2", title: "Golden Axe: Revenge of Death Adder", year: 1992, cat: "adventure"
  },
  {
    item: "arcade_mslug", title: "Metal Slug", year: 1996, cat: "adventure",
    alts: [
      { label: "Metal Slug X (MAME)", item: "arcade_mslugx" },
      { label: "Neo Geo Pocket Color", item: "ngpc_Metal_Slug_1st_Mission_1999_SNK_en-ja" }
    ]
  }
];
