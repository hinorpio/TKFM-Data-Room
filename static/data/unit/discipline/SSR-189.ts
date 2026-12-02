import { Locale, UnitCode } from '@/plugins/utils/enums';
import { UnitDisciplinePreview } from '~/static/const';
import { Discipline } from '@/interface/unit/discipline';


export const Discipline_10218: Discipline[] = [
    {
        preview: UnitDisciplinePreview[UnitCode.x_caesar][0],
        name: {
            [Locale.tc]: `性愛雪橇測試計畫`,
            [Locale.sc]: `性爱雪橇测试计画`,
            [Locale.en]: `Sex Sleigh Test Run`,
            [Locale.jp]: `セックス雪ぞりテスト計画`,
            [Locale.kr]: `섹스 썰매 테스트 계획`
        },
    },
    {
        preview: UnitDisciplinePreview[UnitCode.x_caesar][1],
        name: {
            [Locale.tc]: `凱薩牌雪橇，Go！`,
            [Locale.sc]: `凯萨牌雪橇，Go！`,
            [Locale.en]: `Caesar Sled, Go!`,
            [Locale.jp]: `シーザー製ソリ、出発だ！`,
            [Locale.kr]: `시저표 썰매, Go!`
        },
    },
    {
        preview: UnitDisciplinePreview[UnitCode.x_caesar][2],
        name: {
            [Locale.tc]: `兜風時也要做愛`,
            [Locale.sc]: `兜风时也要做爱`,
            [Locale.en]: `Joyride Sex`,
            [Locale.jp]: `ドライブ中もセックスだ`,
            [Locale.kr]: `드라이브 섹스`
        },
    },
]
