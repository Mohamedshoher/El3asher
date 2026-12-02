// الصفحة ٢ — سورة البقرة (١ – ٥) بالرسم العثماني

window.MUSHAF_PAGES = window.MUSHAF_PAGES || {};
window.MUSHAF_PAGES[2] = {
  meta: {
    surah: "سُورَةُ الْبَقَرَةِ",
    juz: "الْجُزْءُ الْأَوَّلُ",
    pageNumber: "٢",
    pageNumeric: 2,
    ayahRange: "١ – ٥",
    surahHeadpiece: "سُورَةُ الْبَقَرَةِ",
    basmalah: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ",
    isFatihahLayout: true
  },

  rules: {
    "p2_farsh_alm": {
      id: "p2_farsh_alm",
      type: "farsh",
      farshNumber: "١",
      wordDisplay: "الٓمٓ",
      ayah: "١",
      categoryLabel: "فرش + عدّ آي",
      title: "الٓمٓ (فرش ١)",
      readingsCount: "فيها قراءتان",
      readings: [
        {
          num: "١",
          text: "الٓمٓ",
          colorClass: "reading-green",
          readers: "جميع القراء عدا أبي جعفر",
          qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "hamza", "khalaf_hamza", "kisai", "yaqub", "khalaf_10"],
          note: "بوصل حروف التهجي دون سكت."
        },
        {
          num: "٢",
          text: "الٓمٓ (بالسكت على حروف التهجي)",
          colorClass: "reading-blue",
          readers: "أبو جعفر",
          qariIds: ["abu_jafar"],
          note: "يسكت أبو جعفر سكتة لطيفة على كل حرف من حروف التهجي (ألف ــ لام ــ ميم)."
        }
      ],
      shawahidIds: ["p2_shahid_1"],
      qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "hamza", "khalaf_hamza", "kisai", "abu_jafar", "yaqub", "khalaf_10"],
      explanation: "أصل أبي جعفر السكت على حروف أوائل السور المقطعة فصلًا لكل حرف عن صاحبه من غير تنفس، وعدّها الكوفي آية مستقلة."
    },

    "p2_usul_add_alm": {
      id: "p2_usul_add_alm",
      type: "usul",
      usulGroupId: "p2_row_add",
      wordDisplay: "الٓمٓ",
      ayah: "١",
      categoryLabel: "عدّ الآي",
      title: "عدّ الآي — الٓمٓ",
      readerBadge: "الكوفي",
      qariIds: ["asim", "hamza", "khalaf_hamza", "kisai", "khalaf_10"],
      ruling: "عدّها آيةً مستقلةً الكوفي (عاصم وحمزة والكسائي وخلف العاشر)، ولم يعدّها الباقون.",
      explanation: "عدّ الكوفيون فواتح السور مثل (الٓمٓ) آيةً برأسها في سورة البقرة وغيرها."
    },

    "p2_usul_silah_fihi": {
      id: "p2_usul_silah_fihi",
      type: "usul",
      usulGroupId: "p2_row_silah",
      wordDisplay: "فِيهِ",
      ayah: "٢",
      categoryLabel: "أصول القراءات",
      title: "صلة هاء الكناية (لابن كثير)",
      readerBadge: "ابن كثير",
      qariIds: ["ibn_kathir"],
      ruling: "يصل ابن كثير هاء الكناية بياء مدية وصلاً: (فِيهِۦ هُدًى).",
      explanation: "وقعت هاء الكناية بعد ياء ساكنة وقبل هاء متحركة، فأثبت ابن كثير صلتها ياءً وصلاً."
    },

    "p2_usul_idgham_fihi_hudan": {
      id: "p2_usul_idgham_fihi_hudan",
      type: "usul",
      usulGroupId: "p2_row_idgham",
      wordDisplay: "فِيهِ هُدًى",
      ayah: "٢",
      categoryLabel: "أصول القراءات",
      title: "المدغم الكبير (للسوسي)",
      readerBadge: "السوسي عن أبي عمرو",
      qariIds: ["abu_amr"],
      ruling: "يدغم السوسي الهاء المكسورة من (فِيهِ) في الهاء المضمومة من (هُدًى) إدغامًا كبيرًا وصلاً.",
      explanation: "التقت هاءان متماثلتان في كلمتين، وقبل الأولى حرف مد، فيُدغم السوسي مع جواز القصر والتوسط والإشباع في الياء."
    },

    "p2_usul_imalah_hudan": {
      id: "p2_usul_imalah_hudan",
      type: "usul",
      usulGroupId: "p2_row_imalah",
      wordDisplay: "هُدًى (معًا – وقفًا)",
      ayah: "٢ و ٥",
      categoryLabel: "أصول القراءات",
      title: "الممال والمقلل (حمزة والكسائي وخلف وورش)",
      readerBadge: "حمزة • الكسائي • خلف • ورش",
      qariIds: ["hamza", "khalaf_hamza", "kisai", "khalaf_10", "warsh"],
      ruling: "أمالها (وقفًا) حمزة والكسائي وخلف العاشر، وقللها ورش (بخلف عنه).",
      explanation: "الألف المنقلبة عن ياء في (هُدًى) تحذف للتنوين وصلاً، وتثبت وقفًا، فيميلها أصحاب الإمالة وقفًا ويقللها ورش بخلف عنه."
    },

    "p2_usul_taghliz_salah": {
      id: "p2_usul_taghliz_salah",
      type: "usul",
      usulGroupId: "p2_row_lam",
      wordDisplay: "ٱلصَّلَوٰةَ",
      ayah: "٣",
      categoryLabel: "أصول القراءات",
      title: "تغليظ اللامات (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "يغلّظ ورش اللام المفتوحة في (ٱلصَّلَوٰةَ).",
      explanation: "وقعت اللام مفتوحةً بعد صاد مفتوحة، وهو من شروط تغليظ اللام عند ورش."
    },

    "p2_usul_hamz_yuminun": {
      id: "p2_usul_hamz_yuminun",
      type: "usul",
      usulGroupId: "p2_row_hamz",
      wordDisplay: "يُؤْمِنُونَ (معًا)",
      ayah: "٣ و ٤",
      categoryLabel: "أصول القراءات",
      title: "تغيير الهمز — الإبدال (لورش والسوسي وأبي جعفر)",
      readerBadge: "ورش • السوسي • أبو جعفر",
      qariIds: ["warsh", "abu_amr", "abu_jafar"],
      ruling: "يبدل ورش والسوسي وأبو جعفر الهمزة الساكنة واوًا مدية: (يُومِنُونَ).",
      explanation: "وقعت الهمزة الساكنة فاءً للكلمة بعد ضم (في يُؤْمِنُونَ)، فيبدلها ورش (لأنها فاء الكلمة) والسوسي وأبو جعفر (لإبدالهما كل همز ساكن)."
    },

    "p2_usul_ra_akhirah": {
      id: "p2_usul_ra_akhirah",
      type: "usul",
      usulGroupId: "p2_row_ra",
      wordDisplay: "وَبِٱلْـَٔاخِرَةِ",
      ayah: "٤",
      categoryLabel: "أصول القراءات",
      title: "ترقيق الراءات (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "يرقق ورش الراء في (وَبِٱلْـَٔاخِرَةِ).",
      explanation: "سبقت الراء المفتوحة بخاء مكسورة (كسر لازم قبل الراء في كلمة واحدة وليس بعدها استعلاء)."
    },

    "p2_usul_badal_akhirah": {
      id: "p2_usul_badal_akhirah",
      type: "usul",
      usulGroupId: "p2_row_badal",
      wordDisplay: "وَبِٱلْـَٔاخِرَةِ",
      ayah: "٤",
      categoryLabel: "أصول القراءات",
      title: "مدّ البدل (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "لورش في مدّ البدل (وَبِٱلْـَٔاخِرَةِ) القصر (٢) والتوسط (٤) والإشباع (٦).",
      explanation: "تقدمت الهمزة على حرف المد في (ٱلْـَٔاخِرَةِ)، ولورش فيه التثليث (مع مراعاة مدّ البدل إذا نُقل إليه حركة الهمزة بعد اللام)."
    }
  },

  farshItems: [
    { ruleId: "p2_farsh_alm", number: "١", word: "الٓمٓ", shahidRef: "١", targetTokenId: "p2_alm" }
  ],

  usulTable: [
    {
      id: "p2_row_add",
      category: "عدّ الآي",
      entries: [
        { label: "الٓمٓ", ruleId: "p2_usul_add_alm", targetTokenId: "p2_alm", suffix: " : عدّها الكوفي." }
      ]
    },
    {
      id: "p2_row_silah",
      category: "صلة هاء الكناية (لابن كثير)",
      entries: [
        { label: "فِيهِ", ruleId: "p2_usul_silah_fihi", targetTokenId: "p2_fihi", suffix: "." }
      ]
    },
    {
      id: "p2_row_ra",
      category: "ترقيق الراءات (لورش)",
      entries: [
        { label: "وَبِٱلْـَٔاخِرَةِ", ruleId: "p2_usul_ra_akhirah", targetTokenId: "p2_akhirah", suffix: "." }
      ]
    },
    {
      id: "p2_row_lam",
      category: "تغليظ اللامات (لورش)",
      entries: [
        { label: "ٱلصَّلَوٰةَ", ruleId: "p2_usul_taghliz_salah", targetTokenId: "p2_salah", suffix: "." }
      ]
    },
    {
      id: "p2_row_badal",
      category: "مدّ البدل (لورش)",
      entries: [
        { label: "وَبِٱلْـَٔاخِرَةِ", ruleId: "p2_usul_badal_akhirah", targetTokenId: "p2_akhirah", suffix: "." }
      ]
    },
    {
      id: "p2_row_imalah",
      category: "الممال والمقلل",
      entries: [
        { label: "هُدًى", ruleId: "p2_usul_imalah_hudan", targetTokenId: "p2_hudan_1", suffix: " (معًا – وقفًا): أمالها حمزة، الكسائي، خلف، <span class='red-note'>وقللها</span> ورش (بخلف عنه)." }
      ]
    },
    {
      id: "p2_row_idgham",
      category: "المدغم الكبير (للسوسي)",
      entries: [
        { label: "فِيهِ هُدًى", ruleId: "p2_usul_idgham_fihi_hudan", targetTokenId: "p2_fihi", suffix: "." }
      ]
    },
    {
      id: "p2_row_hamz",
      category: "تغيير الهمز (الإبدال - التسهيل - الحذف)",
      entries: [
        { label: "يُؤْمِنُونَ", ruleId: "p2_usul_hamz_yuminun", targetTokenId: "p2_yuminun_1", suffix: " (معًا): ورش، السوسي، أبو جعفر." }
      ]
    }
  ],

  shawahid: [
    {
      id: "p2_shahid_1",
      num: "(١)",
      relatedRuleId: "p2_farsh_alm",
      lines: [
        {
          source: "د:",
          sourceName: "الدرة المضية",
          parts: [
            { text: "حُرُوفَ التَّهَجِّي افْصِلْ بِسَكْتٍ كَحَا أَلِفْ " },
            { text: "أَ", ramz: "أَ = أبو جعفر" },
            { text: "لَا" }
          ]
        }
      ]
    }
  ],

  extraNotes: [
    {
      title: "مذهب حمزة في السكت على الهمز وصلاً",
      items: [
        "خلف عن حمزة: ١- يسكت على (أل) نحو: (وَبِٱلْـَٔاخِرَةِ)، وعلى (شَىْءٍ) قولاً واحدًا. ٢- يسكت على الساكن المفصول نحو: (عَلَيْهِمْ ءَأَنذَرْتَهُمْ) (بخلف عنه).",
        "خلاد عن حمزة: ١- يسكت على (أل) نحو: (وَبِٱلْـَٔاخِرَةِ)، وعلى (شَىْءٍ) (بخلف عنه). ٢- ليس له سكت على الساكن المفصول."
      ]
    },
    {
      title: "مذهب ورش في النقل",
      items: [
        "ينقل ورش حركة همزة القطع إلى الحرف الساكن قبلها ويحذف الهمزة إذا كان الساكن آخر الكلمة وكان متصلاً رسمًا في لام التعريف نحو: (وَبِٱلْـَٔاخِرَةِ) أو منفصلاً رسمًا نحو: (خَلَوْا۟ إِلَىٰ)، ولا ينقل إلى حروف المد أو ميم الجمع."
      ]
    },
    {
      title: "مذاهب القراء في المد المنفصل والمتصل",
      items: [
        "المد المنفصل: القصر (٢) لقالون والدوري بخلف وابن كثير والسوسي وأبي جعفر ويعقوب؛ التوسط (٤) لقالون والدوري (الوجه الثاني) وابن عامر وعاصم والكسائي وخلف العاشر؛ الإشباع (٦) لورش وحمزة.",
        "المد المتصل: الإشباع (٦) لورش وحمزة؛ التوسط (٤) لباقي القراء."
      ]
    }
  ],

  lines: [
    [
      { id: "p2_alm", text: "الٓمٓ", ruleIds: ["p2_farsh_alm", "p2_usul_add_alm"], farshBadge: "١" },
      { text: "۝١", isAyahEnd: true },
      { text: "ذَٰلِكَ" },
      { text: "ٱلْكِتَـٰبُ" },
      { text: "لَا" },
      { text: "رَيْبَ" },
      { text: "ۛ", isStopMark: true },
      { id: "p2_fihi", text: "فِيهِ", ruleIds: ["p2_usul_silah_fihi", "p2_usul_idgham_fihi_hudan"], pairWith: "p2_hudan_1" },
      { text: "ۛ", isStopMark: true },
      { id: "p2_hudan_1", text: "هُدًى", ruleIds: ["p2_usul_imalah_hudan", "p2_usul_idgham_fihi_hudan"], pairWith: "p2_fihi" }
    ],
    [
      { text: "لِّلْمُتَّقِينَ" },
      { text: "۝٢", isAyahEnd: true },
      { text: "ٱلَّذِينَ" },
      { id: "p2_yuminun_1", text: "يُؤْمِنُونَ", ruleIds: ["p2_usul_hamz_yuminun"] },
      { text: "بِٱلْغَيْبِ" },
      { text: "وَيُقِيمُونَ" },
      { id: "p2_salah", text: "ٱلصَّلَوٰةَ", ruleIds: ["p2_usul_taghliz_salah"] }
    ],
    [
      { text: "وَمِمَّا" },
      { text: "رَزَقْنَـٰهُمْ" },
      { text: "يُنفِقُونَ" },
      { text: "۝٣", isAyahEnd: true },
      { text: "وَٱلَّذِينَ" },
      { id: "p2_yuminun_2", text: "يُؤْمِنُونَ", ruleIds: ["p2_usul_hamz_yuminun"] },
      { text: "بِمَآ" },
      { text: "أُنزِلَ" }
    ],
    [
      { text: "إِلَيْكَ" },
      { text: "وَمَآ" },
      { text: "أُنزِلَ" },
      { text: "مِن" },
      { text: "قَبْلِكَ" },
      { id: "p2_akhirah", text: "وَبِٱلْـَٔاخِرَةِ", ruleIds: ["p2_usul_ra_akhirah", "p2_usul_badal_akhirah"] },
      { text: "هُمْ" },
      { text: "يُوقِنُونَ" },
      { text: "۝٤", isAyahEnd: true }
    ],
    [
      { text: "أُو۟لَـٰٓئِكَ" },
      { text: "عَلَىٰ" },
      { id: "p2_hudan_2", text: "هُدًى", ruleIds: ["p2_usul_imalah_hudan"] },
      { text: "مِّن" },
      { text: "رَّبِّهِمْ" },
      { text: "ۖ", isStopMark: true },
      { text: "وَأُو۟لَـٰٓئِكَ" },
      { text: "هُمُ" },
      { text: "ٱلْمُفْلِحُونَ" },
      { text: "۝٥", isAyahEnd: true }
    ]
  ],

  quizQuestions: [
    {
      question: "من القارئ الذي يسكت على حروف التهجي في (الٓمٓ)؟",
      options: ["أبو جعفر", "يعقوب", "خلف العاشر", "ابن كثير"],
      correctIndex: 0,
      explanation: "في الدرة: (حُرُوفَ التَّهَجِّي افْصِلْ بِسَكْتٍ كَحَا أَلِفْ أَلَا)، والرمز (أَ) لأبي جعفر."
    },
    {
      question: "من يبدل الهمزة الساكنة في (يُؤْمِنُونَ) واوًا مدية: (يُومِنُونَ)؟",
      options: ["ورش، السوسي، أبو جعفر", "قالون، عاصم، الكسائي", "حمزة ويعقوب فقط", "ابن عامر وابن كثير"],
      correctIndex: 0,
      explanation: "يبدلها ورش لكونها فاء الكلمة، ويبدلها السوسي وأبو جعفر مطلقًا."
    },
    {
      question: "ما حكم السوسي في (فِيهِ هُدًى) وصلاً؟",
      options: ["الإدغام الكبير", "صلة هاء الكناية", "الإمالة الكبرى", "النقل"],
      correctIndex: 0,
      explanation: "أدغم السوسي الهاء في الهاء إدغامًا كبيرًا مع جواز الثلاثة في حرف المد قبلها."
    }
  ]
};
