import { Locale, Rarity, Element, Position, PotentialType, UnitCode, PuzzleCode } from '@/plugins/utils/enums';
import { UnitEssence, UnitSelection, UnitFullImage, UnitVoice } from '~/static/const';
import { Unit } from '@/interface/unit';

export const General_10220: Unit = {
    ID: "10220",
    metaCode: "xx_salina",
    prefix: {
        [Locale.tc]: "聖夜綺想",
        [Locale.sc]: "圣夜绮想",
        [Locale.en]: "Holy Night Dream",
        [Locale.jp]: "聖夜のきまぐれ",
        [Locale.kr]: "성야의 랩소디"
    },
    name: {
        [Locale.tc]: "莎琳娜",
        [Locale.sc]: "莎琳娜",
        [Locale.en]: "Salina",
        [Locale.jp]: "サリナ",
        [Locale.kr]: "셀리나"
    },
    abbreviation: {
        [Locale.tc]: [ "光莎" ],
        [Locale.sc]: [ "光莎" ],
        [Locale.en]: [ "XX.Salina", "L.Salina" ],
        [Locale.jp]: [],
        [Locale.kr]: [ "크리나" ]
    },
    background: {
        [Locale.tc]: `經歷了數次聖誕與性誕的衝突後，如今的莎琳娜已經接受了兩者並存的狀況。不管聖誕節是不是變成她完全不熟悉的樣子，也不管她會遇到多少困難，她依舊會努力將聖誕的歡樂帶給人們。畢竟，身為第四十八代目聖誕老人，她可以很自豪地說，她從不害怕任何挑戰！……直到她的青梅竹馬希依拿出一套可愛聖誕服裝。在名為「可愛」的Boss面前，那個即使被強大的魔王挑戰，都不曾露出一絲懼怕的莎琳娜，第一次露出不知所措的表情。到底是誰說穿短裙就會變很可愛的？簡直莫名其妙！但為了不讓希依失望，她只能硬著頭皮換上了這套新衣服，並暗自在內心發誓，一定要把發明這種糟糕理論的人找出來痛扁一頓！\n\n『唔唔唔…看、看什麼看！小心我揍你喔。』`,
        [Locale.sc]: `经历了数次圣诞与性诞的冲突后，如今的莎琳娜已经接受了两者并存的状况。不管圣诞节是不是变成她完全不熟悉的样子，也不管她会遇到多少困难，她依旧会努力将圣诞的欢乐带给人们。毕竟，身为第四十八代目圣诞老人，她可以很自豪地说，她从不害怕任何挑战！……直到她的青梅竹马希依拿出一套可爱圣诞服装。在名为「可爱」的Boss面前，那个即使被强大的魔王挑战，都不曾露出一丝惧怕的莎琳娜，第一次露出不知所措的表情。到底是谁说穿短裙就会变很可爱的？简直莫名其妙！但为了不让希依失望，她只能硬着头皮换上了这套新衣服，并暗自在内心发誓，一定要把发明这种糟糕理论的人找出来痛扁一顿！\n\n『唔唔唔…看、看什么看！小心我揍你喔。』`,
        [Locale.en]: `After clashing with Sexmas time and time again, Salina has finally come to accept that the two holidays now exist side by side. Whether or not Christmas has turned into something she barely recognizes, and no matter how many obstacles stand in her way, she'll keep working hard to bring Christmas cheer to everyone. After all, as the 48th Santa Claus, she can proudly say she has never feared a challenge! ...That is, until her childhood sweetheart Evie pulled out an adorable Christmas outfit. Faced with a boss called "Cute," Salina, who never showed the slightest hint of fear even when challenged by a mighty Archdemon, looked completely lost for the very first time. "Who decided that wearing a mini skirt makes you cute anyway?! It makes no sense!" But she didn't want to let Evie down, so she gritted her teeth and changed into the new outfit, secretly vowing to track down whoever came up with such a terrible theory and beat them to a pulp!\n\n"Ughh... The hell you looking at?! Keep staring and I'll beat the shit out of you."`,
        [Locale.jp]: `クリスマスとセックスマスの衝突を経て、今やサリナは両者が共存する現状を受け入れていた。クリスマスがすっかり見知らぬ姿に変わろうと、どれほどの困難が待ち受けていようと、彼女は変わらず人々にクリスマスの喜びを届けようと奮闘する。なにしろ第48代目サンタクロースとして、どんな挑戦も恐れたことはないと胸を張って言えるからだ！……が、幼なじみのリリーが、可愛いクリスマス衣装を取り出すと状況は一変。魔王に挑まれても怯むことすらなかったサリナが、「可愛い」という名のボスを前に、初めて途方に暮れた表情を浮かべたのだ。そもそも、短いスカートを穿けば可愛くなるなんて誰が言い出したんだ？わけがわからない！それでもリリーをがっかりさせまいと、サリナは覚悟を決めて新しい衣装に袖を通した。そして、こんなふざけた理論を考えたヤツを必ず見つけ出してぶっ飛ばしてやると、心の中で固く誓うのだった！\n\n『うぅ……み、見てんじゃねえ！ぶん殴るぞ！』`,
        [Locale.kr]: `수차례 크리스마스와 섹스마스의 충돌을 겪은 끝에, 이제 셀리나는 두 기념일의 공존을 받아들이게 되었다. 크리스마스가 자신에게 전혀 익숙하지 않은 모습으로 바뀌어 버렸더라도, 그리고 그 과정에서 얼마나 많은 어려움을 마주하더라도, 그녀는 여전히 사람들에게 크리스마스의 즐거움을 전하기 위해 노력할 것이다. 제48대 산타클로스인 만큼, 그녀는 어떤 도전도 두렵지 않다고 당당하게 말할 수 있다! ...소꿉친구 릴리가 귀여운 크리스마스 의상을 꺼내 들기 전까지는. 「귀여움」이라는 이름의 보스 앞에서, 강대한 마왕의 도전 앞에서도 한 번도 두려움을 드러낸 적 없던 셀리나는 처음으로 어쩔 줄 몰라 하는 표정을 지었다. 대체 누가 짧은 치마를 입으면 더 귀여워진다고 한 거지? 말도 안 되는 소리! 하지만 릴리를 실망시킬 수는 없었기에, 그녀는 결국 이를 악물고 새 옷으로 갈아입었다. 그리고 속으로는 이런 엉터리 같은 이론을 만든 사람을 반드시 찾아내 주먹을 한 방 날리겠다고 굳게 다짐했다!\n\n『크으윽... 뭐, 뭘 봐!? 맞고 싶어?』`
    },
    rarity: Rarity.SSR,
    element: Element.LIGHT,
    position: Position.SUPPORTER,
    potential: PotentialType.ATTACK,
    isLimited: true,
    releaseDate: "2026/12/02",
    essence: UnitEssence[UnitCode.xx_salina],
    thumbnail: UnitEssence[UnitCode.xx_salina],
    selection: UnitSelection[UnitCode.xx_salina],
    clothes: UnitFullImage[UnitCode.xx_salina],
    tagList: [],
    otherVersion: [ UnitCode.salina ],
    initHP: 3760,
    initATK: 1028.8,
    puzzle: [ PuzzleCode.EVENT_2026_XMAS_1 ],
    outfits: [],
    voiceSet: UnitVoice[UnitCode.xx_salina],
    voiceException: [
        {
            version: 1,
            exception: [],
        }
    ],
    skillSet: []
}
