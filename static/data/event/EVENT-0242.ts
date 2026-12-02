import { Event } from '@/interface/event';
import { Locale, EventType, UnitCode } from '@/plugins/utils/enums';
import { EventBanner, EventTypeColor } from '~/static/const';

const EVENT_0242: Event = {
    code: '0242',
    type: EventType.POINT,
    startDate: '2026/12/02',
    endDate: '2026/12/30',
    color: EventTypeColor.POINT,
    name: {
        [Locale.tc]: `【飆雪女郎】`,
        [Locale.sc]: `【飙雪女郎】`,
        [Locale.en]: `[Snow Gal Run]`,
        [Locale.jp]: `「スノー・ガール・ラン」`,
        [Locale.kr]: `【스틱&볼 런】`
    },
    description: {
        [Locale.tc]: ``,
        [Locale.sc]: ``,
        [Locale.en]: ``,
        [Locale.jp]: ``,
        [Locale.kr]: ``
    },
    banner: EventBanner.EVENT_0242,
    newUnit: [ UnitCode.x_caesar, UnitCode.x_salucia, UnitCode.xx_salina, UnitCode.x_shiro ],
    isParentEvent: true,
    parentEvent: null,
    childEvent: [],
    isReturn: false,
    returnFrom: null
}

export default EVENT_0242
