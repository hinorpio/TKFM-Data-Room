import { Locale, Rarity, Element, Position, PotentialType, UnitCode, PuzzleCode } from '@/plugins/utils/enums';
import { UnitEssence, UnitSelection, UnitFullImage, UnitVoice } from '~/static/const';
import { Unit } from '@/interface/unit';

export const General_10219: Unit = {
    ID: "10219",
    metaCode: "x_salucia",
    prefix: {
        [Locale.tc]: "雪詠冬華",
        [Locale.sc]: "雪咏冬华",
        [Locale.en]: "Winter Aria",
        [Locale.jp]: "雪詠む冬華",
        [Locale.kr]: "설영동화"
    },
    name: {
        [Locale.tc]: "賽露西亞",
        [Locale.sc]: "赛露西亚",
        [Locale.en]: "Salucia",
        [Locale.jp]: "セルシア",
        [Locale.kr]: "살루시아"
    },
    abbreviation: {
        [Locale.tc]: [ "誕精", "聖精", "誕王", "聖王" ],
        [Locale.sc]: [ "诞王", "圣王", "诞精", "圣精" ],
        [Locale.en]: [ "X.Salucia", "C.Salucia" ],
        [Locale.jp]: [],
        [Locale.kr]: [ "크살루" ]
    },
    background: {
        [Locale.tc]: `每當大雪覆蓋大地，森林裡往往會陷入一片寧靜，在寂寞的氣氛中度過漫長的冬日。但這種情況賽露西亞已經好久沒看見了，取而代之的是吵鬧的街道、活潑的人們，以及到處都可以聽見的歡笑聲。儘管偶爾會有紛爭，偶爾會發生意外，但賽露西亞並不介意。她很喜歡這種熱鬧又充滿活力的氛圍，更喜歡將這種氛圍帶給她的凱薩。所以，當凱撒邀請她參加一場盛大的活動時，賽露西亞沒有絲毫猶豫，馬上就答應了。這次他又會帶來什麼驚喜呢？帶著愉快的心情，她換上了精心準備的服裝，準備和心愛的人一起享受歡樂的節慶。\n\n『凱薩大人，要不要和我跳一支舞呢？』`,
        [Locale.sc]: `每当大雪复盖大地，森林里往往会陷入一片宁静，在寂寞的气氛中度过漫长的冬日。但这种情况赛露西亚已经好久没看见了，取而代之的是吵闹的街道、活泼的人们，以及到处都可以听见的欢笑声。儘管偶尔会有纷争，偶尔会发生意外，但赛露西亚并不介意。她很喜欢这种热闹又充满活力的氛围，更喜欢将这种氛围带给她的凯萨。所以，当凯撒邀请她参加一场盛大的活动时，赛露西亚没有丝毫犹豫，马上就答应了。这次他又会带来什么惊喜呢？带着愉快的心情，她换上了精心准备的服装，准备和心爱的人一起享受欢乐的节庆。\n\n『凯萨大人，要不要和我跳一支舞呢？』`,
        [Locale.en]: `Whenever heavy snow blankets the land, the forest falls silent, and the long winter days pass in lonely stillness. But Salucia hasn't seen a winter like that in a long time. In its place are bustling streets, lively people and laughter everywhere you go. There may be the occasional quarrel or mishap, but Salucia doesn't mind. She loves this lively, energetic atmosphere, and she loves Caesar, who brought it to her, even more. So when Caesar invited her to a grand celebration, Salucia said yes without a moment's hesitation. "What surprise will he have in store this time?" In high spirits, she changes into the outfit she had carefully prepared, ready to enjoy the festivities with the one she loves.\n\n"Master Caesar, would you care to share a dance with me?"`,
        [Locale.jp]: `雪が大地を覆うたび、森はしんと静まり返り、寂しさの中で長い冬の日々をやり過ごすのが常だった。しかしセルシアは、そんな光景をもう長いこと目にしていない。代わりにあるのは、賑やかな街並みに陽気な人々、そしてあちこちから聞こえてくる笑い声だ。時には揉め事が起きたり、思わぬハプニングに見舞われることもあるが、セルシアは気にしていない。彼女はこの賑やかで活気に満ちた雰囲気が大好きで、それをもたらしてくれたシーザーのことは、もっと大好きなのだ。だから、シーザーから盛大なイベントに誘われたとき、セルシアは迷うことなく即答した。今度はどんなサプライズが待っているのだろうか。弾む気持ちで念入りに用意した衣装に着替え、彼女は愛しい人と共に楽しいお祭りを満喫しようとしていた。\n\n『シーザー様、一緒にダンスはいかがですか？』`,
        [Locale.kr]: `온 세상이 하얀 눈으로 뒤덮일 때면 숲은 고요함에 잠겨, 쓸쓸한 분위기 속에서 기나긴 겨울을 보내곤 했다. 하지만 살루시아는 이런 광경을 본 지도 벌써 오래되었다. 이제는 시끌벅적한 거리와 활기 넘치는 사람들, 그리고 곳곳에서 들려오는 웃음소리가 그 자리를 대신하고 있었다. 가끔 다툼이 벌어지거나 예상치 못한 사고가 일어나기도 했지만, 살루시아는 개의치 않았다. 그녀는 이처럼 떠들썩하고 활기찬 분위기가 무척 좋았고, 무엇보다 자신에게 이런 분위기를 선사해 준 시저가 좋았다. 그래서 시저가 성대한 행사에 초대했을 때도 살루시아는 조금도 망설이지 않고 흔쾌히 승낙했다. 이번에는 또 어떤 놀라움을 선사해 줄까? 설레는 마음으로 정성껏 준비한 의상으로 갈아입은 그녀는 사랑하는 사람과 함께 즐거운 축제를 만끽할 준비를 마쳤다.\n\n『시저 님, 저와 함께 춤 한 곡 추시겠어요?』`
    },
    rarity: Rarity.SSR,
    element: Element.FIRE,
    position: Position.HEALER,
    potential: PotentialType.ATTACK,
    isLimited: true,
    releaseDate: "2026/12/02",
    essence: UnitEssence[UnitCode.x_salucia],
    thumbnail: UnitEssence[UnitCode.x_salucia],
    selection: UnitSelection[UnitCode.x_salucia],
    clothes: UnitFullImage[UnitCode.x_salucia],
    tagList: [],
    otherVersion: [ UnitCode.salucia, UnitCode.h_salucia, UnitCode.ny_salucia, UnitCode.s_salucia, UnitCode.m_salucia ],
    initHP: 4190.4,
    initATK: 923.2,
    puzzle: [ PuzzleCode.EVENT_2026_XMAS_1 ],
    outfits: [],
    voiceSet: UnitVoice[UnitCode.x_salucia],
    voiceException: [
        {
            version: 1,
            exception: [],
        }
    ],
    skillSet: []
}
