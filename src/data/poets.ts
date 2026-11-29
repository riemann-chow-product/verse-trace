import type { Poet } from '../types'

/** 核心诗人。颜色用于地图行迹线与标记，取矿物颜料的低饱和色调。 */
export const poets: Poet[] = [
  {
    id: 'wangbo', name: '王勃', alias: '字子安', dynasty: '唐', birthYear: 650, deathYear: 676,
    homePlaceId: 'longmen', color: '#b56a4a', epithet: '在滕王阁上写尽秋水长天的人',
    bio: '绛州龙门人，隋末大儒王通之孙。六岁能文，十四岁上书右相刘祥道，十六岁科举及第，为当时最年轻的朝廷命官。后因沛王府檄鸡文被逐，漫游蜀中，南下省父，途经洪州作《滕王阁序》，归途渡海溺亡。',
    tags: ['初唐四杰', '滕王阁', '蜀中', '交趾'],
  },
  {
    id: 'libai', name: '李白', alias: '字太白 · 号青莲居士', dynasty: '唐', birthYear: 701, deathYear: 762,
    homePlaceId: 'mianzhou', color: '#c4482f', epithet: '一生漫游的谪仙人',
    bio: '生于蜀中，长于江油。青年出蜀，足迹遍及长江、黄河与边塞。曾供奉翰林，旋即赐金放还；晚年卷入永王幕府，流放途中遇赦。他的行迹本身就是一首长诗。',
    tags: ['漫游', '翰林', '蜀中', '江河'],
  },
  {
    id: 'dufu', name: '杜甫', alias: '字子美 · 号少陵野老', dynasty: '唐', birthYear: 712, deathYear: 770,
    homePlaceId: 'gongxian', color: '#3f6f78', epithet: '把乱世写进诗里的人',
    bio: '河南巩县人。青年漫游吴越齐鲁，中年困守长安，安史乱起后携家流离，经秦州入蜀，晚岁出峡，漂泊湘江舟中。他的路线几乎与盛唐的崩塌完全重合。',
    tags: ['乱世', '漂泊', '草堂', '夔州'],
  },
  {
    id: 'wangwei', name: '王维', alias: '字摩诘 · 号辋川居士', dynasty: '唐', birthYear: 701, deathYear: 761,
    homePlaceId: 'puzhou', color: '#5d7c5c', epithet: '在辋川看见空山的人',
    bio: '蒲州人，少年离乡入长安。中进士后两度出塞，晚年半官半隐于辋川别业。安史乱中被迫任伪职，乱定后获赦。诗中有画，画中有禅。',
    tags: ['山水', '辋川', '边塞', '禅意'],
  },
  {
    id: 'menghaoran', name: '孟浩然', alias: '名浩 · 字浩然', dynasty: '唐', birthYear: 689, deathYear: 740,
    homePlaceId: 'xiangyang', color: '#7d8d5b', epithet: '终身布衣的襄阳隐者',
    bio: '襄阳人，终身布衣。曾应举长安落第，漫游吴越，晚年入张九龄荆州幕。与王维并称"王孟"，其行迹多在山水与田园之间。',
    tags: ['隐逸', '襄阳', '吴越', '山水'],
  },
  {
    id: 'gaoshi', name: '高适', alias: '字达夫 · 一字仲武', dynasty: '唐', birthYear: 704, deathYear: 765,
    homePlaceId: 'suzhou', color: '#a7633c', epithet: '从边塞走出来的诗人',
    bio: '宋州商丘人。早年落拓，曾北游燕赵，后入哥舒翰河西幕府，安史乱中屡立战功，官至节度使。是唐代诗人中仕途最显达者。',
    tags: ['边塞', '河西', '军旅', '燕赵'],
  },
  {
    id: 'cencan', name: '岑参', alias: '荆州江陵人', dynasty: '唐', birthYear: 715, deathYear: 770,
    homePlaceId: 'jiangling', color: '#7a609e', epithet: '两度出塞的冰雪歌手',
    bio: '江陵人。天宝年间两度赴西域，先后入安西、北庭幕府，写下大量边塞诗。后入蜀为嘉州刺史，卒于成都。',
    tags: ['西域', '边塞', '安西', '北庭'],
  },
  {
    id: 'baijuyi', name: '白居易', alias: '字乐天 · 号香山居士', dynasty: '唐', birthYear: 772, deathYear: 846,
    homePlaceId: 'xinzheng', color: '#bd7a38', epithet: '把诗写到市井里的人',
    bio: '新郑人。少年避乱江南，贞元进士。历任翰林学士、江州司马、杭州与苏州刺史，晚年致仕洛阳。主张"文章合为时而著"。',
    tags: ['讽喻', '江州', '杭州', '洛阳'],
  },
  {
    id: 'yuanzhen', name: '元稹', alias: '字微之', dynasty: '唐', birthYear: 779, deathYear: 831,
    homePlaceId: 'luoyang', color: '#b15a7c', epithet: '与白居易唱和一生的人',
    bio: '洛阳人。与白居易同科及第，唱和终生。一生屡遭贬谪，远至江陵、通州，后任越州观察使。以悼亡诗与传奇《莺莺传》著称。',
    tags: ['唱和', '贬谪', '通州', '越州'],
  },
  {
    id: 'liuyuxi', name: '刘禹锡', alias: '字梦得', dynasty: '唐', birthYear: 772, deathYear: 842,
    homePlaceId: 'luoyang', color: '#4b789a', epithet: '二十三年贬谪不折腰',
    bio: '洛阳人。贞元进士，参与永贞革新失败后贬朗州十年，再贬连州、和州。晚年与白居易唱和于洛阳，号"刘白"。',
    tags: ['永贞革新', '朗州', '和州', '达观'],
  },
  {
    id: 'liuzongyuan', name: '柳宗元', alias: '字子厚 · 河东人', dynasty: '唐', birthYear: 773, deathYear: 819,
    homePlaceId: 'changan', color: '#4f8a79', epithet: '永州山水里的孤独者',
    bio: '河东人，生于长安。永贞革新失败后贬永州司马，十年间寄情山水，写下"永州八记"。后任柳州刺史，卒于任所。',
    tags: ['永州八记', '贬谪', '柳州', '山水'],
  },
  {
    id: 'hanyu', name: '韩愈', alias: '字退之 · 郡望昌黎', dynasty: '唐', birthYear: 768, deathYear: 824,
    homePlaceId: 'luoyang', color: '#8b5c3e', epithet: '以文章扛住时代的人',
    bio: '河南河阳人。屡试不第后登第，因论佛骨表被贬潮州。倡导古文运动，被尊为"唐宋八大家"之首。',
    tags: ['古文', '潮州', '谏迎佛骨', '儒家'],
  },
  {
    id: 'lishangyin', name: '李商隐', alias: '字义山 · 号玉溪生', dynasty: '唐', birthYear: 813, deathYear: 858,
    homePlaceId: 'zhengzhou', color: '#9a5c88', epithet: '在晚唐写朦胧的人',
    bio: '郑州荥阳人。受令狐楚赏识，后入王茂元幕并娶其女，卷入牛李党争。一生沉沦幕府，诗风含蓄深婉。',
    tags: ['无题', '党争', '梓州', '幕府'],
  },
  {
    id: 'dumu', name: '杜牧', alias: '字牧之 · 号樊川居士', dynasty: '唐', birthYear: 803, deathYear: 852,
    homePlaceId: 'changan', color: '#b37a3e', epithet: '扬州梦里写史的人',
    bio: '京兆万年人。进士及第后历任淮南幕府、黄州、池州刺史。才气纵横，尤工七绝与咏史。',
    tags: ['咏史', '扬州', '黄州', '七绝'],
  },
  {
    id: 'wangchangling', name: '王昌龄', alias: '字少伯', dynasty: '唐', birthYear: 698, deathYear: 757,
    homePlaceId: 'changan', color: '#5a7a9c', epithet: '七绝圣手与芙蓉楼',
    bio: '京兆长安人。开元进士，曾任江宁丞，后因事贬龙标尉。安史乱中还乡途中被害。边塞诗与送别诗并擅。',
    tags: ['边塞', '江宁', '龙标', '七绝'],
  },
  {
    id: 'zhangjiuling', name: '张九龄', alias: '字子寿 · 号曲江', dynasty: '唐', birthYear: 678, deathYear: 740,
    homePlaceId: 'shaozhou', color: '#6c8a6b', epithet: '岭南走出的贤相',
    bio: '韶州曲江人。开元名相，后为李林甫所排斥，贬荆州长史。以《望月怀远》等诗开盛唐清雅之风。',
    tags: ['开元', '宰相', '韶州', '荆州'],
  },
  {
    id: 'weiyingwu', name: '韦应物', alias: '京兆长安人', dynasty: '唐', birthYear: 737, deathYear: 792,
    homePlaceId: 'changan', color: '#6e8b9a', epithet: '由侠少年变成淡远诗人',
    bio: '长安人。早年任三卫郎，安史乱后折节读书，历任滁州、苏州刺史。诗风恬淡高远，与柳宗元并称"韦柳"。',
    tags: ['滁州', '苏州', '恬淡', '山水'],
  },
  {
    id: 'jiadao', name: '贾岛', alias: '字浪仙 · 号长江', dynasty: '唐', birthYear: 779, deathYear: 843,
    homePlaceId: 'fanyang', color: '#7b7b6a', epithet: '推敲一字的中唐苦吟者',
    bio: '范阳人。早年出家为僧，后还俗应举，屡试不第。曾任长江县主簿。与孟郊并称"郊寒岛瘦"。',
    tags: ['苦吟', '推敲', '长江县', '布衣'],
  },
  {
    id: 'lihe', name: '李贺', alias: '字长吉', dynasty: '唐', birthYear: 790, deathYear: 816,
    homePlaceId: 'yiyang', color: '#8b4a6b', epithet: '二十七岁的鬼才',
    bio: '河南福昌人。唐宗室后裔，因避父讳不得应试。曾任奉礼郎，后入潞州幕。诗风奇崛幽艳，人称"诗鬼"。',
    tags: ['诗鬼', '奇崛', '奉礼郎', '潞州'],
  },
  {
    id: 'sushi', name: '苏轼', alias: '字子瞻 · 号东坡居士', dynasty: '宋', birthYear: 1037, deathYear: 1101,
    homePlaceId: 'meizhou', color: '#c14c30', epithet: '一路被贬，一路成仙',
    bio: '眉州眉山人。进士及第后历仕凤翔、杭州、密州、徐州、湖州。乌台诗案后贬黄州，晚年远谪惠州、儋州。足迹北至密州，南至海南。',
    tags: ['乌台诗案', '黄州', '惠州', '儋州'],
  },
  {
    id: 'xinqiji', name: '辛弃疾', alias: '字幼安 · 号稼轩', dynasty: '宋', birthYear: 1140, deathYear: 1207,
    homePlaceId: 'jinan', color: '#a8462c', epithet: '从沦陷区南来的词人',
    bio: '济南历城人。青年时聚众抗金，南渡后屡遭猜忌，长期闲居上饶带湖、铅山。词风豪放沉郁，志在恢复。',
    tags: ['抗金', '带湖', '京口', '豪放'],
  },
  {
    id: 'luyou', name: '陆游', alias: '字务观 · 号放翁', dynasty: '宋', birthYear: 1125, deathYear: 1210,
    homePlaceId: 'kuaiji', color: '#6b7c4a', epithet: '一生写恢复的越州老人',
    bio: '越州山阴人。青年应举受阻于秦桧，中年入蜀，曾在南郑王炎幕中亲历军旅。晚年退居故乡，临终仍念九州同。',
    tags: ['南郑', '入蜀', '恢复', '沈园'],
  },
  {
    id: 'liqingzhao', name: '李清照', alias: '号易安居士', dynasty: '宋', birthYear: 1084, deathYear: 1155,
    homePlaceId: 'jinan', color: '#b06a8a', epithet: '靖康之后一路南渡',
    bio: '齐州章丘人。嫁赵明诚，共同治金石。靖康之变后南渡，夫妻相聚又死别，晚年流寓临安、金华。词分前后两期，判若两人。',
    tags: ['南渡', '金石', '临安', '婉约'],
  },
  {
    id: 'wanganshi', name: '王安石', alias: '字介甫 · 号半山', dynasty: '宋', birthYear: 1021, deathYear: 1086,
    homePlaceId: 'linchuan', color: '#8a6b3b', epithet: '在汴京推动变法的人',
    bio: '抚州临川人。初仕明州鄞县，后知江宁府。熙宁年间拜相推行新法，退居江宁钟山。诗文俱佳，为唐宋八大家之一。',
    tags: ['变法', '江宁', '鄞县', '半山'],
  },
  {
    id: 'ouyangxiu', name: '欧阳修', alias: '字永叔 · 号醉翁', dynasty: '宋', birthYear: 1007, deathYear: 1072,
    homePlaceId: 'mianzhou', color: '#4f7a69', epithet: '滁州太守与醉翁亭',
    bio: '庐陵人，生于绵州。四岁丧父，家贫力学。因支持范仲淹新政两度贬谪，知滁州时写下《醉翁亭记》。晚年主盟文坛。',
    tags: ['醉翁亭', '古文', '贬谪', '颍州'],
  },
  {
    id: 'liuyong', name: '柳永', alias: '字耆卿 · 号屯田', dynasty: '宋', birthYear: 987, deathYear: 1053,
    homePlaceId: 'wuyi', color: '#8a6a9a', epithet: '把词写进汴京街巷',
    bio: '崇安人。少年离乡，长期流连汴京与江南都市，屡试不第，直至景祐元年方登进士。慢词大家，凡有井水处皆歌柳词。',
    tags: ['慢词', '汴京', '市井', '羁旅'],
  },
  {
    id: 'huangtingjian', name: '黄庭坚', alias: '字鲁直 · 号山谷道人', dynasty: '宋', birthYear: 1045, deathYear: 1105,
    homePlaceId: 'xiushui', color: '#5a6b8a', epithet: '被贬到宜州的江西诗派宗主',
    bio: '洪州分宁人。治平进士，以诗文受苏轼赏识。后因修《神宗实录》被贬黔州、戎州，最终谪居宜州并卒于当地。',
    tags: ['江西诗派', '黔州', '宜州', '贬谪'],
  },

  {
    id: 'yangwanli', name: '杨万里', alias: '字廷秀 · 号诚斋', dynasty: '宋', birthYear: 1127, deathYear: 1206,
    homePlaceId: 'luling', color: '#6b7f5e', epithet: '在小池与荷花里看出新鲜的人',
    bio: '吉州庐陵人。绍兴二十四年进士，历任赣州司户、永州零陵丞、知常州、江东转运副使等职。诗学江西派而后自成「诚斋体」，善以活泼笔法写日常景物，《小池》《晓出净慈寺送林子方》最为传诵。',
    tags: ['庐陵', '诚斋体', '常州', '西湖'],
  },

  {
    id: 'wentianxiang', name: '文天祥', alias: '字宋瑞 · 号文山', dynasty: '宋', birthYear: 1236, deathYear: 1283,
    homePlaceId: 'luling', color: '#9e3f3a', epithet: '把丹心留在汗青上的人',
    bio: '吉州庐陵人。宝祐四年状元，元军南下时起兵勤王，江西兵败后转战岭南，五坡岭被俘，押解大都途中作《过零丁洋》，狱中作《正气歌》，三年后从容就义。',
    tags: ['庐陵', '勤王', '零丁洋', '正气歌'],
  },

  // 明代
  {
    id: 'gaoqi', name: '高启', alias: '字季迪 · 号青丘子', dynasty: '明', birthYear: 1336, deathYear: 1374,
    homePlaceId: 'gusu', color: '#4f6f8f', epithet: '明初诗坛的长江放歌者',
    bio: '苏州吴县人。元末隐居青丘，明初应召入京修《元史》，辞官归里后因文字狱被杀。诗兼采唐宋，长于歌行，《登金陵雨花台望大江》写尽江山形胜。',
    tags: ['吴中', '金陵', '明初', '歌行'],
  },
  {
    id: 'xiejin', name: '解缙', alias: '字大绅 · 号春雨', dynasty: '明', birthYear: 1369, deathYear: 1415,
    homePlaceId: 'jishui', color: '#7d6c9b', epithet: '编《永乐大典》的少年才子',
    bio: '江西吉水人。洪武二十一年进士，少年以才名受朱元璋赏识，后因上书言事被抑。永乐初入直文渊阁，任翰林学士，总纂《永乐大典》。晚年卷入储位之争，贬谪交趾，下狱而死。',
    tags: ['吉水', '永乐大典', '文渊阁', '才子'],
  },
  {
    id: 'yuqian', name: '于谦', alias: '字廷益 · 号肃愍', dynasty: '明', birthYear: 1398, deathYear: 1457,
    homePlaceId: 'linan', color: '#9c6b3f', epithet: '以石灰自喻的守城者',
    bio: '浙江钱塘人。永乐进士，历任御史、河南山西巡抚。土木之变后拥立景帝，组织北京保卫战，后来在夺门之变中遇害。《石灰吟》传诵极广。',
    tags: ['钱塘', '北京保卫战', '石灰吟', '忠烈'],
  },
  {
    id: 'wangyangming', name: '王阳明', alias: '名守仁 · 字伯安', dynasty: '明', birthYear: 1472, deathYear: 1529,
    homePlaceId: 'kuaiji', color: '#5f7a5b', epithet: '在龙场把苦难想成心学的人',
    bio: '浙江余姚人，居于绍兴。因上疏触怒刘瑾，贬贵州龙场驿丞，于困顿中悟出「致良知」之旨。后平定宁王之乱，兼有思想家与行者双重身份。',
    tags: ['龙场', '心学', '致良知', '行者'],
  },
  {
    id: 'tangyin', name: '唐寅', alias: '字伯虎 · 号桃花庵主', dynasty: '明', birthYear: 1470, deathYear: 1524,
    homePlaceId: 'gusu', color: '#8c5a8a', epithet: '桃花坞里卖画换酒的人',
    bio: '苏州吴县人。乡试第一，后因科场案被黜，遂绝意仕途，卖画为生。诗书画三绝，《桃花庵歌》以花与酒写尽狂放与自嘲。',
    tags: ['苏州', '桃花庵', '吴门', '狂放'],
  },
  {
    id: 'yangshen', name: '杨慎', alias: '字用修 · 号升庵', dynasty: '明', birthYear: 1488, deathYear: 1559,
    homePlaceId: 'yizhou', color: '#3f6f78', epithet: '在云南写尽古今笑谈的人',
    bio: '四川新都人，杨廷和之子。正德六年状元，因大礼议廷杖后贬云南永昌卫，谪居三十余年。博学多著，《临江仙》因《三国演义》开篇而家喻户晓。',
    tags: ['新都', '永昌', '大礼议', '临江仙'],
  },
  {
    id: 'xuwei', name: '徐渭', alias: '字文长 · 号青藤道士', dynasty: '明', birthYear: 1521, deathYear: 1593,
    homePlaceId: 'kuaiji', color: '#7a4b4b', epithet: '把明珠闲掷野藤中的人',
    bio: '浙江山阴人。屡试不第，曾入胡宗宪幕府参与抗倭，后因牵连下狱，晚年卖字画为生。大写意画与题画诗俱奇崛，《墨葡萄题诗》最见身世。',
    tags: ['绍兴', '青藤', '题画诗', '狂草'],
  },
  {
    id: 'xiawanchun', name: '夏完淳', alias: '字存古 · 号小隐', dynasty: '明', birthYear: 1631, deathYear: 1647,
    homePlaceId: 'songjiang', color: '#a04a3c', epithet: '十七岁就义的少年诗人',
    bio: '松江华亭人，夏允彝之子。明亡后随父起兵抗清，兵败被执，年仅十七岁。《别云间》一诗写尽少年诀别故乡与山河之痛。',
    tags: ['松江', '明末', '抗清', '少年'],
  },

  // 近现代
  {
    id: 'maozedong', name: '毛泽东', alias: '字润之', dynasty: '现代', birthYear: 1893, deathYear: 1976,
    homePlaceId: 'shaoshan', color: '#b23b2e', epithet: '在行军路上写词的人',
    bio: '湖南湘潭韶山人。青年求学长沙，此后足迹随革命行程延伸至井冈山、瑞金、会昌、娄山关、六盘山、延安，直至北京。诗词多写于行军、会议与重大历史转折之间，从《沁园春·长沙》《清平乐·会昌》到《七律·长征》《沁园春·雪》，是中国古典词体在二十世纪的延续。',
    tags: ['长征', '会昌', '娄山关', '延安', '诗词'],
  },
  {
    id: 'luxun', name: '鲁迅', alias: '原名周树人 · 字豫才', dynasty: '现代', birthYear: 1881, deathYear: 1936,
    homePlaceId: 'kuaiji', color: '#3f4a5a', epithet: '以旧体诗写现代的黑暗',
    bio: '浙江绍兴人。求学南京，留学东京、仙台，弃医从文后在北京、厦门、广州、上海任教与写作。杂文之外亦作旧体诗，诗句常被视为其心境与时代的直接注脚。',
    tags: ['绍兴', '东京', '上海', '旧体诗'],
  },
  {
    id: 'guomoruo', name: '郭沫若', alias: '原名郭开贞 · 号鼎堂', dynasty: '现代', birthYear: 1892, deathYear: 1978,
    homePlaceId: 'jiazhou', color: '#8a5b9a', epithet: '以凤凰涅槃开场的新诗',
    bio: '四川乐山人。留学日本期间创作《女神》，以自由体诗宣告新诗的发生。抗战时期辗转武汉、重庆，此后长期居北京，兼有诗人、学者与活动家多重身份。',
    tags: ['女神', '新诗', '重庆', '乐山'],
  },
  {
    id: 'xuzhim', name: '徐志摩', alias: '原名章垿 · 字槱森', dynasty: '现代', birthYear: 1897, deathYear: 1931,
    homePlaceId: 'haining', color: '#6b8a9a', epithet: '把康桥写成一场告别',
    bio: '浙江海宁硖石人。赴英美游学，剑桥康桥成为其精神原乡。回国后在北京、上海任教，参与新月社。1931年因飞机失事去世。',
    tags: ['康桥', '新月社', '上海', '飞行'],
  },
  {
    id: 'aiqing', name: '艾青', alias: '原名蒋正涵 · 号海澄', dynasty: '现代', birthYear: 1910, deathYear: 1996,
    homePlaceId: 'jinhua', color: '#8a7a4a', epithet: '用土地与太阳写诗的人',
    bio: '浙江金华人。早年学画，赴法国留学。回国后在上海左翼美术活动中被捕，狱中写成《大堰河——我的保姆》。抗战期间辗转武汉、延安，诗风由沉郁转向明亮。',
    tags: ['大堰河', '土地', '延安', '巴黎'],
  },
  {
    id: 'daiwangshu', name: '戴望舒', alias: '原名戴朝安 · 笔名望舒', dynasty: '现代', birthYear: 1905, deathYear: 1950,
    homePlaceId: 'linan', color: '#7a6a8a', epithet: '在雨巷里寻找丁香的人',
    bio: '浙江杭州人。在上海求学并开始写诗，《雨巷》使其得名"雨巷诗人"。后赴法国留学，抗战期间留在上海，作品转向沉痛的现实关怀。',
    tags: ['雨巷', '上海', '巴黎', '现代派'],
  },
]

export const poetById = new Map(poets.map((poet) => [poet.id, poet]))
