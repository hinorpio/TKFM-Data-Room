import { Locale, SkillType } from '@/plugins/utils/enums';
import { SkillSet } from '@/interface/unit/skillset';

export const SkillSet_10220: SkillSet[] =  [
    {
        version: 1,
        lastDate: "",
        remark: {
            [Locale.tc]: ``,
            [Locale.sc]: ``,
            [Locale.en]: ``,
            [Locale.jp]: ``,
            [Locale.kr]: ``,
        },
        skill: {
            [Locale.tc]: {
                [SkillType.SKILL_S]: {
                    name: `聖夜祝福特攻`,
                    description: `使我方全體造成傷害增加13.5/15.75/18/20.25/22.5%(1回合)、造成傷害增加3.38/3.94/6/6.75/11.25%(最多4/4/3/3/2層)，並使目標受到傷害增加9/10.5/12/13.5/15%(1回合)、受到傷害增加2.25/2.63/4/4.5/7.5%(最多4/4/3/3/2層)、受到光屬性傷害增加13.5/15.75/18/20.25/22.5%(1回合)、受到光屬性傷害增加3.38/3.94/6/6.75/11.25%(最多4/4/3/3/2層)。CD:3`
                },
                [SkillType.SKILL_1]: {
                    name: `聖夜祝福特攻`,
                    description: `使我方全體造成傷害增加13.5%(1回合)、造成傷害增加3.38%(最多4層)，並使目標受到傷害增加9%(1回合)、受到傷害增加2.25%(最多4層)、受到光屬性傷害增加13.5%(1回合)、受到光屬性傷害增加3.38%(最多4層)。CD:3`
                },
                [SkillType.SKILL_2]: {
                    name: `聖夜祝福特攻`,
                    description: `使我方全體造成傷害增加15.75%(1回合)、造成傷害增加3.94%(最多4層)，並使目標受到傷害增加10.5%(1回合)、受到傷害增加2.63%(最多4層)、受到光屬性傷害增加15.75%(1回合)、受到光屬性傷害增加3.94%(最多4層)。CD:3`
                },
                [SkillType.SKILL_3]: {
                    name: `聖夜祝福特攻`,
                    description: `使我方全體造成傷害增加18%(1回合)、造成傷害增加6%(最多3層)，並使目標受到傷害增加12%(1回合)、受到傷害增加4%(最多3層)、受到光屬性傷害增加18%(1回合)、受到光屬性傷害增加6%(最多3層)。CD:3`
                },
                [SkillType.SKILL_4]: {
                    name: `聖夜祝福特攻`,
                    description: `使我方全體造成傷害增加20.25%(1回合)、造成傷害增加6.75%(最多3層)，並使目標受到傷害增加13.5%(1回合)、受到傷害增加4.5%(最多3層)、受到光屬性傷害增加20.25%(1回合)、受到光屬性傷害增加6.75%(最多3層)。CD:3`
                },
                [SkillType.SKILL_5]: {
                    name: `聖夜祝福特攻`,
                    description: `使我方全體造成傷害增加22.5%(1回合)、造成傷害增加11.25%(最多2層)，並使目標受到傷害增加15%(1回合)、受到傷害增加7.5%(最多2層)、受到光屬性傷害增加22.5%(1回合)、受到光屬性傷害增加11.25%(最多2層)。CD:3`
                },
                [SkillType.ATTACK]: {
                    name: `禮物投擲`,
                    description: `以自身攻擊力30%使我方全體攻擊力增加(1回合)`
                },
                [SkillType.LEADER]: {
                    name: `真正的聖誕老人`,
                    description: `我方全體最大HP增加60%\n我方全體攻擊力增加57.5%\n自身獲得「我方隊伍光屬性角色有3人以上時，開啟『《聖夜疾走》』」\n我方全體攻擊者獲得「我方隊伍恰好為3種角色定位時，開啟『《夜鹿死苦》』」\n\n《聖夜疾走》\n第1回合時，觸發「使自身以外我方全體光屬性角色必殺技CD減少50回合，並使自身獲得32層《聖誕精神》(最多32層)、行動後，觸發『清除自身《聖誕精神》全部層數』(1回合)」\n每經過1回合時，觸發「使自身獲得15層《聖誕精神》(最多32層)」\n普攻時，觸發「使目標受到傷害增加17.25%(1回合)、受到光屬性傷害增加25.87%(1回合)」\n必殺時，觸發「使目標受到傷害增加34.5%(1回合)、受到光屬性傷害增加51.75%(1回合)」\n\n《夜鹿死苦》\n造成傷害增加34.5%\n必殺技傷害增加14.37%\n造成觸發技效果增加43.13%\n普攻時，觸發「以自身攻擊力12.9%對目標造成傷害」\n必殺時，追加「以自身攻擊力43.3%對目標造成傷害」`
                },
                [SkillType.PASSIVE_1]: {
                    name: `聖誕一族`,
                    description: `必殺時，追加「以自身攻擊力30%使我方全體攻擊力增加(1回合)，並使我方全體獲得《光之祝福》效果」\n受到《光之祝福》效果時，觸發「使自身攻擊力增加4.17%(最多12層)」`
                },
                [SkillType.PASSIVE_2]: {
                    name: `聖誕精神`,
                    description: `我方全體獲得「受到《光之祝福》效果時，觸發『使我方【聖夜綺想　莎琳娜】獲得1層《聖誕精神》(最多32層)』」\n每經過3回合時，觸發「使自身獲得『行動後，觸發「清除自身《聖誕精神》所有層數」(1回合)』」\n自身《聖誕精神》層數≧20層時，開啟「普攻時，觸發『使我方全體造成觸發技效果增加75%(1回合)』」\n自身《聖誕精神》層數=32層時，開啟「必殺時，觸發『使我方全體必殺技傷害增加37.5%(1回合)』」`
                },
                [SkillType.PASSIVE_3]: {
                    name: `不能放棄的堅持`,
                    description: `第1回合時，觸發「使我方全體光屬性治療者、光屬性妨礙者、自身當前必殺技CD減少3回合」(觸發1次後清除)\n自身《聖誕精神》層數≧20層時，開啟「普攻時，觸發『使我方全體攻擊者、守護者、妨礙者獲得《風雪兼程》』」\n自身《聖誕精神》層數=32層時，開啟「必殺時，觸發『使我方全體攻擊者、守護者、妨礙者獲得《心願送達》』」\n\n《風雪兼程》\n普攻時，觸發「以自身攻擊力11.3%對目標造成傷害」(1回合)\n\n《心願送達》\n必殺時，追加「以自身攻擊力37.5%對目標造成傷害」(1回合)`
                },
                [SkillType.GENERAL_1]: {
                    name: `攻擊+`,
                    description: `使自身攻擊力增加10%`
                },
                [SkillType.GENERAL_2]: {
                    name: `免疫沉默`,
                    description: `使自身免疫沉默`
                }
            },
            [Locale.sc]: {
                [SkillType.SKILL_S]: {
                    name: `圣夜祝福特攻`,
                    description: `使我方全体造成伤害增加13.5/15.75/18/20.25/22.5%(1回合)、造成伤害增加3.38/3.94/6/6.75/11.25%(最多4/4/3/3/2层)，并使目标受到伤害增加9/10.5/12/13.5/15%(1回合)、受到伤害增加2.25/2.63/4/4.5/7.5%(最多4/4/3/3/2层)、受到光属性伤害增加13.5/15.75/18/20.25/22.5%(1回合)、受到光属性伤害增加3.38/3.94/6/6.75/11.25%(最多4/4/3/3/2层)。CD:3`
                },
                [SkillType.SKILL_1]: {
                    name: `圣夜祝福特攻`,
                    description: `使我方全体造成伤害增加13.5%(1回合)、造成伤害增加3.38%(最多4层)，并使目标受到伤害增加9%(1回合)、受到伤害增加2.25%(最多4层)、受到光属性伤害增加13.5%(1回合)、受到光属性伤害增加3.38%(最多4层)。CD:3`
                },
                [SkillType.SKILL_2]: {
                    name: `圣夜祝福特攻`,
                    description: `使我方全体造成伤害增加15.75%(1回合)、造成伤害增加3.94%(最多4层)，并使目标受到伤害增加10.5%(1回合)、受到伤害增加2.63%(最多4层)、受到光属性伤害增加15.75%(1回合)、受到光属性伤害增加3.94%(最多4层)。CD:3`
                },
                [SkillType.SKILL_3]: {
                    name: `圣夜祝福特攻`,
                    description: `使我方全体造成伤害增加18%(1回合)、造成伤害增加6%(最多3层)，并使目标受到伤害增加12%(1回合)、受到伤害增加4%(最多3层)、受到光属性伤害增加18%(1回合)、受到光属性伤害增加6%(最多3层)。CD:3`
                },
                [SkillType.SKILL_4]: {
                    name: `圣夜祝福特攻`,
                    description: `使我方全体造成伤害增加20.25%(1回合)、造成伤害增加6.75%(最多3层)，并使目标受到伤害增加13.5%(1回合)、受到伤害增加4.5%(最多3层)、受到光属性伤害增加20.25%(1回合)、受到光属性伤害增加6.75%(最多3层)。CD:3`
                },
                [SkillType.SKILL_5]: {
                    name: `圣夜祝福特攻`,
                    description: `使我方全体造成伤害增加22.5%(1回合)、造成伤害增加11.25%(最多2层)，并使目标受到伤害增加15%(1回合)、受到伤害增加7.5%(最多2层)、受到光属性伤害增加22.5%(1回合)、受到光属性伤害增加11.25%(最多2层)。CD:3`
                },
                [SkillType.ATTACK]: {
                    name: `礼物投掷`,
                    description: `以自身攻击力30%使我方全体攻击力增加(1回合)`
                },
                [SkillType.LEADER]: {
                    name: `真正的圣诞老人`,
                    description: `我方全体最大HP增加60%\n我方全体攻击力增加57.5%\n自身获得「我方队伍光属性角色有3人以上时，开启『《圣夜疾走》』」\n我方全体攻击者获得「我方队伍恰好为3种角色定位时，开启『《夜鹿死苦》』」\n\n《圣夜疾走》\n第1回合时，触发「使自身以外我方全体光属性角色必杀技CD减少50回合，并使自身获得32层《圣诞精神》(最多32层)、行动后，触发『清除自身《圣诞精神》全部层数』(1回合)」\n每经过1回合时，触发「使自身获得15层《圣诞精神》(最多32层)」\n普攻时，触发「使目标受到伤害增加17.25%(1回合)、受到光属性伤害增加25.87%(1回合)」\n必杀时，触发「使目标受到伤害增加34.5%(1回合)、受到光属性伤害增加51.75%(1回合)」\n\n《夜鹿死苦》\n造成伤害增加34.5%\n必杀技伤害增加14.37%\n造成触发技效果增加43.13%\n普攻时，触发「以自身攻击力12.9%对目标造成伤害」\n必杀时，追加「以自身攻击力43.3%对目标造成伤害」`
                },
                [SkillType.PASSIVE_1]: {
                    name: `圣诞一族`,
                    description: `必杀时，追加「以自身攻击力30%使我方全体攻击力增加(1回合)，并使我方全体获得《光之祝福》效果」\n受到《光之祝福》效果时，触发「使自身攻击力增加4.17%(最多12层)」`
                },
                [SkillType.PASSIVE_2]: {
                    name: `圣诞精神`,
                    description: `我方全体获得「受到《光之祝福》效果时，触发『使我方【圣夜绮想　莎琳娜】获得1层《圣诞精神》(最多32层)』」\n每经过3回合时，触发「使自身获得『行动后，触发「清除自身《圣诞精神》所有层数」(1回合)』」\n自身《圣诞精神》层数≧20层时，开启「普攻时，触发『使我方全体造成触发技效果增加75%(1回合)』」\n自身《圣诞精神》层数=32层时，开启「必杀时，触发『使我方全体必杀技伤害增加37.5%(1回合)』」`
                },
                [SkillType.PASSIVE_3]: {
                    name: `不能放弃的坚持`,
                    description: `第1回合时，触发「使我方全体光属性治疗者、光属性妨碍者、自身当前必杀技CD减少3回合」(触发1次后清除)\n自身《圣诞精神》层数≧20层时，开启「普攻时，触发『使我方全体攻击者、守护者、妨碍者获得《风雪兼程》』」\n自身《圣诞精神》层数=32层时，开启「必杀时，触发『使我方全体攻击者、守护者、妨碍者获得《心愿送达》』」\n\n《风雪兼程》\n普攻时，触发「以自身攻击力11.3%对目标造成伤害」(1回合)\n\n《心愿送达》\n必杀时，追加「以自身攻击力37.5%对目标造成伤害」(1回合)`
                },
                [SkillType.GENERAL_1]: {
                    name: `攻击+`,
                    description: `使自身攻击力增加10%`
                },
                [SkillType.GENERAL_2]: {
                    name: `免疫沉默`,
                    description: `使自身免疫沉默`
                }
            },
            [Locale.en]: {
                [SkillType.SKILL_S]: {
                    name: `Blessing Blitz`,
                    description: `Increase the party's Damage Output by 13.5/15.75/18/20.25/22.5% for 1 turn and Damage Output by 3.38/3.94/6/6.75/11.25% (max 4/4/3/3/2 stacks), then increase the target's Damage Taken by 9/10.5/12/13.5/15% for 1 turn, Damage Taken by 2.25/2.63/4/4.5/7.5% (max 4/4/3/3/2 stacks), Damage Taken from Light attacks by 13.5/15.75/18/20.25/22.5% for 1 turn, and Damage Taken from Light attacks by 3.38/3.94/6/6.75/11.25% (max 4/4/3/3/2 stacks). CD:3`
                },
                [SkillType.SKILL_1]: {
                    name: `Blessing Blitz`,
                    description: `Increase the party's Damage Output by 13.5% for 1 turn and Damage Output by 3.38% (max 4 stacks), then increase the target's Damage Taken by 9% for 1 turn, Damage Taken by 2.25% (max 4 stacks), Damage Taken from Light attacks by 13.5% for 1 turn, and Damage Taken from Light attacks by 3.38% (max 4 stacks). CD:3`
                },
                [SkillType.SKILL_2]: {
                    name: `Blessing Blitz`,
                    description: `Increase the party's Damage Output by 15.75% for 1 turn and Damage Output by 3.94% (max 4 stacks), then increase the target's Damage Taken by 10.5% for 1 turn, Damage Taken by 2.63% (max 4 stacks), Damage Taken from Light attacks by 15.75% for 1 turn, and Damage Taken from Light attacks by 3.94% (max 4 stacks). CD:3`
                },
                [SkillType.SKILL_3]: {
                    name: `Blessing Blitz`,
                    description: `Increase the party's Damage Output by 18% for 1 turn and Damage Output by 6% (max 3 stacks), then increase the target's Damage Taken by 12% for 1 turn, Damage Taken by 4% (max 3 stacks), Damage Taken from Light attacks by 18% for 1 turn, and Damage Taken from Light attacks by 6% (max 3 stacks). CD:3`
                },
                [SkillType.SKILL_4]: {
                    name: `Blessing Blitz`,
                    description: `Increase the party's Damage Output by 20.25% for 1 turn and Damage Output by 6.75% (max 3 stacks), then increase the target's Damage Taken by 13.5% for 1 turn, Damage Taken by 4.5% (max 3 stacks), Damage Taken from Light attacks by 20.25% for 1 turn, and Damage Taken from Light attacks by 6.75% (max 3 stacks). CD:3`
                },
                [SkillType.SKILL_5]: {
                    name: `Blessing Blitz`,
                    description: `Increase the party's Damage Output by 22.5% for 1 turn and Damage Output by 11.25% (max 2 stacks), then increase the target's Damage Taken by 15% for 1 turn, Damage Taken by 7.5% (max 2 stacks), Damage Taken from Light attacks by 22.5% for 1 turn, and Damage Taken from Light attacks by 11.25% (max 2 stacks). CD:3`
                },
                [SkillType.ATTACK]: {
                    name: `Throwing Gift`,
                    description: `Increase the party's Attack Power for 30% of your Attack Power for 1 turn.`
                },
                [SkillType.LEADER]: {
                    name: `The Real Santa`,
                    description: `Increase the party's max HP by 60%.\nIncrease the party's Attack Power by 57.5%.\nGain yourself the following effect: When there are 3 or more Light allies in the party, activate "Holy Night Rush".\nAll allied Attackers gain the following effect: When there are characters of exactly 3 different positions in the party, activate "Born to Sleigh".\n\n"Holy Night Rush"\nOn the 1st turn, trigger the following effect: Decrease other Light allies' Ultimate Skill CD by 50 turns, gain yourself 32 stacks of "Christmas Spirit" (max 32 stacks). After performing an action, trigger the following effect for 1 turn: Remove all your "Christmas Spirit" stacks.\nAfter every 1 turn, trigger the following effect: Gain yourself 15 stacks of "Christmas Spirit" (max 32 stacks).\nOn Basic Attack, trigger the following effect: Increase the target's Damage Taken by 17.25% for 1 turn and Damage Taken from Light attacks by 25.87% for 1 turn.\nOn Ultimate Skill, trigger the following effect: Increase the target's Damage Taken by 34.5% for 1 turn and Damage Taken from Light attacks by 51.75% for 1 turn.\n\n"Born to Sleigh"\nIncrease Damage Output by 34.5%.\nIncrease Ultimate Skill Power by 14.37%.\nIncrease trigger ability effects by 43.13%.\nOn Basic Attack, trigger the following effect: Damage the target (12.9% Attack Power).\nOn Ultimate Skill, deal additional damage to the target (43.3% Attack Power).`
                },
                [SkillType.PASSIVE_1]: {
                    name: `Christmas Folk`,
                    description: `On Ultimate Skill, increase the party's Attack Power for 30% of your Attack Power for 1 turn, and the party gains "Light's Blessing".\nWhen affected by "Light's Blessing", trigger the following effect: Increase your Attack Power by 4.17% (max 12 stacks).`
                },
                [SkillType.PASSIVE_2]: {
                    name: `Christmas Spirit`,
                    description: `The party gains the following effect: When affected by "Light's Blessing", trigger the following effect: Allied [Holy Night Dream Salina] gains 1 stack of "Christmas Spirit" (max 32 stacks).\nAfter every 3 turns, trigger the following effect: Gain yourself the following effect for 1 turn: After performing an action, trigger the following effect: Remove all your "Christmas Spirit" stacks.\nWhen your "Christmas Spirit" stacks are ≥ 20, activate the following effect: On Basic Attack, trigger the following effect: Increase the party's trigger ability effects by 75% for 1 turn.\nWhen your "Christmas Spirit" stacks are = 32, activate the following effect: On Ultimate Skill, trigger the following effect: Increase the party's Ultimate Skill Power by 37.5% for 1 turn.`
                },
                [SkillType.PASSIVE_3]: {
                    name: `Unyielding Resolve`,
                    description: `On the 1st turn, trigger the following effect: Decrease the current Ultimate Skill CD of all allied Light Healers, Light Obstructors, and yourself by 3 turns (removes after triggering once).\nWhen your "Christmas Spirit" stacks are ≥ 20, activate the following effect: On Basic Attack, trigger the following effect: All allied Attackers, Defenders, and Obstructors gain "Through Wind and Snow".\nWhen your "Christmas Spirit" stacks are = 32, activate the following effect: On Ultimate Skill, trigger the following effect: All allied Attackers, Defenders, and Obstructors gain "Wishes Delivered".\n\n"Through Wind and Snow"\nOn Basic Attack, trigger the following effect for 1 turn: Damage the target (11.3% Attack Power).\n\n"Wishes Delivered"\nOn Ultimate Skill, deal additional damage to the target for 1 turn (37.5% Attack Power).`
                },
                [SkillType.GENERAL_1]: {
                    name: `Attack+`,
                    description: `Increase your Attack Power by 10%.`
                },
                [SkillType.GENERAL_2]: {
                    name: `Silence Immunity`,
                    description: `Gain yourself immunity to Silence.`
                }
            },
            [Locale.jp]: {
                [SkillType.SKILL_S]: {
                    name: `聖夜の祝福特攻`,
                    description: `味方全体の与えるダメージを13.5/15.75/18/20.25/22.5%増加させ(1ターン)、与えるダメージが3.38/3.94/6/6.75/11.25%増加し(最高4/4/3/3/2スタック)、ターゲットが受けるダメージを9/10.5/12/13.5/15%増加させ(1ターン)、受けるダメージを2.25/2.63/4/4.5/7.5%増加させ(最高4/4/3/3/2スタック)、受ける光属性ダメージを13.5/15.75/18/20.25/22.5%増加させ(1ターン)、受ける光属性ダメージを3.38/3.94/6/6.75/11.25%増加させる(最高4/4/3/3/2スタック) [CD:3]`
                },
                [SkillType.SKILL_1]: {
                    name: `聖夜の祝福特攻`,
                    description: `味方全体の与えるダメージを13.5%増加させ(1ターン)、与えるダメージが3.38%増加し(最高4スタック)、ターゲットが受けるダメージを9%増加させ(1ターン)、受けるダメージを2.25%増加させ(最高4スタック)、受ける光属性ダメージを13.5%増加させ(1ターン)、受ける光属性ダメージを3.38%増加させる(最高4スタック) [CD:3]`
                },
                [SkillType.SKILL_2]: {
                    name: `聖夜の祝福特攻`,
                    description: `味方全体の与えるダメージを15.75%増加させ(1ターン)、与えるダメージが3.94%増加し(最高4スタック)、ターゲットが受けるダメージを10.5%増加させ(1ターン)、受けるダメージを2.63%増加させ(最高4スタック)、受ける光属性ダメージを15.75%増加させ(1ターン)、受ける光属性ダメージを3.94%増加させる(最高4スタック) [CD:3]`
                },
                [SkillType.SKILL_3]: {
                    name: `聖夜の祝福特攻`,
                    description: `味方全体の与えるダメージを18%増加させ(1ターン)、与えるダメージが6%増加し(最高3スタック)、ターゲットが受けるダメージを12%増加させ(1ターン)、受けるダメージを4%増加させ(最高3スタック)、受ける光属性ダメージを18%増加させ(1ターン)、受ける光属性ダメージを6%増加させる(最高3スタック) [CD:3]`
                },
                [SkillType.SKILL_4]: {
                    name: `聖夜の祝福特攻`,
                    description: `味方全体の与えるダメージを20.25%増加させ(1ターン)、与えるダメージが6.75%増加し(最高3スタック)、ターゲットが受けるダメージを13.5%増加させ(1ターン)、受けるダメージを4.5%増加させ(最高3スタック)、受ける光属性ダメージを20.25%増加させ(1ターン)、受ける光属性ダメージを6.75%増加させる(最高3スタック) [CD:3]`
                },
                [SkillType.SKILL_5]: {
                    name: `聖夜の祝福特攻`,
                    description: `味方全体の与えるダメージを22.5%増加させ(1ターン)、与えるダメージが11.25%増加し(最高2スタック)、ターゲットが受けるダメージを15%増加させ(1ターン)、受けるダメージを7.5%増加させ(最高2スタック)、受ける光属性ダメージを22.5%増加させ(1ターン)、受ける光属性ダメージを11.25%増加させる(最高2スタック) [CD:3]`
                },
                [SkillType.ATTACK]: {
                    name: `プレゼント投擲`,
                    description: `自分の攻撃力の30％分味方全体の攻撃力を増加させる(1ターン)`
                },
                [SkillType.LEADER]: {
                    name: `真のサンタクロース`,
                    description: `味方全体の最大HPが60%増加する\n味方全体の攻撃力が57.5%増加する\n自分が「チーム内に3人以上の光属性キャラがいる時、《聖夜の疾走》を発動する」を獲得する\n味方全体のアタッカーが「味方にちょうど3種類のポジションキャラがいる時、《夜鹿死苦》を発動する」を獲得する\n\n《聖夜の疾走》\n1ターン目に「自分以外の味方全体の光属性キャラの必殺技CDが50ターン減少し、自分が《クリスマス精神》を32スタック獲得し(最高32スタック)、行動後、『自分の《クリスマス精神》のスタック数をすべて消す』を誘発する(1ターン)」を誘発する\n1ターン毎に「自分が《クリスマス精神》を15スタック獲得する(最高32スタック)」を誘発する\n通常攻撃時、「ターゲットが受けるダメージを17.25%増加させ(1ターン)、受ける光属性ダメージを25.87%増加させる(1ターン)」を誘発する\n必殺技攻撃時「ターゲットが受けるダメージを34.5%増加させ(1ターン)、受ける光属性ダメージを51.75%増加させる(1ターン)」を誘発する\n\n《夜鹿死苦》\n与えるダメージが34.5%増加する\n必殺技ダメージが14.37%増加する\n与える誘発スキル効果が43.13%増加する\n通常攻撃時「自分の12.9%の攻撃力でターゲットにダメージを与える」を誘発する\n必殺技攻撃時「自分の43.3%の攻撃力でターゲットにダメージを与える」を追加する`
                },
                [SkillType.PASSIVE_1]: {
                    name: `クリスマス族`,
                    description: `必殺技攻撃時「自分の攻撃力の30%分、味方全体の攻撃力を増加させ(1ターン)、味方全体が《光の祝福》の効果を獲得する」を追加する\n《光の祝福》の効果を受けた時、「自分の攻撃力を4.17%増加させる(最高12スタック)」を誘発する`
                },
                [SkillType.PASSIVE_2]: {
                    name: `クリスマス魂`,
                    description: `味方全体が「《光の祝福》の効果を受けた時『味方の【聖夜のきまぐれ　サリナ】が《クリスマス精神》を1スタック獲得する(最高32スタック)』を誘発する」を獲得する\n3ターン毎に「自分が『行動後、「自分の《クリスマス精神》のスタック数をすべて消す」を誘発する(1ターン)』を獲得する」を誘発する\n自分の《クリスマス精神》のスタック数が≧20の時「通常攻撃時『味方全体の与える誘発スキル効果が75%増加する(1ターン)』を誘発する」を発動する\n自分の《クリスマス精神》のスタック数が=32の時「必殺技攻撃時『味方全体の必殺技ダメージを37.5%増加させる(1ターン)』を誘発する」を発動する`
                },
                [SkillType.PASSIVE_3]: {
                    name: `諦められない意志`,
                    description: `1ターン目に「味方の光属性ヒーラー、光属性デバッファー、自分の現在の必殺技CDを3ターン減少させる」を誘発する(誘発1回後に解除)\n自分の《クリスマス精神》のスタック数が≧20の時、「通常攻撃時『味方全体のアタッカー、ガーディアン、デバッファーが《吹雪を越えて》を獲得する』を誘発する」を発動する\n自分が《クリスマス精神》のスタック数が=32の時、「必殺技攻撃時『味方全体のアタッカー、ガーディアン、デバッファーが《願いを届ける》を獲得する』を誘発する」を発動する\n\n《吹雪を越えて》\n通常攻撃時、「自分の11.3%の攻撃力でターゲットにダメージを与える」を誘発する(1ターン)\n\n《願いを届ける》\n必殺技攻撃時、「自分の37.5%の攻撃力でターゲットにダメージを与える」を追加する(1ターン)`
                },
                [SkillType.GENERAL_1]: {
                    name: `攻撃+`,
                    description: `自分の攻撃力を10%増加させる`
                },
                [SkillType.GENERAL_2]: {
                    name: `沈黙無効`,
                    description: `自分を沈黙無効にする`
                }
            },
            [Locale.kr]: {
                [SkillType.SKILL_S]: {
                    name: `성야의 축복 특공`,
                    description: `아군 전체의 가하는 데미지 13.5/15.75/18/20.25/22.5% 증가(1턴), 가하는 데미지 3.38/3.94/6/6.75/11.25% 증가(최대 4/4/3/3/2중첩), 타깃이 받는 데미지 9/10.5/12/13.5/15% 증가(1턴), 받는 데미지 2.25/2.63/4/4.5/7.5% 증가(최대 4/4/3/3/2중첩), 받는 광속성 데미지 13.5/15.75/18/20.25/22.5% 증가(1턴), 받는 광속성 데미지 3.38/3.94/6/6.75/11.25% 증가(최대 4/4/3/3/2중첩) [CD: 3]`
                },
                [SkillType.SKILL_1]: {
                    name: `성야의 축복 특공`,
                    description: `아군 전체의 가하는 데미지 13.5% 증가(1턴), 가하는 데미지 3.38% 증가(최대 4중첩), 타깃이 받는 데미지 9% 증가(1턴), 받는 데미지 2.25% 증가(최대 4중첩), 받는 광속성 데미지 13.5% 증가(1턴), 받는 광속성 데미지 3.38% 증가(최대 4중첩) [CD: 3]`
                },
                [SkillType.SKILL_2]: {
                    name: `성야의 축복 특공`,
                    description: `아군 전체의 가하는 데미지 15.75% 증가(1턴), 가하는 데미지 3.94% 증가(최대 4중첩), 타깃이 받는 데미지 10.5% 증가(1턴), 받는 데미지 2.63% 증가(최대 4중첩), 받는 광속성 데미지 15.75% 증가(1턴), 받는 광속성 데미지 3.94% 증가(최대 4중첩) [CD: 3]`
                },
                [SkillType.SKILL_3]: {
                    name: `성야의 축복 특공`,
                    description: `아군 전체의 가하는 데미지 18% 증가(1턴), 가하는 데미지 6% 증가(최대 3중첩), 타깃이 받는 데미지 12% 증가(1턴), 받는 데미지 4% 증가(최대 3중첩), 받는 광속성 데미지 18% 증가(1턴), 받는 광속성 데미지 6% 증가(최대 3중첩) [CD: 3]`
                },
                [SkillType.SKILL_4]: {
                    name: `성야의 축복 특공`,
                    description: `아군 전체의 가하는 데미지 20.25% 증가(1턴), 가하는 데미지 6.75% 증가(최대 3중첩), 타깃이 받는 데미지 13.5% 증가(1턴), 받는 데미지 4.5% 증가(최대 3중첩), 받는 광속성 데미지 20.25% 증가(1턴), 받는 광속성 데미지 6.75% 증가(최대 3중첩) [CD: 3]`
                },
                [SkillType.SKILL_5]: {
                    name: `성야의 축복 특공`,
                    description: `아군 전체의 가하는 데미지 22.5% 증가(1턴), 가하는 데미지 11.25% 증가(최대 2중첩), 타깃이 받는 데미지 15% 증가(1턴), 받는 데미지 7.5% 증가(최대 2중첩), 받는 광속성 데미지 22.5% 증가(1턴), 받는 광속성 데미지 11.25% 증가(최대 2중첩) [CD: 3]`
                },
                [SkillType.ATTACK]: {
                    name: `선물 투척`,
                    description: `자신의 공격 데미지의 30%만큼 아군 전체의 공격 데미지 증가(1턴)`
                },
                [SkillType.LEADER]: {
                    name: `진정한 산타클로스`,
                    description: `아군 전체의 최대 HP 60% 증가\n아군 전체의 공격 데미지 57.5% 증가\n자신은 「팀에 광속성 캐릭터가 3명 이상일 경우, 『《성야의 질주》』 활성화」 획득\n아군 전체 딜러는 「팀에 3종 위치의 캐릭터가 편성되어 있을 경우, 『《순록 잘 부탁한다》』 활성화」 획득\n\n《성야의 질주》\n첫 번째 턴 시작 시 「자신을 제외한 아군 전체 광속성 캐릭터의 궁극기 CD 50턴 감소, 자신은 32중첩의《크리스마스 스피릿》 획득(최대 32중첩), 행동 후 『자신의 모든 《크리스마스 스피릿》 중첩수 제거』 트리거(1턴)」 트리거\n매 1턴 종료 시 「자신은 《크리스마스 스피릿》 15중첩 획득(최대 32중첩)」 트리거\n일반 공격 시 「타깃에게 받는 데미지 17.25% 증가(1턴), 받는 광속성 데미지 25.87% 증가(1턴) 부여」 트리거\n궁극기 발동 시 「타깃에게 받는 데미지 34.5% 증가(1턴), 받는 광속성 데미지 51.75% 증가(1턴) 부여」 트리거\n\n《순록 잘 부탁한다》\n가하는 데미지 34.5% 증가\n궁극기 데미지 14.37% 증가\n가하는 트리거 스킬 효과 43.13% 증가\n일반 공격 시 「자신의 공격 데미지의 12.9%만큼 타깃에게 데미지」 트리거\n궁극기 발동 시 「자신의 공격 데미지의 43.3%만큼 타깃에게 데미지」 추가`
                },
                [SkillType.PASSIVE_1]: {
                    name: `크리스마스족`,
                    description: `궁극기 발동 시 「자신의 공격 데미지의 30%만큼 아군 전체의 공격 데미지 증가(1턴), 아군 전체는 《빛의 축복》 효과 획득」 추가\n《빛의 축복》 효과를 받을 시 「자신의 공격 데미지 4.17% 증가(최대 12중첩)」 트리거`
                },
                [SkillType.PASSIVE_2]: {
                    name: `크리스마스 스피릿`,
                    description: `아군 전체가 「《빛의 축복》 효과를 받을 시, 『아군 【성야의 랩소디 셀리나】는 《크리스마스 스피릿》 1중첩 획득(최대 32중첩)』 트리거」 획득\n3턴마다 「자신은 『행동 후 「자신의 모든 《크리스마스 스피릿》 중첩수 제거」 트리거(1턴)』 획득」 트리거\n자신의 《크리스마스 스피릿》  중첩수≧20일 경우, 「일반 공격 시 『아군 전체의 트리거 스킬 효과가 75% 증가(1턴) 획득』 트리거」 활성화\n자신의 《크리스마스 스피릿》 중첩수=32일 경우, 「궁극기 발동 시 『아군 전체의 궁극기 데미지가 37.5% 증가(1턴) 획득』 트리거」 활성화`
                },
                [SkillType.PASSIVE_3]: {
                    name: `포기할 수 없는 집념`,
                    description: `첫 번째 턴 시작 시 「아군 전체 광속성 힐러, 광속성 디스럽터, 자신의 현재 궁극기 CD 3턴 감소」 트리거(1회 트리거 후 제거) \n자신의 《크리스마스 스피릿》 중첩수가 20≧일 경우, 「일반 공격 시 『아군 전체 딜러, 탱커, 디스럽터가 《눈보라 질주》 획득』 트리거」 활성화\n자신의 《크리스마스 스피릿》 중첩수가 32=일 경우, 「궁극기 발동 시 『아군 전체 딜러, 탱커, 디스럽터가 《소원 배달》 획득』 트리거」 활성화\n\n《눈보라 질주》\n일반 공격 시 「자신의 공격 데미지의 11.3%만큼 타깃에게 데미지」 트리거(1턴)\n\n《소원 배달》\n궁극기 발동 시 「자신의 공격 데미지의 37.5%만큼 타깃에게 데미지」 추가(1턴)`
                },
                [SkillType.GENERAL_1]: {
                    name: `공격+`,
                    description: `자신의 공격 데미지 10% 증가`
                },
                [SkillType.GENERAL_2]: {
                    name: `침묵 면역`,
                    description: `자신에게 침묵 면역 부여`
                }
            }
        }
    }
];
