import { Locale, UnitCode } from '@/plugins/utils/enums';
import { UnitDisciplinePreview } from '~/static/const';
import { Discipline } from '@/interface/unit/discipline';


export const Discipline_10221: Discipline[] = [
    {
        preview: UnitDisciplinePreview[UnitCode.x_shiro][0],
        name: {
            [Locale.tc]: `性誕老人的禮物`,
            [Locale.sc]: `性诞老人的礼物`,
            [Locale.en]: `A Gift from Sexmas Santa`,
            [Locale.jp]: `セックスクロースの贈り物`,
            [Locale.kr]: `산타핥아보지의 선물`
        },
    },
    {
        preview: UnitDisciplinePreview[UnitCode.x_shiro][1],
        name: {
            [Locale.tc]: `創造性誕故事`,
            [Locale.sc]: `创造性诞故事`,
            [Locale.en]: `Write Your Own Sexmas Story`,
            [Locale.jp]: `聖夜に綴るセックスマス物語`,
            [Locale.kr]: `섹스마스 스토리 창작`
        },
    },
    {
        preview: UnitDisciplinePreview[UnitCode.x_shiro][2],
        name: {
            [Locale.tc]: `欲求不滿的賢者`,
            [Locale.sc]: `欲求不满的贤者`,
            [Locale.en]: `The Unsatisfied Sage`,
            [Locale.jp]: `欲求不満の賢者`,
            [Locale.kr]: `욕구불만 현자`
        },
    },
]
