import { Locale, Rarity, Element, Position, PotentialType, UnitCode, PuzzleCode } from '@/plugins/utils/enums';
import { UnitEssence, UnitSelection, UnitFullImage, UnitVoice } from '~/static/const';
import { Unit } from '@/interface/unit';

export const General_10218: Unit = {
    ID: "10218",
    metaCode: "x_caesar",
    prefix: {
        [Locale.tc]: "聖誕俏魔王",
        [Locale.sc]: "圣诞俏魔王",
        [Locale.en]: "Merry Archdemon",
        [Locale.jp]: "聖夜の小悪魔王",
        [Locale.kr]: "크리스마스 깜찍 마왕"
    },
    name: {
        [Locale.tc]: "凱薩",
        [Locale.sc]: "凯萨",
        [Locale.en]: "Caesar",
        [Locale.jp]: "シーザー",
        [Locale.kr]: "시저"
    },
    abbreviation: {
        [Locale.tc]: [ "誕凱", "聖凱" ],
        [Locale.sc]: [ "诞凯", "圣凯" ],
        [Locale.en]: [ "X.Caesar", "C.Caesar" ],
        [Locale.jp]: [],
        [Locale.kr]: [ "크저" ]
    },
    background: {
        [Locale.tc]: `傳說中，聖誕老人不僅會贈送人們禮物，還擁有超快的速度、超強的力量，是矮人一族永遠的傳說，也是冬季絕對的統治者！而剛剛好，魔王也是同樣強悍、無敵、偉大的存在，也就是說，像這樣帥氣的頭銜，和余非常相配！余敢保證，只要讓余魔王凱薩來擔任聖誕老人，速度肯定更快，可以在一瞬間就把禮物全部送光光，受到所有人的崇拜！什麼…？妳說余沒資格當聖誕老人？胡說八道！聖誕老人懂什麼聖誕節！余說的話才是真理，那些無聊的條條框框，就讓余來通通打破！\n\n『歡呼吧，余的僕從們！余要開始發禮物了！』`,
        [Locale.sc]: `传说中，圣诞老人不仅会赠送人们礼物，还拥有超快的速度、超强的力量，是矮人一族永远的传说，也是冬季绝对的统治者！而刚刚好，魔王也是同样强悍、无敌、伟大的存在，也就是说，像这样帅气的头衔，和余非常相配！余敢保证，只要让余魔王凯萨来担任圣诞老人，速度肯定更快，可以在一瞬间就把礼物全部送光光，受到所有人的崇拜！什么…？妳说余没资格当圣诞老人？胡说八道！圣诞老人懂什么圣诞节！余说的话才是真理，那些无聊的条条框框，就让余来通通打破！\n\n『欢呼吧，余的僕从们！余要开始发礼物了！』`,
        [Locale.en]: `Legend has it that Santa Claus doesn't just hand out presents. He's also blazing fast and unbelievably strong, an eternal legend among the dwarves and the undisputed ruler of winter! And as it so happens, an Archdemon is an equally mighty, invincible and magnificent being. In other words, such a cool title fits me naturally! I'm tellin ya, put me, Archdemon Caesar, in charge of being Santa, and I'll be even faster. I'll have every last present delivered in the blink of an eye, and the whole world will worship me! What...? You say I'm not qualified to be Santa Claus? Horseshit! What the hell does this Santa Claus guy know about Christmas?! My word is the truth, and I'll smash every one of those lameass rules to pieces!\n\n"Rejoice, my loyal servants! It's time to hand out the presents!"`,
        [Locale.jp]: `伝説によれば、サンタクロースは超スピードと超パワーを誇り、小人族の永遠の英雄にして、冬の絶対的支配者らしい！ちょうどいいことに、魔王もまた強く、無敵で、偉大なる存在。つまり、そんなカッコいい肩書きは、私にこそふさわしいというわけだ！私が保証しよう。この魔王シーザーがサンタクロースの仕事をすれば、スピードは段違いだ。一瞬でプレゼントを配り尽くし、皆から崇め奉られること間違いなしだ！なに……？私にはサンタになる資格がないだと？戯言を抜かすな！サンタクロースごときにクリスマスの何がわかる！私の言葉こそが真理だ。そんなくだらない決まりごとなど、すべてぶち壊してやるからな！\n\n『歓喜しろ、下僕ども！プレゼント配りの始まりだ！』`,
        [Locale.kr]: `전설에 따르면 산타클로스는 사람들에게 선물을 나눠줄 뿐만 아니라, 엄청난 속도와 강력한 힘까지 지녔으며, 난쟁이들 사이에서 영원히 전해 내려오는 전설이자, 겨울을 지배하는 절대적인 존재라고 하던데! 물론 마왕 역시 그에 못지않게 강하고 무적이며 위대한 존재다! 즉, 그토록 멋진 칭호는  이 몸에게 딱 어울린다는 얘기이지! 장담하건대, 나 마왕 시저가 산타클로스가 된다면 훨씬 빠른 속도로 눈 깜짝할 사이에 모든 선물을 나눠주고 만인의 숭배를 받게 될 것이야! 뭐라고...? 난 산타클로스가 될 자격이 없다고? 허튼소리! 산타클로스가 크리스마스에 대해 뭘 안다는 거냐! 내 말이 곧 진리다! 그 고리타분한 규칙 따위 이 몸이 모조리 깨부숴 주지!\n\n『환호하라, 나의 종복들이여! 지금부터 이 몸이 선물을 하사하겠다!』`
    },
    rarity: Rarity.SSR,
    element: Element.WATER,
    position: Position.SUPPORTER,
    potential: PotentialType.ATTACK,
    isLimited: true,
    releaseDate: "2026/12/02",
    essence: UnitEssence[UnitCode.x_caesar],
    thumbnail: UnitEssence[UnitCode.x_caesar],
    selection: UnitSelection[UnitCode.x_caesar],
    clothes: UnitFullImage[UnitCode.x_caesar],
    tagList: [],
    otherVersion: [ UnitCode.f_caesar, UnitCode.n_caesar, UnitCode.s_caesar, UnitCode.ni_caesar ],
    initHP: 4000,
    initATK: 968,
    puzzle: [ PuzzleCode.EVENT_2026_XMAS_1 ],
    outfits: [],
    voiceSet: UnitVoice[UnitCode.x_caesar],
    voiceException: [
        {
            version: 1,
            exception: [],
        }
    ],
    skillSet: []
}
