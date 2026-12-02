// الصفحة ٤ — سورة البقرة (١٧ – ٢٤) بالرسم العثماني

window.MUSHAF_PAGES = window.MUSHAF_PAGES || {};
window.MUSHAF_PAGES[4] = {
  meta: {
    surah: "سُورَةُ الْبَقَرَةِ",
    juz: "الْجُزْءُ الْأَوَّلُ",
    pageNumber: "٤",
    pageNumeric: 4,
    ayahRange: "١٧ – ٢٤"
  },

  rules: {
    "p4_farsh_alayhim": {
      id: "p4_farsh_alayhim",
      type: "farsh",
      farshNumber: "٢٠",
      wordDisplay: "عَلَيْهِمْ",
      ayah: "٢٠",
      categoryLabel: "فرش الحروف",
      title: "عَلَيْهِمْ (فرش ٢٠)",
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
          note: "بضم الهاء وصلاً ووقفًا."
        }
      ],
      shawahidIds: ["p4_shahid_1"],
      qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "hamza", "khalaf_hamza", "kisai", "abu_jafar", "yaqub", "khalaf_10"],
      explanation: "قرأ حمزة ويعقوب بضم الهاء (عَلَيْهُمْ)، وقرأ الباقون بكسرها (عَلَيْهِمْ)."
    },

    // ================== الأصول ==================
    "p4_usul_silah_fihi": {
      id: "p4_usul_silah_fihi",
      type: "usul",
      usulGroupId: "p4_row_silah",
      wordDisplay: "فِيهِ (معًا)",
      ayah: "١٩ و ٢٠",
      categoryLabel: "أصول القراءات",
      title: "صلة هاء الكناية (لابن كثير)",
      readerBadge: "ابن كثير",
      qariIds: ["ibn_kathir"],
      ruling: "يصل ابن كثير هاء الكناية بياء مدية وصلاً في الموضعين.",
      explanation: "وقعت هاء الكناية بعد ياء ساكنة وقبل حرف متحرك، فأثبت ابن كثير صلتها ياءً وصلاً."
    },

    "p4_usul_ra": {
      id: "p4_usul_ra",
      type: "usul",
      usulGroupId: "p4_row_ra",
      wordDisplay: "يُبْصِرُونَ ، قَدِيرٌ ، فِرَٰشًا",
      ayah: "١٧ و ٢٠ و ٢٢",
      categoryLabel: "أصول القراءات",
      title: "ترقيق الراءات (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "يرقق ورش الراء في (يُبْصِرُونَ) و(قَدِيرٌ) و(فِرَٰشًا).",
      explanation: "سُبقت الراء بكسر لازم في كلمة واحدة (في يُبْصِرُونَ وفِرَٰشًا)، أو بياء مدية ساكنة (في قَدِيرٌ)، ولم يأتِ بعدها استعلاء."
    },

    "p4_usul_lam_azlama": {
      id: "p4_usul_lam_azlama",
      type: "usul",
      usulGroupId: "p4_row_lam",
      wordDisplay: "أَظْلَمَ",
      ayah: "٢٠",
      categoryLabel: "أصول القراءات",
      title: "تغليظ اللامات (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "يغلّظ ورش اللام المفتوحة في (أَظْلَمَ).",
      explanation: "وقعت اللام مفتوحةً بعد ظاء ساكنة مفتوح ما قبلها، وهو من شروط تغليظ اللام عند ورش."
    },

    "p4_usul_badal_adhanihim": {
      id: "p4_usul_badal_adhanihim",
      type: "usul",
      usulGroupId: "p4_row_badal",
      wordDisplay: "ءَاذَانِهِم",
      ayah: "١٩",
      categoryLabel: "أصول القراءات",
      title: "مدّ البدل (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "لورش في مدّ البدل (ءَاذَانِهِم) القصر (٢) والتوسط (٤) والإشباع (٦).",
      explanation: "تقدمت الهمزة على الألف في (ءَاذَانِهِم) فيجوز لورش تثليث البدل."
    },

    "p4_usul_lin_shay": {
      id: "p4_usul_lin_shay",
      type: "usul",
      usulGroupId: "p4_row_lin",
      wordDisplay: "شَىْءٍ",
      ayah: "٢٠",
      categoryLabel: "أصول القراءات",
      title: "مد اللين المهموز (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "يمد ورش الياء اللينة في (شَىْءٍ) وصلاً ووقفًا ٤ أو ٦ حركات.",
      explanation: "وقعت الهمزة بعد حرف لين في كلمة واحدة، فيمدها ورش توسطًا وإشباعًا."
    },

    "p4_usul_imalah_adhanihim": {
      id: "p4_usul_imalah_adhanihim",
      type: "usul",
      usulGroupId: "p4_row_imalah",
      wordDisplay: "ءَاذَانِهِم",
      ayah: "١٩",
      categoryLabel: "أصول القراءات",
      title: "الممال والمقلل — ءَاذَانِهِم",
      readerBadge: "الدوري عن الكسائي",
      qariIds: ["kisai"],
      ruling: "أمالها الدوري عن الكسائي.",
      explanation: "انفرد الدوري عن الكسائي بإمالة ألف (ءَاذَانِهِم) حيث وقعت."
    },

    "p4_usul_imalah_kafirin": {
      id: "p4_usul_imalah_kafirin",
      type: "usul",
      usulGroupId: "p4_row_imalah",
      wordDisplay: "بِٱلْكَـٰفِرِينَ ، لِلْكَـٰفِرِينَ",
      ayah: "١٩ و ٢٤",
      categoryLabel: "أصول القراءات",
      title: "الممال والمقلل — الكافرين",
      readerBadge: "أبو عمرو • الدوري عن الكسائي • رويس • ورش",
      qariIds: ["abu_amr", "kisai", "yaqub", "warsh"],
      ruling: "أمالهما أبو عمرو، والدوري عن الكسائي، ورويس، وقللهما ورش.",
      explanation: "ألف (الكافرين) بالياء متطرفة الإعراب بعد الفاء، وتقع في باب إمالة ذوات الراء المجرورة عند أبي عمرو والدوري ورويس والتقليل لورش."
    },

    "p4_usul_imalah_shaa": {
      id: "p4_usul_imalah_shaa",
      type: "usul",
      usulGroupId: "p4_row_imalah",
      wordDisplay: "شَآءَ",
      ayah: "٢٠",
      categoryLabel: "أصول القراءات",
      title: "الممال والمقلل — شَآءَ",
      readerBadge: "ابن ذكوان • حمزة • خلف",
      qariIds: ["ibn_amir", "hamza", "khalaf_hamza", "khalaf_10"],
      ruling: "أمالها ابن ذكوان، حمزة، خلف العاشر.",
      explanation: "الفعل (شَاءَ) من الأفعال العشرة الأجوفة التي يميلها حمزة وخلف العاشر وابن ذكوان."
    },

    "p4_usul_imalah_absar": {
      id: "p4_usul_imalah_absar",
      type: "usul",
      usulGroupId: "p4_row_imalah",
      wordDisplay: "وَأَبْصَـٰرِهِمْ",
      ayah: "٢٠",
      categoryLabel: "أصول القراءات",
      title: "الممال والمقلل — وَأَبْصَـٰرِهِمْ",
      readerBadge: "أبو عمرو • الدوري عن الكسائي • ورش",
      qariIds: ["abu_amr", "kisai", "warsh"],
      ruling: "أمالها أبو عمرو، الدوري عن الكسائي، وقللها ورش.",
      explanation: "الألف متبوعة براء متطرفة مكسورة في (وَأَبْصَـٰرِهِمْ)، فأمالها أبو عمرو والدوري وقللها ورش."
    },

    "p4_usul_imalah_hijarah": {
      id: "p4_usul_imalah_hijarah",
      type: "usul",
      usulGroupId: "p4_row_imalah",
      wordDisplay: "وَٱلْحِجَارَةُ",
      ayah: "٢٤",
      categoryLabel: "أصول القراءات",
      title: "الممال والمقلل — هاء التأنيث (للكسائي)",
      readerBadge: "الكسائي",
      qariIds: ["kisai"],
      ruling: "أمالها الكسائي بخلف عنه (وقفًا).",
      explanation: "يميل الكسائي هاء التأنيث وما قبلها (الراء المفتوحة) عند الوقف بخلف في الراء."
    },

    "p4_usul_idgham_ladhahaba": {
      id: "p4_usul_idgham_ladhahaba",
      type: "usul",
      usulGroupId: "p4_row_idgham",
      wordDisplay: "لَذَهَبَ بِسَمْعِهِمْ",
      ayah: "٢٠",
      categoryLabel: "أصول القراءات",
      title: "المدغم الكبير (للسوسي ورويس)",
      readerBadge: "السوسي • رويس (بخلف)",
      qariIds: ["abu_amr", "yaqub"],
      ruling: "أدغمها السوسي إدغامًا كبيرًا، ووافقه فيها رويس (بخلف عنه).",
      explanation: "التقت الباء المفتوحة في (لَذَهَبَ) مع الباء المكسورة في (بِسَمْعِهِمْ)، فأدغمها السوسي ورويس بخلف عنه."
    },

    "p4_usul_idgham_khalaqakum": {
      id: "p4_usul_idgham_khalaqakum",
      type: "usul",
      usulGroupId: "p4_row_idgham",
      wordDisplay: "خَلَقَكُمْ",
      ayah: "٢١",
      categoryLabel: "أصول القراءات",
      title: "المدغم الكبير (للسوسي)",
      readerBadge: "السوسي عن أبي عمرو",
      qariIds: ["abu_amr"],
      ruling: "يدغم السوسي القاف المفتوحة في الكاف المضمومة إدغامًا كاملاً.",
      explanation: "تجانس القاف والكاف في كلمة واحدة مع تحركهما، فأدغم السوسي القاف في الكاف مع تشديد الكاف."
    },

    "p4_usul_idgham_jaala": {
      id: "p4_usul_idgham_jaala",
      type: "usul",
      usulGroupId: "p4_row_idgham",
      wordDisplay: "جَعَلَ لَكُمُ",
      ayah: "٢٢",
      categoryLabel: "أصول القراءات",
      title: "المدغم الكبير (للسوسي)",
      readerBadge: "السوسي عن أبي عمرو",
      qariIds: ["abu_amr"],
      ruling: "يدغم السوسي اللام المفتوحة في اللام المفتوحة إدغامًا كبيرًا وصلاً.",
      explanation: "التقت اللامان المتماثلتان في كلمتين، فأدغم السوسي الأولى في الثانية."
    },

    "p4_usul_hamz_fatu": {
      id: "p4_usul_hamz_fatu",
      type: "usul",
      usulGroupId: "p4_row_hamz",
      wordDisplay: "فَأْتُوا۟",
      ayah: "٢٣",
      categoryLabel: "أصول القراءات",
      title: "تغيير الهمز — الإبدال",
      readerBadge: "ورش • السوسي • أبو جعفر",
      qariIds: ["warsh", "abu_amr", "abu_jafar"],
      ruling: "يبدل ورش والسوسي وأبو جعفر الهمزة الساكنة ألفًا مدية: (فَاتُوا۟).",
      explanation: "الهمزة الساكنة هنا فاء الكلمة بعد همزة مفتوحة (فاء العطف + ائتوا)، فأبدلها الثلاثة ألفًا."
    },

    "p4_usul_ghunnah_chain": {
      id: "p4_usul_ghunnah_chain",
      type: "usul",
      usulGroupId: "p4_row_ghunnah",
      wordDisplay: "ظُلُمَـٰتٌ وَرَعْدٌ وَبَرْقٌ يَجْعَلُونَ",
      ayah: "١٩",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الواو والياء في هذه المواضع المتتابعة بغير غنة وصلاً.",
      explanation: "اجتمعت ثلاثة مواضع للتنوين بعده واو أو ياء: (ظُلُمَـٰتٌ وَرَعْدٌ)، (وَرَعْدٌ وَبَرْقٌ)، (وَبَرْقٌ يَجْعَلُونَ)، وكلها بلا غنة لخلف."
    },

    "p4_usul_ghunnah_firashan": {
      id: "p4_usul_ghunnah_firashan",
      type: "usul",
      usulGroupId: "p4_row_ghunnah",
      wordDisplay: "فِرَٰشًا وَٱلسَّمَآءَ",
      ayah: "٢٢",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الواو بغير غنة وصلاً.",
      explanation: "تنوين الفتح في (فِرَٰشًا) تلاه الواو في (وَٱلسَّمَآءَ)، فأدغمه خلف بلا غنة."
    },

    "p4_usul_ghunnah_binaan": {
      id: "p4_usul_ghunnah_binaan",
      type: "usul",
      usulGroupId: "p4_row_ghunnah",
      wordDisplay: "بِنَآءً وَأَنزَلَ",
      ayah: "٢٢",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الواو بغير غنة وصلاً.",
      explanation: "تنوين الفتح في (بِنَآءً) تلاه الواو في (وَأَنزَلَ)، فأدغمه خلف بلا غنة."
    },

    "p4_usul_ghunnah_andadan": {
      id: "p4_usul_ghunnah_andadan",
      type: "usul",
      usulGroupId: "p4_row_ghunnah",
      wordDisplay: "أَندَادًا وَأَنتُمْ",
      ayah: "٢٢",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الواو بغير غنة وصلاً.",
      explanation: "تنوين الفتح في (أَندَادًا) تلاه الواو في (وَأَنتُمْ)، فأدغمه خلف بلا غنة."
    },

    "p4_usul_hamza_absar_stop": {
      id: "p4_usul_hamza_absar_stop",
      type: "usul",
      usulGroupId: "p4_row_hamza_stop",
      wordDisplay: "وَأَبْصَـٰرِهِمْ",
      ayah: "٢٠",
      categoryLabel: "أصول القراءات",
      title: "وقف (حمزة) — وَأَبْصَـٰرِهِمْ",
      readerBadge: "حمزة",
      qariIds: ["hamza", "khalaf_hamza"],
      ruling: "لحمزة وقفًا في (وَأَبْصَـٰرِهِمْ): تحقيق الهمزة، وتسهيلها.",
      explanation: "الهمزة متوسطة بزائد (واو العطف على أَبْصَـٰرِهِمْ)، فله عند الوقف تحقيقها وتسهيلها بين بين."
    }
  },

  farshItems: [
    { ruleId: "p4_farsh_alayhim", number: "٢٠", word: "عَلَيْهِمْ", shahidRef: "١", targetTokenId: "p4_alayhim" }
  ],

  usulTable: [
    {
      id: "p4_row_silah",
      category: "صلة هاء الكناية (لابن كثير)",
      entries: [
        { label: "فِيهِ", ruleId: "p4_usul_silah_fihi", targetTokenId: "p4_fihi_1", suffix: " (معًا)." }
      ]
    },
    {
      id: "p4_row_ra",
      category: "ترقيق الراءات (لورش)",
      entries: [
        { label: "يُبْصِرُونَ", ruleId: "p4_usul_ra", targetTokenId: "p4_yubsirun", suffix: " ، " },
        { label: "قَدِيرٌ", ruleId: "p4_usul_ra", targetTokenId: "p4_qadir", suffix: " ، " },
        { label: "فِرَٰشًا", ruleId: "p4_usul_ra", targetTokenId: "p4_firashan", suffix: "." }
      ]
    },
    {
      id: "p4_row_lam",
      category: "تغليظ اللامات (لورش)",
      entries: [
        { label: "أَظْلَمَ", ruleId: "p4_usul_lam_azlama", targetTokenId: "p4_azlama", suffix: "." }
      ]
    },
    {
      id: "p4_row_badal",
      category: "مدّ البدل (لورش)",
      entries: [
        { label: "ءَاذَانِهِم", ruleId: "p4_usul_badal_adhanihim", targetTokenId: "p4_adhanihim", suffix: "." }
      ]
    },
    {
      id: "p4_row_lin",
      category: "مد اللين المهموز (لورش)",
      entries: [
        { label: "شَىْءٍ", ruleId: "p4_usul_lin_shay", targetTokenId: "p4_shay", suffix: "." }
      ]
    },
    {
      id: "p4_row_imalah",
      category: "الممال والمقلل",
      entries: [
        { label: "ءَاذَانِهِم", ruleId: "p4_usul_imalah_adhanihim", targetTokenId: "p4_adhanihim", suffix: " : أمالها الدوري عن الكسائي / " },
        { label: "بِٱلْكَـٰفِرِينَ", ruleId: "p4_usul_imalah_kafirin", targetTokenId: "p4_kafirin_1", suffix: " ، " },
        { label: "لِلْكَـٰفِرِينَ", ruleId: "p4_usul_imalah_kafirin", targetTokenId: "p4_kafirin_2", suffix: " : أمالهما أبو عمرو، الدوري عن الكسائي، رويس، <span class='red-note'>وقللهما</span> ورش.<br>" },
        { label: "شَآءَ", ruleId: "p4_usul_imalah_shaa", targetTokenId: "p4_shaa", suffix: " : أمالها ابن ذكوان، حمزة، خلف / " },
        { label: "وَأَبْصَـٰرِهِمْ", ruleId: "p4_usul_imalah_absar", targetTokenId: "p4_waabsarihim", suffix: " : أمالها أبو عمرو، الدوري عن الكسائي، <span class='red-note'>وقللها</span> ورش / " },
        { label: "وَٱلْحِجَارَةُ", ruleId: "p4_usul_imalah_hijarah", targetTokenId: "p4_hijarah", suffix: " : أمالها الكسائي بخلف عنه (وقفًا)." }
      ]
    },
    {
      id: "p4_row_idgham",
      category: "المدغم الكبير (للسوسي)",
      entries: [
        { label: "لَذَهَبَ بِسَمْعِهِمْ", ruleId: "p4_usul_idgham_ladhahaba", targetTokenId: "p4_ladhahaba", suffix: " ووافقه فيها رويس (بخلف عنه) ، " },
        { label: "خَلَقَكُمْ", ruleId: "p4_usul_idgham_khalaqakum", targetTokenId: "p4_khalaqakum", suffix: " ، " },
        { label: "جَعَلَ لَكُمُ", ruleId: "p4_usul_idgham_jaala", targetTokenId: "p4_jaala", suffix: "." }
      ]
    },
    {
      id: "p4_row_hamz",
      category: "تغيير الهمز (الإبدال - التسهيل - الحذف)",
      entries: [
        { label: "فَأْتُوا۟", ruleId: "p4_usul_hamz_fatu", targetTokenId: "p4_fatu", suffix: " : ورش، السوسي، أبو جعفر." }
      ]
    },
    {
      id: "p4_row_ghunnah",
      category: "ترك الغنة (لخلف)",
      entries: [
        { label: "ظُلُمَـٰتٌ وَرَعْدٌ وَبَرْقٌ يَجْعَلُونَ", ruleId: "p4_usul_ghunnah_chain", targetTokenId: "p4_zulumat_2", suffix: " ، " },
        { label: "فِرَٰشًا وَٱلسَّمَآءَ", ruleId: "p4_usul_ghunnah_firashan", targetTokenId: "p4_firashan", suffix: " ، " },
        { label: "بِنَآءً وَأَنزَلَ", ruleId: "p4_usul_ghunnah_binaan", targetTokenId: "p4_binaan", suffix: " ، " },
        { label: "أَندَادًا وَأَنتُمْ", ruleId: "p4_usul_ghunnah_andadan", targetTokenId: "p4_andadan", suffix: "." }
      ]
    },
    {
      id: "p4_row_hamza_stop",
      category: "وقف (حمزة)",
      entries: [
        { label: "وَأَبْصَـٰرِهِمْ", ruleId: "p4_usul_hamza_absar_stop", targetTokenId: "p4_waabsarihim", suffix: " : تحقيق الهمزة، وتسهيلها." }
      ]
    }
  ],

  shawahid: [
    {
      id: "p4_shahid_1",
      num: "(١)",
      relatedRuleId: "p4_farsh_alayhim",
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
            { text: "فَ", ramz: "فَ = خلف العاشر" },
            { text: "تًى وَالضَّمُّ فِي الْهَاءِ " },
            { text: "حُ", ramz: "حُ = يعقوب" },
            { text: "لِّلَا عَنِ الْيَاءِ إِنْ تَسْكُنْ سِوَى الْفَرْدِ" }
          ]
        }
      ]
    }
  ],

  lines: [
    [
      { text: "مَثَلُهُمْ" },
      { text: "كَمَثَلِ" },
      { text: "ٱلَّذِى" },
      { text: "ٱسْتَوْقَدَ" },
      { text: "نَارًا" },
      { text: "فَلَمَّآ" },
      { text: "أَضَآءَتْ" },
      { text: "مَا" },
      { text: "حَوْلَهُۥ" }
    ],
    [
      { text: "ذَهَبَ" },
      { text: "ٱللَّهُ" },
      { text: "بِنُورِهِمْ" },
      { text: "وَتَرَكَهُمْ" },
      { text: "فِى" },
      { text: "ظُلُمَـٰتٍ" },
      { text: "لَّا" },
      { id: "p4_yubsirun", text: "يُبْصِرُونَ", ruleIds: ["p4_usul_ra"] },
      { text: "۝١٧", isAyahEnd: true },
      { text: "صُمٌّۢ" }
    ],
    [
      { text: "بُكْمٌ" },
      { text: "عُمْىٌ" },
      { text: "فَهُمْ" },
      { text: "لَا" },
      { text: "يَرْجِعُونَ" },
      { text: "۝١٨", isAyahEnd: true },
      { text: "أَوْ" },
      { text: "كَصَيِّبٍ" },
      { text: "مِّنَ" },
      { text: "ٱلسَّمَآءِ" },
      { id: "p4_fihi_1", text: "فِيهِ", ruleIds: ["p4_usul_silah_fihi"] }
    ],
    [
      { id: "p4_zulumat_2", text: "ظُلُمَـٰتٌ", ruleIds: ["p4_usul_ghunnah_chain"] },
      { id: "p4_waradun", text: "وَرَعْدٌ", ruleIds: ["p4_usul_ghunnah_chain"] },
      { id: "p4_wabarqun", text: "وَبَرْقٌ", ruleIds: ["p4_usul_ghunnah_chain"] },
      { id: "p4_yajalun", text: "يَجْعَلُونَ", ruleIds: ["p4_usul_ghunnah_chain"] },
      { text: "أَصَـٰبِعَهُمْ" },
      { text: "فِىٓ" },
      { id: "p4_adhanihim", text: "ءَاذَانِهِم", ruleIds: ["p4_usul_badal_adhanihim", "p4_usul_imalah_adhanihim"] },
      { text: "مِّنَ" }
    ],
    [
      { text: "ٱلصَّوَٰعِقِ" },
      { text: "حَذَرَ" },
      { text: "ٱلْمَوْتِ" },
      { text: "ۚ", isStopMark: true },
      { text: "وَٱللَّهُ" },
      { text: "مُحِيطٌۢ" },
      { id: "p4_kafirin_1", text: "بِٱلْكَـٰفِرِينَ", ruleIds: ["p4_usul_imalah_kafirin"] },
      { text: "۝١٩", isAyahEnd: true },
      { text: "يَكَادُ" },
      { text: "ٱلْبَرْقُ" }
    ],
    [
      { text: "يَخْطَفُ" },
      { text: "أَبْصَـٰرَهُمْ" },
      { text: "ۖ", isStopMark: true },
      { text: "كُلَّمَآ" },
      { text: "أَضَآءَ" },
      { text: "لَهُم" },
      { text: "مَّشَوْا۟" },
      { id: "p4_fihi_2", text: "فِيهِ", ruleIds: ["p4_usul_silah_fihi"] },
      { text: "وَإِذَآ" },
      { id: "p4_azlama", text: "أَظْلَمَ", ruleIds: ["p4_usul_lam_azlama"] },
      { id: "p4_alayhim", text: "عَلَيْهِمْ", ruleIds: ["p4_farsh_alayhim"], farshBadge: "٢٠" }
    ],
    [
      { text: "قَامُوا۟" },
      { text: "ۚ", isStopMark: true },
      { text: "وَلَوْ" },
      { id: "p4_shaa", text: "شَآءَ", ruleIds: ["p4_usul_imalah_shaa"] },
      { text: "ٱللَّهُ" },
      { id: "p4_ladhahaba", text: "لَذَهَبَ", ruleIds: ["p4_usul_idgham_ladhahaba"], pairWith: "p4_bisamihim" },
      { id: "p4_bisamihim", text: "بِسَمْعِهِمْ", ruleIds: ["p4_usul_idgham_ladhahaba"], pairWith: "p4_ladhahaba" },
      { id: "p4_waabsarihim", text: "وَأَبْصَـٰرِهِمْ", ruleIds: ["p4_usul_imalah_absar", "p4_usul_hamza_absar_stop"] },
      { text: "ۚ", isStopMark: true },
      { text: "إِنَّ" },
      { text: "ٱللَّهَ" },
      { text: "عَلَىٰ" }
    ],
    [
      { text: "كُلِّ" },
      { id: "p4_shay", text: "شَىْءٍ", ruleIds: ["p4_usul_lin_shay"] },
      { id: "p4_qadir", text: "قَدِيرٌ", ruleIds: ["p4_usul_ra"] },
      { text: "۝٢٠", isAyahEnd: true },
      { text: "يَـٰٓأَيُّهَا" },
      { text: "ٱلنَّاسُ" },
      { text: "ٱعْبُدُوا۟" },
      { text: "رَبَّكُمُ" },
      { text: "ٱلَّذِى" }
    ],
    [
      { id: "p4_khalaqakum", text: "خَلَقَكُمْ", ruleIds: ["p4_usul_idgham_khalaqakum"] },
      { text: "وَٱلَّذِينَ" },
      { text: "مِن" },
      { text: "قَبْلِكُمْ" },
      { text: "لَعَلَّكُمْ" },
      { text: "تَتَّقُونَ" },
      { text: "۝٢١", isAyahEnd: true },
      { text: "ٱلَّذِى" },
      { id: "p4_jaala", text: "جَعَلَ", ruleIds: ["p4_usul_idgham_jaala"], pairWith: "p4_lakumu" },
      { id: "p4_lakumu", text: "لَكُمُ", ruleIds: ["p4_usul_idgham_jaala"], pairWith: "p4_jaala" }
    ],
    [
      { text: "ٱلْأَرْضَ" },
      { id: "p4_firashan", text: "فِرَٰشًا", ruleIds: ["p4_usul_ra", "p4_usul_ghunnah_firashan"], pairWith: "p4_wassamaa" },
      { id: "p4_wassamaa", text: "وَٱلسَّمَآءَ", ruleIds: ["p4_usul_ghunnah_firashan"], pairWith: "p4_firashan" },
      { id: "p4_binaan", text: "بِنَآءً", ruleIds: ["p4_usul_ghunnah_binaan"], pairWith: "p4_waanzala" },
      { id: "p4_waanzala", text: "وَأَنزَلَ", ruleIds: ["p4_usul_ghunnah_binaan"], pairWith: "p4_binaan" },
      { text: "مِنَ" },
      { text: "ٱلسَّمَآءِ" },
      { text: "مَآءً" },
      { text: "فَأَخْرَجَ" }
    ],
    [
      { text: "بِهِۦ" },
      { text: "مِنَ" },
      { text: "ٱلثَّمَرَٰتِ" },
      { text: "رِزْقًا" },
      { text: "لَّكُمْ" },
      { text: "ۖ", isStopMark: true },
      { text: "فَلَا" },
      { text: "تَجْعَلُوا۟" },
      { text: "لِلَّهِ" },
      { id: "p4_andadan", text: "أَندَادًا", ruleIds: ["p4_usul_ghunnah_andadan"], pairWith: "p4_waantum" },
      { id: "p4_waantum", text: "وَأَنتُمْ", ruleIds: ["p4_usul_ghunnah_andadan"], pairWith: "p4_andadan" }
    ],
    [
      { text: "تَعْلَمُونَ" },
      { text: "۝٢٢", isAyahEnd: true },
      { text: "وَإِن" },
      { text: "كُنتُمْ" },
      { text: "فِى" },
      { text: "رَيْبٍ" },
      { text: "مِّمَّا" },
      { text: "نَزَّلْنَا" },
      { text: "عَلَىٰ" },
      { text: "عَبْدِنَا" },
      { id: "p4_fatu", text: "فَأْتُوا۟", ruleIds: ["p4_usul_hamz_fatu"] }
    ],
    [
      { text: "بِسُورَةٍ" },
      { text: "مِّن" },
      { text: "مِّثْلِهِۦ" },
      { text: "وَٱدْعُوا۟" },
      { text: "شُهَدَآءَكُم" },
      { text: "مِّن" },
      { text: "دُونِ" },
      { text: "ٱللَّهِ" },
      { text: "إِن" }
    ],
    [
      { text: "كُنتُمْ" },
      { text: "صَـٰدِقِينَ" },
      { text: "۝٢٣", isAyahEnd: true },
      { text: "فَإِن" },
      { text: "لَّمْ" },
      { text: "تَفْعَلُوا۟" },
      { text: "وَلَن" },
      { text: "تَفْعَلُوا۟" },
      { text: "فَٱتَّقُوا۟" },
      { text: "ٱلنَّارَ" }
    ],
    [
      { text: "ٱلَّتِى" },
      { text: "وَقُودُهَا" },
      { text: "ٱلنَّاسُ" },
      { id: "p4_hijarah", text: "وَٱلْحِجَارَةُ", ruleIds: ["p4_usul_imalah_hijarah"] },
      { text: "ۖ", isStopMark: true },
      { text: "أُعِدَّتْ" },
      { id: "p4_kafirin_2", text: "لِلْكَـٰفِرِينَ", ruleIds: ["p4_usul_imalah_kafirin"] },
      { text: "۝٢٤", isAyahEnd: true }
    ]
  ],

  quizQuestions: [
    {
      question: "من يوافق السوسي (بخلف عنه) في الإدغام الكبير في (لَذَهَبَ بِسَمْعِهِمْ)؟",
      options: ["رويس", "ورش", "قالون", "الكسائي"],
      correctIndex: 0,
      explanation: "أدغم السوسي (لَذَهَبَ بِسَمْعِهِمْ) ووافقه فيها رويس بخلف عنه."
    },
    {
      question: "من يميل كلمة (ءَاذَانِهِم) في الآية ١٩؟",
      options: ["الدوري عن الكسائي", "ورش", "حمزة", "أبو جعفر"],
      correctIndex: 0,
      explanation: "أمال الدوري عن الكسائي (ءَاذَانِهِم) ولورش فيها مد البدل."
    },
    {
      question: "من يقرأ (فَأْتُوا۟) بإبدال الهمزة الساكنة ألفًا؟",
      options: ["ورش، السوسي، أبو جعفر", "حمزة وخلف", "عاصم وابن عامر", "ابن كثير ونافع"],
      correctIndex: 0,
      explanation: "يبدل ورش والسوسي وأبو جعفر الهمزة الساكنة في (فَأْتُوا۟) ألفًا: (فَاتُوا۟)."
    }
  ]
};
