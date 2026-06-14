import type { InterruptionEvent } from '@/types'

export const SCHOLAR_CRITICISM: InterruptionEvent[] = [
  {
    id: 'scholar-critic-1',
    customerType: '书生',
    content: '一书生冷笑一声，折扇轻合：「哼，这折扇本是才子佳人之物，用来讲江湖打打杀杀，未免驴唇不对马嘴！」',
    options: [
      {
        text: '拱手赔笑：「相公教训得是，小的一时疏忽，下次定当留意」',
        satisfactionEffect: -5,
        reputationEffect: -1,
        goldEffect: 0,
      },
      {
        text: '正色道：「相公有所不知，江湖侠士也有儒雅风流之人」',
        satisfactionEffect: -15,
        reputationEffect: -3,
        goldEffect: 0,
      },
      {
        text: '连忙收起道具：「相公说得对，这就撤下」',
        satisfactionEffect: 5,
        reputationEffect: 0,
        goldEffect: 0,
      },
    ],
  },
  {
    id: 'scholar-critic-2',
    customerType: '书生',
    content: '那书生皱眉道：「惊堂木乃是官府升堂之用，放在这风月故事里，岂不是焚琴煮鹤？」',
    options: [
      {
        text: '赔笑道：「相公高见，小的确实用错了地方」',
        satisfactionEffect: -3,
        reputationEffect: -1,
        goldEffect: 0,
      },
      {
        text: '辩驳道：「才子也有断案之时，惊堂木为何用不得？」',
        satisfactionEffect: -18,
        reputationEffect: -4,
        goldEffect: 0,
      },
      {
        text: '默然收走道具，继续说书',
        satisfactionEffect: 0,
        reputationEffect: -2,
        goldEffect: 0,
      },
    ],
  },
  {
    id: 'scholar-critic-3',
    customerType: '书生',
    content: '书生摇头晃脑：「子不语怪力乱神。这灯影纸人用来演鬼怪之事，实乃蛊惑人心！」',
    options: [
      {
        text: '躬身道：「相公教训得是，小的只是说书助兴，并无他意」',
        satisfactionEffect: -8,
        reputationEffect: -2,
        goldEffect: 0,
      },
      {
        text: '「聊斋亦是文人所写，相公何必执着？」',
        satisfactionEffect: -20,
        reputationEffect: -5,
        goldEffect: 0,
      },
      {
        text: '连忙收起纸人：「是是是，小的这就收了」',
        satisfactionEffect: 3,
        reputationEffect: 0,
        goldEffect: 0,
      },
    ],
  },
  {
    id: 'scholar-critic-4',
    customerType: '书生',
    content: '书生掩鼻道：「这烟香之气缭绕，讲的却是儿女情长，意境全无，俗不可耐！」',
    options: [
      {
        text: '赔笑道：「是小的考虑不周，这就掐灭」',
        satisfactionEffect: -5,
        reputationEffect: -1,
        goldEffect: 0,
      },
      {
        text: '「焚香抚琴古来有之，相公何出此言？」',
        satisfactionEffect: -15,
        reputationEffect: -3,
        goldEffect: 0,
      },
      {
        text: '默默掐灭香烟',
        satisfactionEffect: 2,
        reputationEffect: -1,
        goldEffect: 0,
      },
    ],
  },
  {
    id: 'scholar-critic-5',
    customerType: '书生',
    content: '书生冷笑道：「一张破地图也敢拿出来卖弄？讲风月故事还用得着看地图？贻笑大方！」',
    options: [
      {
        text: '尴尬收图：「相公说得是，小的班门弄斧了」',
        satisfactionEffect: -8,
        reputationEffect: -2,
        goldEffect: 0,
      },
      {
        text: '「读万卷书行万里路，地图有何可笑？」',
        satisfactionEffect: -18,
        reputationEffect: -4,
        goldEffect: 0,
      },
      {
        text: '低头不语，收起地图继续说书',
        satisfactionEffect: -3,
        reputationEffect: -2,
        goldEffect: 0,
      },
    ],
  },
]

export const HIDDEN_INTERRUPTIONS: InterruptionEvent[] = [
  {
    id: 'hidden-paper-1',
    customerType: '书生',
    content: '那灯影纸人在灯火下摇曳生姿，一书生抚掌赞叹：「妙哉！这纸人做工精巧，配合神怪故事真是天衣无缝，竟让我有身临其境之感！」',
    options: [
      {
        text: '拱手笑道：「多谢相公赏识，小的定当再接再厉」',
        satisfactionEffect: 25,
        reputationEffect: 5,
        goldEffect: 20,
      },
      {
        text: '「相公过奖了，此物确乃祖传手艺」',
        satisfactionEffect: 20,
        reputationEffect: 4,
        goldEffect: 15,
      },
      {
        text: '故作谦虚：「雕虫小技，不足挂齿」',
        satisfactionEffect: 15,
        reputationEffect: 3,
        goldEffect: 10,
      },
    ],
  },
  {
    id: 'hidden-paper-2',
    customerType: '江湖人',
    content: '一江湖客看得入神，拍桌道：「好个灯影纸人！这狐仙的模样竟与我当年在荒山中见到的一般无二！店家好本事！」',
    options: [
      {
        text: '敬酒道：「客官见多识广，小的佩服」',
        satisfactionEffect: 30,
        reputationEffect: 6,
        goldEffect: 30,
      },
      {
        text: '「原来客官也有此奇遇，真是有缘」',
        satisfactionEffect: 25,
        reputationEffect: 5,
        goldEffect: 25,
      },
      {
        text: '拱手微笑：「客官说笑了」',
        satisfactionEffect: 18,
        reputationEffect: 3,
        goldEffect: 15,
      },
    ],
  },
  {
    id: 'hidden-map-1',
    customerType: '官员',
    content: '一位官员模样的客人凝视旧地图，捋须道：「这地图所绘山川关隘，与老夫早年行军所见分毫不差。店家有心了，此等古物难得一见。」',
    options: [
      {
        text: '恭敬道：「大人慧眼，此图乃前朝旧物，小的偶然得之」',
        satisfactionEffect: 28,
        reputationEffect: 8,
        goldEffect: 40,
      },
      {
        text: '「大人过誉，小的只是借物助兴」',
        satisfactionEffect: 22,
        reputationEffect: 6,
        goldEffect: 30,
      },
      {
        text: '连忙收起地图：「不敢在大人面前卖弄」',
        satisfactionEffect: 15,
        reputationEffect: 5,
        goldEffect: 20,
      },
    ],
  },
  {
    id: 'hidden-map-2',
    customerType: '商贾',
    content: '一商人凑近细看地图，眼中放光：「店家这地图标记得细致！这几处商道我走了二十年，竟与图上丝毫不差！好东西！」',
    options: [
      {
        text: '笑道：「客官果然是走南闯北的人物」',
        satisfactionEffect: 25,
        reputationEffect: 5,
        goldEffect: 50,
      },
      {
        text: '「此图乃前朝商旅所绘，最是详尽」',
        satisfactionEffect: 22,
        reputationEffect: 4,
        goldEffect: 45,
      },
      {
        text: '拱手：「客官喜欢就好」',
        satisfactionEffect: 18,
        reputationEffect: 3,
        goldEffect: 35,
      },
    ],
  },
]

export const INTERRUPTIONS: InterruptionEvent[] = [
  {
    id: 'i1',
    customerType: '江湖人',
    content: '这位客官猛地一拍桌子：「这侠客也太墨迹了！若是我，三招之内必取那贼人性命！」',
    options: [
      {
        text: '拱手赔笑：「客官说得是，且听下回分解，必有精彩打斗」',
        satisfactionEffect: 10,
        reputationEffect: 1,
        goldEffect: 0,
      },
      {
        text: '正色道：「客官稍安勿躁，故事讲究起承转合」',
        satisfactionEffect: -5,
        reputationEffect: 0,
        goldEffect: 0,
      },
      {
        text: '端上一杯好茶：「客官消消气，且品茶听书」',
        satisfactionEffect: 5,
        reputationEffect: 1,
        goldEffect: -5,
      },
    ],
  },
  {
    id: 'i2',
    customerType: '书生',
    content: '一书生摇头晃脑：「此段情节与史书所载不符，谬误，谬误啊！」',
    options: [
      {
        text: '笑道：「这位相公高见，说书人讲求的是个趣味，正史还请翻阅典籍」',
        satisfactionEffect: 8,
        reputationEffect: 2,
        goldEffect: 0,
      },
      {
        text: '「相公若不喜欢，可移步他处」',
        satisfactionEffect: -20,
        reputationEffect: -3,
        goldEffect: 0,
      },
      {
        text: '连忙改口：「相公说得对，我这就纠正」',
        satisfactionEffect: 15,
        reputationEffect: 1,
        goldEffect: 0,
      },
    ],
  },
  {
    id: 'i3',
    customerType: '商贾',
    content: '一商人摸了摸钱袋：「掌柜的，这茶都凉了，怎么还不续上？莫不是看不起我这几个茶钱？」',
    options: [
      {
        text: '亲自端上热茶：「是小的疏忽，这杯算我请」',
        satisfactionEffect: 15,
        reputationEffect: 2,
        goldEffect: -8,
      },
      {
        text: '「客官稍等，伙计这就来」',
        satisfactionEffect: 0,
        reputationEffect: 0,
        goldEffect: 0,
      },
      {
        text: '「续茶需另付茶钱，客官见谅」',
        satisfactionEffect: -15,
        reputationEffect: -2,
        goldEffect: 5,
      },
    ],
  },
  {
    id: 'i4',
    customerType: '妇人',
    content: '一位夫人掏出手帕抹眼泪：「呜呜...这小姐太可怜了，怎的命这般苦...」',
    options: [
      {
        text: '放缓语速：「夫人莫急，这苦尽甘来，小姐自有后福」',
        satisfactionEffect: 20,
        reputationEffect: 2,
        goldEffect: 0,
      },
      {
        text: '「夫人莫哭，故事而已，不必当真」',
        satisfactionEffect: -10,
        reputationEffect: 0,
        goldEffect: 0,
      },
      {
        text: '递上点心：「夫人尝尝这桂花糕，甜甜嘴」',
        satisfactionEffect: 12,
        reputationEffect: 1,
        goldEffect: -4,
      },
    ],
  },
  {
    id: 'i5',
    customerType: '官员',
    content: '一位官员模样的客人皱了皱眉：「这官场面面俱到，倒是写得真切...只是有些话，讲不得太明啊。」',
    options: [
      {
        text: '拱手：「大人教诲得是，小民知错，后续定当注意」',
        satisfactionEffect: 15,
        reputationEffect: 3,
        goldEffect: 0,
      },
      {
        text: '「大人说笑了，不过是野史稗闻，当不得真」',
        satisfactionEffect: 5,
        reputationEffect: 0,
        goldEffect: 0,
      },
      {
        text: '继续讲下去，装作没听见',
        satisfactionEffect: -20,
        reputationEffect: -5,
        goldEffect: 0,
      },
    ],
  },
  {
    id: 'i6',
    customerType: '平民',
    content: '一位老者咳了两声：「咳咳...这位小兄弟，声音可否大些？老朽这耳朵，不大中用了。」',
    options: [
      {
        text: '提高音量：「老丈见谅，我这就说大声些」',
        satisfactionEffect: 15,
        reputationEffect: 2,
        goldEffect: 0,
      },
      {
        text: '请老丈移至前排雅座',
        satisfactionEffect: 20,
        reputationEffect: 3,
        goldEffect: -3,
      },
      {
        text: '「老丈，说书人嗓子也有限，见谅则个」',
        satisfactionEffect: -10,
        reputationEffect: -1,
        goldEffect: 0,
      },
    ],
  },
]
