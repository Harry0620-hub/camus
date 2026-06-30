// ============================================================
//  加缪宇宙 · 全数据层
//  Albert Camus — L'Univers de Camus
//  数据来源：加缪全息认知报告（思想卷 + 私生活卷）
// ============================================================

// ─── 时间线：人生长卷 ──────────────────────────────
const TIMELINE = [
  { year: 1913, month: 11, day: 7, title: "出生 · 阿尔及尔", place: "蒙多维（Mondovi）", icon: "sun",
    fr: "Je suis né dans la pauvreté, mais avec une sorte de liberté.",
    cn: "我生于贫困，但带着某种自由。",
    detail: "加缪出生于阿尔及利亚蒙多维的一个法裔家庭。父亲吕西安·加缪是酒窖工人，母亲卡特琳·桑代斯是文盲、半失聪的清洁女工。一家住在阿尔及尔贝尔库（Belcourt）贫民区。" },
  { year: 1914, month: 10, day: 11, title: "父亲阵亡 · 马恩河战役", place: "法国", icon: "cross",
    fr: "Mon père n'a presque pas existé pour moi.",
    cn: "父亲对我来说几乎不存在。",
    detail: "父亲吕西安在一战马恩河战役中头部中弹阵亡，年仅29岁。加缪对此唯一的记忆：父亲曾去观看一场公开处决，回家后呕吐不止——这个画面日后成为加缪终生反对死刑的根源。" },
  { year: 1923, month: 0, day: 0, title: "恩师路易·热尔曼", place: "阿尔及尔", icon: "book",
    fr: "Sans vous, sans cette mère qui m'a si bien préparé, sans votre affectueuse main tendue…",
    cn: "没有您，没有那位悉心准备我的母亲，没有您深情伸出的手……",
    detail: "小学老师路易·热尔曼发现了加缪的天赋，说服祖母让他继续学业，并为他申请奖学金。加缪1957年诺贝尔奖致辞中专门致敬恩师。" },
  { year: 1930, month: 0, day: 0, title: "十七岁 · 肺结核", place: "阿尔及尔", icon: "lung",
    fr: "À dix-sept ans, j'ai connu la maladie qui devait me poursuivre toute ma vie.",
    cn: "十七岁，我认识了将终生追随我的疾病。",
    detail: "肺结核的诊断彻底改变了加缪的人生——无法成为教师（体检不合格），被迫中断足球生涯，与死亡开始了终身身体性对话。疾病让他从年少起就直面生命的有限性。" },
  { year: 1934, month: 0, day: 0, title: "第一段婚姻 · 西蒙娜·伊耶", place: "阿尔及尔", icon: "heart",
    fr: "J'ai aimé une femme qui m'a trahi, et je n'ai jamais guéri de cette blessure.",
    cn: "我爱过一个女人，她背叛了我，这伤口从未愈合。",
    detail: "20岁与西蒙娜·伊耶结婚。西蒙娜是药剂师的女儿，对吗啡成瘾，婚后仍有婚外情。加缪发现真相后痛苦至极。婚姻很快破裂。1959年他仍写道：'我爱的第一个人逃离了我，从此我逃离所有人。'" },
  { year: 1937, month: 0, day: 0, title: "《反与正》出版", place: "阿尔及尔", icon: "book",
    fr: "Il n'y a pas de soleil sans ombre, et il faut connaître la nuit.",
    cn: "没有无影的阳光，必须认识黑夜。",
    detail: "加缪的第一部散文集，以阿尔及尔贫民区童年为素材。五篇散文奠定了他终身的主题：贫困、沉默、阳光、死亡、身体。'没有无影的阳光'——这是他全部哲学的起点。" },
  { year: 1938, month: 0, day: 0, title: "加入《阿尔及尔回声报》", place: "阿尔及尔", icon: "pen",
    fr: "Le journalisme est le métier le plus beau du monde quand on le fait honnêtement.",
    cn: "诚实做新闻，是世上最美的职业。",
    detail: "在帕斯卡尔·皮亚推荐下加入《阿尔及尔回声报》，撰写大量调查报道，揭露殖民当局对阿拉伯人的不公正对待。新闻写作贯穿加缪一生。" },
  { year: 1940, month: 12, day: 3, title: "与弗朗辛·福尔结婚", place: "里昂", icon: "ring",
    fr: "Francine, tu es comme ma sœur.",
    cn: "弗朗辛，你像我的妹妹。",
    detail: "与弗朗辛·福尔结婚。弗朗辛是数学教师，温柔安静。加缪对她说'你像我的妹妹'——温情但无法给予爱情。这段婚姻长期蒙上阴影：弗朗辛深陷抑郁，1954年跳楼自杀未遂。" },
  { year: 1942, month: 6, day: 0, title: "《局外人》出版", place: "巴黎（加利马）", icon: "book",
    fr: "Aujourd'hui, maman est morte. Ou peut-être hier, je ne sais pas.",
    cn: "今天，妈妈死了。也许是昨天，我不知道。",
    detail: "《局外人》（L'Étranger）在沦陷时期的巴黎出版。默尔索——那个对一切都说'无所谓'的男人——成为20世纪文学史上最著名的角色之一。开篇第一句成为文学史上最经典的开头之一。" },
  { year: 1942, month: 0, day: 0, title: "《西西弗神话》出版", place: "巴黎", icon: "mountain",
    fr: "Il faut imaginer Sisyphe heureux.",
    cn: "必须想象西西弗是幸福的。",
    detail: "《西西弗神话——论荒诞》（Le Mythe de Sisyphe）出版。'必须想象西西弗是幸福的'——成为加缪最广为人知的句子。荒诞三部曲之二（小说《局外人》+ 哲学散文《西西弗》+ 戏剧《卡利古拉》）至此完成。" },
  { year: 1944, month: 0, day: 0, title: "巴黎解放 · 《战斗报》", place: "巴黎", icon: "flag",
    fr: "La nuit est finie. Le jour va se lever.",
    cn: "夜已终结。日将升起。",
    detail: "加缪主编地下抵抗刊物《战斗报》（Combat），在巴黎解放中扮演重要角色。加缪为报纸撰写社论，成为'抵抗运动的声音'。这段经历让他深刻思考暴力与正义的边界。" },
  { year: 1944, month: 0, day: 0, title: "与玛丽亚·卡萨雷斯相遇", place: "巴黎", icon: "heart",
    fr: "Je n'avais jamais vu un être pareil. Tout y était démesuré.",
    cn: "我从未见过这样的存在。一切都是超乎寻常的。",
    detail: "在巴黎与玛丽亚·卡萨雷斯相遇。16年间865封信。她在加缪面前是唯一可以展示脆弱的人。最后一封信：'周二见，一切又将重新开始'——信到时他已死。" },
  { year: 1947, month: 6, day: 0, title: "《鼠疫》出版", place: "巴黎", icon: "rat",
    fr: "Il n'y a pas de héroïsme dans tout cela. Il y a seulement de la décence.",
    cn: "这里面没有什么英雄主义。只有诚实。",
    detail: "《鼠疫》（La Peste）出版，销量的巨大成功。奥兰鼠疫封城——纳粹占领的寓言。里厄医生说：'这一切里面没有英雄主义，只有诚实。'荒诞第二阶段：从孤独的荒诞走向集体反抗。" },
  { year: 1951, month: 0, day: 0, title: "《反抗者》出版 · 与萨特决裂", place: "巴黎", icon: "fist",
    fr: "Je me révolde, donc nous sommes.",
    cn: "我反抗，故我们在。",
    detail: "《反抗者》（L'Homme révolté）出版，系统批判革命暴力，引发与萨特的公开决裂。萨特指责加缪'变得保守'，加缪回信：'您攻击的是我的著作，但您批评的是我这个人。'这场论战撕裂了法国知识界。" },
  { year: 1954, month: 0, day: 0, title: "弗朗辛自杀未遂", place: "巴黎", icon: "broken",
    fr: "（沉默）",
    cn: "（沉默）",
    detail: "弗朗辛·福尔从巴黎公寓窗户跳楼自杀未遂，身受重伤。加缪深陷愧疚。此事与他长期的外遇、情感缺席直接相关。加缪在笔记中写道：'寂寞如我。'" },
  { year: 1956, month: 0, day: 0, title: "《堕落》出版", place: "巴黎", icon: "fall",
    fr: "Nous sommes tous des juges-pénitents.",
    cn: "我们都是法官忏悔者。",
    detail: "《堕落》（La Chute）出版。克拉芒斯——那个在阿姆斯特丹运河边忏悔的律师——'我们都是法官忏悔者'。这是加缪最阴暗、最自省的作品，许多评论家认为这是他对自己私生活的审判。" },
  { year: 1957, month: 10, day: 17, title: "诺贝尔文学奖", place: "斯德哥尔摩", icon: "medal",
    fr: "Toute l'œuvre de Camus est une réflexion sur la condition humaine.",
    cn: "加缪的全部作品是对人类处境的反思。",
    detail: "44岁获诺贝尔文学奖，史上第二年轻。获奖理由：'他的文学创作以清晰的洞察力和诚恳的热情照亮了人类良知的种种问题。'在斯德哥尔摩，一名阿尔及利亚学生质问他为何不更明确支持独立，加缪回答：'如果我在正义和母亲之间选择，我选择母亲。'" },
  { year: 1960, month: 1, day: 4, title: "车祸去世", place: "维尔布勒万（Villeblevin）", icon: "car",
    fr: "（未完成的《第一人》手稿散落在残骸中）",
    cn: "（144页《第一人》手稿散落在残骸中）",
    detail: "1月4日，乘坐米歇尔·加利马的Facel Vega跑车从南方返回巴黎，在维尔布勒万撞树。加缪当场死亡，年仅46岁。口袋里有一张未使用的火车票——他本可以坐火车。他曾说：'最荒诞的死法就是车祸。'" }
];

// ─── 语录长廊 ──────────────────────────────────────
const QUOTES = [
  { fr: "Au milieu de l'hiver, j'apprenais enfin qu'il y avait en moi un été invaincu.",
    cn: "在隆冬，我终于知道，我身上有一个不可战胜的夏天。",
    src: "L'Été à Alger / 阿尔及尔之夏", year: 1937 },
  { fr: "Il faut imaginer Sisyphe heureux.",
    cn: "必须想象西西弗是幸福的。",
    src: "Le Mythe de Sisyphe / 西西弗神话", year: 1942 },
  { fr: "Aujourd'hui, maman est morte. Ou peut-être hier, je ne sais pas.",
    cn: "今天，妈妈死了。也许是昨天，我不知道。",
    src: "L'Étranger / 局外人", year: 1942 },
  { fr: "Je m'ouvrais à la bienveillante indifférence du monde.",
    cn: "我向世界温柔的冷漠敞开了心扉。",
    src: "L'Étranger / 局外人", year: 1942 },
  { fr: "La liberté n'est rien d'autre que la possibilité d'être.",
    cn: "自由不过是存在的可能性。",
    src: "L'Envers et l'Endroit / 反与正", year: 1937 },
  { fr: "Il n'y a pas de soleil sans ombre, et il faut connaître la nuit.",
    cn: "没有无影的阳光，必须认识黑夜。",
    src: "L'Envers et l'Endroit / 反与正", year: 1937 },
  { fr: "L'absurde naît de cette confrontation entre l'appel humain et le silence déraisonnable du monde.",
    cn: "荒诞诞生于人类的呼唤与世界非理性的沉默之间的对峙。",
    src: "Le Mythe de Sisyphe / 西西弗神话", year: 1942 },
  { fr: "Il n'y a pas de héroïsme dans tout cela. Il y a seulement de la décence.",
    cn: "这里面没有什么英雄主义。只有诚实。",
    src: "La Peste / 鼠疫", year: 1947 },
  { fr: "Je me révolde, donc nous sommes.",
    cn: "我反抗，故我们在。",
    src: "L'Homme révolté / 反抗者", year: 1951 },
  { fr: "Nous sommes tous des juges-pénitents.",
    cn: "我们都是法官忏悔者。",
    src: "La Chute / 堕落", year: 1956 },
  { fr: "Ni victimes ni bourreaux.",
    cn: "既不做受害者，也不做刽子手。",
    src: "Chroniques / 时事评论", year: 1946 },
  { fr: "Un homme qui ne ment pas ne ment ni aux autres ni à lui-même. Et cela fait deux fois plus de travail.",
    cn: "一个不撒谎的人既不对别人撒谎，也不对自己撒谎。这是双倍的工作量。",
    src: "Carnets / 笔记", year: 1948 },
  { fr: "L'art n'est pas à mes yeux une réjouissance solitaire. C'est un moyen d'émouvoir le plus grand nombre d'hommes.",
    cn: "在我眼中，艺术不是一种孤独的愉悦。它是感动尽可能多的人的手段。",
    src: "Nobel Prize Speech / 诺贝尔奖致辞", year: 1957 },
  { fr: "Le bonheur est la moitié de la vérité. Le malheur en est l'autre moitié.",
    cn: "幸福是真理的一半。不幸是另一半。",
    src: "Carnets / 笔记", year: 1942 },
  { fr: "Sans la culture, et la liberté relative qu'elle assure, la société, fût-elle parfaite, n'est qu'une jungle.",
    cn: "没有文化及其所保障的相对自由，即使完美的社会也不过是一片丛林。",
    src: "Discours de Suède / 瑞典演讲", year: 1957 },
  { fr: "Chaque fois qu'un homme est crucifié, un autre Judas se lève.",
    cn: "每当一个人被钉上十字架，就会有一个新的犹大站起。",
    src: "Carnets / 笔记", year: 1951 },
  { fr: "Rien n'est moins sentimental, en vérité, que la beauté de la mer et du ciel.",
    cn: "说真的，大海与天空之美最不多愁善感。",
    src: "Noces à Tipasa / 蒂巴萨的婚礼", year: 1939 },
  { fr: "Le vrai courage, c'est de vivre, non de tuer.",
    cn: "真正的勇气是活着，而非杀戮。",
    src: "Actuelles / 时事", year: 1947 },
  { fr: "L'enfer, c'est de ne plus aimer.",
    cn: "地狱，就是不再爱了。",
    src: "La Peste / 鼠疫", year: 1947 },
  { fr: "Toute ma vie, j'ai été guidé par l'idée qu'il faut dire la vérité.",
    cn: "我一生都被一个信念引导：必须说真话。",
    src: "Carnets / 笔记", year: 1950 },
  { fr: "La grandeur de l'homme est de se savoir misérable.",
    cn: "人的伟大在于知道自己是悲惨的。",
    src: "Pensées divers / 散思", year: 1945 },
  { fr: "À force de lutter, on finit par être du côté de ceux qui luttent.",
    cn: "不断抗争，最终你会站在抗争者的一边。",
    src: "Carnets / 笔记", year: 1946 },
  { fr: "Le monde est beau, et c'est là tout. Je sais que ce n'est pas tout, mais c'est tout de même quelque chose.",
    cn: "世界是美的，这就是一切。我知道这不是一切，但这仍然是某种东西。",
    src: "Noces / 婚礼集", year: 1939 }
];

// ─── 对话加缪 · 关键词回复系统 ────────────────────
const CHAT_RESPONSES = [
  { keywords: ["荒诞", "荒谬", "absurd", "无意义", "无意义"], question: "荒诞",
    fr: "L'absurde n'est ni dans l'homme ni dans le monde, mais dans leur présence simultanée.",
    cn: "荒诞不在人之中，也不在世界之中，而在两者的同时在场。\n\n荒诞诞生于人的呼唤与世界非理性的沉默之间的对峙。人渴望意义，世界不给回应——这个裂缝就是荒诞。\n\n但请注意：荒诞不是绝望。认识到荒诞之后，真正的生命才刚刚开始。西西弗推石上山，他知道石头的无意义，但他依然推——'必须想象西西弗是幸福的。'\n\n荒诞的三重后果：反叛（清醒地活着）、自由（摆脱虚幻的意义）、激情（穷尽当下）。"
  },
  { keywords: ["反抗", "革命", "反叛", "rebellion", "revolt", "revolution"], question: "反抗",
    fr: "Je me révolde, donc nous sommes.",
    cn: "我反抗，故我们在。\n\n反抗不同于怨恨。怨恨是想毁灭，反抗是想建设。\n\n一个人说'不'的时候，同时也在说'是'——对某个价值的'是'。奴隶反抗主人，不是因为他想成为主人，而是因为他认为主人的统治本身就是对人类尊严的否定。反抗者在否定压迫的同时，肯定了人的尊严。\n\n但反抗有底线：当反抗为了'历史目的'而杀戮无辜时，它就背叛了自己。革命一旦变成暴政，就比它推翻的暴政更可怕。苏联的古拉格就是明证。\n\n这就是我和萨特决裂的根本原因。"
  },
  { keywords: ["死亡", "死", "death", " mortality", "终"], question: "死亡",
    fr: "Il n'y a pas d'amour de vivre sans désespoir de vivre.",
    cn: "没有对生活的绝望，就没有对生活的爱。\n\n17岁患肺结核，我与死亡共处了将近30年。疾病教会我的不是恐惧，而是清醒。\n\n死亡不是哲学问题，它是身体经验。当你真正感受到身体可能在某一天停止运转时，哲学就不再是抽象的了。\n\n面对死亡，有三种态度：生理的（惧怕）、哲学的（解释）、荒诞的（接受但不屈服）。我选择第三种——'在隆冬，我终于知道，我身上有一个不可战胜的夏天。'\n\n死亡是荒诞的完成，但不是对荒诞的解决。死亡让生命珍贵，不是因为它取消了生命，而是因为它让每一刻都成为不可替代的。"
  },
  { keywords: ["爱情", "爱", "love", "恋", "女人", "婚姻"], question: "爱情",
    fr: "L'enfer, c'est de ne plus aimer.",
    cn: "地狱，就是不再爱了。\n\n我必须诚实：在爱情上，我是失败的。第一段婚姻，Simone背叛了我，我从未痊愈。第二段婚姻，我对Francine说'你像我的妹妹'——温柔但不公平。\n\nMaria Casarès是我16年的灵魂伴侣，865封信。我在她面前可以展示脆弱，在别人面前我永远坚强。\n\n有人叫我'唐璜'。我不否认。但唐璜不是因为缺少爱情而追逐——他每次都全身心投入。这恰恰是因为他知道每一次都是唯一的、不可重复的。荒诞感让人更加渴望爱情，因为爱情是此刻唯一真实的东西。\n\n但我也因此伤害了很多人。Francine的抑郁症和自杀未遂，是我的罪。《堕落》里的克拉芒斯，就是我对自己的审判。"
  },
  { keywords: ["阿尔及利亚", "algeria", "阿尔及尔", "殖民地", "殖民", "独立"], question: "阿尔及利亚",
    fr: "Si je dois choisir entre la justice et ma mère, je choisis ma mère.",
    cn: "如果必须在正义和母亲之间选择，我选择母亲。\n\n阿尔及利亚是我的皮肤、我的骨骼、我的阳光。我在贝尔库贫民区长大，和阿拉伯孩子一起踢球。大海、沙滩、阳光——这些不是风景，是我的身体的一部分。\n\n阿尔及利亚独立战争让我心碎。我反对殖民压迫，在《阿尔及尔回声报》时就为阿拉伯人发声。但我也反对FLN（民族解放阵线）的恐怖主义——他们绑架和杀害平民。\n\n我提出了'平民停战'方案：双方至少停止杀害平民。但两边都不听。\n\n有人问我为什么不更明确支持独立。在斯德哥尔摩，一个阿尔及利亚学生质问我。我说了那句话——'如果我在正义和母亲之间选择，我选择母亲。'我的母亲还在阿尔及尔，如果FLN赢了，她可能被杀。\n\n这不是政治立场，这是人的立场。"
  },
  { keywords: ["死刑", "处决", "death penalty", "capital punishment", "断头台", "guillotine"], question: "死刑",
    fr: "Sans doute, il faut qu'un coupable soit puni. Mais le condamné à mort n'est plus un être humain.",
    cn: "当然，罪犯应该受到惩罚。但被判处死刑的人就不再是一个人了。\n\n我父亲去看过一次公开处决——回来后呕吐不止，在床上躺着。那是我对他唯一的记忆。这个画面刻在我的身体里。\n\n我在《关于断头台的思考》中写道：死刑不是威慑，而是报复。统计数据显示，废除死刑的国家犯罪率并不更高。\n\n但更根本的理由是：国家以'正义'之名杀人，比凶手更可怕。凶手至少知道自己在杀人。国家把杀人变成了制度——而制度会让人麻木。\n\n法国应该废除死刑。这不是对罪犯的仁慈，是对人的尊严的守护。"
  },
  { keywords: ["萨特", "sartre", "存在主义", "existentialism", "决裂"], question: "萨特与存在主义",
    fr: "Je ne suis pas un philosophe existentialiste. Je ne suis même pas sûr d'être un philosophe.",
    cn: "我不是存在主义哲学家。我甚至不确定自己是不是哲学家。\n\n萨特是真正的哲学家，系统性的哲学家。我不是。我是艺术家和散文家。我用故事和形象思考，不用体系。\n\n我和萨特决裂，表面上是政治分歧——《反抗者》批判革命暴力，萨特认为我在为资产阶级辩护。但深层原因是：萨特信仰历史进步，相信革命暴力有正当性。我不信。\n\n萨特说：'你在为殖民者辩护。'我说：'你在为古拉格辩护。'\n\n我们曾是朋友。他在《苍蝇》首演后写了热情的评论。但在1952年的公开信之后，我们再没说过话。\n\n我不恨他。他是天才。但天才也可以是危险的——当他相信历史在自己一边的时候。"
  },
  { keywords: ["宗教", "上帝", "信仰", "religion", "god", "christian", "基督教", "无神论"], question: "宗教",
    fr: "Je ne crois pas en Dieu. Mais je ne suis pas athée non plus.",
    cn: "我不信上帝。但我也不是无神论者。\n\n准确地说：荒诞不预设上帝不存在。荒诞预设的是：人需要意义，世界不给意义。无论上帝在不在，荒诞都在。\n\n我无法接受基督教的'飞跃'——用信仰跨越荒诞的裂缝。基尔凯郭尔说：'信，因为荒谬。'我说：'不，荒谬就是荒谬。不要用它来证明信仰。'\n\n但我也尊重真正的信徒。帕斯卡尔的赌注我理解，但不接受。因为赌注本身预设了'信'是一种选择——而信不是选择，信是恩赐。我没有得到这个恩赐。\n\n我更接近尼采：上帝死了，但人没有因此变得更小——反而更大了。人必须自己创造价值。不是通过信仰，而是通过反叛和创造。\n\n'在世界的末尾，总有太阳。'"
  },
  { keywords: ["写作", "文学", "风格", "writing", "literature", "style", "创作"], question: "写作",
    fr: "L'art n'est pas à mes yeux une réjouissance solitaire. C'est un moyen d'émouvoir le plus grand nombre d'hommes.",
    cn: "在我眼中，艺术不是一种孤独的愉悦。它是感动尽可能多的人的手段。\n\n我的写作原则：用最简洁的语言说最深刻的东西。我不信任华丽的辞藻。真正的思想不需要装饰——它自己的力量就够了。\n\n《局外人》用短句写成，像海明威。这不是风格选择，这是世界观的体现。默尔索看到的世界就是这样的：没有因果，没有解释，只有事实。\n\n我写了小说、散文、戏剧、新闻。我认为这些形式没有高下之分。新闻可以和小说一样深刻——只要你诚实。\n\n法国古典主义——阳光、节制、清晰——是我的理想。我更喜欢17世纪的拉辛，而不是19世纪的浪漫派。不是因为不喜欢激情，而是因为真正的激情需要节制才能持久。\n\n'阳光中的一切，都在微笑。'"
  },
  { keywords: ["幸福", "快乐", "happy", "happiness", "阳光", "大海", "sun"], question: "幸福",
    fr: "Le bonheur est la moitié de la vérité. Le malheur en est l'autre moitié.",
    cn: "幸福是真理的一半。不幸是另一半。\n\n我被称为'荒诞哲学家'，但很少有人注意到我对幸福的痴迷。在蒂巴萨的废墟中，在阿尔及尔的海滩上，我体验到的是纯粹的、身体的幸福——阳光、海水、皮肤。\n\n幸福和荒诞不矛盾。恰恰相反：正因为生命没有终极意义，每一刻的阳光才有全部的意义。如果生命有意义，阳光不过是为了实现那个意义的工具。正因为没有意义，阳光本身就是意义。\n\n但幸福不是天真。'没有无影的阳光，必须认识黑夜。'真正的幸福是在认识到荒诞之后的幸福——不是无知的快乐，而是清醒的快乐。\n\n'在世界的末尾，总有太阳。'"
  },
  { keywords: ["政治", " communism", "共产主义", "共产党", "马克思主义", "marxism", "左派"], question: "政治",
    fr: "Trop de gens confondent révolution et liberté.",
    cn: "太多人把革命和自由混为一谈。\n\n我曾加入共产党（1935年），因为我认为它能为阿尔及利亚的阿拉伯人争取平等。后来被开除——因为我太独立了。\n\n我不信仰马克思主义的历史唯物主义。我认为历史没有方向——进步不是必然的。苏联证明了一点：革命成功后，自由可能更少，而不是更多。\n\n我的政治立场：工团主义。我相信工会——劳动者自下而上的组织——比任何政党都更接近真正的民主。革命应该从基层开始，不是从顶层命令。\n\n但请不要叫我保守派。反对革命暴力不等于维护现状。我反对一切不公正——无论来自右翼的殖民压迫，还是来自左翼的古拉格。\n\n'既不做受害者，也不做刽子手。'"
  },
  { keywords: ["鼠疫", "瘟疫", "plague", "里厄", "疫情", "传染病"], question: "鼠疫",
    fr: "Il n'y a pas de héroïsme dans tout cela. Il y a seulement de la décence.",
    cn: "这里面没有什么英雄主义。只有诚实。\n\n《鼠疫》写的是奥兰被鼠疫封城的故事，但其实是纳粹占领的寓言。\n\n里厄医生是我的化身。他不是英雄——他只是做自己的工作。面对鼠疫（面对恶），最好的态度不是英雄主义的亢奋，而是诚实地做该做的事。\n\n塔鲁是另一个重要角色。他说：'我一生都在寻找圣人。最终我发现，圣人不一定信上帝——圣人就是尽力不做凶手的人。'每个人内心都有鼠疫杆菌，关键是不让它发作。\n\n2020年新冠疫情期间，《鼠疫》再次畅销。这让我遗憾——人类似乎需要瘟疫才能想起诚实和团结的价值。\n\n'鼠疫杆菌永远不会死。'但它也不能消灭人的尊严。"
  },
  { keywords: ["局外人", "默尔索", "stranger", "meursault", "异乡人"], question: "局外人",
    fr: "Je m'ouvrais à la bienveillante indifférence du monde.",
    cn: "我向世界温柔的冷漠敞开了心扉。\n\n默尔索不是冷漠的人——他只是拒绝说谎。社会要求他在母亲葬礼上哭泣，要求他说'我爱您'——他不哭，不说，因为他不觉得需要表演。\n\n他被判死刑，不是因为杀了人，而是因为'在母亲葬礼上没有哭'。社会不能容忍一个不说谎的人——不是因为他危险，而是因为他让所有人都不舒服。\n\n默尔索最后的觉醒：他接受了世界的冷漠。'我向世界温柔的冷漠敞开了心扉。'这不是绝望——这是自由。当不再需要表演时，人才真正活着。\n\n很多人在默尔索身上看到了自己。你在地铁里、在办公室里、在家庭聚餐里——你有多少次是'在场'但不'参与'的？你有多少次想说'无所谓'但没有说出口？\n\n默尔索说了。"
  },
  { keywords: ["母亲", "妈妈", "mother", "maman", "家庭", "童年"], question: "母亲",
    fr: "Ma mère ne savait pas lire. Elle était presque sourde. Mais elle était la bonté même.",
    cn: "我的母亲不识字。她几乎失聪。但她是善良本身。\n\n我的母亲卡特琳·桑代斯，是清洁女工。丈夫死后，她独自抚养两个孩子。她不识字，几乎听不见，沉默寡言——但她的存在本身就是一种力量。\n\n在《第一个人》中，我写道：'母亲的沉默是一座山。'她不是因为没有话说而沉默，而是因为她知道有些东西不需要语言。\n\n童年的沉默——母亲的沉默、家庭的沉默、贫民区的沉默——直接构成了我'荒诞'概念的身体性根源。荒诞不是从书本里读来的，是从母亲的沉默中感受到的。\n\n当阿尔及利亚独立战争威胁到她的安全时，我说：'如果我在正义和母亲之间选择，我选择母亲。'这不是退缩——这是最基本的人的立场。\n\n'她什么也不说。但她的沉默比所有话语都重。'"
  },
  { keywords: ["幸福", "阳光", "大海", "阿尔及尔", "身体", "感官", "蒂巴萨", "tipasa"], question: "阳光与身体",
    fr: "Le monde est beau, et c'est là tout.",
    cn: "世界是美的，这就是一切。\n\n在蒂巴萨的罗马废墟中，我赤身躺在石头上，阳光打在皮肤上，海风带着盐味——那是绝对的幸福时刻。不需要哲学，不需要解释，只需要身体。\n\n法国哲学传统是理性主义的——笛卡尔、孔多塞。我反对这个传统。我认为身体和感官是一切认识的起点。不是'我思故我在'，而是'我感受故我在'。\n\n地中海给了我另一种哲学传统：太阳、大海、石头——物质性的、感官的、当下的。这与北方的雾、理性、历史进步完全不同。\n\n'阳光中的一切，都在微笑。'这不是文学修辞——这是身体经验。在阿尔及尔的海滩上，阳光打在身上，那一刻就是永恒。\n\n尼采说得对：'我们要热爱命运。'热爱命运不是忍受它，是享受它——用身体。"
  },
  { keywords: ["诺贝尔", "nobel", "奖", "44岁"], question: "诺贝尔奖",
    fr: "Chaque génération, sans doute, se croit vouée à refaire le monde.",
    cn: "每一代人都觉得自己注定要重塑世界。\n\n44岁获得诺贝尔文学奖。太年轻了。我感到不安——好像被命运催促着写'最后一部作品'。\n\n我在致辞中说：'每一代人都觉得自己注定要重塑世界。但我这一代人知道，它不需要重塑世界。它的任务更大：阻止世界解体。'\n\n诺贝尔奖给我带来了名声和金钱，也带来了困扰。在斯德哥尔摩，一个阿尔及利亚学生质问我为什么不支持独立。那是痛苦的对话。\n\n奖金我用来买了房子——在普罗旺斯的卢尔马兰（Lourmarin）。我在那里写作、散步、和邻居聊天。那是最后的平静。\n\n'真理在自由中。谎言在压迫中。'"
  },
  { keywords: ["游戏", "足球", "sport", "football", "运动"], question: "足球",
    fr: "Tout ce que je sais de la morale, c'est au football que je le dois.",
    cn: "我对道德的所有了解，都是足球教给我的。\n\n在贝尔库贫民区的街道上，足球是我最早的老师。守门员的位置教会我：面对射门，你只能靠自己。团队教会我：没有人能独自胜利。\n\n17岁肺结核终结了我的足球生涯。但我始终认为：体育比哲学更接近真实的人类经验。在球场上，没有理论——只有行动、合作、失败、再站起来。\n\n'我对道德的所有了解，都是足球教我的。'这不是玩笑。规则、公平、尊重对手——这些不是抽象原则，是在球场上用身体学会的。\n\n如果哲学家踢过球，世界可能更好。"
  },
  { keywords: ["友谊", "朋友", "friend", "friendship", "皮亚", "pascal pia", "伽利马"], question: "友谊",
    fr: "Ne marchez pas derrière moi, je ne suis pas un guide. Ne marchez pas devant moi, je ne suis pas un chef. Marchez à côté de moi, soyez mon ami.",
    cn: "不要走在我后面，我不是向导。不要走在我前面，我不是领袖。走在我身边，做我的朋友。\n\n帕斯卡尔·皮亚是我的恩人和朋友。他推荐我进新闻界，在沦陷时期和我一起办《战斗报》。他沉默寡言，但绝对可靠——这种人在世界上很少。\n\n米歇尔·加利马是我的出版人和朋友。他也是最后那辆车的主人——他开的车撞了，他也受了重伤。我不知道该恨他还是原谅他。\n\n我和萨特曾是朋友。友谊在政治中死去，这比爱情的死亡更残酷。\n\n真正的友谊不需要频繁的交流。它需要的是：在关键时刻，站在你身边的人。"
  },
  { keywords: ["孤独", "寂寞", "lonely", "solitude", "alone"], question: "孤独",
    fr: "Solitaire comme moi.",
    cn: "寂寞如我。\n\n我在笔记中反复写：'寂寞如我。'\n\n孤独有两种：一种是被迫的、痛苦的；另一种是选择的、自由的。我的孤独是第二种。在人群中，我感到孤独；在独处时，我感到完整。\n\n默尔索在牢房中，是孤独的。但他在孤独中找到了自由——不再需要表演的自由。\n\n我不害怕孤独。我害怕的是在人群中丧失自我。巴黎的文学沙龙让我窒息——每个人都在表演'知识分子'。\n\n在卢尔马兰的小屋里，我独自写作。窗外是普罗旺斯的阳光和橄榄树。这就是我需要的一切。\n\n'在世界的末尾，总有太阳。即使孤独也在微笑。'"
  },
  { keywords: ["西西弗", "sisyphus", "石头", "推石"], question: "西西弗",
    fr: "La lutte elle-même vers les sommets suffit à remplir un cœur d'homme. Il faut imaginer Sisyphe heureux.",
    cn: "向山顶的斗争本身，就足以填满一个人的心。必须想象西西弗是幸福的。\n\n西西弗被诸神惩罚，永远推石上山，石头永远滚下来。这是荒诞的完美隐喻——人的努力没有终极结果。\n\n但关键在最后一句：'必须想象西西弗是幸福的。'为什么幸福？因为他知道。他知道石头会滚下来，但他依然推。知道荒诞但不屈服——这就是幸福。\n\n幸福的不是结果，是过程本身。向山顶行走的每一步，都是对荒诞的回答。不是用语言回答，是用行动回答。\n\n当你做一件没有终极意义的事情——上班、做家务、照顾孩子——你可以选择绝望，也可以选择像西西弗一样。差别不在于事情本身，在于你是否清醒地知道自己在做什么。\n\n'必须想象。'——想象是关键。幸福不是给予的，是创造的。"
  },
  { keywords: ["堕落", "chute", "克拉芒斯", "clamence", "审判"], question: "堕落",
    fr: "Nous sommes tous des juges-pénitents.",
    cn: "我们都是法官忏悔者。\n\n《堕落》是我最阴暗的作品。克拉芒斯——巴黎的精英律师——在阿姆斯特丹的酒吧里向陌生人忏悔。\n\n他曾经是好人——为寡妇辩护、帮助盲人过马路。但有一天夜里，他在塞纳河上听到一个女人落水的呼救声。他没有回头。他没有救她。\n\n从那以后，他崩溃了。他发现：自己的善良是表演，自己的正义是虚荣。'我们都是法官忏悔者'——一边审判别人，一边忏悔自己。\n\n很多人说这是我对自己的审判。也许吧。我知道自己的虚荣——'每一次对虚荣心让步就是背叛。'我知道自己在爱情上的失败——Francine的抑郁症是我的罪。\n\n但克拉芒斯比真实的我更彻底地堕落了。他没有找到救赎。我还在寻找——在阳光中，在创作中。\n\n'地狱，就是不再爱了。'"
  },
  { keywords: ["第一人", "first man", "未完成", "遗作", "自传"], question: "第一人",
    fr: "（手稿残篇）Je cherchais un père, et je n'ai trouvé que des pierres.",
    cn: "（手稿残篇）我寻找一个父亲，但只找到了石头。\n\n《第一人》是我未完成的自传小说。1960年1月4日，车祸时144页手稿散落在残骸中。\n\n我写的是童年的自己——雅克·科尔莫里，在阿尔及利亚寻找父亲的身份。父亲死于一战，儿子一无所知——'我寻找一个父亲，但只找到了石头。'\n\n这部作品如果完成，会是我最重要的作品。它从荒诞和反抗回到了更根本的东西：根源。一个人从哪里来？他如何成为他自己？\n\n我的女儿卡特琳后来整理出版了手稿。她写道：'我出版这部手稿，就像在沙滩上发现了一个贝壳——放在耳边，能听到大海的声音。'\n\n144页。如果那天我坐了火车而不是搭车……但荒诞就是这样——没有如果。"
  },
  { keywords: ["你好", "hello", "hi", "bonjour", "嗨", "你好啊", "你是谁"], question: "问候",
    fr: "Bonjour. Je suis Albert Camus. Né à Mondovi, en Algérie, le 7 novembre 1913. Écrivain, journaliste, et, dit-on, philosophe — bien que je n'aie jamais accepté cette étiquette.",
    cn: "你好。我是阿尔贝·加缪。1913年11月7日出生于阿尔及利亚蒙多维。作家、记者——至于'哲学家'，我从没接受过这个标签。\n\n你可以问我任何问题：荒诞、反抗、爱情、死亡、阿尔及利亚、萨特、足球、阳光……\n\n先说一句：'在隆冬，我终于知道，我身上有一个不可战胜的夏天。'\n\n你想聊什么？"
  },
  { keywords: ["推荐", "读什么", "入门", "建议", "从哪", "怎么读", "推荐书"], question: "阅读建议",
    fr: "Commencez par L'Étranger. C'est le plus court chemin vers moi.",
    cn: "从《局外人》开始。这是通向我最短的路。\n\n阅读顺序建议：\n1. 《局外人》——最短、最直接，感受荒诞的体感\n2. 《西西弗神话》——哲学层面，理解荒诞的论证\n3. 《鼠疫》——从个人走向集体，从荒诞走向反抗\n4. 《反与正》——回到源头，理解我的阿尔及利亚童年\n5. 《反抗者》——最系统、也最有争议\n6. 《堕落》——最阴暗、最自省\n7. 《第一个人》——未完成的自传，回到一切开始的地方\n\n如果你只有时间读一本：读《局外人》。如果你有两个小时：读《西西弗神话》最后一章。\n\n'必须想象西西弗是幸福的。'"
  }
];

// ─── 《局外人》审判 · 剧本杀游戏 ────────────────────
const GAME_SCENES = {
  start: {
    title: "今天，妈妈死了",
    fr: "Aujourd'hui, maman est morte. Ou peut-être hier, je ne sais pas.",
    narration: "你叫默尔索。今天是你的母亲的葬礼。阿尔及尔的养老院发来了电报。阳光很烈。你坐在灵车旁边，咖啡的热气升腾。",
    background: "funeral",
    choices: [
      { text: "喝咖啡，抽烟。不想哭。", next: "vigil", absurdity: 2, hint: "你做了一件'不该'在葬礼做的事——但这只是因为你不表演悲伤。" },
      { text: "拒绝咖啡。努力挤出眼泪。", next: "vigil_fake", absurdity: -1, hint: "你选择了表演。默尔索不会这么做——但你可以。" }
    ]
  },
  vigil: {
    title: "守灵之夜",
    fr: "Les yeux de la vieille femme étaient fermés, son visage ressemblait à une porte close.",
    narration: "养老院的老人们在母亲遗体旁守夜。你抽了烟，喝了咖啡。院长看了你一眼，什么也没说。第二天，葬礼队伍走向墓地。阿尔及尔的太阳像铅一样压在头上。",
    background: "procession",
    choices: [
      { text: "在烈日下行走，不流泪。只想快点结束。", next: "beach_intro", absurdity: 3, hint: "你的身体比你的'感情'更真实——太阳、汗水、口渴。" },
      { text: "强迫自己流泪，让周围人满意。", next: "beach_intro", absurdity: -2, hint: "你选择了表演，但表演很拙劣。" }
    ]
  },
  vigil_fake: {
    title: "守灵之夜",
    fr: "（你试过了，但没有眼泪）",
    narration: "你试图哭泣，但眼泪不来。你感到疲惫和荒唐。老人们看着你，眼神复杂。第二天，葬礼队伍在烈日下走向墓地。",
    background: "procession",
    choices: [
      { text: "继续走向墓地，不再伪装。", next: "beach_intro", absurdity: 2, hint: "伪装让你更疲惫。你放弃了。" },
      { text: "继续伪装，哪怕只有一滴眼泪。", next: "beach_intro", absurdity: -3, hint: "你坚持表演，但你的身体在抗拒。" }
    ]
  },
  beach_intro: {
    title: "海滩·次日",
    fr: "La plage était brûlante. Le soleil semblait posé sur ma tête.",
    narration: "葬礼后的第二天。你和玛丽去了海滩。阳光、海水、皮肤——一切都在。然后你遇到了那个阿拉伯人。他手里有一把刀。阳光反射在刀刃上，像一道光直射你的眼睛。",
    background: "beach",
    choices: [
      { text: "向阿拉伯人走去。阳光太刺眼了。", next: "shooting", absurdity: 5, hint: "你被太阳驱使，不是被仇恨驱使——但结果一样。" },
      { text: "转身离开。回小屋。", next: "no_shooting", absurdity: 1, hint: "你选择了撤退。也许这改变了一切——也许什么也没改变。" }
    ]
  },
  shooting: {
    title: "枪声",
    fr: "J'ai tiré. Sur la vitre du ciel. Et c'est ainsi que tout a recommencé.",
    narration: "你开了第一枪。然后——四枪。你对准那具不再动的身体又开了四枪。为什么？你说不清。也许是太阳，也许是汗水，也许是某种你无法控制的东西。\n\n枪声之后，世界安静了。你站在海滩上，太阳在你头顶，海水在你脚下。你刚刚杀了一个人。",
    background: "gunshot",
    choices: [
      { text: "（你无法选择。事情已经发生了。）", next: "trial_start", absurdity: 5, hint: "荒诞的核心：行动在理解之前。你做了，但你不知道为什么。" }
    ]
  },
  no_shooting: {
    title: "转身离去",
    fr: "（如果你转身了……）",
    narration: "你转身走回小屋。玛丽在等你。你不想回去。但那个阿拉伯人还在那里——他的刀、他的太阳、他的沉默。\n\n也许你可以一直不回去。也许明天，也许后天，太阳会再次把你推向海滩。\n\n但今天，你选择了转身。",
    background: "retreat",
    choices: [
      { text: "回到小屋。和玛丽在一起。假装什么也没发生。", next: "alt_ending_1", absurdity: 2, hint: "你逃避了——但荒诞没有消失，它只是等待。" },
      { text: "告诉玛丽发生了什么。", next: "alt_ending_2", absurdity: 0, hint: "你选择了诚实——即使在平静中。" }
    ]
  },
  trial_start: {
    title: "审判·法庭",
    fr: "On m'accusait non pas d'avoir tué un homme, mais de ne pas avoir pleuré à l'enterrement de ma mère.",
    narration: "法庭上，没有人关心你为什么开枪。他们关心的是：你在母亲葬礼上没有哭。你第二天去看了喜剧电影。你和女人游泳。\n\n检察官说：'这个人在母亲葬礼的第二天就去海滩游泳、看喜剧电影、和女人调情——这样的人，杀了人，你们能相信他悔改吗？'",
    background: "courtroom",
    choices: [
      { text: "沉默。说'是的，夫人'之类的简短回答。", next: "trial_silent", absurdity: 4, hint: "你保持了默尔索式的沉默——但法庭把这读成了冷漠。" },
      { text: "试图解释：不是冷漠，是不想表演。", next: "trial_explain", absurdity: 1, hint: "你试图解释——但语言在法庭上没有用。" },
      { text: "大喊：你们审判的不是杀人案，是我的灵魂！", next: "trial_outburst", absurdity: 6, hint: "你爆发了——荒诞的爆发。但这不会救你。" }
    ]
  },
  trial_silent: {
    title: "审判·沉默",
    fr: "J'ai eu tort de m'en vouloir à mon avocat. Il plaidait avec sincérité.",
    narration: "你的律师为你辩护，但你感到他和你不是同一个人。他说'我'，好像他就是你。但你和他不一样。\n\n法庭的注意力完全不在杀人事件本身——他们在审判你的灵魂。你因为在母亲葬礼上没有哭，被描绘成一个'道德上的怪物'。",
    background: "courtroom",
    choices: [
      { text: "继续沉默。接受一切。", next: "prison", absurdity: 5, hint: "沉默是你的武器，也是你的陷阱。" },
      { text: "终于开口：我没有哭，因为那时不想哭。仅此而已。", next: "trial_truth", absurdity: 3, hint: "你说了真话——但真话在法庭上是最危险的。" }
    ]
  },
  trial_explain: {
    title: "审判·解释",
    fr: "J'ai essayé d'expliquer. Mais les mots étaient inutiles.",
    narration: "你试图解释：你在葬礼上没有哭，不是因为不爱母亲，而是因为你的身体在那一刻不需要眼泪。你想说：你对世界的'冷漠'不是残忍，是诚实。\n\n但法庭不感兴趣。他们要的是故事，不是真相。检察官把你塑造成一个'没有灵魂的怪物'。",
    background: "courtroom",
    choices: [
      { text: "放弃解释。等待判决。", next: "prison", absurdity: 4, hint: "你理解了：语言在权力面前是无力的。" },
      { text: "坚持说完。哪怕没人听。", next: "trial_truth", absurdity: 3, hint: "你知道不会改变什么——但你选择了诚实。" }
    ]
  },
  trial_outburst: {
    title: "审判·爆发",
    fr: "（你站了起来）",
    narration: "你站了起来。整个法庭安静了。你感到一种从未有过的清醒——比海滩上的阳光还要亮。\n\n你说：'你们审判的不是杀人案。你们审判的是我在母亲葬礼上没有哭。你们审判的是我的诚实。你们要我哭，要我表演，要我说谎——然后你们因为这个杀我。'",
    background: "courtroom",
    choices: [
      { text: "（你说完了。坐下。等待。）", next: "prison", absurdity: 7, hint: "荒诞的巅峰：你说出了真相，真相成了你的罪证。" }
    ]
  },
  trial_truth: {
    title: "审判·真话",
    fr: "C'était la vérité, mais la vérité n'a aucune valeur dans un tribunal.",
    narration: "你说了真话。法庭短暂地沉默了——然后检察官站起来：'各位陪审员，你们听到了。这个人承认他不想哭。一个在母亲葬礼上不想哭的人，他的心是什么做的？'\n\n真话成了你的罪证。你意识到：在社会的法庭上，诚实是最严重的罪行。",
    background: "courtroom",
    choices: [
      { text: "（你无话可说了。）", next: "prison", absurdity: 5, hint: "真话无法救你。这是荒诞的核心。" }
    ]
  },
  prison: {
    title: "牢房·等待死亡",
    fr: "J'ai compris que le plus important était de donner au condamné une chance.",
    narration: "你被判处死刑。不是因为你杀了人——而是因为你'在母亲葬礼上没有哭'。判决书写道：'此人的道德感完全缺失。'\n\n在牢房里，你拒绝了神父的来访。你不需要上帝。你需要的只是——接受。接受世界的冷漠，接受死亡的确定，接受一切的无意义。",
    background: "prison",
    choices: [
      { text: "拒绝神父。独自面对。", next: "ending_absurd", absurdity: 6, hint: "你选择了完整的荒诞——没有安慰，没有飞跃。" },
      { text: "接受神父的来访。", next: "ending_faith", absurdity: 0, hint: "你选择了信仰的飞跃——但这是默尔索不会做的。" }
    ]
  },
  ending_absurd: {
    title: "尾声·温柔的冷漠",
    fr: "Je m'ouvrais à la bienveillante indifférence du monde.",
    narration: "神父走了。你独自一人。\n\n夜风从铁窗外吹进来，带着阿尔及尔海盐的味道。你想到了母亲——她在养老院的最后一个黄昏，一定也感受到了这种风。她一定也准备好了一切，把生命交给了虚无。\n\n你向世界温柔的冷漠敞开了心扉。你发现它在和你一样——你曾经是幸福的，你现在仍然是幸福的。\n\n'为了把一切做得完善，为了使我不感到孤独，我还希望处决我的那天，有很多人前来看热闹，他们都向我发出仇恨的喊叫声。'",
    background: "stars",
    isEnding: true,
    endingType: "absurd",
    endingTitle: "荒诞的完成",
    endingDesc: "你走了默尔索的路——从沉默到枪声到审判到死亡。你没有表演，没有说谎，没有飞跃。你接受了世界的冷漠，在冷漠中找到了自由。\n\n这就是加缪说的荒诞：不是绝望，而是清醒。在隆冬，你身上有一个不可战胜的夏天。"
  },
  ending_faith: {
    title: "尾声·信仰的飞跃",
    fr: "（你不该在这里——默尔索不会这么做）",
    narration: "神父来了。他说上帝爱你。你本想拒绝，但疲惫让你软弱。你点了点头。\n\n但这不是默尔索的结局。默尔索会拒绝。默尔索不需要上帝来面对死亡。\n\n你偏离了《局外人》的道路。也许在另一个平行宇宙里，这是另一种诚实——但在加缪的世界里，这是对荒诞的背叛。",
    background: "chapel",
    isEnding: true,
    endingType: "faith",
    endingTitle: "信仰的飞跃",
    endingDesc: "你选择了基尔凯郭尔的道路，而非加缪的道路。信仰的飞跃——用上帝填平荒诞的裂缝。加缪不会同意，但他尊重真正的信徒。\n\n'我不信上帝。但我也不是无神论者。荒诞不预设上帝不在——荒诞预设的是：人需要意义，世界不给意义。'"
  },
  alt_ending_1: {
    title: "尾声·逃避者的海滩",
    fr: "（你转身了——但荒诞还在等）",
    narration: "你回到小屋，和玛丽在一起。那天平安过去了。第二天也是。第三天也是。\n\n但你知道——那个阿拉伯人还在海滩上。太阳还在头顶。荒诞没有因为你转身而消失。它只是等。\n\n也许下周，也许下个月，太阳会再次把你推向海滩。荒诞是一种处境，不是一次事件——你无法逃避它，只能面对它。",
    background: "beach_peace",
    isEnding: true,
    endingType: "escape",
    endingTitle: "逃避者的海滩",
    endingDesc: "你选择了转身。今天你安全了。但加缪会告诉你：荒诞不会因为你转身而消失。它只是等——等你下一次站在阳光下，刀刃的反光再次刺眼。\n\n'必须想象西西弗是幸福的。'——不是因为石头不滚下来，而是因为他知道石头会滚下来，仍然推。"
  },
  alt_ending_2: {
    title: "尾声·诚实者的选择",
    fr: "（你说了——但接下来呢？）",
    narration: "你告诉玛丽：海滩上有一个阿拉伯人，他手里有刀，太阳让我想走过去。玛丽害怕了。\n\n你没有开枪。你没有杀人。但你也没有假装一切正常。你选择了诚实——在暴力发生之前。\n\n也许这就是另一种反抗：在荒诞推动你行动之前，用清醒的意志说'不'。不是懦弱，是清醒。\n\n但你能保持多久？荒诞不会消失。它只是被推迟了。",
    background: "honest",
    isEnding: true,
    endingType: "honest",
    endingTitle: "诚实者的选择",
    endingDesc: "你选择了诚实，也选择了克制。你没有被太阳驱使——你用清醒的意志拦住了荒诞的冲动。\n\n但在加缪的世界里，荒诞无法被永久拦住。它只是被推迟。也许这就是人的尊严：明知荒诞不可消除，仍然选择面对它的方式。\n\n'真正的勇气是活着，而非杀戮。'"
  }
};

// ─── 思想宇宙 · 知识图谱节点 ────────────────────────
const GRAPH_NODES = [
  // 中心
  { id: "camus", label: "加缪\nAlbert Camus", x: 400, y: 300, r: 40, category: "center", color: "#E8A838",
    detail: { fr: "Albert Camus (1913-1960)", cn: "阿尔贝·加缪，法国作家、哲学家、记者。生于阿尔及利亚蒙多维。诺贝尔文学奖得主（1957）。荒诞哲学的创立者。1960年1月4日车祸去世，年仅46岁。" } },

  // 核心概念
  { id: "absurd", label: "荒诞\nL'Absurde", x: 200, y: 150, r: 30, category: "concept", color: "#C75B12",
    detail: { fr: "L'absurde naît de la confrontation entre l'appel humain et le silence déraisonnable du monde.", cn: "荒诞诞生于人的呼唤与世界非理性沉默之间的对峙。不是绝望，而是清醒的起点。荒诞的三重后果：反叛、自由、激情。" } },
  { id: "rebellion", label: "反抗\nRévolte", x: 600, y: 150, r: 30, category: "concept", color: "#C75B12",
    detail: { fr: "Je me révolde, donc nous sommes.", cn: "我反抗，故我们在。反抗不是怨恨——怨恨想毁灭，反抗想建设。说'不'的同时说'是'。底线：不可杀戮无辜。" } },
  { id: "sun", label: "阳光\nLe Soleil", x: 150, y: 450, r: 28, category: "concept", color: "#F4D03F",
    detail: { fr: "Il n'y a pas de soleil sans ombre.", cn: "没有无影的阳光。地中海的太阳是加缪哲学的身体性根源——不是象征，是经验。阳光即幸福，阳光即暴力（《局外人》中的太阳驱使默尔索杀人）。" } },
  { id: "body", label: "身体\nLe Corps", x: 300, y: 500, r: 25, category: "concept", color: "#7D8471",
    detail: { fr: "Le corps ne connaît ni le passé ni l'avenir.", cn: "身体不知过去与未来。加缪反对笛卡尔理性主义——不是'我思故我在'，是'我感受故我在'。肺结核、足球、阳光、海水——身体是一切认识的起点。" } },
  { id: "happiness", label: "幸福\nBonheur", x: 500, y: 480, r: 28, category: "concept", color: "#F4D03F",
    detail: { fr: "Le bonheur est la moitié de la vérité.", cn: "幸福是真理的一半。荒诞不否定幸福——正相反，因为没有终极意义，每一刻的阳光才有全部意义。清醒的快乐，不是无知的快乐。" } },
  { id: "death", label: "死亡\nLa Mort", x: 650, y: 450, r: 25, category: "concept", color: "#5D6D7E",
    detail: { fr: "Il n'y a pas d'amour de vivre sans désespoir de vivre.", cn: "没有对生活的绝望，就没有对生活的爱。17岁肺结核，与死亡共处近30年。死亡是荒诞的完成，但不是对荒诞的解决。" } },
  { id: "justice", label: "正义\nJustice", x: 700, y: 300, r: 25, category: "concept", color: "#2471A3",
    detail: { fr: "Ni victimes ni bourreaux.", cn: "既不做受害者，也不做刽子手。正义不是报复——废除死刑。正义不是革命暴力——反对古拉格。正义是诚实：做该做的事。" } },
  { id: "freedom", label: "自由\nLiberté", x: 100, y: 300, r: 25, category: "concept", color: "#2471A3",
    detail: { fr: "La liberté n'est rien d'autre que la possibilité d'être.", cn: "自由不过是存在的可能性。荒诞带来自由——摆脱虚幻的意义后，人可以创造自己的价值。不是消极自由（不受约束），是积极自由（创造意义）。" } },

  // 主要作品
  { id: "etranger", label: "局外人\nL'Étranger", x: 350, y: 100, r: 22, category: "work", color: "#8E44AD",
    detail: { fr: "Aujourd'hui, maman est morte.", cn: "1942年。荒诞三部曲之一。默尔索——不表演悲伤、不说谎的男人——被社会判处死刑。开篇'今天，妈妈死了'成为文学史最经典的开头之一。" } },
  { id: "sisyphe", label: "西西弗神话\nLe Mythe", x: 250, y: 80, r: 20, category: "work", color: "#8E44AD",
    detail: { fr: "Il faut imaginer Sisyphe heureux.", cn: "1942年。荒诞三部曲之二。哲学散文。'必须想象西西弗是幸福的'——加缪最广为人知的句子。" } },
  { id: "caligula", label: "卡利古拉\nCaligula", x: 450, y: 60, r: 18, category: "work", color: "#8E44AD",
    detail: { fr: "Les hommes meurent et ils ne sont pas heureux.", cn: "1944年。荒诞三部曲之三。罗马暴君卡利古拉意识到荒诞后的疯狂——他试图拥有不可能，最终毁灭。" } },
  { id: "peste", label: "鼠疫\nLa Peste", x: 550, y: 80, r: 22, category: "work", color: "#8E44AD",
    detail: { fr: "Il n'y a pas de héroïsme. Il y a seulement de la décence.", cn: "1947年。反抗三部曲之一。奥兰鼠疫封城——纳粹占领的寓言。里厄医生：'没有英雄主义，只有诚实。'" } },
  { id: "revolte", label: "反抗者\nL'Homme révolté", x: 680, y: 100, r: 22, category: "work", color: "#8E44AD",
    detail: { fr: "Je me révolde, donc nous sommes.", cn: "1951年。系统批判革命暴力，引发与萨特决裂。从形而上学反抗到历史反抗，追踪反抗如何堕落为暴政。" } },
  { id: "chute", label: "堕落\nLa Chute", x: 480, y: 520, r: 20, category: "work", color: "#8E44AD",
    detail: { fr: "Nous sommes tous des juges-pénitents.", cn: "1956年。最阴暗、最自省的作品。克拉芒斯——法官忏悔者——对自身虚荣的审判。" } },
  { id: "premier", label: "第一人\nLe Premier Homme", x: 350, y: 540, r: 18, category: "work", color: "#8E44AD",
    detail: { fr: "（未完成手稿）", cn: "未完成的自传小说。1960年车祸时144页手稿散落在残骸中。寻找父亲身份——'我寻找一个父亲，但只找到了石头。'" } },
  { id: "noces", label: "婚礼集\nNoces", x: 180, y: 380, r: 18, category: "work", color: "#8E44AD",
    detail: { fr: "Le monde est beau, et c'est là tout.", cn: "1939年。阿尔及利亚散文集。蒂巴萨废墟中的身体幸福——'世界是美的，这就是一切。'" } },
  { id: "envers", label: "反与正\nL'Envers et l'Endroit", x: 120, y: 200, r: 18, category: "work", color: "#8E44AD",
    detail: { fr: "Il n'y a pas de soleil sans ombre.", cn: "1937年。第一部散文集。贫民区童年——'没有无影的阳光，必须认识黑夜。'全部哲学的起点。" } },

  // 人物
  { id: "sartre", label: "萨特\nSartre", x: 720, y: 180, r: 20, category: "person", color: "#E74C3C",
    detail: { fr: "La rupture avec Sartre, 1952.", cn: "让-保罗·萨特。曾为好友，1952年因《反抗者》公开决裂。萨特信仰革命暴力，加缪反对。'你在为古拉格辩护。'" } },
  { id: "casares", label: "卡萨雷斯\nCasarès", x: 520, y: 400, r: 18, category: "person", color: "#E74C3C",
    detail: { fr: "Correspondance, 865 lettres.", cn: "玛丽亚·卡萨雷斯。16年情人，865封信。唯一可以展示脆弱的人。最后一封信'周二见'——信到时他已死。" } },
  { id: "francine", label: "弗朗辛\nFrancine", x: 420, y: 430, r: 16, category: "person", color: "#E74C3C",
    detail: { fr: "Francine Faure, épouse.", cn: "弗朗辛·福尔。第二任妻子。数学教师。深陷抑郁，1954年跳楼自杀未遂。加缪说'你像我的妹妹'。" } },
  { id: "pia", label: "皮亚\nPia", x: 580, y: 380, r: 16, category: "person", color: "#E74C3C",
    detail: { fr: "Pascal Pia, ami fidèle.", cn: "帕斯卡尔·皮亚。恩人、战友。推荐加缪进新闻界，一起办《战斗报》。沉默寡言，绝对可靠。" } },
  { id: "germain", label: "热尔曼\nGermain", x: 80, y: 120, r: 16, category: "person", color: "#E74C3C",
    detail: { fr: "Louis Germain, instituteur.", cn: "路易·热尔曼。小学老师。发现加缪天赋，说服祖母让他继续学业。1957年诺贝尔致辞专门致敬。" } },
  { id: "mere", label: "母亲\nCatherine", x: 50, y: 400, r: 18, category: "person", color: "#E74C3C",
    detail: { fr: "Ma mère, silencieuse et bonne.", cn: "卡特琳·桑代斯。文盲、半失聪的清洁女工。沉默是她的语言。'母亲的沉默是一座山。'加缪说'如果我在正义和母亲之间选择，我选择母亲。'" } },

  // 地点
  { id: "alger", label: "阿尔及尔\nAlger", x: 100, y: 500, r: 20, category: "place", color: "#2E86C1",
    detail: { fr: "Alger, ma ville.", cn: "阿尔及尔。加缪的出生地和灵魂故乡。贝尔库贫民区、海滩、阳光——地中海的身体性经验。'阿尔及尔，连同它的海湾，是世界上最美丽的地方。'" } },
  { id: "paris", label: "巴黎\nParis", x: 730, y: 400, r: 18, category: "place", color: "#2E86C1",
    detail: { fr: "Paris, ville d'exil.", cn: "巴黎。1940年代起的主要居所。但加缪始终觉得巴黎是'流放地'——'巴黎不属于我，我属于阿尔及尔。'" } },
  { id: "tipasa", label: "蒂巴萨\nTipasa", x: 60, y: 280, r: 16, category: "place", color: "#2E86C1",
    detail: { fr: "Tipasa, ruines et soleil.", cn: "蒂巴萨。阿尔及利亚海岸的罗马废墟。加缪的精神圣地——'在蒂巴萨，我第一次与太阳和解。'" } },
  { id: "lourmarin", label: "卢尔马兰\nLourmarin", x: 620, y: 500, r: 16, category: "place", color: "#2E86C1",
    detail: { fr: "Lourmarin, dernier refuge.", cn: "卢尔马兰。普罗旺斯小村。诺贝尔奖金买的房子。最后的平静——写作、散步、橄榄树。" } }
];

const GRAPH_EDGES = [
  // 中心 → 核心概念
  { from: "camus", to: "absurd", label: "创立" },
  { from: "camus", to: "rebellion", label: "发展" },
  { from: "camus", to: "sun", label: "痴迷" },
  { from: "camus", to: "body", label: "起点" },
  { from: "camus", to: "happiness", label: "追求" },
  { from: "camus", to: "death", label: "面对" },
  { from: "camus", to: "justice", label: "捍卫" },
  { from: "camus", to: "freedom", label: "发现" },
  // 核心概念之间
  { from: "absurd", to: "rebellion", label: "走向" },
  { from: "absurd", to: "freedom", label: "带来" },
  { from: "absurd", to: "death", label: "完成" },
  { from: "sun", to: "body", label: "触达" },
  { from: "sun", to: "happiness", label: "即" },
  { from: "rebellion", to: "justice", label: "底线" },
  // 中心 → 作品
  { from: "camus", to: "etranger", label: "1942" },
  { from: "camus", to: "sisyphe", label: "1942" },
  { from: "camus", to: "caligula", label: "1944" },
  { from: "camus", to: "peste", label: "1947" },
  { from: "camus", to: "revolte", label: "1951" },
  { from: "camus", to: "chute", label: "1956" },
  { from: "camus", to: "premier", label: "未完成" },
  { from: "camus", to: "noces", label: "1939" },
  { from: "camus", to: "envers", label: "1937" },
  // 作品 → 概念
  { from: "etranger", to: "absurd", label: "荒诞三部曲" },
  { from: "sisyphe", to: "absurd", label: "荒诞三部曲" },
  { from: "caligula", to: "absurd", label: "荒诞三部曲" },
  { from: "peste", to: "rebellion", label: "反抗三部曲" },
  { from: "revolte", to: "rebellion", label: "反抗三部曲" },
  { from: "chute", to: "death", label: "自省" },
  { from: "noces", to: "sun", label: "颂歌" },
  { from: "noces", to: "happiness", label: "幸福论" },
  { from: "envers", to: "absurd", label: "起点" },
  { from: "premier", to: "body", label: "根源" },
  // 人物
  { from: "camus", to: "sartre", label: "决裂" },
  { from: "camus", to: "casares", label: "16年" },
  { from: "camus", to: "francine", label: "婚姻" },
  { from: "camus", to: "pia", label: "战友" },
  { from: "camus", to: "germain", label: "恩师" },
  { from: "camus", to: "mere", label: "母亲" },
  { from: "sartre", to: "revolte", label: "论战" },
  // 地点
  { from: "camus", to: "alger", label: "出生" },
  { from: "camus", to: "paris", label: "流放" },
  { from: "camus", to: "tipasa", label: "圣地" },
  { from: "camus", to: "lourmarin", label: "终老" },
  { from: "alger", to: "sun", label: "赋予" },
  { from: "tipasa", to: "noces", label: "灵感" },
  { from: "mere", to: "alger", label: "生活" }
];

// ─── 私生活速览卡片 ────────────────────────────────
const PRIVATE_CARDS = [
  { title: "文盲母亲", icon: "👩", fr: "Ma mère ne savait pas lire.", cn: "母亲不识字，半失聪。清洁女工。沉默是她唯一的语言。'母亲的沉默是一座山。'" },
  { title: "父亲的呕吐", icon: "💊", fr: "Mon père a vomi en rentrant d'une exécution.", cn: "父亲去观看公开处决后呕吐不止——加缪终生反死刑的根源。父亲不久后阵亡马恩河。" },
  { title: "17岁的肺结核", icon: "🫁", fr: "La maladie m'a appris la mort.", cn: "17岁确诊肺结核，终身未愈。无法当教师，被迫中断足球。与死亡的终身身体性对话。" },
  { title: "第一段婚姻", icon: "💔", fr: "Simone, la trahison.", cn: "20岁与Simone Hié结婚。她吗啡成瘾、婚外情。加缪深受创伤——'我爱的第一个人逃离了我。'" },
  { title: "唐璜的忏悔", icon: "🎭", fr: "Don Juan par nécessité de l'absurde.", cn: "11位已知情人。自认'普希金式唐璜'——'并非缺少爱情而追逐，而是每次全身心投入。'" },
  { title: "弗朗辛的坠落", icon: "🌧️", fr: "Francine, 1954.", cn: "第二任妻子弗朗辛深陷抑郁，1954年跳楼自杀未遂。加缪深陷愧疚——《堕落》是对自己的审判。" },
  { title: "865封信", icon: "✉️", fr: "Correspondance avec Maria Casarès.", cn: "与卡萨雷斯16年，865封信。最后一封'周二见'——信到时他已死。口袋里有未用的火车票。" },
  { title: "最荒诞的死法", icon: "🚗", fr: "La mort la plus absurde.", cn: "1960年1月4日车祸。他曾说'最荒诞的死法就是车祸'。144页《第一人》手稿散落在残骸中。" }
];

// 导出所有数据
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TIMELINE, QUOTES, CHAT_RESPONSES, GAME_SCENES, GRAPH_NODES, GRAPH_EDGES, PRIVATE_CARDS };
}
