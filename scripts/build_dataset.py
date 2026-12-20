#!/usr/bin/env python3
"""Build verified master JSON dataset for all 89 Peter Hessler New Yorker articles."""
import json
import re
from datetime import datetime
from pathlib import Path

SCRATCH = Path(
    "/Users/sym/.t3/userdata/providers/antigravity/7be9b928ae8cba283f02640839db79b9ad29c4740201527659e873129d9e1991/antigravity-acp/brain/142c8d14-de94-48c9-a1a2-9788ee02a6e0/scratch"
)
OUT = Path("/Users/sym/code/peter-hessler-newyorker-archive/src/data/articles.json")


def clean_html_text(val: str | None) -> str:
    if not val:
        return ""
    val = re.sub(r"<div class=ai-generated-badge>.*?</div>", "", val, flags=re.S)
    val = re.sub(r"<[^>]+>", " ", val)
    val = val.replace("This summary is AI-generated.", "")
    val = val.replace("\u00a0", " ")
    val = re.sub(r"\s+", " ", val).strip()
    return val


def parse_online_date(date_str: str) -> tuple[str, int]:
    dt = datetime.strptime(date_str.strip(), "%B %d, %Y")
    return dt.strftime("%Y-%m-%d"), dt.year


def parse_issue_year(issue_str: str | None) -> int | None:
    if not issue_str:
        return None
    m = re.search(r"(\d{4})\s*$", issue_str.strip())
    return int(m.group(1)) if m else None


CURATED: dict[int, dict] = {
    1: {
        "zhTitle": "为何没人愿意修缮全美最险峻的公路之一？",
        "zhPrintTitle": "危险驾驶（Danger Drive）",
        "zhSummary": "走访科罗拉多西南部的「百万美元公路」（Million Dollar Highway），记录这条频发落石与雪崩的高山险途背后的致命车祸、民间救援与修缮僵局。",
        "region": "美国 · 科罗拉多",
        "era": "america-2",
    },
    2: {
        "zhTitle": "报童的秘密",
        "zhPrintTitle": "报童（Paperboy）",
        "zhSummary": "长篇个人回忆录。何伟回溯少年时期在密苏里担任报童的经历、无法言说的愧疚往事，以及早期地方报业记忆如何塑造他日后的非虚构写作。",
        "region": "美国 · 密苏里",
        "era": "america-2",
        "onlineTranslations": [
            {
                "title": "《纽约客》特稿丨何伟：报童的秘密（上）",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=agile&id=193382",
                "kind": "公开译文",
            },
            {
                "title": "《纽约客》特稿丨何伟：报童的秘密（下）",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=agile&id=193383",
                "kind": "公开译文",
            },
        ],
    },
    3: {
        "zhTitle": "中国与乡村关系的变迁",
        "zhSummary": "评英国摄影师 Catherine Hyland 拍摄中国乡村与城镇化图景的摄影集，观察大规模人口进城之后乡土景观与人际关系的延续。",
        "region": "中国",
        "era": "america-2",
    },
    4: {
        "zhTitle": "哈佛中国学生的不确定未来",
        "zhSummary": "以一名哈佛大学中国籍计算机系学生为切口，追踪特朗普政府扬言吊销哈佛国际生招生资格期间，在美中国留学生的焦虑与抉择。",
        "region": "美国 / 中国留学生",
        "era": "america-2",
        "onlineTranslations": [
            {
                "title": "《纽约客》丨何伟：哈佛大学中国学生的不确定未来",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=agile&id=186392",
                "kind": "公开译文",
            }
        ],
    },
    5: {
        "zhTitle": "劳伦·博伯特的生存本能",
        "zhPrintTitle": "双选区记（A Tale of Two Districts）",
        "zhSummary": "贴身观察科罗拉多州共和党众议员 Lauren Boebert 跨区转战选区的竞选过程，对比她在全国媒体上的极右翼形象与地方选民面前的务实面貌。",
        "region": "美国 · 科罗拉多",
        "era": "america-2",
    },
    6: {
        "zhTitle": "中国学生如何体验美国",
        "zhPrintTitle": "机会成本（Opportunity Cost）",
        "zhSummary": "结合川大执教与美国校园采访，探讨疫情、枪支文化、反亚裔暴力与地缘关系变化下，每年约三十万在美中国大学生的心境与去留。",
        "region": "美国 / 中国留学生",
        "era": "america-2",
        "books": [{"title": "Other Rivers /《別江》（关联主题延展）", "note": "繁体版《別江》由八旗文化 2025 年出版，冯奕达译"}],
        "onlineTranslations": [
            {
                "title": "《纽约客》何伟｜中国学生如何体验美国",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=agile&id=177805",
                "kind": "公开译文",
            }
        ],
    },
    7: {
        "zhTitle": "我的双胞胎女儿在中国学校接受的双重教育",
        "zhPrintTitle": "双重教育（A Double Education）",
        "zhSummary": "记录双胞胎女儿就读成都公立小学的日常：从少先队、道德教育到高强度课堂，反思中美两种教育制度给予孩子的不同历练。",
        "region": "中国 · 成都",
        "era": "china-2",
        "books": [{"title": "《別江》（Other Rivers）", "note": "核心素材写入 2024 年英文版及 2025 年八旗文化繁体版《別江》（冯奕达译）"}],
        "onlineTranslations": [
            {
                "title": "《纽约客》7月何伟新作：双重教育",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=xilei&id=172247",
                "kind": "公开译文",
            }
        ],
    },
    8: {
        "zhTitle": "中国人如何看待政府的「清零」政策",
        "zhSummary": "2022 年底「白纸」风波之际，结合与老学生及受访者的长期联系，分析许多从未亲历感染的普通人为何对严格清零规则逐渐失去耐心。",
        "region": "中国",
        "era": "china-2",
    },
    9: {
        "zhTitle": "一位在华教师体认到自由表达的边界",
        "zhPrintTitle": "苦涩的教育（A Bitter Education）",
        "zhSummary": "详述在四川大学匹兹堡学院任教期间因课堂讨论遭学生举报、校方不再续聘而离华的经过，思索中国社会经济剧变与校园政治空间之间的张力。",
        "region": "中国 · 成都",
        "era": "china-2",
        "books": [{"title": "《別江》（Other Rivers）", "note": "相关经历系统写入《別江》（八旗文化 2025，冯奕达译）"}],
    },
    10: {
        "zhTitle": "中国的改革一代适应中产生活",
        "zhPrintTitle": "向上（Going Up）",
        "zhSummary": "跨度二十五年的回访：1990 年代在涪陵师专求学的农村青年如今已步入四十岁，跃升为中产阶层，见证国家面貌的剧变与个人的悲喜得失。",
        "region": "中国 · 涪陵",
        "era": "china-2",
        "books": [{"title": "《別江》（Other Rivers）", "note": "「改革一代」主线贯穿《別江》（八旗文化 2025，冯奕达译）"}],
        "onlineTranslations": [
            {
                "title": "给中国的改革一代：悲伤和失去中的璀璨成就（译介/书评）",
                "source": "豆瓣读书小组",
                "url": "https://m.douban.com/group/topic/256747948/",
                "kind": "中文译介",
            }
        ],
    },
    11: {
        "zhTitle": "在初学者的国度学习滑雪",
        "zhPrintTitle": "初级雪道之年（Year of the Bunny Hill）",
        "zhSummary": "北京冬奥会前夕，随崇礼滑雪场与川渝雪友观察中国如何在短短数年内将数以百万计的初学者推上雪道。",
        "region": "中国 · 崇礼/成都",
        "era": "china-2",
    },
    12: {
        "zhTitle": "「中国制造」外交的兴起",
        "zhPrintTitle": "制造业外交（Manufacturing Diplomacy）",
        "zhSummary": "走访义乌小商品市场、云南汽配商与成都鞋厂跨境电商卖家，揭示在中美政治口水战背后，疫情反而让美国消费者更加依赖中国供应链。",
        "region": "中国 · 义乌/成都",
        "era": "china-2",
        "onlineTranslations": [
            {
                "title": "《纽约客》何伟新文：“中国制造”外交的兴起",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=xilei&id=155544",
                "kind": "公开译文",
            },
            {
                "title": "《纽约客》何伟：“中国制造”外交的兴起（下/延伸）",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=xilei&id=155566",
                "kind": "公开译文",
            },
            {
                "title": "何伟式“外国友人”，哪里不对劲？（附报道脉络评介）",
                "source": "观察者网",
                "url": "https://www.guancha.cn/linyiwu/2021_03_31_585844.shtml",
                "kind": "中文评介",
            },
        ],
    },
    13: {
        "zhTitle": "武汉九日：新冠大流行的震中",
        "zhPrintTitle": "封锁之城（The Sealed City）",
        "zhSummary": "2020 年夏末在解封后的武汉实地采访九天，寻访市民、医生、司机与作家方方，记录疫情震中城市的集体创伤与记忆分化。",
        "region": "中国 · 武汉",
        "era": "china-2",
        "onlineTranslations": [
            {
                "title": "何伟《武汉九日》精华译文",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=xilei&id=152027",
                "translator": "Audrey 李佳佳",
                "kind": "公开节译",
            }
        ],
    },
    14: {
        "zhTitle": "中国公民已在接种新冠疫苗",
        "zhSummary": "分析 2020 年秋季中国国药等疫苗率先启动紧急接种的背景，以及大流行如何加剧美中两国在科研与政治话语权上的竞争。",
        "region": "中国",
        "era": "china-2",
    },
    15: {
        "zhTitle": "中国如何控制住新冠病毒",
        "zhSummary": "疫情管控缓和后重返川大校园课堂，记录四川大学师生与基层社区的复学动员、健康码管理及年轻一代对这场春天的思考。",
        "region": "中国 · 成都",
        "era": "china-2",
        "books": [{"title": "《別江》（Other Rivers）", "note": "核心疫情教学素材收入《別江》（八旗文化 2025，冯奕达译）"}],
        "onlineTranslations": [
            {
                "title": "时隔21年回到中国教写作，我的学生记录了这些抗疫真相",
                "source": "观察者网",
                "url": "https://www.guancha.cn/PeterHessler/2020_08_20_562165.shtml",
                "translator": "凯莉、马力",
                "kind": "公开译文",
            },
            {
                "title": "何伟：我常常想，这个春天的经历对年轻一代究竟意味着什么",
                "source": "凤凰网文化",
                "url": "https://culture.ifeng.com/c/7z60llj82Mq",
                "translator": "周思玮（徐鹏远 校对）",
                "kind": "独家节译",
            },
        ],
    },
    16: {
        "zhTitle": "中国封城生活",
        "zhPrintTitle": "封城生活（Life on Lockdown）",
        "zhSummary": "记录何伟一家在成都经历四十五天疫情封控的微观日常：社区志愿者、外卖快递、居家网课与邻里互助。",
        "region": "中国 · 成都",
        "era": "china-2",
        "books": [{"title": "《別江》（Other Rivers）", "note": "成都疫情纪事部分收入《別江》（八旗文化 2025，冯奕达译）"}],
        "onlineTranslations": [
            {
                "title": "《纽约客》：何伟的成都疫情日记，快递、口罩、神兽、酒",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=xilei&id=146984",
                "translator": "小冰（编译）",
                "kind": "公开编译",
            }
        ],
    },
    17: {
        "zhTitle": "和平队切断与中国的关系",
        "zhPrintTitle": "断裂的纽带（Broken Bonds）",
        "zhSummary": "回顾美国和平队（Peace Corps）2020 年初突然撤出中国项目的始末，反思自 1993 年起延续近三十年的民间教育交流如何戛然而止。",
        "region": "中国 · 涪陵/成都",
        "era": "china-2",
        "books": [{"title": "《別江》（Other Rivers）", "note": "和平队撤华脉络融入《別江》（八旗文化 2025，冯奕达译）"}],
    },
    18: {
        "zhTitle": "中国读者的林登·约翰逊传记悬念",
        "zhPrintTitle": "卡罗热（Caro Fever）",
        "zhSummary": "「成都明信片」短篇：中国读者翘首以盼罗伯特·卡罗《林登·约翰逊传》第四卷中译本，为何译者与出版社迟迟未能问世？",
        "region": "中国 · 成都",
        "era": "china-2",
    },
    19: {
        "zhTitle": "将穆斯林兄弟会带上埃及总统宝座的穆罕默德·穆尔西",
        "zhSummary": "埃及前总统穆尔西在法庭猝逝后的讣告评述：回溯这位原本准备不足的工科教授如何在剧变中登顶又在政变中陨落。",
        "region": "埃及",
        "era": "egypt",
    },
    20: {
        "zhTitle": "我在开罗的家",
        "zhSummary": "纯网络长篇「个人历史」：以开罗扎马雷克区的一栋老旧公寓楼为原点，书写埃及如手风琴般时而凝固、时而骤然压缩的时间感。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "开罗公寓与邻居群像见于《埃及的革命考古学》（八旗文化 2020，冯奕达译）"}],
    },
    21: {
        "zhTitle": "难民与小偷",
        "zhSummary": "追踪一位在开罗结识的埃及同性恋青年 Manu 遭遇警察陷阱与社会迫害后，历经曲折逃往欧洲寻求庇护的故事。",
        "region": "埃及 / 欧洲",
        "era": "egypt",
        "onlineTranslations": [
            {
                "title": "难民与小偷——一位埃及同志的出逃记",
                "source": "端传媒 Initium Media",
                "url": "https://theinitium.com/20190517-international-peter-hessler-the-refugee-and-the-thief/",
                "translator": "张阿巽、Lixing、Xuwen、Renée Huang（李宁怡 审订）",
                "kind": "授权译文",
            }
        ],
    },
    22: {
        "zhTitle": "开罗：一种爱情故事",
        "zhPrintTitle": "家猫名唤穆尔西（Morsi the Cat）",
        "zhSummary": "以埃及动荡时期在开罗家里收养的一只桀骜流浪猫「穆尔西」为线索，串联起双胞胎女儿在异乡成长与家庭生活的温情回忆。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "onlineTranslations": [
            {
                "title": "珈译｜何伟旧作《家猫名唤穆尔西》",
                "source": "喷嚏网",
                "url": "https://www.dapenti.com/blog/more.asp?name=xilei&id=157980",
                "translator": "何雨珈",
                "kind": "授权译文",
            },
            {
                "title": "译者何雨珈发布《家猫名唤穆尔西》（报道及全文）",
                "source": "腾讯新闻",
                "url": "https://news.qq.com/rain/a/20210715A0DQHE00",
                "translator": "何雨珈",
                "kind": "公开译文",
            },
        ],
    },
    23: {
        "zhTitle": "特朗普如何改变美国乡村",
        "zhPrintTitle": "追随领袖（Follow the Leader）",
        "zhSummary": "重返科罗拉多州西部小镇观察特朗普执政初年的社会氛围，记录总统的言辞与姿态如何悄然渗入乡村社区的日常对话。",
        "region": "美国 · 科罗拉多",
        "era": "egypt",
    },
    24: {
        "zhTitle": "从埃及革命中学习阿拉伯语",
        "zhPrintTitle": "像埃及人那样说话（Talk Like an Egyptian）",
        "zhSummary": "阿拉伯之春之后，何伟与妻子张彤禾在开罗跟随教师学习埃及方言阿拉伯语，透过语言习得理解当地的文化、隐喻与政治。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "学阿语线索构成《埃及的革命考古学》核心章节（八旗文化 2020，冯奕达译）"}],
    },
    25: {
        "zhTitle": "埃及失败的革命",
        "zhPrintTitle": "影子将军（The Shadow General）",
        "zhSummary": "深度剖析塞西（Abdel Fattah El-Sisi）掌权后埃及军方与威权结构的运作机制，揭示 2011 年革命理想如何滑向制度复辟。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "塞西政权剖析融入《埃及的革命考古学》（八旗文化 2020，冯奕达译）"}],
    },
    26: {
        "zhTitle": "与特朗普的「革命者」达成和解",
        "zhSummary": "2016 年美国大选冲刺期在科罗拉多州西部的一场集会上，记录当地支持者在不确定结果前的政治动员与心态。",
        "region": "美国 · 科罗拉多",
        "era": "egypt",
    },
    27: {
        "zhTitle": "客厅里的民主",
        "zhSummary": "深入上埃及巴利亚纳（El-Balyana）乡村国会选举现场，看当地候选人如何挨家挨户走进选民客厅拉票、角逐地方席位。",
        "region": "埃及 · 巴利亚纳",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "乡村选举见于《埃及的革命考古学》「国会」等章（八旗文化 2020，冯奕达译）"}],
    },
    28: {
        "zhTitle": "无形之桥：中俄边境上的生活",
        "zhSummary": "评摄影师 Davide Monteleone 沿着中俄边境拍摄的纪实影像系列，凝视寒带边城、跨界贸易与被历史重新划定的边疆日常。",
        "region": "中国 / 中俄边境",
        "era": "egypt",
    },
    29: {
        "zhTitle": "全美最快马拉松选手莱恩·霍尔放慢脚步",
        "zhSummary": "专访宣布退役的美国马拉松名将 Ryan Hall，从长跑训练、身体极限谈到信仰与告别巅峰后的平静。",
        "region": "美国 · 体育",
        "era": "egypt",
    },
    30: {
        "zhTitle": "解放广场上的雨中周年纪念",
        "zhSummary": "2016 年 1 月埃及革命五周年之际重返开罗解放广场，在冷雨与严密警力下记录街头记忆的消散与沉寂。",
        "region": "埃及 · 开罗",
        "era": "egypt",
    },
    31: {
        "zhTitle": "长江沿岸的众生相",
        "zhSummary": "评摄影师 Mustafah Abdulaziz 记录长江流域水坝、城镇与沿岸居民生活的摄影作品，呼应何伟早年涪陵江畔记忆。",
        "region": "中国 · 长江",
        "era": "egypt",
    },
    32: {
        "zhTitle": "学说内衣行话",
        "zhSummary": "在上埃及的偏远城镇，一群来自中国浙江的个体商户向保守的穆斯林女性推销内衣，并靠生涩的阿拉伯语「内衣词汇」融入当地社会。",
        "region": "埃及 / 在埃华人",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "在埃中国内衣商故事写入《埃及的革命考古学》（八旗文化 2020，冯奕达译）"}],
    },
    33: {
        "zhTitle": "与我的审查员同行",
        "zhSummary": "记述何伟携简体中文版新书《奇石》赴中国巡回宣传时，与负责审校书稿的上海译文出版社编辑张吉人结伴同行、在审查体制与温情间周旋的经历。",
        "region": "中国",
        "era": "egypt",
        "onlineTranslations": [
            {
                "title": "与我的审查员同行（Travels with My Censor 中译）",
                "source": "独立中文笔会",
                "url": "https://www.chinesepen.org/blog/archives/94593",
                "kind": "公开译文",
            },
            {
                "title": "与我的审查员同行（Matters 存档）",
                "source": "Matters IPFS 归档",
                "url": "https://ipfs-gateway.matters.town/ipfs/QmbiS8UNJsGkTjbu7HPbKtTeN8ir11wJdre64jArZj9ubP",
                "kind": "公开译文",
            },
        ],
    },
    34: {
        "zhTitle": "垃圾的故事",
        "zhSummary": "透过开罗扎马雷克高档街区一位不识字的拾荒垃圾工萨义德（Sayyid Ahmed）的日常，从居民废弃物中读解现代埃及的社会矛盾与温情。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "拾荒者萨义德为主线人物之一（八旗文化 2020，冯奕达译）"}],
    },
    35: {
        "zhTitle": "父与子",
        "zhSummary": "「Talk of the Town · 艺术人生」短篇：记录埃及 2014 年总统大选首日投票站外的选民长龙与街头政治观感。",
        "region": "埃及 · 开罗",
        "era": "egypt",
    },
    36: {
        "zhTitle": "审判席上的革命",
        "zhSummary": "旁听埃及前总统穆尔西及穆斯林兄弟会成员的连串法庭审判，描绘铁笼被告席与司法程序背后的荒诞感。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "审判观察融入《埃及的革命考古学》（八旗文化 2020，冯奕达译）"}],
    },
    37: {
        "zhTitle": "如果人人都投赞成票，那算民主吗？",
        "zhSummary": "评埃及 2014 年新宪法公投以 97.7% 压倒性高票通过的现象，辨析形式投票与真实民主制度的本质落差。",
        "region": "埃及",
        "era": "egypt",
    },
    38: {
        "zhTitle": "被掩埋的（考古与革命）",
        "zhSummary": "前往上埃及阿拜多斯（Abydos）古城遗址参与考古发掘，当地人称之为「al-Madfuna（被掩埋之地）」，将古埃及王陵挖掘与当代革命动荡并置。",
        "region": "埃及 · 阿拜多斯",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "全书书名与核心意象直接源于此篇（八旗文化 2020，冯奕达译）"}],
    },
    39: {
        "zhTitle": "穆尔西混乱的出庭日",
        "zhSummary": "直击穆尔西在与穆巴拉克同一间法庭受审的现场：喧哗的旁听席、拒绝穿囚服的抗议与庭审失序。",
        "region": "埃及 · 开罗",
        "era": "egypt",
    },
    40: {
        "zhTitle": "坚守信仰",
        "zhSummary": "在军方强力清场后的开罗，聆听三座清真寺宣教士的布道词，观察宗教话语如何在政治高压下迂回应对。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "清真寺布道观察融入《埃及的革命考古学》（八旗文化 2020，冯奕达译）"}],
    },
    41: {
        "zhTitle": "埃及越过红线",
        "zhSummary": "2013 年 8 月开罗拉比亚广场清场流血冲突后的即时评论，追问埃及军方为何选择在那一刻采取全面镇压。",
        "region": "埃及 · 开罗",
        "era": "egypt",
    },
    42: {
        "zhTitle": "摊牌",
        "zhSummary": "记录 2013 年夏天埃及百万民众街头抗议、军方发出最后通牒以及穆尔西政府倒台前后的政治摊牌。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "2013 年政局剧变纳入《埃及的革命考古学》（八旗文化 2020，冯奕达译）"}],
    },
    43: {
        "zhTitle": "穆尔西与「Bazinga」：囧司徒声援巴塞姆·优素福",
        "zhSummary": "评埃及著名政治讽刺脱口秀主持人 Bassem Youssef 遭当局传唤，以及美国主持人 Jon Stewart 对他的跨国声援。",
        "region": "埃及",
        "era": "egypt",
    },
    44: {
        "zhTitle": "老大哥：穆兄会将把埃及带向何方？",
        "zhSummary": "深入采访穆斯林兄弟会成员、基层支持者与反对派，剖析这个长期地下组织在执政之后面临的治理困境。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [{"title": "《埃及的革命考古学》（The Buried）", "note": "穆兄会报道构成《埃及的革命考古学》第一部重点（八旗文化 2020，冯奕达译）"}],
    },
    45: {
        "zhTitle": "兄弟会的守护者",
        "zhSummary": "「Talk of the Town · Comment」短评：回顾穆斯林兄弟会自 1928 年创立以来的神秘色彩，在 2012 年年底制宪危机中显露无遗。",
        "region": "埃及",
        "era": "egypt",
    },
    46: {
        "zhTitle": "解放广场转向反对穆尔西",
        "zhSummary": "穆尔西颁布扩权宪法令引发舆论哗然，记录上埃及教堂拆毁事件与开罗解放广场再度爆发的反穆尔西抗议。",
        "region": "埃及 · 开罗",
        "era": "egypt",
    },
    47: {
        "zhTitle": "开罗：在抗议者与美国大使馆之间",
        "zhSummary": "反美影片引发抗议浪潮期间，实地观察开罗美国大使馆外的示威人群与埃及警方反应，对比利比亚班加西事件。",
        "region": "埃及 · 开罗",
        "era": "egypt",
    },
    48: {
        "zhTitle": "关系网（Wasta）",
        "zhSummary": "「开罗明信片」（Talk of the Town）：一名与新总统穆尔西同名同姓的埃及男子，试图借「关系」联系总统的荒诞趣事。",
        "region": "埃及 · 开罗",
        "era": "egypt",
    },
    49: {
        "zhTitle": "开罗无喜悦",
        "zhSummary": "2012 年 6 月埃及总统决选刚落幕，穆兄会候选人似乎胜出，但国会遭解散、军方扩权令整座城市笼罩在迷茫中。",
        "region": "埃及 · 开罗",
        "era": "egypt",
    },
    50: {
        "zhTitle": "开罗政变？",
        "zhSummary": "埃及最高宪法法院下令解散民选议会并允许前政权总理沙菲克参选，即时剖析局势是否构成一场司法与军方政变。",
        "region": "埃及 · 开罗",
        "era": "egypt",
    },
    51: {
        "zhTitle": "阿拉伯之夏",
        "zhSummary": "2012 年埃及大选前夕的长篇深度报道，追问这场选举究竟是阿拉伯之春的民主兑现，还是埃及革命的休止符。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第24篇（上海译文 2014，李雪顺译）"}],
    },
    52: {
        "zhTitle": "列队辨认（Identity Parade）",
        "zhSummary": "「个人历史」随笔：回忆青年时期在牛津大学求学期间，为赚外快兼职参加当地警察局「嫌疑人列队辨认」的奇特体验。",
        "region": "英国 · 牛津",
        "era": "egypt",
    },
    53: {
        "zhTitle": "恕我直言",
        "zhSummary": "人物特写：追踪首位深入日本《读卖新闻》社会部报道日本黑帮（Yakuza）内幕的美国记者杰克·阿德尔斯坦（Jake Adelstein）。",
        "region": "日本 · 东京",
        "era": "egypt",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第10篇（上海译文 2014，李雪顺译）"}],
    },
    54: {
        "zhTitle": "广场上的清真寺",
        "zhSummary": "移居开罗后发表的首篇重磅《纽约客》长篇通讯，以解放广场旁的一座清真寺为窗口，记录 2011 年底埃及革命抗争的两周现场。",
        "region": "埃及 · 开罗",
        "era": "egypt",
        "books": [
            {"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第21篇（上海译文 2014，李雪顺译）"},
            {"title": "《埃及的革命考古学》（The Buried）", "note": "同题章节融入该书第一部（八旗文化 2020，冯奕达译）"},
        ],
    },
    55: {
        "zhTitle": "多恩医生",
        "zhSummary": "记录科罗拉多州偏远矿业小镇努克拉（Nucla）的药剂师唐·科尔科德（Don Colcord）：他不仅是镇上唯一的药师，还兼任消防员与球赛播音员。",
        "region": "美国 · 科罗拉多",
        "era": "colorado-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第18篇（上海译文 2014，李雪顺译）"}],
    },
    56: {
        "zhTitle": "莫滕森错在哪里",
        "zhSummary": "结合此前在尼泊尔采访的经验，评《三杯茶》作者格雷格·莫滕森回忆录造假丑闻对国际公益与援助叙事的警醒。",
        "region": "尼泊尔 / 美国",
        "era": "colorado-1",
    },
    57: {
        "zhTitle": "萨金特·施赖弗、和平队与马丁·路德·金",
        "zhSummary": "美国和平队首任掌门人 Sargent Shriver 逝世之际撰文追忆，讲述六十年代民权运动与和平队创设的理想主义往事。",
        "region": "美国",
        "era": "colorado-1",
    },
    58: {
        "zhTitle": "乡村之声",
        "zhSummary": "跟随美国和平队志愿者拉吉夫·戈亚尔（Rajeev Goyal）深入尼泊尔乡村，记录他在后战乱时期重振基层社区发展与无线电广播的尝试。",
        "region": "尼泊尔",
        "era": "colorado-1",
    },
    59: {
        "zhTitle": "铀寡妇",
        "zhSummary": "走访科罗拉多高原铀矿旧镇与失去丈夫的矿工遗孀们，追问一个经历过放射性污染的社区为何仍渴望重启铀矿加工厂。",
        "region": "美国 · 科罗拉多",
        "era": "colorado-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第8篇（上海译文 2014，李雪顺译）"}],
    },
    60: {
        "zhTitle": "去西部",
        "zhSummary": "「个人历史」：离开生活十年的中国、携家人迁居美国科罗拉多西部的返乡适应记，在荒野与小镇之间重新打量故土美国。",
        "region": "美国 · 科罗拉多",
        "era": "colorado-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第17篇（上海译文 2014，李雪顺译）"}],
    },
    61: {
        "zhTitle": "谷歌退出与中国互联网的未知之境",
        "zhSummary": "2010 年初谷歌宣布遭遇网络攻击并停止中国大陆搜索审查之际，评中国互联网用户面对墙内外信息鸿沟的反应。",
        "region": "中国",
        "era": "china-1",
    },
    62: {
        "zhTitle": "门把手（The Doorknob）",
        "zhSummary": "从「如何用外语说出『门把手』」这一语言细节切入，漫谈跨文化田野调查中语言能力、翻译误差与当地人生活的真实距离。",
        "region": "中国 / 跨文化",
        "era": "china-1",
    },
    63: {
        "zhTitle": "梅布·凯夫莱齐吉的纽约马拉松夺冠",
        "zhSummary": "记述长期受训并走出伤病阴霾的美国长跑名将 Meb Keflezighi 在 2009 年纽约马拉松爆冷夺冠的体育特写。",
        "region": "美国 · 体育",
        "era": "china-1",
    },
    64: {
        "zhTitle": "中国巴比松",
        "zhSummary": "深入浙江丽水古堰画乡与当地行画师群体，描写他们如何从临摹西方风景画走向创造属于中国乡土的写生村落。",
        "region": "中国 · 丽水",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第16篇（上海译文 2014，李雪顺译）"}],
    },
    65: {
        "zhTitle": "奇石",
        "zhSummary": "记何伟与美籍华人朋友（两位自称来自美国中西部的「难民」）自驾前往青藏高原边缘的旅程，以及在古玩店遭遇玉石碎裂的荒诞一幕。",
        "region": "中国 · 西部/高原",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "英文原版及简体版《奇石》第9篇主打同名篇目（李雪顺译）"}],
    },
    66: {
        "zhTitle": "主队",
        "zhSummary": "2008 年北京奥运会期间，从北京怀柔山村农家院到奥运赛场，记录普通中国人如何感受并参与这场百年盛会。",
        "region": "中国 · 北京",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第14篇（上海译文 2014，李雪顺译）"}],
    },
    67: {
        "zhTitle": "跑向北京",
        "zhSummary": "「体育现场」长篇特写：追访中国长跑运动员与教练体系，记录北京奥运会前夕一位长距离跑者的锻造之路。",
        "region": "中国 · 北京",
        "era": "china-1",
    },
    68: {
        "zhTitle": "地震之后",
        "zhSummary": "「四川明信片」：2008 年汶川地震发生后，何伟在涪陵教过的昔日学生们从灾区各地发回第一手见闻与援助记录。",
        "region": "中国 · 四川",
        "era": "china-1",
    },
    69: {
        "zhTitle": "黄金岁月",
        "zhSummary": "聚焦北京怀柔长城脚下三岔村村民魏子琪一家的农家乐转型，折射新世纪初中国北方山村的繁荣与隐忧。",
        "region": "中国 · 北京三岔村",
        "era": "china-1",
        "books": [{"title": "《寻路中国》（Country Driving）", "note": "核心构成《寻路中国》第二部「村庄」（上海译文 2011，李雪顺译）"}],
    },
    70: {
        "zhTitle": "命运之轮",
        "zhSummary": "何伟自己考取中国驾照并驾车上路，记录学车教练与普通民众进入「汽车时代」的热潮与公路众生相。",
        "region": "中国 · 北京/河北",
        "era": "china-1",
        "books": [{"title": "《寻路中国》（Country Driving）", "note": "核心构成《寻路中国》第一部「城墙」（上海译文 2011，李雪顺译）"}],
    },
    71: {
        "zhTitle": "徒步长城",
        "zhSummary": "追随辞去高薪工作、独自徒步考察明长城遗迹的美国学者戴维·斯平德勒（David Spindler），揭示一位执着研究者的长城情结。",
        "region": "中国 · 长城沿线",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第3篇（上海译文 2014，李雪顺译）；亦与《寻路中国》城墙线索呼应"}],
    },
    72: {
        "zhTitle": "胡同情缘",
        "zhSummary": "通过北京老胡同院落里的房东、邻居与拆迁变迁，讲述一条小巷的百年命运流转。",
        "region": "中国 · 北京",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第2篇（上海译文 2014，李雪顺译）"}],
    },
    73: {
        "zhTitle": "红桥市场淘宝记（Poppy, Shopping）",
        "zhSummary": "「北京明信片」（Talk of the Town）：各国政要访华期间避开长城行程，悄悄溜进北京红桥市场与当地摊贩砍价买珍珠和仿冒品。",
        "region": "中国 · 北京",
        "era": "china-1",
    },
    74: {
        "zhTitle": "汽车城",
        "zhSummary": "探访雄心勃勃瞄准美国市场的新兴中国汽车制造城，观察世纪初中国制造业的野心与草创现场。",
        "region": "中国 · 芜湖/汽车城",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第15篇（上海译文 2014，李雪顺译）"}],
    },
    75: {
        "zhTitle": "发现（Found）",
        "zhSummary": "「发掘部」（Talk of the Town）短文：纽约大都会艺术博物馆璀璨的中国青铜器展览背后，隐藏着农民偶然挖宝与被遗忘的发现者故事。",
        "region": "中国 / 纽约",
        "era": "china-1",
        "books": [{"title": "《甲骨文》（Oracle Bones）", "note": "青铜器与安阳发掘脉络呼应《甲骨文》（台版 久周文化 2007，卢秋莹译）"}],
    },
    76: {
        "zhTitle": "幼儿园（Kindergarten）",
        "zhSummary": "写一名年幼男童与一名外国人在中国经历的一场仓促进京之旅，展现北京外地务工群体子女的处境。",
        "region": "中国 · 北京",
        "era": "china-1",
        "books": [{"title": "《甲骨文》（Oracle Bones）", "note": "相关人物与北京叙事融入《甲骨文》（台版 久周文化 2007，卢秋莹译）"}],
    },
    77: {
        "zhTitle": "甲骨文",
        "zhSummary": "将古文字学家陈梦家在动荡岁月中的悲剧命运、河南安阳考古现场与当代北京漂泊者交织在一起的长篇代表作。",
        "region": "中国 · 安阳/北京",
        "era": "china-1",
        "books": [
            {"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第22篇（上海译文 2014，李雪顺译）"},
            {"title": "《甲骨文》（Oracle Bones）", "note": "同名代表作核心篇章（台版 久周文化 2007，卢秋莹译）"},
        ],
    },
    78: {
        "zhTitle": "离乡回乡",
        "zhSummary": "人物特写：追踪篮球巨星姚明从上海大鲨鱼跃入 NBA 休斯顿火箭队、往返于中美两种文化聚光灯之间的成长历程。",
        "region": "中国 / 美国",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第13篇（上海译文 2014，李雪顺译）"}],
    },
    79: {
        "zhTitle": "永沉江底",
        "zhSummary": "三峡大坝蓄水前夕重返长江沿岸库区，见证千年古城、牌坊与家族墓葬在世界最大水电站蓄水之际沉入水底。",
        "region": "中国 · 三峡/涪陵",
        "era": "china-1",
        "books": [
            {"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第7篇（上海译文 2014，李雪顺译）"},
            {"title": "《甲骨文》（Oracle Bones）", "note": "三峡库区章节与之呼应（台版 久周文化 2007，卢秋莹译）"},
        ],
    },
    80: {
        "zhTitle": "中间人",
        "zhSummary": "跟随维吾尔族黑市商贩波拉特（Polat）穿梭北京雅宝路与乌鲁木齐之间，记录一位少数民族青年在时代夹缝中重塑自我的历程。",
        "region": "中国 · 北京/新疆",
        "era": "china-1",
        "books": [{"title": "《甲骨文》（Oracle Bones）", "note": "直接构成《甲骨文》开篇「中间人」等核心线索（台版 2007；另有《姜文和混沌的西部》章节由 x2zhao 译载于 peterhessler.net）"}],
    },
    81: {
        "zhTitle": "海滩峰会",
        "zhSummary": "深入戒备森严的北戴河暑期休假区，在秘密会议、便衣警力与泳客并存的海滨现场，透视世纪之交的权力交接。",
        "region": "中国 · 北戴河",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第5篇（上海译文 2014，李雪顺译；peterhessler.net 载有简体版删节对照）"}],
    },
    82: {
        "zhTitle": "突袭美国",
        "zhSummary": "2001 年「9·11」事件发生后，何伟在乌鲁木齐与地方市井走访街头影像摊与普通民众，记录事件在中国西部省份引发的反应。",
        "region": "中国 · 新疆",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第19篇增补收录（李雪顺译；英文版《Strange Stones》未收；peterhessler.net 载有简体版删节对照）"}],
    },
    83: {
        "zhTitle": "游牧民的选票",
        "zhSummary": "「蒙古来信」：穿越广袤草原采访蒙古国总统大选，记录在成吉思汗的故土上如何骑马奔波开展民主竞选。",
        "region": "蒙古国",
        "era": "china-1",
    },
    84: {
        "zhTitle": "新城姑娘",
        "zhSummary": "追踪进城在南方沿海制造业新城打拼的年轻女工，从流水线、宿舍到夜市，写尽世纪初「金色城市」的青春与漂泊。",
        "region": "中国 · 深圳/南方工厂",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第6篇（上海译文 2014，李雪顺译）"}],
    },
    85: {
        "zhTitle": "全力冲刺",
        "zhSummary": "2001 年北京申办 2008 年夏季奥运会冲刺阶段，描写整座城市动员迎接奥委会考察团的热切与张力。",
        "region": "中国 · 北京",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第23篇增补收录（李雪顺译；英文版《Strange Stones》未收；peterhessler.net 载有简体版删节对照）"}],
    },
    86: {
        "zhTitle": "谁是高行健？（Gao Who?）",
        "zhSummary": "「北京明信片」：2000 年底高行健获诺贝尔文学奖之际，何伟穿行北京地下书摊与黑市，探查哪些书被禁、哪些被盗版、哪些无人问津。",
        "region": "中国 · 北京",
        "era": "china-1",
    },
    87: {
        "zhTitle": "哈姆雷特遇上毛泽东",
        "zhSummary": "讲述何伟在四川涪陵师专教英国文学时，学生们排演莎士比亚《哈姆雷特》并在课堂上与政治语境碰撞的往事。",
        "region": "中国 · 涪陵",
        "era": "china-1",
        "books": [{"title": "《江城》（River Town）", "note": "与《江城》课堂莎士比亚排演情节相通（上海译文 2012，李雪顺译）"}],
    },
    88: {
        "zhTitle": "桥上风景",
        "zhSummary": "站在中朝边境鸭绿江断桥旁，透过中国边境城市丹东的视角打量对岸朝鲜与江上往来贸易的微妙图景。",
        "region": "中国 · 丹东/中朝边境",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第20篇增补收录（李雪顺译；英文版《Strange Stones》未收；peterhessler.net 载有简体版删节对照）"}],
    },
    89: {
        "zhTitle": "我汤里的老鼠 / 野味",
        "zhSummary": "何伟在《纽约客》发表的开山之作（2000 年 7 月）：在广东农村探访鼠肉野味餐馆，以幽默好奇的笔触叩开二十六年《纽约客》专栏生涯。",
        "region": "中国 · 广东",
        "era": "china-1",
        "books": [{"title": "《奇石》（Strange Stones）", "note": "简体版《奇石》第1篇《野味》（李雪顺译；英文版《Strange Stones》改题 Wild Flavor）"}],
        "onlineTranslations": [
            {
                "title": "何伟处女作《我汤里的老鼠》译介及报道",
                "source": "腾讯新闻",
                "url": "https://news.qq.com/rain/a/20250423A04NVV00",
                "kind": "中文译介",
            }
        ],
    },
}

RAW = json.loads((SCRATCH / "details_all_89_enriched.json").read_text())
assert len(RAW) == 89, f"Expected 89 items, got {len(RAW)}"

records = []
for raw in RAW:
    idx = raw["idx"]
    c = CURATED[idx]
    online_iso, online_year = parse_online_date(raw["list_date"])
    issue_date = raw.get("issueDate")
    issue_year = parse_issue_year(issue_date)
    words = int(raw["wordCount"]) if raw.get("wordCount") else 0
    dek = clean_html_text(raw.get("web_dek")) or clean_html_text(raw.get("meta_desc"))
    books = c.get("books", [])
    online_tr = c.get("onlineTranslations", [])

    if books and online_tr:
        tr_status = "both"
    elif books:
        tr_status = "book"
    elif online_tr:
        tr_status = "online"
    else:
        tr_status = "none"

    rubric = raw.get("rubric") or ""
    rubric_note = None
    if rubric == "Evan Osnos":
        rubric_note = "《纽约客》官网历史归档迁移时将该栏目标注为 Evan Osnos；实际为海斯勒 2000–2005 年驻华通信/特稿"

    records.append({
        "id": f"NYR-{89 - idx + 1:02d}",
        "indexNewestFirst": idx,
        "url": raw["url"],
        "webHeadline": raw["web_hed"],
        "printHeadline": raw.get("print_hed") or raw["web_hed"],
        "hasPrintHeadlineDiff": bool(raw.get("print_hed") and raw.get("print_hed") != raw["web_hed"]),
        "dek": dek,
        "rubric": rubric,
        "rubricNote": rubric_note,
        "contentSource": raw["contentSource"],
        "tocSection": raw.get("magazineTOCSection"),
        "onlineDate": raw["list_date"],
        "onlineDateIso": online_iso,
        "onlineYear": online_year,
        "issueDate": issue_date,
        "issueLink": ("https://www.newyorker.com" + raw["issueLink"]) if raw.get("issueLink") and raw.get("issueLink") != "/magazine/" else None,
        "issueYear": issue_year,
        "wordCount": words,
        "readingMinutes": max(1, round(words / 240)) if words else None,
        "ledeImage": raw.get("lede_image"),
        "era": c["era"],
        "region": c["region"],
        "zhTitle": c["zhTitle"],
        "zhPrintTitle": c.get("zhPrintTitle"),
        "zhSummary": c["zhSummary"],
        "translationStatus": tr_status,
        "books": books,
        "onlineTranslations": online_tr,
    })

OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(records, indent=2, ensure_ascii=False))
print(f"Wrote {len(records)} articles to {OUT}")
print("Print magazine count:", sum(1 for r in records if r["contentSource"] == "magazine"))
print("Web-only count:", sum(1 for r in records if r["contentSource"] == "web"))
print("Translation status breakdown:", {
    k: sum(1 for r in records if r["translationStatus"] == k)
    for k in ("both", "book", "online", "none")
})
print("Print headline diff count:", sum(1 for r in records if r["hasPrintHeadlineDiff"]))
print("Total words:", sum(r["wordCount"] for r in records))
