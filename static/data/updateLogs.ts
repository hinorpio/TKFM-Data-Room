import { UpdateLogs } from '@/interface/updateLogs';
import { Locale, LogGroup, LogType, UnitCode, FanartOwner, PuzzleCode } from '@/plugins/utils/enums';
const events: UpdateLogs[] = [
    {
        version: 'ver.beta-0.10.2',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.x_caesar, UnitCode.x_salucia, UnitCode.xx_salina, UnitCode.x_shiro ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0242', '0243', '0244' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.PUZZLE,
                puzzleList: [ PuzzleCode.EVENT_2026_XMAS_1, PuzzleCode.EVENT_2026_XMAS_2 ]
            },
        ]
    },
    {
        version: 'ver.beta-0.10.1',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.SKILL,
                unitList: [ UnitCode.lana, UnitCode.iblis ]
            },
            {
                type: LogType.FIX,
                group: LogGroup.LIBERATE,
                unitList: [ UnitCode.baal ]
            },
        ]
    },
    {
        version: 'ver.beta-0.10.0',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `新增角色別名搜尋，支援通過角色名稱，稱號及別名查找`,
                    [Locale.sc]: `新增角色别名搜索，支持通过角色名称，称号及别名查找`,
                    [Locale.en]: `Added character alias search, supporting names, titles, and aliases.`,
                    [Locale.jp]: `キャラクターの別名検索を追加，名前・二つ名・別名で検索できます`,
                    [Locale.kr]: `캐릭터 별칭 검색 추가. 이름, 칭호 및 별칭으로 검색할 수 있습니다.`
                }
            },
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.aramis, UnitCode.herschel ]
            },
            {
                type: LogType.CHANGE,
                group: LogGroup.SKILL,
                unitList: [ UnitCode.h_bedard ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0239', '0240', '0241', 'TIMERIFT_027' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.9.1',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.h_baal, UnitCode.h_bedard ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0236', '0237', 'SPIRE_30', '0238' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.9.0',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `新增角色「限界突破」頁籤，顯示各角色的四組詞條選項`,
                    [Locale.sc]: `新增角色「限界突破」页签，显示各角色的四组词条选项`,
                    [Locale.en]: `Added a Quantum Leap tab showing each character's four groups of trait options.`,
                    [Locale.jp]: `キャラに応じた4グループの特性候補を表示する「限界突破」タブを追加`,
                    [Locale.kr]: `캐릭터별 4개 그룹의 특성 선택지를 확인할 수 있는 「한계 돌파」 탭 추가.`
                }
            },
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `數值計算器支援 ELv 的 HP/ATK 加成及限界突破所需材料計算`,
                    [Locale.sc]: `数值计算器支持 ELv 的 HP/ATK 加成及限界突破所需材料计算`,
                    [Locale.en]: `Updated the stat calculator to include ELv HP/ATK bonuses and Quantum Leap material costs.`,
                    [Locale.jp]: `ステータス計算機がELvによるHP・ATK補正と限界突破の必要素材数に対応`,
                    [Locale.kr]: `능력치 계산기에 ELv에 따른 HP/ATK 증가량과 한계 돌파 필요 재료 계산 추가.`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.8.4',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.calibur, UnitCode.vita, UnitCode.fujihana ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.OUTFIT,
                unitList: [ UnitCode.calibur, UnitCode.vita, UnitCode.fujihana ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0233', '0234', '0235' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.8.3',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.w_noma, UnitCode.ciel ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0229', '0230', '0231', '0232', 'SPIRE_29' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.8.2',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `機靈古怪 賽露西亞 解放技能內容問題`,
                    [Locale.sc]: `机灵古怪 赛露西亚 解放技能内容问题`,
                    [Locale.en]: `Halloween Queen Salucia Liberation Skill Issue`,
                    [Locale.jp]: `おてんば セルシア 解放スキル内容の問題`,
                    [Locale.kr]: `할로 퀸 살루시아 해방 스킬 내용 문제`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.8.1',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.se_noel, UnitCode.lilyelsa ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.OUTFIT,
                unitList: [ UnitCode.lilyelsa ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.LIBERATE,
                unitList: [ UnitCode.h_salucia ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0226', '0227', '0228' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.8.0',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `PWA Bug`,
                    [Locale.sc]: `PWA Bug`,
                    [Locale.en]: `PWA Bug`,
                    [Locale.jp]: `PWA Bug`,
                    [Locale.kr]: `PWA Bug`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.7.13',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.otohime, UnitCode.s_britney, UnitCode.s_nanami, UnitCode.legora ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.OUTFIT,
                unitList: [ UnitCode.legora ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.PUZZLE,
                puzzleList: [ PuzzleCode.EVENT_2026_SUMMER_1, PuzzleCode.EVENT_2026_SUMMER_2, PuzzleCode.EVENT_2026_SUMMER_3, PuzzleCode.EVENT_2026_SUMMER_4 ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0223', '0224', '0225' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.12',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.m_momDaphne, UnitCode.nali ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0220', '0221', '0222', 'TIMERIFT_025' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.11',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.egypt_fiora, UnitCode.egypt_milae ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0215', '0216', '0217', '0218', '0219' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.PUZZLE,
                puzzleList: [ PuzzleCode.EVENT_2026_APRIL_FOOL_1 ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.10',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.cos_yanko, UnitCode.cos_momo ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0211', '0214' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.PHOENIX_WRONG ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.9',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.b_aiko, UnitCode.b_ayane, UnitCode.b_lana ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0209', '0210', '0212', '0213', 'TIMERIFT_024' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.OUTFIT,
                unitList: [ UnitCode.prototype ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.8',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.b_shizuka, UnitCode.m_usagihime ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0205', '0206', '0207', '0208' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.7',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `魔王 娜娜, 貓妖 娜娜 簡易造型問題`,
                    [Locale.sc]: `魔王 娜娜, 貓妖 娜娜 簡易造型問題`,
                    [Locale.en]: `Archdemon Nana, Bakeneko Nana Simple Outfit Issue`,
                    [Locale.jp]: `魔王 ナナ, 猫娘 ナナ 簡易スキンの問題`,
                    [Locale.kr]: `마왕 나나, 바케네코 나나 간이 스킨 문제`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.7.6',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.fifth_iblis, UnitCode.fifth_satan, UnitCode.fifth_baal, UnitCode.fifth_nana ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0203', '0204' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.OUTFIT,
                unitList: [ UnitCode.fifth_nana ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.PUZZLE,
                puzzleList: [ PuzzleCode.EVENT_2025_XMAS_1, PuzzleCode.EVENT_2025_XMAS_2 ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.5',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.m_salucia, UnitCode.lutty ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0200', '0201', '0202', 'TIMERIFT_023' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.4',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.OUTFIT,
                unitList: [ UnitCode.lamia, UnitCode.shiraka ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.3',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.h_momDaphne, UnitCode.lilinor ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0196', '0197', '0198', '0199' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.DOKGUN ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.2',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.l_ayane, UnitCode.ria, UnitCode.g_britney ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0191', '0192', '0193', '0194' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.OUTFIT,
                unitList: [ UnitCode.harpy ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.PUZZLE,
                puzzleList: [ PuzzleCode.HUMAN_PROTOTYPE ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.1',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.n_lulu, UnitCode.yuri ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0188', '0189', '0190', 'TIMERIFT_022' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.DOKGUN, FanartOwner.SEVEN_LEMON ]
            },
        ]
    },
    {
        version: 'ver.beta-0.7.0',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.LIBERATE,
                unitList: [ UnitCode.c1_nana, UnitCode.o_nana ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0187' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `角色語音`,
                    [Locale.sc]: `角色语音`,
                    [Locale.en]: `Unit Voice`,
                    [Locale.jp]: `キャラクターボイス`,
                    [Locale.kr]: `캐릭터 보이스`
                }
            },
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.DOKGUN ]
            },
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `外部連結`,
                    [Locale.sc]: `外部连结`,
                    [Locale.en]: `External Website`,
                    [Locale.jp]: `外部リンク`,
                    [Locale.kr]: `외부 링크`
                }
            },
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `更新日誌`,
                    [Locale.sc]: `更新日志`,
                    [Locale.en]: `Update Logs`,
                    [Locale.jp]: `更新履歴`,
                    [Locale.kr]: `업데이트 일지`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.6.2',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.sky_nanami, UnitCode.sky_baal ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.OUTFIT,
                unitList: [ UnitCode.sky_baal, UnitCode.anna, UnitCode.blaire ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0184', '0185', '0186' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.6.1',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `角色數值計算`,
                    [Locale.sc]: `角色数值计算`,
                    [Locale.en]: `Stat Calculator`,
                    [Locale.jp]: `ステータス計算機`,
                    [Locale.kr]: `스탯 계산자`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.6.0',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `角色數值計算`,
                    [Locale.sc]: `角色数值计算`,
                    [Locale.en]: `Stat Calculator`,
                    [Locale.jp]: `ステータス計算機`,
                    [Locale.kr]: `스탯 계산자`
                }
            },
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.VV ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.13',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.ANNA_PHOENIX ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.12',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.bu_ayane ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0183' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.11',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.ss_iblis, UnitCode.s_evie, UnitCode.s_noma, UnitCode.forneusa ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0182' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.10',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `狂犬 諾蕾蒂, 副手 貝蕾朵 立繪問題`,
                    [Locale.sc]: `狂犬 诺蕾蒂, 副手 贝蕾朵 立绘问题`,
                    [Locale.en]: `Crazed Dog Noma, Deputy Lieutenant Belladonna Image Issue`,
                    [Locale.jp]: `狂犬 ノルディ, 助手 ベレット キャラクター描画の問題`,
                    [Locale.kr]: `광견 놀라이티, 오른팔 벨레트 그림 문제`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.5.9',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.momDaphne, UnitCode.w_tsubaki ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0178', '0179', '0180', '0181', 'TIMERIFT_021' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.8',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.XXBM ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.7',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.bedard, UnitCode.c_noel, UnitCode.eunice ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0173', '0174', '0175', '0176', '0177' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.DOKGUN ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.6',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.NOEL, FanartOwner.MIMI_MAOMAO, FanartOwner.MOON_RABBIT ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.5',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.C ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.4',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.star_mia, UnitCode.star_annee ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0170', '0171' ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.DOKGUN ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.3',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.ART,
                ownerList: [ FanartOwner.DOKGUN ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.2',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.p_aiko, UnitCode.ni_caesar, UnitCode.f_kana ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0167', '0168', '0169' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.5.1',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `畫作/二創 下載問題`,
                    [Locale.sc]: `画作/二创 下载问题`,
                    [Locale.en]: `Artwork / Fanart download issue`,
                    [Locale.jp]: `アートワーク / 同人のダウンロード`,
                    [Locale.kr]: `아트워크 / 팬 창작 다운로드 문제`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.5.0',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `CDN`,
                    [Locale.sc]: `CDN`,
                    [Locale.en]: `CDN`,
                    [Locale.jp]: `CDN`,
                    [Locale.kr]: `CDN`
                }
            },
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `角色圖像`,
                    [Locale.sc]: `角色图像`,
                    [Locale.en]: `Character Image`,
                    [Locale.jp]: `キャラクターイメージ`,
                    [Locale.kr]: `캐릭터 이미지`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.4.1',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `畫作/二創 複製問題`,
                    [Locale.sc]: `画作/二创 复制问题`,
                    [Locale.en]: `Artwork / Fanart copy issue`,
                    [Locale.jp]: `アートワーク / 同人のコピー`,
                    [Locale.kr]: `아트워크 / 팬 창작 복사 문제`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.4.0',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `畫作/二創`,
                    [Locale.sc]: `画作/二创`,
                    [Locale.en]: `Artwork / Fanart`,
                    [Locale.jp]: `アートワーク / 同人`,
                    [Locale.kr]: `아트워크 / 팬 창작`
                }
            },
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `「關於本站」更新`,
                    [Locale.sc]: `「关于本站」更新`,
                    [Locale.en]: `"About" Section Update`,
                    [Locale.jp]: `「サイトについて」更新`,
                    [Locale.kr]: `『사이트 정보』 업데이트`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.3.0',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.OUTFIT,
                unitList: [ UnitCode.zaskia ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.ny_fiora, UnitCode.zaskia ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0164', '0165', '0166' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.2.2',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.LIBERATE,
                unitList: [ UnitCode.b_iblis, UnitCode.ichika ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0162', '0163' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.2.1',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.x_baal, UnitCode.x_muila, UnitCode.x_britney, UnitCode.x_ichika ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0160', '0161', 'TIMERIFT_019' ]
            },
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `R18 頁面導向問題`,
                    [Locale.sc]: `R18 页面导向问题`,
                    [Locale.en]: `R18 Page redirect issue`,
                    [Locale.jp]: `R18 ページのナビゲーション`,
                    [Locale.kr]: `R18 페이지 탐색 문제`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.1.5',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.m_nanami, UnitCode.m_ks8 ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0156', '0157', '0158', '0159' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.1.4',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.PUZZLE,
                puzzleList: [ PuzzleCode.HUMAN_MOLLY, PuzzleCode.HUMAN_ANYA ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.susan, UnitCode.h_satan ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0153', '0154', 'TIMERIFT_018', '0155' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.1.3',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.f_baal, UnitCode.noel ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0151', '0152' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.1.2',
        logs: [
            {
                type: LogType.CHANGE,
                group: LogGroup.PUZZLE,
                puzzleList: [ PuzzleCode.EVENT_2023_SUMMER_1, PuzzleCode.EVENT_2023_SUMMER_2, PuzzleCode.EVENT_2023_SUMMER_3, PuzzleCode.EVENT_2023_SUMMER_4 ]
            },
        ]
    },
    {
        version: 'ver.beta-0.1.1',
        logs: [
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `角色 韓文暱稱`,
                    [Locale.sc]: `角色 韩文昵称`,
                    [Locale.en]: `Character Korean Abbreviations`,
                    [Locale.jp]: `キャラ 韓国語 略語`,
                    [Locale.kr]: `한국어 캐릭터 약어`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.1.0',
        logs: [
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `UI調整`,
                    [Locale.sc]: `UI调整`,
                    [Locale.en]: `UI Adjustment`,
                    [Locale.jp]: `UIの調整`,
                    [Locale.kr]: `UI 조정`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.0.12',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `한국어 Ver`,
                    [Locale.sc]: `한국어 Ver`,
                    [Locale.en]: `한국어 Ver`,
                    [Locale.jp]: `한국어 Ver`,
                    [Locale.kr]: `한국어 Ver`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.0.11',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.SKILL,
                unitList: [ UnitCode.h_shiro ]
            },
        ]
    },
    {
        version: 'ver.beta-0.0.10',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.amethystina, UnitCode.bg_ayane, UnitCode.bg_iblis ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0148', '0149', '0150' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.0.9',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0146', '0147' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.0.8',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `日本語 Ver`,
                    [Locale.sc]: `日本語 Ver`,
                    [Locale.en]: `日本語 Ver`,
                    [Locale.jp]: `日本語 Ver`,
                    [Locale.kr]: `日本語 Ver`
                }
            },
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `全境徵才: 依標籤組合 - SR優先排序&外框顏色`,
                    [Locale.sc]: `全境征才: 依标签组合 - SR优先排序&外框颜色`,
                    [Locale.en]: `Recruitment: Filter By Combination - SR Sort & Tag Color`,
                    [Locale.jp]: `召集令: タグの組み合わせ - SRソート & タグカラー`,
                    [Locale.kr]: `전 지역 모집: 태그 조합 - SR 정렬 & 태그 색상`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.0.7',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `更新日誌`,
                    [Locale.sc]: `更新日誌`,
                    [Locale.en]: `Update Logs`,
                    [Locale.jp]: `更新履歴`,
                    [Locale.kr]: `업데이트 일지`
                }
            },
            {
                type: LogType.NEW,
                group: LogGroup.UNIT,
                unitList: [ UnitCode.beer_shizuka, UnitCode.tsubaki ]
            },
            {
                type: LogType.NEW,
                group: LogGroup.EVENT,
                eventList: [ '0144', '0145', 'TIMERIFT_017' ]
            },
        ]
    },
    {
        version: 'ver.beta-0.0.6',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `全境徵才: 依標籤組合`,
                    [Locale.sc]: `全境征才: 依标签组合`,
                    [Locale.en]: `Recruitment: Filter By Combination`,
                    [Locale.jp]: `召集令: タグの組み合わせ`,
                    [Locale.kr]: `전 지역 모집: 태그 조합`
                }
            }
        ]
    },
    {
        version: 'ver.beta-0.0.5',
        logs: [
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `解放技能: 絆數資料`,
                    [Locale.sc]: `解放技能: 绊数资料`,
                    [Locale.en]: `Liberation: Bond Data`,
                    [Locale.jp]: `解放スキル: 絆データ`,
                    [Locale.kr]: `해방스킬: 구속력 데이터`
                }
            }
        ]
    },
    {
        version: 'ver.beta-0.0.4',
        logs: [
            {
                type: LogType.FIX,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `R18 頁面導向問題`,
                    [Locale.sc]: `R18 页面导向问题`,
                    [Locale.en]: `R18 Page redirect issue`,
                    [Locale.jp]: `R18 ページのナビゲーション`,
                    [Locale.kr]: `R18 페이지 탐색 문제`
                }
            },
            {
                type: LogType.CHANGE,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `解放技能: 简中版, English Ver`,
                    [Locale.sc]: `解放技能: 简中版, English Ver`,
                    [Locale.en]: `Liberation: 简中版, English Ver`,
                    [Locale.jp]: `解放スキル: 简中版, English Ver`,
                    [Locale.kr]: `해방스킬: 简中版, English Ver`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.0.3',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `简中版, English Ver`,
                    [Locale.sc]: `简中版, English Ver`,
                    [Locale.en]: `简中版, English Ver`,
                    [Locale.jp]: `简中版, English Ver`,
                    [Locale.kr]: `简中版, English Ver`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.0.2',
        logs: [
            {
                type: LogType.NEW,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `R18 頁面`,
                    [Locale.sc]: `R18 页面`,
                    [Locale.en]: `R18 Page`,
                    [Locale.jp]: `R18 ページ`,
                    [Locale.kr]: `R18 페이지`
                }
            },
        ]
    },
    {
        version: 'ver.beta-0.0.1',
        logs: [
            {
                type: LogType.OTHER,
                group: LogGroup.GENERAL,
                content: {
                    [Locale.tc]: `網站設置`,
                    [Locale.sc]: `网站设置`,
                    [Locale.en]: `Website published`,
                    [Locale.jp]: `サイト開設`,
                    [Locale.kr]: `사이트 개설`
                }
            },
        ]
    },
]

export default events;
