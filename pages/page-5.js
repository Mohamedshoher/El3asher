// بيانات الصفحة الخامسة من مصحف القراءات العشر — سورة البقرة (الآيات ٢٥ – ٢٩) بالرسم المصحفي العثماني

window.MUSHAF_PAGES = window.MUSHAF_PAGES || {};
window.MUSHAF_PAGES[5] = {
  meta: {
    surah: "سُورَةُ الْبَقَرَةِ",
    juz: "الْجُزْءُ الْأَوَّلُ",
    pageNumber: "٥",
    pageNumeric: 5,
    hizbMarker: "رُبْعُ الْحِزْبِ (١)",
    ayahRange: "٢٥ – ٢٩"
  },

  // قائمة القراء للتصفية التفاعلية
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

  // القواعد التفصيلية (فرش + أصول) مرتبطة بمعرّفات الكلمات في الأسطر
  rules: {
    // ================== الفرش ==================
    "farsh_18": {
      id: "farsh_18",
      type: "farsh",
      farshNumber: "١٨",
      wordDisplay: "تُرْجَعُونَ",
      ayah: "٢٨",
      categoryLabel: "فرش الحروف",
      title: "تُرْجَعُونَ (فرش ١٨)",
      readingsCount: "فيها قراءتان",
      readings: [
        {
          num: "١",
          text: "تُرْجَعُونَ",
          colorClass: "reading-green",
          readers: "جميع القراء عدا يعقوب",
          qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "khalaf_hamza", "hamza", "kisai", "abu_jafar", "khalaf_10"],
          note: "بضم التاء وفتح الجيم (مبني للمجهول)."
        },
        {
          num: "٢",
          text: "تَرْجِعُونَ",
          colorClass: "reading-blue",
          readers: "يعقوب",
          qariIds: ["yaqub"],
          note: "بفتح التاء وكسر الجيم (مبني للمعلوم)."
        }
      ],
      shawahidIds: ["shahid_1"],
      qariIds: ["yaqub", "qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "khalaf_hamza", "hamza", "kisai", "abu_jafar", "khalaf_10"],
      explanation: "قرأ يعقوب بفتح التاء وكسر الجيم (تَرْجِعُونَ) على البناء للفاعل أي ترجعون إلى الله، وقرأ الباقون بضم التاء وفتح الجيم (تُرْجَعُونَ) على البناء للمفعول."
    },

    "farsh_19": {
      id: "farsh_19",
      type: "farsh",
      farshNumber: "١٩",
      wordDisplay: "وَهُوَ",
      ayah: "٢٩",
      categoryLabel: "فرش الحروف",
      title: "وَهُوَ (فرش ١٩)",
      readingsCount: "فيها قراءتان",
      readings: [
        {
          num: "١",
          text: "وَهُوَ",
          colorClass: "reading-green",
          readers: "ورش ، ابن كثير ، ابن عامر ، عاصم ، حمزة ، يعقوب ، خلف",
          qariIds: ["warsh", "ibn_kathir", "ibn_amir", "asim", "khalaf_hamza", "hamza", "yaqub", "khalaf_10"],
          note: "بفتح الهاء."
        },
        {
          num: "٢",
          text: "وَهُْوَ",
          colorClass: "reading-blue",
          readers: "قالون ، أبو عمرو ، الكسائي ، أبو جعفر",
          qariIds: ["qalun", "abu_amr", "kisai", "abu_jafar"],
          note: "بإسكان الهاء بعد الواو."
        }
      ],
      shawahidIds: ["shahid_2"],
      qariIds: ["qalun", "warsh", "ibn_kathir", "abu_amr", "ibn_amir", "asim", "khalaf_hamza", "hamza", "kisai", "abu_jafar", "yaqub", "khalaf_10"],
      explanation: "إذا سبقت (هُوَ) بواو أو فاء أو لام (ومعها ثمَّ عند أبي جعفر)، أسكن هاءها قالون وأبو عمرو والكسائي وأبو جعفر: (وَهُْوَ)، وفتحها الباقون: (وَهُوَ)."
    },

    // ================== الأصول ==================
    "usul_silah_ilayhi": {
      id: "usul_silah_ilayhi",
      type: "usul",
      usulGroupId: "row_silah",
      wordDisplay: "إِلَيْهِ",
      ayah: "٢٨",
      categoryLabel: "أصول القراءات",
      title: "صلة هاء الكناية (لابن كثير)",
      readerBadge: "ابن كثير",
      qariIds: ["ibn_kathir"],
      ruling: "يصل ابن كثير هاء الكناية بياء مدية وصلاً: (إِلَيْهِۦ تُرْجَعُونَ).",
      explanation: "أصل ابن كثير في هاء الكناية أنه يصلها إذا وقعت بعد حرف ساكن وبعدها متحرك (مخالِفًا لبقية القراء)، وهنا سَبَقَ الهاءَ ياءٌ ساكنةٌ وأتى بعدها التاء المتحركة في (تُرْجَعُونَ)."
    },

    "usul_ra_kathiran": {
      id: "usul_ra_kathiran",
      type: "usul",
      usulGroupId: "row_ra",
      wordDisplay: "كَثِيرًا (معًا)",
      ayah: "٢٦",
      categoryLabel: "أصول القراءات",
      title: "ترقيق الراءات (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "يرقق ورش الراء في الموضعين (كَثِيرًا) وصلاً ووقفًا.",
      explanation: "يرقق ورش الراء المفتوحة أو المضمومة إذا سبقتها ياء ساكنة سكونًا حيًّا أو ميتًا في كلمة واحدة، وهنا سُبقت الراء المفتوحة بياء مدية ساكنة."
    },

    "usul_ra_khasirun": {
      id: "usul_ra_khasirun",
      type: "usul",
      usulGroupId: "row_ra",
      wordDisplay: "ٱلْخَـٰسِرُونَ",
      ayah: "٢٧",
      categoryLabel: "أصول القراءات",
      title: "ترقيق الراءات (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "يرقق ورش الراء المضمومة في (ٱلْخَـٰسِرُونَ).",
      explanation: "يرقق ورش الراء المضمومة هنا لأنها مسبوقة بكسر لازم (السين المكسورة) في نفس الكلمة ولم يأتِ بعدها حرف استعلاء."
    },

    "usul_lam_yusal": {
      id: "usul_lam_yusal",
      type: "usul",
      usulGroupId: "row_lam",
      wordDisplay: "يُوصَلَ",
      ayah: "٢٧",
      categoryLabel: "أصول القراءات",
      title: "تغليظ اللامات (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "يغلّظ ورش اللام وصلاً، وله وقفًا التغليظ والترقيق.",
      explanation: "يغلّظ ورش اللام المفتوحة إذا سبقتها صاد أو طاء أو ظاء مفتوحة أو ساكنة؛ وهنا فُتحت اللام بعد صاد مفتوحة. وعند الوقف على (يُوصَلْ) تسكن اللام، فيجوز لورش فيها التغليظ والترقيق، والمقدّم عند الوقف التغليظ."
    },

    "usul_badal_amanu": {
      id: "usul_badal_amanu",
      type: "usul",
      usulGroupId: "row_badal",
      wordDisplay: "ءَامَنُوا۟ (معًا)",
      ayah: "٢٥ و ٢٦",
      categoryLabel: "أصول القراءات",
      title: "مدّ البدل (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "لورش في مد البدل (ءَامَنُوا۟) في الموضعين ثلاثة أوجه: القصر (حركتان)، والتوسط (٤ حركات)، والإشباع (٦ حركات).",
      explanation: "تقدمت الهمزة على حرف المد (الألف) في (ءَامَنُوا۟)، ويختص ورش بجواز تثليث البدل (٢، ٤، ٦ حركات) بخلاف باقي القراء الذين يقتصرون على القصر."
    },

    "usul_lin_shay": {
      id: "usul_lin_shay",
      type: "usul",
      usulGroupId: "row_lin",
      wordDisplay: "شَىْءٍ",
      ayah: "٢٩",
      categoryLabel: "أصول القراءات",
      title: "مد اللين المهموز (لورش)",
      readerBadge: "ورش",
      qariIds: ["warsh"],
      ruling: "يمد ورش الياء اللينة في (شَىْءٍ) وصلاً ووقفًا أربع حركات (التوسط) أو ست حركات (الإشباع).",
      explanation: "وقعت الهمزة بعد حرف لين (ياء ساكنة مفتوح ما قبلها) في كلمة واحدة، فيمدّه ورش توسطًا (٤) وإشباعًا (٦) وصلاً ووقفًا، والمقدّم التوسط."
    },

    "usul_imalah_mutahharah": {
      id: "usul_imalah_mutahharah",
      type: "usul",
      usulGroupId: "row_imalah",
      wordDisplay: "مُّطَهَّرَةٌ",
      ayah: "٢٥",
      categoryLabel: "أصول القراءات",
      title: "الممال والمقلل — هاء التأنيث (للكسائي)",
      readerBadge: "الكسائي",
      qariIds: ["kisai"],
      ruling: "أمالها الكسائي بخلف عنه (وقفًا).",
      explanation: "يميل الكسائي هاء التأنيث وما قبلها عند الوقف بشروط مخصوصة؛ وهنا سبقت التاء المربوطة براء مفتوحة، فله فيها الإمالة والفتح وقفًا."
    },

    "usul_imalah_faahyakum": {
      id: "usul_imalah_faahyakum",
      type: "usul",
      usulGroupId: "row_imalah",
      wordDisplay: "فَأَحْيَـٰكُمْ",
      ayah: "٢٨",
      categoryLabel: "أصول القراءات",
      title: "الممال والمقلل (للكسائي وورش)",
      readerBadge: "الكسائي • ورش",
      qariIds: ["kisai", "warsh"],
      ruling: "أمالها الكسائي، وقللها ورش (بخلف عنه).",
      explanation: "الألف في (فَأَحْيَـٰكُمْ) منقلبة عن ياء (ذات ياء)، فأمالها الكسائي إمالة كبرى قولا واحدًا (لأنها بعد ياء)، وقللها ورش بين بين بخلف عنه."
    },

    "usul_imalah_istawa_sawwa": {
      id: "usul_imalah_istawa_sawwa",
      type: "usul",
      usulGroupId: "row_imalah",
      wordDisplay: "ٱسْتَوَىٰٓ ، فَسَوَّىٰهُنَّ",
      ayah: "٢٩",
      categoryLabel: "أصول القراءات",
      title: "الممال والمقلل (حمزة والكسائي وخلف وورش)",
      readerBadge: "حمزة • الكسائي • خلف • ورش",
      qariIds: ["hamza", "khalaf_hamza", "kisai", "khalaf_10", "warsh"],
      ruling: "أمالهما حمزة ، الكسائي ، خلف (العاشر) ، وقللهما ورش (بخلف عنه).",
      explanation: "كلا الفعلين (ٱسْتَوَىٰٓ) و(فَسَوَّىٰهُنَّ) من ذوات الياء، فأمالهما إمالة كبرى أصحاب الإمالة (حمزة والكسائي وخلف العاشر)، وقللهما ورش بخلف عنه."
    },

    "usul_ghunnah_mutashabihan": {
      id: "usul_ghunnah_mutashabihan",
      type: "usul",
      usulGroupId: "row_ghunnah",
      wordDisplay: "مُتَشَـٰبِهًا وَلَهُمْ",
      ayah: "٢٥",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الواو إدغامًا كاملاً بغير غنة وصلاً.",
      explanation: "من أصول خلف عن حمزة أنه يدغم النون الساكنة والتنوين في الواو والياء إدغامًا كاملاً بغير غنة (بخلاف خلاد والباقين الذين يثبتون الغنة)."
    },

    "usul_ghunnah_mutahharah": {
      id: "usul_ghunnah_mutahharah",
      type: "usul",
      usulGroupId: "row_ghunnah",
      wordDisplay: "مُّطَهَّرَةٌ وَهُمْ",
      ayah: "٢٥",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الواو بغير غنة وصلاً.",
      explanation: "التقى تنوين الضم في (مُّطَهَّرَةٌ) مع الواو في (وَهُمْ)، فيدغمهما خلف عن حمزة بلا غنة."
    },

    "usul_ghunnah_an_yadrib": {
      id: "usul_ghunnah_an_yadrib",
      type: "usul",
      usulGroupId: "row_ghunnah",
      wordDisplay: "أَن يَضْرِبَ",
      ayah: "٢٦",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة النون الساكنة في الياء بغير غنة وصلاً.",
      explanation: "التقت النون الساكنة في (أَن) مع الياء في (يَضْرِبَ)، فأدغمها خلف عن حمزة إدغامًا خالصًا بلا غنة."
    },

    "usul_ghunnah_mathalan_yudil": {
      id: "usul_ghunnah_mathalan_yudil",
      type: "usul",
      usulGroupId: "row_ghunnah",
      wordDisplay: "مَثَلًا يُضِلُّ",
      ayah: "٢٦",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الياء بغير غنة وصلاً.",
      explanation: "عند وصل (مَثَلًا) بـ (يُضِلُّ)، يلتقي التنوين مع الياء فيدغمه خلف عن حمزة بلا غنة."
    },

    "usul_ghunnah_kathiran_wa": {
      id: "usul_ghunnah_kathiran_wa",
      type: "usul",
      usulGroupId: "row_ghunnah",
      wordDisplay: "كَثِيرًا وَيَهْدِى",
      ayah: "٢٦",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الواو بغير غنة وصلاً.",
      explanation: "التقى التنوين في (كَثِيرًا) مع الواو في (وَيَهْدِى)، فأدغمه خلف عن حمزة إدغامًا كاملاً بغير غنة."
    },

    "usul_ghunnah_kathiran_wama": {
      id: "usul_ghunnah_kathiran_wama",
      type: "usul",
      usulGroupId: "row_ghunnah",
      wordDisplay: "كَثِيرًا وَمَا",
      ayah: "٢٦",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الواو بغير غنة وصلاً.",
      explanation: "عند وصل (كَثِيرًا) بـ (وَمَا)، يلتقي التنوين بالواو فيدغمه خلف عن حمزة بلا غنة."
    },

    "usul_ghunnah_an_yusal": {
      id: "usul_ghunnah_an_yusal",
      type: "usul",
      usulGroupId: "row_ghunnah",
      wordDisplay: "أَن يُوصَلَ",
      ayah: "٢٧",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة النون الساكنة في الياء بغير غنة وصلاً.",
      explanation: "التقت النون الساكنة في (أَن) مع الياء في (يُوصَلَ)، فأدغمها خلف عن حمزة بلا غنة."
    },

    "usul_ghunnah_samawat_wahuwa": {
      id: "usul_ghunnah_samawat_wahuwa",
      type: "usul",
      usulGroupId: "row_ghunnah",
      wordDisplay: "سَمَـٰوَٰتٍ وَهُوَ",
      ayah: "٢٩",
      categoryLabel: "أصول القراءات",
      title: "ترك الغنة (لخلف عن حمزة)",
      readerBadge: "خلف عن حمزة",
      qariIds: ["khalaf_hamza"],
      ruling: "يدغم خلف عن حمزة التنوين في الواو بغير غنة وصلاً.",
      explanation: "عند وصل (سَمَـٰوَٰتٍ) بـ (وَهُوَ)، يلتقي التنوين مع الواو فيدغمه خلف عن حمزة بلا غنة."
    },

    "usul_hamza_al_anhar": {
      id: "usul_hamza_al_anhar",
      type: "usul",
      usulGroupId: "row_hamza_stop",
      wordDisplay: "ٱلْأَنْهَـٰرُ",
      ayah: "٢٥",
      categoryLabel: "أصول القراءات",
      title: "وقف (حمزة)",
      readerBadge: "حمزة",
      qariIds: ["hamza", "khalaf_hamza"],
      ruling: "لحمزة عند الوقف على (ٱلْأَنْهَـٰرُ): السكت (ٱلْـ أَنْهَـٰرُ) أو النقل (ٱلَـنْهَـٰرُ).",
      explanation: "لأن الهمزة مسبوقة بلام التعريف الساكنة، فإذا وقف حمزة على الكلمة جاز له نقل حركة الهمزة إلى اللام الساكنة وحذف الهمزة، أو السكت على اللام ثم تحقيق الهمزة."
    },

    "usul_hamza_al_ard": {
      id: "usul_hamza_al_ard",
      type: "usul",
      usulGroupId: "row_hamza_stop",
      wordDisplay: "ٱلْأَرْضِ",
      ayah: "٢٧ و ٢٩",
      categoryLabel: "أصول القراءات",
      title: "وقف (حمزة)",
      readerBadge: "حمزة",
      qariIds: ["hamza", "khalaf_hamza"],
      ruling: "لحمزة عند الوقف على (ٱلْأَرْضِ): السكت (ٱلْـ أَرْضِ) أو النقل (ٱلَـرْضِ).",
      explanation: "لام التعريف الساكنة وبعدها همزة قطع، فيقف حمزة بالنقل (إلقاء حركة الهمزة على اللام) أو بالسكت على اللام (ويُلاحظ أن حمزة في الوصل أيضًا يسكت على أل التعريف بخلف عن خلاد)."
    },

    "usul_hamza_faahyakum": {
      id: "usul_hamza_faahyakum",
      type: "usul",
      usulGroupId: "row_hamza_stop",
      wordDisplay: "فَأَحْيَـٰكُمْ",
      ayah: "٢٨",
      categoryLabel: "أصول القراءات",
      title: "وقف (حمزة)",
      readerBadge: "حمزة",
      qariIds: ["hamza", "khalaf_hamza"],
      ruling: "لحمزة عند الوقف على (فَأَحْيَـٰكُمْ): تحقيق الهمزة، وتسهيلها بين بين.",
      explanation: "الهمزة هنا متوسطة بزائد (فاء العطف دخلت على أَحْيَـٰكُمْ)، ولحمزة في الهمز المتوسط بزائد وجهان عند الوقف: التحقيق والتسهيل (مع إمالة الألف)."
    }
  },

  // فرش الحروف في الصفحة
  farshItems: [
    {
      ruleId: "farsh_18",
      number: "١٨",
      word: "تُرْجَعُونَ",
      shahidRef: "١",
      targetTokenId: "w_turjaun"
    },
    {
      ruleId: "farsh_19",
      word: "وَهُوَ",
      number: "١٩",
      shahidRef: "٢",
      targetTokenId: "w_wahuwa_end"
    }
  ],

  // جدول الأصول في أسفل الصفحة (مطابق لجدول المصحف)
  usulTable: [
    {
      id: "row_silah",
      category: "صلة هاء الكناية (لابن كثير)",
      entries: [
        { label: "إِلَيْهِ", ruleId: "usul_silah_ilayhi", targetTokenId: "w_ilayhi", suffix: "." }
      ]
    },
    {
      id: "row_ra",
      category: "ترقيق الراءات (لورش)",
      entries: [
        { label: "كَثِيرًا", ruleId: "usul_ra_kathiran", targetTokenId: "w_kathiran_1", suffix: " (معًا) ، " },
        { label: "ٱلْخَـٰسِرُونَ", ruleId: "usul_ra_khasirun", targetTokenId: "w_khasirun", suffix: "." }
      ]
    },
    {
      id: "row_lam",
      category: "تغليظ اللامات (لورش)",
      entries: [
        { label: "يُوصَلَ", ruleId: "usul_lam_yusal", targetTokenId: "w_yusal", suffix: " (وصلاً ، وله <strong>وقفًا</strong> <span class='red-note'>التغليظ والترقيق</span>)." }
      ]
    },
    {
      id: "row_badal",
      category: "مدّ البدل (لورش)",
      entries: [
        { label: "ءَامَنُوا۟", ruleId: "usul_badal_amanu", targetTokenId: "w_amanu_1", suffix: " (معًا)." }
      ]
    },
    {
      id: "row_lin",
      category: "مد اللين المهموز (لورش)",
      entries: [
        { label: "شَىْءٍ", ruleId: "usul_lin_shay", targetTokenId: "w_shay", suffix: "." }
      ]
    },
    {
      id: "row_imalah",
      category: "الممال والمقلل",
      entries: [
        { label: "مُّطَهَّرَةٌ", ruleId: "usul_imalah_mutahharah", targetTokenId: "w_mutahharah", suffix: " : أمالها الكسائي بخلف عنه (وقفًا) / " },
        { label: "فَأَحْيَـٰكُمْ", ruleId: "usul_imalah_faahyakum", targetTokenId: "w_faahyakum", suffix: " : أمالها الكسائي ، <span class='red-note'>وقللها</span> ورش (بخلف عنه) .<br>" },
        { label: "ٱسْتَوَىٰٓ", ruleId: "usul_imalah_istawa_sawwa", targetTokenId: "w_istawa", suffix: " ، " },
        { label: "فَسَوَّىٰهُنَّ", ruleId: "usul_imalah_istawa_sawwa", targetTokenId: "w_fasawwahunna", suffix: " : أمالهما حمزة ، الكسائي ، خلف ، <span class='red-note'>وقللهما</span> ورش (بخلف عنه)." }
      ]
    },
    {
      id: "row_ghunnah",
      category: "ترك الغنة (لخلف)",
      entries: [
        { label: "مُتَشَـٰبِهًا وَلَهُمْ", ruleId: "usul_ghunnah_mutashabihan", targetTokenId: "w_mutashabihan", suffix: " ، " },
        { label: "مُّطَهَّرَةٌ وَهُمْ", ruleId: "usul_ghunnah_mutahharah", targetTokenId: "w_mutahharah", suffix: " ، " },
        { label: "أَن يَضْرِبَ", ruleId: "usul_ghunnah_an_yadrib", targetTokenId: "w_an_1", suffix: " ، " },
        { label: "مَثَلًا يُضِلُّ", ruleId: "usul_ghunnah_mathalan_yudil", targetTokenId: "w_mathalan_2", suffix: " ، " },
        { label: "كَثِيرًا وَيَهْدِى", ruleId: "usul_ghunnah_kathiran_wa", targetTokenId: "w_kathiran_1", suffix: " ، " },
        { label: "كَثِيرًا وَمَا", ruleId: "usul_ghunnah_kathiran_wama", targetTokenId: "w_kathiran_2", suffix: " ، " },
        { label: "أَن يُوصَلَ", ruleId: "usul_ghunnah_an_yusal", targetTokenId: "w_an_2", suffix: " ، " },
        { label: "سَمَـٰوَٰتٍ وَهُوَ", ruleId: "usul_ghunnah_samawat_wahuwa", targetTokenId: "w_samawat", suffix: "." }
      ]
    },
    {
      id: "row_hamza_stop",
      category: "وقف (حمزة)",
      entries: [
        { label: "ٱلْأَنْهَـٰرُ", ruleId: "usul_hamza_al_anhar", targetTokenId: "w_alanhar", suffix: " ، " },
        { label: "ٱلْأَرْضِ", ruleId: "usul_hamza_al_ard", targetTokenId: "w_alard_1", suffix: " : السكت ، النقل / " },
        { label: "فَأَحْيَـٰكُمْ", ruleId: "usul_hamza_faahyakum", targetTokenId: "w_faahyakum", suffix: " : تحقيق الهمزة ، وتسهيلها." }
      ]
    }
  ],

  // الشواهد الشعرية في أسفل الصفحة
  shawahid: [
    {
      id: "shahid_1",
      num: "(١)",
      relatedRuleId: "farsh_18",
      lines: [
        {
          source: "د:",
          sourceName: "الدرة المضية",
          parts: [
            { text: "وَيُرْجَعُ كَيْفَ جَا" },
            { text: "   " },
            { text: "إِذَا كَانَ لِلْأُخْرَىٰ فَسَمِّ " },
            { text: "حُ", ramz: "حُ = يعقوب" },
            { text: "لًى حَلَا" }
          ]
        }
      ]
    },
    {
      id: "shahid_2",
      num: "(٢)",
      relatedRuleId: "farsh_19",
      lines: [
        {
          source: "ش:",
          sourceName: "الشاطبية",
          parts: [
            { text: "وَهَا هُوَ بَعْدَ الْوَاوِ وَالْفَا وَلَامِهَا" },
            { text: "   " },
            { text: "وَهَا هِيَ أَسْكِنْ " },
            { text: "رَ", ramz: "رَ = الكسائي" },
            { text: "اضِيًا " },
            { text: "بَ", ramz: "بَ = قالون" },
            { text: "ارِدًا " },
            { text: "حَ", ramz: "حَ = أبو عمرو" },
            { text: "لَا" }
          ]
        },
        {
          source: "د:",
          sourceName: "الدرة المضية",
          parts: [
            { text: "هُوَ وَهْيَ يُسَلْ هُوَ ثُمَّ هُوَ اسْكِنَا " },
            { text: "أُ", ramz: "أُ = أبو جعفر" },
            { text: "ذْ وَ" },
            { text: "حُ", ramz: "حُ = يعقوب (فتحًا / تحريكًا)" },
            { text: "مِّلَا فَحُرِّكْ" }
          ]
        }
      ]
    }
  ],

  // أسطر المصحف الـ ١٥ بالرسم العثماني (مطابق لمصحف المدينة والصورة)
  lines: [
    [
      { text: "وَبَشِّرِ" },
      { text: "ٱلَّذِينَ" },
      { id: "w_amanu_1", text: "ءَامَنُوا۟", ruleIds: ["usul_badal_amanu"] },
      { text: "وَعَمِلُوا۟" },
      { text: "ٱلصَّـٰلِحَـٰتِ" },
      { text: "أَنَّ" },
      { text: "لَهُمْ" },
      { text: "جَنَّـٰتٍ" }
    ],
    [
      { text: "تَجْرِى" },
      { text: "مِن" },
      { text: "تَحْتِهَا" },
      { id: "w_alanhar", text: "ٱلْأَنْهَـٰرُ", ruleIds: ["usul_hamza_al_anhar"] },
      { text: "ۖ", isStopMark: true },
      { text: "كُلَّمَا" },
      { text: "رُزِقُوا۟" },
      { text: "مِنْهَا" },
      { text: "مِن" },
      { text: "ثَمَرَةٍ" }
    ],
    [
      { text: "رِّزْقًا" },
      { text: "ۙ", isStopMark: true },
      { text: "قَالُوا۟" },
      { text: "هَـٰذَا" },
      { text: "ٱلَّذِى" },
      { text: "رُزِقْنَا" },
      { text: "مِن" },
      { text: "قَبْلُ" },
      { text: "ۖ", isStopMark: true },
      { text: "وَأُتُوا۟" },
      { text: "بِهِۦ" },
      { id: "w_mutashabihan", text: "مُتَشَـٰبِهًا", ruleIds: ["usul_ghunnah_mutashabihan"], pairWith: "w_walahum" },
      { text: "ۖ", isStopMark: true }
    ],
    [
      { id: "w_walahum", text: "وَلَهُمْ", ruleIds: ["usul_ghunnah_mutashabihan"], pairWith: "w_mutashabihan" },
      { text: "فِيهَآ" },
      { text: "أَزْوَٰجٌ" },
      { id: "w_mutahharah", text: "مُّطَهَّرَةٌ", ruleIds: ["usul_imalah_mutahharah", "usul_ghunnah_mutahharah"], pairWith: "w_wahum" },
      { text: "ۖ", isStopMark: true },
      { id: "w_wahum", text: "وَهُمْ", ruleIds: ["usul_ghunnah_mutahharah"], pairWith: "w_mutahharah" },
      { text: "فِيهَا" },
      { text: "خَـٰلِدُونَ" },
      { text: "۝٢٥", isAyahEnd: true },
      { text: "۞", isHizbMark: true },
      { text: "إِنَّ" }
    ],
    [
      { text: "ٱللَّهَ" },
      { text: "لَا" },
      { text: "يَسْتَحْىِۦٓ" },
      { id: "w_an_1", text: "أَن", ruleIds: ["usul_ghunnah_an_yadrib"], pairWith: "w_yadrib" },
      { id: "w_yadrib", text: "يَضْرِبَ", ruleIds: ["usul_ghunnah_an_yadrib"], pairWith: "w_an_1" },
      { text: "مَثَلًا" },
      { text: "مَّا" },
      { text: "بَعُوضَةً" },
      { text: "فَمَا" },
      { text: "فَوْقَهَا" },
      { text: "ۚ", isStopMark: true },
      { text: "فَأَمَّا" }
    ],
    [
      { text: "ٱلَّذِينَ" },
      { id: "w_amanu_2", text: "ءَامَنُوا۟", ruleIds: ["usul_badal_amanu"] },
      { text: "فَيَعْلَمُونَ" },
      { text: "أَنَّهُ" },
      { text: "ٱلْحَقُّ" },
      { text: "مِن" },
      { text: "رَّبِّهِمْ" },
      { text: "ۖ", isStopMark: true },
      { text: "وَأَمَّا" }
    ],
    [
      { text: "ٱلَّذِينَ" },
      { text: "كَفَرُوا۟" },
      { text: "فَيَقُولُونَ" },
      { text: "مَاذَآ" },
      { text: "أَرَادَ" },
      { text: "ٱللَّهُ" },
      { text: "بِهَـٰذَا" },
      { id: "w_mathalan_2", text: "مَثَلًا", ruleIds: ["usul_ghunnah_mathalan_yudil"], pairWith: "w_yudil_1" },
      { text: "ۘ", isStopMark: true }
    ],
    [
      { id: "w_yudil_1", text: "يُضِلُّ", ruleIds: ["usul_ghunnah_mathalan_yudil"], pairWith: "w_mathalan_2" },
      { text: "بِهِۦ" },
      { id: "w_kathiran_1", text: "كَثِيرًا", ruleIds: ["usul_ra_kathiran", "usul_ghunnah_kathiran_wa"], pairWith: "w_wayahdi" },
      { id: "w_wayahdi", text: "وَيَهْدِى", ruleIds: ["usul_ghunnah_kathiran_wa"], pairWith: "w_kathiran_1" },
      { text: "بِهِۦ" },
      { id: "w_kathiran_2", text: "كَثِيرًا", ruleIds: ["usul_ra_kathiran", "usul_ghunnah_kathiran_wama"], pairWith: "w_wama" },
      { text: "ۚ", isStopMark: true },
      { id: "w_wama", text: "وَمَا", ruleIds: ["usul_ghunnah_kathiran_wama"], pairWith: "w_kathiran_2" },
      { text: "يُضِلُّ" },
      { text: "بِهِۦٓ" }
    ],
    [
      { text: "إِلَّا" },
      { text: "ٱلْفَـٰسِقِينَ" },
      { text: "۝٢٦", isAyahEnd: true },
      { text: "ٱلَّذِينَ" },
      { text: "يَنقُضُونَ" },
      { text: "عَهْدَ" },
      { text: "ٱللَّهِ" },
      { text: "مِن" },
      { text: "بَعْدِ" }
    ],
    [
      { text: "مِيثَـٰقِهِۦ" },
      { text: "وَيَقْطَعُونَ" },
      { text: "مَآ" },
      { text: "أَمَرَ" },
      { text: "ٱللَّهُ" },
      { text: "بِهِۦٓ" },
      { id: "w_an_2", text: "أَن", ruleIds: ["usul_ghunnah_an_yusal"], pairWith: "w_yusal" },
      { id: "w_yusal", text: "يُوصَلَ", ruleIds: ["usul_lam_yusal", "usul_ghunnah_an_yusal"], pairWith: "w_an_2" },
      { text: "وَيُفْسِدُونَ" }
    ],
    [
      { text: "فِى" },
      { id: "w_alard_1", text: "ٱلْأَرْضِ", ruleIds: ["usul_hamza_al_ard"] },
      { text: "ۚ", isStopMark: true },
      { text: "أُو۟لَـٰٓئِكَ" },
      { text: "هُمُ" },
      { id: "w_khasirun", text: "ٱلْخَـٰسِرُونَ", ruleIds: ["usul_ra_khasirun"] },
      { text: "۝٢٧", isAyahEnd: true },
      { text: "كَيْفَ" }
    ],
    [
      { text: "تَكْفُرُونَ" },
      { text: "بِٱللَّهِ" },
      { text: "وَكُنتُمْ" },
      { text: "أَمْوَٰتًا" },
      { id: "w_faahyakum", text: "فَأَحْيَـٰكُمْ", ruleIds: ["usul_imalah_faahyakum", "usul_hamza_faahyakum"] },
      { text: "ۖ", isStopMark: true },
      { text: "ثُمَّ" },
      { text: "يُمِيتُكُمْ" }
    ],
    [
      { text: "ثُمَّ" },
      { text: "يُحْىِيكُمْ" },
      { text: "ثُمَّ" },
      { id: "w_ilayhi", text: "إِلَيْهِ", ruleIds: ["usul_silah_ilayhi"] },
      { id: "w_turjaun", text: "تُرْجَعُونَ", ruleIds: ["farsh_18"], farshBadge: "١٨" },
      { text: "۝٢٨", isAyahEnd: true },
      { text: "هُوَ" },
      { text: "ٱلَّذِى" },
      { text: "خَلَقَ" }
    ],
    [
      { text: "لَكُم" },
      { text: "مَّا" },
      { text: "فِى" },
      { id: "w_alard_2", text: "ٱلْأَرْضِ", ruleIds: ["usul_hamza_al_ard"] },
      { text: "جَمِيعًا" },
      { text: "ثُمَّ" },
      { id: "w_istawa", text: "ٱسْتَوَىٰٓ", ruleIds: ["usul_imalah_istawa_sawwa"] },
      { text: "إِلَى" },
      { text: "ٱلسَّمَآءِ" }
    ],
    [
      { id: "w_fasawwahunna", text: "فَسَوَّىٰهُنَّ", ruleIds: ["usul_imalah_istawa_sawwa"] },
      { text: "سَبْعَ" },
      { id: "w_samawat", text: "سَمَـٰوَٰتٍ", ruleIds: ["usul_ghunnah_samawat_wahuwa"], pairWith: "w_wahuwa_end" },
      { text: "ۚ", isStopMark: true },
      { id: "w_wahuwa_end", text: "وَهُوَ", ruleIds: ["farsh_19", "usul_ghunnah_samawat_wahuwa"], farshBadge: "١٩", pairWith: "w_samawat" },
      { text: "بِكُلِّ" },
      { id: "w_shay", text: "شَىْءٍ", ruleIds: ["usul_lin_shay"] },
      { text: "عَلِيمٌ" },
      { text: "۝٢٩", isAyahEnd: true }
    ]
  ],

  // أسئلة الاختبار التفاعلي السريع
  quizQuestions: [
    {
      question: "من الذي انفرد بقراءة (تَرْجِعُونَ) بفتح التاء وكسر الجيم في الآية ٢٨؟",
      options: ["يعقوب", "أبو جعفر", "خلف العاشر", "الكسائي"],
      correctIndex: 0,
      explanation: "قرأ يعقوب وحده (تَرْجِعُونَ) بفتح التاء وكسر الجيم، ودليله من الدرة: (وَيُرْجَعُ كَيْفَ جَا إِذَا كَانَ لِلْأُخْرَىٰ فَسَمِّ حُلًى حَلَا)."
    },
    {
      question: "أيّ القراء يقرؤون (وَهُْوَ) بإسكان الهاء في الآية ٢٩؟",
      options: [
        "قالون، أبو عمرو، الكسائي، أبو جعفر",
        "ورش، ابن كثير، عاصم، حمزة",
        "ابن عامر، يعقوب، خلف، ورش",
        "جميع القراء العشرة"
      ],
      correctIndex: 0,
      explanation: "قالون وأبو عمرو والكسائي وأبو جعفر يسكنون هاء (هو) بعد الواو والفاء واللام (وزاد أبو جعفر بعد ثُمَّ)."
    },
    {
      question: "ما حكم ورش في كلمة (يُوصَلَ) وصلاً ووقفًا؟",
      options: [
        "التغليظ وصلاً، وله وقفًا التغليظ والترقيق",
        "الترقيق وصلاً ووقفًا",
        "التغليظ وقفًا فقط",
        "الإمالة الكبرى"
      ],
      correctIndex: 0,
      explanation: "يغلّظ ورش اللام المفتوحة بعد الصاد المفتوحة وصلاً، وعند الوقف يجوز له التغليظ والترقيق."
    },
    {
      question: "بمَ يختص ابن كثير في كلمة (إِلَيْهِ) في الآية ٢٨؟",
      options: [
        "صلة هاء الكناية بياء مدية وصلاً",
        "سكت على اللام",
        "قصر البدل",
        "إمالة الياء"
      ],
      correctIndex: 0,
      explanation: "يصل ابن كثير هاء الكناية الواقعة بعد ساكن وقبل متحرك فيقول: (إِلَيْهِۦ تُرْجَعُونَ)."
    },
    {
      question: "من القارئ الذي يدغم النون الساكنة والتنوين في الواو والياء بغير غنة في مواضع مثل (أَن يَضْرِبَ) و(مُتَشَـٰبِهًا وَلَهُمْ)؟",
      options: ["خلف عن حمزة", "ورش", "أبو عمرو", "قالون"],
      correctIndex: 0,
      explanation: "من أشهر أصول خلف عن حمزة ترك الغنة في الإدغام عند الواو والياء."
    },
    {
      question: "ما الأوجه الجائزة لحمزة عند الوقف على (ٱلْأَنْهَـٰرُ) و(ٱلْأَرْضِ)؟",
      options: [
        "السكت والنقل",
        "التغليظ والترقيق",
        "الإمالة والتقليل",
        "صلة هاء الكناية"
      ],
      correctIndex: 0,
      explanation: "في الهمز بعد لام التعريف الساكنة يقف حمزة بالنقل أو السكت."
    }
  ]
};
