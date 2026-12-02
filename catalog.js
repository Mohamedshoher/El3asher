// الفهرس العام للمصحف التفاعلي للقراءات العشر — الأجزاء الثلاثة الأولى (الصفحات ١ – ٦١)

window.MUSHAF_PAGES = window.MUSHAF_PAGES || {};

window.MUSHAF_CATALOG = {
  availablePages: [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41,
    42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61
  ],

  qaris: [
    { id: "all", name: "جميع القراء", badge: "الكل" },
    { id: "qalun", name: "قالون", badge: "نافع" },
    { id: "warsh", name: "ورش", badge: "نافع" },
    { id: "ibn_kathir", name: "ابن كثير", badge: "مكي" },
    { id: "abu_amr", name: "أبو عمرو", badge: "بصري" },
    { id: "ibn_amir", name: "ابن عامر", badge: "شامي" },
    { id: "asim", name: "عاصم", badge: "كوفي" },
    { id: "khalaf_hamza", name: "خلف عن حمزة", badge: "حمزة" },
    { id: "hamza", name: "حمزة (وخلاد)", badge: "كوفي" },
    { id: "kisai", name: "الكسائي", badge: "كوفي" },
    { id: "abu_jafar", name: "أبو جعفر", badge: "مدني" },
    { id: "yaqub", name: "يعقوب", badge: "بصري" },
    { id: "khalaf_10", name: "خلف العاشر", badge: "كوفي" }
  ],

  surahs: [
    {
      id: 1,
      name: "سُورَةُ الْفَاتِحَةِ",
      type: "مكية",
      ayahCount: "٧",
      startPage: 1,
      endPage: 1
    },
    {
      id: 2,
      name: "سُورَةُ الْبَقَرَةِ (الجزء ١)",
      type: "مدنية",
      ayahCount: "١ – ١٤١",
      startPage: 2,
      endPage: 21
    },
    {
      id: 3,
      name: "سُورَةُ الْبَقَرَةِ (الجزء ٢)",
      type: "مدنية",
      ayahCount: "١٤٢ – ٢٥٢",
      startPage: 22,
      endPage: 41
    },
    {
      id: 4,
      name: "سُورَةُ الْبَقَرَةِ (الجزء ٣)",
      type: "مدنية",
      ayahCount: "٢٥٣ – ٢٨٦",
      startPage: 42,
      endPage: 49
    },
    {
      id: 5,
      name: "سُورَةُ آلِ عِمْرَانَ (الجزء ٣)",
      type: "مدنية",
      ayahCount: "١ – ٩١",
      startPage: 50,
      endPage: 61
    }
  ],

  surahsDirectory: [
    {
      id: 1,
      name: "سُورَةُ الْفَاتِحَةِ",
      type: "مكية",
      ayahCount: "٧ آيات",
      startPage: 1,
      endPage: 1
    },
    {
      id: 2,
      name: "سُورَةُ الْبَقَرَةِ",
      type: "مدنية",
      ayahCount: "٢٨٦ آية (ص ٢ – ٤٩)",
      startPage: 2,
      endPage: 49
    },
    {
      id: 3,
      name: "سُورَةُ آلِ عِمْرَانَ",
      type: "مدنية",
      ayahCount: "١ – ٩١ (ص ٥٠ – ٦١)",
      startPage: 50,
      endPage: 61
    }
  ],

  juzs: [
    {
      id: 1,
      name: "الْجُزْءُ الْأَوَّلُ",
      label: "الفاتحة – البقرة ١٤١ (ص ١ – ٢١)",
      startPage: 1,
      endPage: 21
    },
    {
      id: 2,
      name: "الْجُزْءُ الثَّانِى",
      label: "البقرة ١٤٢ – ٢٥٢ (ص ٢٢ – ٤١)",
      startPage: 22,
      endPage: 41
    },
    {
      id: 3,
      name: "الْجُزْءُ الثَّالِثُ",
      label: "البقرة ٢٥٣ – آل عمران ٩١ (ص ٤٢ – ٦١)",
      startPage: 42,
      endPage: 61
    }
  ],

  pagesMeta: {
    1: { pageNumber: "١", surah: "سُورَةُ الْفَاتِحَةِ", label: "الفاتحة (١–٧)" },
    2: { pageNumber: "٢", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١–٥)" },
    3: { pageNumber: "٣", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٦–١٦)" },
    4: { pageNumber: "٤", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٧–٢٤)" },
    5: { pageNumber: "٥", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٥–٢٩)" },
    6: { pageNumber: "٦", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٣٠–٣٧)" },
    7: { pageNumber: "٧", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٣٨–٤٨)" },
    8: { pageNumber: "٨", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٤٩–٥٧)" },
    9: { pageNumber: "٩", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٥٨–٦١)" },
    10: { pageNumber: "١٠", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٦٢–٦٩)" },
    11: { pageNumber: "١١", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٧٠–٧٦)" },
    12: { pageNumber: "١٢", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٧٧–٨٣)" },
    13: { pageNumber: "١٣", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٨٤–٨٨)" },
    14: { pageNumber: "١٤", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٨٩–٩٣)" },
    15: { pageNumber: "١٥", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٩٤–١٠١)" },
    16: { pageNumber: "١٦", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٠٢–١٠٥)" },
    17: { pageNumber: "١٧", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٠٦–١١٢)" },
    18: { pageNumber: "١٨", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١١٣–١١٩)" },
    19: { pageNumber: "١٩", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٢٠–١٢٦)" },
    20: { pageNumber: "٢٠", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٢٧–١٣٤)" },
    21: { pageNumber: "٢١", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٣٥–١٤١)" },
    22: { pageNumber: "٢٢", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٤٢–١٤٥)" },
    23: { pageNumber: "٢٣", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٤٦–١٥٣)" },
    24: { pageNumber: "٢٤", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٥٤–١٦٣)" },
    25: { pageNumber: "٢٥", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٦٤–١٦٩)" },
    26: { pageNumber: "٢٦", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٧٠–١٧٦)" },
    27: { pageNumber: "٢٧", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٧٧–١٨١)" },
    28: { pageNumber: "٢٨", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٨٢–١٨٦)" },
    29: { pageNumber: "٢٩", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٨٧–١٩٠)" },
    30: { pageNumber: "٣٠", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٩١–١٩٦)" },
    31: { pageNumber: "٣١", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (١٩٧–٢٠٢)" },
    32: { pageNumber: "٣٢", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٠٣–٢١٠)" },
    33: { pageNumber: "٣٣", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢١١–٢١٥)" },
    34: { pageNumber: "٣٤", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢١٦–٢١٩)" },
    35: { pageNumber: "٣٥", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٢٠–٢٢٤)" },
    36: { pageNumber: "٣٦", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٢٥–٢٣٠)" },
    37: { pageNumber: "٣٧", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٣١–٢٣٣)" },
    38: { pageNumber: "٣٨", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٣٤–٢٣٧)" },
    39: { pageNumber: "٣٩", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٣٨–٢٤٥)" },
    40: { pageNumber: "٤٠", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٤٦–٢٤٨)" },
    41: { pageNumber: "٤١", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٤٩–٢٥٢)" },
    42: { pageNumber: "٤٢", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٥٣–٢٥٦)" },
    43: { pageNumber: "٤٣", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٥٧–٢٥٩)" },
    44: { pageNumber: "٤٤", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٦٠–٢٦٤)" },
    45: { pageNumber: "٤٥", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٦٥–٢٦٩)" },
    46: { pageNumber: "٤٦", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٧٠–٢٧٤)" },
    47: { pageNumber: "٤٧", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٧٥–٢٨١)" },
    48: { pageNumber: "٤٨", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٨٢)" },
    49: { pageNumber: "٤٩", surah: "سُورَةُ الْبَقَرَةِ", label: "البقرة (٢٨٣–٢٨٦)" },
    50: { pageNumber: "٥٠", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (١–٩)" },
    51: { pageNumber: "٥١", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (١٠–١٥)" },
    52: { pageNumber: "٥٢", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (١٦–٢٢)" },
    53: { pageNumber: "٥٣", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (٢٣–٢٩)" },
    54: { pageNumber: "٥٤", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (٣٠–٣٧)" },
    55: { pageNumber: "٥٥", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (٣٨–٤٥)" },
    56: { pageNumber: "٥٦", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (٤٦–٥٢)" },
    57: { pageNumber: "٥٧", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (٥٣–٦١)" },
    58: { pageNumber: "٥٨", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (٦٢–٧٠)" },
    59: { pageNumber: "٥٩", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (٧١–٧٧)" },
    60: { pageNumber: "٦٠", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (٧٨–٨٣)" },
    61: { pageNumber: "٦١", surah: "سُورَةُ آلِ عِمْرَانَ", label: "آل عمران (٨٤–٩١)" }
  }
};
