// الصفحة ١ — سورة الفاتحة (١ – ٧) بالرسم العثماني

window.MUSHAF_PAGES = window.MUSHAF_PAGES || {};
window.MUSHAF_PAGES[1] = {
  meta: {
    surah: "سُورَةُ الْفَاتِحَةِ",
    juz: "الْجُزْءُ الْأَوَّلُ",
    pageNumber: "١",
    pageNumeric: 1,
    ayahRange: "١ – ٧",
    surahHeadpiece: "سُورَةُ الْفَاتِحَةِ",
    isFatihahLayout: true
  },

  rules: {
    "p1_farsh_malik": {
      id: "p1_farsh_malik",
      type: "farsh",
      farshNumber: "٤",
      wordDisplay: "مَـٰلِكِ",
      ayah: "٤",
      categoryLabel: "فرش الحروف",
      title: "مَـٰلِكِ (فرش ٤)",
      readingsCount: "فيها قراءتان",
      readings: [
        {
          num: "١",
          text: "مَـٰلِكِ",
          colorClass: "reading-green",
          readers: "عاصم ، الكسائي ، يعقوب ، خلف",
          qariIds: ["asim", "kisai", "yaqub", "khalaf_10"],
          note: "بإثبات الألف بعد الميم."
        },
        {
          num: "٢",
          text: "مَلِكِ",
          colorClass: "reading-blue",
          readers: "نافع ، ابن كثير ، أبو عمرو ، ابن عامر ، حمزة ، أبو جعفر",
          qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "hamza", "khalaf_hamza", "abu_jafar"],
          note: "بحذف الألف بعد الميم."
        }
      ],
      shawahidIds: ["p1_shahid_1"],
      qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "hamza", "khalaf_hamza", "kisai", "abu_jafar", "yaqub", "khalaf_10"],
      explanation: "قرأ عاصم والكسائي ويعقوب وخلف العاشر (مَـٰلِكِ) بألف، وقرأ الباقون (مَلِكِ) بغير ألف."
    },

    "p1_farsh_alsirat": {
      id: "p1_farsh_alsirat",
      type: "farsh",
      farshNumber: "٦",
      wordDisplay: "ٱلصِّرَٰطَ",
      ayah: "٦",
      categoryLabel: "فرش الحروف",
      title: "ٱلصِّرَٰطَ (فرش ٦)",
      readingsCount: "فيها ثلاث قراءات",
      readings: [
        {
          num: "١",
          text: "ٱلصِّرَٰطَ",
          colorClass: "reading-green",
          readers: "نافع ، البزي ، أبو عمرو ، ابن عامر ، عاصم ، الكسائي ، أبو جعفر ، روح ، خلف",
          qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "kisai", "abu_jafar", "yaqub", "khalaf_10"],
          note: "بالصاد الخالصة."
        },
        {
          num: "٢",
          text: "ٱلسِّرَٰطَ",
          colorClass: "reading-blue",
          readers: "قنبل ، رويس",
          qariIds: ["ibn_kathir", "yaqub"],
          note: "بإبدال الصاد سينًا خالصة."
        },
        {
          num: "٣",
          text: "ٱلصِّرَٰطَ (بإشمام الصاد زايًا)",
          colorClass: "reading-blue",
          readers: "حمزة",
          qariIds: ["hamza", "khalaf_hamza"],
          note: "خلط صوت الصاد بصوت الزاي (خلف وخلاد معًا في الموضع الأول)."
        }
      ],
      shawahidIds: ["p1_shahid_2"],
      qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "hamza", "khalaf_hamza", "kisai", "abu_jafar", "yaqub", "khalaf_10"],
      explanation: "في (ٱلصِّرَٰطَ) بالآية السادسة ثلاث قراءات: الصاد الخالصة للجمهور، والسين لقنبل ورويس، وإشمام الصاد زايًا لحمزة (خلف وخلاد)."
    },

    "p1_farsh_sirat": {
      id: "p1_farsh_sirat",
      type: "farsh",
      farshNumber: "٧",
      wordDisplay: "صِرَٰطَ",
      ayah: "٧",
      categoryLabel: "فرش الحروف",
      title: "صِرَٰطَ (فرش ٧)",
      readingsCount: "فيها ثلاث قراءات",
      readings: [
        {
          num: "١",
          text: "صِرَٰطَ",
          colorClass: "reading-green",
          readers: "نافع ، البزي ، أبو عمرو ، ابن عامر ، عاصم ، خلاد ، الكسائي ، أبو جعفر ، روح ، خلف",
          qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "hamza", "kisai", "abu_jafar", "yaqub", "khalaf_10"],
          note: "بالصاد الخالصة (وافق خلاد الجمهور في الموضع الثاني المنكّر)."
        },
        {
          num: "٢",
          text: "سِرَٰطَ",
          colorClass: "reading-blue",
          readers: "قنبل ، رويس",
          qariIds: ["ibn_kathir", "yaqub"],
          note: "بالسين الخالصة."
        },
        {
          num: "٣",
          text: "صِرَٰطَ (بإشمام الصاد زايًا)",
          colorClass: "reading-blue",
          readers: "خلف عن حمزة",
          qariIds: ["khalaf_hamza"],
          note: "انفرد خلف عن حمزة بالإشمام هنا، بينما يقرأ خلاد بالصاد الخالصة."
        }
      ],
      shawahidIds: ["p1_shahid_2"],
      qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "hamza", "khalaf_hamza", "kisai", "abu_jafar", "yaqub", "khalaf_10"],
      explanation: "أشمَّ خلف عن حمزة الصاد زايًا في جميع القرآن، بينما اقتصر خلاد على الموضع الأول المعرّف (ٱلصِّرَٰطَ)، وقرأ قنبل ورويس بالسين."
    },

    "p1_farsh_alayhim": {
      id: "p1_farsh_alayhim",
      type: "farsh",
      farshNumber: "٧",
      wordDisplay: "عَلَيْهِمْ (معًا)",
      ayah: "٧",
      categoryLabel: "فرش الحروف",
      title: "عَلَيْهِمْ (معًا)",
      readingsCount: "فيها قراءتان",
      readings: [
        {
          num: "١",
          text: "عَلَيْهِمْ",
          colorClass: "reading-green",
          readers: "نافع ، ابن كثير ، أبو عمرو ، ابن عامر ، عاصم ، الكسائي ، أبو جعفر ، خلف",
          qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "kisai", "abu_jafar", "khalaf_10"],
          note: "بكسر الهاء."
        },
        {
          num: "٢",
          text: "عَلَيْهُمْ",
          colorClass: "reading-blue",
          readers: "حمزة ، يعقوب",
          qariIds: ["hamza", "khalaf_hamza", "yaqub"],
          note: "بضم الهاء وصلاً ووقفًا (على أصل حمزة في الثلاثي، ويعقوب بعد الياء الساكنة مطلقًا)."
        }
      ],
      shawahidIds: ["p1_shahid_4"],
      qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "hamza", "khalaf_hamza", "kisai", "abu_jafar", "yaqub", "khalaf_10"],
      explanation: "ضم حمزة ويعقوب الهاء في (عَلَيْهُمْ) في الموضعين، وكسرها الباقون (ويُراعى صلة ميم الجمع لقالون بخلف وابن كثير وأبي جعفر)."
    },

    "p1_usul_add_basmalah": {
      id: "p1_usul_add_basmalah",
      type: "usul",
      usulGroupId: "p1_row_add",
      wordDisplay: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ",
      ayah: "١",
      categoryLabel: "عد الآي",
      title: "عدّ الآي — البسملة",
      readerBadge: "المكي • الكوفي",
      qariIds: ["ibn_kathir", "asim", "hamza", "khalaf_hamza", "kisai", "khalaf_10"],
      ruling: "عدّها آيةً مستقلةً المكي (ابن كثير) والكوفيون (عاصم وحمزة والكسائي وخلف العاشر).",
      explanation: "اختلف علماء العدد في فاتحة الكتاب؛ فعدّ المكي والكوفي البسملة هي الآية الأولى ولم يعدّوا (أَنْعَمْتَ عَلَيْهِمْ) رأس آية، لتبقى السورة سبع آيات عند الجميع."
    },

    "p1_usul_add_anamta": {
      id: "p1_usul_add_anamta",
      type: "usul",
      usulGroupId: "p1_row_add",
      wordDisplay: "أَنْعَمْتَ عَلَيْهِمْ",
      ayah: "٧",
      categoryLabel: "عد الآي",
      title: "عدّ الآي — أَنْعَمْتَ عَلَيْهِمْ",
      readerBadge: "المدنيان • البصري • الشامي",
      qariIds: ["qalun", "warsh", "abu_jafar", "abu_amr", "yaqub", "ibn_amir"],
      ruling: "عدّها رأس آية المدنيان (نافع وأبو جعفر) والبصريان (أبو عمرو ويعقوب) والشامي (ابن عامر).",
      explanation: "لم يعدّ المدنيان والبصري والشامي البسملة آيةً من الفاتحة، وعوّضوا عنها بعدّ (أَنْعَمْتَ عَلَيْهِمْ) رأس الآية السادسة."
    },

    "p1_usul_idgham_rahim_malik": {
      id: "p1_usul_idgham_rahim_malik",
      type: "usul",
      usulGroupId: "p1_row_idgham",
      wordDisplay: "ٱلرَّحِيمِ ۝٣ مَـٰلِكِ",
      ayah: "٣ – ٤",
      categoryLabel: "أصول القراءات",
      title: "المدغم الكبير (للسوسي)",
      readerBadge: "السوسي عن أبي عمرو",
      qariIds: ["abu_amr"],
      ruling: "يدغم السوسي الميم المكسورة في (ٱلرَّحِيمِ) في الميم المفتوحة في (مَلِكِ) إدغامًا كبيرًا وصلاً، وله في مد العارض القصر والتوسط والإشباع.",
      explanation: "التقت الميمان المتماثلتان في كلمتين، فأدغم السوسي الأولى في الثانية وصلاً بغنة، وإذا سبق الحرف المدغم حرف مد (الياء في الرحيم) جاز فيه القصر والتوسط والإشباع."
    }
  },

  farshItems: [
    { ruleId: "p1_farsh_malik", number: "٤", word: "مَـٰلِكِ", shahidRef: "١", targetTokenId: "p1_malik" },
    { ruleId: "p1_farsh_alsirat", number: "٦", word: "ٱلصِّرَٰطَ", shahidRef: "٢، ٣", targetTokenId: "p1_alsirat" },
    { ruleId: "p1_farsh_sirat", number: "٧", word: "صِرَٰطَ", shahidRef: "٢، ٣", targetTokenId: "p1_sirat" },
    { ruleId: "p1_farsh_alayhim", number: "٧", word: "عَلَيْهِمْ (معًا)", shahidRef: "٤", targetTokenId: "p1_alayhim_1" }
  ],

  usulTable: [
    {
      id: "p1_row_add",
      category: "عدّ الآي",
      entries: [
        { label: "بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ", ruleId: "p1_usul_add_basmalah", targetTokenId: "p1_bism", suffix: " : عدّها المكي، الكوفي / " },
        { label: "أَنْعَمْتَ عَلَيْهِمْ", ruleId: "p1_usul_add_anamta", targetTokenId: "p1_anamta", suffix: " : عدّها المدنيان، البصري، الشامي." }
      ]
    },
    {
      id: "p1_row_idgham",
      category: "المدغم الكبير (للسوسي)",
      entries: [
        { label: "ٱلرَّحِيمِ ۝٣ مَـٰلِكِ", ruleId: "p1_usul_idgham_rahim_malik", targetTokenId: "p1_rahim_3", suffix: "." }
      ]
    }
  ],

  shawahid: [
    {
      id: "p1_shahid_1",
      num: "(١)",
      relatedRuleId: "p1_farsh_malik",
      lines: [
        {
          source: "ش:",
          sourceName: "الشاطبية",
          parts: [
            { text: "وَمَالِكِ يَوْمِ الدِّينِ " },
            { text: "رَ", ramz: "رَ = الكسائي" },
            { text: "اوِيهِ " },
            { text: "نَ", ramz: "نَ = عاصم" },
            { text: "اصِرٌ" }
          ]
        },
        {
          source: "د:",
          sourceName: "الدرة المضية",
          parts: [
            { text: "وَمَالِكِ " },
            { text: "حُ", ramz: "حُ = يعقوب" },
            { text: "زْ " },
            { text: "فُ", ramz: "فُ = خلف العاشر" },
            { text: "زْ" }
          ]
        }
      ]
    },
    {
      id: "p1_shahid_2",
      num: "(٢، ٣)",
      relatedRuleId: "p1_farsh_alsirat",
      lines: [
        {
          source: "ش:",
          sourceName: "الشاطبية",
          parts: [
            { text: "وَعِنْدَ سِرَاطٍ وَالسِّرَاطَ لِ" },
            { text: "قُـنْـبُـلَ", ramz: "قنبل = ابن كثير (الراوي الثاني)" },
            { text: "ا   *   بِحَيْثُ أَتَى وَالصَّادَ زَايًا أَشِمَّهَا * لَدَى " },
            { text: "خَـلَـفٍ", ramz: "خلف عن حمزة" },
            { text: " وَاشْمِمْ لِ" },
            { text: "خَـلَّادِ", ramz: "خلاد = في المعرف فقط" },
            { text: " الْأُولَا" }
          ]
        },
        {
          source: "د:",
          sourceName: "الدرة المضية",
          parts: [
            { text: "وَالصِّرَاطَ " },
            { text: "فِ", ramz: "فِ = خلف العاشر (بالصاد)" },
            { text: "هْ اسْجَلَا   وَبِالسِّينِ " },
            { text: "طِ", ramz: "طِ = رويس (بالسين)" },
            { text: "بْ" }
          ]
        }
      ]
    },
    {
      id: "p1_shahid_4",
      num: "(٤)",
      relatedRuleId: "p1_farsh_alayhim",
      lines: [
        {
          source: "ش:",
          sourceName: "الشاطبية",
          parts: [
            { text: "عَلَيْهِمْ إِلَيْهِمْ " },
            { text: "حَـمْـزَةٌ", ramz: "حمزة = بضم الهاء" },
            { text: " وَلَدَيْهِمُو   جَمِيعًا بِضَمِّ الْهَاءِ وَقْفًا وَمَوْصِلَا" }
          ]
        },
        {
          source: "د:",
          sourceName: "الدرة المضية",
          parts: [
            { text: "وَاكْسِرْ عَلَيْهِمْ إِلَيْهِمْ لَدَيْهِمْ " },
            { text: "فَ", ramz: "فَ = خلف العاشر (بالكسر)" },
            { text: "تًى وَالضَّمُّ فِي الْهَاءِ " },
            { text: "حُ", ramz: "حُ = يعقوب (بالضم)" },
            { text: "لِّلَا عَنِ الْيَاءِ إِنْ تَسْكُنْ سِوَى الْفَرْدِ" }
          ]
        }
      ]
    }
  ],

  extraNotes: [
    {
      title: "الأوجه الجائزة بين السورتين",
      items: [
        "البسملة: قالون، ابن كثير، عاصم، الكسائي، أبو جعفر.",
        "الوصل: حمزة، خلف.",
        "السكت والوصل: أبو عمرو، ابن عامر، يعقوب.",
        "السكت والوصل والبسملة: ورش (واختار بعض أهل الأداء إثبات البسملة أيضًا لأبي عمرو وابن عامر)."
      ]
    },
    {
      title: "حرف المدّ قبل المدغم الكبير",
      items: [
        "إذا جاء حرف مدّ قبل الحرف المدغم إدغامًا كبيرًا نحو: (ٱلرَّحِيمِ ۝٣ مَـٰلِكِ) جاز فيه القصر والتوسط والإشباع."
      ]
    },
    {
      title: "مذاهب القراء في ميم الجمع إذا جاء بعدها حرف متحرك",
      items: [
        "يصل ضمّها: قالون (بخلف عنه)، ابن كثير، أبو جعفر.",
        "يصل ضمّها: ورش إذا جاء بعدها همزة قطع (على أصل المد المنفصل).",
        "يسكنها باقي القراء، وهو الوجه الثاني لقالون."
      ]
    }
  ],

  lines: [
    [
      { id: "p1_bism", text: "بِسْمِ", ruleIds: ["p1_usul_add_basmalah"], pairWith: "p1_bism_end" },
      { text: "ٱللَّهِ" },
      { text: "ٱلرَّحْمَـٰنِ" },
      { id: "p1_bism_end", text: "ٱلرَّحِيمِ", ruleIds: ["p1_usul_add_basmalah"], pairWith: "p1_bism" },
      { text: "۝١", isAyahEnd: true }
    ],
    [
      { text: "ٱلْحَمْدُ" },
      { text: "لِلَّهِ" },
      { text: "رَبِّ" },
      { text: "ٱلْعَـٰلَمِينَ" },
      { text: "۝٢", isAyahEnd: true }
    ],
    [
      { text: "ٱلرَّحْمَـٰنِ" },
      { id: "p1_rahim_3", text: "ٱلرَّحِيمِ", ruleIds: ["p1_usul_idgham_rahim_malik"], pairWith: "p1_malik" },
      { text: "۝٣", isAyahEnd: true },
      { id: "p1_malik", text: "مَـٰلِكِ", ruleIds: ["p1_farsh_malik", "p1_usul_idgham_rahim_malik"], farshBadge: "٤", pairWith: "p1_rahim_3" },
      { text: "يَوْمِ" },
      { text: "ٱلدِّينِ" },
      { text: "۝٤", isAyahEnd: true }
    ],
    [
      { text: "إِيَّاكَ" },
      { text: "نَعْبُدُ" },
      { text: "وَإِيَّاكَ" },
      { text: "نَسْتَعِينُ" },
      { text: "۝٥", isAyahEnd: true },
      { text: "ٱهْدِنَا" }
    ],
    [
      { id: "p1_alsirat", text: "ٱلصِّرَٰطَ", ruleIds: ["p1_farsh_alsirat"], farshBadge: "٦" },
      { text: "ٱلْمُسْتَقِيمَ" },
      { text: "۝٦", isAyahEnd: true },
      { id: "p1_sirat", text: "صِرَٰطَ", ruleIds: ["p1_farsh_sirat"], farshBadge: "٧" },
      { text: "ٱلَّذِينَ" },
      { id: "p1_anamta", text: "أَنْعَمْتَ", ruleIds: ["p1_usul_add_anamta"] }
    ],
    [
      { id: "p1_alayhim_1", text: "عَلَيْهِمْ", ruleIds: ["p1_farsh_alayhim"], farshBadge: "٧" },
      { text: "غَيْرِ" },
      { text: "ٱلْمَغْضُوبِ" },
      { id: "p1_alayhim_2", text: "عَلَيْهِمْ", ruleIds: ["p1_farsh_alayhim"], farshBadge: "٧" }
    ],
    [
      { text: "وَلَا" },
      { text: "ٱلضَّآلِّينَ" },
      { text: "۝٧", isAyahEnd: true }
    ]
  ],

  quizQuestions: [
    {
      question: "من يقرأ (مَـٰلِكِ) بإثبات الألف في سورة الفاتحة؟",
      options: [
        "عاصم، الكسائي، يعقوب، خلف",
        "نافع، ابن كثير، أبو عمرو",
        "حمزة وأبو جعفر فقط",
        "جميع القراء العشرة"
      ],
      correctIndex: 0,
      explanation: "قرأ عاصم والكسائي ويعقوب وخلف العاشر (مَـٰلِكِ) بألف، وقرأ الباقون (مَلِكِ) بغير ألف."
    },
    {
      question: "من يقرأ (ٱلسِّرَٰطَ) و(سِرَٰطَ) بالسين الخالصة؟",
      options: ["قنبل ورويس", "حمزة وخلف", "ورش وقالون", "عاصم والكسائي"],
      correctIndex: 0,
      explanation: "قرأ قنبل عن ابن كثير ورويس عن يعقوب بالسين الخالصة في الموضعين."
    },
    {
      question: "ما الفرق بين خلف وخلاد عن حمزة في إشمام الصاد زايًا في الفاتحة؟",
      options: [
        "خلف يشمُّ الموضعين، وخلاد يشمُّ الأول (ٱلصِّرَٰطَ) فقط",
        "خلاد يشمُّ الموضعين، وخلف يشمُّ الثاني فقط",
        "كلاهما يقرأ بالسين",
        "كلاهما لا يشمُّ في الفاتحة"
      ],
      correctIndex: 0,
      explanation: "في الشاطبية: (بِحَيْثُ أَتَى وَالصَّادَ زَايًا أَشِمَّهَا لَدَى خَلَفٍ وَاشْمِمْ لِخَلَّادِ الْأُولَا)."
    }
  ]
};
