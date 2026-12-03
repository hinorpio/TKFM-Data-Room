import { Locale, Rarity, Element, Position, PotentialType, UnitCode, PuzzleCode } from '@/plugins/utils/enums';
import { UnitEssence, UnitSelection, UnitFullImage, UnitVoice } from '~/static/const';
import { Unit } from '@/interface/unit';

export const General_10221: Unit = {
    ID: "10221",
    metaCode: "x_shiro",
    prefix: {
        [Locale.tc]: "性夜銀輝",
        [Locale.sc]: "性夜银辉",
        [Locale.en]: "Sexmas Silverglow",
        [Locale.jp]: "性夜のプラチナ",
        [Locale.kr]: "성야의 은휘"
    },
    name: {
        [Locale.tc]: "白",
        [Locale.sc]: "白",
        [Locale.en]: "Shiro",
        [Locale.jp]: "ハク",
        [Locale.kr]: "하쿠"
    },
    abbreviation: {
        [Locale.tc]: [ "誕白", "聖白" ],
        [Locale.sc]: [ "诞白", "圣白" ],
        [Locale.en]: [ "X.Shiro", "C.Shiro" ],
        [Locale.jp]: [],
        [Locale.kr]: [ "크하쿠" ]
    },
    background: {
        [Locale.tc]: `身為長者不該如此輕浮不羈…原本白是想這麼說的。但在魔王與勇者的聯合勸說之下，白決定讓自己再年輕一次。在這白雪紛飛的季節，換上暴露的衣裝，參加胡鬧的節慶活動，與眾人一起打鬧歡笑。一直以來以旁觀者自居的她，這次變成了故事中的一分子。多年後再次感受到如此時光的白或許還有些不習慣，但她相信，性誕肯定會為她帶來奇蹟。\n\n『唔…凱薩大人，請把衣服還給老身好嗎，不然再這樣下去就真的要走光了。』`,
        [Locale.sc]: `身为长者不该如此轻浮不羁…原本白是想这么说的。但在魔王与勇者的联合劝说之下，白决定让自己再年轻一次。在这白雪纷飞的季节，换上暴露的衣装，参加胡闹的节庆活动，与众人一起打闹欢笑。一直以来以旁观者自居的她，这次变成了故事中的一分子。多年后再次感受到如此时光的白或许还有些不习惯，但她相信，性诞肯定会为她带来奇蹟。\n\n『唔…凯萨大人，请把衣服还给老身好吗，不然再这样下去就真的要走光了。』`,
        [Locale.en]: `"An elder ought to carry themselves with a bit more dignity..." That was what Shiro had intended to say. Yet, swayed by the persuasion of the Archdemon and the Hero, she chose to embrace the spirit of youth once more. Amidst the falling snow, she dons a daring holiday outfit, dives into the playful festivities, and lets loose alongside everyone else. Having always viewed herself as a mere bystander, she finds herself becoming a central character in the story for the very first time. It has been so long since Shiro last experienced moments like these, and while she might still feel a bit out of her element, she holds out hope that this special season will bring her a miracle of her own.\n\n"Mm... Caesar, would you kindly give me back my clothes? If this goes on any longer, I'm really going to end up exposed."`,
        [Locale.jp]: `年長者たるもの、そのように浮ついた真似をすべきではない──本来、ハクはそう言うつもりだった。しかし魔王と勇者の説得に押され、ハクはもう一度だけ、若き日の自分に戻ってみることにした。雪の舞うこの季節に、大胆な衣装をまとい、賑やかなお祭り騒ぎに加わって、皆と一緒にはしゃぎ合う。これまでずっと傍観者であった彼女が、今回は物語の一員となったのだ。久しぶりにこんな時間を味わうハクは、まだ少し戸惑っているのかもしれない。それでも彼女は信じている──このセックスマスが、きっと奇跡をもたらしてくれると。\n\n『うぅ……シーザー様、服を返してくださいませんか？これだと見えてしまいます』`,
        [Locale.kr]: `어른이라면 이렇게 경박하고 자유분방하게 행동해서는 안 되는 법... 원래 하쿠는 그렇게 말하려 했다. 하지만 마왕과 용자의 끈질긴 설득 끝에, 하쿠는 다시 한번 젊음을 만끽하기로 결심했다. 새하얀 눈이 흩날리는 계절에 노출이 심한 의상을 입고 떠들썩한 축제에 참가해 사람들과 함께 장난치고 웃으며 즐거운 시간을 보내기로 한 것이다. 언제나 방관자를 자처하던 그녀가 이번에는 이야기 속의 구성원이 되었다. 오랜 세월이 흐른 뒤 다시금 이런 시간을 보내게 된 하쿠는 아직 조금 어색할지도 모르지만, 섹스마스는 자신에게 반드시 기적을 선사해 줄 것이라 굳게 믿고 있었는데...\n\n『윽... 시저 님, 옷 좀 돌려주시겠어요? 이러다간 정말 속살이 다 드러나겠어요.』`
    },
    rarity: Rarity.SSR,
    element: Element.DARK,
    position: Position.PROTECTOR,
    potential: PotentialType.DEFENCE,
    isLimited: true,
    releaseDate: "2026/12/02",
    essence: UnitEssence[UnitCode.x_shiro],
    thumbnail: UnitEssence[UnitCode.x_shiro],
    selection: UnitSelection[UnitCode.x_shiro],
    clothes: UnitFullImage[UnitCode.x_shiro],
    tagList: [],
    otherVersion: [ UnitCode.shiro, UnitCode.h_shiro ],
    initHP: 5059.2,
    initATK: 764.8,
    puzzle: [ PuzzleCode.EVENT_2026_XMAS_1 ],
    outfits: [],
    voiceSet: UnitVoice[UnitCode.x_shiro],
    voiceException: [
        {
            version: 1,
            exception: [],
        }
    ],
    skillSet: []
}
