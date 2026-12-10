/* Everything you may want to edit lives in this file. */

/* Long-form. Each episode: [YouTube ID, English title, Thai title, episode].
   Leave the English title as "" when there is none. The first episode opens first. */
const SHOWS = [
  {
    name: "เวรชันสูตร",
    note: {
      en: "True-crime podcast by Tang Makkaporn. Full post-production.",
      th: "พอดแคสต์เล่าคดีของตังค์ มรรคพร ดูแล Post-production ทั้งหมด"
    },
    eps: [
      ["fOAWvQrh4_c", "Where the Dead Sink", "คดีสยองอิหร่าน บ่อน้ำผีสิงหรือแท้จริงคือคน", "Ep.385"],
      ["hrSUf3dZ-ns", "Unlucky Man Case", "คดีชายอับโชค ใครอยู่ข้างกายตายทุกคน", "Ep.377"],
      ["SkXJD914GGQ", "Khairlanji Night Case", "คืนบาปไคร์ลันจี สิ้นชีวีเพราะต่างวรรณะ", "Ep.374"],
      ["3heweb-790c", "Mama’s Boy Case", "คดีแม่สามีมหาภัยดับชีวิตลูกสะใภ้เส้นรักอำมหิต", "Ep.371"],
      ["57HE3KZi_tg", "Korea Bloody Bath", "คดีโหดอ่างมรณะคร่า 2 ศพ", "Ep.366"],
      ["qVqK0wpJbTo", "Park Myung Sik Case", "คดีดังเกาหลีเหนือ ตามล่า ตามหา ใครกันนะควักเครื่องใน", "Ep.361"],
      ["CPioMfN39KY", "Carbon Monoxide", "ควันพลางความตายแม่ลูกในบ้าน 80 ล้าน", "Ep.357"],
      ["q4Hj-m-lkNE", "Rooftop Autopsy", "คดีดาดฟ้าชั้น 15 นักศึกษาแพทย์สั่งตาย", "Ep.355"],
      ["51TLIKe6WO0", "Justice Delayed Case", "ฮีโร่หรือปีศาจคร่าเด็ดขาดเหยื่อ 14 รายที่ชานซี", "Ep.353"]
    ]
  },
  {
    name: "All Elite Players",
    note: {
      en: "Sports stories. Solo edit of six episodes: pacing, audio mixing and archive footage.",
      th: "เรื่องเล่ากีฬา ตัดต่อ 6 Ep. ด้วยตัวเอง"
    },
    eps: [
      ["kkQE0v6aJ6Q", "Rosie Ruiz", "มหากาพย์กลโกงโลกมาราธอน", "เรื่องโหดโหมดกีฬา Ep.4"],
      ["kEerHKcgsSA", "Kim Duk Koo", "นักชกดุดัน สู้สุดฝันในไฟต์มรณะ", "เรื่องโหดโหมดกีฬา Ep.3"],
      ["_9eYqPJLkuE", "Sohn Kee-chung", "นักวิ่งมาราธอนล่าฝันสู่วันเสรี", "เรื่องโหดโหมดกีฬา Ep.2"],
      ["pSPmHg1Gm0U", "Robert Rozier Case", "นักอเมริกันฟุตบอลคลั่ง คร่าเดือด ลัทธิเถื่อนสุดโต่ง", "เรื่องโหดโหมดกีฬา Ep.1"],
      ["TshpXJUI9kQ", "World Cup 2002", "ปีแห่งปาฏิหาริย์ และเรื่องอื้อฉาว", "Rematch Rerun Ep.2"],
      ["DMObp4TJqEM", "World Cup 1930", "ฟุตบอลโลกครั้งแรก โหด ดิบ เถื่อน", "Rematch Rerun Ep.1"]
    ]
  },
  {
    name: "Doctor AE Story",
    note: {
      en: "Interview series on men’s and women’s sexual health.",
      th: "รายการสัมภาษณ์เรื่องสุขภาพทางเพศ"
    },
    eps: [
      ["-YFduTtDkEs", "", "3 อยาก 3 แบบ 3 เสร็จ ความมหัศจรรย์ของผู้หญิง", "Doctor AE Story EP.14"],
      ["5_mlf_ApBm8", "", "เครื่องปั๊มน้องชาย ใช้แล้วใหญ่?", "SEXLAB EP.65"],
      ["B5q1OzX-AkY", "", "Cock Ring ใช้ทางการแพทย์อย่างไรบ้าง?", "Doctor AE Story EP.13"],
      ["MkEqA3D_IxQ", "", "ฮอร์โมนเล่นกล้ามใช้อย่างไร? ปลอดภัยที่สุด", "SEXLAB EP.61"],
      ["Y11WIbKyA84", "", "วัยรุ่นนกเขาไม่ขัน สาเหตุและการแก้ไข", "SEXLAB EP.63"],
      ["dWv4Ri0UuFY", "", "สอดใส่ไม่ได้ รักษาได้", "SEXLAB EP.59"],
      ["wth1k2sixOA", "", "PT-141 เปปไทด์กระตุ้นอารมณ์ทางเพศ มาแทนยาไวอากร้าได้จริงหรือ?", "Doctor AE Story EP.12"]
    ]
  },
  {
    name: "KenBKK",
    note: {
      en: "Produced and edited for KenBKK.",
      th: "ผลิตและตัดต่อให้ KenBKK"
    },
    eps: [["ZTe6jtuklrc", "", "ปะทะสุนัข K9!", "กองกำกับการสุนัขตำรวจ"]]
  }
];

/* Short-form wall: [TikTok ID, cover number in assets/clips, views shown on the cover].
   Sorted by views: the first 8 make the collage, the rest fill the film reels. If you change the views, also change the total in index.html.
   A clip with "" for its cover shows a paper card until you add one. */
const WALL = {
  handle: "dr.tangmakkaporn",
  clips: [
    ["7700575341726698758", 29, "19.1M"],
    ["7701331953600974081", 28, "3.6M"],
    ["7627447506791648533", 20, "3.4M"],
    ["7657494653368847636", 12, "2.7M"],
    ["7632306366027189524", 19, "1.4M"],
    ["7645251547630275860", 16, "980.8K"],
    ["7702079825539828993", 27, "968.4K"],
    ["7646035426914127124", 15, "877.1K"],
    ["7686467703921528084", 4, "692.4K"],
    ["7637464277456293140", 18, "661.6K"],
    ["7703871974539267334", 26, "472.7K"],
    ["7644888145435184405", 17, "435.3K"],
    ["7677551995527384340", 8, "407.1K"],
    ["7716423794184785158", 22, "310.4K"],
    ["7691627558957337857", 2, "233.9K"],
    ["7683886247278054677", 6, "205.1K"],
    ["7704646318643350785", 25, "192.4K"],
    ["7709136707974614278", 23, "133.6K"],
    ["7690423952040070420", 1, "122.1K"],
    ["7665690111236918549", 11, "114.9K"],
    ["7666434888714980628", 10, "98.2K"],
    ["7646751986368449812", 14, "83.1K"],
    ["7685608198224497940", 5, "78.5K"],
    ["7686832016075263252", 3, "72.4K"],
    ["7669761128196574484", 9, "40.1K"],
    ["7656763289715690772", 13, "36.3K"],
    ["7680911218801986836", 7, "31.7K"],
    ["7707634007722298630", 24, "23.7K"],
    ["7716881253609245958", 21, "17.9K"]
  ]
};

/* Stamp sheets: [TikTok ID, cover file in assets/clips, views]. Views under 10K are kept here but not shown. */
const SETS = [
  { handle: "ken_bkk", name: "KenBKK", clips: [
    ["7554669271868083457", "ken23", "1.9M"],
    ["7641089199830994177", "ken1", "311.8K"],
    ["7588107224199826708", "ken13", "298.6K"],
    ["7636317336747756817", "ken2", "294.2K"],
    ["7613350494286662929", "ken7", "272.3K"],
    ["7572864017446866177", "ken16", "250.1K"],
    ["7556210534585011457", "ken21", "245.8K"],
    ["7542131162941099280", "ken25", "243.9K"],
    ["7633789019461078289", "ken4", "193.5K"],
    ["7634813945706024209", "ken3", "171.5K"],
    ["7579256593808706817", "ken15", "156.2K"],
    ["7566219911664536833", "ken18", "110.6K"],
    ["7580380733458468097", "ken14", "75.8K"],
    ["7566620930718305553", "ken17", "72.9K"],
    ["7596185130557902096", "ken11", "28.9K"],
    ["7554752301148392721", "ken22", "22.7K"],
    ["7620397062370102544", "ken6", "6241"],
    ["7604815922750098705", "ken9", "5202"],
    ["7543550771430804737", "ken24", "4801"],
    ["7600714277066001680", "ken10", "4428"],
    ["7591815586208910612", "ken12", "4313"],
    ["7563271572769737985", "ken20", "3592"],
    ["7621141533995060497", "ken5", "2754"],
    ["7605547352300031249", "ken8", "2444"],
    ["7565528348810562817", "ken19", "2308"]
  ] },
  { handle: "bas_bkk", name: "Bas BKK", clips: [
    ["7621104126935485697", "bas7", "770.2K"],
    ["7618506639489944848", "bas5", "660.6K"],
    ["7621508203326590224", "bas8", "560K"],
    ["7619973885777251601", "bas6", "364.2K"],
    ["7619609330727341329", "bas12", "321.4K"],
    ["7616657147400686865", "bas3", "262.8K"],
    ["7618185451853204753", "bas4", "190.6K"],
    ["7615575731883560208", "bas2", "80.5K"],
    ["7623331145916124417", "bas11", "52.3K"],
    ["7607860471609167105", "bas1", "12.5K"],
    ["7621856198739938576", "bas9", "3067"],
    ["7621892373940817169", "bas10", "3006"]
  ] }
];

/* All visible text. Keys match data-t in index.html; keep both languages in step. */
const TEXT = {
  en: {
    skip: "Skip to the work", menu: "Menu", nav_about: "About", nav_contact: "Contact",
    lead: "Video editor. I cut long-form YouTube stories and short-form TikTok clips, with a focus on story, rhythm and visual detail.",
    cta_wide: "Watch long-form work", cta_tall: "Watch short-form work",
    portrait: "Chanoknan in a graduation gown, holding a giant handmade sunflower",
    long_p: "23 YouTube episodes across true crime, sport and medicine, from case research and archive footage to the final audio mix.",
    shows_label: "Shows", play: "Play", watch_yt: "Watch on YouTube",
    stat: "views across all 66 clips on TikTok",
    cover_views: "19.1M views", nav_behind: "Behind the cut",
    more_wall: "View all {n} clips", more_set: "View all {n} clips", less: "Show fewer",
    bts_h: "Behind the cut", bts_p: "What the timeline looks like before you press play.",
    bts1_t: "Bride for Blood", bts1_b: "A 43-minute true-crime episode, with footage, graphics and text layered over the main cut.",
    bts1_alt: "Premiere Pro timeline of a 43-minute episode, with clips stacked across six video tracks",
    bts2_t: "Vertical short", bts2_b: "Main shots, inserts and a change of music for each part of the clip.",
    bts2_alt: "CapCut timeline of a vertical clip, with layered video and music tracks",
    zoom: "Enlarge", zoom_label: "Enlarged image",
    camera_alt: "Chanoknan in a graduation gown, holding a pink camera up to her eye", garden_alt: "Chanoknan crouching on a lawn",
    open_h: "Open to", open_v: "Freelance and full-time",
    short_p: "Vertical clips cut to hook in the first few seconds, for Dr. Tang Makkaporn on TikTok.",
    set_n: "{n} clips on TikTok", clip: "Clip {n} of {t}", views: "{v} views", open_clip: "Play clip",
    player_label: "Clip player", prev: "Previous", next: "Next", close: "Close", watch_tt: "Watch on TikTok",
    about_h: "About",
    about_p: "Video editor and multimedia producer with hands-on experience in long-form YouTube editing, true-crime and podcast storytelling, and short-form TikTok content. I handle post-production on my own, from case research and archive footage to audio mixing.",
    exp_h: "Experience", edu_h: "Education",
    job1_t: "Video Editor, Tang Makkaporn", job1_d: "April 2026 to present",
    job1_b1: "Full post-production for a YouTube true-crime podcast.",
    job1_b2: "Solo editing for 6 episodes of All Elite Players: pacing, audio mixing and archive footage.",
    job1_b3: "Short-form TikTok edits with hooks in the first few seconds. The most-watched clip has 19.1M views.",
    job2_t: "Content Creator, TSL Asia Seri Media & KenBKK", job2_d: "August 2025 to April 2026",
    job2_b1: "Produced and edited content for YouTube, TikTok, Facebook and Instagram.",
    job2_b2: "Directed projects end to end: client liaison, shoot scheduling and post-production briefs.",
    edu1_t: "Bachelor of Information and Communication Technology", edu1_co: "Silpakorn University, GPA 3.39", edu1_b: "Thesis: short film director.",
    edu2_t: "Communication Art", edu2_co: "Satri Rachinuthit School, GPA 3.51",
    svc_h: "What I can edit for you",
    svc1: "Long-form video", svc1_d: "Careful pacing and archive footage.",
    svc2: "Short-form content", svc2_d: "Strong visual hooks.",
    svc3: "Social media video", svc3_d: "Content for YouTube, TikTok, Facebook and Instagram.",
    str_h: "How I work",
    s1: "Solo post-production: research, editing and final cut.", s2: "Long-form storytelling with careful pacing and archive footage.",
    s4: "Client work from brief to delivery, including shoot scheduling.",
    tools_h: "Tools", lang_h: "Languages", lang_v: "Thai (native), English (working proficiency)",
    contact_h: "Let’s talk", contact_p: "Tell me about your video and your goals.",
    email_h: "Email", copy_email: "Copy email address", phone_h: "Phone", avail_h: "Full-time start", avail_v: "30 days’ notice",
    copied: "Copied {v}", copy_fail: "Couldn’t copy. Select and copy it by hand: {v}",
    footer: "© 2026 Chanoknan Sirikupt. All rights reserved.", back_top: "Back to top"
  },
  th: {
    skip: "ข้ามไปที่ผลงาน", menu: "เมนู", nav_about: "เกี่ยวกับฉัน", nav_contact: "ติดต่อ",
    lead: "Video editor ตัดต่อทั้งวิดีโอยาวบน YouTube และคลิปสั้นบน TikTok โดยให้ความสำคัญกับเรื่องราว จังหวะ และรายละเอียดของภาพ",
    cta_wide: "ดูงาน Long-form", cta_tall: "ดูงาน Short-form",
    portrait: "ชนกนันท์ในชุดครุย ถือดอกทานตะวันประดิษฐ์ขนาดยักษ์",
    long_p: "23 ตอนบน YouTube ทั้งคดีอาชญากรรม กีฬา และการแพทย์ ดูแลตั้งแต่ค้นคว้าข้อมูล หาฟุตเทจอ้างอิง ไปจนถึงมิกซ์เสียง",
    shows_label: "รายการ", play: "เล่น", watch_yt: "ดูบน YouTube",
    stat: "ยอดวิวรวมทั้ง 66 คลิปบน TikTok",
    cover_views: "19.1M วิว", nav_behind: "เบื้องหลัง",
    more_wall: "ดูทั้งหมด {n} คลิป", more_set: "ดูทั้งหมด {n} คลิป", less: "ย่อกลับ",
    bts_h: "เบื้องหลังงานตัด", bts_p: "หน้าตาของ Timeline ก่อนจะมาเป็นวิดีโอที่คุณได้ดู",
    bts1_t: "Bride for Blood คดีโหดจีน เรือนหอรอคร่า วิวาห์สังหาร", bts1_b: "รายการเล่าคดีความยาว 43 นาที ซ้อนฟุตเทจ กราฟิก และตัวหนังสือบนเส้นเรื่องหลัก",
    bts1_alt: "Timeline ใน Premiere Pro ของตอนยาว 43 นาที วางคลิปซ้อนกัน 6 แทร็ก",
    bts2_t: "คลิปแนวตั้ง", bts2_b: "วางช็อตหลัก ภาพแทรก และเปลี่ยนเพลงตามแต่ละช่วงของคลิป",
    bts2_alt: "Timeline ใน CapCut ของคลิปแนวตั้ง มีแทร็กวิดีโอและเพลงหลายชั้น",
    zoom: "ขยายภาพ", zoom_label: "ภาพขยาย",
    camera_alt: "ชนกนันท์ในชุดครุย ยกกล้องสีชมพูขึ้นถ่าย", garden_alt: "ชนกนันท์นั่งบนสนามหญ้า",
    open_h: "รับงาน", open_v: "ฟรีแลนซ์และงานประจำ",
    short_p: "คลิปแนวตั้งที่มีฮุกตั้งแต่ไม่กี่วินาทีแรก ตัดต่อให้ช่อง TikTok ของ ตังค์ มรรคพร",
    set_n: "{n} คลิปบน TikTok", clip: "คลิปที่ {n} จาก {t}", views: "{v} วิว", open_clip: "เล่นคลิป",
    player_label: "เครื่องเล่นคลิป", prev: "ก่อนหน้า", next: "ถัดไป", close: "ปิด", watch_tt: "ดูบน TikTok",
    about_h: "เกี่ยวกับฉัน",
    about_p: "ตัดต่อวิดีโอ มีประสบการณ์ตัดต่อ Long-form video บน YouTube เล่าเรื่องแนวอาชญากรรมและพอดแคสต์ และตัดต่อ Short-form video บน TikTok ฉันดูแล Post-production ตั้งแต่ค้นคว้าข้อมูลและหาฟุตเทจอ้างอิงเพิ่มเติม ไปจนถึงการตัดต่อ",
    exp_h: "ประสบการณ์ทำงาน", edu_h: "การศึกษา",
    job1_t: "Video Editor, ตังค์ มรรคพร", job1_d: "เม.ย. 2569 – ปัจจุบัน",
    job1_b1: "ตัดต่อ YouTube พอดแคสต์เล่าคดี รายการ เวรชันสูตร",
    job1_b2: "ตัดต่อ 6 Ep. ของ All Elite Players ด้วยตัวเอง",
    job1_b3: "ตัดคลิปสั้นบน TikTok ที่มีฮุกในไม่กี่วินาทีแรก คลิปที่คนดูมากที่สุด 19.1 ล้านวิว",
    job2_t: "ครีเอเตอร์คอนเทนต์, TSL Asia Seri Media & KenBKK", job2_d: "ส.ค. 2568 – เม.ย. 2569",
    job2_b1: "ผลิตและตัดต่อคอนเทนต์สำหรับ YouTube, TikTok, Facebook และ Instagram",
    job2_b2: "กำกับโปรเจกต์ตั้งแต่ต้นจนจบ ประสานงานกับลูกค้า วางตารางถ่ายทำ และสรุปงานหลังการผลิต",
    edu1_t: "ปริญญาตรี เทคโนโลยีสารสนเทศและการสื่อสาร", edu1_co: "มหาวิทยาลัยศิลปากร เกรดเฉลี่ย 3.39", edu1_b: "วิทยานิพนธ์: ผู้กำกับภาพยนตร์สั้น",
    edu2_t: "ศิลป์ภาษา", edu2_co: "Satri Rachinuthit School เกรดเฉลี่ย 3.51",
    svc_h: "บริการ",
    svc1: "Long-form video", svc1_d: "ตัดต่อวิดีโอยาวบน YouTube และใช้ฟุตเทจอ้างอิง",
    svc2: "Short-form video", svc2_d: "คลิปสั้นบน TikTok พร้อมฮุกที่ดึงดูดคนดู",
    svc3: "Social media video", svc3_d: "คอนเทนต์สำหรับ YouTube, TikTok, Facebook และ Instagram",
    str_h: "จุดแข็ง",
    s1: "ทำงาน Post-production ด้วยตัวเอง ตั้งแต่ค้นคว้าข้อมูล ตัดต่อ ไปจนถึงมิกซ์เสียง",
    s2: "เล่าเรื่องแบบ Long-form ใช้ฟุตเทจอ้างอิงให้เข้ากับเนื้อหา",
    s4: "ทำงานร่วมกับลูกค้า ตั้งแต่รับโจทย์ วางแผนถ่ายทำ จนถึงงานหลังการผลิต",
    tools_h: "โปรแกรมที่ใช้", lang_h: "ภาษา", lang_v: "ไทย (เจ้าของภาษา), อังกฤษ (พื้นฐาน)",
    contact_h: "มาคุยกัน", contact_p: "เล่าเรื่องวิดีโอและเป้าหมายของคุณให้ฟังได้เลย",
    email_h: "อีเมล", copy_email: "คัดลอกอีเมล", phone_h: "โทรศัพท์", avail_h: "เริ่มงานประจำ", avail_v: "แจ้งล่วงหน้า 30 วัน",
    copied: "คัดลอก {v} แล้ว", copy_fail: "คัดลอกไม่สำเร็จ กรุณาคัดลอกเอง: {v}",
    footer: "© 2026 Chanoknan Sirikupt สงวนลิขสิทธิ์", back_top: "กลับขึ้นบน"
  }
};
