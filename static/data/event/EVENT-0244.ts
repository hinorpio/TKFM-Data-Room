import { Event } from '@/interface/event';
import { Locale, EventType } from '@/plugins/utils/enums';
import { EventBanner, EventTypeColor } from '~/static/const';

const EVENT_0244: Event = {
    code: '0244',
    type: EventType.POINT,
    startDate: '2026/12/23',
    endDate: '2027/01/06',
    color: EventTypeColor.POINT,
    name: {
        [Locale.tc]: `【魔界飯-復刻-】`,
        [Locale.sc]: `【魔界饭-复刻-】`,
        [Locale.en]: `[Demon Rice -Comeback-]`,
        [Locale.jp]: `「魔界飯-復刻-」`,
        [Locale.kr]: `【마계밥-복각-】`
    },
    description: {
        [Locale.tc]: ``,
        [Locale.sc]: ``,
        [Locale.en]: ``,
        [Locale.jp]: ``,
        [Locale.kr]: ``
    },
    banner: EventBanner.EVENT_0244,
    newUnit: [],
    isParentEvent: true,
    parentEvent: null,
    childEvent: [],
    isReturn: false,
    returnFrom: null
}

export default EVENT_0244
