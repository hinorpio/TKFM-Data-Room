import { Locale, SkillType } from '@/plugins/utils/enums';
import { SkillSet } from '@/interface/unit/skillset';

export const SkillSet_10221: SkillSet[] =  [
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
                    name: `鞭策壞學生的魔法`,
                    description: `使我方全體攻擊力增加21.78/25.4/29.04/32.67/36.3%(1回合)，並使目標受到闇屬性傷害增加13.08/15.26/17.44/19.62/21.8%(1回合)、受到傷害增加0/0/11.6/13.05/14.5%(1回合)，再以自身攻擊力20%使我方全體攻擊力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_1]: {
                    name: `鞭策壞學生的魔法`,
                    description: `使我方全體攻擊力增加21.78%(1回合)，並使目標受到闇屬性傷害增加13.08%(1回合)，再以自身攻擊力20%使我方全體攻擊力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_2]: {
                    name: `鞭策壞學生的魔法`,
                    description: `使我方全體攻擊力增加25.4%(1回合)，並使目標受到闇屬性傷害增加15.26%(1回合)，再以自身攻擊力20%使我方全體攻擊力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_3]: {
                    name: `鞭策壞學生的魔法`,
                    description: `使我方全體攻擊力增加29.04%(1回合)，並使目標受到闇屬性傷害增加17.44%(1回合)、受到傷害增加11.6%(1回合)，再以自身攻擊力20%使我方全體攻擊力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_4]: {
                    name: `鞭策壞學生的魔法`,
                    description: `使我方全體攻擊力增加32.67%(1回合)，並使目標受到闇屬性傷害增加19.62%(1回合)、受到傷害增加13.05%(1回合)，再以自身攻擊力20%使我方全體攻擊力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_5]: {
                    name: `鞭策壞學生的魔法`,
                    description: `使我方全體攻擊力增加36.3%(1回合)，並使目標受到闇屬性傷害增加21.8%(1回合)、受到傷害增加14.5%(1回合)，再以自身攻擊力20%使我方全體攻擊力增加(1回合)。CD:1`
                },
                [SkillType.ATTACK]: {
                    name: `嘗試賣弄性感`,
                    description: `以自身攻擊力20%使我方全體攻擊力增加(1回合)`
                },
                [SkillType.LEADER]: {
                    name: `就說老身不是馴鹿了`,
                    description: `我方全體最大HP增加70%\n我方全體攻擊力增加82.5%、受到被剋制屬性傷害減少5%、防禦減傷效果增加5%\n我方全體獲得「我方隊伍攻擊者有1人以上時，開啟『造成傷害減少500%』」(負面效果)\n自身獲得｢我方隊伍守護者有2人以上時，開啟『《穿著色情的馴鹿》』｣\n自身以外我方全體獲得「我方隊伍守護者有2人以上時，開啟『攻擊時，觸發「《馴鹿老師的補課時間》」』｣\n\n《穿著色情的馴鹿》\n造成傷害增加49.5%\n造成觸發技效果增加330%\n攻擊時，觸發「以自身攻擊力24.7%對目標造成傷害」\n\n《馴鹿老師的補課時間》\n以自身攻擊力12.5%使我方【性夜銀輝　白】攻擊力增加(1回合)\n使目標受到闇屬性傷害增加12.38%(1回合)\n使目標受到傷害增加8.25%(1回合)\n以自身攻擊力24.7%對目標造成傷害`
                },
                [SkillType.PASSIVE_1]: {
                    name: `總要敬老尊賢吧`,
                    description: `自身以外我方全體獲得「攻擊時，觸發『使我方【性夜銀輝　白】獲得1層《知識的力量》(最多4層)』」\n攻擊時，根據自身《知識的力量》層數，觸發「以自身攻擊力40%對目標造成傷害」\n行動後，觸發「清除自身《知識的力量》的所有層數」\n防禦時，觸發「使自身獲得嘲諷(1回合)」`
                },
                [SkillType.PASSIVE_2]: {
                    name: `妳剛剛說…老女人？`,
                    description: `普攻時，根據自身《知識的力量》層數，觸發「使我方全體受到傷害減少2.5%(1回合)」\n必殺時，根據自身《知識的力量》層數，觸發「使我方全體造成傷害增加5.45%(1回合)」\n防禦時，根據自身《知識的力量》層數，觸發「使自身受到傷害減少5%(1回合)」`
                },
                [SkillType.PASSIVE_3]: {
                    name: `聖夜的祝福`,
                    description: `第1回合時，觸發「使自身當前必殺技CD減少1回合」(觸發1次後清除)\n我方全體受到被剋制屬性傷害減少5%、防禦減傷效果增加5%\n必殺時，追加「使我方全體獲得《闇之祝福》」\n我方全體闇屬性角色獲得「受到《闇之祝福》效果時，觸發『使自身造成觸發技效果增加7.25%(最多10層)』」\n自身《知識的力量》≧3層時，開啟「攻擊時，觸發『《強迫補課的魔法》』」\n\n《強迫補課的魔法》\n以自身攻擊力10.9%對目標造成傷害\n使自身以外我方全體闇屬性攻擊者、闇屬性妨礙者獲得「攻擊時，觸發『以自身攻擊力10.9%對目標造成傷害』」(1回合)`
                },
                [SkillType.GENERAL_1]: {
                    name: `觸發+`,
                    description: `使自身造成觸發技效果增加20%`
                },
                [SkillType.GENERAL_2]: {
                    name: `免疫睡眠`,
                    description: `使自身免疫睡眠`
                }
            },
            [Locale.sc]: {
                [SkillType.SKILL_S]: {
                    name: `鞭策坏学生的魔法`,
                    description: `使我方全体攻击力增加21.78/25.4/29.04/32.67/36.3%(1回合)，并使目标受到闇属性伤害增加13.08/15.26/17.44/19.62/21.8%(1回合)、受到伤害增加0/0/11.6/13.05/14.5%(1回合)，再以自身攻击力20%使我方全体攻击力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_1]: {
                    name: `鞭策坏学生的魔法`,
                    description: `使我方全体攻击力增加21.78%(1回合)，并使目标受到闇属性伤害增加13.08%(1回合)，再以自身攻击力20%使我方全体攻击力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_2]: {
                    name: `鞭策坏学生的魔法`,
                    description: `使我方全体攻击力增加25.4%(1回合)，并使目标受到闇属性伤害增加15.26%(1回合)，再以自身攻击力20%使我方全体攻击力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_3]: {
                    name: `鞭策坏学生的魔法`,
                    description: `使我方全体攻击力增加29.04%(1回合)，并使目标受到闇属性伤害增加17.44%(1回合)、受到伤害增加11.6%(1回合)，再以自身攻击力20%使我方全体攻击力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_4]: {
                    name: `鞭策坏学生的魔法`,
                    description: `使我方全体攻击力增加32.67%(1回合)，并使目标受到闇属性伤害增加19.62%(1回合)、受到伤害增加13.05%(1回合)，再以自身攻击力20%使我方全体攻击力增加(1回合)。CD:1`
                },
                [SkillType.SKILL_5]: {
                    name: `鞭策坏学生的魔法`,
                    description: `使我方全体攻击力增加36.3%(1回合)，并使目标受到闇属性伤害增加21.8%(1回合)、受到伤害增加14.5%(1回合)，再以自身攻击力20%使我方全体攻击力增加(1回合)。CD:1`
                },
                [SkillType.ATTACK]: {
                    name: `尝试卖弄性感`,
                    description: `以自身攻击力20%使我方全体攻击力增加(1回合)`
                },
                [SkillType.LEADER]: {
                    name: `就说老身不是驯鹿了`,
                    description: `我方全体最大HP增加70%\n我方全体攻击力增加82.5%、受到被剋制属性伤害减少5%、防禦减伤效果增加5%\n我方全体获得「我方队伍攻击者有1人以上时，开启『造成伤害减少500%』」(负面效果)\n自身获得｢我方队伍守护者有2人以上时，开启『《穿着色情的驯鹿》』｣\n自身以外我方全体获得「我方队伍守护者有2人以上时，开启『攻击时，触发「《驯鹿老师的补课时间》」』｣\n\n《穿着色情的驯鹿》\n造成伤害增加49.5%\n造成触发技效果增加330%\n攻击时，触发「以自身攻击力24.7%对目标造成伤害」\n\n《驯鹿老师的补课时间》\n以自身攻击力12.5%使我方【性夜银辉　白】攻击力增加(1回合)\n使目标受到闇属性伤害增加12.38%(1回合)\n使目标受到伤害增加8.25%(1回合)\n以自身攻击力24.7%对目标造成伤害`
                },
                [SkillType.PASSIVE_1]: {
                    name: `总要敬老尊贤吧`,
                    description: `自身以外我方全体获得「攻击时，触发『使我方【性夜银辉　白】获得1层《知识的力量》(最多4层)』」\n攻击时，根据自身《知识的力量》层数，触发「以自身攻击力40%对目标造成伤害」\n行动后，触发「清除自身《知识的力量》的所有层数」\n防禦时，触发「使自身获得嘲讽(1回合)」`
                },
                [SkillType.PASSIVE_2]: {
                    name: `妳刚刚说…老女人？`,
                    description: `普攻时，根据自身《知识的力量》层数，触发「使我方全体受到伤害减少2.5%(1回合)」\n必杀时，根据自身《知识的力量》层数，触发「使我方全体造成伤害增加5.45%(1回合)」\n防禦时，根据自身《知识的力量》层数，触发「使自身受到伤害减少5%(1回合)」`
                },
                [SkillType.PASSIVE_3]: {
                    name: `圣夜的祝福`,
                    description: `第1回合时，触发「使自身当前必杀技CD减少1回合」(触发1次后清除)\n我方全体受到被剋制属性伤害减少5%、防禦减伤效果增加5%\n必杀时，追加「使我方全体获得《闇之祝福》」\n我方全体闇属性角色获得「受到《闇之祝福》效果时，触发『使自身造成触发技效果增加7.25%(最多10层)』」\n自身《知识的力量》≧3层时，开启「攻击时，触发『《强迫补课的魔法》』」\n\n《强迫补课的魔法》\n以自身攻击力10.9%对目标造成伤害\n使自身以外我方全体闇属性攻击者、闇属性妨碍者获得「攻击时，触发『以自身攻击力10.9%对目标造成伤害』」(1回合)`
                },
                [SkillType.GENERAL_1]: {
                    name: `触发+`,
                    description: `使自身造成触发技效果增加20%`
                },
                [SkillType.GENERAL_2]: {
                    name: `免疫睡眠`,
                    description: `使自身免疫睡眠`
                }
            },
            [Locale.en]: {
                [SkillType.SKILL_S]: {
                    name: `Naughty Student Spell`,
                    description: `Increase the party's Attack Power by 21.78/25.4/29.04/32.67/36.3% for 1 turn, increase the target's Damage Taken from Dark attacks by 13.08/15.26/17.44/19.62/21.8% for 1 turn and Damage Taken by 0/0/11.6/13.05/14.5% for 1 turn, then increase the party's Attack Power for 20% of your Attack Power for 1 turn. CD:1`
                },
                [SkillType.SKILL_1]: {
                    name: `Naughty Student Spell`,
                    description: `Increase the party's Attack Power by 21.78% for 1 turn, increase the target's Damage Taken from Dark attacks by 13.08% for 1 turn, then increase the party's Attack Power for 20% of your Attack Power for 1 turn. CD:1`
                },
                [SkillType.SKILL_2]: {
                    name: `Naughty Student Spell`,
                    description: `Increase the party's Attack Power by 25.4% for 1 turn, increase the target's Damage Taken from Dark attacks by 15.26% for 1 turn, then increase the party's Attack Power for 20% of your Attack Power for 1 turn. CD:1`
                },
                [SkillType.SKILL_3]: {
                    name: `Naughty Student Spell`,
                    description: `Increase the party's Attack Power by 29.04% for 1 turn, increase the target's Damage Taken from Dark attacks by 17.44% for 1 turn and Damage Taken by 11.6% for 1 turn, then increase the party's Attack Power for 20% of your Attack Power for 1 turn. CD:1`
                },
                [SkillType.SKILL_4]: {
                    name: `Naughty Student Spell`,
                    description: `Increase the party's Attack Power by 32.67% for 1 turn, increase the target's Damage Taken from Dark attacks by 19.62% for 1 turn and Damage Taken by 13.05% for 1 turn, then increase the party's Attack Power for 20% of your Attack Power for 1 turn. CD:1`
                },
                [SkillType.SKILL_5]: {
                    name: `Naughty Student Spell`,
                    description: `Increase the party's Attack Power by 36.3% for 1 turn, increase the target's Damage Taken from Dark attacks by 21.8% for 1 turn and Damage Taken by 14.5% for 1 turn, then increase the party's Attack Power for 20% of your Attack Power for 1 turn. CD:1`
                },
                [SkillType.ATTACK]: {
                    name: `Trying to Be Sexy`,
                    description: `Increase the party's Attack Power for 20% of your Attack Power for 1 turn.`
                },
                [SkillType.LEADER]: {
                    name: `I'm Not a Reindeer!`,
                    description: `Increase the party's max HP by 70%.\nIncrease the party's Attack Power by 82.5%, decrease Damage Taken from their weak attribute by 5%, and increase Damage Reduction effects by 5%.\nThe party gains the following effect: When there is 1 or more Attacker in the party, activate "Decrease Damage Output by 500%" (debuff).\nGain yourself the following effect: When there are 2 or more Defenders in the party, activate "Risqué Reindeer".\nOther allies gain the following effect: When there are 2 or more Defenders in the party, activate the following effect: On Attack, trigger "Reindeer's Private Lesson".\n\n"Risqué Reindeer"\nIncrease Damage Output by 49.5%.\nIncrease trigger ability effects by 330%.\nOn Attack, trigger the following effect: Damage the target (24.7% Attack Power).\n\n"Reindeer's Private Lesson"\nIncrease allied [Sexmas Silverglow Shiro]'s Attack Power by 12.5% of your Attack Power for 1 turn.\nIncrease the target's Damage Taken from Dark attacks by 12.38% for 1 turn.\nIncrease the target's Damage Taken by 8.25% for 1 turn.\nDamage the target (24.7% Attack Power).`
                },
                [SkillType.PASSIVE_1]: {
                    name: `Respect Your Elders!`,
                    description: `Other allies gain the following effect: On Attack, trigger the following effect: Allied [Sexmas Silverglow Shiro] gains 1 stack of "Power of Knowledge" (max 4 stacks).\nOn Attack, based on your "Power of Knowledge" stacks, trigger the following effect: Damage the target (40% Attack Power).\nAfter performing an action, trigger the following effect: Remove all your "Power of Knowledge" stacks.\nWhen in Guard Stance, trigger the following effect: Gain yourself Taunt for 1 turn.`
                },
                [SkillType.PASSIVE_2]: {
                    name: `Did You Say... Old Lady?`,
                    description: `On Basic Attack, based on your "Power of Knowledge" stacks, trigger the following effect: Decrease the party's Damage Taken by 2.5% for 1 turn.\nOn Ultimate Skill, based on your "Power of Knowledge" stacks, trigger the following effect: Increase the party's Damage Output by 5.45% for 1 turn.\nWhen in Guard Stance, based on your "Power of Knowledge" stacks, trigger the following effect: Decrease your Damage Taken by 5% for 1 turn.`
                },
                [SkillType.PASSIVE_3]: {
                    name: `Holy Night Blessing`,
                    description: `On the 1st turn, trigger the following effect: Decrease your current Ultimate Skill CD by 1 turn (removes after triggering once).\nDecrease the party's Damage Taken from their weak attribute by 5% and increase Damage Reduction effects by 5%.\nOn Ultimate Skill, the party gains "Dark's Blessing".\nAll Dark allies gain the following effect: When affected by "Dark's Blessing", trigger the following effect: Increase your trigger ability effects by 7.25% (max 10 stacks).\nWhen your "Power of Knowledge" stacks are ≥ 3, activate the following effect: On Attack, trigger "Forced Lesson Spell".\n\n"Forced Lesson Spell"\nDamage the target (10.9% Attack Power).\nOther allied Dark Attackers and Dark Obstructors gain the following effect for 1 turn: On Attack, trigger the following effect: Damage the target (10.9% Attack Power).`
                },
                [SkillType.GENERAL_1]: {
                    name: `Trigger+`,
                    description: `Increase your trigger ability effects by 20%.`
                },
                [SkillType.GENERAL_2]: {
                    name: `Sleep Immunity`,
                    description: `Gain yourself immunity to Sleep.`
                }
            },
            [Locale.jp]: {
                [SkillType.SKILL_S]: {
                    name: `悪い生徒をこらしめる魔法`,
                    description: `味方全体の攻撃力を21.78/25.4/29.04/32.67/36.3%増加させ(1ターン)、ターゲットが受ける闇属性ダメージを13.08/15.26/17.44/19.62/21.8%増加させ(1ターン)、受けるダメージを0/0/11.6/13.05/14.5%増加させ(1ターン)、自分の攻撃力の20％分味方全体の攻撃力を増加させる(1ターン)［CD:1］`
                },
                [SkillType.SKILL_1]: {
                    name: `悪い生徒をこらしめる魔法`,
                    description: `味方全体の攻撃力を21.78%増加させ(1ターン)、ターゲットが受ける闇属性ダメージを13.08%増加させ(1ターン)、自分の攻撃力の20％分味方全体の攻撃力を増加させる(1ターン)［CD:1］`
                },
                [SkillType.SKILL_2]: {
                    name: `悪い生徒をこらしめる魔法`,
                    description: `味方全体の攻撃力を25.4%増加させ(1ターン)、ターゲットが受ける闇属性ダメージを15.26%増加させ(1ターン)、自分の攻撃力の20％分味方全体の攻撃力を増加させる(1ターン)［CD:1］`
                },
                [SkillType.SKILL_3]: {
                    name: `悪い生徒をこらしめる魔法`,
                    description: `味方全体の攻撃力を29.04%増加させ(1ターン)、ターゲットが受ける闇属性ダメージを17.44%増加させ(1ターン)、受けるダメージを11.6%増加させ(1ターン)、自分の攻撃力の20％分味方全体の攻撃力を増加させる(1ターン)［CD:1］`
                },
                [SkillType.SKILL_4]: {
                    name: `悪い生徒をこらしめる魔法`,
                    description: `味方全体の攻撃力を32.67%増加させ(1ターン)、ターゲットが受ける闇属性ダメージを19.62%増加させ(1ターン)、受けるダメージを13.05%増加させ(1ターン)、自分の攻撃力の20％分味方全体の攻撃力を増加させる(1ターン)［CD:1］`
                },
                [SkillType.SKILL_5]: {
                    name: `悪い生徒をこらしめる魔法`,
                    description: `味方全体の攻撃力を36.3%増加させ(1ターン)、ターゲットが受ける闇属性ダメージを21.8%増加させ(1ターン)、受けるダメージを14.5%増加させ(1ターン)、自分の攻撃力の20％分味方全体の攻撃力を増加させる(1ターン)［CD:1］`
                },
                [SkillType.ATTACK]: {
                    name: `お色気アピール`,
                    description: `自分の攻撃力の20%分味方全体の攻撃力を増加させる(1ターン)`
                },
                [SkillType.LEADER]: {
                    name: `だからトナカイじゃありませんって`,
                    description: `味方全体の最大HPが70%増加する\n味方全体の攻撃力が82.5%増加し、受ける属性相性ダメージが5%減少し、防御によるダメージ減少効果が5%増加する\n味方全体が「チーム内に1人以上のアタッカーがいる時『与えるダメージが500%減少する』を発動する」を獲得する(デバフ効果)\n自分が「チーム内に2人以上のガーディアンがいる時《えっちな格好のトナカイ》を発動する」を獲得する\n自分以外の味方全体が「チーム内に2人以上のガーディアンがいる時『攻撃時《トナカイ先生の居残り授業》を誘発する』を発動する」を獲得する\n\n《えっちな格好のトナカイ》\n与えるダメージが49.5%増加する\n与える誘発スキル効果が330%増加する\n攻撃時「自分の24.7%の攻撃力でターゲットにダメージを与える」を誘発する\n\n《トナカイ先生の居残り授業》 \n自分の攻撃力の12.5％分、味方の【性夜のプラチナ　ハク】の攻擊力を增加させる(1ターン)\nターゲットが受ける闇属性ダメージを12.38%増加させる(1ターン)\nターゲットが受けるダメージを8.25%増加させる(1ターン)\n自分の24.7%の攻撃力でターゲットにダメージを与える`
                },
                [SkillType.PASSIVE_1]: {
                    name: `年長者は敬うものです`,
                    description: `自分以外の味方全体が「攻撃時『味方の【性夜のプラチナ　ハク】が《知識の力》を1スタック獲得する(最高4スタック)』を誘発する」を獲得する\n攻撃時、自分の《知識の力》のスタック数に応じて「自分の攻撃力の40%分ターゲットにダメージを与える」を誘発する\n行動後、「自分の《知識の力》のスタックを全て消す」を誘発する\n防御時、「自分が挑発を獲得する(1ターン)」を誘発する`
                },
                [SkillType.PASSIVE_2]: {
                    name: `今……年増って言いました？`,
                    description: `通常攻撃時、自分の《知識の力》スタック数に応じて「味方全体が受けるダメージを2.5%減少させる(1ターン)」を誘発する\n必殺技攻撃時、自分の《知識の力》スタック数に応じて「味方全体の与えるダメージを5.45%増加させる(1ターン)」を誘発する\n防御時、自分の《知識の力》スタック数に応じて「自分が受けるダメージを5%減少させる(1ターン)」を誘発する`
                },
                [SkillType.PASSIVE_3]: {
                    name: `聖夜の祝福`,
                    description: `1ターン目に、「自分の現在の必殺技CDを1ターン減少させる」を誘発する(誘発1回後に解除)\n味方全体が受ける属性相性ダメージが5%減少し、防御によるダメージ減少効果が5%増加する\n必殺技攻撃時「味方全体が《闇の祝福》を獲得する」を追加する\n味方の闇属性キャラが「《闇の祝福》の効果を受けた時、『自分が与える誘発スキル効果が7.25%増加する(最高10スタック)』を誘発する」を獲得する\n自分の《知識の力》のスタック数が≧3の時、「攻撃時《強制居残り魔法》を誘発する」を発動する\n\n《強制居残り魔法》\n自分の10.9%の攻撃力でターゲットにダメージを与える\n自分以外の味方の闇属性アタッカー、闇属性デバッファーが「攻撃時『自分の10.9%の攻撃力でターゲットにダメージを与える』を誘発する」を獲得する(1ターン)`
                },
                [SkillType.GENERAL_1]: {
                    name: `誘発+`,
                    description: `自分の誘発スキル効果を20%増加させる`
                },
                [SkillType.GENERAL_2]: {
                    name: `睡眠無効`,
                    description: `自分を睡眠無効にする`
                }
            },
            [Locale.kr]: {
                [SkillType.SKILL_S]: {
                    name: `불량 학생 훈육 마법`,
                    description: `아군 전체의 공격 데미지 21.78/25.4/29.04/32.67/36.3% 증가(1턴), 타깃이 받는 암속성 데미지 13.08/15.26/17.44/19.62/21.8% 증가(1턴), 받는 데미지 0/0/11.6/13.05/14.5% 증가(1턴), 다시 자신의 공격 데미지의 20%만큼 아군 전체의 공격 데미지 증가(1턴) [CD: 1]`
                },
                [SkillType.SKILL_1]: {
                    name: `불량 학생 훈육 마법`,
                    description: `아군 전체의 공격 데미지 21.78% 증가(1턴), 타깃이 받는 암속성 데미지 13.08% 증가(1턴), 다시 자신의 공격 데미지의 20%만큼 아군 전체의 공격 데미지 증가(1턴) [CD: 1]`
                },
                [SkillType.SKILL_2]: {
                    name: `불량 학생 훈육 마법`,
                    description: `아군 전체의 공격 데미지 25.4% 증가(1턴), 타깃이 받는 암속성 데미지 15.26% 증가(1턴), 다시 자신의 공격 데미지의 20%만큼 아군 전체의 공격 데미지 증가(1턴) [CD: 1]`
                },
                [SkillType.SKILL_3]: {
                    name: `불량 학생 훈육 마법`,
                    description: `아군 전체의 공격 데미지 29.04% 증가(1턴), 타깃이 받는 암속성 데미지 17.44% 증가(1턴), 받는 데미지 11.6% 증가(1턴), 다시 자신의 공격 데미지의 20%만큼 아군 전체의 공격 데미지 증가(1턴) [CD: 1]`
                },
                [SkillType.SKILL_4]: {
                    name: `불량 학생 훈육 마법`,
                    description: `아군 전체의 공격 데미지 32.67% 증가(1턴), 타깃이 받는 암속성 데미지 19.62% 증가(1턴), 받는 데미지 13.05% 증가(1턴), 다시 자신의 공격 데미지의 20%만큼 아군 전체의 공격 데미지 증가(1턴) [CD: 1]`
                },
                [SkillType.SKILL_5]: {
                    name: `불량 학생 훈육 마법`,
                    description: `아군 전체의 공격 데미지 36.3% 증가(1턴), 타깃이 받는 암속성 데미지 21.8% 증가(1턴), 받는 데미지 14.5% 증가(1턴), 다시 자신의 공격 데미지의 20%만큼 아군 전체의 공격 데미지 증가(1턴) [CD: 1]`
                },
                [SkillType.ATTACK]: {
                    name: `섹시함 뽐내기`,
                    description: `자신의 공격 데미지 20%만큼 아군 전체의 공격 데미지 증가(1턴)`
                },
                [SkillType.LEADER]: {
                    name: `전 순록이 아니라니까요`,
                    description: `아군 전체의 최대 HP 70% 증가 \n아군 전체의 공격 데미지 82.5% 증가, 받는 약점 속성 데미지 5% 감소, 방어 경감 효과 5% 증가 \n아군 전체는 「아군 팀에 딜러가 1명 이상 있을 경우 『가하는 데미지 500% 감소』 활성화」 획득(디버프 효과) \n자신은 ｢아군 팀에 탱커가 2명 이상 있을 경우 『《야한 옷을 입은 순록》』 활성화｣ 획득 \n자신을 제외한 아군 전체는 「아군 팀에 탱커가 2명 이상 있을 경우 『공격 시 「《순록 선생님의 보충 수업 시간》」 트리거』 활성화｣ 획득 \n\n《야한 옷을 입은 순록》 \n가하는 데미지 49.5% 증가 \n가하는 트리거 스킬 효과 330% 증가\n공격 시 「자신의 공격 데미지의 24.7%만큼 타깃에게 데미지」 트리거 \n\n《순록 선생님의 보충 수업 시간》 \n자신의 공격 데미지의 12.5%만큼 아군 【성야의 은휘 하쿠】의 공격 데미지 증가(1턴) \n타깃이 받는 암속성 데미지 12.38% 증가(1턴) \n타깃이 받는 데미지 8.25% 증가(1턴) \n자신의 공격 데미지의 24.7%만큼 타깃에게 데미지`
                },
                [SkillType.PASSIVE_1]: {
                    name: `늘 현자를 공경하세요`,
                    description: `자신을 제외한 아군 전체는 「공격 시 『아군 【성야의 은휘 하쿠】는 1중첩의 《지식의 힘》 획득(최대 4중첩)』 트리거」 획득\n공격 시 자신의 《지식의 힘》 중첩수에 따라 「자신의 공격 데미지의 40%만큼 타깃에게 데미지」 트리거\n행동 후 「자신의 모든 《지식의 힘》 중첩수 제거」 트리거\n방어 시 「자신은 도발 획득(1턴)」 트리거`
                },
                [SkillType.PASSIVE_2]: {
                    name: `방금... 늙은 여자라고 했습니까?`,
                    description: `일반 공격 시 자신의 《지식의 힘》 중첩수에 따라 「아군 전체가 받는 데미지 2.5% 감소(1턴)」 트리거\n궁극기 발동 시 자신의 《지식의 힘》 중첩수에 따라 「아군 전체의 가하는 데미지 5.45% 증가(1턴)」 트리거\n방어 시 자신의 《지식의 힘》 중첩수에 따라 「자신이 받는 데미지 5% 감소(1턴)」 트리거`
                },
                [SkillType.PASSIVE_3]: {
                    name: `성야의 축복`,
                    description: `첫 번째 턴 시작 시 「자신의 현재 궁극기 CD 1턴 감소」 트리거(1회 트리거 후 제거)\n아군 전체가 받는 약점 속성 데미지 5% 감소, 방어 경감 효과 5% 증가\n궁극기 발동 시 「아군 전체는 《어둠의 축복》 획득」 추가\n아군 암속성 캐릭터는 「《어둠의 축복》 효과를 받을 시 『자신이 가하는 트리거 스킬 효과 7.25% 증가(최대 10중첩)』 트리거」 획득\n자신의 《지식의 힘》 중첩수≧3일 경우 「공격 시 『《강제 보충 수업 마법》』 트리거」 활성화\n\n《강제 보충 수업 마법》\n자신의 공격 데미지의 10.9%만큼 타깃에게 데미지\n자신을 제외한 아군 암속성 딜러, 암속성 디스럽터는 「공격 시 『자신의 공격 데미지의 10.9%만큼 타깃에게 데미지』 트리거」 획득(1턴)`
                },
                [SkillType.GENERAL_1]: {
                    name: `트리거+`,
                    description: `자신이 가하는 트리거 스킬 효과 20% 증가`
                },
                [SkillType.GENERAL_2]: {
                    name: `수면 면역`,
                    description: `자신에게 수면 면역 부여`
                }
            }
        }
    }
];
