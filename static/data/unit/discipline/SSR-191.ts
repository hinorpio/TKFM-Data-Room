import { Locale, UnitCode } from '@/plugins/utils/enums';
import { UnitDisciplinePreview } from '~/static/const';
import { Discipline } from '@/interface/unit/discipline';


export const Discipline_10220: Discipline[] = [
    {
        preview: UnitDisciplinePreview[UnitCode.xx_salina][0],
        name: {
            [Locale.tc]: `女友露出日`,
            [Locale.sc]: `女友露出日`,
            [Locale.en]: `Show-Off-Your-Girlfriend Day`,
            [Locale.jp]: `彼女の肌見せDAY`,
            [Locale.kr]: `여친의 노출 데이`
        },
    },
    {
        preview: UnitDisciplinePreview[UnitCode.xx_salina][1],
        name: {
            [Locale.tc]: `約會的必殺服裝`,
            [Locale.sc]: `约会的必杀服装`,
            [Locale.en]: `The Sure-Fire Date Outfit`,
            [Locale.jp]: `デートの必殺コーデ`,
            [Locale.kr]: `데이트 필승 코디`
        },
    },
    {
        preview: UnitDisciplinePreview[UnitCode.xx_salina][2],
        name: {
            [Locale.tc]: `約會激戰`,
            [Locale.sc]: `约会激战`,
            [Locale.en]: `Date Gone Wild`,
            [Locale.jp]: `デートの激戦`,
            [Locale.kr]: `데이트 격전`
        },
    },
]
