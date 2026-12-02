import { Event } from '@/interface/event';
import { Locale, EventType } from '@/plugins/utils/enums';
import { EventBanner, EventTypeColor } from '~/static/const';

const EVENT_0243: Event = {
    code: '0243',
    type: EventType.CHALLENGE,
    startDate: '2026/12/16',
    endDate: '2026/12/30',
    color: EventTypeColor.CHALLENGE,
    name: {
        [Locale.tc]: `【Hard Mode-飆雪女郎】`,
        [Locale.sc]: `【Hard Mode-飙雪女郎】`,
        [Locale.en]: `[Hard Mode - Snow Gal Run]`,
        [Locale.jp]: `「ハードモード-スノー・ガール・ラン」`,
        [Locale.kr]: `【Hard Mode-스틱&볼 런】`
    },
    description: {
        [Locale.tc]: ``,
        [Locale.sc]: ``,
        [Locale.en]: ``,
        [Locale.jp]: ``,
        [Locale.kr]: ``
    },
    banner: EventBanner.EVENT_0243,
    newUnit: [],
    isParentEvent: true,
    parentEvent: null,
    childEvent: [],
    isReturn: false,
    returnFrom: null
}

export default EVENT_0243
